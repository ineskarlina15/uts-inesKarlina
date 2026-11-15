import { Bell, CheckCheck, Trash2 } from "lucide-react";
import Modal from "./Modal";
import { useNotifications } from "../context/NotificationContext";

export default function NotificationsModal({ isOpen, onClose }) {
  const {
    notifications,
    unreadCount,
    markAllAsRead,
    clearNotifications,
  } = useNotifications();

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Pusat Notifikasi" maxWidth="max-w-lg">
      <div className="space-y-4">
        
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <span className="text-xs font-semibold text-stone-500">
            {unreadCount > 0
              ? `${unreadCount} notifikasi belum dibaca`
              : "Semua notifikasi sudah dibaca"}
          </span>

          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                className="text-xs text-rosewood hover:underline font-semibold flex items-center gap-1"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Tandai Dibaca</span>
              </button>
            )}
            {notifications.length > 0 && (
              <button
                type="button"
                onClick={clearNotifications}
                className="text-xs text-stone-400 hover:text-red-600 transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Bersihkan</span>
              </button>
            )}
          </div>
        </div>

        
        {notifications.length === 0 ? (
          <div className="text-center py-10 text-stone-400">
            <Bell className="w-10 h-10 mx-auto mb-2 text-stone-300" />
            <p className="font-semibold text-coffee text-sm">Tidak ada notifikasi baru</p>
            <p className="text-xs text-stone-500 mt-0.5">
              Aktivitas pesanan dan favorit Anda akan ditampilkan di sini.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
            {notifications.map((item) => (
              <div
                key={item.id}
                className={`p-3.5 rounded-xl border text-xs transition-all ${
                  item.read
                    ? "bg-white border-stone-200 text-stone-600"
                    : "bg-lemon/20 border-rosewood/30 text-coffee shadow-xs"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-bold text-coffee text-xs">{item.title}</h4>
                  <span className="text-[10px] text-stone-400 shrink-0">{item.time}</span>
                </div>
                <p className="mt-1 text-stone-600 leading-relaxed">{item.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
}
