"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Coffee,
  Soup,
  Croissant,
  Utensils,
  ChevronDown,
  Sparkles,
  Mail,
  AlertTriangle,
} from "lucide-react";


// ─── Mess Menu Data (Week: Mon 14 Sep – Sun 20 Sep 2026) ─────────────────────
const MENU: Record<string, Record<string, string[]>> = {
  "Monday": {
    "breakfast": [
      "Hello",
      "Maccaroni",
      "Muesli",
      "Kanda Poha",
      "Chutney",
      "Hot Milk",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Chaas",
      "Green Salad",
      "Soya Keema Matar",
      "Daal",
      "Tamata Pacchadi",
      "Jeera Rice",
      "Chapati",
      "Ice Cream"
    ],
    "snacks": [
      "French Fries",
      "Ketchup",
      "Cold Coffee",
      "Tea"
    ],
    "dinner": [
      "Tossed Salad",
      "Mix Dal Tarka",
      "Soya Chaap",
      "Sambar",
      "Rice",
      "Chapati"
    ]
  },
  "Tuesday": {
    "breakfast": [
      "Mix Fruits",
      "Dalia",
      "Chocos",
      "Moong Dal Chila",
      "Green Chutney",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Sweet Lassi",
      "Cucumber Salad",
      "Lauki Kofta Curry",
      "Dal Makhni",
      "Rasam",
      "Plain Rice",
      "Chapati"
    ],
    "snacks": [
      "Chana Chaat",
      "Curd, Sonth & Green Chutney",
      "Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Green Salad",
      "Mix Veg Jaipuri",
      "Bhandare Wale Aloo",
      "Palakura Pappu",
      "Jeera Rice",
      "Chapati",
      "Gulab Jamun"
    ]
  },
  "Wednesday": {
    "breakfast": [
      "Papaya",
      "Mix Sprout",
      "Cornflakes",
      "Idli",
      "Sambar & Chutney",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Butter Milk",
      "Green Salad",
      "Paneer Matar",
      "Yellow Moong Dal",
      "Raw Banana Curry",
      "Dum Pulao Sada",
      "Chapati",
      "Pastry"
    ],
    "snacks": [
      "Bread Pakora",
      "Ketchup",
      "Cold Coffee",
      "Tea (D)"
    ],
    "dinner": [
      "Onion Lachha",
      "Beans Aloo Chatpata",
      "Rajma",
      "Tomato Pacchadi",
      "Ghee Rice",
      "Chapati"
    ]
  },
  "Thursday": {
    "breakfast": [
      "Water Melon",
      "Sewai Upma",
      "Muesli",
      "Paneer Aloo Paratha",
      "Green Chutney, Curd & Pickle",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Boondi Raita",
      "Laccha Pyaaz",
      "Veg Tahiri",
      "Karam Chutney",
      "Sambar",
      "Tomato Garlic Chutney",
      "Chapati"
    ],
    "snacks": [
      "Samosa",
      "Ketchup",
      "Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Cucumber Salad",
      "Tofu Chilli",
      "Chole Punjabi",
      "Munga Kura",
      "Plain Rice",
      "Chapati",
      "Ice Cream"
    ]
  },
  "Friday": {
    "breakfast": [
      "Banana",
      "Chocos",
      "Oats Masala",
      "Pav",
      "Bhaji",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Nimbu Paani",
      "Green Salad",
      "Soya Chaap Masala",
      "Lal Malka",
      "Palakura Pappu",
      "Plain Rice",
      "Chapati",
      "Sewai Kheer"
    ],
    "snacks": [
      "Paneer Puff",
      "Ketchup",
      "Cold Coffee",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Green Salad",
      "Paneer Kadai",
      "Yellow Moong Dal",
      "Rasam",
      "Jeera Rice",
      "Chapati"
    ]
  },
  "Saturday": {
    "breakfast": [
      "Mix Fruits",
      "Cornflakes",
      "Aloo Toast",
      "Veg Uttapam",
      "Sambar & Chutney",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Rooh-Afza",
      "Cucumber-Carrot Salad",
      "Rajma Masala",
      "Aloo Jeera",
      "Munaga Kura",
      "Ghee Rice",
      "Chapati"
    ],
    "snacks": [
      "Pakori",
      "Ketchup",
      "Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Chana Sprout Salad",
      "Baingan Aloo Masala",
      "Gota Masoor",
      "Raw Banana Curry",
      "Ghee Rice",
      "Chapati",
      "Jalebi"
    ]
  },
  "Sunday": {
    "breakfast": [
      "Papaya",
      "Muesli",
      "Dalia",
      "Plain Paratha",
      "Aloo Tamatar Bhaji",
      "Cold/Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Butter Milk",
      "Moong Sprout Salad",
      "Chole Masala",
      "Bhendi Achari",
      "Aloo Podi",
      "Plain Rice",
      "Poori",
      "Halwa"
    ],
    "snacks": [
      "Pizza",
      "Ketchup",
      "Cold Coffee",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Cucumber Salad",
      "Dhaba Dal",
      "Makhana Matar",
      "Rasam",
      "Steamed Rice",
      "Chapati"
    ]
  }
};

