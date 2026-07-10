"use client";

import React, { useState } from "react";
import {
  MapPin,
  Car,
  Utensils,
  ArrowLeft,
  Navigation,
  Search,
  Clock,
  ChevronRight,
  User,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

export default function PassengerDesktopPortal() {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [isSearchingTaxi, setIsSearchingTaxi] = useState(false);

  const [rentDays, setRentDays] = useState("1");
  const [carType, setCarType] = useState("standard");

  const [foodSearch, setFoodSearch] = useState("");

  const handleTaxiOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchingTaxi(true);
    setTimeout(() => {
      alert(
        `Route wird berechnet: Von ${pickup} nach ${destination}. Suche nach verfügbaren Fahrzeugen...`
      );
      setIsSearchingTaxi(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] font-sans flex flex-col justify-between">
      <header className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="text-2xl font-black text-[#1A1A1A]">
              Hi<span className="text-[#FFCC00]">Taxi</span>{" "}
              <span className="text-sm font-bold text-gray-400">Passenger</span>
            </div>
            <nav className="hidden md:flex items-center gap-4 text-xs font-bold text-gray-500">
              <a
                href="#taxi"
                className="text-gray-900 hover:text-black transition"
              >
                Fahrt buchen
              </a>
              <a href="#rent" className="hover:text-black transition">
                Mietwagen
              </a>
              <a href="#eats" className="hover:text-black transition">
                HiEats
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-gray-100 px-4 py-2 rounded-xl flex items-center gap-2 border border-gray-200">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                <User className="w-3.5 h-3.5" /> Gast-Modus
              </span>
            </div>
            <Link
              href="/"
              className="text-xs text-gray-500 hover:text-gray-900 flex items-center gap-1 transition"
            >
              <ArrowLeft className="w-4 h-4" /> Hub
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 my-auto">
        <div className="lg:col-span-2 space-y-6">
          <section
            id="taxi"
            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6"
          >
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-2.5 bg-yellow-400 text-gray-950 rounded-xl">
                <Navigation className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-black text-[#1A1A1A]">
                  Fahrt jetzt buchen
                </h2>
                <p className="text-xs text-gray-400">
                  Geben Sie Start und Ziel ein, um die Live-Preise zu ermitteln
                </p>
              </div>
            </div>

            <form onSubmit={handleTaxiOrder} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <label className="block text-[10px] font-extrabold uppercase text-gray-400 tracking-wider mb-1">
                    Abholort (Start)
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-emerald-500 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      required
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      placeholder="Straße, Nr. oder Bahnhof (z.B. Oldenburg Hbf)"
                      className="w-full border border-gray-200 rounded-xl p-3 pl-10 text-sm focus:outline-none focus:border-[#FFCC00] transition"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-[10px] font-extrabold uppercase text-gray-400 tracking-wider mb-1">
                    Zielort (Destination)
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-red-500 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      required
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Wohin soll die Reise gehen?"
                      className="w-full border border-gray-200 rounded-xl p-3 pl-10 text-sm focus:outline-none focus:border-[#FFCC00] transition"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSearchingTaxi}
                className="w-full bg-[#1A1A1A] hover:bg-gray-800 disabled:bg-gray-400 text-white font-bold py-3.5 rounded-xl text-sm transition shadow-sm"
              >
                {isSearchingTaxi
                  ? "Preise werden live berechnet..."
                  : "Verfügbare Tarife anzeigen →"}
              </button>
            </form>
          </section>

          <section
            id="rent"
            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-5"
          >
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-2.5 bg-gray-100 text-gray-900 rounded-xl">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#1A1A1A]">
                  Mietwagen / Chauffeur Service
                </h2>
                <p className="text-xs text-gray-400">
                  Exklusive Fahrzeuge tageweise oder als Festpreis buchen
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-extrabold uppercase text-gray-400 tracking-wider mb-1">
                  Mietdauer (Tage)
                </label>
                <select
                  value={rentDays}
                  onChange={(e) => setRentDays(e.target.value)}
                  className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3 text-sm focus:outline-none focus:border-[#FFCC00] transition"
                >
                  <option value="1">1 Tag</option>
                  <option value="3">3 Tage</option>
                  <option value="7">1 Woche (Aktion)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase text-gray-400 tracking-wider mb-1">
                  Fahrzeug-Kategorie
                </label>
                <select
                  value={carType}
                  onChange={(e) => setCarType(e.target.value)}
                  className="w-full border border-gray-200 bg-gray-50 rounded-xl p-3 text-sm focus:outline-none focus:border-[#FFCC00] transition"
                >
                  <option value="standard">Standard Kombi / Limousine</option>
                  <option value="business">Business Class (E-Klasse)</option>
                  <option value="luxus">
                    Luxusklasse (S-Klasse / Polestar)
                  </option>
                </select>
              </div>
            </div>

            <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold py-3 rounded-xl text-xs transition">
              Mietwagen-Angebote prüfen
            </button>
          </section>
        </div>

        <div className="space-y-6">
          <section
            id="eats"
            className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-orange-50 text-orange-600 rounded-xl">
                  <Utensils className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#1A1A1A]">HiEats</h3>
                  <p className="text-[11px] text-gray-400">
                    Essen bestellen in Ihrer Region
                  </p>
                </div>
              </div>
              <span className="text-[10px] uppercase font-black bg-orange-100 text-orange-700 px-2 py-0.5 rounded">
                Neu
              </span>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                value={foodSearch}
                onChange={(e) => setFoodSearch(e.target.value)}
                placeholder="Restaurant oder Gericht suchen..."
                className="w-full border border-gray-200 rounded-xl p-2.5 pl-9 text-xs focus:outline-none focus:border-orange-500 transition"
              />
            </div>

            <div className="space-y-2">
              <div className="p-2.5 hover:bg-gray-50 rounded-lg border border-gray-100 flex justify-between items-center cursor-pointer transition">
                <span className="text-xs font-semibold text-gray-700">
                  Burger &amp; Fast Food
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              </div>
              <div className="p-2.5 hover:bg-gray-50 rounded-lg border border-gray-100 flex justify-between items-center cursor-pointer transition">
                <span className="text-xs font-semibold text-gray-700">
                  Pizzeria &amp; Pasta
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              </div>
            </div>
          </section>

          <div className="p-5 bg-gray-900 text-white rounded-2xl space-y-3">
            <div className="flex items-center gap-2 text-yellow-400 font-bold text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" /> HiTaxi Qualitäts-Garantie
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Jede Buchung unterliegt dem strengen HiTaxi-Sicherheits- und
              Transparenzprotokoll. Keine versteckten Kosten.
            </p>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl w-full mx-auto p-6 border-t border-gray-200 text-center text-[11px] text-gray-400">
        HiTaxi Ökosystem • Deutschlandweite Mobilitätsinfrastruktur
      </footer>
    </div>
  );
}
