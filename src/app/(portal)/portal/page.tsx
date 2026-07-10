"use client";

import React, { useState } from "react";
import {
  Shield,
  HeartPulse,
  Stethoscope,
  Users,
  GraduationCap,
  Building,
  Hotel,
  Utensils,
  Building2,
  Landmark,
  Briefcase,
  Plane,
  Train,
  Bus,
  Activity,
  Layers,
  ArrowLeft,
  Plus,
  CheckCircle2,
  FileText,
  Calendar,
} from "lucide-react";
import Link from "next/link";

const partnerCategories = [
  {
    id: "insurance",
    title: "Versicherungen (Krankenkassen)",
    icon: Shield,
    sub: "AOK, TK, Barmer, DAK, IKK, BKK, Private",
    status: "active",
  },
  {
    id: "hospital",
    title: "Krankenhäuser & Kliniken",
    icon: HeartPulse,
    sub: "Krankenhaus, Kliniken, Reha-Zentren, Dialyse",
    status: "active",
  },
  {
    id: "arzt",
    title: "Arztpraxen",
    icon: Stethoscope,
    sub: "Hausarzt, Facharzt, Zahnarzt",
    status: "active",
  },
  {
    id: "care",
    title: "Pflegeeinrichtungen",
    icon: Users,
    sub: "Pflegeheim, Seniorenheim, Pflegedienst",
    status: "active",
  },
  {
    id: "school",
    title: "Schulen & Kitas",
    icon: GraduationCap,
    sub: "Grundschule, Oberschule, Gymnasium",
    status: "active",
  },
  {
    id: "uni",
    title: "Universitäten",
    icon: Building,
    sub: "Hochschulen, Forschungszentren",
    status: "upcoming",
  },
  {
    id: "hotel",
    title: "Hotels & Resorts",
    icon: Hotel,
    sub: "Hotels, Business Hotels, Resorts",
    status: "upcoming",
  },
  {
    id: "restaurant",
    title: "Restaurants & Events",
    icon: Utensils,
    sub: "Event Locations, Konferenzen, Hochzeiten",
    status: "upcoming",
  },
  {
    id: "company",
    title: "Unternehmen (B2B)",
    icon: Building2,
    sub: "KMU, Großunternehmen, Holdings",
    status: "active",
  },
  {
    id: "bank",
    title: "Banken & Finanzen",
    icon: Landmark,
    sub: "Banken, Sparkassen, Finanzdienstleister",
    status: "upcoming",
  },
  {
    id: "travel",
    title: "Reisebüros & Veranstalter",
    icon: Briefcase,
    sub: "Tourismus, Reiseveranstalter",
    status: "upcoming",
  },
  {
    id: "airline",
    title: "Airlines & Flughäfen",
    icon: Plane,
    sub: "Fluggesellschaften, Flughafentransfers",
    status: "upcoming",
  },
  {
    id: "bahn",
    title: "Bahnunternehmen",
    icon: Train,
    sub: "Deutsche Bahn, Metronom, NordWestBahn",
    status: "active",
  },
  {
    id: "bus",
    title: "Fernbus Anbieter",
    icon: Bus,
    sub: "FlixBus u.a. Fernlinien",
    status: "upcoming",
  },
  {
    id: "ticket",
    title: "Ticket- & Buchungsplattformen",
    icon: Layers,
    sub: "Check24, Omio, API-Systeme",
    status: "upcoming",
  },
  {
    id: "behoerden",
    title: "Behörden & Ämter",
    icon: Activity,
    sub: "Jobcenter, Sozialamt, Jugendamt, Kommunen",
    status: "active",
  },
];

