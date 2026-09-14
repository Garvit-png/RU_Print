"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Coffee,
  Soup,
  Croissant,
  Utensils,
  ChevronDown,
  Sparkles,
  Settings,
  X,
  Lock,
  Save,
  Plus,
  Trash2,
  Mail,
  AlertTriangle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Dynamic PIN based on current time (e.g., "2130" for 9:30 PM)
const getDynamicPIN = () => {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return hours + minutes; // Format: "HHMM" in 24-hour format
};

const GH_TOKEN  = process.env.NEXT_PUBLIC_GITHUB_TOKEN ?? "";
const GH_REPO   = process.env.NEXT_PUBLIC_GITHUB_REPO  ?? "Garvit-png/RU_Print";
const GH_PATH   = "frontend/src/components/MessMenu.tsx";
const GH_BRANCH = "main";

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
      "Tea (D)"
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

  // ── Settings panel state ──────────────────────────────────────────────────
  type SettingsView = "closed" | "pin" | "open";
  const [settingsView, setSettingsView]   = useState<SettingsView>("closed");
  const [pin, setPin]                     = useState("");
  const [pinError, setPinError]           = useState(false);
  const [isFakeLogin, setIsFakeLogin]     = useState(false); // Track if it's fake login attempt
  const [editSlot, setEditSlot]           = useState<string>("breakfast");
  const [editItems, setEditItems]         = useState<string[]>([]);
  const [saveStatus, setSaveStatus]       = useState<"idle"|"saving"|"ok"|"err">("idle");
  const [saveMsg, setSaveMsg]             = useState("");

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

  // Disable console and developer tools detection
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

    // Disable console
    if (typeof window !== 'undefined') {
      // Clear console periodically
      const clearConsoleInterval = setInterval(() => {
        console.clear();
      }, 1000);

      // Override console methods
      const noop = () => {};
      ['log', 'debug', 'info', 'warn', 'error'].forEach((method) => {
        (console as any)[method] = noop;
      });

      document.addEventListener('contextmenu', handleContextMenu);
      document.addEventListener('keydown', handleKeyDown);

      return () => {
        clearInterval(clearConsoleInterval);
        document.removeEventListener('contextmenu', handleContextMenu);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }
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

  // Today's actual day name (for edit restriction)
  const todayDayName = dateOptions[0]?.day ?? "Monday";
  // Currently viewed day
  const viewingDay = selectedDay || todayDayName;
  const menuForDay = MENU[viewingDay] ?? null;
  const isViewingToday = viewingDay === todayDayName;

  // ── Settings helpers ─────────────────────────────────────────────────────
  const openSettings = (slot: string) => {
    setEditSlot(slot);
    setEditItems([...(MENU[todayDayName]?.[slot] ?? [])]);
    setSaveStatus("idle");
    setSaveMsg("");
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // If it's fake login, always show error
    if (isFakeLogin) {
      setPinError(true);
      setPin("");
      return;
    }
    
    // Real admin login - check dynamic PIN
    const currentPIN = getDynamicPIN();
    if (pin === currentPIN) {
      setPinError(false);
      setPin("");
      setSettingsView("open");
      openSettings("breakfast");
    } else {
      setPinError(true);
      setPin("");
    }
  };

  const handleSlotChange = (slot: string) => {
    openSettings(slot);
  };

  const handleSaveToGitHub = async () => {
    setSaveStatus("saving");
    setSaveMsg("");

    // Build updated MENU object string — we patch the one slot being edited
    const updatedMenu: typeof MENU = JSON.parse(JSON.stringify(MENU));
    updatedMenu[todayDayName][editSlot] = editItems.filter(i => i.trim() !== "");

    try {
      // 1. Get current file SHA
      const getRes = await fetch(
        `https://api.github.com/repos/${GH_REPO}/contents/${GH_PATH}?ref=${GH_BRANCH}`,
        { headers: { Authorization: `Bearer ${GH_TOKEN}`, Accept: "application/vnd.github+json" } }
      );
      if (!getRes.ok) throw new Error("Could not fetch file from GitHub.");
      const fileData = await getRes.json();

      // 2. Decode current content, replace MENU block
      const currentContent: string = decodeURIComponent(escape(atob(fileData.content.replace(/\n/g, ""))));
      const menuStr = `const MENU: Record<string, Record<string, string[]>> = ${JSON.stringify(updatedMenu, null, 2)};`;
      const newContent = currentContent.replace(
        /const MENU: Record<string, Record<string, string\[\]>> = \{[\s\S]*?\n\};/,
        menuStr
      );

      // 3. Commit
      const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
      const putRes = await fetch(
        `https://api.github.com/repos/${GH_REPO}/contents/${GH_PATH}`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${GH_TOKEN}`, Accept: "application/vnd.github+json", "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `menu: update ${todayDayName} ${editSlot} — ${today}`,
            content: btoa(unescape(encodeURIComponent(newContent))),
            sha: fileData.sha,
            branch: GH_BRANCH,
          }),
        }
      );
      if (!putRes.ok) {
        const err = await putRes.json();
        throw new Error(err.message ?? "GitHub commit failed.");
      }
      setSaveStatus("ok");
      setSaveMsg("Saved! Vercel will redeploy in ~30s.");
      // Patch local MENU too so UI updates instantly
      MENU[todayDayName][editSlot] = [...editItems.filter(i => i.trim() !== "")];
    } catch (err: any) {
      setSaveStatus("err");
      setSaveMsg(err.message ?? "Save failed.");
    }
  };

  const closeSettings = () => {
    setSettingsView("closed");
    setPin("");
    setPinError(false);
    setSaveStatus("idle");
    setIsFakeLogin(false);
  };

  // Show skeleton while hydrating — avoids blank/loading screen on first render
  if (!now) return (
    <div className="min-h-screen w-full bg-mesh-light dark:bg-mesh-dark flex flex-col items-center pt-10 gap-4 px-4">
      <div className="w-full max-w-md space-y-4">
        <div className="h-8 w-48 rounded-2xl bg-white/30 dark:bg-white/10 animate-pulse" />
        {[1,2,3,4].map(i => (
          <div key={i} className="h-20 w-full rounded-3xl bg-white/20 dark:bg-white/5 animate-pulse" />
        ))}
      </div>
    </div>
  );
  return (
    <div className="min-h-screen w-full bg-mesh-light dark:bg-mesh-dark text-foreground flex flex-col items-center justify-start pb-16 relative overflow-hidden">

      {/* ── Floating background orbs ── */}
      <div className="orb w-72 h-72 bg-primary/30 dark:bg-primary/20 top-[-60px] left-[-60px]" style={{ animationDelay: "0s" }} />
      <div className="orb w-56 h-56 bg-orange-300/40 dark:bg-orange-800/25 top-[30%] right-[-40px]" style={{ animationDelay: "3s" }} />
      <div className="orb w-64 h-64 bg-amber-200/50 dark:bg-amber-900/20 bottom-[10%] left-[-30px]" style={{ animationDelay: "5s" }} />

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
                {isViewingToday ? (
                  <span className="flex items-center gap-2">
                    Today
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/15 text-primary uppercase tracking-wider">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                      Live
                    </span>
                  </span>
                ) : viewingDay}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {!isViewingToday && (
                <button
                  onClick={() => setSelectedDay(todayDayName)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold glass dark:glass-dark text-primary hover:bg-primary/10 transition-all active:scale-95"
                >
                  Today
                </button>
              )}
              <button
                onClick={() => setShowMessage(true)}
                className="p-2.5 rounded-2xl glass dark:glass-dark text-destructive hover:bg-destructive/10 transition-all hover:scale-105 active:scale-95 flex items-center justify-center relative shadow-sm"
                aria-label="Important Message"
              >
                <Mail className="h-4.5 w-4.5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive border-2 border-white/60 dark:border-white/20 animate-pulse" />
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
              const isActive = isViewingToday && activeMealSlot === key;
              const items = menuForDay[key] ?? [];

              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.07, duration: 0.35, ease: "easeOut" }}
                  className={`rounded-3xl overflow-hidden shadow-lg transition-all duration-200 ${
                    isActive
                      ? "shadow-primary/20 ring-1 ring-primary/30"
                      : "shadow-black/5"
                  } glass dark:glass-dark`}
                >
                  {/* Active meal glow strip */}
                  {isActive && (
                    <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-70" />
                  )}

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
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-sm">{label}</h4>
                          {isActive && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-primary/15 text-primary uppercase tracking-wider">Now</span>
                          )}
                        </div>
                        <span className="text-[11px] text-foreground/50">{time}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold text-foreground/40">{items.length} items</span>
                      <ChevronDown
                        className={`h-4 w-4 text-foreground/40 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </div>
                  </div>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/20 dark:border-white/8 bg-white/10 dark:bg-white/5 px-4 py-3">
                          <div className="grid grid-cols-2 gap-1.5">
                            {items.map((item, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.04, duration: 0.2 }}
                                className="flex items-center gap-1.5 bg-white/30 dark:bg-white/8 rounded-xl px-2.5 py-1.5"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 opacity-80" />
                                <span className="text-[11px] font-semibold text-foreground/85 leading-tight">{item}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="mt-4 text-[11px] font-semibold text-foreground/40 tracking-wide text-center relative z-10">
        Made with ❤️ by Garvit Gandhi
      </div>

      {/* ── Hidden Admin Dot (Real Access) ── */}
      <button
        onClick={() => { setSettingsView("pin"); setPinError(false); setPin(""); setIsFakeLogin(false); }}
        className="fixed top-3 right-3 z-50 h-2 w-2 rounded-full bg-transparent"
        aria-label="Admin Access"
      />

      {/* ── Message overlay ── */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-md p-4"
            onClick={() => setShowMessage(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                y: 0,
                boxShadow: [
                  "0px 0px 0px 0px rgba(204, 0, 51, 0)",
                  "0px 0px 60px 20px rgba(204, 0, 51, 0.35)",
                  "0px 25px 50px -12px rgba(0, 0, 0, 0.3)"
                ]
              }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ 
                default: { type: "spring", damping: 25, stiffness: 300 },
                boxShadow: { duration: 1.2, ease: "easeOut", delay: 0.1 }
              }}
              className="w-full max-w-sm glass-strong dark:glass rounded-3xl overflow-hidden relative border border-destructive/30"
              onClick={e => e.stopPropagation()}
            >
              <div className="bg-destructive/10 p-6 flex flex-col items-center justify-center gap-3">
                <div className="p-4 bg-destructive/20 rounded-full text-destructive animate-bounce">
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
                  className="w-full h-12 rounded-2xl bg-destructive text-white font-bold text-sm hover:bg-destructive/90 transition-colors active:scale-[0.98]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Fake Settings gear (fixed bottom-right) ── */}
      <button
        onClick={() => { 
          setSettingsView("pin"); 
          setPinError(false); 
          setPin(""); 
          setIsFakeLogin(true);
        }}
        className="fixed bottom-5 right-5 z-40 h-11 w-11 flex items-center justify-center rounded-full glass dark:glass-dark shadow-lg shadow-black/10 text-foreground/50 hover:text-primary hover:scale-110 transition-all active:scale-95"
        aria-label="Settings"
      >
        <Settings className="h-5 w-5" />
      </button>

      {/* ── Settings overlay ── */}
      {settingsView !== "closed" && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-md"
          onClick={closeSettings}
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="w-full max-w-md glass-strong dark:glass rounded-t-3xl overflow-hidden flex flex-col border-t border-x border-white/30 dark:border-white/10"
            style={{ maxHeight: "calc(100dvh - 60px)" }}
            onClick={e => e.stopPropagation()}
          >
            {/* Panel header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/20 dark:border-white/8 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-xl bg-primary/15">
                  <Settings className="h-4 w-4 text-primary" />
                </div>
                <p className="text-sm font-bold">
                  {settingsView === "pin" ? "Menu Settings" : `Today — ${todayDayName}`}
                </p>
              </div>
              <button onClick={closeSettings} className="p-1.5 rounded-xl text-foreground/40 hover:text-foreground hover:bg-white/20 dark:hover:bg-white/10 transition-colors">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* PIN screen */}
            {settingsView === "pin" && (
              <form onSubmit={handlePinSubmit} className="p-5 space-y-4 pb-8">
                <div className="flex flex-col items-center gap-2 py-2">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Lock className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-sm font-semibold">Enter PIN</p>
                  <p className="text-xs text-foreground/50 text-center">4-digit PIN required to edit menu.</p>
                </div>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="• • • •"
                  value={pin}
                  onChange={e => { setPin(e.target.value.replace(/\D/g,"").slice(0,4)); setPinError(false); }}
                  className="w-full h-12 text-center text-2xl tracking-[0.6em] font-mono rounded-2xl bg-white/30 dark:bg-white/10 border border-white/40 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                {pinError && (
                  <p className="text-xs text-destructive text-center">Incorrect PIN. Try again.</p>
                )}
                <button type="submit" className="w-full h-11 rounded-2xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors active:scale-[0.98]">
                  Unlock
                </button>
              </form>
            )}

            {/* Edit screen */}
            {settingsView === "open" && (
              <div className="flex flex-col flex-1 overflow-hidden">
                <div className="px-5 pt-4 pb-3 space-y-3 shrink-0 border-b border-white/20 dark:border-white/8">
                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    {["breakfast","lunch","snacks","dinner"].map(slot => (
                      <button
                        key={slot}
                        onClick={() => handleSlotChange(slot)}
                        className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
                          editSlot === slot
                            ? "bg-primary text-white shadow-md shadow-primary/30"
                            : "bg-white/30 dark:bg-white/10 text-foreground/60 hover:text-foreground"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-3 space-y-2">
                  <p className="text-[11px] font-semibold text-foreground/50 uppercase tracking-wider mb-1">
                    {todayDayName} — {editSlot} items
                  </p>
                  {editItems.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        value={item}
                        onChange={e => {
                          const updated = [...editItems];
                          updated[idx] = e.target.value;
                          setEditItems(updated);
                        }}
                        className="flex-1 h-9 px-3 rounded-xl bg-white/30 dark:bg-white/10 border border-white/30 dark:border-white/10 text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 text-foreground"
                      />
                      <button
                        onClick={() => setEditItems(editItems.filter((_, i) => i !== idx))}
                        className="p-1.5 rounded-lg text-foreground/40 hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => setEditItems([...editItems, ""])}
                    className="flex items-center gap-1.5 text-xs text-primary font-semibold mt-1 px-1 py-1.5"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add item
                  </button>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-white/20 dark:border-white/8 shrink-0 space-y-2">
                  {saveMsg && (
                    <p className={`text-xs text-center font-medium ${saveStatus === "ok" ? "text-emerald-500" : "text-destructive"}`}>
                      {saveMsg}
                    </p>
                  )}
                  <button
                    onClick={handleSaveToGitHub}
                    disabled={saveStatus === "saving"}
                    className="w-full h-11 rounded-2xl bg-primary text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60 hover:bg-primary/90 transition-colors active:scale-[0.98]"
                  >
                    {saveStatus === "saving" ? (
                      <><span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" /> Saving to GitHub…</>
                    ) : (
                      <><Save className="h-4 w-4" /> Save &amp; Deploy</>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
