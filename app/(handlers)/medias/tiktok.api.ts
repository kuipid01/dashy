"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { api } from "../base";

export const tiktokkAPI = {
  uploadVideo: async (
    videoFile: File,
    data: {
      title: string;
      isBrandOrganic: boolean;
      privacyLevel: "PUBLIC" | "SELF_ONLY";
    }
  ): Promise<any> => {
    const formData = new FormData();
    formData.append("video_file", videoFile); // ✅ actual file
    formData.append("title", data.title);
    formData.append("isBrandOrganic", String(data.isBrandOrganic));
    formData.append("privacyLevel", data.privacyLevel);

    console.log("📤 Sending TikTok upload:", formData);

    const response = await api.post("/tiktok/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  },
};
