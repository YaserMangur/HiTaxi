"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ShieldCheck,
  FileText,
  Activity,
  Building2,
  CheckCircle2,
  MapPin,
  Layers,
} from "lucide-react";

export default function HomePage() {
  const [activePortal, setActivePortal] = useState<
    "krankenkasse" | "klinik" | "partner"
  >("krankenkasse");

  return (
    <main className="w-full min-h-screen bg-[#F8F9FA] text-neutral-900 font-sans antialiased overflow-x-hidden selection:bg-[#FFCC00] selection:text-black">
      {/* 1. HERO SECTION */}
      <section className="relative w-full max-w-7xl mx-auto px-6 pt-32 pb-24 md:pt-40 md:pb-32 flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Left Side: Content & Brand Strategy */}
        <div className="w-full lg:w-1/2 flex flex-col items-start space-y-8 z-10">
          {/* Badge Tag */}
          <div className="inline-flex items-center gap-2 bg-black/[0.04] border border-black/[0.06] px-4 py-2 rounded-full backdrop-blur-md shadow-sm transition-all duration-300 hover:bg-black/[0.06]">
            <ShieldCheck className="w-4 h-4 text-[#FFCC00]" />
            <span className="text-xs font-semibold tracking-wider uppercase text-neutral-600">
              Zertifizierter Partner der Krankenkassen
            </span>
          </div>

          {/* Big Typography with Dual-Color Style */}
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-neutral-900">
            Intelligente <br />
            <span className="text-neutral-400">Patientenmobilität.</span>
          </h1>

          <p className="text-lg md:text-xl text-neutral-500 max-w-lg font-medium leading-relaxed">
            Die zentrale Plattform für Krankenkassen, Kliniken und
            Transportunternehmer in Deutschland. Krankenfahrten digital,
            transparent und absolut rechtssicher abrechnen.
          </p>

          {/* Capsule Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-4">
            <button className="group h-14 px-8 rounded-[20px] bg-black text-white font-semibold flex items-center justify-center gap-3 transition-all duration-500 ease-out hover:bg-[#FFCC00] hover:text-black shadow-[0_20px_40px_-12px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_40px_-12px_rgba(255,204,0,0.4)] hover:-translate-y-0.5">
              Kooperation starten
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
            <button className="h-14 px-8 rounded-[20px] bg-white border border-neutral-200 text-neutral-800 font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:bg-neutral-50 hover:border-neutral-300">
              Krankenfahrt buchen
            </button>
          </div>

          {/* Trust Checkmarks */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 pt-6 w-full border-t border-neutral-200/60">
            <div className="flex items-center gap-2.5 text-sm font-medium text-neutral-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span>§ 60 SGB V Konformität</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-medium text-neutral-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span>DTA Abrechnung nach § 105</span>
            </div>
          </div>
        </div>

        {/* Right Side: Modern Minimal Live SVG/CSS Map Panel (Replaces 3D Character) */}
        <div className="w-full lg:w-1/2 flex items-center justify-center relative">
          {/* Subtle Outer Glow & Mesh */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FFCC00]/5 to-transparent rounded-[40px] filter blur-2xl -z-10" />

          {/* Main Map Board */}
          <div className="relative w-full aspect-[4/3] bg-neutral-950 rounded-[36px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.25)] border border-neutral-800 overflow-hidden flex items-center justify-center">
            {/* Dark Styled Background Grid */}
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:32px_32px]" />

            {/* SVG Abstract German Route Network */}
            <svg
              className="absolute inset-0 w-full h-full opacity-40 p-8"
              viewBox="0 0 400 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M50 150 C 120 80, 180 220, 250 120 S 320 60, 350 160"
                stroke="#555"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <path
                d="M80 80 L 150 200 L 280 220 L 320 100"
                stroke="#444"
                strokeWidth="1.5"
              />
              {/* Highlight Active Flow Line */}
              <path
                d="M150 200 C 200 150, 240 120, 280 220"
                stroke="#FFCC00"
                strokeWidth="2.5"
                className="animate-pulse"
              />
            </svg>

            {/* Pulsing Map Markers */}
            <div className="absolute top-[30%] left-[25%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="relative flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-white shadow-md"></span>
              </span>
              <div className="mt-1 bg-neutral-900/90 text-[10px] text-neutral-400 font-medium px-2 py-0.5 rounded-md border border-neutral-800 whitespace-nowrap">
                Klinikum Nord
              </div>
            </div>

            <div className="absolute top-[65%] left-[70%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="relative flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFCC00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-[#FFCC00] shadow-md flex items-center justify-center">
                  <span className="w-2 h-2 bg-black rounded-full" />
                </span>
              </span>
              <div className="mt-1 bg-neutral-900/90 text-[10px] text-white font-semibold px-2 py-0.5 rounded-md border border-[#FFCC00]/30 whitespace-nowrap shadow-[0_0_12px_rgba(255,204,0,0.2)]">
                HiTaxi Krankentransport
              </div>
            </div>

            {/* Glassmorphic Floating Overlays (Matching Your Theme Sample) */}
            <div className="absolute bottom-6 left-6 right-6 bg-neutral-900/75 backdrop-blur-xl border border-neutral-800 p-5 rounded-[24px] shadow-2xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#FFCC00]/10 border border-[#FFCC00]/20 flex items-center justify-center text-[#FFCC00]">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-neutral-400 font-medium">
                    Live Krankenfahrt-Status
                  </div>
                  <div className="text-sm text-neutral-100 font-bold tracking-tight">
                    Echtzeit § 60 Validierung...
                  </div>
                </div>
              </div>
              <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl text-emerald-400 text-xs font-bold uppercase tracking-wider">
                Aktiv
              </div>
            </div>

            {/* Small Side Indicator Glass Card */}
            <div className="absolute top-6 right-6 bg-neutral-900/70 backdrop-blur-md border border-neutral-800 px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#FFCC00]" />
              <span className="text-xs font-semibold text-neutral-200 tracking-wide">
                Region: Ganz Deutschland
              </span>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-neutral-200/60 max-w-7xl mx-auto" />

      {/* 2. THREE ARCHITECTURAL PORTALS (Krankenkassen, Kliniken, Partner) */}
      <section
        id="portale"
        className="w-full max-w-7xl mx-auto px-6 py-24 md:py-32"
      >
        {/* Section Title Block */}
        <div className="flex flex-col items-start space-y-4 mb-16 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-black/[0.04] border border-black/[0.06] px-3 py-1.5 rounded-full">
            <Layers className="w-3.5 h-3.5 text-[#FFCC00]" />
            <span className="text-[11px] font-bold tracking-wider uppercase text-neutral-500">
              Das HiTaxi Ökosystem
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-neutral-900">
            Zentrale Zugangspunkte <br />
            <span className="text-neutral-400">für alle Akteure.</span>
          </h2>
        </div>

        {/* Dynamic Tab Switchers (Capsule Style) */}
        <div className="inline-flex p-1.5 bg-neutral-200/60 backdrop-blur-sm rounded-[24px] mb-12 border border-neutral-300/40 w-full max-w-xl">
          <button
            onClick={() => setActivePortal("krankenkasse")}
            className={`flex-1 h-12 text-xs md:text-sm font-bold rounded-[18px] transition-all duration-300 ${
              activePortal === "krankenkasse"
                ? "bg-white text-black shadow-sm"
                : "text-neutral-500 hover:text-neutral-800"
            }`}
          >
            Für Krankenkassen
          </button>
          <button
            onClick={() => setActivePortal("klinik")}
            className={`flex-1 h-12 text-xs md:text-sm font-bold rounded-[18px] transition-all duration-300 ${
              activePortal === "klinik"
                ? "bg-white text-black shadow-sm"
                : "text-neutral-500 hover:text-neutral-800"
            }`}
          >
            Für Kliniken
          </button>
          <button
            onClick={() => setActivePortal("partner")}
            className={`flex-1 h-12 text-xs md:text-sm font-bold rounded-[18px] transition-all duration-300 ${
              activePortal === "partner"
                ? "bg-white text-black shadow-sm"
                : "text-neutral-500 hover:text-neutral-800"
            }`}
          >
            Für Unternehmer
          </button>
        </div>

        {/* Tab Display Panel Container */}
        <div className="bg-white border border-neutral-200 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.03)] rounded-[32px] p-8 md:p-12 min-h-[380px] flex flex-col md:flex-row items-center justify-between gap-12 transition-all duration-500">
          <div className="w-full md:w-1/2 space-y-6">
            {activePortal === "krankenkasse" && (
              <>
                <div className="w-12 h-12 rounded-[16px] bg-[#FFCC00]/10 flex items-center justify-center text-neutral-900 border border-[#FFCC00]/20">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                  Krankenkassen Portal
                </h3>
                <p className="text-neutral-500 font-medium leading-relaxed">
                  Volle Kontrolle über Budgets und Verordnungen. Automatisierte
                  Rechnungsprüfung nach gesetzlichen Tarifen reduziert manuelle
                  Prüfaufwände um über 80% und verhindert Abrechnungsbetrug
                  effektiv.
                </p>
              </>
            )}

            {activePortal === "klinik" && (
              <>
                <div className="w-12 h-12 rounded-[16px] bg-[#FFCC00]/10 flex items-center justify-center text-neutral-900 border border-[#FFCC00]/20">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                  Kliniken & Spitäler Portal
                </h3>
                <p className="text-neutral-500 font-medium leading-relaxed">
                  Entlasten Sie Ihr Pflegepersonal. Entlassungs- und
                  Verlegungsfahrten können mit nur einem Klick direkt digital
                  angefordert werden. Die Zuweisung an qualifizierte
                  Transportdienste erfolgt vollautomatisch.
                </p>
              </>
            )}

            {activePortal === "partner" && (
              <>
                <div className="w-12 h-12 rounded-[16px] bg-[#FFCC00]/10 flex items-center justify-center text-neutral-900 border border-[#FFCC00]/20">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                  Taxi & Mietwagen Dispatch
                </h3>
                <p className="text-neutral-500 font-medium leading-relaxed">
                  Planbare Krankenfahrten direkt in Ihre Disposition empfangen.
                  Vollständig digitale Abrechnung über das integrierte DTA-Modul
                  beschleunigt Ihren Cashflow erheblich – Auszahlungen erfolgen
                  ohne wochenlange Verzögerungen.
                </p>
              </>
            )}

            <div className="pt-4">
              <button className="h-12 px-6 rounded-[16px] bg-neutral-900 text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-black transition-colors">
                Zugang beantragen
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Graphical Micro-interface Preview Area */}
          <div className="w-full md:w-1/2 bg-[#F8F9FA] rounded-[24px] border border-neutral-200/80 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                System-Protokoll
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            {activePortal === "krankenkasse" && (
              <div className="space-y-3">
                <div className="bg-white p-3.5 rounded-xl border border-neutral-200 flex justify-between items-center text-xs">
                  <span className="font-semibold text-neutral-700">
                    Genehmigung § 60 SGB V
                  </span>
                  <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-md">
                    Erfolgreich
                  </span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-neutral-200 flex justify-between items-center text-xs">
                  <span className="font-semibold text-neutral-700">
                    DTA Abrechnungsdatei
                  </span>
                  <span className="text-neutral-500 font-medium">
                    Bereitgestellt (XML)
                  </span>
                </div>
              </div>
            )}

            {activePortal === "klinik" && (
              <div className="space-y-3">
                <div className="bg-white p-3.5 rounded-xl border border-neutral-200 flex justify-between items-center text-xs">
                  <span className="font-semibold text-neutral-700">
                    Entlassungsfahrt Station 4
                  </span>
                  <span className="text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded-md">
                    Fahrzeug rollt
                  </span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-neutral-200 flex justify-between items-center text-xs">
                  <span className="font-semibold text-neutral-700">
                    Rollstuhl-Spezifikation
                  </span>
                  <span className="text-neutral-600 bg-neutral-100 px-2 py-1 rounded-md">
                    Verifiziert
                  </span>
                </div>
              </div>
            )}

            {activePortal === "partner" && (
              <div className="space-y-3">
                <div className="bg-white p-3.5 rounded-xl border border-neutral-200 flex justify-between items-center text-xs">
                  <span className="font-semibold text-neutral-700">
                    Automatische Preiskalkulation
                  </span>
                  <span className="text-neutral-900 font-bold">
                    Tarifgebiet NRW
                  </span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-neutral-200 flex justify-between items-center text-xs">
                  <span className="font-semibold text-neutral-700">
                    Auszahlungsstatus
                  </span>
                  <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-md">
                    Innerhalb 48h
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. HEALTHCARE TRUST METRICS */}
      <section className="w-full bg-neutral-950 text-white py-20 border-t border-neutral-800">
        <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-black tracking-tight text-[#FFCC00]">
              99.8%
            </div>
            <div className="text-xs md:text-sm text-neutral-400 font-semibold tracking-wide uppercase">
              Abrechnungsgenauigkeit
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-black tracking-tight text-white">
              &lt; 3 Sek.
            </div>
            <div className="text-xs md:text-sm text-neutral-400 font-semibold tracking-wide uppercase">
              Verordnungs-Check
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-black tracking-tight text-white">
              100%
            </div>
            <div className="text-xs md:text-sm text-neutral-400 font-semibold tracking-wide uppercase">
              DSGVO Konform
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-black tracking-tight text-[#FFCC00]">
              Mio. €
            </div>
            <div className="text-xs md:text-sm text-neutral-400 font-semibold tracking-wide uppercase">
              Eingesparte Kosten
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
