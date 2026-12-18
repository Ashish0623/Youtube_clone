"use client";

import { useEffect, useState } from "react";
import { Clock, Download, Share, ThumbsDown, ThumbsUp } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import type { Video } from "@/lib/video";
import axiosInstance from "@/lib/axiosinstance";
import { useUser } from "@/context/UserContext";

interface VideoInfoProps {
  video: Video;
}

const getRelativeTime = (date: string) => {
  const diff = Math.max(0, Date.now() - new Date(date).getTime());
  const days = Math.floor(diff / 86400000);

  if (days >= 365) return `${Math.floor(days / 365)} years ago`;
  if (days >= 30) return `${Math.floor(days / 30)} months ago`;
  if (days >= 1) return `${days} days ago`;

  const hours = Math.floor(diff / 3600000);
  if (hours >= 1) return `${hours} hours ago`;

  return "Recently uploaded";
};

export default function VideoInfo({ video }: VideoInfoProps) {
  const { user } = useUser();

  const [likes, setLikes] = useState(video.Like ?? 0);
  const [dislikes, setDislikes] = useState(video.Dislike ?? 0);

  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);

  const [isWatchLater, setIsWatchLater] = useState(false);
  const [watchLaterLoading, setWatchLaterLoading] = useState(false);

  const [showDescription, setShowDescription] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [reactionLoading, setReactionLoading] = useState(false);

  // FETCH LIKE / DISLIKE STATUS
  useEffect(() => {
    setLikes(video.Like ?? 0);
    setDislikes(video.Dislike ?? 0);
    setIsLiked(false);
    setIsDisliked(false);

    if (!user?._id || !video._id) return;

    let cancelled = false;

    const fetchReaction = async () => {
      try {
        const response = await axiosInstance.get(
          `/api/video/${video._id}/reaction/${user._id}`,
        );

        if (cancelled) return;

        const result = response.data.result;

        setLikes(result.Like ?? 0);
        setDislikes(result.Dislike ?? 0);
        setIsLiked(result.isLiked ?? false);
        setIsDisliked(result.isDisliked ?? false);
      } catch (error) {
        console.error("Fetch reaction error:", error);
      }
    };

    fetchReaction();

    return () => {
      cancelled = true;
    };
  }, [video._id, user?._id]);

  // FETCH WATCH LATER STATUS
  useEffect(() => {
    if (!user?._id || !video._id) {
      setIsWatchLater(false);
      return;
    }

    let cancelled = false;

    const fetchWatchLaterStatus = async () => {
      try {
        const response = await axiosInstance.get(`/api/watchlater/${user._id}`);

        if (cancelled) return;

        const savedVideos = response.data.result || [];

        const isSaved = savedVideos.some(
          (item: any) => item.videoid?._id === video._id,
        );

        setIsWatchLater(isSaved);
      } catch (error) {
        console.error("Watch Later status error:", error);
      }
    };

    fetchWatchLaterStatus();

    return () => {
      cancelled = true;
    };
  }, [video._id, user?._id]);

  // LIKE / UNLIKE
  const handleLike = async () => {
    if (!user?._id) {
      alert("Please login to like this video.");
      return;
    }

    if (reactionLoading) return;

    try {
      setReactionLoading(true);

      const response = await axiosInstance.post(
        `/api/video/${video._id}/like`,
        { userId: user._id },
      );

      const result = response.data.result;

      setLikes(result.Like);
      setDislikes(result.Dislike);
      setIsLiked(result.isLiked);
      setIsDisliked(result.isDisliked);
    } catch (error) {
      console.error("Like error:", error);
      alert("Unable to like video. Please try again.");
    } finally {
      setReactionLoading(false);
    }
  };

  // DISLIKE / REMOVE DISLIKE
  const handleDislike = async () => {
    if (!user?._id) {
      alert("Please login to dislike this video.");
      return;
    }

    if (reactionLoading) return;

    try {
      setReactionLoading(true);

      const response = await axiosInstance.post(
        `/api/video/${video._id}/dislike`,
        { userId: user._id },
      );

      const result = response.data.result;

      setLikes(result.Like);
      setDislikes(result.Dislike);
      setIsLiked(result.isLiked);
      setIsDisliked(result.isDisliked);
    } catch (error) {
      console.error("Dislike error:", error);
      alert("Unable to dislike video. Please try again.");
    } finally {
      setReactionLoading(false);
    }
  };

  // ADD / REMOVE WATCH LATER
  const handleWatchLater = async () => {
    if (!user?._id) {
      alert("Please login to use Watch Later.");
      return;
    }

    if (watchLaterLoading) return;

    try {
      setWatchLaterLoading(true);

      if (isWatchLater) {
        await axiosInstance.delete("/api/watchlater/remove", {
          data: {
            userId: user._id,
            videoId: video._id,
          },
        });

        setIsWatchLater(false);
      } else {
        await axiosInstance.post("/api/watchlater/add", {
          userId: user._id,
          videoId: video._id,
        });

        setIsWatchLater(true);
      }
    } catch (error) {
      console.error("Watch Later Error:", error);
      alert("Unable to update Watch Later. Please try again.");
    } finally {
      setWatchLaterLoading(false);
    }
  };

  // SHARE VIDEO
  const handleShare = async () => {
    const url = window.location.href;

    try {
      await navigator.clipboard.writeText(url);
      alert("Video link copied!");
    } catch {
      alert(url);
    }
  };

  // DOWNLOAD VIDEO
  const handleDownload = () => {
    const backendURL =
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

    const videoURL = video.filepath?.startsWith("http")
      ? video.filepath
      : `${backendURL.replace(/\/$/, "")}/${video.filepath?.replace(/^\//, "")}`;

    const link = document.createElement("a");
    link.href = videoURL;
    link.download = `${video._id}.mp4`;
    link.target = "_blank";
    link.click();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold sm:text-2xl">{video.videotitle}</h1>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-11 w-11">
            <AvatarImage src={video.avatar} />
            <AvatarFallback>{video.videochanel?.[0] || "Y"}</AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <h3 className="font-semibold">{video.videochanel}</h3>
            <p className="text-xs text-gray-500">Creator</p>
          </div>

          <Button
            className="rounded-full"
            onClick={() => setSubscribed(!subscribed)}
          >
            {subscribed ? "Subscribed" : "Subscribe"}
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-full bg-gray-100">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              disabled={reactionLoading}
            >
              <ThumbsUp
                className={`mr-1 h-4 w-4 ${
                  isLiked ? "fill-current text-blue-600" : ""
                }`}
              />
              {likes.toLocaleString()}
            </Button>

            <div className="h-5 w-px bg-gray-300" />

            <Button
              variant="ghost"
              size="sm"
              onClick={handleDislike}
              disabled={reactionLoading}
            >
              <ThumbsDown
                className={`mr-1 h-4 w-4 ${
                  isDisliked ? "fill-current text-blue-600" : ""
                }`}
              />
              {dislikes.toLocaleString()}
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="rounded-full bg-gray-100"
            onClick={handleWatchLater}
            disabled={watchLaterLoading}
          >
            <Clock className="mr-2 h-4 w-4" />
            {watchLaterLoading
              ? "Saving..."
              : isWatchLater
                ? "Saved"
                : "Watch Later"}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="rounded-full bg-gray-100"
            onClick={handleShare}
          >
            <Share className="mr-2 h-4 w-4" />
            Share
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="rounded-full bg-gray-100"
            onClick={handleDownload}
          >
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </div>

      <div className="rounded-xl bg-gray-100 p-4">
        <div className="mb-2 flex flex-wrap gap-3 text-sm font-semibold">
          <span>{(video.views ?? 0).toLocaleString()} views</span>
          <span>{getRelativeTime(video.createdAt)}</span>
        </div>

        <p
          className={`whitespace-pre-line text-sm ${
            showDescription ? "" : "line-clamp-3"
          }`}
        >
          {video.description}
        </p>

        <button
          onClick={() => setShowDescription(!showDescription)}
          className="mt-2 text-sm font-semibold"
        >
          {showDescription ? "Show less" : "Show more"}
        </button>
      </div>
    </div>
  );
}
