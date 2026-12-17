import React, { useEffect } from "react";
import Image from "next/image";

interface MacAlertProps {
  isOpen: boolean;
  title: string;
  message: string;
  icon?: string;
  okLabel?: string;
  isDarkMode: boolean;
  onClose: () => void;
}

export default function MacAlert({
  isOpen,
  title,
  message,
  icon,
  okLabel = "OK",
  isDarkMode,
  onClose,
}: MacAlertProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center bg-black/25 backdrop-blur-[2px] p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="mac-alert-title"
        aria-describedby="mac-alert-desc"
        onClick={(e) => e.stopPropagation()}
        className={`w-[270px] rounded-[14px] p-5 flex flex-col items-center text-center shadow-[0_22px_55px_rgba(0,0,0,0.38)] backdrop-blur-2xl border animate-in zoom-in-95 duration-150 ${
          isDarkMode
            ? "bg-[#2C2C2E]/90 border-white/15 text-white"
            : "bg-white/88 border-black/10 text-[#1D1D1F]"
        }`}
      >
        {icon && (
          <Image
            src={icon}
            alt={title}
            width={56}
            height={56}
            className="w-14 h-14 rounded-[13px] shadow-md object-cover mb-3.5"
          />
        )}

        <h4
          id="mac-alert-title"
          className="text-[13px] font-bold leading-snug tracking-[-0.01em] mb-1.5"
        >
          {title}
        </h4>

        <p
          id="mac-alert-desc"
          className={`text-[11px] leading-[1.45] mb-4 ${
            isDarkMode ? "text-white/70" : "text-black/65"
          }`}
        >
          {message}
        </p>

        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="w-full py-[6px] rounded-[7px] bg-[#007AFF] hover:bg-[#0071EB] active:scale-[0.98] text-white text-[13px] font-medium shadow-sm transition-all cursor-pointer"
        >
          {okLabel}
        </button>
      </div>
    </div>
  );
}
