"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

interface SuggestionEntry {
  dishes: string[];
  deviceId: string;
  timestamp: string;
}

const MEAL_TABS = [
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch",     label: "Lunch" },
  { key: "snacks",    label: "Snacks" },
  { key: "dinner",    label: "Dinner" },
] as const;

const PAGE_SIZE = 10;

export default function SuggestionsPage() {
  const router = useRouter();
  const [activeMeal, setActiveMeal] = useState<string>("breakfast");
  const [suggestions, setSuggestions] = useState<SuggestionEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [authChecked, setAuthChecked] = useState(false);
  const [page, setPage] = useState(1);

  // Admin-only guard
  useEffect(() => {
    const isAdmin = localStorage.getItem("ru_admin_device_verified") === "true";
    if (!isAdmin) {
      router.replace("/");
    } else {
      setAuthChecked(true);
    }
  }, [router]);

  const loadSuggestions = useCallback(async (mealType: string) => {
    setLoading(true);
    setSuggestions([]);   // clear immediately so old data doesn't flash
    setError("");
    setPage(1);
    try {
      const res = await fetch(`/api/suggestions?mealType=${mealType}`);
      const data = await res.json();
      if (data.success) {
        setSuggestions(data.suggestions);
      } else {
        setError(data.message || "Failed to load");
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }, []);

  // Load on auth ready or tab change
  useEffect(() => {
    if (authChecked) {
      loadSuggestions(activeMeal);
    }
  }, [activeMeal, authChecked, loadSuggestions]);

  // CSV export
  const exportCSV = () => {
    if (suggestions.length === 0) return;
    const rows: string[] = [
      ["#", "Device ID", "Timestamp (IST)", "Dish 1", "Dish 2", "Dish 3", "Dish 4", "Dish 5"].join(","),
    ];
    suggestions.forEach((entry, idx) => {
      const ts = new Date(entry.timestamp).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const dishes = Array.from({ length: 5 }, (_, i) => `"${entry.dishes[i] ?? ""}"`);
      rows.push([idx + 1, entry.deviceId, `"${ts}"`, ...dishes].join(","));
    });
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `suggestions_${activeMeal}_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Pagination
  const totalPages = Math.max(1, Math.ceil(suggestions.length / PAGE_SIZE));
  const paginated = suggestions.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (!authChecked) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto">

      {/* ── Header ── */}
      <div className="sticky top-0 z-10 border-b border-border/50 bg-background/95 backdrop-blur px-4 py-3 flex items-center justify-between gap-2">
        <button
          onClick={() => router.back()}
          className="px-3 py-1.5 rounded-lg bg-muted/60 text-foreground text-sm font-medium shrink-0"
        >
          ← Back
        </button>
        <span className="font-bold text-sm text-foreground truncate">Student Suggestions</span>
        <div className="flex gap-1.5 shrink-0">
          {/* Export CSV */}
          <button
            onClick={exportCSV}
            disabled={loading || suggestions.length === 0}
            className="px-2.5 py-1.5 rounded-lg bg-muted/60 text-foreground text-xs font-medium disabled:opacity-40"
            title="Export CSV"
          >
            ↓ CSV
          </button>
          {/* Refresh */}
          <button
            onClick={() => loadSuggestions(activeMeal)}
            disabled={loading}
            className="px-2.5 py-1.5 rounded-lg bg-muted/60 text-foreground text-xs font-medium disabled:opacity-40"
            title="Refresh"
          >
            {loading ? "…" : "↻"}
          </button>
        </div>
      </div>

      {/* ── Meal Tabs ── */}
      <div className="sticky top-[52px] z-10 flex border-b border-border/50 bg-background">
        {MEAL_TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveMeal(key)}
            className={`flex-1 py-2.5 text-xs font-semibold text-center transition-colors ${
              activeMeal === key
                ? "border-b-2 border-primary text-primary"
                : "text-muted-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── Count bar ── */}
      <div className="px-4 py-2 border-b border-border/30 bg-muted/10 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {loading ? "Loading…" : `${suggestions.length} submission${suggestions.length !== 1 ? "s" : ""}`}
        </span>
        {totalPages > 1 && !loading && (
          <span className="text-xs text-muted-foreground">
            Page {page}/{totalPages}
          </span>
        )}
      </div>

      {/* ── Content ── */}
      <div className="flex-1 px-4 py-4">

        {/* Loading skeleton */}
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="p-3 rounded-xl border border-border/30 bg-muted/20 animate-pulse">
                <div className="flex justify-between mb-3">
                  <div className="h-3 w-20 bg-muted rounded" />
                  <div className="h-3 w-28 bg-muted rounded" />
                </div>
                <div className="space-y-1.5">
                  <div className="h-2.5 w-3/4 bg-muted rounded" />
                  <div className="h-2.5 w-1/2 bg-muted rounded" />
                  <div className="h-2.5 w-2/3 bg-muted rounded" />
                </div>
              </div>
            ))}
          </div>

        ) : error ? (
          <p className="text-sm text-destructive py-12 text-center">{error}</p>

        ) : suggestions.length === 0 ? (
          <p className="text-sm text-muted-foreground py-12 text-center">No suggestions yet</p>

        ) : (
          <>
            <div className="space-y-3">
              {paginated.map((entry, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-border/50 bg-card">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-mono text-muted-foreground">
                      {entry.deviceId.slice(0, 8)}…
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {new Date(entry.timestamp).toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata",
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                      })}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    {entry.dishes.map((dish, i) => (
                      <p key={i} className="text-xs text-foreground">
                        {i + 1}. {dish}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-6">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3 py-1.5 rounded-lg bg-muted/60 text-sm font-medium disabled:opacity-40"
                >
                  ← Prev
                </button>
                <span className="text-xs text-muted-foreground">
                  {page} / {totalPages}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-3 py-1.5 rounded-lg bg-muted/60 text-sm font-medium disabled:opacity-40"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
