export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <p className="text-xl font-black mb-3">
              Hi<span className="text-[#FFCC00]">Taxi</span>
            </p>
            <p className="text-sm text-white/45 leading-relaxed max-w-xs">
              Das digitale Mobilitaets-Oekosystem fuer Krankenfahrten, Kliniken
              und Taxiunternehmen in Deutschland.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white/40 mb-4">
              Produkt
            </p>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <a href="#" className="hover:text-[#FFCC00] transition">
                  Fuer Krankenkassen
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFCC00] transition">
                  Fuer Kliniken
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFCC00] transition">
                  Fuer Taxiunternehmen
                </a>
              </li>
              <li>
                <a
                  href="/passenger"
                  className="hover:text-[#FFCC00] transition"
                >
                  Fahrt buchen
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white/40 mb-4">
              Unternehmen
            </p>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <a href="#" className="hover:text-[#FFCC00] transition">
                  Ueber uns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFCC00] transition">
                  Karriere
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFCC00] transition">
                  Presse
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFCC00] transition">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white/40 mb-4">
              Rechtliches
            </p>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <a href="#" className="hover:text-[#FFCC00] transition">
                  Impressum
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFCC00] transition">
                  Datenschutz
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FFCC00] transition">
                  AGB
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/35">
            (c) 2026 HiTaxi GmbH. Alle Rechte vorbehalten.
          </p>
          <p className="text-xs text-white/35">Oldenburg, Deutschland</p>
        </div>
      </div>
    </footer>
  );
}
