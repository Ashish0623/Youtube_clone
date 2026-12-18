"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MessageSquare,
  Bug,
  Lightbulb,
  Palette,
  Send,
  CheckCircle2,
} from "lucide-react";

const feedbackTypes = [
  { label: "Bug Report", value: "Bug Report", icon: Bug },
  { label: "Feature Request", value: "Feature Request", icon: Lightbulb },
  { label: "UI / Design", value: "UI / Design", icon: Palette },
  { label: "General Feedback", value: "General Feedback", icon: MessageSquare },
];

export default function FeedbackPage() {
  const [type, setType] = useState("General Feedback");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (message.trim().length < 10) {
      setError("Please enter at least 10 characters in your feedback.");
      return;
    }

    try {
      const existingFeedback = JSON.parse(
        localStorage.getItem("yourtube-feedback") || "[]",
      );

      const newFeedback = {
        id: `feedback-${Date.now()}`,
        type,
        message: message.trim(),
        email: email.trim(),
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "yourtube-feedback",
        JSON.stringify([newFeedback, ...existingFeedback]),
      );

      setSubmitted(true);
      setMessage("");
      setEmail("");
      setType("General Feedback");
    } catch {
      setError("Could not save your feedback. Please try again.");
    }
  }

  if (submitted) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-gray-50 px-4 py-10">
        <div className="w-full max-w-lg rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={36} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Thank you for your feedback!
          </h1>
          <p className="mt-3 text-sm leading-6 text-gray-500">
            Your feedback has been saved in this browser. It has not been sent
            to a server yet.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              onClick={() => setSubmitted(false)}
              className="rounded-full border border-gray-300 px-6 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Send Another
            </button>
            <Link
              href="/"
              className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-red-600"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-red-600 to-red-500 px-6 py-9 text-white sm:px-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <MessageSquare size={26} />
            </div>
            <h1 className="mt-5 text-3xl font-bold">Send Feedback</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-red-50">
              Your suggestions help us improve YourTube. Tell us about your
              experience or report a problem.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7 p-6 sm:p-9">
            <div>
              <label className="mb-3 block text-sm font-semibold text-gray-800">
                What is your feedback about?
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {feedbackTypes.map((item) => {
                  const Icon = item.icon;
                  const selected = type === item.value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setType(item.value)}
                      className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                        selected
                          ? "border-red-500 bg-red-50 text-red-700"
                          : "border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <Icon size={20} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="feedback-message"
                className="mb-2 block text-sm font-semibold text-gray-800"
              >
                Your message <span className="text-red-600">*</span>
              </label>
              <textarea
                id="feedback-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your issue or share your idea..."
                rows={6}
                maxLength={2000}
                required
                className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
              <p className="mt-1 text-right text-xs text-gray-400">
                {message.length}/2000
              </p>
            </div>

            <div>
              <label
                htmlFor="feedback-email"
                className="mb-2 block text-sm font-semibold text-gray-800"
              >
                Email address{" "}
                <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <input
                id="feedback-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <div className="border-t border-gray-100 pt-6">
              <p className="mb-4 text-xs leading-5 text-gray-400">
                Demo mode: feedback is saved only in this browser using
                localStorage. It is not emailed or sent to a server.
              </p>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 sm:w-auto"
              >
                <Send size={17} />
                Submit Feedback
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
