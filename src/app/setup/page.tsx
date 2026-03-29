"use client";

import { useState } from "react";
import Logo from "@/components/Logo";

// Mini Instagram-style mockups
function MockShareButton() {
  return (
    <div className="bg-black rounded-2xl p-4 flex items-center justify-center gap-6 mx-auto max-w-xs">
      <div className="flex flex-col items-center gap-1.5">
        <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 2L11 13" /><path d="M22 2L15 22L11 13L2 9L22 2Z" />
          </svg>
        </div>
        <span className="text-white text-[10px]">Partager</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <span className="text-white text-[10px]">Enregistrer</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
            <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
          </svg>
        </div>
        <span className="text-white text-[10px]">Plus</span>
      </div>
    </div>
  );
}

function MockShareSheet() {
  return (
    <div className="bg-zinc-900 rounded-2xl p-3 mx-auto max-w-xs overflow-hidden">
      {/* Top row - apps */}
      <div className="flex gap-3 mb-3 px-1 overflow-hidden">
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div className="w-11 h-11 rounded-full bg-green-500 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /></svg>
          </div>
          <span className="text-zinc-400 text-[9px]">WhatsApp</span>
        </div>
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div className="w-11 h-11 rounded-full bg-zinc-700 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><polyline points="16 6 12 2 8 6" /><line x1="12" y1="2" x2="12" y2="15" /></svg>
          </div>
          <span className="text-zinc-400 text-[9px]">Partager</span>
        </div>
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div className="w-11 h-11 rounded-full bg-zinc-700 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
          </div>
          <span className="text-zinc-400 text-[9px]">Copier</span>
        </div>
      </div>
      {/* Divider */}
      <div className="h-px bg-zinc-700 mb-2" />
      {/* Actions list */}
      <div className="flex flex-col">
        <div className="flex items-center gap-3 py-2 px-2 rounded-lg">
          <div className="w-7 h-7 rounded-full bg-zinc-700 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          </div>
          <span className="text-zinc-400 text-sm">Rechercher sur Google</span>
        </div>
        <div className="flex items-center gap-3 py-2 px-2 rounded-xl bg-red-500/20 border border-red-500/30">
          <div className="w-7 h-7 rounded-full bg-[#FF3D2E] flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" fill="white" opacity="0.5" /></svg>
          </div>
          <span className="text-white text-sm font-semibold">Spotly</span>
          <span className="ml-auto text-red-400 text-xs">← ici !</span>
        </div>
        <div className="flex items-center gap-3 py-2 px-2 rounded-lg">
          <div className="w-7 h-7 rounded-full bg-zinc-700 flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><circle cx="8" cy="12" r="2" /><circle cx="16" cy="12" r="2" /><line x1="10" y1="12" x2="14" y2="12" /></svg>
          </div>
          <span className="text-zinc-400 text-sm">Ajouter à la liste</span>
        </div>
      </div>
    </div>
  );
}

function MockResultCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 mx-auto max-w-xs shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-full bg-[#FF3D2E] flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" fill="white" opacity="0.5" /></svg>
        </div>
        <span className="font-bold text-gray-900 text-sm">Nouveau spot</span>
        <span className="ml-auto text-green-500 text-xs font-medium">✅ Sauvé</span>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 w-14">Nom</span>
          <div className="flex-1 h-7 bg-red-50 rounded-lg px-2 flex items-center">
            <span className="text-xs text-red-700 font-medium">Ober Mamma</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 w-14">Adresse</span>
          <div className="flex-1 h-7 bg-red-50 rounded-lg px-2 flex items-center">
            <span className="text-xs text-red-700 truncate">107 Bd Richard-Lenoir, 75011</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 w-14">Cuisine</span>
          <div className="flex-1 h-7 bg-red-50 rounded-lg px-2 flex items-center">
            <span className="text-xs text-red-700">🇮🇹 Italien</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 w-14">Quartier</span>
          <div className="flex-1 h-7 bg-red-50 rounded-lg px-2 flex items-center">
            <span className="text-xs text-red-700">Oberkampf</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SetupPage() {
  const [installed, setInstalled] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo size={28} />
            <h1 className="text-lg font-black uppercase text-gray-900" style={{ fontFamily: "var(--font-brand)", letterSpacing: "-0.05em" }}>Spotly</h1>
          </div>
          <a href="/" className="text-[#FF3D2E] text-sm font-medium">
            Retour
          </a>
        </div>
      </header>

      <div className="max-w-lg mx-auto p-6">
        {!installed ? (
          <>
            {/* Hero */}
            <div className="text-center mb-8 pt-4">
              <div className="text-5xl mb-4">📲</div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">
                Partage depuis Insta
              </h2>
              <p className="text-gray-500">
                Installe le raccourci pour sauvegarder un reel en 2 secondes.
              </p>
            </div>

            {/* Install button */}
            <a
              href="https://www.icloud.com/shortcuts/f196a13c91c24c0c9dfa158f0746a0fb"
              onClick={() => setTimeout(() => setInstalled(true), 3000)}
              className="block w-full bg-[#FF3D2E] text-white font-bold py-4 rounded-2xl text-center text-lg shadow-xl shadow-red-200 hover:bg-[#BC0004] transition"
            >
              Installer le raccourci
            </a>

            <p className="text-center text-xs text-gray-400 mt-3">
              Ça ouvre l&apos;app Raccourcis. Appuie sur &quot;Ajouter&quot;.
            </p>

            {/* Visual step-by-step */}
            <div className="mt-10 space-y-6">
              <h3 className="font-bold text-gray-900 text-center text-lg">
                Ensuite sur Instagram :
              </h3>

              {/* Step 1 */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-[#FF3D2E] rounded-lg flex items-center justify-center text-white text-sm font-bold shrink-0">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Tu vois un reel de ouf</p>
                    <p className="text-xs text-gray-500">Appuie sur la flèche pour partager</p>
                  </div>
                </div>
                <MockShareButton />
              </div>

              {/* Step 2 */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-[#FF3D2E] rounded-lg flex items-center justify-center text-white text-sm font-bold shrink-0">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Choisis Spotly</p>
                    <p className="text-xs text-gray-500">Scroll en bas dans le menu de partage</p>
                  </div>
                </div>
                <MockShareSheet />
              </div>

              {/* Step 3 */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-[#FF3D2E] rounded-lg flex items-center justify-center text-white text-sm font-bold shrink-0">
                    3
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">C&apos;est sauvegardé !</p>
                    <p className="text-xs text-gray-500">Tout est extrait automatiquement</p>
                  </div>
                </div>
                <MockResultCard />
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Success state */}
            <div className="text-center pt-8 mb-8">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">
                Raccourci ajouté !
              </h2>
              <p className="text-gray-500">
                Tu peux maintenant partager des reels directement vers Spotly.
              </p>
            </div>

            <div className="bg-red-50 rounded-2xl p-6 mb-6">
              <h3 className="font-bold text-red-900 mb-2">💡 Astuce</h3>
              <p className="text-red-700 text-sm">
                Si tu ne vois pas &quot;Spotly&quot; dans le menu Partager, scroll vers la droite dans les actions et cherche dans &quot;Raccourcis&quot;.
              </p>
            </div>

            <a
              href="/"
              className="block w-full bg-[#FF3D2E] text-white font-bold py-4 rounded-2xl text-center text-lg hover:bg-[#BC0004] transition"
            >
              Commencer à sauvegarder
            </a>
          </>
        )}
      </div>
    </div>
  );
}