export default function PartnerPortalDirectory() {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [fahrtscheinSuccess, setFahrtscheinSuccess] = useState(false);
  const [eventSuccess, setEventSuccess] = useState(false);

  return (
    <div className="min-h-screen bg-[#F3F4F6] p-6 md:p-12 font-sans">
      <div className="max-w-7xl w-full mx-auto space-y-8">
        {/* Navigation & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Link
                href="/"
                className="hover:text-[#1A1A1A] flex items-center gap-1 transition"
              >
                <ArrowLeft className="w-4 h-4" /> Hub
              </Link>
              <span>/</span>
              <button
                onClick={() => setActiveTab(null)}
                className="hover:underline text-gray-900 font-medium"
              >
                Partner Portal
              </button>
              {activeTab && (
                <>
                  <span>/</span>
                  <span className="text-gray-900 font-bold capitalize">
                    {activeTab} Dashboard
                  </span>
                </>
              )}
            </div>
            <h1 className="text-3xl font-black text-[#1A1A1A]">
              HiTaxi Partner Ökosystem
            </h1>
            <p className="text-gray-500 text-sm">
              Zentrale Schnittstelle für die digitale Transportlogistik und
              integrierte Fahrtschein-Abrechnung.
            </p>
          </div>

          <div className="flex gap-3 text-xs font-bold">
            <div className="bg-white px-4 py-2.5 rounded-xl border border-gray-200 shadow-sm">
              Schnittstellen:{" "}
              <span className="text-[#1A1A1A] font-black">
                16 Aktiv/Geplant
              </span>
            </div>
            <div className="bg-[#FFCC00] text-[#1A1A1A] px-4 py-2.5 rounded-xl shadow-sm">
              Infrastruktur-Bereit:{" "}
              <span className="font-black">Deutschlandweit</span>
            </div>
          </div>
        </div>

        {/* Conditional Rendering: Main Grid vs Active Dashboard Tool */}
        {!activeTab ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnerCategories.map((cat, idx) => {
              const IconComponent = cat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:border-gray-300"
                >
                  <div className="space-y-3">
                    <div
                      className={`p-3 rounded-xl w-fit ${
                        cat.status === "active"
                          ? "bg-yellow-50 text-[#1A1A1A]"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-[#1A1A1A]">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                        {cat.sub}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span
                      className={`text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded ${
                        cat.status === "active"
                          ? "text-emerald-600 bg-emerald-50"
                          : "text-gray-400 bg-gray-100"
                      }`}
                    >
                      {cat.status === "active" ? "Bereit / API" : "Demnächst"}
                    </span>
                    {cat.status === "active" && (
                      <button
                        onClick={() => setActiveTab(cat.id)}
                        className="text-xs font-bold text-[#1A1A1A] hover:underline flex items-center gap-0.5"
                      >
                        Öffnen →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Sub-Interface: Operational Tools */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Side: Dynamic Workspace Area based on Selection */}
            <div className="lg:col-span-2 space-y-6">
              {/* Tool 1: Digitaler Fahrtschein (For Health/Insurance Categories) */}
              {["insurance", "hospital", "arzt", "care"].includes(
                activeTab
              ) && (
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-4">
                    <FileText className="w-6 h-6 text-yellow-600" />
                    <h2 className="text-xl font-bold text-[#1A1A1A]">
                      Digitalen Fahrtschein ausstellen
                    </h2>
                  </div>

                  {fahrtscheinSuccess ? (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold">
                          Fahrtschein erfolgreich übermittelt!
                        </h4>
                        <p className="text-sm mt-1">
                          Der Auftrag wurde an das HiTaxi-Dispatched-System
                          übergeben و ein zertifizierter Fahrdienstleister wird
                          zugewiesen.
                        </p>
                        <button
                          onClick={() => setFahrtscheinSuccess(false)}
                          className="text-xs font-bold underline mt-3 block"
                        >
                          Neuen Fahrtschein erstellen
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setFahrtscheinSuccess(true);
                      }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                            Patientenname / Versichertennummer
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="z.B. Max Mustermann / A123456789"
                            className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-[#FFCC00]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                            Transportart
                          </label>
                          <select className="w-full border border-gray-200 rounded-xl p-3 text-sm bg-white focus:outline-none focus:border-[#FFCC00]">
                            <option>Krankenfahrt (Sitzend)</option>
                            <option>Dialysefahrt</option>
                            <option>Reha-Verlegung</option>
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                            Abholort (Start)
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Straße, Nr, PLZ, Stadt"
                            className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-[#FFCC00]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                            Zielort
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Klinik / Praxis Name oder Adresse"
                            className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-[#FFCC00]"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-[#1A1A1A] hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-xl transition flex items-center justify-center gap-2"
                      >
                        <Plus className="w-4 h-4" /> Fahrtschein digital
                        signieren & senden
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Tool 2: Event Mobility Management (For B2B / Schools / Corporate Categories) */}
              {["company", "school", "behoerden", "bahn"].includes(
                activeTab
              ) && (
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-4">
                    <Calendar className="w-6 h-6 text-yellow-600" />
                    <h2 className="text-xl font-bold text-[#1A1A1A]">
                      Event Mobility Management
                    </h2>
                  </div>

                  {eventSuccess ? (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold">
                          Mobilitäts-Event erfolgreich angelegt!
                        </h4>
                        <p className="text-sm mt-1">
                          Einladungen, Live-Tracking-Links und SMS/E-Mails
                          wurden automatisch an die eingegebene Gästeliste
                          versendet.
                        </p>
                        <button
                          onClick={() => setEventSuccess(false)}
                          className="text-xs font-bold underline mt-3 block"
                        >
                          Neues Event planen
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setEventSuccess(true);
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                          Event-Name / Projektbezeichnung
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="z.B. Vorstandssitzung Hamburg / Bahnersatzverkehr Linie X"
                          className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-[#FFCC00]"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                            Benötigte Fahrzeugklasse
                          </label>
                          <select className="w-full border border-gray-200 rounded-xl p-3 text-sm bg-white focus:outline-none focus:border-[#FFCC00]">
                            <option>Business Class (E-Klasse o.ä.)</option>
                            <option>
                              Luxus / VIP (S-Klasse, V-Klasse Vans)
                            </option>
                            <option>Standard Taxi / Mietwagen Flotte</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                            Gästeanzahl / Passagierliste (CSV/Text)
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="z.B. 5 Manager (Namen & Mobilnummern)"
                            className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-[#FFCC00]"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-[#1A1A1A] hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-xl transition flex items-center justify-center gap-2"
                      >
                        Event erstellen & Dispatchen
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* Right Side: Account Settlement & Validation Level Indicator */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                <h3 className="font-bold text-sm uppercase text-gray-400 tracking-wider">
                  Abrechnung & Verifizierung
                </h3>

                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center">
                  <div>
                    <p className="text-xs font-medium text-gray-400">
                      Bonitäts-Rating
                    </p>
                    <p className="text-lg font-black text-emerald-600">
                      Level A (Premium)
                    </p>
                  </div>
                  <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
                </div>

                <div className="space-y-2 text-xs text-gray-500 leading-relaxed">
                  <p>
                    • Zahlungsziel:{" "}
                    <span className="font-bold text-gray-900">
                      Rechnung 30 Tage
                    </span>
                  </p>
                  <p>
                    • Schnittstelle:{" "}
                    <span className="font-bold text-gray-900">
                      Zentral-API Aktiv
                    </span>
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActiveTab(null)}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded-xl text-xs text-center transition block"
              >
                Zurück zur Übersicht
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
