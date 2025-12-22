import toastkui from "@/lib/toast-kui";
import { useContentStore } from "@/stores/content-store";
import { set } from "date-fns";
import { Loader2Icon, Trash, Trash2Icon, UploadCloud } from "lucide-react";
import React, { useRef, useState } from "react";

const VideoPreviewCombo = () => {
  const { content, updateContent } = useContentStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  const [showVideo, setShowVideo] = useState(false);

  const resetAll = () => {
    setVideoUrl(null);
    setThumbnail(null);
    setShowVideo(false);
    updateContent({ ...content, media: null });
  };
  const processVideoFile = (file: File) => {
    if (!file.type.startsWith("video/")) {
      setLoading(false);
      return;
    }

    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    updateContent({ ...content, media: file }); // update store if needed

    const video = document.createElement("video");
    video.src = url;
    video.crossOrigin = "anonymous";
    video.muted = true;
    video.playsInline = true;

    // Wait for metadata before capturing frame
    video.onloadedmetadata = () => {
      video.currentTime = 0.5; // Get a clean frame
    };

    video.onseeked = () => {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d");
      if (ctx) ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const imageUrl = canvas.toDataURL("image/png");
      setThumbnail(imageUrl);
      URL.revokeObjectURL(url);
      setLoading(false);
    };
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) processVideoFile(file);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowedTypes = ["video/mp4", "video/webm"];
    if (!allowedTypes.includes(file.type)) {
      toastkui.error(
        "Invalid file type. Please upload a video in MP4 or WebM format."
      );
      // Clear the input so the user can try again
      e.target.value = "";
      return;
    }
    // 2. Metadata Check (Async)
    const validationResult = await checkVideoMetadata(file);

    if (!validationResult.isValid) {
      toastkui.error(`Video validation failed: ${validationResult.message}`);
      e.target.value = "";
      return;
    }
    setLoading(true);
    if (file) processVideoFile(file);
  };
  const MAX_DURATION_SECONDS = 60; // e.g., 60 seconds
  const MIN_WIDTH_PIXELS = 360;
  const MIN_HEIGHT_PIXELS = 360;

  // This function wraps the metadata check in a Promise
  const checkVideoMetadata = (
    file: File
  ): Promise<{ isValid: boolean; message: string }> => {
    return new Promise((resolve) => {
      const videoElement = document.createElement("video");
      videoElement.preload = "metadata"; // Only load enough data to get metadata
      videoElement.src = URL.createObjectURL(file);

      videoElement.onloadedmetadata = () => {
        URL.revokeObjectURL(videoElement.src); // Clean up the object URL

        const duration = videoElement.duration;
        const width = videoElement.videoWidth;
        const height = videoElement.videoHeight;

        // --- Length Check (Duration) ---
        if (duration < 3) {
          return resolve({
            isValid: false,
            message: "Video must be at least 3 seconds long.",
          });
        }
        if (duration > MAX_DURATION_SECONDS) {
          return resolve({
            isValid: false,
            message: `Video cannot exceed ${MAX_DURATION_SECONDS} seconds.`,
          });
        }

        // --- Quality Check (Resolution) ---
        if (width < MIN_WIDTH_PIXELS || height < MIN_HEIGHT_PIXELS) {
          return resolve({
            isValid: false,
            message: `Video resolution must be at least ${MIN_WIDTH_PIXELS}x${MIN_HEIGHT_PIXELS}.`,
          });
        }

        // If all checks pass
        resolve({ isValid: true, message: "Video is valid." });
      };

      videoElement.onerror = () => {
        URL.revokeObjectURL(videoElement.src);
        resolve({
          isValid: false,
          message: "Could not load video metadata. File may be corrupted.",
        });
      };
    });
  };
  console.log(showVideo, thumbnail);
  return (
    <div className="flex flex-col relative  items-start gap-4">
      {/* Drag & Drop Zone */}
      <div
        className={`border-4  group min-h-[250px] flex justify-center items-center border-dashed rounded-2xl p-8 text-center transition-colors  w-full ${
          isDragging
            ? "border-primary bg-gray-50"
            : "border-gray-300 hover:border-gray-400"
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
      >
        {thumbnail && (
          <Trash2Icon
            onClick={(e) => {
              e.stopPropagation();
              resetAll();
            }}
            className="  cursor-pointer absolute top-3 right-3  _group-hover:opacity-100 text-red-600 z-50"
          />
        )}
        {loading ? (
          <Loader2Icon className=" animate-spin duration-400" />
        ) : (
          <div className="space-y-4">
            <UploadCloud className="w-12 h-12 text-gray-400 mx-auto" />
            <div>
              <p className="text-lg font-medium text-gray-900">
                Drop your file here, or{" "}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-black underline hover:no-underline"
                >
                  browse
                </button>
              </p>
              <p className="text-sm text-gray-500 mt-1">Supports videos.</p>
            </div>
          </div>
        )}
      </div>

      {/* Hidden Input */}
      <input
        ref={fileInputRef}
        type="file"
        // Restricting to common formats: MP4 and WebM
        accept="video/mp4,video/webm"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Thumbnail Preview */}
      {thumbnail && !showVideo && (
        <div
          className=" w-full h-full  absolute top-0 left-0  object-contain cursor-pointer group"
          onClick={() => setShowVideo(true)}
        >
          <img
            src={thumbnail}
            alt="Video thumbnail"
            className="w-full h-full object-cover rounded-xl shadow-md"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="white"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="white"
              className="w-10 h-10"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5.25 5.25v13.5L18 12 5.25 5.25z"
              />
            </svg>
          </div>
        </div>
      )}

      {/* Playable Video */}
      {showVideo && videoUrl && (
        <div className=" w-full h-full  absolute top-0 left-0  object-contain cursor-pointer group">
          <video
            src={videoUrl}
            controls
            autoPlay
            className="w-full h-full rounded-xl shadow-md object-cover"
          />
          <button
            onClick={() => setShowVideo(false)}
            className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-md hover:bg-black/80"
          >
            Back
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoPreviewCombo;
