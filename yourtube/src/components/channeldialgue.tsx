"use client";

import React, {
  ChangeEvent,
  FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

import {
  Camera,
  AtSign,
  Sparkles,
  CheckCircle2,
  Loader2,
  ImagePlus,
  Play,
} from "lucide-react";

import axiosInstance from "@/lib/axiosinstance";
import { useUser } from "@/context/UserContext";

interface ChannelData {
  name?: string;
  channelname?: string;
  description?: string;
  handle?: string;
  image?: string;
  channelimage?: string;
}

interface ChannelDialogueProps {
  isopen: boolean;
  onclose: () => void;
  channeldata?: ChannelData;
  mode: "create" | "edit";
}

const Channeldialogue = ({
  isopen,
  onclose,
  channeldata,
  mode,
}: ChannelDialogueProps) => {
  const { user, setUser } = useUser();
  const router = useRouter();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    handle: "",
    description: "",
  });

  const [imagePreview, setImagePreview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Initialize form whenever dialog opens
  useEffect(() => {
    if (!isopen) return;

    setIsSuccess(false);
    setErrorMessage("");

    const channelName =
      channeldata?.channelname ||
      channeldata?.name ||
      user?.channelname ||
      user?.name ||
      "";

    setFormData({
      name: channelName,

      handle:
        channeldata?.handle ||
        (user?.name || "").toLowerCase().trim().replace(/\s+/g, ""),

      description: channeldata?.description || "",
    });

    setImagePreview(
      channeldata?.channelimage ||
        channeldata?.image ||
        user?.channelimage ||
        user?.image ||
        "",
    );
  }, [isopen, channeldata, mode, user]);

  // Handle input changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorMessage("");
  };

  // Handle channel picture
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrorMessage("Image size must be less than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImagePreview(reader.result);
      }
    };

    reader.onerror = () => {
      setErrorMessage("Failed to read image. Please try again.");
    };

    reader.readAsDataURL(file);

    setErrorMessage("");
  };

  // Create or update channel
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!user) {
      setErrorMessage("Please login first.");
      return;
    }

    // MongoDB ID required for findByIdAndUpdate
    const userId = user._id;

    if (!userId) {
      setErrorMessage(
        "MongoDB User ID not found. Please logout and login again.",
      );
      return;
    }

    const channelName = formData.name.trim();

    const channelHandle = formData.handle
      .trim()
      .replace(/^@/, "")
      .toLowerCase();

    const channelDescription = formData.description.trim();

    if (channelName.length < 3) {
      setErrorMessage("Channel name must have at least 3 characters.");
      return;
    }

    if (channelName.length > 50) {
      setErrorMessage("Channel name cannot exceed 50 characters.");
      return;
    }

    if (channelHandle.length < 3 || channelHandle.length > 30) {
      setErrorMessage("Handle must be between 3 and 30 characters.");
      return;
    }

    if (!/^[a-z0-9._-]+$/.test(channelHandle)) {
      setErrorMessage(
        "Handle can contain lowercase letters, numbers, dots, underscores and hyphens.",
      );
      return;
    }

    if (channelDescription.length > 500) {
      setErrorMessage("Description cannot exceed 500 characters.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage("");

      const payload = {
        channelname: channelName,
        handle: channelHandle,
        description: channelDescription,
        channelimage: imagePreview,
      };

      const response = await axiosInstance.patch(
        `/api/users/update/${userId}`,
        payload,
      );

      const updatedMongoUser = response.data.result || response.data;

      // Update frontend context with MongoDB response
      const updatedUser = {
        ...user,
        ...updatedMongoUser,
        id: user.id,
        uid: user.uid,
        _id: userId,
        channelname: channelName,
        handle: channelHandle,
        description: channelDescription,
        channelimage: imagePreview,
      };

      setUser(updatedUser);

      setIsSuccess(true);

      setTimeout(() => {
        onclose();
        router.push(`/channel/${userId}`);
      }, 1500);
    } catch (error: any) {
      console.error("Channel Update Error:", error);

      setErrorMessage(
        error?.response?.data?.message ||
          "Failed to save channel. Please check your backend and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={isopen}
      onOpenChange={(open) => {
        if (!open && !isSubmitting) {
          onclose();
        }
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto border border-gray-200 bg-white p-0 text-gray-900 sm:max-w-md md:max-w-xl">
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-11 w-11 text-green-600" />
            </div>

            <h2 className="text-2xl font-bold">
              {mode === "create" ? "Channel Created!" : "Channel Updated!"}
            </h2>

            <p className="mt-2 text-gray-500">
              Your channel is ready. Welcome to YourTube!
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-medium text-red-600">
              <Play className="h-5 w-5" />
              YourTube Creator
            </div>
          </div>
        ) : (
          <>
            {/* Creator Studio Header */}
            <div className="relative overflow-hidden bg-gradient-to-r from-red-600 via-red-500 to-orange-500 px-6 py-7 text-white">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
              <div className="absolute -bottom-16 right-20 h-40 w-40 rounded-full bg-white/10" />

              <div className="relative flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                  <Play className="h-7 w-7" />
                </div>

                <div>
                  <p className="flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-white/80">
                    <Sparkles className="h-3 w-3" />
                    YourTube Creator Studio
                  </p>

                  <DialogHeader className="mt-1">
                    <DialogTitle className="text-2xl font-bold text-white">
                      {mode === "create"
                        ? "Create your channel"
                        : "Customize your channel"}
                    </DialogTitle>
                  </DialogHeader>
                </div>
              </div>

              <p className="relative mt-3 text-sm text-white/90">
                Build your identity and share your videos with the world.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
              {/* Channel Picture */}
              <div className="flex flex-col items-center">
                <div className="group relative">
                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-red-100 bg-gradient-to-br from-red-500 to-orange-400 shadow-lg">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Channel profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl font-bold text-white">
                        {formData.name.charAt(0).toUpperCase() || "Y"}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-red-600 text-white shadow-md transition hover:scale-110 hover:bg-red-700"
                    title="Upload channel picture"
                  >
                    <Camera className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-2 text-sm font-medium text-gray-700">
                  Channel Picture
                </p>

                <p className="text-xs text-gray-400">
                  JPG, PNG or other image formats · Max 2 MB
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              {/* Channel Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="font-semibold text-gray-800">
                  Channel Name
                </Label>

                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your channel name"
                  maxLength={50}
                  required
                  className="h-11 rounded-xl border-gray-200 bg-gray-50 focus-visible:border-red-400 focus-visible:ring-red-100"
                />

                <p className="text-right text-xs text-gray-400">
                  {formData.name.length}/50
                </p>
              </div>

              {/* Channel Handle */}
              <div className="space-y-2">
                <Label
                  htmlFor="handle"
                  className="flex items-center gap-1 font-semibold text-gray-800"
                >
                  <AtSign className="h-4 w-4 text-red-500" />
                  Channel Handle
                </Label>

                <div className="flex items-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 focus-within:border-red-400">
                  <span className="px-3 text-sm font-medium text-gray-400">
                    @
                  </span>

                  <Input
                    id="handle"
                    name="handle"
                    value={formData.handle}
                    onChange={handleChange}
                    placeholder="yourchannel"
                    maxLength={30}
                    required
                    className="h-11 border-0 bg-transparent shadow-none focus-visible:ring-0"
                  />
                </div>

                <p className="text-xs text-gray-400">
                  Your unique channel identity on YourTube.
                </p>
              </div>

              {/* Channel Description */}
              <div className="space-y-2">
                <Label
                  htmlFor="description"
                  className="font-semibold text-gray-800"
                >
                  Channel Description
                </Label>

                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  maxLength={500}
                  placeholder="Tell viewers what your channel is all about..."
                  className="resize-none rounded-xl border-gray-200 bg-gray-50 focus-visible:border-red-400 focus-visible:ring-red-100"
                />

                <p className="text-right text-xs text-gray-400">
                  {formData.description.length}/500
                </p>
              </div>

              {/* Error Message */}
              {errorMessage && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {errorMessage}
                </div>
              )}

              {/* Footer Buttons */}
              <DialogFooter className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onclose}
                  disabled={isSubmitting}
                  className="rounded-xl border-gray-200 px-6"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-xl bg-red-600 px-6 text-white shadow-md transition hover:bg-red-700"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving Channel...
                    </>
                  ) : (
                    <>
                      <ImagePlus className="mr-2 h-4 w-4" />
                      {mode === "create" ? "Create Channel" : "Save Changes"}
                    </>
                  )}
                </Button>
              </DialogFooter>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default Channeldialogue;