// ─── Items that are served almost every day — shown plain ────────────────────
const REGULAR_ITEMS = new Set([
  // beverages
  "hot milk", "cold milk", "tea", "coffee powder", "cold coffee",
  // bread & spreads
  "bread", "butter", "jam", "bread/butter/jam",
  // salads & basics
  "green salad", "tossed salad", "cucumber salad", "onion lachha",
  "laccha pyaaz", "chana sprout salad", "moong sprout salad",
  "cucumber-carrot salad",
  // condiments / sides always present
  "ketchup", "chutney", "green chutney", "pickle", "curd",
  "sambar", "rasam",
  // staples
  "chapati", "rice", "plain rice", "steamed rice", "jeera rice",
  "ghee rice", "dum pulao sada",
]);

function isRegular(item: string): boolean {
  const lower = item.toLowerCase();
  return (
    REGULAR_ITEMS.has(lower) ||
    lower.includes("milk") ||
    lower.includes("tea") ||
    lower.includes("bread") ||
    lower.includes("chapati") ||
    lower.includes("rice") ||
    lower.includes("salad") ||
    lower.includes("chutney") ||
    lower.includes("ketchup") ||
    lower.includes("rasam") ||
    lower.includes("sambar")
  );
}

const MEAL_SLOTS = [
  { key: "breakfast", label: "Breakfast", time: "07:30 - 09:30 AM", icon: Croissant, color: "text-amber-500", start: 450,  end: 570  },
  { key: "lunch",     label: "Lunch",     time: "12:00 - 02:30 PM", icon: Utensils,  color: "text-orange-500", start: 720,  end: 870  },
  { key: "snacks",    label: "Snacks",    time: "04:30 - 06:30 PM", icon: Coffee,    color: "text-purple-500", start: 990,  end: 1110 },
  { key: "dinner",    label: "Dinner",    time: "07:30 - 09:30 PM", icon: Soup,      color: "text-blue-500",   start: 1170, end: 1290 },
] as const;

function getLiveSlot(minutesSinceMidnight: number): string {
  for (const slot of MEAL_SLOTS) {
    if (minutesSinceMidnight >= slot.start && minutesSinceMidnight < slot.end) {
      return slot.key;
    }
  }
  return "lunch";
}

