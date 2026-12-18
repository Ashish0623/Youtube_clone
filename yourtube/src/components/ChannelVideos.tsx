import React from "react";
import VideoCard from "./videocard";

interface ChannelVideosProps {
  videos: any[];
  activeTab?: string;
}

export default function ChannelVideos({
  videos,
  activeTab = "videos",
}: ChannelVideosProps) {
  const filteredVideos =
    activeTab === "shorts"
      ? videos.filter((video) => video.isShort === true)
      : activeTab === "videos"
        ? videos.filter((video) => video.isShort !== true)
        : videos;

  if (filteredVideos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">
          {activeTab === "shorts"
            ? "No Shorts uploaded yet."
            : "No videos uploaded yet."}
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">
        {activeTab === "shorts"
          ? "Shorts"
          : activeTab === "home"
            ? "Latest uploads"
            : "Videos"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredVideos.map((video: any) => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    </div>
  );
}
