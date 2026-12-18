
export interface Video {
  _id: string;
  videotitle: string;
  videochanel: string;
  views: number;
  createdAt: string;
  thumbnail: string;
  avatar: string;
  duration: string;
  filepath: string;
  Like: number;
  Dislike: number;
  description: string;
}

export const videos: Video[] = [
  {
    _id: "video-1",
    videotitle: "Build a Full Stack Website Using Next.js",
    videochanel: "Code With Harry",
    views: 120000,
    createdAt: "2026-12-15T10:00:00.000Z",
    thumbnail: "https://i.ytimg.com/vi/Zq5fmkH0T78/hqdefault.jpg",
    avatar: "https://i.pravatar.cc/40?img=12",
    duration: "00:18",
    filepath: "/video/vdo.mp4",
    Like: 1200,
    Dislike: 90,
    description: "Learn how to build a full stack website using Next.js.",
  },
  {
    _id: "video-2",
    videotitle: "Java DSA Complete Roadmap for Beginners",
    videochanel: "Apna College",
    views: 850000,
    createdAt: "2026-12-10T10:00:00.000Z",
    thumbnail: "https://i.ytimg.com/vi/0bHoB32fuj0/hqdefault.jpg",
    avatar: "https://i.pravatar.cc/40?img=15",
    duration: "00:32",
    filepath: "/video/Sunset.mp4",
    Like: 8500,
    Dislike: 100,
    description: "A beginner-friendly roadmap to learn Java and DSA.",
  },
  {
    _id: "video-3",
    videotitle: "React JS Full Course in Hindi",
    videochanel: "Thapa Technical",
    views: 300000,
    createdAt: "2026-12-12T10:00:00.000Z",
    thumbnail: "https://i.ytimg.com/vi/4UZrsTqkcW4/hqdefault.jpg",
    avatar: "https://i.pravatar.cc/40?img=22",
    duration: "00:10",
    filepath: "/video/Gaming.mp4",
    Like: 3000,
    Dislike: 50,
    description: "Learn React JS from the basics with practical examples.",
  },
  {
    _id: "video-4",
    videotitle: "How to Get Your First Software Developer Job",
    videochanel: "CodeHelp",
    views: 95000,
    createdAt: "2026-12-14T10:00:00.000Z",
    thumbnail: "https://i.ytimg.com/vi/5t5sY4Q1p3M/hqdefault.jpg",
    avatar: "https://i.pravatar.cc/40?img=33",
    duration: "15:20",
    filepath: "/video/Job.mp4",
    Like: 950,
    Dislike: 20,
    description: "Practical tips to prepare for your first developer job.",
  },
  {
    _id: "video-5",
    videotitle: "Learn JavaScript in One Video",
    videochanel: "Chai aur Code",
    views: 1200000,
    createdAt: "2026-12-03T10:00:00.000Z",
    thumbnail: "https://i.ytimg.com/vi/sscX432bMZo/hqdefault.jpg",
    avatar: "https://i.pravatar.cc/40?img=8",
    duration: "45:12",
    filepath: "/video/Chai.mp4",
    Like: 12000,
    Dislike: 150,
    description: "A complete JavaScript tutorial for beginners.",
  },
  {
    _id: "video-6",
    videotitle: "Top 5 Projects Every Developer Should Build",
    videochanel: "JavaScript Mastery",
    views: 210000,
    createdAt: "2026-12-13T10:00:00.000Z",
    thumbnail: "https://i.ytimg.com/vi/nu_pCVPKzTk/hqdefault.jpg",
    avatar: "https://i.pravatar.cc/40?img=25",
    duration: "20:35",
    filepath: "/video/Gaming.mp4",
    Like: 2100,
    Dislike: 40,
    description: "Five useful projects to improve your development skills.",
  },

  {
  _id: "video-7",
  videotitle: "Coding Setup",
  videochanel: "Ashish Tech",
  views: 1500,
  createdAt: "2026-12-17T10:00:00.000Z",
  thumbnail: "/images/coding.jpg",
  avatar: "/images/avatar.png",
  duration: "00:15",
  filepath: "/video/Programming.mp4",
  Like: 100,
  Dislike: 5,
  description: "Coding and programming setup video."
},
{
  _id: "video-8",
  videotitle: "Beach Side",
  videochanel: "Ashish Video",
  views: 9500,
  createdAt: "2026-12-17T10:00:00.000Z",
  thumbnail: "/images/Beach.jpg",
  avatar: "/images/avatar.png",
  duration: "00:15",
  filepath: "/video/Beach.mp4",
  Like: 300,
  Dislike: 15,
  description: "Loving This Side Of beach."
}

];
