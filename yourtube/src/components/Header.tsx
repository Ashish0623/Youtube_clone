"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  Bell,
  Menu,
  Mic,
  Search,
  User,
  VideoIcon,
  Settings,
  LogOut,
  History,
  ThumbsUp,
  Clock,
  Tv,
  Users,
  Video,
  ChevronRight,
  Play,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import Channeldialogue from "@/components/channeldialgue";
import { useUser } from "@/context/UserContext";

const Header = () => {
  const { user, logout, handlegooglesignin } = useUser();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [isdialogeopen, setisdialogeopen] = useState(false);

  // Search
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await logout();
      router.replace("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Mobile Sidebar
  const openMobileSidebar = () => {
    window.dispatchEvent(new Event("yourtube:open-sidebar"));
  };

  // Navigation
  const navigateTo = (path: string) => {
    router.push(path);
  };

  const menuItemClass =
    "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-gray-700 outline-none transition-all duration-200 hover:bg-gray-100 focus:bg-gray-100 focus:text-gray-900 data-[highlighted]:bg-gray-100";

  // User Profile
  const userName = user?.name || user?.displayName || "User";
  const userImage = user?.image || user?.photoURL || "";
  const userEmail = user?.email || "";
  const userId = user?.id || user?.uid || user?._id;

  return (
    <>
      <header className="sticky top-0 z-50 flex min-h-16 flex-wrap items-center justify-between gap-x-2 gap-y-2 border-b border-gray-200 bg-white px-3 py-2 shadow-sm sm:px-4 md:h-16 md:flex-nowrap md:gap-4 md:py-0">
        {/* LEFT SECTION */}
        <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={openMobileSidebar}
            className="h-9 w-9 shrink-0 rounded-full hover:bg-gray-100"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6 text-gray-700" />
          </Button>

          <Link href="/" className="flex items-center gap-1.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-red-600">
              <Play className="h-5 w-5 fill-white text-white" />
            </div>

            <span className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl">
              YourTube
            </span>

            <span className="ml-0.5 hidden text-xs text-gray-400 sm:inline">
              IN
            </span>
          </Link>
        </div>

        {/* SEARCH */}
        <form
          onSubmit={handleSearch}
          className="order-3 flex w-full items-center gap-2 md:order-none md:mx-4 md:max-w-2xl md:flex-1 md:gap-3"
        >
          <div className="flex min-w-0 flex-1 overflow-hidden rounded-full border border-gray-300 transition focus-within:border-blue-500 focus-within:shadow-sm">
            <Input
              type="search"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 min-w-0 rounded-none border-0 bg-white px-4 text-gray-900 focus-visible:ring-0 sm:px-5"
            />

            <Button
              type="submit"
              variant="ghost"
              className="h-10 shrink-0 rounded-none border-l border-gray-200 bg-gray-50 px-4 hover:bg-gray-100 sm:px-6"
              aria-label="Search"
            >
              <Search className="h-5 w-5 text-gray-600" />
            </Button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="hidden h-10 w-10 shrink-0 rounded-full bg-gray-100 hover:bg-gray-200 sm:flex"
            aria-label="Voice Search"
          >
            <Mic className="h-5 w-5 text-gray-700" />
          </Button>
        </form>

        {/* RIGHT SECTION */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {user ? (
            <>
              {/* UPLOAD */}
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-full hover:bg-gray-100 sm:h-10 sm:w-10"
                aria-label="Create video"
                onClick={() => navigateTo("/upload")}
              >
                <VideoIcon className="h-5 w-5 text-gray-700 sm:h-6 sm:w-6" />
              </Button>

              {/* NOTIFICATIONS */}
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-full hover:bg-gray-100 sm:h-10 sm:w-10"
                aria-label="Notifications"
                onClick={() => navigateTo("/notifications")}
              >
                <Bell className="h-5 w-5 text-gray-700 sm:h-6 sm:w-6" />
              </Button>

              {/* PROFILE DROPDOWN */}
              <DropdownMenu>
                <DropdownMenuTrigger
                  className="flex h-9 w-9 items-center justify-center rounded-full outline-none ring-offset-2 transition hover:ring-2 hover:ring-gray-200 focus-visible:ring-2 focus-visible:ring-red-500 sm:h-10 sm:w-10"
                  aria-label="Open profile menu"
                >
                  <Avatar className="h-8 w-8 sm:h-9 sm:w-9">
                    <AvatarImage src={userImage} alt={userName} />
                    <AvatarFallback className="bg-gray-200 text-gray-800">
                      {userName[0]?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="z-[100] w-64 border border-gray-200 bg-white p-2 text-gray-900 shadow-xl"
                >
                  {/* PROFILE INFO */}
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="px-3 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={userImage} alt={userName} />
                          <AvatarFallback className="bg-red-100 text-red-600">
                            {userName[0]?.toUpperCase() || "U"}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex min-w-0 flex-col gap-1">
                          <span className="truncate font-semibold text-gray-900">
                            {userName}
                          </span>
                          <span className="truncate text-xs font-normal text-gray-500">
                            {userEmail}
                          </span>
                        </div>
                      </div>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator className="my-2 bg-gray-100" />

                  {/* CHANNEL */}
                  {user?.channelname ? (
                    <DropdownMenuItem
                      onClick={() => navigateTo(`/channel/${userId}`)}
                      className={menuItemClass}
                    >
                      <Tv className="h-4 w-4 text-gray-500" />
                      Your Channel
                      <ChevronRight className="ml-auto h-4 w-4 text-gray-400" />
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem
                      onClick={() => setisdialogeopen(true)}
                      className={menuItemClass}
                    >
                      <User className="h-4 w-4 text-gray-500" />
                      Create Channel
                      <ChevronRight className="ml-auto h-4 w-4 text-gray-400" />
                    </DropdownMenuItem>
                  )}

                  {/* YOUR VIDEOS */}
                  <DropdownMenuItem
                    onClick={() => navigateTo("/your-videos")}
                    className={menuItemClass}
                  >
                    <Video className="h-4 w-4 text-gray-500" />
                    Your Videos
                  </DropdownMenuItem>

                  {/* SUBSCRIPTIONS */}
                  <DropdownMenuItem
                    onClick={() => navigateTo("/subscriptions")}
                    className={menuItemClass}
                  >
                    <Users className="h-4 w-4 text-gray-500" />
                    Subscriptions
                  </DropdownMenuItem>

                  <DropdownMenuSeparator className="my-2 bg-gray-100" />

                  {/* HISTORY */}
                  <DropdownMenuItem
                    onClick={() => navigateTo("/history")}
                    className={menuItemClass}
                  >
                    <History className="h-4 w-4 text-gray-500" />
                    History
                  </DropdownMenuItem>

                  {/* LIKED VIDEOS */}
                  <DropdownMenuItem
                    onClick={() => navigateTo("/liked")}
                    className={menuItemClass}
                  >
                    <ThumbsUp className="h-4 w-4 text-gray-500" />
                    Liked Videos
                  </DropdownMenuItem>

                  {/* WATCH LATER */}
                  <DropdownMenuItem
                    onClick={() => navigateTo("/watch-later")}
                    className={menuItemClass}
                  >
                    <Clock className="h-4 w-4 text-gray-500" />
                    Watch Later
                  </DropdownMenuItem>

                  {/* SETTINGS */}
                  <DropdownMenuItem
                    onClick={() => navigateTo("/settings")}
                    className={`${menuItemClass} mt-1 border border-transparent hover:border-gray-200`}
                  >
                    <Settings className="h-4 w-4 text-gray-500" />
                    Settings
                    <ChevronRight className="ml-auto h-4 w-4 text-gray-400" />
                  </DropdownMenuItem>

                  <DropdownMenuSeparator className="my-2 bg-gray-100" />

                  {/* LOGOUT */}
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-red-600 outline-none transition hover:bg-red-50 focus:bg-red-50 focus:text-red-600 data-[highlighted]:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-blue-600 px-3 text-blue-600 hover:bg-blue-50 sm:px-4"
              onClick={handlegooglesignin}
            >
              <User className="mr-1 h-4 w-4 sm:mr-2" />
              Sign In
            </Button>
          )}
        </div>
      </header>

      {/* CREATE CHANNEL DIALOG */}
      <Channeldialogue
        isopen={isdialogeopen}
        onclose={() => setisdialogeopen(false)}
        mode="create"
      />
    </>
  );
};

export default Header;
