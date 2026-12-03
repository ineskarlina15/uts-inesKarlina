import { Info, Heart, MessageCircle, Plus, Check } from "lucide-react";
import { motion } from "motion/react";
import { formatRupiah } from "../utils/pricing";
import { FALLBACK_IMAGE } from "../data/menu";
import StarRating from "./StarRating";

export default function MenuCard({
  item,
  index = 0,
  isFavorite,
  onToggleFavorite,
  onOpenInfo,
  onOpenComment,
  onAddToCart,
  cartQuantity = 0,
}) {
  const isOutOfStock = item.stock <= 0;
  const isMaxInCart = cartQuantity >= item.stock;

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.03, 0.2), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group bg-white rounded-2xl border border-stone-200/80 shadow-xs hover:border-rosewood/30 hover:shadow-lg hover:shadow-stone-300/40 transition-colors duration-300 flex flex-col overflow-hidden"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        <img
          src={item.image}
          alt={item.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Soft gradient overlay on image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

        {/* Kategori Badge with Expresso Plum & Cherry Corduroy Theme */}
        <span className="absolute top-3 left-3 px-3 py-1 bg-gradient-to-r from-[#40222E]/95 via-[#5D283C]/90 to-[#8C2F4F]/90 backdrop-blur-xs text-lemon text-xs font-semibold rounded-full shadow-xs border border-white/10">
          {item.category}
        </span>

        {/* Overlay Stok Habis */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center">
            <span className="px-3.5 py-1.5 bg-red-600 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm">
              Stok Habis
            </span>
          </div>
        )}
      </div>

      {/* Konten Kartu */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating & Stok Info */}
          <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
            <div className="flex items-center gap-1.5">
              <StarRating rating={item.rating} size="sm" />
              <span className="font-semibold text-coffee">{item.rating}</span>
            </div>
            <span
              className={`font-medium ${
                item.stock <= 5 ? "text-amber-700" : "text-stone-500"
              }`}
            >
              Stok: <strong className="text-coffee">{item.stock}</strong>
            </span>
          </div>

          {/* Nama Menu */}
          <h3 className="text-base font-bold text-coffee group-hover:text-rosewood transition-colors line-clamp-1 mb-1.5">
            {item.name}
          </h3>

          {/* Deskripsi Menu */}
          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed mb-4">
            {item.description}
          </p>
        </div>

        {/* Harga & Tombol Aksi */}
        <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] text-stone-400 block uppercase font-medium">Harga</span>
            <span className="text-base font-extrabold text-rosewood">
              {formatRupiah(item.price)}
            </span>
          </div>

          {/* Tombol Aksi: Info, Favorit (Love), Komentar, Add */}
          <div className="flex items-center gap-1.5">
            
            {/* 1. Tombol Info */}
            <button
              type="button"
              onClick={() => onOpenInfo(item)}
              aria-label={`Lihat detail info ${item.name}`}
              title="Informasi Lengkap"
              className="p-2 rounded-xl text-stone-600 bg-stone-100 hover:bg-stone-200 hover:text-coffee transition-colors"
            >
              <Info className="w-4 h-4" />
            </button>

            {/* 2. Tombol Suka / Favorit (Heart) */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.88 }}
              onClick={() => onToggleFavorite(item)}
              aria-label={isFavorite ? `Hapus ${item.name} dari favorit` : `Tambahkan ${item.name} ke favorit`}
              title={isFavorite ? "Hapus dari Favorit" : "Tambah ke Favorit"}
              className={`p-2 rounded-xl transition-colors duration-200 ${
                isFavorite
                  ? "bg-gradient-to-r from-rosewood/20 to-rosewood/10 text-rosewood hover:bg-rosewood/25"
                  : "text-stone-600 bg-stone-100 hover:bg-stone-200 hover:text-coffee"
              }`}
            >
              <motion.span
                className="block"
                animate={{ scale: isFavorite ? [1, 1.25, 1] : 1 }}
                transition={{ duration: 0.25 }}
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    isFavorite ? "fill-rosewood text-rosewood" : ""
                  }`}
                />
              </motion.span>
            </motion.button>

            {/* 3. Tombol Komentar */}
            <button
              type="button"
              onClick={() => onOpenComment(item)}
              aria-label={`Beri komentar untuk ${item.name}`}
              title="Ulasan & Komentar"
              className="p-2 rounded-xl text-stone-600 bg-stone-100 hover:bg-stone-200 hover:text-coffee transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </button>

            {/* 4. Tombol Add / Keranjang */}
            <motion.button
              type="button"
              whileTap={isOutOfStock || isMaxInCart ? undefined : { scale: 0.93 }}
              onClick={() => onAddToCart(item)}
              disabled={isOutOfStock || isMaxInCart}
              aria-label={`Tambah ${item.name} ke keranjang`}
              title={
                isOutOfStock
                  ? "Stok telah habis"
                  : isMaxInCart
                  ? "Maksimal stok tercapai di keranjang"
                  : "Tambah ke Keranjang"
              }
              className={`flex items-center gap-1 px-3 py-2 rounded-xl font-semibold text-xs transition-colors duration-200 ${
                isOutOfStock || isMaxInCart
                  ? "bg-stone-200 text-stone-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#8C2F4F] via-[#75243F] to-[#40222E] hover:from-[#9D3659] hover:to-[#4F2B39] text-white shadow-xs shadow-[#8C2F4F]/20"
              }`}
            >
              {cartQuantity > 0 ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>({cartQuantity})</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}