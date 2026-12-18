"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Play,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
} from "lucide-react";
import { useUser } from "@/context/UserContext";

export default function SignInPage() {
  const router = useRouter();
  const { setUser } = useUser();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    // Frontend demo login
    const name =
      email.split("@")[0].charAt(0).toUpperCase() +
      email.split("@")[0].slice(1);

    const demoUser = {
      id: `demo-${Date.now()}`,
      name,
      email,
      image: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        name,
      )}&background=ff0033&color=fff`,
    };

    setUser(demoUser);

    if (rememberMe) {
      localStorage.setItem("yourtube-user", JSON.stringify(demoUser));
    } else {
      localStorage.removeItem("yourtube-user");
    }

    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-3 mb-8">
          <div className="bg-red-600 rounded-xl p-3 shadow-lg shadow-red-600/20">
            <Play className="h-7 w-7 fill-white text-white" />
          </div>

          <span className="text-3xl font-bold tracking-tight">
            Your<span className="text-red-500">Tube</span>
          </span>
        </Link>

        {/* Login Card */}
        <div className="bg-[#181818] border border-white/10 rounded-3xl p-7 sm:p-9 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>

            <p className="text-gray-400 text-sm">
              Sign in to continue watching your favorite videos.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Email address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full bg-[#252525] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full bg-[#252525] border border-white/10 rounded-xl py-3.5 pl-12 pr-12 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember / Forgot */}
            <div className="flex items-center justify-between gap-3 text-sm">
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-red-500 h-4 w-4"
                />
                Remember me
              </label>

              <button
                type="button"
                onClick={() =>
                  alert(
                    "Password recovery will be available after backend integration.",
                  )
                }
                className="text-red-400 hover:text-red-300"
              >
                Forgot password?
              </button>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 text-sm">
                {error}
              </div>
            )}

            {/* Sign In */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed rounded-xl py-3.5 font-semibold flex items-center justify-center gap-2 transition shadow-lg shadow-red-600/20"
            >
              {loading ? "Signing in..." : "Sign In"}

              {!loading && <ArrowRight className="h-5 w-5" />}
            </button>
          </form>

          {/* Demo Info */}
          <div className="mt-6 flex items-start gap-2 bg-white/5 rounded-xl p-3 text-xs text-gray-400">
            <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />

            <p>
              Frontend demo login. Enter any valid email and a password of at
              least 6 characters.
            </p>
          </div>

          {/* Signup */}
          <div className="text-center mt-7 text-sm text-gray-400">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="text-red-400 font-semibold hover:text-red-300"
            >
              Create account
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-gray-600 mt-6">
          © 2026 YourTube · Watch. Explore. Enjoy.
        </p>
      </div>
    </div>
  );
}
