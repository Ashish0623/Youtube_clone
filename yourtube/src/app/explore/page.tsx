import {
  Flame,
  Music2,
  Gamepad2,
  Trophy,
  Newspaper,
  Podcast,
  Film,
  GraduationCap,
} from "lucide-react";

const categories = [
  { name: "Trending", icon: Flame },
  { name: "Music", icon: Music2 },
  { name: "Gaming", icon: Gamepad2 },
  { name: "Sports", icon: Trophy },
  { name: "News", icon: Newspaper },
  { name: "Podcasts", icon: Podcast },
  { name: "Movies", icon: Film },
  { name: "Learning", icon: GraduationCap },
];

const videos = [
  {
    id: "video1",
    title: "Learn React JS from Scratch - Complete Beginner Course",
    channel: "Code Academy",
    views: "120K views",
    time: "2 days ago",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
  },
  {
    id: "video2",
    title: "Top 10 Amazing Places You Must Visit",
    channel: "Travel World",
    views: "85K views",
    time: "1 day ago",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
  },
  {
    id: "video3",
    title: "How to Build Your First Website",
    channel: "Web Dev Pro",
    views: "250K views",
    time: "5 days ago",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
  },
  {
    id: "video4",
    title: "Best Gaming Moments of the Year",
    channel: "Game Zone",
    views: "95K views",
    time: "3 days ago",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600",
  },
  {
    id: "video5",
    title: "Relaxing Music for Study and Focus",
    channel: "Music Studio",
    views: "1.2M views",
    time: "1 week ago",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600",
  },
  {
    id: "video6",
    title: "Java Programming Full Course",
    channel: "Programming Hub",
    views: "340K views",
    time: "4 days ago",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600",
  },
];

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-gray-50 p-5 md:p-7">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Explore</h1>

      <p className="text-gray-500 mb-7">
        Discover trending videos, music, gaming and more.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-9">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <button
              key={category.name}
              className="flex flex-col items-center justify-center gap-3 bg-white hover:bg-gray-100 border rounded-xl p-4 transition"
            >
              <Icon size={27} className="text-red-600" />
              <span className="text-sm font-medium text-gray-700">
                {category.name}
              </span>
            </button>
          );
        })}
      </div>

      <h2 className="text-xl font-bold mb-5">Popular on YourTube</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {videos.map((video) => (
          <article key={video.id} className="min-w-0">
            <div className="aspect-video overflow-hidden rounded-xl bg-gray-200">
              <img
                src={video.image}
                alt={video.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </div>

            <div className="mt-3">
              <h3 className="font-semibold text-gray-900 line-clamp-2">
                {video.title}
              </h3>

              <p className="text-sm text-gray-500 mt-2">{video.channel}</p>

              <p className="text-sm text-gray-500">
                {video.views} · {video.time}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
