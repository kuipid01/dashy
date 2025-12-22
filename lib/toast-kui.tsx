// lib/toastkui.ts

import { useToastStore } from "@/stores/toast-store";

const toastkui = {
  success: (
    message: string,
    opts?: { description?: string; actionText?: string; onAction?: () => void }
  ) => {
    console.log("JEY GOT HERE");

    useToastStore.getState().addToast({
      type: "success",
      message,
      ...opts,
    });
  },

  error: (
    message: string,
    opts?: { description?: string; actionText?: string; onAction?: () => void }
  ) =>
    useToastStore.getState().addToast({
      type: "error",
      message,
      ...opts,
    }),
  bug: (
    message: string,
    opts?: { description?: string; actionText?: string; onAction?: () => void }
  ) =>
    useToastStore.getState().addToast({
      type: "bug",
      message,
      ...opts,
    }),

  info: (
    message: string,
    opts?: { description?: string; actionText?: string; onAction?: () => void }
  ) =>
    useToastStore.getState().addToast({
      type: "info",
      message,
      ...opts,
    }),
};

export default toastkui;
