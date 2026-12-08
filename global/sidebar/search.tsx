"use client";

import { useRef, useState } from "react";
import { Search as SearchIcon, CircleX } from "lucide-react";

export function Search() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function clearQuery() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <div
      role="search"
      aria-label="서비스 검색"
      className="flex min-h-9 w-full min-w-0 items-center gap-2 rounded-lg border border-transparent bg-elevated px-3 text-muted focus-within:border-accent"
    >
      <SearchIcon aria-hidden="true" className="size-4 shrink-0" />
      <input
        ref={inputRef}
        type="search"
        aria-label="검색어"
        placeholder="검색"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="min-w-0 flex-1 appearance-none bg-transparent py-2 text-base text-foreground outline-none placeholder:text-muted md:text-sm [&::-webkit-search-cancel-button]:hidden"
      />
      {query !== "" && (
        <button
          type="button"
          aria-label="검색어 지우기"
          onClick={clearQuery}
          className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent"
        >
          <CircleX aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  );
}
