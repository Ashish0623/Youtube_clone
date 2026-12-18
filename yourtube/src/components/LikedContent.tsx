"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MoreVertical, X, ThumbsUp, Play, Trash2 } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Video {
  _id: string;
  videotitle?: string;
  videochanel?: string;
  views?: number;
  thumbnail?: string;
  filepath?: string;
  createdAt?: string;
}

interface LikedVideo {
  _id: string;
  videoid: Video;
  createdAt: string;
}

const STORAGE_KEY = "yourtube-liked-videos";

const formatDistanceToNow = (dateString?: string) => {
  if (!dateString) return "recently";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "recently";

  const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));

  const units = [
    { name: "year", seconds: 31536000 },
    { name: "month", seconds: 2592000 },
    { name: "day", seconds: 86400 },
    { name: "hour", seconds: 3600 },
    { name: "minute", seconds: 60 },
  ];

  const unit = units.find((item) => seconds >= item.seconds);

  if (!unit) return "less than a minute";

  const count = Math.floor(seconds / unit.seconds);

  return `${count} ${unit.name}${count === 1 ? "" : "s"}`;
};

export default function LikedVideosContent() {
  const [likedVideos, setLikedVideos] = useState<LikedVideo[]>([]);
  const [loading, setLoading] = useState(true);

  // Load liked videos from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setLikedVideos(parsed);
        }
      }
    } catch (error) {
      console.error("Error loading liked videos:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Remove one video from liked videos
  const handleUnlikeVideo = (likedVideoId: string) => {
    const updatedVideos = likedVideos.filter(
      (item) => item._id !== likedVideoId,
    );

    setLikedVideos(updatedVideos);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedVideos));
  };

  // Clear all liked videos
  const handleClearAll = () => {
    setLikedVideos([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">
        Loading liked videos...
      </div>
    );
  }

  if (likedVideos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <ThumbsUp className="mb-4 h-16 w-16 text-gray-400" />

        <h2 className="mb-2 text-xl font-semibold">No liked videos yet</h2>

        <p className="mb-5 text-sm text-gray-500">
          Videos you like will appear here.
        </p>

        <Link
          href="/"
          className="rounded-full bg-black px-5 py-2 text-sm text-white hover:bg-gray-800"
        >
          Explore videos
        </Link>
      </div>
    );
  }

  const firstVideoId = likedVideos[0]?.videoid?._id;

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Liked Videos</h2>

          <p className="mt-1 text-sm text-gray-500">
            {likedVideos.length} videos
          </p>
        </div>

        <div className="flex items-center gap-2">
          {firstVideoId && (
            <Link
              href={`/watch/${firstVideoId}`}
              className="flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm text-white hover:bg-gray-800"
            >
              <Play className="h-4 w-4" />
              Play all
            </Link>
          )}

          <button
            onClick={handleClearAll}
            className="flex items-center gap-2 rounded-full px-3 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
            <span className="hidden sm:inline">Clear all</span>
          </button>
        </div>
      </div>

      {/* LIKED VIDEO LIST */}
      <div className="space-y-5">
        {likedVideos.map((item) => {
          const video = item.videoid;

          if (!video?._id) return null;

          return (
            <div key={item._id} className="group flex min-w-0 gap-3 sm:gap-4">
              {/* THUMBNAIL */}
              <Link
                href={`/watch/${video._id}`}
                className="w-36 shrink-0 sm:w-52 md:w-60"
              >
                <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-200">
                  {video.thumbnail ? (
                    <img
                      src={video.thumbnail}
                      alt={video.videotitle || "Video thumbnail"}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <Play className="h-8 w-8 text-gray-400" />
                    </div>
                  )}
                </div>
              </Link>

              {/* VIDEO DETAILS */}
              <div className="min-w-0 flex-1">
                <Link href={`/watch/${video._id}`}>
                  <h3 className="mb-1 line-clamp-2 text-sm font-semibold hover:text-blue-600 sm:text-base">
                    {video.videotitle || "Untitled video"}
                  </h3>
                </Link>

                <p className="mt-1 truncate text-xs text-gray-500 sm:text-sm">
                  {video.videochanel || "Unknown channel"}
                </p>

                <p className="text-xs text-gray-500 sm:text-sm">
                  {(video.views ?? 0).toLocaleString()} views
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  Liked {formatDistanceToNow(item.createdAt)} ago
                </p>
              </div>

              {/* OPTIONS */}
              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label="Video options"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-gray-100"
                >
                  <MoreVertical className="h-5 w-5" />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onSelect={() => handleUnlikeVideo(item._id)}
                    className="cursor-pointer"
                  >
                    <X className="mr-2 h-4 w-4" />
                    Remove from liked videos
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        })}
      </div>
    </div>
  );
}
