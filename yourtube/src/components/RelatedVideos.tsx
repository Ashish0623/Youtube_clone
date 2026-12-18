import Link from "next/link";
import type { Video } from "@/lib/video";

interface RelatedVideosProps {
  videos: Video[];
}

export default function RelatedVideos({ videos }: RelatedVideosProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold">Related Videos</h2>

      {videos.map((video) => (
        <Link
          key={video._id}
          href={`/watch/${video._id}`}
          className="group flex gap-3"
        >
          <div className="relative w-40 shrink-0 overflow-hidden rounded-lg">
            <img
              src={video.thumbnail}
              alt={video.videotitle}
              className="aspect-video h-full w-full object-cover transition group-hover:scale-105"
            />

            <span className="absolute bottom-1 right-1 rounded bg-black px-1.5 py-0.5 text-xs text-white">
              {video.duration}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 text-sm font-semibold group-hover:text-blue-600">
              {video.videotitle}
            </h3>

            <p className="mt-1 text-xs text-gray-500">{video.videochanel}</p>

            <p className="mt-1 text-xs text-gray-500">
              {video.views.toLocaleString()} views
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
