import { createContext, useContext, useReducer, useEffect } from "react";
import { calculateOrderSummary, validatePromoCode } from "../utils/pricing";
import { useToast } from "./ToastContext";
import { useNotifications } from "./NotificationContext";

const CartContext = createContext(null);

const STORAGE_KEY = "kopiku_cart";

function getInitialState() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        items: Array.isArray(parsed.items) ? parsed.items : [],
        promoCode: typeof parsed.promoCode === "string" ? parsed.promoCode : "",
      };
    }
  } catch (error) {
    void error;
  }
  return { items: [], promoCode: "" };
}

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const { item, quantity = 1 } = action.payload;
      const existingIndex = state.items.findIndex((i) => i.id === item.id);

      if (existingIndex > -1) {
        const existingItem = state.items[existingIndex];
        const newQty = existingItem.quantity + quantity;

        if (newQty > item.stock) {
          return state;
        }

        const updatedItems = [...state.items];
        updatedItems[existingIndex] = {
          ...existingItem,
          quantity: newQty,
        };
        return { ...state, items: updatedItems };
      }

      if (quantity > item.stock) {
        return state;
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            id: item.id,
            name: item.name,
            price: item.price,
            stock: item.stock,
            image: item.image,
            category: item.category,
            quantity,
          },
        ],
      };
    }

    case "UPDATE_QUANTITY": {
      const { id, quantity, stock } = action.payload;
      if (quantity < 1) return state;
      if (quantity > stock) return state;

      return {
        ...state,
        items: state.items.map((i) =>
          i.id === id ? { ...i, quantity } : i
        ),
      };
    }

    case "REMOVE_ITEM": {
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload.id),
      };
    }

    case "APPLY_PROMO": {
      return {
        ...state,
        promoCode: action.payload.code.toUpperCase(),
      };
    }

    case "REMOVE_PROMO": {
      return {
        ...state,
        promoCode: "",
      };
    }

    case "CLEAR_CART": {
      return {
        items: [],
        promoCode: "",
      };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, null, getInitialState);
  const { showToast } = useToast();
  const { addNotification } = useNotifications();

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      void error;
    }
  }, [state]);

  const addToCart = (item, quantity = 1) => {
    const existing = state.items.find((i) => i.id === item.id);
    const currentQty = existing ? existing.quantity : 0;

    if (currentQty + quantity > item.stock) {
      showToast(
        `Gagal menambahkan! Stok ${item.name} hanya tersisa ${item.stock}.`,
        "warning"
      );
      return false;
    }

    dispatch({ type: "ADD_ITEM", payload: { item, quantity } });
    showToast(`${item.name} berhasil ditambahkan ke keranjang!`, "success");
    addNotification({
      title: "Menu Ditambahkan ke Keranjang",
      message: `${item.name} (${quantity}x) telah masuk ke keranjang belanja.`,
      type: "cart",
    });
    return true;
  };

  const updateQuantity = (id, quantity, stock, name) => {
    if (quantity > stock) {
      showToast(`Stok ${name} maksimal ${stock} porsi.`, "warning");
      return;
    }
    if (quantity < 1) {
      removeFromCart(id, name);
      return;
    }

    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { id, quantity, stock },
    });
  };

  const removeFromCart = (id, name) => {
    dispatch({ type: "REMOVE_ITEM", payload: { id } });
    showToast(`${name || "Item"} dihapus dari keranjang.`, "info");
  };

  const applyPromo = (code) => {
    const valid = validatePromoCode(code);
    if (!valid) {
      showToast("Kode promo tidak valid! Coba UTS25, HEMAT10, atau KOPI15.", "error");
      return false;
    }
    dispatch({ type: "APPLY_PROMO", payload: { code } });
    showToast(`Voucher ${valid.code} aktif! ${valid.description}`, "success");
    addNotification({
      title: "Voucher Promo Diterapkan",
      message: `Kode promo ${valid.code} berhasil memotong belanjaanmu.`,
      type: "promo",
    });
    return true;
  };

  const removePromo = () => {
    dispatch({ type: "REMOVE_PROMO" });
    showToast("Voucher promo dibatalkan.", "info");
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const totalCount = state.items.reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotal = state.items.reduce(
    (acc, curr) => acc + curr.price * curr.quantity,
    0
  );
  const summary = calculateOrderSummary(subtotal, state.promoCode);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        promoCode: state.promoCode,
        totalCount,
        subtotal,
        summary,
        addToCart,
        updateQuantity,
        removeFromCart,
        applyPromo,
        removePromo,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart harus digunakan di dalam CartProvider");
  }
  return context;
}
