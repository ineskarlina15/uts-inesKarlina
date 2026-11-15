import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MainContent from "./components/MainContent";
import Modal from "./components/Modal";
import CartDrawer from "./components/CartDrawer";
import HistoryModal from "./components/HistoryModal";
import NotificationsModal from "./components/NotificationsModal";
import StarRating from "./components/StarRating";
import { initialMenuItems } from "./data/menu";
import { formatRupiah } from "./utils/pricing";
import { ToastProvider, useToast } from "./context/ToastContext";
import { NotificationProvider, useNotifications } from "./context/NotificationContext";
import { CartProvider, useCart } from "./context/CartContext";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Plus, Check, Send, Printer } from "lucide-react";

const INITIAL_COMMENTS = {
  1: [
    {
      id: "c1",
      name: "Khalisha Ulfa",
      rating: 5,
      text: "Kopinya wangi, rasa asamnya seimbang dan kental. Pas buat pembuka hari.",
      date: "10 Nov 2026",
    },
  ],
  3: [
    {
      id: "c2",
      name: "Galang Ponco",
      rating: 5,
      text: "Kopi susunya pas banget, manis arennya pas dan rasa kopinya tetap berasa.",
      date: "12 Nov 2026",
    },
  ],
  9: [
    {
      id: "c3",
      name: "Sri Rahayu",
      rating: 5,
      text: "Porsinya pas bikin kenyang, bumbu terasinya gurih dan telurnya pas.",
      date: "14 Nov 2026",
    },
  ],
};

