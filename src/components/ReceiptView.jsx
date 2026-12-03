import { formatRupiah } from "../utils/pricing";

export default function ReceiptView({ order, subtitle = "Kasir: Ines Karlina • Status: Lunas", className = "" }) {
  const { id, date, time, orderType, tableNumber, notes, items, summary } = order;

  return (
    <div
      id="printable-receipt"
      className={`p-4 bg-stone-50 border border-stone-200 rounded-2xl text-left text-xs space-y-3 font-mono ${className}`}
    >
      <div className="text-center pb-2 border-b border-dashed border-stone-300 space-y-1">
        <p className="font-bold text-coffee text-sm">KopiKu Cafe • #{id.slice(-6).toUpperCase()}</p>
        <p className="text-[10px] text-stone-500">
          {date} • {time} | {subtitle}
        </p>
        <div className="pt-0.5">
          <span className="px-2.5 py-0.5 rounded-full bg-rosewood/10 text-rosewood text-[10px] font-bold">
            {orderType === "Dine In" ? `Dine In — Meja #${tableNumber || "01"}` : "Takeaway (Bawa Pulang)"}
          </span>
        </div>
        {notes && <p className="text-[10px] text-stone-600 italic">Catatan: &ldquo;{notes}&rdquo;</p>}
      </div>

      <div className="space-y-1.5 max-h-40 overflow-y-auto print:max-h-none print:overflow-visible">
        {items.map((it) => (
          <div key={it.id} className="flex justify-between gap-2">
            <span>
              {it.name} <strong className="text-coffee">x{it.quantity}</strong>
            </span>
            <span className="shrink-0">{formatRupiah(it.price * it.quantity)}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-dashed border-stone-300 pt-2 space-y-1 text-stone-600">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatRupiah(summary.subtotal)}</span>
        </div>
        {summary.discountAmount > 0 && (
          <div className="flex justify-between text-green-700">
            <span>Diskon ({summary.promo?.code || "Promo"})</span>
            <span>-{formatRupiah(summary.discountAmount)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Pajak Resto 10%</span>
          <span>{formatRupiah(summary.taxAmount)}</span>
        </div>
        <div className="flex justify-between text-sm font-extrabold text-coffee pt-1 border-t border-stone-300">
          <span>Grand Total</span>
          <span className="text-rosewood">{formatRupiah(summary.grandTotal)}</span>
        </div>
      </div>
    </div>
  );
}
