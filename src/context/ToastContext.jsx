import { createContext, useContext, useState } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = "success") => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    const newToast = { id, message, type };

    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((current) => current.filter((t) => t.id !== id));
    }, 3200);
  };

  const removeToast = (id) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <aside
        aria-label="Notifikasi Toast"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4 sm:px-0"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => {
            let bgClass = "bg-rosewood text-white border-rosewood/40";
            let IconComponent = CheckCircle2;

            if (toast.type === "info") {
              bgClass = "bg-coffee text-white border-coffee/40";
              IconComponent = Info;
            } else if (toast.type === "warning") {
              bgClass = "bg-amber-700 text-white border-amber-800";
              IconComponent = AlertCircle;
            } else if (toast.type === "error") {
              bgClass = "bg-red-800 text-white border-red-900";
              IconComponent = AlertCircle;
            }

            return (
              <motion.div
                layout
                key={toast.id}
                role="status"
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 40, scale: 0.95 }}
                transition={{ duration: 0.22 }}
                className={`pointer-events-auto flex items-center justify-between gap-3 p-3.5 rounded-xl shadow-xl border text-sm font-medium ${bgClass}`}
              >
                <div className="flex items-center gap-2.5">
                  <IconComponent className="w-5 h-5 shrink-0" />
                  <p className="leading-snug">{toast.message}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeToast(toast.id)}
                  aria-label="Tutup notifikasi"
                  className="p-1 rounded-lg hover:bg-white/20 transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </aside>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast harus digunakan di dalam ToastProvider");
  }
  return context;
}
