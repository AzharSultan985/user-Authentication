import React, { useEffect } from "react";

export default function Alert({ type = "info", message, onClose }) {
  // Auto-close after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const colors = {
    info: "bg-blue-500",
    success: "bg-green-500",
    error: "bg-red-500",
  };

  return (
    <div className={`toast toast-top toast-end fixed top-5 right-5 z-50`}>
      <div
        className={`alert ${colors[type]} text-white px-4 py-2 rounded shadow-lg`}
      >
        <span>{message}</span>
      </div>
    </div>
  );
}
