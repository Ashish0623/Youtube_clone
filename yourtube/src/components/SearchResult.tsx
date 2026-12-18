"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Search, PlayCircle } from "lucide-react";
import { videos } from "@/lib/video";

interface SearchResultProps {
  query: string;
}

export default function SearchResult({ query }: SearchResultProps) {
  const searchQuery = query.trim().toLowerCase();

  if (!searchQuery) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Search className="w-14 h-14 text-gray-400 mb-4" />
        <h2 className="text-xl font-semibold text-gray-800">
          Search for videos
        </h2>
        <p className="text-gray-500 mt-2">
          Enter a search term to find videos and channels.
        </p>
      </div>
    );
  }

  const filteredVideos = videos.filter((video) => {
    return (
      video.videotitle.toLowerCase().includes(searchQuery) ||
      video.videochanel.toLowerCase().includes(searchQuery) ||
      video.description.toLowerCase().includes(searchQuery)
    );
  });

  if (filteredVideos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Search className="w-14 h-14 text-gray-400 mb-4" />
        <h2 className="text-xl font-semibold text-gray-800">
          No results found
        </h2>
        <p className="text-gray-500 mt-2">No videos found for "{query}".</p>
        <p className="text-sm text-gray-400 mt-1">Try different keywords.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-500">
        Showing {filteredVideos.length} results for{" "}
        <span className="font-semibold text-gray-800">"{query}"</span>
      </p>

      <div className="space-y-6">
        {filteredVideos.map((video) => (
          <div
            key={video._id}
            className="flex flex-col sm:flex-row gap-4 group"
          >
            <Link
              href={`/watch/${video._id}`}
              className="relative w-full sm:w-[360px] flex-shrink-0 aspect-video overflow-hidden rounded-xl bg-gray-100"
            >
              <img
                src={video.thumbnail}
                alt={video.videotitle}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                {video.duration}
              </span>

              <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition">
                <PlayCircle className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition" />
              </div>
            </Link>

            <div className="flex-1 min-w-0 py-1">
              <Link href={`/watch/${video._id}`}>
                <h3 className="font-semibold text-lg text-gray-900 line-clamp-2 group-hover:text-red-600 transition">
                  {video.videotitle}
                </h3>
              </Link>

              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mt-2">
                <span>{video.views.toLocaleString()} views</span>
                <span>•</span>
                <span>
                  {formatDistanceToNow(new Date(video.createdAt), {
                    addSuffix: true,
                  })}
                </span>
              </div>

              <Link
                href={`/channel/${encodeURIComponent(video.videochanel)}`}
                className="flex items-center gap-2 mt-4 w-fit hover:text-red-600 transition"
              >
                <img
                  src={video.avatar}
                  alt={video.videochanel}
                  className="w-7 h-7 rounded-full object-cover"
                />
                <span className="text-sm text-gray-600">
                  {video.videochanel}
                </span>
              </Link>

              <p className="text-sm text-gray-500 mt-3 line-clamp-2">
                {video.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
