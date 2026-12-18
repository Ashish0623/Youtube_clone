"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  CircleHelp,
  UserRound,
  PlayCircle,
  Video,
  ShieldCheck,
  ChevronDown,
  ArrowLeft,
  MessageSquare,
} from "lucide-react";

const helpTopics = [
  {
    title: "Account & Sign In",
    icon: UserRound,
    questions: [
      {
        question: "How do I sign in to YourTube?",
        answer:
          "Open the Sign In page from the profile menu, enter your account details, and submit the form.",
      },
      {
        question: "How do I create my channel?",
        answer:
          "Open the Create channel option from the sidebar, enter your channel name and description, and save your details.",
      },
    ],
  },
  {
    title: "Watching Videos",
    icon: PlayCircle,
    questions: [
      {
        question: "How do I save a video for later?",
        answer:
          "Open a video and use the Watch Later option. You can find saved videos in the Watch Later section of the sidebar.",
      },
      {
        question: "Where can I find my liked videos?",
        answer:
          "Open Liked Videos from the sidebar to see the videos you have liked.",
      },
      {
        question: "Why is a video not playing?",
        answer:
          "Check your internet connection and refresh the page. If the problem continues, try opening another video.",
      },
    ],
  },
  {
    title: "Uploading Videos",
    icon: Video,
    questions: [
      {
        question: "How do I upload a video?",
        answer:
          "Open the Upload option, select your video, enter the required details, and submit it.",
      },
      {
        question: "Where can I find my uploaded videos?",
        answer:
          "Open Your Videos from the sidebar to view the videos uploaded from your account.",
      },
    ],
  },
  {
    title: "Privacy & Settings",
    icon: ShieldCheck,
    questions: [
      {
        question: "Where can I manage my settings?",
        answer:
          "Open Settings from the profile menu or sidebar to manage the available preferences.",
      },
      {
        question: "How do I clear my watch history?",
        answer:
          "Open the History section to view your watch history. Use the available clear option to remove saved history.",
      },
    ],
  },
];

export default function HelpPage() {
  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const filteredTopics = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return helpTopics;

    return helpTopics
      .map((topic) => ({
        ...topic,
        questions: topic.questions.filter(
          (item) =>
            item.question.toLowerCase().includes(query) ||
            item.answer.toLowerCase().includes(query) ||
            topic.title.toLowerCase().includes(query),
        ),
      }))
      .filter((topic) => topic.questions.length > 0);
  }, [search]);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-red-600"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="rounded-3xl bg-gradient-to-r from-red-600 to-red-500 px-6 py-10 text-center text-white shadow-sm sm:px-10">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <CircleHelp size={30} />
          </div>

          <h1 className="text-3xl font-bold sm:text-4xl">
            How can we help you?
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-red-50 sm:text-base">
            Find answers to common questions and learn how to use YourTube.
          </p>

          <div className="mx-auto mt-7 flex max-w-2xl items-center gap-3 rounded-xl bg-white px-4 py-3 text-gray-700 shadow-md">
            <Search size={21} className="shrink-0 text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for help..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        <div className="mt-9 space-y-7">
          {filteredTopics.length > 0 ? (
            filteredTopics.map((topic) => {
              const Icon = topic.icon;

              return (
                <section
                  key={topic.title}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                      <Icon size={21} />
                    </div>
                    <h2 className="text-lg font-bold text-gray-900">
                      {topic.title}
                    </h2>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {topic.questions.map((item) => {
                      const questionId = `${topic.title}-${item.question}`;
                      const isOpen = openQuestion === questionId;

                      return (
                        <div key={item.question} className="py-4">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenQuestion(isOpen ? null : questionId)
                            }
                            className="flex w-full items-center justify-between gap-4 text-left"
                          >
                            <span className="font-medium text-gray-800">
                              {item.question}
                            </span>
                            <ChevronDown
                              size={19}
                              className={`shrink-0 text-gray-500 transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {isOpen && (
                            <p className="mt-3 pr-6 text-sm leading-6 text-gray-500">
                              {item.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })
          ) : (
            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-12 text-center">
              <Search className="mx-auto text-gray-400" size={32} />
              <h3 className="mt-3 font-semibold text-gray-800">
                No results found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Try another search term.
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 text-center">
          <MessageSquare className="mx-auto text-red-600" size={28} />
          <h2 className="mt-3 text-lg font-bold text-gray-900">
            Still need help?
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Tell us what went wrong or share your suggestion.
          </p>
          <Link
            href="/feedback"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Send Feedback
          </Link>
        </div>
      </div>
    </div>
  );
}
