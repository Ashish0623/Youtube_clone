"use client";

import React, { ChangeEvent, useRef, useState } from "react";
import { Check, FileVideo, Upload, X, Loader2 } from "lucide-react";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Progress } from "./ui/progress";

import axiosInstance from "@/lib/axiosinstance";

interface VideoUploaderProps {
  channelId: string;
  channelName: string;
  onUploadSuccess?: () => void;
}

const VideoUploader = ({ channelId, channelName, onUploadSuccess }: VideoUploaderProps) => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoTitle, setVideoTitle] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Select video
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setErrorMessage("");
    setSuccessMessage("");

    // Backend currently accepts MP4 only
    if (file.type !== "video/mp4") {
      setErrorMessage("Please select an MP4 video file.");
      e.target.value = "";
      return;
    }

    // Maximum file size: 100 MB
    if (file.size > 100 * 1024 * 1024) {
      setErrorMessage("Video size must be less than 100 MB.");
      e.target.value = "";
      return;
    }

    setVideoFile(file);
    setVideoTitle(file.name.replace(/\.[^/.]+$/, ""));
    setUploadComplete(false);
  };

  // Reset uploader
  const resetForm = () => {
    setVideoFile(null);
    setVideoTitle("");
    setUploadProgress(0);
    setUploadComplete(false);
    setErrorMessage("");
    setSuccessMessage("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Cancel upload or remove selected video
  const handleCancel = () => {
    if (isUploading) {
      abortControllerRef.current?.abort();
      return;
    }

    resetForm();
  };

  // Upload video to backend
  const handleUpload = async () => {
    if (!videoFile) {
      setErrorMessage("Please select a video first.");
      return;
    }

    if (!videoTitle.trim()) {
      setErrorMessage("Please enter a video title.");
      return;
    }

    if (!channelId || !channelName) {
      setErrorMessage("Channel information is missing. Please try again.");
      return;
    }

    const formData = new FormData();

    formData.append("file", videoFile);
    formData.append("videotitle", videoTitle.trim());
    formData.append("videochanel", channelName);
    formData.append("uploader", channelId);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setIsUploading(true);
      setUploadProgress(0);
      setErrorMessage("");
      setSuccessMessage("");

      const response = await axiosInstance.post("/api/video/upload", formData, {
        signal: controller.signal,

        // Browser will automatically set multipart boundary.
        onUploadProgress: (event) => {
          if (event.total) {
            const progress = Math.round((event.loaded * 100) / event.total);

            setUploadProgress(progress);
          }
        },
      });

      setUploadProgress(100);
      setUploadComplete(true);
      setSuccessMessage(
        response.data?.message || "Video uploaded successfully!",
      );

      // Call the success callback if provided
      if (onUploadSuccess) {
        onUploadSuccess();
      }
    } catch (error: any) {
      if (error.code === "ERR_CANCELED" || error.name === "CanceledError") {
        setErrorMessage("Video upload was cancelled.");
      } else {
        console.error("Video upload error:", error);

        setErrorMessage(
          error.response?.data?.message ||
            "Video upload failed. Please check your backend.",
        );
      }
    } finally {
      setIsUploading(false);
      abortControllerRef.current = null;
    }
  };

  return (
    <div className="rounded-xl border bg-gray-50 p-6">
      <h2 className="mb-2 text-xl font-semibold text-gray-900">
        Upload a video
      </h2>

      <p className="mb-5 text-sm text-gray-500">
        Upload a video to {channelName}.
      </p>

      {!videoFile ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="cursor-pointer rounded-xl border-2 border-dashed border-gray-300 bg-white p-8 text-center transition hover:border-red-400 hover:bg-red-50"
        >
          <Upload className="mx-auto mb-3 h-12 w-12 text-gray-400" />

          <p className="text-lg font-medium text-gray-800">
            Drag and drop your video here
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Or click to select a video
          </p>

          <p className="mt-4 text-xs text-gray-400">
            MP4 format only · Maximum size 100 MB
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,.mp4"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center gap-3 rounded-lg border bg-white p-4">
            <div className="rounded-lg bg-blue-100 p-3">
              <FileVideo className="h-7 w-7 text-blue-600" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-gray-800">
                {videoFile.name}
              </p>

              <p className="text-sm text-gray-500">
                {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            {!isUploading && !uploadComplete && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={handleCancel}
              >
                <X className="h-5 w-5" />
              </Button>
            )}

            {uploadComplete && (
              <div className="rounded-full bg-green-100 p-2">
                <Check className="h-5 w-5 text-green-600" />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="videoTitle">Video Title</Label>

            <Input
              id="videoTitle"
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              placeholder="Enter your video title"
              maxLength={100}
              disabled={isUploading || uploadComplete}
            />
          </div>

          {isUploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Uploading video...</span>
                <span className="font-medium">{uploadProgress}%</span>
              </div>

              <Progress value={uploadProgress} className="h-2" />
            </div>
          )}

          {errorMessage && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
              {successMessage}
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3">
            {!uploadComplete ? (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  disabled={false}
                >
                  {isUploading ? "Cancel Upload" : "Remove Video"}
                </Button>

                <Button
                  type="button"
                  onClick={handleUpload}
                  disabled={isUploading || !videoTitle.trim()}
                  className="bg-red-600 text-white hover:bg-red-700"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Video
                    </>
                  )}
                </Button>
              </>
            ) : (
              <Button
                type="button"
                onClick={resetForm}
                className="bg-red-600 text-white hover:bg-red-700"
              >
                Upload Another Video
              </Button>
            )}
          </div>
        </div>
      )}

      {errorMessage && !videoFile && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default VideoUploader;
