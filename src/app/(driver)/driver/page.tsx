"use client";

import React, { useState } from "react";
import {
  Car,
  ShieldCheck,
  CheckSquare,
  Square,
  ChevronRight,
  ArrowLeft,
  Upload,
  FileText,
  Sparkles,
  Building2,
  UserCheck,
} from "lucide-react";
import Link from "next/link";

// لیست تمامی خدماتی که یک شرکت حمل‌ونقل می‌تواند ارائه دهد
const leistungenList = [
  { id: "taxi", label: "Taxi (Regulärer Tarif)" },
  { id: "mietwagen", label: "Mietwagen (Freier Mietwagenverkehr)" },
  { id: "flughafen", label: "Flughafentransfer" },
  { id: "kranken", label: "Krankenfahrten (Sitzend)" },
  { id: "versicherung", label: "Versicherungsfahrten" },
  { id: "business", label: "Business Class" },
  { id: "luxus", label: "Luxusfahrten (VIP / Chauffeur)" },
  { id: "event", label: "Event Shuttle" },
  { id: "schueler", label: "Schülerfahrten" },
  { id: "rollstuhl", label: "Rollstuhltransport" },
  { id: "kurier", label: "Kurierdienst (Dokumente & Pakete)" },
  { id: "bus", label: "Bus Service" },
];

