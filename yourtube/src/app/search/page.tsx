"use client";

import { useSearchParams } from "next/navigation";
import SearchResult from "@/components/SearchResult";
import { Suspense } from "react";
import { Search } from "lucide-react";

function SearchPageContent() {
  const searchParams = useSearchParams();
  const query = searchParams?.get("q") || "";

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Search Results</h1>
        {query && (
          <p className="text-sm text-gray-500 mt-1">Results for "{query}"</p>
        )}
      </div>

      <SearchResult query={query} />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[50vh]">
          <Search className="w-8 h-8 animate-pulse text-gray-400" />
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}
