import { useState } from "react";
import { Receipt, Calendar, RotateCcw, AlertTriangle, ChevronRight, Printer } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Modal from "./Modal";
import ReceiptView from "./ReceiptView";
import { formatRupiah } from "../utils/pricing";

export default function HistoryModal({
  isOpen,
  onClose,
  historyOrders,
  onResetAll,
}) {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Riwayat Transaksi & Struk" maxWidth="max-w-2xl">
      <div className="space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-canvas border border-stone-200">
          <div>
            <span className="text-xs text-stone-500 font-medium block">Total Transaksi Selesai</span>
            <span className="text-xl font-extrabold text-coffee">
              {historyOrders.length} Pesanan
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowConfirmReset(true)}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-rosewood bg-white border border-rosewood/30 rounded-xl hover:bg-rosewood hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Stok & Riwayat</span>
          </button>
        </div>

        
        {showConfirmReset && (
          <div className="p-4 bg-amber-50 border border-amber-300 rounded-xl space-y-3 animate-fade-in">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-amber-900">
                  Konfirmasi Reset Data
                </h4>
                <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                  Tindakan ini akan mengosongkan riwayat pesanan serta mengembalikan jumlah stok menu ke angka semula. Apakah Anda yakin?
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowConfirmReset(false)}
                className="px-3 py-1.5 text-xs font-medium bg-white text-stone-700 border border-stone-300 rounded-lg hover:bg-stone-100"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setShowConfirmReset(false);
                }}
                className="px-3 py-1.5 text-xs font-bold bg-rosewood text-white rounded-lg hover:bg-rosewood/90 shadow-sm"
              >
                Ya, Reset Sekarang
              </button>
            </div>
          </div>
        )}

        
        {historyOrders.length === 0 ? (
          <div className="text-center py-12 text-stone-400">
            <Receipt className="w-12 h-12 mx-auto mb-3 text-stone-300" />
            <p className="font-semibold text-coffee">Belum ada riwayat transaksi</p>
            <p className="text-xs text-stone-500 mt-1">
              Pesanan yang telah Anda bayar akan tercatat rapi di sini.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {historyOrders.map((order) => {
              const isSelected = selectedOrder?.id === order.id;

              return (
                <div
                  key={order.id}
                  className="p-4 rounded-xl border border-stone-200 bg-white hover:border-rosewood/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-rosewood bg-rosewood/10 px-2 py-0.5 rounded-md">
                          #{order.id.slice(-6).toUpperCase()}
                        </span>
                        <span className="text-xs text-stone-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {order.date} • {order.time}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 mt-1.5">
                        {order.items.length} jenis item ({order.items.reduce((s, i) => s + i.quantity, 0)} porsi)
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-extrabold text-coffee block">
                        {formatRupiah(order.summary.grandTotal)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(isSelected ? null : order)}
                        className="text-xs text-rosewood font-semibold hover:underline flex items-center gap-0.5 mt-1 ml-auto"
                      >
                        <span>{isSelected ? "Tutup Struk" : "Lihat Struk"}</span>
                        <ChevronRight
                          className={`w-3.5 h-3.5 transition-transform ${
                            isSelected ? "rotate-90" : ""
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-3 border-t border-dashed border-stone-200 space-y-3">
                          <ReceiptView order={order} />
                          <button
                            type="button"
                            onClick={() => window.print()}
                            className="print:hidden w-full py-2 bg-stone-200/90 hover:bg-stone-300 text-coffee text-[11px] font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer active:scale-98"
                          >
                            <Printer className="w-3.5 h-3.5 text-stone-700" />
                            <span>Cetak Struk Ini</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Modal>
  );
}