function KopiKuApp() {
  const [menuItems, setMenuItems] = useLocalStorage("kopiku_menu_stock", initialMenuItems);

  const [favorites, setFavorites] = useLocalStorage("kopiku_favorites", []);

  const [commentsMap, setCommentsMap] = useLocalStorage("kopiku_comments", INITIAL_COMMENTS);

  const [historyOrders, setHistoryOrders] = useLocalStorage("kopiku_history", []);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [sortBy, setSortBy] = useState("default");

  const [infoItem, setInfoItem] = useState(null);
  const [commentItem, setCommentItem] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [receiptOrder, setReceiptOrder] = useState(null);

  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentRating, setCommentRating] = useState(5);
  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState("");

  const { showToast } = useToast();
  const { addNotification } = useNotifications();
  const { items: cartItems, addToCart, clearCart } = useCart();

  const handleToggleFavorite = (item) => {
    const isFav = favorites.some((f) => f.id === item.id);

    if (isFav) {
      setFavorites((prev) => prev.filter((f) => f.id !== item.id));
      showToast(`${item.name} dihapus dari Favorit`, "info");
      addNotification({
        title: "Favorit Diperbarui",
        message: `${item.name} telah dikeluarkan dari daftar menu favorit Anda.`,
        type: "favorite",
      });
    } else {
      setFavorites((prev) => [...prev, { id: item.id, addedAt: Date.now() }]);
      showToast(`${item.name} ditambahkan ke Favorit!`, "success");
      addNotification({
        title: "Menu Favorit Baru",
        message: `${item.name} berhasil ditandai sebagai menu favorit.`,
        type: "favorite",
      });
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText || commentText.trim().length < 5) {
      setCommentError("Komentar harus minimal 5 karakter!");
      return;
    }

    const newComment = {
      id: Date.now().toString(),
      name: commentAuthor.trim() || "Pelanggan KopiKu",
      rating: Number(commentRating),
      text: commentText.trim(),
      date: "Baru saja",
    };

    setCommentsMap((prev) => {
      const existing = prev[commentItem.id] || [];
      return {
        ...prev,
        [commentItem.id]: [newComment, ...existing],
      };
    });

    showToast(`Ulasan untuk ${commentItem.name} berhasil dikirim!`, "success");
    addNotification({
      title: "Ulasan Baru Terkirim",
      message: `Terima kasih atas ulasan ${commentRating} bintang pada menu ${commentItem.name}.`,
      type: "comment",
    });

    setCommentText("");
    setCommentError("");
    setCommentRating(5);
  };

  const handleCheckoutSuccess = (summary, itemsToBuy, orderDetails = {}) => {
    const now = new Date();
    const newOrder = {
      id: `TRX-${Date.now()}`,
      date: now.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      time: now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      items: itemsToBuy,
      summary,
      orderType: orderDetails.orderType || "Dine In",
      tableNumber: orderDetails.tableNumber || "",
      notes: orderDetails.notes || "",
    };

    setMenuItems((prevMenu) =>
      prevMenu.map((m) => {
        const bought = itemsToBuy.find((bi) => bi.id === m.id);
        if (bought) {
          return { ...m, stock: Math.max(0, m.stock - bought.quantity) };
        }
        return m;
      })
    );

    setHistoryOrders((prev) => [newOrder, ...prev]);

    clearCart();
    setIsCartOpen(false);
    setReceiptOrder(newOrder);

    showToast("Pembayaran berhasil! Struk resmi telah diterbitkan.", "success");
    addNotification({
      title: "Transaksi Selesai",
      message: `Pesanan #${newOrder.id.slice(-6).toUpperCase()} senilai ${formatRupiah(
        summary.grandTotal
      )} telah sukses diproses.`,
      type: "order",
    });
  };

  const handleResetAll = () => {
    setMenuItems(initialMenuItems);
    setHistoryOrders([]);
    clearCart();
    showToast("Data stok menu dan riwayat transaksi berhasil di-reset!", "info");
    addNotification({
      title: "Sistem KopiKu Di-reset",
      message: "Seluruh stok menu telah dikembalikan ke angka awal dan riwayat dibersihkan.",
      type: "reset",
    });
  };

  const activeItemComments = commentItem ? commentsMap[commentItem.id] || [] : [];

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-coffee selection:bg-rosewood selection:text-white">

      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
      />


      <div className="flex-1">
        <MainContent
          menuItems={menuItems}
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            if (cat === "Favorit") {
              setSortBy("favorite-newest");
            } else if (sortBy.startsWith("favorite")) {
              setSortBy("default");
            }
          }}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenInfo={(item) => setInfoItem(item)}
          onOpenComment={(item) => {
            setCommentItem(item);
            setCommentError("");
            setCommentText("");
          }}
          onAddToCart={(item) => addToCart(item, 1)}
          searchQuery={searchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          cartItems={cartItems}
        />
      </div>


      <Footer />


      {infoItem && (
        <Modal
          isOpen={Boolean(infoItem)}
          onClose={() => setInfoItem(null)}
          title={`Detail Menu — ${infoItem.name}`}
          maxWidth="max-w-lg"
        >
          <div className="space-y-4">
            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-stone-100">
              <img
                src={infoItem.image}
                alt={infoItem.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-3 py-1 bg-coffee/85 text-lemon text-xs font-semibold rounded-full shadow">
                {infoItem.category}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-stone-400 block uppercase font-medium">Harga Satuan</span>
                <span className="text-xl font-extrabold text-rosewood">
                  {formatRupiah(infoItem.price)}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-stone-400 block uppercase font-medium">Ketersediaan</span>
                <span
                  className={`text-sm font-bold ${infoItem.stock <= 5 ? "text-amber-700" : "text-green-700"
                    }`}
                >
                  {infoItem.stock > 0 ? `Tersedia (${infoItem.stock} porsi)` : "Habis"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-stone-100 text-xs text-stone-600">
              <StarRating rating={infoItem.rating} size="sm" />
              <span className="font-bold text-coffee">{infoItem.rating} / 5.0</span>
              <span className="text-stone-400">•</span>
              <span>Kategori {infoItem.category}</span>
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase text-stone-400">Deskripsi Lengkap</h4>
              <p className="text-xs text-stone-700 leading-relaxed bg-stone-50 p-3 rounded-xl border border-stone-200">
                {infoItem.description}
              </p>
            </div>


            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setInfoItem(null)}
                className="px-4 py-2.5 text-xs font-semibold text-stone-600 hover:bg-stone-100 rounded-xl transition-colors"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(infoItem, 1);
                  setInfoItem(null);
                }}
                disabled={infoItem.stock <= 0}
                className="px-5 py-2.5 bg-gradient-to-r from-[#8C2F4F] via-[#75243F] to-[#40222E] hover:from-[#9D3659] hover:to-[#4F2B39] text-white text-xs font-bold rounded-xl transition-all hover:shadow-md hover:shadow-[#8C2F4F]/25 active:scale-95 disabled:bg-stone-200 disabled:text-stone-400 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Tambahkan ke Keranjang</span>
              </button>
            </div>
          </div>
        </Modal>
      )}


      {commentItem && (
        <Modal
          isOpen={Boolean(commentItem)}
          onClose={() => setCommentItem(null)}
          title={`Ulasan & Komentar — ${commentItem.name}`}
          maxWidth="max-w-lg"
        >
          <div className="space-y-6">

            <form onSubmit={handleCommentSubmit} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
              <h4 className="text-xs font-bold uppercase text-stone-500 tracking-wider">
                Tulis Ulasan Anda
              </h4>


              <div>
                <label className="text-xs text-stone-600 block mb-1 font-medium">
                  Rating Pengalaman:
                </label>
                <div className="flex items-center gap-2">
                  <StarRating
                    rating={commentRating}
                    onChange={setCommentRating}
                    size="lg"
                    interactive={true}
                  />
                  <span className="text-xs font-bold text-coffee">
                    {commentRating} Bintang
                  </span>
                </div>
              </div>


              <div>
                <label className="text-xs text-stone-600 block mb-1 font-medium">
                  Nama Anda (opsional):
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Ines Karlina"
                  value={commentAuthor}
                  onChange={(e) => setCommentAuthor(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rosewood"
                />
              </div>


              <div>
                <label className="text-xs text-stone-600 block mb-1 font-medium">
                  Komentar (minimal 5 karakter):
                </label>
                <textarea
                  rows={3}
                  placeholder="Bagikan kesan rasa, aroma, atau porsi menu ini..."
                  value={commentText}
                  onChange={(e) => {
                    setCommentText(e.target.value);
                    if (commentError) setCommentError("");
                  }}
                  className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rosewood resize-none"
                />
                {commentError && (
                  <p className="text-xs text-red-600 font-medium mt-1">{commentError}</p>
                )}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-[#8C2F4F] via-[#75243F] to-[#40222E] hover:from-[#9D3659] hover:to-[#4F2B39] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all hover:shadow-md hover:shadow-[#8C2F4F]/25 active:scale-95 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirim Ulasan</span>
                </button>
              </div>
            </form>


            <div className="space-y-3">
              <div className="flex items-center justify-between pb-1 border-b border-stone-200">
                <h4 className="text-xs font-bold uppercase text-stone-500">
                  Semua Komentar ({activeItemComments.length})
                </h4>
                <span className="text-[11px] text-stone-400">Terbaru di atas</span>
              </div>

              {activeItemComments.length === 0 ? (
                <p className="text-xs text-stone-400 text-center py-6">
                  Belum ada komentar untuk menu ini. Jadilah yang pertama memberikan ulasan!
                </p>
              ) : (
                <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {activeItemComments.map((com) => (
                    <div
                      key={com.id}
                      className="p-3 bg-white rounded-xl border border-stone-200 text-xs space-y-1 shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-coffee">{com.name}</span>
                        <span className="text-[10px] text-stone-400">{com.date}</span>
                      </div>
                      <StarRating rating={com.rating} size="sm" />
                      <p className="text-stone-700 leading-relaxed pt-0.5">{com.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}


      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckoutSuccess={handleCheckoutSuccess}
      />


      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />


      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        historyOrders={historyOrders}
        onResetAll={handleResetAll}
      />


      {receiptOrder && (
        <Modal
          isOpen={Boolean(receiptOrder)}
          onClose={() => setReceiptOrder(null)}
          title="Bukti Pembayaran Sukses"
          maxWidth="max-w-md"
        >
          <div className="space-y-4 text-center">
            <div className="w-14 h-14 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 stroke-3" />
            </div>

            <div>
              <h3 className="text-lg font-extrabold text-coffee">Pembayaran Berhasil!</h3>
              <p className="text-xs text-stone-500 mt-0.5">
                Nomor Pesanan: <strong className="text-rosewood">#{receiptOrder.id.slice(-6).toUpperCase()}</strong>
              </p>
            </div>


            <div id="printable-receipt" className="p-4 bg-stone-50 border border-stone-200 rounded-2xl text-left text-xs space-y-3 font-mono">
              <div className="text-center pb-2 border-b border-dashed border-stone-300">
                <p className="font-bold text-coffee text-sm">KopiKu Cafe — Ines Karlina</p>
                <p className="text-[10px] text-stone-500">
                  {receiptOrder.date} • {receiptOrder.time}
                </p>
                <div className="mt-1.5 flex items-center justify-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-rosewood/10 text-rosewood text-[10px] font-bold">
                    {receiptOrder.orderType === "Dine In"
                      ? `Dine In — Meja #${receiptOrder.tableNumber || "01"}`
                      : "Takeaway (Bawa Pulang)"}
                  </span>
                </div>
                {receiptOrder.notes && (
                  <p className="text-[10px] text-stone-600 mt-1 italic">
                    Catatan: &ldquo;{receiptOrder.notes}&rdquo;
                  </p>
                )}
              </div>

              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {receiptOrder.items.map((it) => (
                  <div key={it.id} className="flex justify-between">
                    <span>
                      {it.name} x{it.quantity}
                    </span>
                    <span>{formatRupiah(it.price * it.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed border-stone-300 pt-2 space-y-1 text-stone-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatRupiah(receiptOrder.summary.subtotal)}</span>
                </div>
                {receiptOrder.summary.discountAmount > 0 && (
                  <div className="flex justify-between text-green-700">
                    <span>Diskon ({receiptOrder.summary.promo?.code || "Promo"})</span>
                    <span>-{formatRupiah(receiptOrder.summary.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Pajak Resto 10%</span>
                  <span>{formatRupiah(receiptOrder.summary.taxAmount)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-coffee pt-1 border-t border-stone-300">
                  <span>Grand Total</span>
                  <span className="text-rosewood">
                    {formatRupiah(receiptOrder.summary.grandTotal)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-3 bg-stone-100 hover:bg-stone-200 text-coffee text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 border border-stone-200 shadow-2xs cursor-pointer active:scale-95"
              >
                <Printer className="w-4 h-4 text-stone-600" />
                <span>Cetak Struk</span>
              </button>
              <button
                type="button"
                onClick={() => setReceiptOrder(null)}
                className="flex-1 py-3 bg-gradient-to-r from-[#8C2F4F] via-[#75243F] to-[#40222E] hover:from-[#9D3659] hover:to-[#4F2B39] text-white text-xs font-bold rounded-xl transition-all shadow-md hover:shadow-[#8C2F4F]/30 active:scale-95 cursor-pointer"
              >
                Selesai & Tutup
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <NotificationProvider>
        <CartProvider>
          <KopiKuApp />
        </CartProvider>
      </NotificationProvider>
    </ToastProvider>
  );
}
