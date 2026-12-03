import { Coffee, Clock, MapPin, Phone } from "lucide-react";

const FOOTER_CATEGORIES = [
  "Kopi Spesialti & Espresso",
  "Matcha & Cokelat Klasik",
  "Makanan Utama & Aglio Olio",
  "Croissant Mentega & Pastry",
];

export default function Footer() {
  return (
    <footer className="bg-coffee text-stone-300 pt-14 pb-8 border-t border-white/10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid - 3 Rapi & Proporsional Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-white/10">

          {/* Kolom 1: Brand & Filosofi (5 Span) */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-rosewood flex items-center justify-center text-white shadow-xs">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight text-white">
                KopiKu.
              </span>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed max-w-sm">
              Kopi hangat, pastri pagi. Menyajikan seduhan kopi arabika pilihan dan kudapan segar setiap hari dengan suasana nyaman untuk menemani aktivitas harianmu.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] text-stone-200 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rosewood shrink-0"></span>
              <span>100% Biji Arabika Pilihan • Fresh Bakery Harian</span>
            </div>
          </div>

          {/* Kolom 2: Kategori Menu (3 Span) */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-lemon">
              Kategori Menu
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              {FOOTER_CATEGORIES.map((label) => (
                <li key={label} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rosewood" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Jam Buka & Lokasi (4 Span) */}
          <div className="md:col-span-4 space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-lemon">
              Kunjungi Kedai
            </h4>
            <div className="space-y-2.5 text-xs text-stone-400">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-botticelli shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-stone-200">Setiap Hari</p>
                  <p className="text-[11px]">08.00 — 22.00 WIB</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-botticelli shrink-0 mt-0.5" />
                <p className="leading-snug">
                  Jl. Terusan Kopi Sejuk No. 26, Bandung
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-botticelli shrink-0" />
                <p>+62 812-3456-7890</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Hak Cipta & Identitas Mahasiswa */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-3">
          <p>© 2026 KopiKu Cafe. Ines Karlina</p>
        </div>

      </div>
    </footer>
  );
}