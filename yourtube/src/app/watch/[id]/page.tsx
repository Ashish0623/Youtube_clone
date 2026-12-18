"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Bell, BellOff } from "lucide-react";

import Comments from "@/components/Comments";
import RelatedVideos from "@/components/RelatedVideos";
import VideoInfo from "@/components/VideoInfo";
import Videopplayer from "@/components/Videopplayer";

import axiosInstance from "@/lib/axiosinstance";
import { useUser } from "@/context/UserContext";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, "");

export default function WatchPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const { user } = useUser();

  const [video, setVideo] = useState<any>(null);
  const [relatedVideos, setRelatedVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [subscriptionLoading, setSubscriptionLoading] = useState(false);
  const [error, setError] = useState("");

  const channelUid = video?.uploader;

  // FETCH VIDEO
  useEffect(() => {
    if (!id || !BACKEND_URL) return;

    const fetchVideo = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${BACKEND_URL}/api/video/getall`);

        if (!response.ok) {
          throw new Error("Videos fetch nahi ho paayi.");
        }

        const result = await response.json();
        const allVideos = Array.isArray(result) ? result : result.result || [];

        const selectedVideo = allVideos.find((item: any) => item._id === id);

        if (!selectedVideo) {
          setVideo(null);
          setError("Video database mein nahi mili.");
          return;
        }

        setVideo(selectedVideo);
        setRelatedVideos(allVideos.filter((item: any) => item._id !== id));
      } catch (err) {
        console.error("Watch page error:", err);
        setError("Video load nahi ho paayi. Backend check karo.");
      } finally {
        setLoading(false);
      }
    };

    fetchVideo();
  }, [id]);

  const channelName = video?.videochanel || "YourTube Channel";

  // SAVE WATCH HISTORY
  useEffect(() => {
    if (!video?._id || !user?._id) return;

    const saveHistory = async () => {
      try {
        await axiosInstance.post("/api/history/add", {
          userId: user._id,
          videoId: video._id,
        });
      } catch (error) {
        console.error("History save error:", error);
      }
    };

    saveHistory();
  }, [video?._id, user?._id]);

  // LOAD SUBSCRIPTION
  useEffect(() => {
    if (!channelUid) return;

    let cancelled = false;

    const loadSubscription = async () => {
      try {
        const countResponse = await axiosInstance.get(
          `/api/subscription/count/${channelUid}`,
        );

        if (!cancelled) {
          setSubscriberCount(countResponse.data.subscriberCount || 0);
        }

        if (!user?._id) {
          if (!cancelled) setSubscribed(false);
          return;
        }

        const statusResponse = await axiosInstance.get(
          `/api/subscription/status/${user._id}/${channelUid}`,
        );

        if (!cancelled) {
          setSubscribed(statusResponse.data.subscribed);
          setSubscriberCount(statusResponse.data.subscriberCount || 0);
        }
      } catch (error) {
        console.error("Subscription load error:", error);
      }
    };

    loadSubscription();

    return () => {
      cancelled = true;
    };
  }, [channelUid, user?._id]);

  // SUBSCRIBE / UNSUBSCRIBE
  const toggleSubscription = async () => {
    if (!user?._id) {
      alert("Please login first to subscribe.");
      return;
    }

    if (!channelUid || subscriptionLoading) return;

    try {
      setSubscriptionLoading(true);

      const response = await axiosInstance.post("/api/subscription/toggle", {
        subscriberId: user._id,
        channelUid,
      });

      setSubscribed(response.data.subscribed);

      setSubscriberCount((previous) =>
        response.data.subscribed ? previous + 1 : Math.max(0, previous - 1),
      );
    } catch (error: any) {
      console.error("Subscription update error:", error);

      alert(
        error.response?.data?.message || "Subscription update nahi ho paaya.",
      );
    } finally {
      setSubscriptionLoading(false);
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <p className="text-sm font-medium text-gray-500">Loading video...</p>
      </div>
    );
  }

  // VIDEO NOT FOUND
  if (!video) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-white px-4 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Video not found</h1>

        <p className="text-gray-500">
          {error || "This video may have been removed or does not exist."}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#0f0f0f]">
      <div className="mx-auto max-w-[1600px] px-3 py-4 sm:px-5 lg:px-7 lg:py-6">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* MAIN VIDEO SECTION */}
          <main className="min-w-0 space-y-4 xl:col-span-2">
            {/* VIDEO PLAYER */}
            <div className="overflow-hidden rounded-xl bg-black">
              <Videopplayer video={video} />
            </div>

            {/* CHANNEL AND SUBSCRIBE */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-600 text-lg font-bold text-white">
                  {channelName.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold text-gray-900">
                    {channelName}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {subscriberCount} subscribers
                  </p>
                </div>
              </div>

              <button
                onClick={toggleSubscription}
                disabled={
                  !channelUid ||
                  subscriptionLoading ||
                  (!!user?._id && user.uid === channelUid)
                }
                className={`flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                  subscribed
                    ? "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    : "bg-[#0f0f0f] text-white hover:bg-gray-700"
                }`}
              >
                {subscribed ? (
                  <BellOff className="h-4 w-4" />
                ) : (
                  <Bell className="h-4 w-4" />
                )}

                {subscriptionLoading
                  ? "Please wait..."
                  : subscribed
                    ? "Subscribed"
                    : "Subscribe"}
              </button>
            </div>

            {/* VIDEO INFORMATION */}
            <div className="rounded-xl bg-gray-100 p-3 sm:p-4">
              <VideoInfo video={video} />
            </div>

            {/* COMMENTS */}
            <div className="border-t border-gray-200 pt-5">
              <Comments videoId={video._id} />
            </div>
          </main>

          {/* RELATED VIDEOS */}
          <aside className="min-w-0 xl:col-span-1">
            <RelatedVideos videos={relatedVideos} />
          </aside>
        </div>
      </div>
    </div>
  );
}
