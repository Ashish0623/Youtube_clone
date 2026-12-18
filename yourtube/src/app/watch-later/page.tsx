import WatchLaterContent from "@/components/WatchLaterContent";

export default function WatchLaterPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f0f0f] px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Watch Later
            </h1>

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Your saved videos, ready to watch anytime.
            </p>
          </div>
        </div>

        <WatchLaterContent />
      </div>
    </div>
  );
}
