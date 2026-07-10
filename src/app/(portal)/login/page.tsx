"use client";

import React, { useState } from "react";
import {
  Monitor,
  ShieldAlert,
  Lock,
  Building2,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PartnerLogin() {
  const [partnerType, setPartnerType] = useState("insurance");
  const [customerId, setCustomerId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // شبیه‌سازی لودینگ امنیتی متناسب با ساختار آلمان
    setTimeout(() => {
      setIsLoading(false);
      // انتقال مستقیم به داشبورد پورتال پس از تایید
      window.location.href = "/portal";
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex flex-col justify-between p-6 font-sans">
      {/* Top Header */}
      <header className="max-w-6xl w-full mx-auto flex justify-between items-center">
        <div className="text-2xl font-black text-[#1A1A1A]">
          Hi<span className="text-[#FFCC00]">Taxi</span>{" "}
          <span className="text-sm font-normal text-gray-400">
            | B2B Portal
          </span>
        </div>
        <Link
          href="/"
          className="text-xs text-gray-500 hover:text-gray-900 flex items-center gap-1 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Zurück zum Hub
        </Link>
      </header>

      {/* Login Card Container */}
      <div className="max-w-md w-full mx-auto my-auto bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Card Header Indication */}
        <div className="p-6 bg-[#1A1A1A] text-white flex items-center gap-3">
          <div className="p-2 bg-yellow-400 text-gray-950 rounded-lg">
            <Monitor className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-base">Partner-Zentrallogin</h1>
            <p className="text-xs text-gray-400">
              Sichere Verbindung zum HiTaxi-Infrastruktur-Netzwerk
            </p>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleLogin} className="p-8 space-y-5">
          {/* Partner Category Selector */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase text-gray-400 tracking-wider mb-1.5">
              Institutionstyp / Bereich
            </label>
            <select
              value={partnerType}
              onChange={(e) => setPartnerType(e.target.value)}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm bg-gray-50 font-medium focus:outline-none focus:border-[#FFCC00] focus:bg-white transition"
            >
              <option value="insurance">Versicherungen / Krankenkassen</option>
              <option value="hospital">Krankenhäuser & Kliniken</option>
              <option value="school">Schulen & Bildungseinrichtungen</option>
              <option value="corporate">Unternehmen & KMU</option>
              <option value="authorities">
                Behörden & Ämter (Jobcenter/Sozialamt)
              </option>
            </select>
          </div>

          {/* B2B Customer ID Identification */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase text-gray-400 tracking-wider mb-1.5">
              HiTaxi Kundennummer / IK-Nummer
            </label>
            <div className="relative">
              <Building2 className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
              <input
                type="text"
                required
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
                placeholder="z.B. HTX-4000-AOK"
                className="w-full border border-gray-200 rounded-xl p-3 pl-10 text-sm focus:outline-none focus:border-[#FFCC00] transition"
              />
            </div>
          </div>

          {/* Username / Mail */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase text-gray-400 tracking-wider mb-1.5">
              Benutzerkennung / Admin-E-Mail
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="b2b.admin@organisation.de"
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-[#FFCC00] transition"
            />
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-[10px] font-extrabold uppercase text-gray-400 tracking-wider">
                Passwort
              </label>
              <a
                href="#"
                className="text-[11px] font-bold text-gray-400 hover:text-gray-600 underline"
              >
                Passwort vergessen?
              </a>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-gray-200 rounded-xl p-3 pl-10 text-sm focus:outline-none focus:border-[#FFCC00] transition"
              />
            </div>
          </div>

          {/* Security Notice */}
          <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl flex items-start gap-2 text-[11px] text-gray-500 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span>
              Dieses System ist nach BDSG (Bundesdatenschutzgesetz) geschützt.
              Zugriffe werden lückenlos protokolliert.
            </span>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#1A1A1A] hover:bg-gray-800 disabled:bg-gray-400 text-white font-bold py-3.5 px-6 rounded-xl transition flex items-center justify-center gap-2 mt-2 text-sm shadow-sm"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Verifizierung läuft...
              </span>
            ) : (
              <>
                <span>Sicher einloggen</span>
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Info Footer within Card */}
        <div className="p-4 bg-gray-50 text-center border-t border-gray-100 text-xs text-gray-400">
          Haben Sie noch keinen B2B-Zugang?{" "}
          <a
            href="mailto:partner@26026.de"
            className="text-gray-600 font-bold hover:underline"
          >
            Kooperation anfragen
          </a>
        </div>
      </div>

      {/* Page Footer */}
      <footer className="max-w-6xl w-full mx-auto border-t border-gray-200 pt-6 text-center text-[11px] text-gray-400">
        HiTaxi Security Infrastructure • Verschlüsselung nach Bankenstandard
        (SSL/TLS)
      </footer>
    </div>
  );
}
