import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";
import { useState, useEffect } from "react";
import ToastPortal from "./toast-portal";





const ToastKui = ({
  message,
  description,
  actionText,
  onAction,
  onClose,
  type = "success",
  duration = 3000,
}: {
  message: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  onClose: () => void;
  type?: "success" | "error" | "info";
  duration?: number;
}) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const icon =
    type === "success" ? (
      <Check className="text-green-500 w-4 h-4" />
    ) : type === "error" ? (
      <X className="text-red-500 w-4 h-4" />
    ) : null;

  return (
    <ToastPortal>
      <AnimatePresence>
        <motion.div
          key="toast"
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed bottom-6 right-6 flex items-start gap-3 rounded-lg border border-neutral-800 bg-neutral-900 text-white px-4 py-3 shadow-lg z-[9999] w-[320px]"
        >
          {icon && <div className="mt-[2px]">{icon}</div>}
          <div className="flex-1 text-sm">
            <p className="font-medium">{message}</p>
            {description && (
              <p className="text-gray-400 mt-1">{description}</p>
            )}
            {actionText && (
              <button
                onClick={onAction}
                className="text-blue-400 hover:underline mt-1 text-sm"
              >
                {actionText}
              </button>
            )}
          </div>
          <button onClick={onClose} className="ml-2">
            <X className="w-4 h-4 text-gray-400 hover:text-gray-200" />
          </button>
        </motion.div>
      </AnimatePresence>
    </ToastPortal>
  );
};

export default ToastKui;



