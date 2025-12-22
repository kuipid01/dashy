"use client";
import { createPortal } from "react-dom";
import { ReactNode, useEffect, useState } from "react";

const ToastPortal = ({ children }: { children: ReactNode }) => {
  const [mounted, setMounted] = useState(false);

  // Ensure this only runs on the client to prevent hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Prevent SSR hydration mismatch

  if (typeof document === "undefined") return null;
  return createPortal(children, document.body);
};

export default ToastPortal;
