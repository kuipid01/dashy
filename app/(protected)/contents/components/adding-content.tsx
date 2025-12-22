"use client";
import ToastPortal from "@/app/(general)/_compoenents/toast-portal";
import ConfettiRive from "@/app/(general)/rive/simple";
import { cn } from "@/lib/utils";
import { useToastStore } from "@/stores/toast-store";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import React, { useState } from "react";

const AddingContent = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const {
    customContenToastActive: isActive,
    activeStateText,
    success,
  } = useToastStore();
  return (
    <ToastPortal>
      <AnimatePresence>
        {isActive && (
          <motion.div
            key="adding-content"
            onClick={() => setIsExpanded(!isExpanded)}
            initial={{ opacity: 0, scale: 0.7, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              duration: 0.4,
            }}
            className={cn(
              "fixed text-sm cursor-pointer w-fit h-fit bottom-6 right-3 justify-center bg-black/90 rounded-md z-[9999] flex flex-col items-center p-2 space-y-2 shadow-lg shadow-black/40 backdrop-blur-md",
              isExpanded ? "px-6 py-4" : "rounded-full"
            )}
          >
            {success && (
              <div className="absolute top-[-100] rotate-12 -left-[100px]">
                <ConfettiRive />
              </div>
            )}
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, x: -5 }}
                animate={{
                  opacity: isExpanded ? 1 : 0,
                  x: isExpanded ? 0 : -10,
                }}
                transition={{ duration: 0.3, delay: 0.1 }}
                onClick={() => setIsExpanded(!isExpanded)}
                className=" absolute cursor-pointer text-red-500 bg-black border-gray-500 border rounded-full flex justify-center items-center -top-[10px] size-[20px] right-3 "
              >
                <X size={14} className=" rotate-12" />
              </motion.div>
            )}
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 250, damping: 20 }}
              className="flex items-center gap-2"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className="flex cursor-pointer size-[30px] items-center justify-center gap-1"
              >
                <motion.div
                  className="h-[15px] w-[3px] rounded-lg bg-gray-300 animate-pulse"
                  transition={{ repeat: Infinity, duration: 1 }}
                />
                <motion.div
                  className="h-[15px] w-[3px] rounded-full bg-gray-300 animate-pulse"
                  transition={{ repeat: Infinity, duration: 0.8 }}
                />
                <motion.div
                  className="h-[15px] w-[3px] rounded-full bg-gray-300 animate-pulse"
                  transition={{ repeat: Infinity, duration: 0.6 }}
                />
              </motion.div>

              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{
                  opacity: isExpanded ? 1 : 0,
                  x: isExpanded ? 0 : -10,
                }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "text-gray-200 whitespace-nowrap",
                  isExpanded ? "block" : "hidden"
                )}
              >
                {activeStateText
                  ? activeStateText
                  : "Content Addition In Process"}
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ToastPortal>
  );
};

export default AddingContent;
