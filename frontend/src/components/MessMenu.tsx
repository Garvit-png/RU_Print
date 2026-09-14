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
      "Banana",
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
      "Soya Chaap(khana accha banalo bdsk)",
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
      "Gol Gappe",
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

const MEAL_SLOTS = [
  { key: "breakfast", label: "Breakfast", time: "07:30 - 09:30 AM", icon: Croissant, color: "text-amber-500", start: 450,  end: 570  },
  { key: "lunch",     label: "Lunch",     time: "12:30 - 02:30 PM", icon: Utensils,  color: "text-orange-500", start: 750,  end: 870  },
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
    const d = new Date(now);
    const dayName = DAY_NAMES[d.getDay()];
    return [{ key: "today", label: "Today", day: MENU[dayName] ? dayName : "" }];
  }, [now?.getDate()]);

  useEffect(() => {}, []);  // kept for compat

  // Disable console and developer tools detection (optimized)
  useEffect(() => {
    // Disable right-click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
        (e.ctrlKey && e.key === 'U')
      ) {
        e.preventDefault();
        return false;
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Clock tick every minute (not every second) to reduce renders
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

  // Auto-refresh when opened as PWA (install as an app)
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        if (window.matchMedia("(display-mode: standalone)").matches || (window.navigator as any).standalone === true) {
          const lastReload = localStorage.getItem("last_pwa_reload");
          const now = Date.now();
          // Reload if more than 3 minutes (180000 ms) have passed since the last reload
          if (!lastReload || now - parseInt(lastReload) > 3 * 60 * 1000) {
            localStorage.setItem("last_pwa_reload", now.toString());
            window.location.reload();
          }
        }
      }
    };
    
    // Check on initial load
    handleVisibility(); 
    
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const activeMealSlot = useMemo(() => {
    if (!now) return "lunch";
    return getLiveSlot(now.getHours() * 60 + now.getMinutes());
  }, [now]);

  // Today's actual day name
  const todayDayName = dateOptions[0]?.day ?? "Monday";
  // Currently viewed day
  const viewingDay = selectedDay || todayDayName;
  const menuForDay = MENU[viewingDay] ?? null;
  const isViewingToday = viewingDay === todayDayName;

  // Show skeleton while hydrating — avoids blank/loading screen on first render
  if (!now) return (
    <div className="min-h-screen w-full bg-mesh-light dark:bg-mesh-dark flex flex-col items-center pt-10 gap-4 px-4">
      <div className="w-full max-w-md space-y-4">
        <div className="h-8 w-48 rounded-2xl bg-white/30 dark:bg-white/10" />
        {[1,2,3,4].map(i => (
          <div key={i} className="h-20 w-full rounded-3xl bg-white/20 dark:bg-white/5" />
        ))}
      </div>
    </div>
  );
  return (
    <div className="min-h-screen w-full bg-mesh-light dark:bg-mesh-dark text-foreground flex flex-col items-center justify-start pb-16 relative overflow-hidden">
      <div className="w-full max-w-md px-4 py-5 flex flex-col gap-4 relative z-10">

        {/* ── Header ── */}
        <header className="space-y-4">
          {/* Top bar */}
          <div className="glass dark:glass-dark rounded-3xl px-5 py-4 flex items-center justify-between shadow-lg shadow-black/5">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/50">
                Mess Schedule
              </span>
              <span className="text-xl font-extrabold text-foreground leading-tight">
                {isViewingToday ? "Today" : viewingDay}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {!isViewingToday && (
                <button
                  onClick={() => setSelectedDay(todayDayName)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold glass dark:glass-dark text-primary hover:bg-primary/10 transition-colors"
                >
                  Today
                </button>
              )}
              <button
                onClick={() => setShowMessage(true)}
                className="p-2.5 rounded-2xl glass dark:glass-dark text-destructive hover:bg-destructive/10 transition-colors flex items-center justify-center relative shadow-sm"
                aria-label="Important Message"
              >
                <Mail className="h-4.5 w-4.5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive border-2 border-white/60 dark:border-white/20" />
              </button>
            </div>
          </div>

          {/* Day-of-week picker */}
          <div className="glass dark:glass-dark rounded-3xl p-2 flex gap-1 shadow-lg shadow-black/5">
            {WEEK_DAYS.map(day => {
              const isSelected = day === viewingDay;
              const isToday = day === todayDayName;
              const shortLabel = day.slice(0, 3);
              return (
                <button
                  key={day}
                  onClick={() => { setSelectedDay(day); setExpandedSlot(""); }}
                  className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 rounded-2xl text-[11px] font-bold transition-all duration-200 ${
                    isSelected
                      ? "bg-primary text-white shadow-md shadow-primary/30"
                      : "text-foreground/60 hover:text-foreground hover:bg-white/30 dark:hover:bg-white/10"
                  }`}
                >
                  <span>{shortLabel}</span>
                  {isToday && (
                    <span className={`h-1 w-1 rounded-full transition-colors ${isSelected ? "bg-white/80" : "bg-primary"}`} />
                  )}
                </button>
              );
            })}
          </div>
        </header>

        {/* ── Meal Cards ── */}
        <div className="flex flex-col gap-3">
          {!menuForDay ? (
            <div className="glass dark:glass-dark p-10 rounded-3xl text-center space-y-3 shadow-lg shadow-black/5">
              <Sparkles className="h-10 w-10 text-primary mx-auto opacity-70" />
              <h4 className="font-extrabold text-base">Coming Soon</h4>
              <p className="text-xs text-foreground/50">
                Menu for {viewingDay} will be uploaded soon.
              </p>
            </div>
          ) : (
            MEAL_SLOTS.map(({ key, label, time, icon: Icon, color }, idx) => {
              const isExpanded = expandedSlot === key;
              const items = menuForDay[key] ?? [];

              return (
                <div
                  key={key}
                  className="rounded-3xl overflow-hidden shadow-lg shadow-black/5 glass dark:glass-dark"
                >
                  {/* Card Header */}
                  <div
                    onClick={() => setExpandedSlot(isExpanded ? "" : key)}
                    className="w-full px-4 py-3.5 flex items-center justify-between cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-2xl bg-white/40 dark:bg-white/10 shadow-sm ${color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm">{label}</h4>
                        <span className="text-[11px] text-foreground/50">{time}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold text-foreground/40">{items.length} items</span>
                      <ChevronDown
                        className={`h-4 w-4 text-foreground/40 ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </div>
                  </div>

                  {/* Dropdown */}
                  {isExpanded && (
                    <div className="border-t border-white/20 dark:border-white/8 bg-white/10 dark:bg-white/5 px-4 py-3">
                      <div className="grid grid-cols-2 gap-1.5">
                        {items.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-1.5 bg-white/30 dark:bg-white/8 rounded-xl px-2.5 py-1.5"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 opacity-80" />
                            <span className="text-[11px] font-semibold text-foreground/85 leading-tight">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="mt-4 text-[11px] font-semibold text-foreground/40 tracking-wide text-center relative z-10">
        Made with ❤️ by Garvit Gandhi
      </div>

      {/* ── Message overlay ── */}
      {showMessage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-md p-4"
          onClick={() => setShowMessage(false)}
        >
          <div
            className="w-full max-w-sm glass-strong dark:glass rounded-3xl overflow-hidden relative border border-destructive/30"
            onClick={e => e.stopPropagation()}
          >
            <div className="bg-destructive/10 p-6 flex flex-col items-center justify-center gap-3">
              <div className="p-4 bg-destructive/20 rounded-full text-destructive">
                <AlertTriangle className="h-8 w-8" />
              </div>
              <h3 className="font-extrabold text-lg text-foreground">Menu Update</h3>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-foreground/60 leading-relaxed text-center font-medium">
                No message right now 
                <br/><br/>
                <span className="text-destructive font-bold">Enjoy</span>
              </p>
              <button
                onClick={() => setShowMessage(false)}
                className="w-full h-12 rounded-2xl bg-destructive text-white font-bold text-sm hover:bg-destructive/90 transition-colors"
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
