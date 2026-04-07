import React, { useEffect, useState } from "react";

const Toast = ({ message, type = "success", duration = 3000, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onClose) setTimeout(onClose, 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  const bgColor =
    type === "success"
      ? "bg-green-500"
      : type === "error"
        ? "bg-red-500"
        : "bg-blue-500";
  const icon =
    type === "success"
      ? "fa-check-circle"
      : type === "error"
        ? "fa-exclamation-circle"
        : "fa-info-circle";

  return (
    <div
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[400] animate-fadeInUp`}
    >
      <div
        className={`${bgColor} text-white font-sub text-sm px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2`}
      >
        <i className={`fas ${icon}`}></i>
        <span>{message}</span>
      </div>
    </div>
  );
};

export default Toast;
