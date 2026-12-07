import { AlertTriangle, FileQuestion } from "lucide-react";

interface DataStateBannerProps {
  source?: "live" | "fallback";
  status: "ok" | "empty" | "error";
  errorMessage?: string;
}

export function DataStateBanner({
  status,
  errorMessage,
}: DataStateBannerProps) {
  if (status !== "error") {
    return null;
  }

  return (
    <div
      role="alert"
      className="border-b border-stone-800 bg-stone-200 px-4 py-2.5 text-xs text-stone-900 sm:px-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0 text-stone-900" />
          <span>
            <strong>Dispatch Feed Error:</strong>{" "}
            {errorMessage || "Unable to query live articles."}
          </span>
        </div>
        <span className="border border-stone-800 px-2 py-0.5 font-typewriter text-[10px] uppercase">
          Connection Notice
        </span>
      </div>
    </div>
  );
}

export function ArticlesEmptyState({
  title = "No intelligence dispatches found",
  description = "No published articles match this desk or filter yet. Check back after the next ingestion cycle.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="border border-stone-800 bg-stone-200/40 p-8 text-center">
      <div className="mx-auto flex h-10 w-10 items-center justify-center border border-stone-800 bg-paper text-stone-700">
        <FileQuestion className="h-5 w-5" />
      </div>
      <h3 className="mt-3 font-headline text-xl font-semibold text-stone-900">
        {title}
      </h3>
      <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-stone-700">
        {description}
      </p>
    </div>
  );
}

export function ArticlesErrorState({ message }: { message?: string }) {
  return (
    <div
      role="alert"
      className="border-2 border-stone-900 bg-stone-200/70 p-8 text-center"
    >
      <div className="mx-auto flex h-10 w-10 items-center justify-center border border-stone-900 bg-paper text-stone-900">
        <AlertTriangle className="h-5 w-5" />
      </div>
      <h3 className="mt-3 font-headline text-xl font-semibold text-stone-900">
        Unable to load intelligence feed
      </h3>
      <p className="mx-auto mt-1.5 max-w-md text-xs text-stone-700">
        {message ||
          "A connection error occurred while querying the Supabase articles table."}
      </p>
    </div>
  );
}

export function ArticlesLoadingSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col justify-between border border-stone-400 bg-stone-200/30 p-5 animate-pulse"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-3 w-24 bg-stone-300" />
              <div className="h-3 w-16 bg-stone-300" />
            </div>
            <div className="h-6 w-full bg-stone-300" />
            <div className="h-6 w-4/5 bg-stone-300" />
            <div className="space-y-2 pt-1">
              <div className="h-3 w-full bg-stone-300/80" />
              <div className="h-3 w-5/6 bg-stone-300/80" />
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-stone-300 pt-3">
            <div className="h-3 w-28 bg-stone-300" />
            <div className="h-3 w-20 bg-stone-300" />
          </div>
        </div>
      ))}
    </div>
  );
}
