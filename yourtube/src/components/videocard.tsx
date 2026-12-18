"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Avatar, AvatarFallback } from "./ui/avatar";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, "");

export default function VideoCard({ video }: any) {
  const videoUrl = video.filepath?.startsWith("http")
    ? video.filepath
    : `${BACKEND_URL}${video.filepath?.startsWith("/") ? "" : "/"}${video.filepath || ""}`;

  const uploadedDate = video.createdAt
    ? formatDistanceToNow(new Date(video.createdAt), {
        addSuffix: true,
      })
    : "Recently uploaded";

  return (
    <Link href={`/watch/${video._id}`} className="group block">
      <div className="space-y-3">
        {/* Video Preview */}
        <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
          <video
            src={videoUrl}
            muted
            preload="metadata"
            playsInline
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />

          <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs text-white">
            MP4
          </div>
        </div>

        {/* Video Details */}
        <div className="flex gap-3">
          <Avatar className="h-9 w-9 shrink-0">
            <AvatarFallback>
              {(video.videochanel || "Y").charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 text-sm font-semibold text-gray-900 group-hover:text-blue-600">
              {video.videotitle || "Untitled Video"}
            </h3>

            <p className="mt-1 text-sm text-gray-600">
              {video.videochanel || "YourTube Channel"}
            </p>

            <p className="text-sm text-gray-500">
              {(video.views ?? 0).toLocaleString()} views • {uploadedDate}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
