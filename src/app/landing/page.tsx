"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

// Subtle hand-drawn food doodles
function FoodDoodles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.07]">
      {/* Pizza slice */}
      <svg className="absolute top-[8%] left-[6%] w-16 h-16 rotate-[-20deg]" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M32 8L8 52h48L32 8z" /><circle cx="24" cy="38" r="3" fill="currentColor" /><circle cx="36" cy="32" r="2.5" fill="currentColor" /><circle cx="30" cy="44" r="2" fill="currentColor" />
      </svg>
      {/* Coffee cup */}
      <svg className="absolute top-[12%] right-[10%] w-14 h-14 rotate-[15deg]" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d="M12 24h32v24a8 8 0 01-8 8H20a8 8 0 01-8-8V24z" /><path d="M44 28c6 0 10 4 10 8s-4 8-10 8" /><path d="M20 16c0-4 2-6 4-6s4 2 4 0 2-6 4-6 4 2 4 6" />
      </svg>
      {/* Fork */}
      <svg className="absolute top-[50%] left-[4%] w-10 h-16 rotate-[25deg]" viewBox="0 0 32 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <line x1="8" y1="4" x2="8" y2="28" /><line x1="16" y1="4" x2="16" y2="28" /><line x1="24" y1="4" x2="24" y2="28" /><path d="M8 28c0 4 4 6 8 6s8-2 8-6" /><line x1="16" y1="34" x2="16" y2="60" />
      </svg>
      {/* Wine glass */}
      <svg className="absolute top-[40%] right-[6%] w-12 h-16 rotate-[-10deg]" viewBox="0 0 48 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d="M8 4h32l-6 24c-1 4-5 6-10 6s-9-2-10-6L8 4z" /><line x1="24" y1="34" x2="24" y2="54" /><line x1="14" y1="54" x2="34" y2="54" />
      </svg>
      {/* Croissant */}
      <svg className="absolute bottom-[18%] left-[12%] w-14 h-10 rotate-[10deg]" viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d="M8 32C4 24 8 12 20 8c8-3 14 2 12 8-2 4-8 6-12 4" /><path d="M56 32c4-8 0-20-12-24-8-3-14 2-12 8 2 4 8 6 12 4" /><path d="M20 28h24" />
      </svg>
      {/* Bowl / ramen */}
      <svg className="absolute bottom-[25%] right-[10%] w-14 h-12 rotate-[-5deg]" viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d="M4 20h56" /><path d="M8 20c0 14 10 24 24 24s24-10 24-24" /><path d="M20 8c0 6 4 10 4 12" /><path d="M32 4c0 8 4 12 4 16" /><path d="M44 8c0 6 4 10 4 12" />
      </svg>
      {/* Burger */}
      <svg className="absolute top-[72%] left-[40%] w-12 h-12 rotate-[5deg]" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d="M12 28h40" /><path d="M8 36h48" /><path d="M12 44h40a4 4 0 004-4H8a4 4 0 004 4z" /><path d="M12 28c0-12 8-20 20-20s20 8 20 20" />
      </svg>
    </div>
  );
}

const headingStyle = {
  fontFamily: "var(--font-brand)",
  letterSpacing: "-0.05em",
};

