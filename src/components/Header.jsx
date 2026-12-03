import { Search, Bell, ShoppingCart, History } from "lucide-react";
import { motion } from "motion/react";
import { useCart } from "../context/CartContext";
import { useNotifications } from "../context/NotificationContext";

export default function Header({
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenNotifications,
  onOpenHistory,
}) {
  const { totalCount } = useCart();
  const { unreadCount } = useNotifications();

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F2]/95 backdrop-blur-md border-b border-stone-200/80 shadow-2xs">
      {/* Subtle brand theme gradient accent line */}
      <div className="h-0.5 sm:h-1 w-full bg-gradient-to-r from-rosewood via-botticelli to-lemon opacity-90" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">

        {/* Brand / Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <a href="#" className="flex items-baseline group" aria-label="KopiKu Beranda">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-coffee group-hover:text-rosewood transition-colors">
              KopiKu.
            </h1>
          </a>
        </div>

        {/* Search Bar - Center */}
        <div className="flex-1 max-w-sm sm:max-w-md mx-4 hidden sm:block">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Cari nama menu..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Cari nama menu"
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl bg-[#FEFAE0]/80 border border-stone-200/70 focus:border-rosewood focus:bg-white focus:outline-none focus:ring-2 focus:ring-rosewood/20 transition-all text-coffee placeholder:text-stone-400"
            />
          </div>
        </div>

        {/* Right Navigation Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">

          {/* Riwayat Transaksi Icon */}
          <button
            type="button"
            onClick={onOpenHistory}
            aria-label="Buka riwayat transaksi"
            title="Riwayat Transaksi"
            className="p-2 sm:p-2.5 rounded-xl text-stone-700 hover:text-coffee hover:bg-stone-200/50 transition-colors"
          >
            <History className="w-5 h-5" />
          </button>

          {/* Notifikasi Icon with Count */}
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={`Buka notifikasi, ${unreadCount} belum dibaca`}
            title="Pusat Notifikasi"
            className="flex items-center gap-1 p-2 sm:p-2.5 rounded-xl text-stone-700 hover:text-coffee hover:bg-stone-200/50 transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="text-xs font-semibold text-stone-700">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          </button>

          {/* Keranjang Button with Badge */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang belanja, ${totalCount} item`}
            className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-gradient-to-r from-[#8C2F4F] via-[#75243F] to-[#40222E] hover:from-[#9D3659] hover:to-[#4F2B39] text-white rounded-xl shadow-sm shadow-[#8C2F4F]/25 transition-all active:scale-95"
          >
            <ShoppingCart className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide">Keranjang</span>
            <motion.span
              key={totalCount}
              initial={{ scale: 0.65 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 20 }}
              className="w-4 h-4 rounded-full bg-white text-rosewood text-[10px] font-bold flex items-center justify-center shrink-0 shadow-2xs"
            >
              {totalCount}
            </motion.span>
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="sm:hidden px-4 pb-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder="Cari nama menu..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Cari nama menu"
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-[#FEFAE0]/80 border border-stone-200/70 focus:border-rosewood focus:bg-white focus:outline-none focus:ring-2 focus:ring-rosewood/20 transition-all text-coffee placeholder:text-stone-400"
          />
        </div>
      </div>
    </header>
  );
}