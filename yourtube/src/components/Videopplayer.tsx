"use client";

import React, { useState } from "react";

interface VideoPlayerProps {
  video: {
    _id: string;
    videotitle: string;
    filepath: string;
    filetype?: string;
  };
}

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function VideoPlayer({ video }: VideoPlayerProps) {
  const [hasError, setHasError] = useState(false);

  const filepath = video.filepath.replace(/\\/g, "/");

  const videoUrl =
    filepath.startsWith("http://") || filepath.startsWith("https://")
      ? filepath
      : `${BACKEND_URL?.replace(/\/$/, "")}/${filepath.replace(/^\/+/, "")}`;

  return (
    <div className="w-full overflow-hidden rounded-xl bg-black">
      {hasError ? (
        <div className="flex aspect-video flex-col items-center justify-center gap-3 text-white">
          <p>Video play nahi ho pa rahi hai.</p>
          <p className="text-xs text-gray-400 break-all">{videoUrl}</p>
          <button
            onClick={() => setHasError(false)}
            className="rounded bg-red-600 px-4 py-2 hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      ) : (
        <video
          key={video._id}
          className="aspect-video h-full w-full object-contain"
          controls
          playsInline
          preload="metadata"
          onError={() => setHasError(true)}
        >
          <source src={videoUrl} type={video.filetype || "video/mp4"} />
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
}
