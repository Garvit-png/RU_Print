"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface SuggestionEntry {
  dishes: string[];
  deviceId: string;
  timestamp: string;
}

export default function SuggestionsPage() {
  const router = useRouter();
  const [activeMeal, setActiveMeal] = useState("breakfast");
  const [suggestions, setSuggestions] = useState<SuggestionEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [authChecked, setAuthChecked] = useState(false);

  // Admin-only guard: redirect non-admin users to home
  useEffect(() => {
    const isAdmin = localStorage.getItem("ru_admin_device_verified") === "true";
    if (!isAdmin) {
      router.replace("/");
    } else {
      setAuthChecked(true);
    }
  }, [router]);

  const loadSuggestions = async (mealType: string) => {
    const token = localStorage.getItem("ru_admin_token") || "";
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/suggestions?mealType=${mealType}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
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
  };

  useEffect(() => {
    if (authChecked) {
      loadSuggestions(activeMeal);
    }
  }, [activeMeal, authChecked]);

  const MEAL_TABS = [
    { key: "breakfast", label: "Breakfast" },
    { key: "lunch",     label: "Lunch" },
    { key: "snacks",    label: "Snacks" },
    { key: "dinner",    label: "Dinner" },
  ];

  return (
    <div className="min-h-screen bg-background max-w-md mx-auto flex flex-col">
      {!authChecked ? null : (
        <>
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-border/50 bg-background/95 backdrop-blur px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="px-3 py-1.5 rounded-lg bg-muted/60 text-foreground text-sm font-medium"
        >
          ←
        </button>
        <span className="font-bold text-base text-foreground">Student Suggestions</span>
        <button
          onClick={() => loadSuggestions(activeMeal)}
          disabled={loading}
          className="px-3 py-1.5 rounded-lg bg-muted/60 text-foreground text-sm font-medium disabled:opacity-50"
        >
          ↻
        </button>
      </div>

      {/* Meal Tabs */}
      <div className="sticky top-[52px] z-10 flex flex-row border-b border-border/50 bg-background">
        {MEAL_TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveMeal(key)}
            className={`flex-1 py-2.5 text-sm text-center transition-colors ${
              activeMeal === key
                ? "border-b-2 border-primary text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Submission count bar */}
      <div className="px-4 py-2 border-b border-border/30 bg-muted/10">
        <span className="text-xs text-muted-foreground">{suggestions.length} submissions</span>
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {loading && suggestions.length === 0 ? (
          <p className="text-sm text-muted-foreground py-12 text-center">Loading…</p>
        ) : error ? (
          <p className="text-sm text-destructive py-12 text-center">{error}</p>
        ) : suggestions.length === 0 ? (
          <p className="text-sm text-muted-foreground py-12 text-center">No suggestions yet</p>
        ) : (
          suggestions.map((entry, idx) => (
            <div key={idx} className="p-3 rounded-xl border border-border/50 bg-card">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-mono text-muted-foreground">
                  {entry.deviceId.slice(0, 8)}...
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
              <div className="mt-1 space-y-0.5">
                {entry.dishes.map((dish, i) => (
                  <p key={i} className="text-xs text-foreground">
                    {i + 1}. {dish}
                  </p>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
        </>
      )}
    </div>
  );
}
