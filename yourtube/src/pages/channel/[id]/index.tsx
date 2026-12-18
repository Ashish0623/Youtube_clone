"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import ChannelHeader from "@/components/ChannelHeader";
import Channeltabs from "@/components/Channeltabs";
import ChannelVideos from "@/components/ChannelVideos";
import VideoUploader from "@/components/VideoUploader";

import { useUser } from "@/context/UserContext";

const ChannelPage = () => {
  const params = useParams();
  const id = (Array.isArray(params?.id) ? params.id[0] : params?.id) ?? "";

  const { user } = useUser();

  const [activeTab, setActiveTab] = useState("home");

  // Abhi backend se videos connect nahi hue hain.
  // Backend integration ke baad yahan MongoDB videos aayenge.
  const [videos] = useState<any[]>([]);

  // User ka MongoDB ID aur Firebase UID dono support karenge.
  const isOwner =
    !!user && (user._id === id || user.id === id || user.uid === id);

  // Channel loading
  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <p className="text-gray-500">Loading channel...</p>
      </div>
    );
  }

  // Abhi current user ka channel display ho raha hai.
  // Public channel fetching backend integration ke waqt add karenge.
  const channel = user;

  return (
    <div className="min-h-screen flex-1 bg-white">
      <div className="mx-auto max-w-full">
        <ChannelHeader channel={channel} user={user} />

        <Channeltabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Upload option only for channel owner */}
        {isOwner && ["home", "videos", "shorts"].includes(activeTab) && (
          <div className="px-4 pb-8 pt-4">
            <VideoUploader
              channelId={id}
              channelName={channel.channelname || channel.name}
            />
          </div>
        )}

        <div className="px-4 pb-8">
          {["home", "videos", "shorts"].includes(activeTab) && (
            <ChannelVideos videos={videos} activeTab={activeTab} />
          )}

          {activeTab === "playlists" && (
            <div className="py-12 text-center text-gray-600">
              No playlists available yet.
            </div>
          )}

          {activeTab === "community" && (
            <div className="py-12 text-center text-gray-600">
              No community posts available yet.
            </div>
          )}

          {activeTab === "about" && (
            <div className="max-w-2xl py-8">
              <h2 className="mb-4 text-xl font-semibold">About this channel</h2>

              <p className="text-gray-600">
                {channel.description || "No channel description available."}
              </p>

              <p className="mt-3 text-sm text-gray-500">
                Channel: {channel.channelname || channel.name}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChannelPage;