export default function FahrdienstleisterAuth() {
  const [step, setStep] = useState<
    "login" | "services" | "details" | "profile"
  >("login");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [companyName, setCompanyName] = useState("StadtTaxi Oldenburg");

  // مدیریت انتخاب سرویس‌ها
  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter((s) => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] p-6 md:p-12 font-sans flex flex-col justify-between">
      {/* Header */}
      <div className="max-w-4xl w-full mx-auto flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-2 bg-white rounded-xl shadow-sm hover:bg-gray-50 transition"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </Link>
          <span className="text-xl font-black text-[#1A1A1A]">
            HiTaxi <span className="text-[#FFCC00]">Driver</span>
          </span>
        </div>
        <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          Fahrdienstleister Portal
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-4xl w-full mx-auto my-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
        {/* STEP 1: Login / Registrierung */}
        {step === "login" && (
          <div className="max-w-md mx-auto space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-2xl font-black text-[#1A1A1A]">
                Partner werden
              </h1>
              <p className="text-sm text-gray-500">
                Registrieren Sie Ihr Unternehmen oder loggen Sie sich ein.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                  Unternehmensname
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="z.B. StadtTaxi Oldenburg"
                  className="w-full border border-gray-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-[#FFCC00]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                  E-Mail-Adresse
                </label>
                <input
                  type="email"
                  placeholder="info@firma.de"
                  className="w-full border border-gray-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-[#FFCC00]"
                />
              </div>
              <button
                onClick={() => setStep("services")}
                className="w-full bg-[#1A1A1A] hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2"
              >
                <span>Weiter zur Leistungsauswahl</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Welche Leistungen bieten Sie an? */}
        {step === "services" && (
          <div className="space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <h1 className="text-2xl font-black text-[#1A1A1A]">
                Welche Leistungen bieten Sie an?
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Wählen Sie alle Transportdienste aus, die Ihr Unternehmen
                rechtmäßig durchführen kann.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {leistungenList.map((service) => {
                const isSelected = selectedServices.includes(service.id);
                return (
                  <div
                    key={service.id}
                    onClick={() => toggleService(service.id)}
                    className={`p-4 rounded-2xl border-2 cursor-pointer flex items-center justify-between transition-all ${
                      isSelected
                        ? "border-[#FFCC00] bg-yellow-50/40 font-semibold"
                        : "border-gray-100 bg-white hover:border-gray-300"
                    }`}
                  >
                    <span className="text-sm text-gray-900">
                      {service.label}
                    </span>
                    {isSelected ? (
                      <CheckSquare className="w-5 h-5 text-[#1A1A1A] fill-[#FFCC00]" />
                    ) : (
                      <Square className="w-5 h-5 text-gray-300" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-between">
              <button
                onClick={() => setStep("login")}
                className="text-sm font-bold text-gray-500 hover:underline"
              >
                Zurück
              </button>
              <button
                onClick={() => setStep("details")}
                disabled={selectedServices.length === 0}
                className="bg-[#1A1A1A] hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-xl transition disabled:opacity-50"
              >
                Zusatzdaten eingeben
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Zusatzdaten für spezifische Dienste */}
        {step === "details" && (
          <div className="space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <h1 className="text-2xl font-black text-[#1A1A1A]">
                Spezifische Zusatzinformationen
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Geben Sie die erforderlichen Dokumente و Nachweise für Ihre
                ausgewählten Dienste an.
              </p>
            </div>

            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
              {/* فرم پویا در صورت انتخاب Luxusfahrten */}
              {selectedServices.includes("luxus") && (
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
                  <h3 className="font-bold text-sm text-[#1A1A1A] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-yellow-600" />{" "}
                    Anforderungen für Luxusfahrten
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">
                        Fahrzeugmodelle (z.B. Mercedes S-Klasse)
                      </label>
                      <input
                        type="text"
                        placeholder="Modelle eingeben"
                        className="w-full bg-white border border-gray-200 rounded-xl p-2.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">
                        VIP-Zusatzleistungen
                      </label>
                      <input
                        type="text"
                        placeholder="z.B. WLAN, Wasser, Chauffeur im Anzug"
                        className="w-full bg-white border border-gray-200 rounded-xl p-2.5 text-xs focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">
                      Fahrzeugfotos hochladen
                    </label>
                    <div className="border-2 border-dashed border-gray-200 bg-white p-4 rounded-xl text-center cursor-pointer text-xs text-gray-400 flex items-center justify-center gap-2">
                      <Upload className="w-4 h-4" /> [Foto.jpg / PNG]
                    </div>
                  </div>
                </div>
              )}

              {/* فرم پویا در صورت انتخاب Krankenfahrten */}
              {selectedServices.includes("kranken") && (
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
                  <h3 className="font-bold text-sm text-[#1A1A1A] flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-600" /> Anforderungen
                    für Krankenfahrten
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">
                        Zulassungsnummer (IK-Aktenzeichen)
                      </label>
                      <input
                        type="text"
                        placeholder="IK-Nummer"
                        className="w-full bg-white border border-gray-200 rounded-xl p-2.5 text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 mb-1">
                        Medizinische Transportart
                      </label>
                      <select className="w-full bg-white border border-gray-200 rounded-xl p-2.5 text-xs focus:outline-none">
                        <option>Sitzend (normal)</option>
                        <option>Tragesessel / Rollstuhl</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* متن پیش‌فرض در صورتی که هیچکدام از بخش‌های فوق العاده حساس انتخاب نشده باشند */}
              {!selectedServices.includes("luxus") &&
                !selectedServices.includes("kranken") && (
                  <p className="text-sm text-gray-400 text-center py-6">
                    Für die ausgewählten Standard-Dienste sind keine weiteren
                    Sofort-Nachweise erforderlich.
                  </p>
                )}
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-between">
              <button
                onClick={() => setStep("services")}
                className="text-sm font-bold text-gray-500 hover:underline"
              >
                Zurück
              </button>
              <button
                onClick={() => setStep("profile")}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl transition"
              >
                Registrierung abschließen
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: پروفایل نهایی توانمندی‌ها (Fähigkeitsprofil) */}
        {step === "profile" && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
              <UserCheck className="w-8 h-8 text-emerald-600" />
              <div>
                <h2 className="text-xl font-bold text-emerald-900">
                  Konto erfolgreich verifiziert!
                </h2>
                <p className="text-sm text-emerald-700">
                  Ihr intelligentes Dispatching-Profil ist ab sofort im
                  HiTaxi-Netzwerk aktiv.
                </p>
              </div>
            </div>

            {/* کارت هویت و توانمندی شرکت */}
            <div className="border border-gray-200 rounded-2xl p-6 bg-gray-50/50 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-black text-gray-900">
                    {companyName}
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Hauptsitz: Oldenburg, Deutschland
                  </p>
                </div>
                <span className="bg-gray-900 text-[#FFCC00] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  Status: Level A Partner
                </span>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-3">
                  Aktive Leistungen (Echtzeit-Filter):
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {leistungenList.map((service) => {
                    const isActive = selectedServices.includes(service.id);
                    return (
                      <div key={service.id} className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isActive ? "bg-emerald-500" : "bg-red-400"
                          }`}
                        ></span>
                        <span
                          className={
                            isActive
                              ? "text-gray-900 font-medium"
                              : "text-gray-400 line-through"
                          }
                        >
                          {service.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => {
                  setStep("login");
                  setSelectedServices([]);
                }}
                className="bg-[#1A1A1A] hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-xl transition"
              >
                Anderes Unternehmen testen
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-4xl w-full mx-auto border-t border-gray-200 pt-4 text-center text-xs text-gray-400">
        HiTaxi Smart Dispatching Algorithms • Sicher • Zuverlässig •
        Automatisiert
      </footer>
    </div>
  );
}
