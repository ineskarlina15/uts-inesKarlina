import { useMemo, useState, useEffect } from "react";
import { SearchX } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import MenuCard from "./MenuCard";
import { CATEGORIES, HERO_FEATURED_IDS } from "../data/menu";
import { formatRupiah } from "../utils/pricing";

export default function MainContent({
  menuItems,
  activeCategory,
  onSelectCategory,
  favorites,
  onToggleFavorite,
  onOpenInfo,
  onOpenComment,
  onAddToCart,
  searchQuery,
  onResetSearch,
  sortBy,
  onSortChange,
  cartItems = [],
}) {
  const [heroIndex, setHeroIndex] = useState(0);

  const heroFeatured = useMemo(
    () => HERO_FEATURED_IDS.map((id) => menuItems.find((item) => item.id === id)).filter(Boolean),
    [menuItems]
  );

  // Auto-rotate hero menu photos every 3 seconds
  useEffect(() => {
    if (heroFeatured.length <= 1) return;
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroFeatured.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [heroFeatured.length]);

  const currentHero = heroFeatured[heroIndex] || menuItems[0];

  const categoryCounts = useMemo(() => {
    const counts = { Semua: menuItems.length, Favorit: favorites.length };
    CATEGORIES.forEach((cat) => {
      if (cat !== "Semua" && cat !== "Favorit") {
        counts[cat] = menuItems.filter((i) => i.category === cat).length;
      }
    });
    return counts;
  }, [menuItems, favorites]);

  const filteredAndSortedItems = useMemo(() => {
    let result = [...menuItems];

    if (activeCategory === "Favorit") {
      const favIds = favorites.map((f) => f.id);
      result = result.filter((item) => favIds.includes(item.id));
    } else if (activeCategory !== "Semua") {
      result = result.filter((item) => item.category === activeCategory);
    }

    if (searchQuery && searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }

    const favMap = new Map(favorites.map((f) => [f.id, f.addedAt || 0]));
    const sorters = {
      "favorite-newest": (a, b) => (favMap.get(b.id) || 0) - (favMap.get(a.id) || 0),
      "favorite-oldest": (a, b) => (favMap.get(a.id) || 0) - (favMap.get(b.id) || 0),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      "rating-desc": (a, b) => b.rating - a.rating,
      "name-asc": (a, b) => a.name.localeCompare(b.name),
      "name-desc": (a, b) => b.name.localeCompare(a.name),
    };

    if (sorters[sortBy] && (!sortBy.startsWith("favorite") || activeCategory === "Favorit")) {
      result.sort(sorters[sortBy]);
    }

    return result;
  }, [menuItems, activeCategory, favorites, searchQuery, sortBy]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

      {/* Hero Section Banner */}
      <section className="mb-10 sm:mb-12 rounded-3xl overflow-hidden border border-stone-200/80 shadow-xs grid grid-cols-1 md:grid-cols-2">
        {/* Left Column: Greeting & Copy */}
        <div className="bg-gradient-to-br from-[#FFFFFF] via-[#FEFAE0] to-[#F5EED0] p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle warm ambient glows */}
          <div className="absolute -top-14 -left-14 w-44 h-44 rounded-full bg-white/50 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-14 -right-14 w-44 h-44 rounded-full bg-[#EBDDB5]/30 blur-2xl pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-rosewood leading-[1.15] tracking-tight">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  Kopi hangat,
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  pastri pagi.
                </motion.span>
              </span>
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="text-[#654A53] text-xs sm:text-sm leading-relaxed max-w-xs sm:max-w-sm mt-5"
            >
              Dari cappuccino sampai croissant mentega, pilih pesananmu langsung dari menu kedai.
            </motion.p>
          </div>

          <motion.a
            href="#menu-kedai"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="relative z-10 mt-8 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#8C2F4F] via-[#75243F] to-[#40222E] hover:from-[#9D3659] hover:to-[#4F2B39] text-white text-xs sm:text-sm font-semibold transition-shadow hover:shadow-md hover:shadow-[#8C2F4F]/25 w-fit shadow-xs"
          >
            <span>Lihat menu</span>
            <span className="text-sm font-bold">↘</span>
          </motion.a>
        </div>

        {/* Right Column: Rotating Hero Menu Photos (every 3 seconds) + Caption Bar */}
        <div className="relative min-h-[280px] sm:min-h-[340px] md:min-h-full bg-stone-900 flex flex-col justify-end overflow-hidden group">
          {/* Stack of Rotating Images with Smooth Cross-Fade */}
          {heroFeatured.map((item, idx) => (
            <img
              key={item.id}
              src={item.image}
              alt={item.name}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                idx === heroIndex ? "opacity-100 scale-100" : "opacity-0 pointer-events-none"
              }`}
              loading={idx === 0 ? "eager" : "lazy"}
            />
          ))}

          {/* Aesthetic vignette gradient overlay on hero image */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 pointer-events-none" />

          {/* Slideshow Indicator Dots */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full">
            {heroFeatured.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setHeroIndex(idx)}
                aria-label={`Lihat foto ${item.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === heroIndex
                    ? "bg-white w-4"
                    : "bg-white/40 hover:bg-white/70 w-1.5"
                }`}
              />
            ))}
          </div>

          {/* Blue Caption Bar with Baby Blue Denim Gradient & Masked Text Swap */}
          <div className="relative z-10 px-6 py-2.5 bg-gradient-to-r from-[#D7E6F5] via-[#C0D6ED] to-[#ABC7E6] text-[#40222E] flex items-center justify-between text-xs font-semibold shadow-xs overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={`name-${currentHero.name}`}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="font-bold"
              >
                {currentHero.name}
              </motion.span>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.span
                key={`price-${currentHero.price}-${currentHero.id}`}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="font-extrabold"
              >
                {formatRupiah(currentHero.price)}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Menu Kedai Section */}
      <section id="menu-kedai" className="space-y-6 scroll-mt-24">

        {/* Section Header: Title, Count, and Sort Dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-coffee tracking-tight">
              Menu Pilihan
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              {filteredAndSortedItems.length} dari {menuItems.length} menu
              {searchQuery && (
                <span>
                  {" "}
                  untuk pencarian &quot;<strong className="text-rosewood">{searchQuery}</strong>&quot;
                </span>
              )}
            </p>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <label htmlFor="sort-select" className="text-xs text-stone-600 font-medium">
              Urutkan
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="text-xs font-medium text-coffee bg-white border border-stone-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-rosewood shadow-2xs cursor-pointer"
            >
              {activeCategory === "Favorit" ? (
                <>
                  <option value="favorite-newest">Favorit terbaru</option>
                  <option value="favorite-oldest">Favorit terlama</option>
                  <option value="price-asc">Harga: Termurah</option>
                  <option value="price-desc">Harga: Termahal</option>
                  <option value="rating-desc">Rating: Tertinggi</option>
                  <option value="name-asc">Nama: A - Z</option>
                  <option value="name-desc">Nama: Z - A</option>
                </>
              ) : (
                <>
                  <option value="default">Urutan menu</option>
                  <option value="price-asc">Harga: Termurah</option>
                  <option value="price-desc">Harga: Termahal</option>
                  <option value="rating-desc">Rating: Tertinggi</option>
                  <option value="name-asc">Nama: A - Z</option>
                  <option value="name-desc">Nama: Z - A</option>
                </>
              )}
            </select>
          </div>
        </div>

        {/* Category Tabs (Pills) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat;
            const count = categoryCounts[cat] || 0;

            return (
              <button
                type="button"
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`relative flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors duration-200 ${
                  isSelected
                    ? "text-white"
                    : "text-stone-700 hover:text-coffee hover:bg-gradient-to-r hover:from-[#FEFAE0]/80 hover:to-[#FEFAE0]/50"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#8C2F4F] via-[#75243F] to-[#40222E] shadow-sm shadow-[#8C2F4F]/25"
                  />
                )}
                <span className="relative z-10">{cat}</span>
                <span className="relative z-10 text-[11px] opacity-80">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        {filteredAndSortedItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-stone-200/80 p-8 shadow-xs">
            <div className="w-16 h-16 rounded-full bg-stone-100 mx-auto flex items-center justify-center text-stone-400 mb-4">
              <SearchX className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-coffee mb-1">
              Menu Tidak Ditemukan
            </h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto mb-4">
              Tidak ada menu yang sesuai dengan kata kunci &quot;{searchQuery}&quot; atau filter kategori {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory("Semua");
                onResetSearch?.();
              }}
              className="px-4 py-2 bg-coffee text-white text-xs font-bold rounded-xl hover:bg-coffee/90 transition-colors"
            >
              Tampilkan Semua Menu
            </button>
          </div>
        ) : (
          <motion.div
            layout
            aria-label="Daftar Menu KopiKu"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2"
          >
            {filteredAndSortedItems.map((item, idx) => {
              const isFav = favorites.some((f) => f.id === item.id);
              const cartItem = cartItems.find((ci) => ci.id === item.id);
              const inCartQty = cartItem ? cartItem.quantity : 0;

              return (
                <MenuCard
                  key={item.id}
                  index={idx}
                  item={item}
                  isFavorite={isFav}
                  onToggleFavorite={onToggleFavorite}
                  onOpenInfo={onOpenInfo}
                  onOpenComment={onOpenComment}
                  onAddToCart={onAddToCart}
                  cartQuantity={inCartQty}
                />
              );
            })}
          </motion.div>
        )}
      </section>
    </main>
  );
}