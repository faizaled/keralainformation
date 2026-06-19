"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { articles } from "@/lib/articles";

export default function SearchBox() {
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (normalizedQuery.length < 2) {
      return [];
    }

    return articles.filter((article) => {
      const searchableText = [
        article.title,
        article.category,
        article.description,
        ...article.keywords,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const handleClear = () => setQuery("");

  return (
    <div className="relative w-full">
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-gray-400">
          🔎
        </span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search guides, services, or keywords"
          className="h-14 w-full rounded-2xl border border-gray-200 bg-white pl-12 pr-12 text-base text-gray-900 shadow-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute inset-y-0 right-3 flex items-center text-gray-400 transition hover:text-gray-600"
          >
            ✕
          </button>
        )}
      </div>

      {normalizedQuery.length >= 2 && (
        <div className="absolute z-20 mt-2 max-h-80 w-full overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-lg">
          {results.length > 0 ? (
            <ul>
              {results.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/services/${article.slug}`}
                    className="block text-left px-4 py-3 text-sm text-gray-800 hover:bg-gray-50"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-3 text-sm text-gray-500">
              No matching guides found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
