export const TAX_RATE = 0.10;

export const PROMO_CODES = {
  UTS25: {
    code: "UTS25",
    discountPercent: 25,
    description: "Diskon Spesial UTS 25%",
  },
  HEMAT10: {
    code: "HEMAT10",
    discountPercent: 10,
    description: "Diskon Hemat Belanja 10%",
  },
  KOPI15: {
    code: "KOPI15",
    discountPercent: 15,
    description: "Diskon KopiKu Sejati 15%",
  },
};

export function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

export function validatePromoCode(rawCode) {
  if (!rawCode) return null;
  const normalized = rawCode.trim().toUpperCase();
  return PROMO_CODES[normalized] || null;
}

export function calculateOrderSummary(subtotal, promoCode) {
  const promo = validatePromoCode(promoCode);
  const discountPercent = promo ? promo.discountPercent : 0;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const taxAmount = Math.round(afterDiscount * TAX_RATE);
  const grandTotal = afterDiscount + taxAmount;

  return {
    subtotal,
    discountPercent,
    discountAmount,
    afterDiscount,
    taxRate: TAX_RATE,
    taxAmount,
    grandTotal,
    promo,
  };
}
