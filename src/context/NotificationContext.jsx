import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useLocalStorage("kopiku_notifications", [
    {
      id: 1,
      title: "Selamat Datang di KopiKu!",
      message: "Gunakan voucher UTS25 untuk diskon 25% spesial pengguna baru.",
      time: "Hari ini",
      read: false,
      type: "info",
    },
  ]);

  const addNotification = ({ title, message, type = "info" }) => {
    const now = new Date();
    const time = now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newNotification = {
      id: Date.now() + Math.random().toString(36).substring(2, 7),
      title,
      message,
      time,
      read: false,
      type,
    };

    setNotifications((prev) => [newNotification, ...prev]);
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, read: true }))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAllAsRead,
        clearNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications harus digunakan di dalam NotificationProvider");
  }
  return context;
}
