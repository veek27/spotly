"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import Logo from "@/components/Logo";

export default function LoginScreen() {
  const { signInWithEmail, signInWithGoogle } = useAuth();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await signInWithEmail(email);
    if (error) {
      setError(error);
    } else {
      setSent(true);
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    setError("");
    const { error } = await signInWithGoogle();
    if (error) {
      setError(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <Logo size={48} />
          </div>
          <h1 className="text-3xl font-black uppercase text-gray-900 mb-2" style={{ fontFamily: "var(--font-brand)", letterSpacing: "-0.05em" }}>Spotly</h1>
          <p className="text-gray-500 text-sm">
            Sauvegarde tes spots Instagram
          </p>
        </div>

        {sent ? (
          <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
            <div className="text-4xl mb-4">📧</div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              Check tes mails !
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              Un lien de connexion a été envoyé à <strong>{email}</strong>.
              Clique dessus pour te connecter.
            </p>
            <button
              onClick={() => setSent(false)}
              className="text-[#FF3D2E] text-sm font-medium"
            >
              Changer d&apos;email
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {/* Google Sign In */}
            <button
              onClick={handleGoogle}
              className="w-full bg-white text-gray-700 font-semibold py-3.5 rounded-xl border border-gray-200 hover:bg-gray-50 hover:shadow-sm transition flex items-center justify-center gap-3"
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continuer avec Google
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400">ou par email</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Email Sign In */}
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-3 border border-gray-100"
            >
              <input
                type="email"
                placeholder="Ton adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 text-gray-900 placeholder-gray-400"
              />

              <button
                type="submit"
                disabled={loading || !email}
                className="w-full bg-[#FF3D2E] text-white font-semibold py-3 rounded-xl hover:bg-[#BC0004] transition disabled:opacity-50"
              >
                {loading ? "Envoi..." : "Se connecter par email"}
              </button>

              <p className="text-xs text-gray-400 text-center">
                Tu recevras un lien magique. Pas de mot de passe !
              </p>
            </form>

            {error && (
              <p className="text-red-500 text-xs text-center bg-red-50 p-2 rounded-xl">{error}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
