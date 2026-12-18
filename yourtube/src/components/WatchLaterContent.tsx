"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MoreVertical, X, Clock, Play, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import axiosInstance from "@/lib/axiosinstance";
import { useUser } from "@/context/UserContext";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Video {
  _id: string;
  videotitle: string;
  videochanel: string;
  views: number;
  thumbnail?: string;
  createdAt?: string;
}

interface WatchLaterItem {
  _id: string;
  videoid: Video;
  createdAt: string;
}

export default function WatchLaterContent() {
  const { user } = useUser();

  const [watchLater, setWatchLater] = useState<WatchLaterItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // FETCH WATCH LATER VIDEOS
  const fetchWatchLater = async () => {
    if (!user?._id) {
      setWatchLater([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const response = await axiosInstance.get(`/api/watchlater/${user._id}`);

      setWatchLater(response.data.result || []);
    } catch (error) {
      console.error("Watch Later Fetch Error:", error);
      setWatchLater([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchLater();
  }, [user?._id]);

  // REMOVE SINGLE VIDEO
  const removeVideo = async (videoId: string) => {
    if (!user?._id) return;

    try {
      setActionLoading(true);

      await axiosInstance.delete("/api/watchlater/remove", {
        data: {
          userId: user._id,
          videoId: videoId,
        },
      });

      setWatchLater((prev) =>
        prev.filter((item) => item.videoid?._id !== videoId),
      );
    } catch (error) {
      console.error("Remove Watch Later Error:", error);
      alert("Unable to remove video. Please try again.");
    } finally {
      setActionLoading(false);
    }
  };

  // CLEAR ALL VIDEOS
  const clearAll = async () => {
    if (!user?._id || watchLater.length === 0) return;

    const confirmClear = window.confirm(
      "Are you sure you want to clear all Watch Later videos?",
    );

    if (!confirmClear) return;

    try {
      setActionLoading(true);

      await Promise.all(
        watchLater.map((item) =>
          axiosInstance.delete("/api/watchlater/remove", {
            data: {
              userId: user._id,
              videoId: item.videoid._id,
            },
          }),
        ),
      );

      setWatchLater([]);
    } catch (error) {
      console.error("Clear Watch Later Error:", error);
      alert("Unable to clear all videos. Please try again.");
      fetchWatchLater();
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">
        Loading Watch Later...
      </div>
    );
  }

  if (!user?._id) {
    return (
      <div className="flex flex-col items-center text-center py-20">
        <Clock className="w-16 h-16 text-gray-400 mb-4" />

        <h2 className="text-xl font-semibold mb-2">Please login first</h2>

        <p className="text-gray-500 mb-5">Login to see your saved videos.</p>

        <Link
          href="/"
          className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800"
        >
          Explore videos
        </Link>
      </div>
    );
  }

  if (watchLater.length === 0) {
    return (
      <div className="flex flex-col items-center text-center py-20">
        <Clock className="w-16 h-16 text-gray-400 mb-4" />

        <h2 className="text-xl font-semibold mb-2">No videos saved</h2>

        <p className="text-gray-500 mb-5">
          Videos you save for later will appear here.
        </p>

        <Link
          href="/"
          className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800"
        >
          Explore videos
        </Link>
      </div>
    );
  }

  const firstVideoId = watchLater[0]?.videoid?._id;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="text-xl font-bold">Watch Later</h2>

          <p className="text-sm text-gray-500 mt-1">
            {watchLater.length} videos
          </p>
        </div>

        <div className="flex gap-3 items-center">
          {firstVideoId && (
            <Link
              href={`/watch/${firstVideoId}`}
              className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm"
            >
              <Play size={16} />
              Play all
            </Link>
          )}

          <button
            onClick={clearAll}
            disabled={actionLoading}
            className="flex items-center gap-2 text-red-600 text-sm disabled:opacity-50"
          >
            <Trash2 size={16} />
            Clear all
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {watchLater.map((item) => {
          const video = item.videoid;

          if (!video) return null;

          return (
            <div key={item._id} className="flex gap-4 group">
              <Link
                href={`/watch/${video._id}`}
                className="w-36 sm:w-52 shrink-0"
              >
                <div className="aspect-video bg-gray-200 rounded-xl overflow-hidden">
                  {video.thumbnail ? (
                    <img
                      src={video.thumbnail}
                      alt={video.videotitle}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Play className="text-gray-400" />
                    </div>
                  )}
                </div>
              </Link>

              <div className="flex-1 min-w-0">
                <Link href={`/watch/${video._id}`}>
                  <h3 className="font-semibold line-clamp-2 hover:text-blue-600">
                    {video.videotitle}
                  </h3>
                </Link>

                <p className="text-sm text-gray-500 mt-2">
                  {video.videochanel}
                </p>

                <p className="text-sm text-gray-500">
                  {(video.views || 0).toLocaleString()} views
                </p>

                <p className="text-xs text-gray-500 mt-2">
                  Added{" "}
                  {item.createdAt
                    ? formatDistanceToNow(new Date(item.createdAt), {
                        addSuffix: true,
                      })
                    : "recently"}
                </p>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger
                  disabled={actionLoading}
                  className="h-9 w-9 flex items-center justify-center rounded-full hover:bg-gray-100"
                >
                  <MoreVertical size={19} />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => removeVideo(video._id)}>
                    <X size={16} className="mr-2" />
                    Remove from Watch Later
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
