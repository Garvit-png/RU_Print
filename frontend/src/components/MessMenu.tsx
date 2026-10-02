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


// ─── Mess Menu Data (Week: Mon 22 Sep – Sun 28 Sep 2026) ─────────────────────
const MENU: Record<string, Record<string, string[]>> = {
  "Monday": {
    "breakfast": [
      "Watermelon",
      "Dalia",
      "Cornflakes",
      "Onion Uttapam",
      "Sambar & Peanut Chutney",
      "Hot Milk",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Sweet Lassi",
      "Green Salad",
      "Rajma Masala",
      "Dhania Aloo",
      "Veg Poriyal",
      "Jeera Rice",
      "Chapati",
      "Gulab Jamun"
    ],
    "snacks": [
      "Chana Chaat",
      "Chutney & Spice Pwd",
      "Cold Coffee",
      "Tea (D)"
    ],
    "dinner": [
      "Cucumber Salad",
      "Chana Dal Punjabi Style",
      "Lauki Kofta Curry",
      "Rasam",
      "Rice",
      "Chapati"
    ]
  },
  "Tuesday": {
    "breakfast": [
      "Banana",
      "Masala Oats",
      "Muesli",
      "Kulcha",
      "Matar",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Rooh Afza",
      "Cucumber Salad",
      "Soya Chaap Masala",
      "Punjabi Mix Dal",
      "Onion Garlic Rasam",
      "Plain Rice",
      "Chapati"
    ],
    "snacks": [
      "Veg Pakori",
      "Ketchup",
      "Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Green Salad",
      "Achari Aloo",
      "Dal Makhni",
      "Tomato Sambar",
      "Jeera Rice",
      "Chapati",
      "Ice Cream"
    ]
  },
  "Wednesday": {
    "breakfast": [
      "Watermelon",
      "Sandwich",
      "Chocos",
      "Vermicelli Upma",
      "Tomato Garlic Chutney",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Butter Milk",
      "Pickle Onion",
      "Paneer Matar",
      "Arhar Dal Fry",
      "Ghee Rice",
      "Chapati",
      "Rice Kheer"
    ],
    "snacks": [
      "Wada Pav",
      "Chutney",
      "Cold Coffee",
      "Tea (D)"
    ],
    "dinner": [
      "Cucumber Carrot Salad",
      "Cabbage Tamatar Matar",
      "Chole Masala",
      "Pacchadi",
      "Plain Rice",
      "Chapati"
    ]
  },
  "Thursday": {
    "breakfast": [
      "Banana",
      "Boiled Chana Sprout",
      "Cornflakes",
      "Veg Paratha",
      "Curd & Pickle",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Boondi Raita",
      "Cucumber Salad",
      "Veg Biryani",
      "Mirch Ka Salan",
      "Karam Chutney",
      "Dhaba Dal",
      "Chapati"
    ],
    "snacks": [
      "French Fries",
      "Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Sprout Salad",
      "Chili Garlic Tofu",
      "Rajma Punjabi",
      "Cabbage Foogath",
      "Peas Rice",
      "Chapati",
      "Mango Mousse"
    ]
  },
  "Friday": {
    "breakfast": [
      "Watermelon",
      "Chocos",
      "Maccaroni",
      "Pav",
      "Missal",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Mango Crush",
      "Green Salad",
      "Kadhi Pakori",
      "Achara Sabzi",
      "Sambar",
      "Plain Rice",
      "Chapati",
      "Pineapple Halwa"
    ],
    "snacks": [
      "Samosa",
      "Ketchup",
      "Cold Coffee",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Cucumber Salad",
      "Paneer Lababdar",
      "Panchratna Dal",
      "Jeera Rice",
      "Chapati"
    ]
  },
  "Saturday": {
    "breakfast": [
      "Banana",
      "Muesli",
      "Masala Oats",
      "Aloo Pyaaz Paratha",
      "Curd, Green Chutney & Pickle",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Chaas",
      "Cucumber Carrot Salad",
      "Bhindi Aloo Masaledar",
      "Dal Makhni",
      "Pappu Charu",
      "Plain Rice",
      "Chapati",
      "Ice Cream"
    ],
    "snacks": [
      "Pizza",
      "Ketchup",
      "Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Moong Sprout Salad",
      "Mix Veg Kolhapuri",
      "Bukhara Dal",
      "Suran Curry",
      "Ghee Rice",
      "Chapati",
      "Ice Cream"
    ]
  },
  "Sunday": {
    "breakfast": [
      "Watermelon",
      "Cornflakes",
      "Pasta in Red Sauce",
      "Moong Chila",
      "Chatpati Chatni",
      "Cold/Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Butter Milk",
      "Laccha Onion",
      "Chole",
      "Khatta Meetha Sitaphal",
      "Brinjal Curry",
      "Plain Rice",
      "Bhature",
      "Sweet Boondi"
    ],
    "snacks": [
      "Jhal Muri",
      "Cold Coffee",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Green Salad",
      "Capsicum Corn Masala",
      "Bhaba Dal",
      "Tamata Pacchadi",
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
  const [feedbackSlot, setFeedbackSlot] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackRating, setFeedbackRating] = useState<string>("");
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackDone, setFeedbackDone] = useState(false);
  const [feedbackError, setFeedbackError] = useState<string>("");
  const [showWelcome, setShowWelcome] = useState(false);
  const [submittedMeals, setSubmittedMeals] = useState<Set<string>>(new Set());
  const [showNote, setShowNote] = useState(false);
  const [showProposal, setShowProposal] = useState(false);

  // ── deviceId — persistent per browser ──
  const getDeviceId = (): string => {
    if (typeof window === "undefined") return "";
    let id = localStorage.getItem("ru_device_id");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("ru_device_id", id);
    }
    return id;
  };

  // ── Check if feedback already submitted for a meal today ──
  const isFeedbackSubmitted = (mealKey: string, forDay: string): boolean => {
    return submittedMeals.has(`${mealKey}_${forDay}`);
  };

  // ── Mark feedback as submitted ──
  const markFeedbackSubmitted = (mealKey: string, forDay: string): void => {
    if (typeof window === "undefined") return;
    const key = `ru_feedback_${mealKey}_${forDay}`;
    const today = new Date().toDateString();
    localStorage.setItem(key, "true");
    localStorage.setItem(`${key}_date`, today);
    
    // Update state to trigger re-render
    setSubmittedMeals(prev => new Set(prev).add(`${mealKey}_${forDay}`));
  };

  // ── Check if meal feedback is allowed ──
  const isMealAllowed = (mealKey: string, forDay: string): boolean => {
    if (!now) return false;
    
    const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const todayName = DAY_NAMES[now.getDay()];
    
    // For past days, all meals are allowed
    if (forDay !== todayName) return true;
    
    // For today, check if meal time has started
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const meal = MEAL_SLOTS.find(s => s.key === mealKey);
    if (!meal) return false;
    
    // Once meal starts, it's unlocked forever (for that day)
    return currentMinutes >= meal.start;
  };

  // ── Get date for selected day ──
  const getDateForDay = (dayName: string): { date: string; day: string } => {
    if (!now) return { date: '', day: '' };
    
    const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const todayIndex = now.getDay();
    const todayName = DAY_NAMES[todayIndex];
    
    // If viewing today, use current date
    if (dayName === todayName) {
      const date = `${now.getDate()}-${now.toLocaleString("en-US", { month: "short", timeZone: "Asia/Kolkata" })}-${now.getFullYear()}`;
      return { date, day: dayName };
    }
    
    // If viewing past day (earlier in week), calculate date
    const targetIndex = DAY_NAMES.indexOf(dayName);
    let daysAgo = todayIndex - targetIndex;
    if (daysAgo <= 0) daysAgo += 7; // Wrap to previous week
    
    const targetDate = new Date(now);
    targetDate.setDate(targetDate.getDate() - daysAgo);
    
    const date = `${targetDate.getDate()}-${targetDate.toLocaleString("en-US", { month: "short", timeZone: "Asia/Kolkata" })}-${targetDate.getFullYear()}`;
    return { date, day: dayName };
  };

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

  // Show welcome message once (first time visitor)
  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem("ru_mess_welcome_seen");
    if (!hasSeenWelcome) {
      setShowWelcome(true);
      localStorage.setItem("ru_mess_welcome_seen", "true");
    }
  }, []);

  // Load submitted meals from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined" || !now) return;
    
    const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const currentDay = selectedDay || DAY_NAMES[now.getDay()];
    
    const submitted = new Set<string>();
    const today = new Date().toDateString();
    
    // Check all possible meals for current day
    MEAL_SLOTS.forEach(slot => {
      const key = `ru_feedback_${slot.key}_${currentDay}`;
      const submittedDate = localStorage.getItem(`${key}_date`);
      
      if (localStorage.getItem(key) && submittedDate === today) {
        submitted.add(`${slot.key}_${currentDay}`);
      } else if (submittedDate !== today) {
        // Clean old data
        localStorage.removeItem(key);
        localStorage.removeItem(`${key}_date`);
      }
    });
    
    setSubmittedMeals(submitted);
  }, [now, selectedDay]);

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

                        {/* ── Feedback button ── */}
                        <button
                          onClick={() => { 
                            // Don't open if already submitted
                            if (isFeedbackSubmitted(key, viewingDay)) {
                              return;
                            }
                            
                            if (!isMealAllowed(key, viewingDay)) {
                              alert(`Feedback for ${label} can only be given after ${time.split(' - ')[0]}`);
                              return;
                            }
                            
                            setFeedbackSlot(key); 
                            setFeedbackText("");
                            setFeedbackError(""); 
                          }}
                          disabled={!isMealAllowed(key, viewingDay) || isFeedbackSubmitted(key, viewingDay)}
                          className={`mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-border/50 text-xs font-bold transition-all ${
                            isFeedbackSubmitted(key, viewingDay)
                              ? 'bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800 cursor-default'
                              : isMealAllowed(key, viewingDay) 
                                ? 'bg-card/60 text-muted-foreground hover:text-foreground hover:bg-muted/40 active:scale-95' 
                                : 'bg-muted/20 text-muted-foreground/40 cursor-not-allowed'
                          }`}
                        >
                          {isFeedbackSubmitted(key, viewingDay) ? (
                            <>
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                <polyline points="22 4 12 14.01 9 11.01"/>
                              </svg>
                              Feedback Submitted
                            </>
                          ) : (
                            <>
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                              </svg>
                              Give Feedback
                            </>
                          )}
                        </button>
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
      <div className="mt-6 flex flex-col items-center gap-4 w-full px-4">

        {/* Campaign Banner */}
        <div className="flex flex-col items-center justify-center pb-2">
          <span className="text-sm font-bold text-muted-foreground tracking-widest">VOTE FOR</span>
          <span className="text-2xl font-black text-primary uppercase tracking-wider mt-1 mb-1 drop-shadow-sm">GARVIT GANDHI</span>
          <span className="text-xs font-bold text-foreground uppercase tracking-widest">Mess Representative</span>
        </div>

        {/* Proposal Button */}
        <button
          onClick={() => setShowProposal(true)}
          className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 active:scale-95 transition-all shadow-lg flex items-center gap-2"
        >
          <Sparkles className="h-4 w-4" />
          Click to See Representative Proposal
        </button>

      </div>



      <style>{`
        .shiny-footer {
          background-image: linear-gradient(90deg,
            hsl(345,100%,40%) 0%,
            #f59e0b 40%,
            hsl(345,100%,55%) 60%,
            hsl(345,100%,40%) 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine 2.5s linear infinite;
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

      {/* ── Feedback modal ── */}
      {feedbackSlot && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-4"
          onClick={() => { 
            if (!feedbackLoading) { 
              setFeedbackSlot(null); 
              setFeedbackRating(""); 
              setFeedbackText(""); 
              setFeedbackDone(false); 
              setFeedbackError(""); 
            } 
          }}
        >
          <div
            className="w-full max-w-sm bg-card rounded-3xl overflow-hidden mb-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-5 pt-5 pb-5 space-y-4">

              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-foreground capitalize">
                  {feedbackSlot} Feedback
                </h3>
                {!feedbackDone && (
                  <button
                    onClick={() => { 
                      setFeedbackSlot(null); 
                      setFeedbackRating(""); 
                      setFeedbackText(""); 
                      setFeedbackDone(false); 
                      setFeedbackError(""); 
                    }}
                    disabled={feedbackLoading}
                    className="p-1.5 rounded-xl bg-muted/50 text-muted-foreground hover:bg-muted transition-colors disabled:opacity-40"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                )}
              </div>



              {feedbackDone ? (
                /* ── Success state ── */
                <div className="flex flex-col items-center gap-2 py-4">
                  <span className="text-3xl">🎉</span>
                  <p className="text-sm font-bold text-primary">Thanks for your feedback!</p>
                  <button
                    onClick={() => { setFeedbackSlot(null); setFeedbackRating(""); setFeedbackText(""); setFeedbackDone(false); setFeedbackError(""); }}
                    className="mt-1 text-xs text-muted-foreground underline underline-offset-2"
                  >Close</button>
                </div>
              ) : (
                <>
                  {/* Rating options */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">How was it?</span>
                    <div className="flex gap-2">
                      {[
                        { label: "Worst",     emoji: "🤢", color: "border-red-400/60 bg-red-50 text-red-500 dark:bg-red-950/30" },
                        { label: "Good",      emoji: "😊", color: "border-green-400/60 bg-green-50 text-green-600 dark:bg-green-950/30" },
                        { label: "Excellent", emoji: "🤩", color: "border-amber-400/60 bg-amber-50 text-amber-500 dark:bg-amber-950/30" },
                      ].map(opt => (
                        <button
                          key={opt.label}
                          type="button"
                          disabled={feedbackLoading}
                          onClick={() => setFeedbackRating(opt.label)}
                          className={`flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl border-2 text-xs font-bold transition-all active:scale-95 ${
                            feedbackRating === opt.label
                              ? `${opt.color} scale-[1.03] shadow-sm border-current`
                              : "border-border/50 bg-card text-foreground/60 hover:border-border"
                          }`}
                        >
                          <span className="text-lg leading-none">{opt.emoji}</span>
                          <span>{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Comment — optional, max 200 */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Comment <span className="normal-case font-medium">(optional)</span>
                    </span>
                    <textarea
                      value={feedbackText}
                      onChange={e => setFeedbackText(e.target.value.slice(0, 200))}
                      disabled={feedbackLoading}
                      rows={3}
                      maxLength={200}
                      placeholder={`Any suggestions for ${feedbackSlot}?`}
                      className="w-full rounded-xl border border-border/60 bg-muted/30 px-3 py-2.5 text-xs font-medium text-foreground placeholder:text-muted-foreground/60 resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all"
                    />
                    {feedbackText.length > 0 && (
                      <div className="text-right text-[10px] text-muted-foreground -mt-1">
                        {feedbackText.length}/200
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setFeedbackSlot(null); setFeedbackRating(""); setFeedbackText(""); setFeedbackError(""); }}
                      disabled={feedbackLoading}
                      className="flex-1 h-10 rounded-xl border border-border/60 text-xs font-bold text-muted-foreground hover:bg-muted/40 transition-colors disabled:opacity-40"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={async () => {
                        if (feedbackLoading || !feedbackRating) return;
                        
                        // 1. IMMEDIATELY mark as submitted + show thank you
                        markFeedbackSubmitted(feedbackSlot!, viewingDay);
                        setFeedbackDone(true);
                        
                        // 2. Auto-close after 2 seconds
                        setTimeout(() => {
                          setFeedbackSlot(null);
                          setFeedbackRating("");
                          setFeedbackText("");
                          setFeedbackDone(false);
                          setFeedbackError("");
                        }, 2000);
                        
                        // 3. Quietly save in background - user doesn't see any error
                        try {
                          const { date, day } = getDateForDay(viewingDay);
                          await fetch("https://script.google.com/macros/s/AKfycbzofqH0eMbn1uo0la9h8AxXi3dZwOGVgZVTVQeCEMtiQSJNsam04ooebksWbsGrxD_y/exec", {
                            method: "POST",
                            headers: { "Content-Type": "text/plain" },
                            body: JSON.stringify({
                              meal:     feedbackSlot,
                              rating:   feedbackRating,
                              comment:  feedbackText.trim(),
                              deviceId: getDeviceId(),
                              date,
                              day,
                            }),
                          });
                        } catch {
                          // Silently fail - user already saw success
                        }
                      }}
                      disabled={!feedbackRating}
                      className="flex-1 h-10 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 flex items-center justify-center gap-1.5"
                    >
                      Submit
                    </button>
                  </div>
                </>
              )}

            </div>
          </div>
        </div>
      )}

      {showWelcome && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center backdrop-blur-sm bg-black/30 p-4"
          onClick={() => setShowWelcome(false)}
        >
          <div
            className="w-full max-w-xs bg-card/95 backdrop-blur-xl rounded-2xl shadow-xl border border-border/40 p-6 space-y-4"
            onClick={e => e.stopPropagation()}
          >
            {/* Message */}
            <div className="text-center space-y-2">
              <p className="text-base font-bold text-foreground">
                We Listen to You 👂
              </p>
              <p className="text-sm text-muted-foreground">
                Give your feedback
              </p>
              <p className="text-xs text-muted-foreground/70">
                (Feedback opens during meal timings)
              </p>
            </div>

            {/* OK Button */}
            <button
              onClick={() => setShowWelcome(false)}
              className="w-full h-10 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors active:scale-95"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* ── Proposal Modal ── */}
      {showProposal && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setShowProposal(false)}
        >
          <div
            className="w-full max-w-md bg-card rounded-3xl overflow-hidden shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Header with Close Button */}
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-5 flex items-center justify-between border-b border-border/40">
              <h3 className="font-extrabold text-lg text-foreground flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Representative Proposal
              </h3>
              <button
                onClick={() => setShowProposal(false)}
                className="p-2 rounded-xl hover:bg-muted/60 transition-colors text-muted-foreground hover:text-foreground"
                aria-label="Close"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Proposal Content */}
            <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/30 p-4">
                <h4 className="font-bold text-sm text-foreground mb-3 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  Starting Proposal
                </h4>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5">
                    <span className="text-primary mt-0.5 font-bold text-xs">1.</span>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-foreground mb-0.5">Daily Milk at Night</p>
                      <p className="text-[11px] text-muted-foreground leading-snug">
                        Milk will be provided at night daily for specific hours. Never spend a penny on milk at night.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-primary mt-0.5 font-bold text-xs">2.</span>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-foreground mb-0.5">Make Your Favorite Meal Featured</p>
                      <p className="text-[11px] text-muted-foreground leading-snug">
                        Be part of the process of making the mess menu. Your favorite dishes can be featured.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-primary mt-0.5 font-bold text-xs">3.</span>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-foreground mb-0.5">Adding Variety to Food</p>
                      <p className="text-[11px] text-muted-foreground leading-snug">
                        Variety is a must so that food never feels repetitive.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setShowProposal(false)}
                className="w-full h-11 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors active:scale-95"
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
