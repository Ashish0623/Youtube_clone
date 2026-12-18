"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Play, MoreVertical, RefreshCw } from "lucide-react";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, "");

interface Video {
  _id: string;
  videotitle: string;
  filename: string;
  filepath: string;
  filetype?: string;
  filesize?: number;
  videochanel: string;
  uploader: string;
  Like?: number;
  Dislike?: number;
  views?: number;
  isShort?: boolean;
  createdAt?: string;
}

interface VideoApiResponse {
  message?: string;
  result?: Video[];
}

function formatViews(views: number = 0) {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M views`;
  }

  if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K views`;
  }

  return `${views} views`;
}

function formatDate(date?: string) {
  if (!date) return "Recently uploaded";

  const time = new Date(date).getTime();

  if (Number.isNaN(time)) return "Recently uploaded";

  const days = Math.floor((Date.now() - time) / (1000 * 60 * 60 * 24));

  if (days <= 0) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 30) return `${days} days ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;

  return `${Math.floor(days / 365)} years ago`;
}

export default function Home() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const fetchVideos = useCallback(async () => {
    if (!BACKEND_URL) {
      setError("Backend URL missing hai. .env.local check karo.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${BACKEND_URL}/api/video/getall`, {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data: VideoApiResponse = await response.json();

      if (!Array.isArray(data.result)) {
        throw new Error("API response mein videos ka result nahi mila.");
      }

      setVideos(data.result);
    } catch (err) {
      console.error("Home Page Videos Error:", err);

      setError(
        err instanceof Error ? err.message : "Videos load nahi ho paayi.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos, reloadKey]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-5 dark:bg-[#0f0f0f] sm:px-6">
      {/* Page Heading */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Explore Videos
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Discover videos uploaded on YourTube
          </p>
        </div>

        <button
          onClick={() => setReloadKey((prev) => prev + 1)}
          disabled={loading}
          className="flex items-center gap-2 rounded-full bg-gray-200 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-300 disabled:opacity-50 dark:bg-gray-800 dark:text-white"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="animate-pulse">
              <div className="aspect-video rounded-xl bg-gray-200 dark:bg-gray-800" />

              <div className="mt-3 h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />

              <div className="mt-2 h-3 w-1/2 rounded bg-gray-200 dark:bg-gray-800" />
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 text-center">
          <p className="text-lg font-semibold text-red-500">{error}</p>

          <button
            onClick={() => setReloadKey((prev) => prev + 1)}
            className="rounded-full bg-red-600 px-5 py-2 text-white hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && videos.length === 0 && (
        <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
          <Play className="mb-4 h-12 w-12 text-gray-400" />

          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
            No videos available
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Upload your first video to see it here.
          </p>
        </div>
      )}

      {/* Video Grid */}
      {!loading && !error && videos.length > 0 && (
        <>
          <p className="mb-5 text-sm text-gray-500">
            {videos.length} videos available
          </p>

          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {videos.map((video) => (
              <div key={video._id} className="group min-w-0">
                {/* Video Thumbnail Area */}
                <Link href={`/watch/${video._id}`} className="block">
                  <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-gray-800 to-gray-950">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-red-600">
                      <Play className="ml-1 h-8 w-8 fill-current" />
                    </div>

                    <span className="absolute bottom-3 right-3 rounded bg-black/80 px-2 py-1 text-xs text-white">
                      {video.isShort ? "Short" : "Video"}
                    </span>
                  </div>
                </Link>

                {/* Video Details */}
                <div className="mt-3 flex items-start gap-3">
                  {/* Channel Avatar */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-600 font-bold text-white">
                    {video.videochanel?.charAt(0)?.toUpperCase() || "Y"}
                  </div>

                  {/* Title and Channel */}
                  <div className="min-w-0 flex-1">
                    <Link href={`/watch/${video._id}`}>
                      <h2 className="line-clamp-2 font-semibold text-gray-900 group-hover:text-red-600 dark:text-white">
                        {video.videotitle}
                      </h2>
                    </Link>

                    <p className="mt-1 truncate text-sm text-gray-500">
                      {video.videochanel || "YourTube Channel"}
                    </p>

                    <p className="text-sm text-gray-500">
                      {formatViews(video.views ?? 0)}
                      {" · "}
                      {formatDate(video.createdAt)}
                    </p>
                  </div>

                  {/* More Options */}
                  <button
                    type="button"
                    aria-label="More options"
                    className="rounded-full p-2 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800"
                  >
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
