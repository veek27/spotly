"use client";

import { useState, useEffect, useMemo, lazy, Suspense, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Place, PlaceCategory, PlaceStatus } from "@/types/place";
import { fetchPlaces, savePlaceDB, updatePlaceDB, deletePlaceDB } from "@/lib/storage";
import { useAuth } from "@/contexts/AuthContext";
import PlaceCard from "@/components/PlaceCard";
import AddPlaceModal from "@/components/AddPlaceModal";
import FilterBar from "@/components/FilterBar";
import BottomNav from "@/components/BottomNav";
import LandingPage from "@/app/landing/page";
import Logo from "@/components/Logo";

const MapView = lazy(() => import("@/components/MapView"));

type View = "list" | "map";

export default function Home() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [places, setPlaces] = useState<Place[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [view, setView] = useState<View>("list");
  const [filterCategory, setFilterCategory] = useState<PlaceCategory | "all">("all");
  const [filterStatus, setFilterStatus] = useState<PlaceStatus | "all">("all");
  const [filterNeighborhood, setFilterNeighborhood] = useState("");
  const [loadingPlaces, setLoadingPlaces] = useState(true);

  const loadPlaces = useCallback(async () => {
    setLoadingPlaces(true);
    const data = await fetchPlaces();
    setPlaces(data);
    setLoadingPlaces(false);

    // First login → redirect to setup if no places yet
    if (data.length === 0 && typeof window !== "undefined") {
      const hasSeenSetup = localStorage.getItem("reelspots_setup_done");
      if (!hasSeenSetup) {
        localStorage.setItem("reelspots_setup_done", "true");
        router.push("/setup");
      }
    }
  }, [router]);

  useEffect(() => {
    if (user) {
      loadPlaces();
    } else {
      setPlaces([]);
      setLoadingPlaces(false);
    }
  }, [user, loadPlaces]);

  const neighborhoods = useMemo(() => {
    const set = new Set(places.map((p) => p.neighborhood).filter(Boolean) as string[]);
    return Array.from(set).sort();
  }, [places]);

  const filtered = useMemo(() => {
    return places.filter((p) => {
      if (filterCategory !== "all" && p.category !== filterCategory) return false;
      if (filterStatus !== "all" && p.status !== filterStatus) return false;
      if (filterNeighborhood && p.neighborhood !== filterNeighborhood) return false;
      return true;
    });
  }, [places, filterCategory, filterStatus, filterNeighborhood]);

  const handleAdd = async (place: Place) => {
    if (!user) return;
    const saved = await savePlaceDB(place, user.id);
    if (saved) {
      setPlaces((prev) => [saved, ...prev]);
    }
  };

  const handleStatusChange = async (id: string, status: PlaceStatus) => {
    const place = places.find((p) => p.id === id);
    if (!place) return;
    const updated = { ...place, status };
    await updatePlaceDB(updated);
    setPlaces((prev) => prev.map((p) => (p.id === id ? updated : p)));
  };

  const handleDelete = async (id: string) => {
    await deletePlaceDB(id);
    setPlaces((prev) => prev.filter((p) => p.id !== id));
  };

  // Show loading spinner while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-red-200 border-t-[#FF3D2E] rounded-full animate-spin" />
      </div>
    );
  }

  // Show landing page if not authenticated
  if (!user) {
    return <LandingPage />;
  }

  const toTryCount = places.filter((p) => p.status === "to_try").length;

  return (
    <div className="min-h-full bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Logo size={32} />
              <div>
                <h1 className="text-xl font-black text-gray-900 uppercase" style={{ fontFamily: "var(--font-brand)", letterSpacing: "-0.05em" }}>Spotly</h1>
                <p className="text-xs text-gray-400">
                  {toTryCount} spot{toTryCount !== 1 ? "s" : ""} à tester
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/setup"
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg bg-gray-100 hover:bg-gray-200 transition"
                title="Configurer le partage"
              >
                📲
              </a>
              <button
                onClick={() => setShowAdd(true)}
                className="bg-[#FF3D2E] text-white w-10 h-10 rounded-full flex items-center justify-center text-2xl font-light hover:bg-[#BC0004] transition shadow-lg shadow-red-200"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="max-w-lg mx-auto px-4 pt-4">
        <FilterBar
          selectedCategory={filterCategory}
          selectedStatus={filterStatus}
          onCategoryChange={setFilterCategory}
          onStatusChange={setFilterStatus}
          neighborhoods={neighborhoods}
          selectedNeighborhood={filterNeighborhood}
          onNeighborhoodChange={setFilterNeighborhood}
        />
      </div>

      {/* Content */}
      {view === "list" ? (
        <main className="max-w-lg mx-auto px-4 py-4 flex flex-col gap-3 pb-24">
          {loadingPlaces ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-8 h-8 border-3 border-red-200 border-t-[#FF3D2E] rounded-full animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-4xl mb-3">
                {places.length === 0 ? "🍽️" : "🔍"}
              </p>
              <p className="text-gray-500 text-sm">
                {places.length === 0
                  ? "Aucun lieu enregistré.\nAjoute ton premier spot !"
                  : "Aucun résultat pour ces filtres."}
              </p>
              {places.length === 0 && (
                <a
                  href="/setup"
                  className="inline-block mt-4 bg-red-50 text-[#FF3D2E] text-sm font-medium px-5 py-2.5 rounded-xl"
                >
                  📲 Configurer le partage depuis Insta
                </a>
              )}
            </div>
          ) : (
            filtered.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
              />
            ))
          )}
        </main>
      ) : (
        <div className="max-w-lg mx-auto px-4 py-4 pb-24">
          <Suspense
            fallback={
              <div className="flex items-center justify-center h-64 text-gray-400">
                Chargement de la carte...
              </div>
            }
          >
            <MapView places={filtered} />
          </Suspense>
        </div>
      )}

      {/* Bottom navigation */}
      <BottomNav current={view} onChange={setView} />

      {/* Add modal */}
      <AddPlaceModal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        onAdd={handleAdd}
      />
    </div>
  );
}
