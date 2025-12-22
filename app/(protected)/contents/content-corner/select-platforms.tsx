import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import InfoCircle from "@/app/(general)/_compoenents/info-circle";
import { useContentStore } from "@/stores/content-store";

// ─────────────────────────────
// Root Component
// ─────────────────────────────
const SelectPlatforms = () => {
  return (
    <div className="w-[320px]">
      <div className="flex gap-2 items-center mb-2">
        <InfoCircle desc="Choose the platforms where this content will be shared." />
        <label className="text-sm font-medium text-gray-800">
          Platforms to Reach
        </label>
      </div>
      <PlatformOptions />
    </div>
  );
};

export default SelectPlatforms;

// ─────────────────────────────
// Dropdown logic
// ─────────────────────────────
const PlatformOptions = () => {
  const { content, updateContent } = useContentStore();
  const [showPlatforms, setShowPlatforms] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const selectRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setShowPlatforms(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={selectRef} className="flex relative flex-col gap-2">
      {/* Dropdown trigger */}
      <button
        type="button"
        onClick={() => setShowPlatforms((prev) => !prev)}
        className="border border-gray-300 justify-between items-center rounded-md px-3 py-2 w-full flex text-sm hover:border-black transition-all focus:ring-1 focus:ring-black focus:outline-none"
      >
        <span>
          {selectedPlatforms.length > 0
            ? selectedPlatforms.join(", ")
            : "Select Platforms"}
        </span>
        {showPlatforms ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
      </button>

      {/* Animated dropdown list */}
      <AnimatePresence>
        {showPlatforms && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="border absolute top-full border-gray-200 rounded-md p-2 bg-white shadow-lg w-full mt-1 flex flex-col gap-2"
          >
            <TiktokSelect
              selectedPlatforms={selectedPlatforms}
              setSelectedPlatforms={setSelectedPlatforms}
            />
            {/* <InstagramSelect
              selectedPlatforms={selectedPlatforms}
              setSelectedPlatforms={setSelectedPlatforms}
            />
            <YoutubeSelect
              selectedPlatforms={selectedPlatforms}
              setSelectedPlatforms={setSelectedPlatforms}
            /> */}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─────────────────────────────
// Platform-specific components
// ─────────────────────────────

const TiktokSelect = ({
  selectedPlatforms,
  setSelectedPlatforms,
}: {
  selectedPlatforms: string[];
  setSelectedPlatforms: React.Dispatch<React.SetStateAction<string[]>>;
}) => {
  const { content, updateContent } = useContentStore();
  const isSelected = selectedPlatforms.includes("tiktok");

  // TikTok specific settings
  const [shareOption, setShareOption] = useState<"public" | "forMe">("public");
  const [branding, setBranding] = useState<"branded" | "normal">("branded");

  const togglePlatform = () => {
    setSelectedPlatforms((prev) =>
      prev.includes("tiktok")
        ? prev.filter((p) => p !== "tiktok")
        : [...prev, "tiktok"]
    );
    updateContent({
      ...content,
      platforms: isSelected
        ? content.platforms.filter((p) => p !== "tiktok")
        : [...content.platforms, "tiktok"],
    });
  };

  // Handle share option change
  const handleShareChange = (option: "public" | "forMe") => {
    setShareOption(option);
    // If user selects "For me alone", force branding to "normal"
    if (option === "forMe") setBranding("normal");
  };

  return (
    <div className="flex flex-col gap-2">
      <div
        onClick={togglePlatform}
        className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition border ${
          isSelected
            ? "bg-gray-100 border-gray-300"
            : "border-transparent hover:bg-gray-50"
        }`}
      >
        <div className="flex items-center gap-3">
          <Image
            alt="TikTok icon"
            src="/icons/tiktok.svg"
            width={20}
            height={20}
            className="object-contain"
          />
          <span className="text-sm font-medium">TikTok</span>
        </div>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={togglePlatform}
          className="accent-black cursor-pointer"
        />
      </div>

      <AnimatePresence>
        {" "}
        {isSelected && (
          <motion.div
            key="tiktok-settings"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="flex flex-col gap-2 pl-6"
          >
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium">Share:</label>
              <select
                value={shareOption}
                onChange={(e) => {
                  handleShareChange(e.target.value as "public" | "forMe");

                  updateContent({
                    ...content,
                    tiktokConfig: {
                      share: e.target.value as "public" | "forMe",
                      branded:
                        (e.target.value as "public" | "forMe") == "forMe"
                          ? false
                          : branding === "branded",
                    },
                  });
                }}
                className="border rounded-md px-2 py-1 text-sm"
              >
                <option value="public">Public</option>
                <option value="forMe">For me alone</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <label className="text-sm font-medium">Branding:</label>
              <select
                value={branding}
                onChange={(e) => {
                  setBranding(e.target.value as "branded" | "normal");
                  updateContent({
                    ...content,
                    tiktokConfig: {
                      share: shareOption,
                      branded: e.target.value === "branded",
                    },
                  });
                }}
                className="border rounded-md px-2 py-1 text-sm"
                disabled={shareOption === "forMe"} // disable if "For me alone"
              >
                <option value="branded">Branded</option>
                <option value="normal">Normal</option>
              </select>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const InstagramSelect = ({
  selectedPlatforms,
  setSelectedPlatforms,
}: {
  selectedPlatforms: string[];
  setSelectedPlatforms: React.Dispatch<React.SetStateAction<string[]>>;
}) => {
  const isSelected = selectedPlatforms.includes("instagram");
  const togglePlatform = () => {
    setSelectedPlatforms((prev) =>
      prev.includes("instagram")
        ? prev.filter((p) => p !== "instagram")
        : [...prev, "instagram"]
    );
  };

  return (
    <div
      onClick={togglePlatform}
      className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition border ${
        isSelected
          ? "bg-gray-100 border-gray-300"
          : "border-transparent hover:bg-gray-50"
      }`}
    >
      <div className="flex items-center gap-3">
        <Image
          alt="Instagram icon"
          src="/icons/tiktok.svg"
          width={20}
          height={20}
          className="object-contain"
        />
        <span className="text-sm font-medium">Instagram</span>
      </div>
      <input
        type="checkbox"
        checked={isSelected}
        onChange={togglePlatform}
        className="accent-black cursor-pointer"
      />
    </div>
  );
};

const YoutubeSelect = ({
  selectedPlatforms,
  setSelectedPlatforms,
}: {
  selectedPlatforms: string[];
  setSelectedPlatforms: React.Dispatch<React.SetStateAction<string[]>>;
}) => {
  const isSelected = selectedPlatforms.includes("youtube");
  const togglePlatform = () => {
    setSelectedPlatforms((prev) =>
      prev.includes("youtube")
        ? prev.filter((p) => p !== "youtube")
        : [...prev, "youtube"]
    );
  };

  return (
    <div
      onClick={togglePlatform}
      className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition border ${
        isSelected
          ? "bg-gray-100 border-gray-300"
          : "border-transparent hover:bg-gray-50"
      }`}
    >
      <div className="flex items-center gap-3">
        <Image
          alt="YouTube icon"
          src="/icons/tiktok.svg"
          width={20}
          height={20}
          className="object-contain"
        />
        <span className="text-sm font-medium">YouTube</span>
      </div>
      <input
        type="checkbox"
        checked={isSelected}
        onChange={togglePlatform}
        className="accent-black cursor-pointer"
      />
    </div>
  );
};
