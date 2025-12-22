/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useRef } from "react";
import {
  X,
  Upload,
  Image as ImageIcon,
  Video,
  Plus,
  Loader2,
  UploadCloud,
} from "lucide-react";
import { ContentItem } from "../types/content";
import { useUploadImage } from "@/app/(handlers)/product/product";
import { delay, motion } from "framer-motion";
import ProductTagging from "../content-corner/product-tagging";
import SelectPlatforms from "../content-corner/select-platforms";
import InfoCircle from "@/app/(general)/_compoenents/info-circle";
import { Content, useContentStore } from "@/stores/content-store";
import VideoPreviewCombo from "./video-preview";
import toastkui from "@/lib/toast-kui";
import AddingContent from "./adding-content";
import { useToastStore } from "@/stores/toast-store";
import { useCreateContent } from "@/app/(handlers)/content/content";
import { tiktokkAPI } from "@/app/(handlers)/medias/tiktok.api";
interface CreateContentModalProps {
  onClose: () => void;
}

const CreateContentModal: React.FC<CreateContentModalProps> = ({ onClose }) => {
  const { upload, isPending: isUploading } = useUploadImage();
  const { mutateAsync: createContent, isPending: creatingContent } =
    useCreateContent();
  const { content, updateContent } = useContentStore();
  const {
    setcustomContenToastActive,
    setactiveStateText,
    customContenToastActive,
    setSuccess,
  } = useToastStore();

  const [currentTag, setCurrentTag] = useState("");

  const getArrayofTags = (tags: string) => {
    const tagArray = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
    return { tags: tagArray, count: tagArray.length };
  };

  const handleRemoveTag = (tagToRemove: string) => {
    const { tags } = getArrayofTags(content.tags);
    const updatedTags = tags.filter((tag) => tag !== tagToRemove);
    updateContent({ ...content, tags: updatedTags.join(",") });
  };
  const handleAddTag = () => {
    if (currentTag.trim() === "") return;
    const { tags } = getArrayofTags(content.tags);
    if (!tags.includes(currentTag.trim())) {
      const updatedTags = [...tags, currentTag.trim()];
      updateContent({ ...content, tags: updatedTags.join(",") });
      setCurrentTag("");
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    const { isValid, error } = inputChecker();

    if (!isValid) {
      toastkui.error(error);
      return;
    }

    console.log("Submitting content:", content);

    try {
      setcustomContenToastActive(true);
      toastkui.success(
        "Initiated content share process, check pill below to see stage"
      );
      onClose();
      setactiveStateText("Initiated App Content Upload...");
      await addContent(content);

      const platformsToUploadTo = content.platforms;
      if (platformsToUploadTo.length === 0) {
        setSuccess(true);
        setTimeout(() => {
          setcustomContenToastActive(false);
          setSuccess(false);
        }, 3000);
        return;
      }

      Promise.all(
        platformsToUploadTo.map(async (platform) => {
          switch (platform) {
            case "tiktok":
              try {
                if (!content.media) {
                  toastkui.error("No media file found for TikTok upload.");
                  return;
                }

                setactiveStateText("Uploading Content to TikTok...");
                const res = await tiktokkAPI.uploadVideo(content.media, {
                  title: content.title,
                  isBrandOrganic: content.tiktokConfig?.branded || true,
                  privacyLevel:
                    content.tiktokConfig?.share === "public"
                      ? "PUBLIC"
                      : "SELF_ONLY",
                });
                setactiveStateText("TikTok Upload Completed.");
                console.log("TikTok upload response:", res);
              } catch (error) {
                setactiveStateText("TikTok Upload Failed.");
                setcustomContenToastActive(false);
                console.error("Error uploading to TikTok:", error);
                toastkui.error("Failed to upload content to TikTok.");
              }
              break;
            case "instagram":
              setactiveStateText("Uploading Content to Instagram...");
              // await uploadToInstagram(content);
              break;
            case "facebook":
              setactiveStateText("Uploading Content to Facebook...");
              // await uploadToFacebook(content);
              break;
            default:
              console.warn(`Unsupported platform: ${platform}`);
              break;
          }
        })
      ).then(() => {
            toastkui.success("Content created successfully!");
        setSuccess(true);
        setTimeout(() => {
          setcustomContenToastActive(false);
          setSuccess(false);
        }, 3000);

        onClose();
      });
      updateContent({
        id: 0,
        title: "",
        body: "",
        media: null,
        platforms: [],
        productsTagged: [],
        tags: "",
        status: "draft",
      });
      //
    } catch (error) {
      console.error("Error submitting content:", error);
      toastkui.error("Failed to create content.");
      return;
    }
  };

  const addContent = async (content: Content) => {
    try {
      setactiveStateText("Uploading Content Media...");
      const res = await upload([content.media!]);
      console.log("RESPONSE FROM UPLOAD", res);

      console.log("MEDIA URLS", res.urls.map((r: any) => r).join(","));
      const mediaUrls = res.urls.map((r: any) => r).join(",");
      console.log("MEDIA URLS", res.urls.map((r: any) => r).join(","));
      setactiveStateText("Creating Content Record...");
      await createContent({
        status: content.status,
        title: content.title,
        description: content.body,
        thumbnail: mediaUrls[0],
        url: mediaUrls.toString(),
        tags: content.tags.split(",").map((tag) => tag.trim()),
        type: "video",
        productIds:
          content.productsTagged.length > 0
            ? content.productsTagged.map((p) => Number(p))
            : [],
      });
      setactiveStateText("Finalizing Content Creation...");
      return;
      //
    } catch (error) {
      console.error("Error adding content:", error);
      toastkui.error("Failed to create content.");
      setcustomContenToastActive(false);
      throw error;
    }
  };

  const inputChecker = (): { isValid: boolean; error: string } => {
    if (!content.title || content.title.trim() === "") {
      return { isValid: false, error: "Title is required" };
    }

    if (!content.media) {
      return { isValid: false, error: "Media (image or video) is required" };
    }
    // if (content.platforms.length === 0) {
    //   return {
    //     isValid: false,
    //     error: "At least one platform must be selected",
    //   };
    // }
    if (content.platforms.includes("tiktok")) {
      if (!content.tiktokConfig) {
        return {
          isValid: false,
          error:
            "TikTok configuration is required when TikTok is selected as a platform",
        };
      } else {
        if (
          content.tiktokConfig.share !== "public" &&
          content.tiktokConfig.share !== "forMe"
        ) {
          return {
            isValid: false,
            error: "Invalid TikTok share setting",
          };
        }
      }
    }
    return { isValid: true, error: "" };
  };
  const isPending = false;
  return (
    <motion.div
      key="modal"
      exit={{ opacity: 0 }}
      initial={{
        opacity: 0,
        height: "90%",
      }}
      animate={{ opacity: 1, height: "100%" }}
      className="fixed opacity-100 backdrop-blur-md inset-0 top-0 left-0 right-0 bottom-0 bg-primary bg-opacity-50 flex items-center justify-center z-[100] p-4"
    >
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto noscrollbar">
        <div className="flex sticky top-0 bg-white items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Share A New Content
          </h2>

          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <motion.form
          initial={{
            opacity: 0,
            height: "50%",
          }}
          animate={{ opacity: 1, height: "100%" }}
          transition={{
            delay: 0.2,
          }}
          onSubmit={handleSubmit}
          className="p-6 space-y-6"
        >
          <VideoPreviewCombo />
          {/* File Upload Area */}

          <div className=" flex gap-3 w-full">
            <ProductTagging />
            <SelectPlatforms />
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title *
            </label>
            <input
              type="text"
              value={content.title}
              onChange={(e) =>
                updateContent({ ...content, title: e.target.value })
              }
              placeholder="Enter content title"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={content.body}
              onChange={(e) =>
                updateContent({
                  ...content,
                  body: e.target.value,
                })
              }
              placeholder="Enter content description"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>

          <div className="flex gap-4 justify-between items-center">
            {/* Tags */}
            <div className="  h-[80px] w-3/4">
              <label className="flex items-center gap-1 text-sm font-medium text-gray-700 mb-2">
                <InfoCircle desc="Tags makes this content easy to serve " />{" "}
                Tags
              </label>

              <div className="flex space-x-2 mb-2">
                <input
                  type="text"
                  value={currentTag}
                  onChange={(e) => setCurrentTag(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === "Enter" && (e.preventDefault(), handleAddTag())
                  }
                  placeholder="Add a tag"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {content.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {getArrayofTags(content.tags).tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      #{tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="ml-2 text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
            {/* Status */}
            <div className="w-1/4 flex-1 h-[80px] ">
              <label className="flex items-center gap-1 text-sm font-medium text-gray-700 mb-2">
                <InfoCircle desc="This is app's content status" /> Status
              </label>
              <select
                value={content.status}
                onChange={(e) =>
                  updateContent({
                    ...content,
                    status: e.target.value as any,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                {/* <option value="archived">Archived</option> */}
              </select>
            </div>
          </div>
        </motion.form>
        {/* Actions */}
        <div className="flex h-fit bg-white pb-4 pr-4 sticky bottom-0 _bg-white justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            disabled={customContenToastActive}
            onClick={handleSubmit}
            type="submit"
            className="px-6 py-2 cursor-pointer bg-black text-white rounded-lg hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {customContenToastActive ? (
              <Loader2 className="animate-spin  duration-300" />
            ) : (
              "Create Content"
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CreateContentModal;