export function MessMenu() {
  const [now, setNow] = useState<Date | null>(null);
  const [expandedSlot, setExpandedSlot] = useState<string>("");
  const [showMessage, setShowMessage] = useState(false);

  const WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
  const [selectedDay, setSelectedDay] = useState<string>("");

  const dateOptions = useMemo(() => {
    if (!now) return [];
    const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dayName = DAY_NAMES[now.getDay()];
    return [{ key: "today", label: "Today", day: MENU[dayName] ? dayName : "" }];
  }, [now?.getDate()]);

  // Disable right-click and dev tools
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => { e.preventDefault(); };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
        (e.ctrlKey && e.key === 'U')
      ) e.preventDefault();
    };
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Clock tick every minute
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  // Set selectedDay to today on mount
  useEffect(() => {
    if (now && !selectedDay) {
      const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      setSelectedDay(DAY_NAMES[now.getDay()]);
    }
  }, [now]);

  // Auto-refresh PWA
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        if (window.matchMedia("(display-mode: standalone)").matches || (window.navigator as any).standalone === true) {
          const lastReload = localStorage.getItem("last_pwa_reload");
          const now = Date.now();
          if (!lastReload || now - parseInt(lastReload) > 3 * 60 * 1000) {
            localStorage.setItem("last_pwa_reload", now.toString());
            window.location.reload();
          }
        }
      }
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const todayDayName = dateOptions[0]?.day ?? "Monday";
  const viewingDay = selectedDay || todayDayName;
  const menuForDay = MENU[viewingDay] ?? null;
  const isViewingToday = viewingDay === todayDayName;

  // Skeleton — same outer layout, only cards shimmer
  if (!now) return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col items-center justify-start pb-12">
      <div className="w-full max-w-md px-4 py-4 flex flex-col gap-4">
        <header className="pb-3 border-b border-border/40 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <video
                src="/From Klickpin.com- Reflective life lessons for busy days that bring color comfort and meaning to pin and keep forever-pin-id-1092404453387916830.mp4"
                autoPlay loop muted playsInline
                className="h-9 w-9 rounded-full object-cover shrink-0"
              />
              <span className="text-lg font-extrabold text-foreground">Today</span>
            </div>
          </div>
          {/* Day picker placeholder */}
          <div className="flex gap-1.5">
            {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => (
              <div key={d} className="flex-1 h-9 rounded-xl bg-muted/40" />
            ))}
          </div>
        </header>
        <div className="flex flex-col gap-3">
          {[1,2,3,4].map(i => (
            <div key={i} className="h-16 w-full rounded-2xl bg-muted/40 animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col items-center justify-start pb-12">
      <div className="w-full max-w-md px-4 py-4 flex flex-col gap-4">

        {/* ── Header ── */}
        <header className="pb-3 border-b border-border/40 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {/* Looping video logo */}
              <video
                src="/From Klickpin.com- Reflective life lessons for busy days that bring color comfort and meaning to pin and keep forever-pin-id-1092404453387916830.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-9 w-9 rounded-full object-cover shrink-0"
              />
              <span className="text-lg font-extrabold text-foreground">
                {isViewingToday ? "Today" : viewingDay}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {!isViewingToday && (
                <button
                  onClick={() => setSelectedDay(todayDayName)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                >
                  Go to Today
                </button>
              )}
              <button
                onClick={() => setShowMessage(true)}
                className="p-2 rounded-xl bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors flex items-center justify-center relative shadow-sm"
                aria-label="Important Message"
              >
                <Mail className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-destructive border-2 border-background" />
              </button>
            </div>
          </div>

          {/* Day picker */}
          <div className="flex gap-1.5">
            {WEEK_DAYS.map(day => {
              const isSelected = day === viewingDay;
              const isToday = day === todayDayName;
              return (
                <button
                  key={day}
                  onClick={() => { setSelectedDay(day); setExpandedSlot(""); }}
                  className={`flex-1 flex flex-col items-center gap-0.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  }`}
                >
                  <span>{day.slice(0, 3)}</span>
                  {isToday && (
                    <span className={`h-1 w-1 rounded-full ${isSelected ? "bg-primary-foreground" : "bg-primary"}`} />
                  )}
                </button>
              );
            })}
          </div>
        </header>

        {/* ── Meal Cards ── */}
        <div className="flex flex-col gap-3">
          {!menuForDay ? (
            <div className="p-10 rounded-3xl border border-dashed border-border bg-card/40 text-center space-y-2">
              <Sparkles className="h-9 w-9 text-primary mx-auto opacity-60" />
              <h4 className="font-bold text-base">Soon to be updated</h4>
              <p className="text-xs text-muted-foreground">
                Menu for {viewingDay} will be uploaded soon.
              </p>
            </div>
          ) : (
            MEAL_SLOTS.map(({ key, label, time, icon: Icon, color }) => {
              const isExpanded = expandedSlot === key;
              const items = menuForDay[key] ?? [];

              return (
                <div
                  key={key}
                  className="rounded-2xl overflow-hidden border border-border/60 bg-card/80"
                >
                  {/* Card Header */}
                  <div
                    onClick={() => setExpandedSlot(isExpanded ? "" : key)}
                    className="w-full p-4 flex items-center justify-between cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl bg-muted/60 ${color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-base">{label}</h4>
                        <span className="text-xs text-muted-foreground">{time}</span>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-muted-foreground ${isExpanded ? "rotate-180" : ""}`}
                    />
                  </div>

                  {/* Dropdown */}
                  {isExpanded && (() => {
                    const special = items.filter(item => !isRegular(item));
                    const regular = items.filter(item => isRegular(item));
                    return (
                      <div className="border-t border-border/40 bg-muted/20 px-4 py-3">
                        <div className="flex gap-3">

                          {/* ── Left: Special items — shaded ── */}
                          {special.length > 0 && (
                            <div className="flex-1 flex flex-col gap-1.5">
                              {special.map((item, i) => (
                                <span
                                  key={i}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-xs font-bold text-primary"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                                  {item}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* ── Vertical divider ── */}
                          {special.length > 0 && regular.length > 0 && (
                            <div className="w-px bg-border/40 self-stretch" />
                          )}

                          {/* ── Right: Regular items — unshaded ── */}
                          {regular.length > 0 && (
                            <div className="flex-1 flex flex-col gap-1.5">
                              {regular.map((item, i) => (
                                <span
                                  key={i}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-muted-foreground"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/30 shrink-0" />
                                  {item}
                                </span>
                              ))}
                            </div>
                          )}

                        </div>
                      </div>
                    );
                  })()}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ── Footer ── */}
      <a
        href="https://www.linkedin.com/in/garvit-gandhi-26321a362/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 text-xs font-bold tracking-wide text-center hover:opacity-80 transition-opacity shiny-footer"
      >
        Made with ❤️ by Garvit Gandhi
      </a>

      {/* ── Share ── */}
      <div className="mt-16 mb-8 flex flex-col items-center gap-2">
        <p className="text-[11px] text-muted-foreground font-medium">
          Share with your Meal Mates 🍽️
        </p>
        <button
          onClick={async () => {
            if (navigator.share) {
              try {
                await navigator.share({
                  title: "RU Mess Menu",
                  text: "Check out today's mess menu at Rishihood University 🍽️",
                  url: window.location.href,
                });
              } catch (_) {}
            } else {
              await navigator.clipboard.writeText(window.location.href);
              alert("Link copied to clipboard!");
            }
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted/50 border border-border/50 text-xs font-bold text-foreground hover:bg-muted/80 transition-all active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
          Share
        </button>
      </div>

      <style>{`
        .shiny-footer {
          background-image: linear-gradient(90deg,
            hsl(345,100%,50%) 0%,
            #fbbf24 35%,
            hsl(345,100%,65%) 55%,
            hsl(345,100%,50%) 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine 2.5s linear infinite;
        }
        @media (prefers-color-scheme: dark) {
          .shiny-footer {
            background-image: linear-gradient(90deg,
              hsl(345,100%,70%) 0%,
              #fcd34d 35%,
              hsl(345,100%,80%) 55%,
              hsl(345,100%,70%) 100%
            );
          }
        }
        :is(.dark) .shiny-footer {
          background-image: linear-gradient(90deg,
            hsl(345,100%,70%) 0%,
            #fcd34d 35%,
            hsl(345,100%,80%) 55%,
            hsl(345,100%,70%) 100%
          );
        }
        @keyframes shine {
          0%   { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
      `}</style>

      {/* ── Message overlay ── */}
      {showMessage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setShowMessage(false)}
        >
          <div
            className="w-full max-w-sm bg-card border-2 border-destructive/50 rounded-3xl overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="bg-destructive/10 p-6 flex flex-col items-center gap-3">
              <div className="p-4 bg-destructive/20 rounded-full text-destructive">
                <AlertTriangle className="h-8 w-8" />
              </div>
              <h3 className="font-extrabold text-lg text-foreground">Menu Update</h3>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed text-center font-medium">
                No message right now
                <br /><br />
                <span className="text-destructive font-bold">Enjoy</span>
              </p>
              <button
                onClick={() => setShowMessage(false)}
                className="w-full h-12 rounded-xl bg-destructive text-destructive-foreground font-bold text-sm hover:bg-destructive/90 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
