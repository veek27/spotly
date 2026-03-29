"use client";

type View = "list" | "map";

interface BottomNavProps {
  current: View;
  onChange: (view: View) => void;
}

export default function BottomNav({ current, onChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-lg mx-auto flex">
        <button
          onClick={() => onChange("list")}
          className={`flex-1 flex flex-col items-center py-3 text-xs font-medium transition ${
            current === "list" ? "text-[#FF3D2E]" : "text-gray-400"
          }`}
        >
          <svg
            className="w-5 h-5 mb-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
          Liste
        </button>
        <button
          onClick={() => onChange("map")}
          className={`flex-1 flex flex-col items-center py-3 text-xs font-medium transition ${
            current === "map" ? "text-[#FF3D2E]" : "text-gray-400"
          }`}
        >
          <svg
            className="w-5 h-5 mb-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          Carte
        </button>
      </div>
    </nav>
  );
}
