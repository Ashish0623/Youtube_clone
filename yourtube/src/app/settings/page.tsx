"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";

import {
  Settings,
  Bell,
  Play,
  Shield,
  Trash2,
  History,
  Check,
  MonitorPlay,
  ShieldCheck,
  BellRing,
  Sparkles,
  ChevronRight,
  User,
  Palette,
  Database,
  Clock,
  ThumbsUp,
  LogOut,
  Sun,
  Moon,
  CircleHelp,
} from "lucide-react";

type ToggleProps = {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
};

function SettingToggle({ title, description, checked, onChange }: ToggleProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-5 last:border-0">
      <div className="min-w-0">
        <p className="font-medium text-gray-900">{title}</p>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-all ${
          checked ? "bg-red-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const { user, setUser } = useUser();
  const router = useRouter();

  const [autoplay, setAutoplay] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [privateMode, setPrivateMode] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setAutoplay(localStorage.getItem("yourtube-autoplay") === "true");
    setNotifications(
      localStorage.getItem("yourtube-notifications") !== "false",
    );
    setPrivateMode(localStorage.getItem("yourtube-private-mode") === "true");
    setDarkMode(localStorage.getItem("yourtube-dark-mode") === "true");

    setLoaded(true);
  }, []);

  const saveSetting = (key: string, value: boolean) => {
    localStorage.setItem(key, String(value));
    setSaved(true);
  };

  const handleAutoplay = (value: boolean) => {
    setAutoplay(value);
    saveSetting("yourtube-autoplay", value);
  };

  const handleNotifications = (value: boolean) => {
    setNotifications(value);
    saveSetting("yourtube-notifications", value);
  };

  const handlePrivateMode = (value: boolean) => {
    setPrivateMode(value);
    saveSetting("yourtube-private-mode", value);
  };

  const handleDarkMode = (value: boolean) => {
    setDarkMode(value);
    saveSetting("yourtube-dark-mode", value);
    document.documentElement.classList.toggle("dark", value);
  };

  const clearData = (key: string, title: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to clear ${title}? This action cannot be undone.`,
    );

    if (!confirmed) return;

    localStorage.removeItem(key);
    alert(`${title} cleared successfully!`);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("yourtube-user");
    router.push("/");
  };

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-red-600 border-t-transparent" />
      </div>
    );
  }

  const sections = [
    { id: "account", label: "Account", icon: User },
    { id: "playback", label: "Playback", icon: MonitorPlay },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Privacy", icon: ShieldCheck },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "data", label: "Data & History", icon: Database },
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* HEADER */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-600">
                <Settings className="h-6 w-6" />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  Settings
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Customize your YourTube experience
                </p>
              </div>
            </div>
          </div>

          {saved && (
            <div className="flex items-center gap-2 rounded-full bg-green-100 px-3 py-2 text-sm font-medium text-green-700">
              <Check className="h-4 w-4" />
              Saved
            </div>
          )}
        </div>

        {/* HERO */}
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-red-600 via-rose-500 to-orange-500 p-6 text-white shadow-lg sm:p-8">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-white/10" />

          <div className="relative flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
              <Sparkles className="h-7 w-7" />
            </div>

            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                Make YourTube yours
              </h2>
              <p className="mt-1 text-sm text-white/80">
                Manage your account, playback and privacy preferences.
              </p>
            </div>
          </div>
        </div>

        {/* MAIN LAYOUT */}
        <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
          {/* SIDEBAR */}
          <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
            <p className="px-3 py-3 text-xs font-bold uppercase tracking-wider text-gray-400">
              Preferences
            </p>

            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600"
                >
                  <Icon className="h-5 w-5" />
                  {section.label}
                  <ChevronRight className="ml-auto h-4 w-4 opacity-50" />
                </a>
              );
            })}

            <div className="my-3 border-t border-gray-100" />

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </aside>

          {/* SETTINGS CONTENT */}
          <div className="space-y-6">
            {/* ACCOUNT */}
            <section
              id="account"
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:p-6">
                <User className="h-5 w-5 text-red-600" />
                <div>
                  <h2 className="font-bold text-gray-900">Account</h2>
                  <p className="text-sm text-gray-500">
                    Your profile information
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 p-5 sm:p-6">
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-red-100 text-2xl font-bold text-red-600">
                  {user?.image ? (
                    <img
                      src={user.image}
                      alt={user.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    user?.name?.[0]?.toUpperCase() || "U"
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-gray-900">
                    {user?.name || "Guest User"}
                  </h3>
                  <p className="truncate text-sm text-gray-500">
                    {user?.email || "Not signed in"}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {user?.channelname || "No channel created"}
                  </p>
                </div>

                <button
                  onClick={() => router.push("/")}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Home
                </button>
              </div>
            </section>

            {/* PLAYBACK */}
            <section
              id="playback"
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <MonitorPlay className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">Playback</h2>
                  <p className="text-sm text-gray-500">
                    Control your video experience
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6">
                <SettingToggle
                  title="Autoplay"
                  description="Automatically play the next video"
                  checked={autoplay}
                  onChange={handleAutoplay}
                />
              </div>
            </section>

            {/* NOTIFICATIONS */}
            <section
              id="notifications"
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <BellRing className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">Notifications</h2>
                  <p className="text-sm text-gray-500">
                    Manage your notification preferences
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6">
                <SettingToggle
                  title="Enable Notifications"
                  description="Allow notifications from YourTube"
                  checked={notifications}
                  onChange={handleNotifications}
                />
              </div>
            </section>

            {/* PRIVACY */}
            <section
              id="privacy"
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">Privacy</h2>
                  <p className="text-sm text-gray-500">Control your activity</p>
                </div>
              </div>

              <div className="px-5 sm:px-6">
                <SettingToggle
                  title="Private Mode"
                  description="Don't save new videos to watch history"
                  checked={privateMode}
                  onChange={handlePrivateMode}
                />
              </div>
            </section>

            {/* APPEARANCE */}
            <section
              id="appearance"
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Palette className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">Appearance</h2>
                  <p className="text-sm text-gray-500">
                    Customize your preferred appearance
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6">
                <SettingToggle
                  title="Dark Mode"
                  description="Enable dark theme preference"
                  checked={darkMode}
                  onChange={handleDarkMode}
                />
              </div>
            </section>

            {/* DATA MANAGEMENT */}
            <section
              id="data"
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Database className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">Data & History</h2>
                  <p className="text-sm text-gray-500">
                    Manage locally saved activity
                  </p>
                </div>
              </div>

              <div className="divide-y divide-gray-100 px-5 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                  <div className="flex items-center gap-3">
                    <History className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="font-medium text-gray-900">Watch History</p>
                      <p className="text-sm text-gray-500">
                        Remove all watched videos
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      clearData("yourtube-history", "watch history")
                    }
                    className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="mr-2 inline h-4 w-4" />
                    Clear
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="font-medium text-gray-900">Watch Later</p>
                      <p className="text-sm text-gray-500">
                        Remove saved videos
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      clearData("yourtube-watch-later", "Watch Later")
                    }
                    className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="mr-2 inline h-4 w-4" />
                    Clear
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                  <div className="flex items-center gap-3">
                    <ThumbsUp className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="font-medium text-gray-900">Liked Videos</p>
                      <p className="text-sm text-gray-500">
                        Remove your liked videos
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      clearData("yourtube-liked-videos", "Liked Videos")
                    }
                    className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="mr-2 inline h-4 w-4" />
                    Clear
                  </button>
                </div>
              </div>
            </section>

            {/* HELP */}
            <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-5">
              <CircleHelp className="h-5 w-5 text-gray-400" />
              <p className="text-sm text-gray-500">
                Your preferences are saved locally in this browser.
              </p>
            </div>
          </div>
        </div>

        <footer className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-400">
          <Shield className="h-4 w-4" />
          YourTube Settings
        </footer>
      </div>
    </div>
  );
}
