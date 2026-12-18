"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, BellOff, PlayCircle } from "lucide-react";

const STORAGE_KEY = "yourtube-subscriptions";

const latestVideos = [
  {
    id: "video-1",
    title: "Complete JavaScript Tutorial for Beginners",
    channel: "Code With Harry",
    views: "90K views",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600",
  },
  {
    id: "video-2",
    title: "DSA Placement Preparation Roadmap",
    channel: "Apna College",
    views: "150K views",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
  },
  {
    id: "video-3",
    title: "Latest Technology Explained",
    channel: "Technical Guruji",
    views: "200K views",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600",
  },
  {
    id: "video-6",
    title: "Build Projects with React",
    channel: "FreeCodeCamp",
    views: "75K views",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
  },
];

export default function SubscriptionsPage() {
  const [subscribed, setSubscribed] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

      setSubscribed(saved);
    } catch (error) {
      console.error("Failed to load subscriptions:", error);
      setSubscribed([]);
    } finally {
      setLoaded(true);
    }
  }, []);

  const unsubscribe = (channelName: string) => {
    const updated = subscribed.filter((name) => name !== channelName);

    setSubscribed(updated);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const filteredVideos = latestVideos.filter((video) =>
    subscribed.includes(video.channel),
  );

  if (!loaded) {
    return <div className="p-6">Loading subscriptions...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f0f0f] p-5 md:p-7">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        Subscriptions
      </h1>

      <p className="text-gray-500 mt-2 mb-7">
        Latest videos from channels you follow.
      </p>

      <section className="mb-10">
        <h2 className="text-lg font-bold mb-5 text-gray-900 dark:text-white">
          Your channels ({subscribed.length})
        </h2>

        {subscribed.length === 0 ? (
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-8 text-center">
            <BellOff className="w-12 h-12 mx-auto text-gray-400 mb-4" />

            <h3 className="font-semibold text-gray-900 dark:text-white">
              You haven't subscribed to any channels yet
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              Open a video and click Subscribe to follow its channel.
            </p>
          </div>
        ) : (
          <div className="flex gap-6 overflow-x-auto pb-4">
            {subscribed.map((channelName) => (
              <div
                key={channelName}
                className="flex flex-col items-center min-w-28"
              >
                <Link href={`/channel/${encodeURIComponent(channelName)}`}>
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                      channelName,
                    )}&background=dc2626&color=fff`}
                    alt={channelName}
                    className="w-20 h-20 rounded-full object-cover hover:scale-105 transition"
                  />
                </Link>

                <h3 className="font-medium text-sm mt-3 text-center text-gray-900 dark:text-white">
                  {channelName}
                </h3>

                <button
                  onClick={() => unsubscribe(channelName)}
                  className="mt-3 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white"
                >
                  <BellOff size={14} />
                  Unsubscribe
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="border-t border-gray-200 dark:border-gray-700 mb-7" />

      <h2 className="text-xl font-bold mb-5 text-gray-900 dark:text-white">
        Latest videos
      </h2>

      {filteredVideos.length === 0 ? (
        <div className="text-center py-16">
          <BellOff className="w-12 h-12 mx-auto text-gray-400 mb-4" />

          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            No videos in your subscriptions
          </h3>

          <p className="text-gray-500 mt-2">
            Your subscribed channels don't have demo videos here yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <Link href={`/watch/${video.id}`} key={video.id} className="group">
              <div className="aspect-video overflow-hidden rounded-xl bg-gray-200 relative">
                <img
                  src={video.image}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                <PlayCircle
                  size={42}
                  className="absolute bottom-3 right-3 text-white opacity-0 group-hover:opacity-100 transition"
                />
              </div>

              <h3 className="font-semibold mt-3 line-clamp-2 text-gray-900 dark:text-white group-hover:text-red-600">
                {video.title}
              </h3>

              <p className="text-sm text-gray-500 mt-2">{video.channel}</p>

              <p className="text-sm text-gray-500">{video.views}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
