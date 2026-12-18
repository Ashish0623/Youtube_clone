"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ThumbsUp, Trash2, Play, Clock } from "lucide-react";

type VideoItem = {
  _id: string;
  videotitle?: string;
  videochanel?: string;
  views?: number;
  thumbnail?: string;
  filepath?: string;
  createdAt?: string;
  avatar?: string;
  duration?: string;
  description?: string;
};

type LikedItem = {
  _id: string;
  videoid?: VideoItem;
  createdAt?: string;
};

export default function LikedPage() {
  const [likedVideos, setLikedVideos] = useState<LikedItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadLikedVideos = () => {
    try {
      const saved = localStorage.getItem("yourtube-liked-videos");
      const parsed = saved ? JSON.parse(saved) : [];
      setLikedVideos(Array.isArray(parsed) ? parsed : []);
    } catch {
      setLikedVideos([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadLikedVideos();
  }, []);

  const removeLikedVideo = (id: string) => {
    const updated = likedVideos.filter(
      (item) => (item.videoid?._id || item._id) !== id,
    );

    setLikedVideos(updated);
    localStorage.setItem("yourtube-liked-videos", JSON.stringify(updated));
  };

  const clearLikedVideos = () => {
    if (!confirm("Remove all liked videos?")) return;

    localStorage.removeItem("yourtube-liked-videos");
    setLikedVideos([]);
  };

  const formatViews = (views?: number) => {
    if (!views) return "0 views";
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M views`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K views`;
    return `${views} views`;
  };

  if (loading) {
    return <div className="p-8 text-gray-500">Loading liked videos...</div>;
  }

  return (
    <div className="min-h-screen bg-white p-4 text-gray-900 sm:p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-red-50 p-3">
              <ThumbsUp className="h-6 w-6 text-red-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold">Liked Videos</h1>
              <p className="text-sm text-gray-500">
                Videos you liked on YourTube
              </p>
            </div>
          </div>

          {likedVideos.length > 0 && (
            <button
              onClick={clearLikedVideos}
              className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm text-red-600 transition hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
              Clear All
            </button>
          )}
        </div>

        {likedVideos.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 py-20 text-center">
            <ThumbsUp className="mb-4 h-14 w-14 text-gray-300" />
            <h2 className="text-xl font-semibold">No liked videos yet</h2>
            <p className="mt-2 max-w-md text-sm text-gray-500">
              Videos you like will appear here. Explore videos and tap the like
              button.
            </p>

            <Link
              href="/"
              className="mt-6 rounded-full bg-red-600 px-6 py-2.5 font-medium text-white transition hover:bg-red-700"
            >
              Explore Videos
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {likedVideos.map((item) => {
              const video = item.videoid || (item as unknown as VideoItem);
              const id = video._id || item._id;

              return (
                <div
                  key={id}
                  className="group flex flex-col gap-4 rounded-xl border border-gray-200 p-3 transition hover:border-gray-300 hover:shadow-sm sm:flex-row"
                >
                  <Link
                    href={`/watch/${id}`}
                    className="relative block aspect-video w-full overflow-hidden rounded-lg bg-gray-100 sm:w-64 sm:shrink-0"
                  >
                    <img
                      src={video.thumbnail || "/images/video-placeholder.jpg"}
                      alt={video.videotitle || "Video thumbnail"}
                      className="h-full w-full object-cover"
                    />

                    {video.duration && (
                      <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs text-white">
                        {video.duration}
                      </span>
                    )}

                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/20">
                      <Play className="h-10 w-10 fill-white text-white opacity-0 transition group-hover:opacity-100" />
                    </div>
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link
                      href={`/watch/${id}`}
                      className="line-clamp-2 text-lg font-semibold hover:text-red-600"
                    >
                      {video.videotitle || "Untitled Video"}
                    </Link>

                    <p className="mt-2 text-sm text-gray-500">
                      {video.videochanel || "YourTube Channel"}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {formatViews(video.views)}
                    </p>

                    <p className="mt-3 line-clamp-2 text-sm text-gray-600">
                      {video.description ||
                        "Liked video saved in your library."}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="h-3.5 w-3.5" />
                        Liked
                      </span>

                      <button
                        onClick={() => removeLikedVideo(id)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
