"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { MoreVertical, X, Clock, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import axiosInstance from "@/lib/axiosinstance";
import { useUser } from "@/context/UserContext";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, "");

export default function HistoryContent() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [clearing, setClearing] = useState(false);

  const { user } = useUser();

  // LOAD WATCH HISTORY
  const loadHistory = async () => {
    if (!user?._id) return;

    try {
      setLoading(true);

      const response = await axiosInstance.get(`/api/history/${user._id}`);

      setHistory(response.data.result || []);
    } catch (error) {
      console.error("Error loading history:", error);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id) {
      loadHistory();
    } else {
      setHistory([]);
      setLoading(false);
    }
  }, [user?._id]);

  // REMOVE ONE VIDEO FROM HISTORY
  const handleRemoveFromHistory = async (historyId: string) => {
    if (!user?._id) return;

    try {
      await axiosInstance.delete(`/api/history/remove/${historyId}`, {
        data: {
          userId: user._id,
        },
      });

      setHistory((previous) =>
        previous.filter((item) => item._id !== historyId),
      );
    } catch (error) {
      console.error("Error removing history:", error);
    }
  };

  // CLEAR COMPLETE HISTORY
  const handleClearHistory = async () => {
    if (!user?._id || history.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to clear your complete watch history?",
    );

    if (!confirmed) return;

    try {
      setClearing(true);

      await axiosInstance.delete(`/api/history/clear/${user._id}`);

      setHistory([]);
    } catch (error) {
      console.error("Error clearing history:", error);
    } finally {
      setClearing(false);
    }
  };

  if (loading) {
    return (
      <div className="py-12 text-center text-gray-500">Loading history...</div>
    );
  }

  if (!user) {
    return (
      <div className="py-12 text-center">
        <Clock className="mx-auto mb-4 h-16 w-16 text-gray-400" />

        <h2 className="mb-2 text-xl font-semibold">
          Keep track of what you watch
        </h2>

        <p className="text-gray-600">
          Watch history isn't viewable when signed out.
        </p>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="py-12 text-center">
        <Clock className="mx-auto mb-4 h-16 w-16 text-gray-400" />

        <h2 className="mb-2 text-xl font-semibold">No watch history yet</h2>

        <p className="text-gray-600">Videos you watch will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {history.length} videos
        </p>

        <Button
          variant="outline"
          size="sm"
          onClick={handleClearHistory}
          disabled={clearing}
          className="gap-2"
        >
          <Trash2 className="h-4 w-4" />
          {clearing ? "Clearing..." : "Clear all history"}
        </Button>
      </div>

      <div className="space-y-4">
        {history.map((item) => {
          const video = item.videoid;

          // Video may have been deleted separately.
          if (!video) return null;

          const videoPath = video.filepath || "";

          const videoUrl = videoPath.startsWith("http")
            ? videoPath
            : `${BACKEND_URL}/${videoPath.replace(/^\/+/, "")}`;

          return (
            <div key={item._id} className="group flex gap-4">
              <Link href={`/watch/${video._id}`} className="w-40 flex-shrink-0">
                <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
                  <video
                    src={videoUrl}
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
              </Link>

              <div className="min-w-0 flex-1">
                <Link href={`/watch/${video._id}`}>
                  <h3 className="mb-1 line-clamp-2 text-sm font-semibold text-gray-900 hover:text-blue-600 dark:text-white">
                    {video.videotitle || "Untitled video"}
                  </h3>
                </Link>

                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {video.videochanel || "Unknown channel"}
                </p>

                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {(video.views || 0).toLocaleString()} views
                  {video.createdAt && (
                    <> • {formatDistanceToNow(new Date(video.createdAt))} ago</>
                  )}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Watched{" "}
                  {formatDistanceToNow(
                    new Date(item.watchedAt || item.createdAt),
                  )}{" "}
                  ago
                </p>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={() => handleRemoveFromHistory(item._id)}
                  >
                    <X className="mr-2 h-4 w-4" />
                    Remove from watch history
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
