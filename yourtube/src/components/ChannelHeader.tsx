"use client";

import React, { useState } from "react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";

interface Channel {
  _id?: string;
  id?: string;
  channelname?: string;
  name?: string;
  handle?: string;
  description?: string;
  channelimage?: string;
  image?: string;
}

interface ChannelHeaderProps {
  channel: Channel | null;
  user: Channel | null;
}

const ChannelHeader = ({ channel, user }: ChannelHeaderProps) => {
  const [isSubscribed, setIsSubscribed] = useState(false);

  if (!channel) {
    return (
      <div className="w-full p-8 text-center">
        <p className="text-gray-500">Channel information not available.</p>
      </div>
    );
  }

  const channelName = channel.channelname || channel.name || "My Channel";
  const channelHandle =
    channel.handle || channelName.toLowerCase().replace(/\s+/g, "");
  const channelImage = channel.channelimage || channel.image || "";
  const firstLetter = channelName.charAt(0).toUpperCase();

  const isOwnChannel =
    user?._id === channel._id ||
    user?.id === channel.id ||
    user?.id === channel._id;

  return (
    <div className="w-full">
      {/* Channel Banner */}
      <div className="relative h-32 md:h-48 lg:h-64 bg-gradient-to-r from-blue-400 to-purple-500 overflow-hidden"></div>

      {/* Channel Information */}
      <div className="px-4 py-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Channel Avatar */}
          <Avatar className="w-20 h-20 md:w-32 md:h-32">
            <AvatarFallback className="text-2xl font-bold bg-gray-200">
              {firstLetter}
            </AvatarFallback>
          </Avatar>

          {/* Channel Details */}
          <div className="flex-1 space-y-2">
            <h1 className="text-2xl md:text-4xl font-bold">{channelName}</h1>

            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <span>@{channelHandle}</span>
            </div>

            {channel.description && (
              <p className="text-sm text-gray-700 max-w-2xl">
                {channel.description}
              </p>
            )}
          </div>

          {/* Subscribe Button */}
          {!isOwnChannel && user && (
            <div className="flex gap-2">
              <Button
                onClick={() => setIsSubscribed((previous) => !previous)}
                variant={isSubscribed ? "outline" : "default"}
                className={
                  isSubscribed
                    ? "bg-gray-100 text-black"
                    : "bg-red-600 hover:bg-red-700 text-white"
                }
              >
                {isSubscribed ? "Subscribed" : "Subscribe"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChannelHeader;