export default function LandingPage() {
  const { user } = useAuth();
  const router = useRouter();

  const handleCTA = () => {
    if (user) {
      router.push("/");
    } else {
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] overflow-x-hidden" style={{ fontFamily: "var(--font-body)" }}>
      {/* ============ NAV ============ */}
      <nav className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <span
          className="text-2xl font-black text-[#1A1C1A] uppercase"
          style={headingStyle}
        >
          Spotly
        </span>
        <button
          onClick={handleCTA}
          className="text-sm font-semibold bg-white px-5 py-2.5 rounded-full text-[#1A1C1A] border border-gray-200 hover:bg-[#FF3D2E] hover:text-white hover:border-[#FF3D2E] transition-all duration-300 cursor-pointer"
        >
          Se connecter
        </button>
      </nav>

      {/* ============ HERO ============ */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-24 md:pt-28 md:pb-36 relative">
        <FoodDoodles />
        {/* Hand-drawn annotation with arrow pointing to "adresses" */}
        <div className="hidden lg:block absolute right-[6%] xl:right-[12%] top-[120px] xl:top-[140px] pointer-events-none select-none z-10">
          <svg
            className="w-[200px] h-[120px]"
            viewBox="0 0 200 120"
            fill="none"
          >
            <text
              x="100"
              y="24"
              textAnchor="middle"
              className="fill-[#FF3D2E]"
              style={{
                fontFamily: "var(--font-hand), cursive",
                fontSize: "24px",
                fontWeight: 700,
              }}
              transform="rotate(-6, 100, 24)"
            >
              restos, caf{"e\u0301"}s, bars...
            </text>
            {/* Curved arrow swooping down-left */}
            <path
              d="M46 36c-6 8-18 26-28 46"
              stroke="#FF3D2E"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M18 82l0-11"
              stroke="#FF3D2E"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M18 82l9-5"
              stroke="#FF3D2E"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-[#FF3D2E]/10 text-[#FF3D2E] text-xs font-bold px-5 py-2 rounded-full mb-10 uppercase tracking-wide">
            <span className="w-2 h-2 bg-[#FF3D2E] rounded-full animate-pulse" />
            Gratuit &middot; Beta ouverte
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-7xl leading-[0.95] uppercase font-black text-[#1A1C1A]"
            style={headingStyle}
          >
            Tes adresses
            <br />
            {"a\u0300 tester,"}
            <br />
            au m{"e\u0302"}me endroit
          </h1>

          <p className="mt-8 text-base md:text-lg text-gray-500 max-w-lg mx-auto leading-relaxed">
            Tu vois un spot sur Instagram ou TikTok ? Enregistre-le en 1 clic et retrouve-le quand tu veux sortir.
          </p>

          <div className="mt-10">
            <button
              onClick={handleCTA}
              className="bg-[#FF3D2E] text-white font-bold px-10 py-4 rounded-full text-sm uppercase tracking-wide hover:bg-[#BC0004] transition-all duration-300 shadow-xl shadow-red-200/40 inline-flex items-center gap-2"
            >
              Enregistrer mon premier spot
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
            <p className="mt-4 text-xs text-gray-400">
              Gratuit. 30 secondes. Z{"e\u0301"}ro prise de t{"e\u0302"}te.
            </p>
          </div>
        </div>
      </section>

      {/* ============ PROBLEM SECTION ============ */}
      <section className="bg-[#1A1C1A] py-20 md:py-28 relative overflow-hidden">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,61,46,0.08),transparent_60%)]" />
        <div className="max-w-3xl mx-auto px-6 relative">
          <h2
            className="text-3xl md:text-5xl text-center text-white mb-16 md:mb-20 uppercase font-black"
            style={headingStyle}
          >
            Tu fais {"c\u0327"}a aussi
          </h2>

          {/* Vertical timeline story */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-[#FF3D2E]" />

            {/* Step 1 */}
            <div className="flex items-start gap-5 md:gap-8 mb-8">
              <div className="relative z-10 w-12 md:w-16 h-12 md:h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xl md:text-2xl">{"📱"}</span>
              </div>
              <div className="pt-2 md:pt-3">
                <p className="text-xl md:text-2xl font-bold text-white">
                  Tu scroll sur Insta ou TikTok.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-5 md:gap-8 mb-8">
              <div className="relative z-10 w-12 md:w-16 h-12 md:h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xl md:text-2xl">{"🤩"}</span>
              </div>
              <div className="pt-2 md:pt-3">
                <p className="text-xl md:text-2xl font-bold text-white">
                  Tu tombes sur un spot incroyable.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-5 md:gap-8 mb-12">
              <div className="relative z-10 w-12 md:w-16 h-12 md:h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xl md:text-2xl">{"🔖"}</span>
              </div>
              <div className="pt-2 md:pt-3">
                <p className="text-xl md:text-2xl font-bold text-white">
                  Tu l&apos;enregistres.
                </p>
              </div>
            </div>

            {/* "Et après ?" divider */}
            <div className="flex items-center gap-5 md:gap-8 mb-10">
              <div className="relative z-10 w-12 md:w-16 flex-shrink-0" />
              <p
                className="text-3xl md:text-4xl font-black text-white uppercase"
                style={headingStyle}
              >
                Et apr{"e\u0300"}s ?
              </p>
            </div>

            {/* Pain points stacked */}
            <div className="ml-[4.25rem] md:ml-24 space-y-3">
              <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-sm">
                <p className="text-base md:text-lg text-gray-400">
                  Tu ne le retrouves <span className="font-bold text-white">jamais</span>
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-sm">
                <p className="text-base md:text-lg text-gray-400">
                  Tu ne sais plus <span className="font-bold text-white">o{"u\u0300"} c&apos;{"e\u0301"}tait</span>
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-sm">
                <p className="text-base md:text-lg text-gray-400">
                  Tu l&apos;oublies <span className="font-bold text-white">compl{"e\u0300"}tement</span>
                </p>
              </div>
            </div>

            {/* Final punch */}
            <div className="ml-[4.25rem] md:ml-24 mt-6">
              <div className="bg-[#FF3D2E] rounded-2xl px-6 py-5 shadow-lg shadow-red-500/20">
                <p className="text-lg md:text-xl text-white font-black uppercase" style={headingStyle}>
                  {"👉"} R{"e\u0301"}sultat : tu n&apos;y vas jamais.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS — VISUAL ============ */}
      <section className="bg-[#FAF9F6] py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <h2
            className="text-3xl md:text-5xl text-center text-[#1A1C1A] mb-6 uppercase font-black"
            style={headingStyle}
          >
            3 secondes. C&apos;est tout.
          </h2>
          <p className="text-center text-gray-400 text-lg mb-16 md:mb-20">
            Pas de compte {"a\u0300"} cr{"e\u0301"}er, pas d&apos;app {"a\u0300"} t{"e\u0301"}l{"e\u0301"}charger.
          </p>

          <div className="grid md:grid-cols-3 gap-6 md:gap-10">
            {/* Step 1 — Reel */}
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 bg-[#FF3D2E] rounded-full flex items-center justify-center text-white font-black text-sm mb-5">
                1
              </div>
              {/* Phone mockup */}
              <div className="w-full max-w-[240px] bg-[#1A1C1A] rounded-[2rem] p-3 pb-4 shadow-2xl mb-6">
                <div className="bg-[#2A2C2A] rounded-[1.4rem] p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600" />
                    <div>
                      <div className="w-20 h-2.5 bg-white/30 rounded-full" />
                      <div className="w-12 h-2 bg-white/15 rounded-full mt-1.5" />
                    </div>
                  </div>
                  <div className="w-full h-28 bg-white/10 rounded-xl flex items-center justify-center">
                    <span className="text-3xl">{"🍝"}</span>
                  </div>
                  <div className="flex justify-center gap-6 pt-1">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c0 0-8.25-4.5-8.25-11.25C3.75 5.25 6.75 3 9.75 3c1.65 0 2.25.75 2.25.75S12.75 3 14.25 3c3 0 6 2.25 6 6 0 6.75-8.25 11.25-8.25 11.25z" /></svg>
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M22 3L9.218 10.083M22 3l-9.782 14.521L9.218 10.083M22 3L9.218 10.083M2 10l7.218.083M9.218 10.083L12.218 21" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
                  </div>
                </div>
              </div>
              <h3 className="font-black text-[#1A1C1A] text-lg uppercase mb-1" style={headingStyle}>
                Tu vois un reel de ouf
              </h3>
              <p className="text-gray-400 text-sm">
                Appuie sur Partager
              </p>
            </div>

            {/* Step 2 — Share sheet */}
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 bg-[#FF3D2E] rounded-full flex items-center justify-center text-white font-black text-sm mb-5">
                2
              </div>
              {/* Phone mockup — share sheet */}
              <div className="w-full max-w-[240px] bg-[#1A1C1A] rounded-[2rem] p-3 pb-4 shadow-2xl mb-6">
                <div className="bg-[#2A2C2A] rounded-[1.4rem] p-4 space-y-3">
                  <div className="flex justify-center gap-5 pb-2">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /></svg>
                      </div>
                      <span className="text-[10px] text-white/60">WhatsApp</span>
                    </div>
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
                      </div>
                      <span className="text-[10px] text-white/60">Partager</span>
                    </div>
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.06a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.343 8.57" /></svg>
                      </div>
                      <span className="text-[10px] text-white/60">Copier</span>
                    </div>
                  </div>
                  <div className="border-t border-white/10" />
                  <div className="bg-[#FF3D2E] rounded-xl px-4 py-3 flex items-center gap-3">
                    <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-[#FF3D2E] text-xs font-black">S</span>
                    </div>
                    <span className="text-white font-bold text-sm">Spotly</span>
                    <span className="text-white/70 text-xs ml-auto">{"← ici !"}</span>
                  </div>
                  <div className="flex items-center gap-3 px-1 opacity-40">
                    <div className="w-7 h-7 bg-white/20 rounded-full" />
                    <span className="text-white/50 text-sm">Ajouter {"a\u0300"} la liste</span>
                  </div>
                </div>
              </div>
              <h3 className="font-black text-[#1A1C1A] text-lg uppercase mb-1" style={headingStyle}>
                Choisis Spotly
              </h3>
              <p className="text-gray-400 text-sm">
                1 clic dans le menu de partage
              </p>
            </div>

            {/* Step 3 — Saved */}
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 bg-[#FF3D2E] rounded-full flex items-center justify-center text-white font-black text-sm mb-5">
                3
              </div>
              {/* Phone mockup — saved result */}
              <div className="w-full max-w-[240px] bg-[#1A1C1A] rounded-[2rem] p-3 pb-4 shadow-2xl mb-6">
                <div className="bg-white rounded-[1.4rem] p-5 space-y-3">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-[#FF3D2E] rounded-full flex items-center justify-center">
                        <span className="text-white text-[8px] font-black">S</span>
                      </div>
                      <span className="font-bold text-[#1A1C1A] text-sm">Nouveau spot</span>
                    </div>
                    <span className="text-green-500 text-xs font-bold flex items-center gap-1">
                      {"✅"} Sauv{"e\u0301"}
                    </span>
                  </div>
                  <div className="space-y-2.5 text-left">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-gray-400 w-14 flex-shrink-0">Nom</span>
                      <span className="text-[13px] font-semibold text-[#FF3D2E] bg-red-50 px-2.5 py-1 rounded-md flex-1">Ober Mamma</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-gray-400 w-14 flex-shrink-0">Adresse</span>
                      <span className="text-[13px] font-semibold text-[#FF3D2E] bg-red-50 px-2.5 py-1 rounded-md flex-1">107 Bd Richard-Lenoir</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-gray-400 w-14 flex-shrink-0">Cuisine</span>
                      <span className="text-[13px] font-semibold text-[#FF3D2E] bg-red-50 px-2.5 py-1 rounded-md flex-1">{"🇮🇹"} Italien</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-gray-400 w-14 flex-shrink-0">Quartier</span>
                      <span className="text-[13px] font-semibold text-[#FF3D2E] bg-red-50 px-2.5 py-1 rounded-md flex-1">Oberkampf</span>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="font-black text-[#1A1C1A] text-lg uppercase mb-1" style={headingStyle}>
                C&apos;est sauv{"e\u0301"}
              </h3>
              <p className="text-gray-400 text-sm">
                Tout est extrait automatiquement
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section className="bg-[#FAF9F6] py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <h2
            className="text-3xl md:text-5xl text-center text-[#1A1C1A] mb-16 uppercase font-black"
            style={headingStyle}
          >
            Tous tes spots, bien organis{"e\u0301"}s
          </h2>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 hover:shadow-md transition-all duration-300">
              <span className="text-3xl mb-4 block">{"📍"}</span>
              <h3
                className="font-black text-[#1A1C1A] text-base uppercase mb-2"
                style={headingStyle}
              >
                Carte int{"e\u0301"}gr{"e\u0301"}e
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Vois tous tes spots autour de toi
              </p>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 hover:shadow-md transition-all duration-300">
              <span className="text-3xl mb-4 block">{"🏷️"}</span>
              <h3
                className="font-black text-[#1A1C1A] text-base uppercase mb-2"
                style={headingStyle}
              >
                Tags & Filtres
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                &laquo;&nbsp;{"A\u0300"} tester&nbsp;&raquo;, &laquo;&nbsp;date&nbsp;&raquo;, &laquo;&nbsp;avec des potes&nbsp;&raquo;... Tu classes comme tu veux.
              </p>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 hover:shadow-md transition-all duration-300">
              <span className="text-3xl mb-4 block">{"📂"}</span>
              <h3
                className="font-black text-[#1A1C1A] text-base uppercase mb-2"
                style={headingStyle}
              >
                Par ville & quartier
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Tout est rang{"e\u0301"} automatiquement
              </p>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 hover:shadow-md transition-all duration-300">
              <span className="text-3xl mb-4 block">{"⚡"}</span>
              <h3
                className="font-black text-[#1A1C1A] text-base uppercase mb-2"
                style={headingStyle}
              >
                En 1 clic
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Tu vois {"→"} tu envoies {"→"} c&apos;est sauvegard{"e\u0301"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VALUE SECTION ============ */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2
            className="text-3xl md:text-5xl text-[#1A1C1A] mb-10 uppercase font-black"
            style={headingStyle}
          >
            Des spots que tu vois...
            <br />
            aux spots o{"u\u0300"} tu vas
          </h2>

          <p className="text-lg text-gray-500 mb-8">
            Tes spots ne restent plus dans tes sauvegardes.
          </p>

          <div className="flex items-center justify-center gap-6 mb-8">
            <span className="bg-[#F4F3F1] px-6 py-3 rounded-full text-[#1A1C1A] font-bold text-sm uppercase tracking-wide">
              Clairs
            </span>
            <span className="bg-[#F4F3F1] px-6 py-3 rounded-full text-[#1A1C1A] font-bold text-sm uppercase tracking-wide">
              Accessibles
            </span>
            <span className="bg-[#F4F3F1] px-6 py-3 rounded-full text-[#1A1C1A] font-bold text-sm uppercase tracking-wide">
              Actionnables
            </span>
          </div>

          <p className="text-xl md:text-2xl font-bold text-[#1A1C1A]">
            {"👉"} Tu passes de &laquo;&nbsp;{"c\u0327"}a a l&apos;air cool&nbsp;&raquo; {"a\u0300"} &laquo;&nbsp;on y va ce soir&nbsp;&raquo;
          </p>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-[#FF3D2E] rounded-[3rem] p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_50%)]" />
            <div className="relative">
              <h2
                className="text-2xl md:text-4xl text-white mb-8 uppercase font-black leading-tight"
                style={headingStyle}
              >
                Arr{"e\u0302"}te de perdre les spots
                <br />
                que tu veux tester.
              </h2>
              <button
                onClick={handleCTA}
                className="bg-white text-[#1A1C1A] font-bold px-10 py-4 rounded-full text-sm uppercase tracking-wide hover:bg-gray-50 transition-all duration-300 shadow-xl"
              >
                Commencer avec Spotly
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-[#FAF9F6] border-t border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <span
            className="text-lg font-black text-[#1A1C1A] uppercase"
            style={headingStyle}
          >
            Spotly
          </span>
          <p className="text-xs text-gray-400">
            {"Fait avec \u2764\uFE0F pour les foodies"}
          </p>
        </div>
      </footer>
    </div>
  );
}
