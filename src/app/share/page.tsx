"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense, useCallback } from "react";
import { Place, PlaceCategory } from "@/types/place";
import { generateId, savePlaceDB } from "@/lib/storage";
import { extractFromText } from "@/lib/extract";
import { useAuth } from "@/contexts/AuthContext";
import LoginScreen from "@/components/LoginScreen";

const categories: { value: PlaceCategory; label: string }[] = [
  { value: "restaurant", label: "🍽️ Restaurant" },
  { value: "cafe", label: "☕ Café" },
  { value: "bar", label: "🍸 Bar" },
  { value: "bakery", label: "🥐 Boulangerie" },
  { value: "other", label: "📍 Autre" },
];

function ShareContent() {
  const { user, loading: authLoading } = useAuth();
  const searchParams = useSearchParams();

  // Instagram shares: the URL comes in "text" param (format: "caption text https://www.instagram.com/reel/...")
  // or in "url" param directly
  const sharedText = searchParams.get("text") || "";
  const sharedUrl = searchParams.get("url") || "";
  const sharedTitle = searchParams.get("title") || "";

  // Extract Instagram URL from shared text
  const extractInstaUrl = (text: string): string => {
    const match = text.match(/(https?:\/\/(?:www\.)?instagram\.com\/\S+)/i);
    return match ? match[1] : "";
  };

  const paramReelUrl = sharedUrl || extractInstaUrl(sharedText);
  const captionText = sharedText.replace(paramReelUrl, "").trim();
  const fullText = [sharedTitle, captionText].filter(Boolean).join(" ");

  const [step, setStep] = useState<"paste" | "loading" | "confirm" | "done">(
    paramReelUrl || fullText ? "loading" : "paste"
  );
  const [pasteInput, setPasteInput] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState<PlaceCategory>("restaurant");
  const [cuisine, setCuisine] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [notes, setNotes] = useState("");
  const [tryBefore, setTryBefore] = useState("");
  const [lat, setLat] = useState<number | undefined>();
  const [lng, setLng] = useState<number | undefined>();
  const [thumbnail, setThumbnail] = useState("");
  const [statusMsg, setStatusMsg] = useState("On cherche le resto... 2 secondes ⏳");
  const [activeReelUrl, setActiveReelUrl] = useState(paramReelUrl);

  const runExtraction = useCallback(async (url: string, text: string) => {
    setStep("loading");
    setStatusMsg("Analyse en cours... ça arrive !");

    try {
      const res = await fetch("/api/smart-extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, text }),
      });

      if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
      }

      const data = await res.json();
      console.log("Smart extract result:", data);

      if (data && data.source !== "none") {
        if (data.name) setName(data.name);
        if (data.address) setAddress(data.address);
        if (data.category) setCategory(data.category as PlaceCategory);
        if (data.cuisine) setCuisine(data.cuisine);
        if (data.neighborhood) setNeighborhood(data.neighborhood);
        if (data.thumbnail) setThumbnail(data.thumbnail);
        if (data.lat) setLat(data.lat);
        if (data.lng) setLng(data.lng);
        if (data.notes) setNotes(data.notes);
      }
    } catch (e) {
      console.error("Smart extract failed:", e);

      // Fallback to basic regex extraction
      setStatusMsg("Presque fini...");
      const info = extractFromText(text);
      if (info.name) setName(info.name);
      if (info.address) setAddress(info.address);
      if (info.category) setCategory(info.category);
      if (info.cuisine) setCuisine(info.cuisine);
      if (info.neighborhood) setNeighborhood(info.neighborhood);
    }

    setStep("confirm");
  }, []);

  // Auto-extract when we have data from URL params
  useEffect(() => {
    if (step === "loading" && (paramReelUrl || fullText)) {
      runExtraction(paramReelUrl, fullText);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle paste & analyze (manual textarea)
  const handlePasteAnalyze = () => {
    const input = pasteInput.trim();
    if (!input) return;
    analyzeInput(input);
  };

  const [clipError, setClipError] = useState("");

  // One-tap clipboard read + auto analyze
  const handleClipboardAnalyze = async () => {
    setClipError("");
    try {
      const clipText = await navigator.clipboard.readText();
      if (clipText && clipText.trim()) {
        analyzeInput(clipText.trim());
        return;
      }
      setClipError("Presse-papiers vide. Colle le lien dans le champ ci-dessous.");
    } catch {
      setClipError("Accès refusé. Colle le lien dans le champ ci-dessous.");
    }
  };

  // Auto-analyze when user pastes into the textarea
  const handlePasteEvent = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const pasted = e.clipboardData.getData("text");
    if (pasted && pasted.trim()) {
      e.preventDefault();
      analyzeInput(pasted.trim());
    }
  };

  const analyzeInput = (input: string) => {
    const url = extractInstaUrl(input);
    const text = input.replace(url, "").trim();
    setActiveReelUrl(url || input);
    runExtraction(url || "", text || input);
  };

  const handleSave = async () => {
    if (!user) return;
    const place: Place = {
      id: generateId(),
      name: name.trim() || "Lieu sans nom",
      address: address.trim(),
      category,
      cuisine: cuisine.trim() || undefined,
      neighborhood: neighborhood.trim() || undefined,
      reelUrl: activeReelUrl || undefined,
      notes: notes.trim() || undefined,
      status: "to_try",
      tryBefore: tryBefore || undefined,
      createdAt: new Date().toISOString(),
      lat,
      lng,
    };
    await savePlaceDB(place, user.id);
    setStep("done");
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-red-200 border-t-[#FF3D2E] rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  // Step: Paste a reel link
  if (step === "paste") {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
          <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-lg font-bold text-gray-900">
              Nouveau spot
            </h1>
            <a href="/" className="text-gray-400 text-2xl">&times;</a>
          </div>
        </header>

        <div className="max-w-lg mx-auto p-6 flex flex-col gap-4">
          <div className="text-center pt-8 pb-4">
            <div className="text-5xl mb-4">📋</div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Plus qu&apos;un tap !
            </h2>
            <p className="text-gray-500 text-sm">
              Appuie sur le bouton puis autorise le collage
            </p>
          </div>

          {/* Big one-tap button */}
          <button
            onClick={handleClipboardAnalyze}
            className="w-full bg-[#FF3D2E] text-white font-bold py-5 rounded-2xl text-lg shadow-xl shadow-red-200 hover:opacity-90 transition active:scale-95"
          >
            📋 Coller et analyser
          </button>

          {clipError && (
            <p className="text-red-500 text-xs text-center">{clipError}</p>
          )}

          {/* Divider */}
          <div className="flex items-center gap-3 mt-4 mb-1">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">ou</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Fallback manual paste */}
          <textarea
            placeholder={"Colle le lien ici..."}
            value={pasteInput}
            onChange={(e) => setPasteInput(e.target.value)}
            onPaste={handlePasteEvent}
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 text-gray-900 placeholder-gray-400 resize-none"
          />

          <button
            onClick={handlePasteAnalyze}
            disabled={!pasteInput.trim()}
            className="w-full bg-[#FF3D2E] text-white font-semibold py-3 rounded-xl hover:bg-[#BC0004] transition text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Analyser ✨
          </button>

          <button
            onClick={() => setStep("confirm")}
            className="text-gray-400 text-xs underline text-center mt-1"
          >
            Ou remplir manuellement →
          </button>
        </div>
      </div>
    );
  }

  if (step === "loading") {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 border-4 border-red-200 border-t-[#FF3D2E] rounded-full animate-spin mb-6" />
        <p className="text-gray-600 font-medium">{statusMsg}</p>
        <p className="text-gray-400 text-xs mt-2">On récupère tout pour toi 🍽️</p>
        {activeReelUrl && (
          <p className="text-gray-300 text-xs mt-4 max-w-xs truncate">{activeReelUrl}</p>
        )}
      </div>
    );
  }

  if (step === "done") {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Spot sauvegardé !</h2>
        <p className="text-gray-500 text-sm mb-6 text-center">
          {name} a été ajouté à ta liste
        </p>
        <a
          href="/"
          className="bg-[#FF3D2E] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[#BC0004] transition"
        >
          Voir mes spots
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-bold text-gray-900">
            Nouveau spot depuis Insta
          </h1>
          <a href="/" className="text-gray-400 text-2xl">&times;</a>
        </div>
      </header>

      <div className="max-w-lg mx-auto p-4 flex flex-col gap-3">
        {/* Thumbnail preview */}
        {thumbnail && (
          <div className="rounded-xl overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbnail}
              alt="Aperçu du reel"
              className="w-full h-40 object-cover"
            />
          </div>
        )}

        {/* Auto-extracted banner */}
        {name && (
          <div className="bg-red-50 rounded-xl p-3 text-xs text-red-700">
            ✨ Infos extraites automatiquement. Vérifie et complète si besoin !
          </div>
        )}

        <input
          type="text"
          placeholder="Nom du lieu *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 text-gray-900 placeholder-gray-400"
        />

        <input
          type="text"
          placeholder="Adresse"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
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
          placeholder="Type de cuisine"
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

        {notes && (
          <div className="bg-amber-50 rounded-xl p-3">
            <p className="text-xs text-amber-700 font-medium mb-1">📝 Notes</p>
            <p className="text-xs text-amber-600">{notes}</p>
          </div>
        )}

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
          <p className="text-xs text-green-600">✅ Localisé sur la carte</p>
        )}

        {activeReelUrl && (
          <p className="text-xs text-gray-400 truncate">🔗 {activeReelUrl}</p>
        )}

        <button
          onClick={handleSave}
          className="w-full bg-[#FF3D2E] text-white font-semibold py-4 rounded-xl hover:bg-[#BC0004] transition mt-2 text-base"
        >
          Sauvegarder ce spot
        </button>
      </div>
    </div>
  );
}

export default function SharePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-red-200 border-t-[#FF3D2E] rounded-full animate-spin" />
        </div>
      }
    >
      <ShareContent />
    </Suspense>
  );
}
