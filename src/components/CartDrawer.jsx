import { useState, useEffect } from "react";
import { X, Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag, Utensils } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "../context/CartContext";
import { formatRupiah } from "../utils/pricing";
import { FALLBACK_IMAGE } from "../data/menu";

export default function CartDrawer({ isOpen, onClose, onCheckoutSuccess }) {
  const {
    items,
    promoCode,
    summary,
    updateQuantity,
    removeFromCart,
    applyPromo,
    removePromo,
  } = useCart();

  const [inputCode, setInputCode] = useState("");
  const [orderType, setOrderType] = useState("Dine In"); // "Dine In" | "Takeaway"
  const [tableNumber, setTableNumber] = useState("");
  const [orderNotes, setOrderNotes] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    const ok = applyPromo(inputCode);
    if (ok) setInputCode("");
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    onCheckoutSuccess(summary, items, {
      orderType,
      tableNumber: orderType === "Dine In" ? tableNumber.trim() || "01" : "",
      notes: orderNotes.trim(),
    });
    setTableNumber("");
    setOrderNotes("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang Belanja"
          onClick={onClose}
        >
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 32 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
          
          <div className="px-6 py-5 bg-gradient-to-r from-[#FFFFFF] via-[#FEFAE0]/85 to-[#FFFFFF] border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-rosewood" />
              <h2 className="text-lg font-bold text-coffee">Keranjang Pesanan</h2>
              <span className="text-xs bg-rosewood/10 text-rosewood font-bold px-2.5 py-0.5 rounded-full">
                {items.length} item
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup keranjang"
              className="p-1.5 rounded-full text-stone-500 hover:text-coffee hover:bg-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center justify-center text-stone-400">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mb-4">
                  <ShoppingBag className="w-8 h-8 text-stone-300" />
                </div>
                <p className="font-semibold text-coffee text-base">Keranjang masih kosong</p>
                <p className="text-xs text-stone-500 mt-1">Pilih menu favoritmu dan tambahkan ke sini.</p>
              </div>
            ) : (
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-3.5 p-3 rounded-xl bg-stone-50 border border-stone-200/80"
                  >
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="w-16 h-16 rounded-lg object-cover bg-stone-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-coffee truncate">{item.name}</h4>
                    <p className="text-xs text-rosewood font-semibold mt-0.5">
                      {formatRupiah(item.price)}
                    </p>

                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1.5 bg-white border border-stone-200 rounded-lg p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1, item.stock, item.name)
                          }
                          aria-label={`Kurangi jumlah ${item.name}`}
                          className="p-1 rounded text-stone-600 hover:bg-stone-100 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-coffee px-2 min-w-[20px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1, item.stock, item.name)
                          }
                          disabled={item.quantity >= item.stock}
                          aria-label={`Tambah jumlah ${item.name}`}
                          className={`p-1 rounded transition-colors ${
                            item.quantity >= item.stock
                              ? "text-stone-300 cursor-not-allowed"
                              : "text-stone-600 hover:bg-stone-100"
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id, item.name)}
                        aria-label={`Hapus ${item.name}`}
                        className="text-stone-400 hover:text-red-600 p-1 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          
          {items.length > 0 && (
            <div className="border-t border-stone-200 bg-white p-6 space-y-4">
              
              <div>
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                      type="text"
                      placeholder="Kode promo (UTS25, HEMAT10, KOPI15)"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs uppercase font-medium bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rosewood focus:bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-coffee hover:bg-coffee/90 text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    Terapkan
                  </button>
                </form>

                {/* Quick Promo Tags */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="text-[10px] text-stone-500 font-medium">Voucher:</span>
                  {[
                    { code: "UTS25", desc: "25%" },
                    { code: "KOPI15", desc: "15%" },
                    { code: "HEMAT10", desc: "10%" },
                  ].map((p) => (
                    <button
                      key={p.code}
                      type="button"
                      onClick={() => applyPromo(p.code)}
                      className="px-2 py-0.5 rounded-md bg-stone-100 hover:bg-rosewood hover:text-white border border-stone-200 text-[10px] font-mono font-bold text-coffee transition-colors"
                      title={`Terapkan ${p.code} (Diskon ${p.desc})`}
                    >
                      {p.code} ({p.desc})
                    </button>
                  ))}
                </div>

                {promoCode && (
                  <div className="flex items-center justify-between mt-2.5 px-3 py-1.5 bg-green-50 border border-green-200 rounded-lg text-xs text-green-800">
                    <span className="font-semibold">Voucher: {promoCode} ({summary.discountPercent}%)</span>
                    <button
                      type="button"
                      onClick={removePromo}
                      className="text-xs font-bold text-red-600 hover:underline"
                    >
                      Batal
                    </button>
                  </div>
                )}
              </div>

              {/* Pilihan Layanan: Dine-In vs Takeaway */}
              <div className="pt-3 border-t border-stone-200/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-coffee uppercase tracking-wider">
                    Tipe Pesanan
                  </span>
                  <span className="text-[10px] text-stone-400 font-medium">
                    {orderType === "Dine In" ? "Makan di Tempat" : "Bawa Pulang"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { type: "Dine In", Icon: Utensils },
                    { type: "Takeaway", Icon: ShoppingBag },
                  ].map(({ type, Icon }) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setOrderType(type)}
                      className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                        orderType === type
                          ? "bg-gradient-to-r from-[#8C2F4F] to-[#40222E] text-white border-transparent shadow-xs"
                          : "bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{type}</span>
                    </button>
                  ))}
                </div>

                {orderType === "Dine In" ? (
                  <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5">
                    <span className="text-[11px] text-stone-500 font-medium whitespace-nowrap">
                      Nomor Meja:
                    </span>
                    <input
                      type="text"
                      placeholder="Contoh: 04"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="w-full text-xs font-bold text-coffee bg-transparent focus:outline-none placeholder:text-stone-300"
                    />
                  </div>
                ) : (
                  <p className="text-[10px] text-stone-500 italic px-1">
                    Pesanan akan dikemas khusus dalam wadah takeaway yang aman.
                  </p>
                )}

                {/* Catatan Pesanan */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Catatan pesanan (opsional, misal: less sugar)..."
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-rosewood text-coffee placeholder:text-stone-400"
                  />
                </div>
              </div>

              
              <div className="space-y-1.5 text-xs text-stone-600 pt-2 border-t border-stone-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-coffee">{formatRupiah(summary.subtotal)}</span>
                </div>
                {summary.discountAmount > 0 && (
                  <div className="flex justify-between text-green-700">
                    <span>Diskon Promo ({summary.discountPercent}%)</span>
                    <span className="font-semibold">-{formatRupiah(summary.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Pajak Restoran (10%)</span>
                  <span className="font-semibold text-coffee">{formatRupiah(summary.taxAmount)}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-coffee pt-2 border-t border-stone-200">
                  <span>Total Pembayaran</span>
                  <span className="text-rosewood">{formatRupiah(summary.grandTotal)}</span>
                </div>
              </div>

              
              <button
                type="button"
                onClick={handleCheckout}
                className="w-full py-3.5 bg-gradient-to-r from-[#8C2F4F] via-[#75243F] to-[#40222E] hover:from-[#9D3659] hover:to-[#4F2B39] text-white font-bold rounded-xl shadow-lg shadow-[#8C2F4F]/25 transition-transform active:scale-98 flex items-center justify-center gap-2"
              >
                <span>Konfirmasi Pembayaran</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.aside>
      </div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
