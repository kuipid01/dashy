import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Content {
  id: number;
  title: string;
  body: string;
  media?: File | null;
  platforms: string[];
  productsTagged: string[];
  tags: string;
  status: "draft" | "published" | "archived";
  tiktokConfig?: {
    share: "public" | "forMe";
    branded: boolean;
  };
}

interface ContentStore {
  content: Content;
  updateContent: (updates: Partial<Content>) => void;
  clearContentData: () => void;
}

export const useContentStore = create<ContentStore>()((set) => ({
  content: {
    id: 0,
    title: "",
    body: "",
    media: null,
    platforms: [],
    productsTagged: [],
    tags: "",
    status: "draft",
  },
  clearContentData: () =>
    set((state) => ({
      content: {
        ...state.content,
        title: "",
        body: "",
        media: null,
        platforms: [],
        productsTagged: [],
        tags: "",
        status: "draft",
      },
    })),
  updateContent: (updates) =>
    set((state) => ({
      content: { ...state.content, ...updates },
    })),
}));
