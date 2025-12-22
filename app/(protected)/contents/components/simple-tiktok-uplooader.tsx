import { tiktokkAPI } from "@/app/(handlers)/medias/tiktok.api";
import React, { useState } from "react";

export default function TikTokUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a video first");

    const formData = new FormData();
    formData.append("video_file", file); // must match ctx.FormFile("video_file") in Go

    setLoading(true);
    try {
      // const res = await tiktokkAPI.uploadVideo(formData,  {
      //   title: "Uploaded via Kuipid Dashboard",
      //   isBrandOrganic: true,
      //   privacyLevel: "PUBLIC",
      // });
      // console.log("✅ TikTok upload result:", res);
      // setResponse(res);
    } catch (error) {
      console.error("❌ Upload failed:", error);
      alert("Upload failed. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-4">
      <input type="file" accept="video/*" onChange={handleFileChange} />
      <button
        onClick={handleUpload}
        disabled={loading || !file}
        className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:bg-gray-400"
      >
        {loading ? "Uploading..." : "Upload to TikTok"}
      </button>

      {response && (
        <pre className="mt-4 bg-gray-100 p-3 rounded-md text-sm">
          {JSON.stringify(response, null, 2)}
        </pre>
      )}
    </div>
  );
}
