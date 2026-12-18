"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import VideoCard from "@/components/videocard";
import VideoUploader from "@/components/VideoUploader";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

interface Video {
  _id: string;
  videotitle: string;
  filename: string;
  filetype: string;
  filepath: string;
  filesize: number;
  videochanel: string;
  uploader: string;
  Like: number;
  views: number;
  isShort?: boolean;
  createdAt: string;
}

const tabs = ["Home", "Videos", "Shorts", "Playlists", "Community", "About"];

export default function ChannelPage() {
  const params = useParams();
  const channelId = params?.id as string;

  const [videos, setVideos] = useState<Video[]>([]);
  const [activeTab, setActiveTab] = useState("Home");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [channelName, setChannelName] = useState("YourTube Channel");

  const fetchVideos = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      if (!BACKEND_URL) {
        throw new Error("Backend URL missing in .env.local");
      }

      const response = await fetch(
        `${BACKEND_URL.replace(/\/$/, "")}/api/video/channel/${encodeURIComponent(channelId)}`,
      );

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      const channelVideos = Array.isArray(data.result) ? data.result : [];

      setVideos(channelVideos);

      if (channelVideos.length > 0 && channelVideos[0].videochanel) {
        setChannelName(channelVideos[0].videochanel);
      }
    } catch (err) {
      console.error("Channel videos error:", err);
      setError("Channel videos load nahi ho paayi. Backend check karo.");
    } finally {
      setLoading(false);
    }
  }, [channelId]);

  useEffect(() => {
    if (channelId) {
      fetchVideos();
    }
  }, [channelId, fetchVideos]);

  const channelVideos = videos.filter((video) => !video.isShort);
  const shorts = videos.filter((video) => video.isShort === true);

  const renderVideoGrid = (videoList: Video[]) => {
    if (loading) {
      return (
        <p className="py-12 text-center text-gray-500">Loading videos...</p>
      );
    }

    if (error) {
      return (
        <div className="py-12 text-center">
          <p className="text-red-500">{error}</p>
          <button
            onClick={fetchVideos}
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white"
          >
            Retry
          </button>
        </div>
      );
    }

    if (videoList.length === 0) {
      return (
        <p className="py-12 text-center text-gray-500">
          No videos available in this section yet.
        </p>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {videoList.map((video) => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Channel Header */}
      <div className="border-b bg-white px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-red-600 text-4xl font-bold text-white">
              {channelName.charAt(0).toUpperCase()}
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {channelName}
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                @{channelName.replace(/\s+/g, "").toLowerCase()}
              </p>

              <p className="mt-2 text-sm text-gray-600">
                {videos.length} videos on YourTube
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Channel Tabs */}
      <div className="sticky top-0 z-10 overflow-x-auto border-b bg-white">
        <div className="mx-auto flex max-w-6xl gap-6 px-4 sm:px-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap border-b-2 px-2 py-4 text-sm font-medium ${
                activeTab === tab
                  ? "border-black text-black"
                  : "border-transparent text-gray-500 hover:text-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        {activeTab === "Home" && (
          <div className="space-y-8">
            <section>
              <h2 className="mb-5 text-xl font-semibold">Latest Videos</h2>
              {renderVideoGrid(videos.slice(0, 6))}
            </section>

            {shorts.length > 0 && (
              <section>
                <h2 className="mb-5 text-xl font-semibold">Shorts</h2>
                {renderVideoGrid(shorts.slice(0, 6))}
              </section>
            )}
          </div>
        )}

        {activeTab === "Videos" && (
          <section>
            <h2 className="mb-5 text-xl font-semibold">All Videos</h2>
            {renderVideoGrid(channelVideos)}
          </section>
        )}

        {activeTab === "Shorts" && (
          <section>
            <h2 className="mb-5 text-xl font-semibold">Channel Shorts</h2>
            {renderVideoGrid(shorts)}
          </section>
        )}

        {activeTab === "Playlists" && (
          <div className="rounded-xl border bg-white p-10 text-center">
            <h2 className="text-xl font-semibold">Playlists</h2>
            <p className="mt-3 text-gray-500">
              This channel has no playlists available yet.
            </p>
          </div>
        )}

        {activeTab === "Community" && (
          <div className="rounded-xl border bg-white p-10 text-center">
            <h2 className="text-xl font-semibold">Community</h2>
            <p className="mt-3 text-gray-500">
              Community posts will appear here.
            </p>
          </div>
        )}

        {activeTab === "About" && (
          <div className="rounded-xl border bg-white p-6">
            <h2 className="text-xl font-semibold">About this channel</h2>
            <p className="mt-4 text-gray-600">
              Welcome to {channelName} on YourTube.
            </p>
            <p className="mt-3 text-sm text-gray-500">
              Channel ID: {channelId}
            </p>
          </div>
        )}

        {/* Upload Video */}
        <section className="mt-10">
          <VideoUploader
            channelId={channelId}
            channelName={channelName}
            onUploadSuccess={fetchVideos}
          />
        </section>
      </div>
    </div>
  );
}
