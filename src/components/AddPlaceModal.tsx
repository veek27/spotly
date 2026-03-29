"use client";

import { useState } from "react";
import { Place, PlaceCategory } from "@/types/place";
import { generateId } from "@/lib/storage";
import { extractFromText } from "@/lib/extract";

const categories: { value: PlaceCategory; label: string }[] = [
  { value: "restaurant", label: "\uD83C\uDF7D\uFE0F Restaurant" },
  { value: "cafe", label: "\u2615 Café" },
  { value: "bar", label: "\uD83C\uDF78 Bar" },
  { value: "bakery", label: "\uD83E\uDD50 Boulangerie" },
  { value: "other", label: "\uD83D\uDCCD Autre" },
];

interface AddPlaceModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (place: Place) => void;
}

export default function AddPlaceModal({
  open,
  onClose,
  onAdd,
}: AddPlaceModalProps) {
  const [mode, setMode] = useState<"smart" | "manual">("smart");
  const [reelUrl, setReelUrl] = useState("");
  const [reelText, setReelText] = useState("");
  const [extracting, setExtracting] = useState(false);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState<PlaceCategory>("restaurant");
  const [cuisine, setCuisine] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [notes, setNotes] = useState("");
  const [tryBefore, setTryBefore] = useState("");
  const [lat, setLat] = useState<number | undefined>();
  const [lng, setLng] = useState<number | undefined>();

  if (!open) return null;

  const resetForm = () => {
    setReelUrl("");
    setReelText("");
    setName("");
    setAddress("");
    setCategory("restaurant");
    setCuisine("");
    setNeighborhood("");
    setNotes("");
    setTryBefore("");
    setLat(undefined);
    setLng(undefined);
    setMode("smart");
  };

  const handleExtract = async () => {
    if (!reelText.trim()) return;
    setExtracting(true);

    const info = extractFromText(reelText);

    if (info.name) setName(info.name);
    if (info.address) setAddress(info.address);
    if (info.category) setCategory(info.category);
    if (info.cuisine) setCuisine(info.cuisine);
    if (info.neighborhood) setNeighborhood(info.neighborhood);

    // Try geocoding if we have an address or name
    const geocodeQuery = info.address || info.name;
    if (geocodeQuery) {
      try {
        const searchQuery = info.address
          ? `${info.address}, Paris`
          : `${info.name}, Paris`;
        const res = await fetch(
          `/api/geocode?q=${encodeURIComponent(searchQuery)}`
        );
        const geo = await res.json();
        if (geo && geo.lat) {
          setLat(geo.lat);
          setLng(geo.lng);
          if (!info.address && geo.displayName) {
            setAddress(geo.displayName.split(",").slice(0, 3).join(",").trim());
          }
        }
      } catch (e) {
        console.error("Geocode error:", e);
      }
    }

    setMode("manual");
    setExtracting(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const place: Place = {
      id: generateId(),
      name: name.trim(),
      address: address.trim(),
      category,
      cuisine: cuisine.trim() || undefined,
      neighborhood: neighborhood.trim() || undefined,
      reelUrl: reelUrl.trim() || undefined,
      notes: notes.trim() || undefined,
      tryBefore: tryBefore || undefined,
      status: "to_try",
      createdAt: new Date().toISOString(),
      lat,
      lng,
    };
    onAdd(place);
    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={() => {
          resetForm();
          onClose();
        }}
      />
      <div className="relative bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Ajouter un lieu</h2>
          <button
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        {mode === "smart" ? (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-gray-500">
              Colle le lien du reel et sa description, on s&apos;occupe du reste.
            </p>

            <input
              type="url"
              placeholder="Lien du reel Instagram"
              value={reelUrl}
              onChange={(e) => setReelUrl(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 text-gray-900 placeholder-gray-400"
            />

            <textarea
              placeholder="Colle ici la description du reel, le nom du lieu, ou tout ce que tu sais..."
              value={reelText}
              onChange={(e) => setReelText(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 resize-none text-gray-900 placeholder-gray-400"
            />

            <button
              onClick={handleExtract}
              disabled={!reelText.trim() || extracting}
              className="w-full bg-[#FF3D2E] text-white font-semibold py-3 rounded-xl hover:bg-[#BC0004] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {extracting ? "Analyse en cours..." : "Analyser"}
            </button>

            <button
              onClick={() => setMode("manual")}
              className="text-xs text-gray-400 hover:text-gray-600 text-center"
            >
              Ou remplir manuellement
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            {reelText && (
              <div className="bg-red-50 rounded-xl p-3 text-xs text-red-700">
                Champs pré-remplis depuis le reel. Vérifie et complète si besoin.
              </div>
            )}

            <input
              type="text"
              placeholder="Nom du lieu *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 text-gray-900 placeholder-gray-400"
            />

            <input
              type="text"
              placeholder="Adresse *"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 text-gray-900 placeholder-gray-400"
            />

            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setCategory(cat.value)}
                  className={`px-3 py-2 rounded-full text-xs font-medium transition ${
                    category === cat.value
                      ? "bg-[#FF3D2E] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <input
              type="text"
              placeholder="Type de cuisine (ex: italien, japonais...)"
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 text-gray-900 placeholder-gray-400"
            />

            <input
              type="text"
              placeholder="Quartier"
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 text-gray-900 placeholder-gray-400"
            />

            <input
              type="url"
              placeholder="Lien du reel Instagram"
              value={reelUrl}
              onChange={(e) => setReelUrl(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 text-gray-900 placeholder-gray-400"
            />

            <textarea
              placeholder="Notes personnelles..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 resize-none text-gray-900 placeholder-gray-400"
            />

            <div>
              <label className="text-xs text-gray-500 mb-1 block">
                🔔 Me rappeler de tester
              </label>
              <input
                type="date"
                value={tryBefore}
                onChange={(e) => setTryBefore(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 text-gray-900"
              />
            </div>

            {lat && lng && (
              <p className="text-xs text-green-600">
                \u2705 Localisé sur la carte
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#FF3D2E] text-white font-semibold py-3 rounded-xl hover:bg-[#BC0004] transition mt-2"
            >
              Ajouter
            </button>

            {mode === "manual" && reelText && (
              <button
                type="button"
                onClick={() => setMode("smart")}
                className="text-xs text-gray-400 hover:text-gray-600 text-center"
              >
                Retour à l&apos;analyse
              </button>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
