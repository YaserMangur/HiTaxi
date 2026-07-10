"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-black text-white px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl font-black">
          Hi<span className="text-[#FFCC00]">Taxi</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-white/60">
          <Link href="/" className="hover:text-white transition">
            Fuer Krankenkassen
          </Link>
          <Link href="/passenger" className="hover:text-white transition">
            Fahrt buchen
          </Link>
          <a href="#" className="hover:text-white transition">
            Partner werden
          </a>
        </nav>
        <a
          href="#"
          className="bg-[#FFCC00] text-black text-sm font-bold px-5 py-2.5 rounded-full hover:bg-white transition"
        >
          Anmelden
        </a>
      </div>
    </header>
  );
}
