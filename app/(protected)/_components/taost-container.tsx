"use client";
// components/ToastContainer.tsx
import { useToastStore } from "@/stores/toast-store";
import { motion, AnimatePresence } from "framer-motion";
import { BookText, Bug, Check, ShieldAlert, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export const ToastContainer = () => {
  const { toasts, removeToast } = useToastStore();
  const [mounted, setMounted] = useState(false);


  // Ensure this only runs on the client to prevent hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Prevent SSR hydration mismatch

  return createPortal(
    <div className="fixed inset-0 pointer-events-none z-[99999] flex flex-col items-end justify-end p-6 space-y-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto flex items-start gap-3 rounded-lg border border-neutral-800 bg-neutral-900/90 text-white backdrop-blur-md px-4 py-3 shadow-2xl w-[320px]"
          >
            <GetIcon type={toast.type} />
          
            <div className="flex-1 text-sm">
              <p className="font-medium">{toast.message}</p>
              {toast.description && (
                <p className="text-gray-400 mt-1">{toast.description}</p>
              )}
              {toast.actionText && (
                <button
                  onClick={toast.onAction}
                  className="text-blue-400 hover:underline mt-1 text-sm"
                >
                  {toast.actionText}
                </button>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-2 opacity-70 hover:opacity-100 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>,
    document.body
  );
};

const GetIcon = ({ type }: { type: string }) => {
  const typeMap: {
    [key: string]: { icon: React.ComponentType<any>; color: string };
  } = {
    success: { icon: Check, color: "text-green-500" },
    error: { icon: ShieldAlert, color: "text-red-500" },
    info: { icon: BookText, color: "text-blue-500" },
    bug: { icon: Bug, color: "text-yellow-500" },
  };
  const IconComponent = typeMap[type]?.icon || Check;
  const colorClass = typeMap[type]?.color || "text-gray-500";

  return <IconComponent className={`${colorClass} w-4 h-4 mt-1`} />;
};
