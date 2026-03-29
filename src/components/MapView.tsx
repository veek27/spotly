"use client";

import { useEffect, useRef } from "react";
import { Place } from "@/types/place";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const categoryEmoji: Record<string, string> = {
  restaurant: "\uD83C\uDF7D\uFE0F",
  cafe: "\u2615",
  bar: "\uD83C\uDF78",
  bakery: "\uD83E\uDD50",
  other: "\uD83D\uDCCD",
};

const statusColor: Record<string, string> = {
  to_try: "#f59e0b",
  tried: "#22c55e",
  favorite: "#ec4899",
};

function createEmojiIcon(category: string, status: string) {
  const emoji = categoryEmoji[category] || "\uD83D\uDCCD";
  const color = statusColor[status] || "#FF3D2E";
  return L.divIcon({
    html: `<div style="
      background: ${color};
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    ">${emoji}</div>`,
    className: "",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  });
}

interface MapViewProps {
  places: Place[];
}

export default function MapView({ places }: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Default to Paris center
    mapRef.current = L.map(containerRef.current).setView([48.8566, 2.3522], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
    }).addTo(mapRef.current);

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        mapRef.current!.removeLayer(layer);
      }
    });

    const placesWithCoords = places.filter((p) => p.lat && p.lng);

    placesWithCoords.forEach((place) => {
      const icon = createEmojiIcon(place.category, place.status);
      const marker = L.marker([place.lat!, place.lng!], { icon }).addTo(
        mapRef.current!
      );
      marker.bindPopup(`
        <div style="font-family: sans-serif; min-width: 150px;">
          <strong style="font-size: 14px;">${place.name}</strong><br/>
          <span style="color: #666; font-size: 12px;">${place.address}</span>
          ${place.cuisine ? `<br/><span style="color: #999; font-size: 11px;">${place.cuisine}</span>` : ""}
          ${place.reelUrl ? `<br/><a href="${place.reelUrl}" target="_blank" style="color: #FF3D2E; font-size: 11px;">Voir le reel</a>` : ""}
        </div>
      `);
    });

    // Fit bounds if there are markers
    if (placesWithCoords.length > 0) {
      const group = L.featureGroup(
        placesWithCoords.map((p) => L.marker([p.lat!, p.lng!]))
      );
      mapRef.current.fitBounds(group.getBounds().pad(0.2));
    }
  }, [places]);

  return (
    <div
      ref={containerRef}
      className="w-full rounded-2xl overflow-hidden shadow-sm border border-gray-100"
      style={{ height: "calc(100vh - 220px)" }}
    />
  );
}
