// store/useToastStore.ts
import { create } from "zustand";

export type ToastType = "success" | "error" | "info" | "bug";

interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}

interface ToastStore {
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, "id">) => void;
  removeToast: (id: string) => void;
  customContenToastActive?: boolean;
  setcustomContenToastActive: (value: boolean) => void;
  activeStateText?: string;
  setactiveStateText: (value: string) => void;
  success?: boolean;
  setSuccess: (value: boolean) => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  success: false,
  setSuccess: (value) =>
    set(() => ({
      success: value,
    })),
  addToast: (toast) => {
    const id = Math.random().toString(36).slice(2);
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }],
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, 5000);
  },
  setactiveStateText: (value) =>
    set(() => ({
      activeStateText: value,
    })),
  activeStateText: "",
  customContenToastActive: false,
  setcustomContenToastActive: (value) =>
    set(() => ({
      customContenToastActive: value,
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));
