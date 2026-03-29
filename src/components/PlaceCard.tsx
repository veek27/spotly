"use client";

import { useState } from "react";
import { Place, PlaceStatus } from "@/types/place";

const categoryEmoji: Record<string, string> = {
  restaurant: "🍽️",
  cafe: "☕",
  bar: "🍸",
  bakery: "🥐",
  other: "📍",
};

const statusLabels: Record<PlaceStatus, string> = {
  to_try: "À tester",
  tried: "Testé",
  favorite: "Favori",
};

const statusColors: Record<PlaceStatus, string> = {
  to_try: "bg-amber-100 text-amber-800",
  tried: "bg-green-100 text-green-800",
  favorite: "bg-pink-100 text-pink-800",
};

interface PlaceCardProps {
  place: Place;
  onStatusChange: (id: string, status: PlaceStatus) => void;
  onDelete: (id: string) => void;
}

export default function PlaceCard({
  place,
  onStatusChange,
  onDelete,
}: PlaceCardProps) {
  const [expanded, setExpanded] = useState(false);

  const daysUntil = place.tryBefore
    ? Math.ceil(
        (new Date(place.tryBefore).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      )
    : null;

  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-3 cursor-pointer transition-all"
      onClick={() => setExpanded(!expanded)}
    >
      {/* Header - always visible */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">
            {categoryEmoji[place.category] || "📍"}
          </span>
          <div>
            <h3 className="font-semibold text-gray-900 leading-tight">
              {place.name}
            </h3>
            {place.cuisine && (
              <span className="text-xs text-gray-500">{place.cuisine}</span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full ${statusColors[place.status]}`}
          >
            {statusLabels[place.status]}
          </span>
          <span className={`text-gray-300 text-xs transition-transform ${expanded ? "rotate-180" : ""}`}>
            ▼
          </span>
        </div>
      </div>

      {/* Summary - always visible */}
      {place.address && (
        <p className="text-sm text-gray-600 flex items-center gap-1">
          <span className="text-gray-400">📍</span> {place.address}
        </p>
      )}

      {daysUntil !== null && place.status === "to_try" && (
        <p
          className={`text-xs font-medium ${daysUntil <= 3 ? "text-red-500" : daysUntil <= 7 ? "text-amber-500" : "text-gray-400"}`}
        >
          {daysUntil <= 0
            ? "⏰ C'était prévu !"
            : `⏰ Dans ${daysUntil} jour${daysUntil > 1 ? "s" : ""}`}
        </p>
      )}

      {/* Expanded content */}
      {expanded && (
        <div className="flex flex-col gap-3 pt-2 border-t border-gray-100 animate-in">
          {place.neighborhood && (
            <div className="flex items-center gap-2">
              <span className="text-gray-400 text-sm">🏘️</span>
              <span className="text-sm text-gray-600">{place.neighborhood}</span>
            </div>
          )}

          {place.notes && (
            <div className="bg-amber-50 rounded-xl p-3">
              <p className="text-xs text-amber-700 font-medium mb-1">📝 Notes</p>
              <p className="text-xs text-amber-600">{place.notes}</p>
            </div>
          )}

          {place.name && (
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + (place.address ? " " + place.address : ""))}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-xs bg-blue-50 text-blue-700 px-3 py-2 rounded-xl hover:bg-blue-100 transition flex items-center gap-1.5 w-fit"
            >
              🗺️ Ouvrir dans Google Maps
            </a>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 pt-1 flex-wrap">
            {place.status === "to_try" && (
              <button
                onClick={(e) => { e.stopPropagation(); onStatusChange(place.id, "tried"); }}
                className="text-xs bg-green-50 text-green-700 px-3 py-1.5 rounded-full hover:bg-green-100 transition"
              >
                Testé ✓
              </button>
            )}
            {place.status === "tried" && (
              <button
                onClick={(e) => { e.stopPropagation(); onStatusChange(place.id, "to_try"); }}
                className="text-xs bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full hover:bg-amber-100 transition"
              >
                Remettre à tester
              </button>
            )}
            {place.status !== "favorite" && (
              <button
                onClick={(e) => { e.stopPropagation(); onStatusChange(place.id, "favorite"); }}
                className="text-xs bg-pink-50 text-pink-700 px-3 py-1.5 rounded-full hover:bg-pink-100 transition"
              >
                ❤️ Favori
              </button>
            )}
            {place.status === "favorite" && (
              <button
                onClick={(e) => { e.stopPropagation(); onStatusChange(place.id, "tried"); }}
                className="text-xs bg-green-50 text-green-700 px-3 py-1.5 rounded-full hover:bg-green-100 transition"
              >
                Retirer des favoris
              </button>
            )}
            {place.reelUrl && (
              <a
                href={place.reelUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-xs bg-red-50 text-[#FF3D2E] px-3 py-1.5 rounded-full hover:bg-red-100 transition"
              >
                🎬 Voir le reel
              </a>
            )}
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(place.id); }}
              className="text-xs text-gray-400 hover:text-red-500 ml-auto transition"
            >
              Supprimer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
