"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Home,
  Compass,
  PlaySquare,
  Clock,
  ThumbsUp,
  History,
  User,
  Settings,
  HelpCircle,
  Flag,
  Menu,
  PlusCircle,
  X,
} from "lucide-react";

import { useUser } from "@/context/UserContext";
import Channeldialogue from "@/components/channeldialgue";

const mainLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Explore", href: "/explore", icon: Compass },
  { name: "Subscriptions", href: "/subscriptions", icon: PlaySquare },
];

const libraryLinks = [
  { name: "History", href: "/history", icon: History },
  { name: "Your videos", href: "/your-videos", icon: PlaySquare },
  { name: "Watch later", href: "/watch-later", icon: Clock },
  { name: "Liked videos", href: "/liked", icon: ThumbsUp },
];

const supportLinks = [
  { name: "Settings", href: "/setting", icon: Settings },
  { name: "Help", href: "/help", icon: HelpCircle },
  { name: "Send feedback", href: "/feedback", icon: Flag },
];

export default function Sidebar() {
  const { user } = useUser();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const openSidebar = () => setMobileOpen(true);

    window.addEventListener("yourtube:open-sidebar", openSidebar);

    return () => {
      window.removeEventListener("yourtube:open-sidebar", openSidebar);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobileSidebar = () => {
    setMobileOpen(false);
  };

  const getLinkClass = (isCollapsed: boolean) =>
    `flex w-full items-center rounded-xl py-3 text-gray-800 transition-colors hover:bg-gray-100 ${
      isCollapsed ? "justify-center px-2" : "gap-5 px-3"
    }`;

  const renderLinks = (links: typeof mainLinks, isCollapsed: boolean) => (
    <nav className="space-y-1">
      {links.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.name}
            href={item.href}
            onClick={closeMobileSidebar}
            title={isCollapsed ? item.name : ""}
            className={getLinkClass(isCollapsed)}
          >
            <Icon size={22} className="shrink-0" />

            {!isCollapsed && <span>{item.name}</span>}
          </Link>
        );
      })}
    </nav>
  );

  const renderSidebarContent = (isCollapsed: boolean) => (
    <>
      {/* MAIN NAVIGATION */}
      <div className="p-3">
        <div className="mb-3 flex items-center justify-between">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden rounded-full p-2 transition hover:bg-gray-100 md:block"
            aria-label="Toggle sidebar"
          >
            <Menu size={22} />
          </button>

          <button
            onClick={closeMobileSidebar}
            className="rounded-full p-2 transition hover:bg-gray-100 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {renderLinks(mainLinks, isCollapsed)}
      </div>

      <div className="mx-3 border-t border-gray-200" />

      {/* LIBRARY */}
      <div className="p-3">
        {!isCollapsed && (
          <h3 className="px-3 py-2 text-sm font-semibold text-gray-800">You</h3>
        )}

        <nav className="space-y-1">
          {libraryLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeMobileSidebar}
                title={isCollapsed ? item.name : ""}
                className={getLinkClass(isCollapsed)}
              >
                <Icon size={22} className="shrink-0" />

                {!isCollapsed && <span>{item.name}</span>}
              </Link>
            );
          })}

          {/* CREATE CHANNEL */}
          <button
            onClick={() => {
              closeMobileSidebar();
              setDialogOpen(true);
            }}
            title={isCollapsed ? "Create channel" : ""}
            className={getLinkClass(isCollapsed)}
          >
            <PlusCircle size={22} className="shrink-0" />

            {!isCollapsed && <span>Create channel</span>}
          </button>

          {/* YOUR CHANNEL */}
          {user?.channelname && (
            <Link
              href={`/channel/${user.id}`}
              onClick={closeMobileSidebar}
              title={isCollapsed ? "Your channel" : ""}
              className={getLinkClass(isCollapsed)}
            >
              <User size={22} className="shrink-0" />

              {!isCollapsed && <span>Your channel</span>}
            </Link>
          )}
        </nav>
      </div>

      <div className="mx-3 border-t border-gray-200" />

      {/* SETTINGS AND SUPPORT */}
      <div className="p-3">
        {!isCollapsed && (
          <h3 className="px-3 py-2 text-sm font-semibold text-gray-800">
            Support
          </h3>
        )}

        <nav className="space-y-1">
          {supportLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={closeMobileSidebar}
                title={isCollapsed ? item.name : ""}
                className={getLinkClass(isCollapsed)}
              >
                <Icon size={22} className="shrink-0" />

                {!isCollapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* FOOTER */}
      {!isCollapsed && (
        <div className="mt-auto p-4 text-xs text-gray-500">
          <p>About · Contact · Terms</p>
          <p className="mt-2">© 2026 YourTube</p>
        </div>
      )}
    </>
  );

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside
        className={`hidden min-h-screen shrink-0 flex-col border-r border-gray-200 bg-white transition-all duration-300 md:flex ${
          collapsed ? "w-[76px]" : "w-60"
        }`}
      >
        {renderSidebarContent(collapsed)}
      </aside>

      {/* MOBILE SIDEBAR DRAWER */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <button
            className="absolute inset-0 h-full w-full bg-black/50"
            onClick={closeMobileSidebar}
            aria-label="Close navigation menu"
          />

          <aside className="absolute inset-y-0 left-0 flex w-[min(288px,85vw)] flex-col overflow-y-auto bg-white shadow-xl">
            {renderSidebarContent(false)}
          </aside>
        </div>
      )}

      {/* CREATE CHANNEL DIALOG */}
      <Channeldialogue
        isopen={dialogOpen}
        onclose={() => setDialogOpen(false)}
        mode="create"
      />
    </>
  );
}
