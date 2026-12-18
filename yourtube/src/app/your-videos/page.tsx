"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Video, Upload, Play, Trash2, Eye } from "lucide-react";

type UploadedVideo = {
  _id: string;
  videotitle?: string;
  videochanel?: string;
  views?: number;
  thumbnail?: string;
  filepath?: string;
  createdAt?: string;
  duration?: string;
  description?: string;
};

export default function YourVideosPage() {
  const [videos, setVideos] = useState<UploadedVideo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("yourtube-uploaded-videos");
      const parsed = saved ? JSON.parse(saved) : [];
      setVideos(Array.isArray(parsed) ? parsed : []);
    } catch {
      setVideos([]);
    }

    setLoading(false);
  }, []);

  const deleteVideo = (id: string) => {
    if (!confirm("Are you sure you want to remove this video?")) return;

    const updated = videos.filter((video) => video._id !== id);

    setVideos(updated);
    localStorage.setItem("yourtube-uploaded-videos", JSON.stringify(updated));
  };

  const formatViews = (views?: number) => {
    if (!views) return "0 views";
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M views`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K views`;
    return `${views} views`;
  };

  if (loading) {
    return <div className="p-8 text-gray-500">Loading your videos...</div>;
  }

  return (
    <div className="min-h-screen bg-white p-4 text-gray-900 sm:p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-red-50 p-3">
              <Video className="h-6 w-6 text-red-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold">Your Videos</h1>
              <p className="text-sm text-gray-500">
                Manage your uploaded videos
              </p>
            </div>
          </div>

          <Link
            href="/upload"
            className="flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 font-medium text-white transition hover:bg-red-700"
          >
            <Upload className="h-4 w-4" />
            Upload Video
          </Link>
        </div>

        {videos.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 py-20 text-center">
            <Video className="mb-4 h-14 w-14 text-gray-300" />

            <h2 className="text-xl font-semibold">No videos uploaded</h2>

            <p className="mt-2 max-w-md text-sm text-gray-500">
              Videos you upload to YourTube will appear here. Start by uploading
              your first video.
            </p>

            <Link
              href="/upload"
              className="mt-6 flex items-center gap-2 rounded-full bg-red-600 px-6 py-2.5 font-medium text-white transition hover:bg-red-700"
            >
              <Upload className="h-4 w-4" />
              Upload Your First Video
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <div
                key={video._id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
              >
                <Link
                  href={`/watch/${video._id}`}
                  className="group relative block aspect-video overflow-hidden bg-gray-100"
                >
                  <img
                    src={video.thumbnail || "/images/video-placeholder.jpg"}
                    alt={video.videotitle || "Video thumbnail"}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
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

                <div className="p-4">
                  <Link
                    href={`/watch/${video._id}`}
                    className="line-clamp-2 font-semibold hover:text-red-600"
                  >
                    {video.videotitle || "Untitled Video"}
                  </Link>

                  <p className="mt-2 text-sm text-gray-500">
                    {video.videochanel || "Your Channel"}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Eye className="h-3.5 w-3.5" />
                      {formatViews(video.views)}
                    </span>

                    <span>
                      {video.createdAt
                        ? new Date(video.createdAt).toLocaleDateString()
                        : "Recently uploaded"}
                    </span>
                  </div>

                  <button
                    onClick={() => deleteVideo(video._id)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 py-2 text-sm text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove Video
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
