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
  Settings,
  CheckCircle2,
  X as XIcon,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableCell,
  TableRow,
} from "@/components/ui/table";


// ─── Preference Questions ─────────────────────────────────────────────
const PREFERENCE_QUESTIONS: Array<{ id: string; question: string }> = [
  // Questions removed for now
];

// ─── Mess Menu Data (Week: Latest Update) ─────────────────────
const MENU: Record<string, Record<string, string[]>> = {
  "Monday": {
    "breakfast": [
      "Mix Fruit",
      "Masala Oats",
      "Chocos",
      "Kanda-Sev Poha",
      "Hara Chutney",
      "Hot Milk",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Curd",
      "Green Salad",
      "Cholar Dal Coconut",
      "Bhandare Ke Aloo",
      "Vonkai Pacchadi",
      "Steamed Rice",
      "Poori",
      "Kesari Halwa"
    ],
    "snacks": [
      "Veg Pizza",
      "Ketchup",
      "Hot Coffee",
      "Tea (D)"
    ],
    "dinner": [
      "Cucumber Salad",
      "Arhar Dal Lassoni",
      "Matar Mushroom Makhana",
      "Andhra Aloo",
      "Rice",
      "Chapati"
    ]
  },
  "Tuesday": {
    "breakfast": [
      "Watermelon",
      "Sandwich",
      "Muesli",
      "Veg Upma",
      "Coconut Chutney",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Curd",
      "Cucumber-Carrot Salad",
      "Paneer Do-Pyaza",
      "Lal Malka Dal Tarka",
      "Ghee Rice",
      "Chapati"
    ],
    "snacks": [
      "Samosa",
      "Chutney",
      "Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Green Salad",
      "Chole Amritsari",
      "Menthi Aloo Fry",
      "Carrot-Beetroot Poriyal",
      "Ghee Rice",
      "Chapati",
      "Ice Cream"
    ]
  },
  "Wednesday": {
    "breakfast": [
      "Banana",
      "Dalia",
      "Cornflakes",
      "Pav",
      "Bhaji",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Cucumber-Carrot Raita",
      "Pickle Onion",
      "Lasoon Ki Theekhi Chutney",
      "Dhaba Dal",
      "Baingan-Aloo Ka Salan",
      "Veg Masala Rice",
      "Chapati",
      "Coconut Ladoo"
    ],
    "snacks": [
      "Bread Pakora",
      "Sonth Ki Chutney",
      "Cold Coffee",
      "Tea (D)"
    ],
    "dinner": [
      "Cucumber Salad",
      "Panchratna Dal",
      "Gobi Capsicum Aloo Masaledar",
      "Pappu Charu",
      "Rice",
      "Chapati"
    ]
  },
  "Thursday": {
    "breakfast": [
      "Watermelon",
      "Masala Oats",
      "Chocos",
      "Sada Paratha",
      "Desi Chana Ki Sabzi",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Curd",
      "Green Salad",
      "Sindhi Kadhi",
      "Dum Aloo",
      "Onion Pacchadi",
      "Rice",
      "Chapati"
    ],
    "snacks": [
      "French Fries",
      "Ketchup",
      "Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Chana Sprout with Tofu Salad",
      "Chana Dal Palak",
      "Cabbage Matar",
      "Plain Rice",
      "Chapati",
      "Pastry"
    ]
  },
  "Friday": {
    "breakfast": [
      "Mix Fruit",
      "Dalia",
      "Muesli",
      "Idli",
      "Sambar & Chutney",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Curd",
      "Cucumber Salad",
      "Dal Makhni",
      "Mix Veg",
      "Sambar",
      "Plain Rice",
      "Chapati",
      "Rice Kheer"
    ],
    "snacks": [
      "Potato Peanut Chat",
      "Sev & Chutney",
      "Cold Coffee",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Green Salad",
      "Palak Paneer",
      "Dal Makhani",
      "Podi Coconut Beans",
      "Jeera Rice",
      "Chapati"
    ]
  },
  "Saturday": {
    "breakfast": [
      "Watermelon",
      "Chana Sprout with Tofu",
      "Cornflakes",
      "Aloo-Pyaaz Paratha",
      "Curd & Pickle",
      "Hot Milk (D)",
      "Cold Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Curd",
      "Cucumber-Carrot Salad",
      "Chole Masale",
      "Cabbage Peas Tamatar",
      "Rasam",
      "Butter Rice",
      "Bhature"
    ],
    "snacks": [
      "Aloo Matar Puff",
      "Ketchup",
      "Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Cucumber Salad",
      "Soya Chaap",
      "Dal Bukhara",
      "Dondakai Koora",
      "Ghee Rice",
      "Chapati",
      "Kesar Jalebi"
    ]
  },
  "Sunday": {
    "breakfast": [
      "Banana",
      "Aloo Toast",
      "Chocos",
      "Pan Cake",
      "Cold/Hot Milk (D)",
      "Tea (D)",
      "Coffee Powder",
      "Bread/Butter/Jam"
    ],
    "lunch": [
      "Curd",
      "Mix Pasta Salad",
      "Sabz Kitchidi",
      "Jeera Aloo",
      "Tamata Pacchadi",
      "Roti"
    ],
    "snacks": [
      "Gol-Gappe",
      "Khatta Paani",
      "Cold Coffee",
      "Tea (D)",
      "Coffee Powder"
    ],
    "dinner": [
      "Pickle Onion",
      "Palak Dal",
      "Capsicum Aloo Dry",
      "Cabbage Coconut",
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

// ─── Admin Menu Editor Component ─────────────────────────────────────────────
const WEEK_DAYS_LIST = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MEAL_KEYS = ["breakfast", "lunch", "snacks", "dinner"];

function AdminMenuEditor({ token, onClose }: { token: string; onClose: () => void }) {
  const [selectedDay, setSelectedDay] = useState(WEEK_DAYS_LIST[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1]);
  const [selectedMeal, setSelectedMeal] = useState("lunch");
  const [items, setItems] = useState<string[]>([]);
  const [newItem, setNewItem] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // Load existing menu when day/meal changes
  useEffect(() => {
    const loadMenu = async () => {
      setLoading(true);
      setError("");
      try {
        // First check Redis override
        const res = await fetch(`/api/admin/update-menu?day=${selectedDay}&meal=${selectedMeal}`);
        const data = await res.json();
        if (data.success && data.items) {
          setItems(data.items);
        } else {
          // Fall back to default MENU
          setItems(MENU[selectedDay]?.[selectedMeal] ?? []);
        }
      } catch {
        setItems(MENU[selectedDay]?.[selectedMeal] ?? []);
      } finally {
        setLoading(false);
      }
    };
    loadMenu();
    setSaved(false);
  }, [selectedDay, selectedMeal]);

  const addItem = () => {
    const trimmed = newItem.trim();
    if (!trimmed) return;
    setItems(prev => [...prev, trimmed]);
    setNewItem("");
  };

  const removeItem = (index: number) => {
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    setItems(prev => {
      const arr = [...prev];
      const swapIndex = direction === 'up' ? index - 1 : index + 1;
      if (swapIndex < 0 || swapIndex >= arr.length) return arr;
      [arr[index], arr[swapIndex]] = [arr[swapIndex], arr[index]];
      return arr;
    });
  };

  const saveMenu = async () => {
    setSaving(true);
    setError("");
    try {
      const res = await fetch('/api/admin/update-menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, day: selectedDay, meal: selectedMeal, items }),
      });
      const data = await res.json();
      if (data.success) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } else {
        setError(data.message || 'Save failed');
      }
    } catch {
      setError('Network error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Success Banner */}
      <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl p-3 text-center">
        <p className="text-xs font-semibold text-green-600 dark:text-green-400">✓ Admin Access Granted</p>
      </div>

      {/* Day Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Day</label>
        <div className="flex flex-wrap gap-1.5">
          {WEEK_DAYS_LIST.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                selectedDay === day
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/60 text-muted-foreground hover:bg-muted'
              }`}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>
      </div>

      {/* Meal Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Meal</label>
        <div className="flex gap-1.5">
          {MEAL_KEYS.map(meal => (
            <button
              key={meal}
              onClick={() => setSelectedMeal(meal)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors ${
                selectedMeal === meal
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/60 text-muted-foreground hover:bg-muted'
              }`}
            >
              {meal}
            </button>
          ))}
        </div>
      </div>

      {/* Items List */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Items {loading && <span className="text-primary">Loading...</span>}
        </label>
        <div className="max-h-48 overflow-y-auto space-y-1 bg-muted/20 rounded-xl p-2">
          {items.length === 0 && !loading && (
            <p className="text-xs text-muted-foreground text-center py-4">No items. Add below.</p>
          )}
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-1.5 bg-card rounded-lg px-2.5 py-1.5">
              <span className="flex-1 text-xs text-foreground">{item}</span>
              <div className="flex gap-0.5">
                <button onClick={() => moveItem(i, 'up')} className="p-0.5 text-muted-foreground hover:text-foreground" disabled={i === 0}>↑</button>
                <button onClick={() => moveItem(i, 'down')} className="p-0.5 text-muted-foreground hover:text-foreground" disabled={i === items.length - 1}>↓</button>
                <button onClick={() => removeItem(i)} className="p-0.5 text-destructive hover:text-destructive/80">✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Item */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newItem}
          onChange={e => setNewItem(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addItem()}
          placeholder="Add item..."
          className="flex-1 h-10 px-3 rounded-xl bg-muted/40 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={addItem}
          className="h-10 px-4 rounded-xl bg-primary/20 text-primary font-bold text-sm hover:bg-primary/30 transition-colors"
        >
          + Add
        </button>
      </div>

      {error && <p className="text-xs text-destructive text-center">{error}</p>}

      {/* Save & Close */}
      <div className="flex gap-2">
        <button
          onClick={onClose}
          className="flex-1 h-11 rounded-xl bg-muted/60 text-foreground font-bold text-sm hover:bg-muted/80 transition-colors"
        >
          Close
        </button>
        <button
          onClick={saveMenu}
          disabled={saving}
          className={`flex-1 h-11 rounded-xl font-bold text-sm transition-colors ${
            saved
              ? 'bg-green-500 text-white'
              : 'bg-primary text-primary-foreground hover:bg-primary/90'
          } disabled:opacity-50`}
        >
          {saving ? 'Saving...' : saved ? '✓ Saved!' : 'Save Menu'}
        </button>
      </div>
    </div>
  );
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
  
  // Preferences state
  const [showPreferences, setShowPreferences] = useState(false);
  const [preferenceResponses, setPreferenceResponses] = useState<Record<string, 'yes' | 'no'>>({});
  const [preferenceStats, setPreferenceStats] = useState<Record<string, {total: number; yesCount: number; noCount: number}>>({});
  const [loadingStats, setLoadingStats] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [submittedMeals, setSubmittedMeals] = useState<Set<string>>(new Set());
  const [showNote, setShowNote] = useState(false);
  const [timeLeft, setTimeLeft] = useState<string>("");
  
  // Admin states
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminStep, setAdminStep] = useState<'passcode' | 'email' | 'otp' | 'name' | 'editor'>('passcode');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminOTP, setAdminOTP] = useState('');
  const [adminToken, setAdminToken] = useState('');
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [adminName, setAdminName] = useState('');

  // 20-tap counter for device management
  const [tapCount, setTapCount] = useState(0);
  const [lastTapTime, setLastTapTime] = useState(0);
  const [showDeviceManager, setShowDeviceManager] = useState(false);
  const [adminDevices, setAdminDevices] = useState<Array<{deviceId: string; deviceName: string; addedAt: string}>>([]);

  // Admin device state - persisted in localStorage
  const [isAdminDevice, setIsAdminDevice] = useState(false);
  const [adminDeviceName, setAdminDeviceName] = useState('');

  // Menu Suggestion states (Admin-only feature)
  const [showSuggestionModal, setShowSuggestionModal] = useState(false);
  const [selectedMealType, setSelectedMealType] = useState<string | null>(null);
  const [suggestionInputs, setSuggestionInputs] = useState<string[]>(["", "", "", "", ""]);
  const [suggestionSubmitted, setSuggestionSubmitted] = useState(false);

  // ── localStorage helpers for menu suggestions ──
  const saveSuggestions = (mealType: string, dishes: string[]): void => {
    if (typeof window === "undefined") return;
    try {
      const key = `ru_menu_suggestions_${mealType}`;
      localStorage.setItem(key, JSON.stringify(dishes));
    } catch (error) {
      console.error("Failed to save suggestions:", error);
    }
  };

  const getSuggestions = (mealType: string): string[] => {
    if (typeof window === "undefined") return [];
    try {
      const key = `ru_menu_suggestions_${mealType}`;
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Failed to load suggestions:", error);
      return [];
    }
  };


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

  // ── Admin: Open modal - skip if already verified device ──
  const handleAdminModalOpen = async () => {
    setShowMessage(false);
    // If already verified admin device, go straight to editor
    if (isAdminDevice && adminToken) {
      setShowAdminModal(true);
      setAdminStep('editor');
      return;
    }
    setShowAdminModal(true);
    setAdminStep('passcode');
    setAdminPasscode('');
    setAdminError('');
  };

  // ── Admin: Verify Passcode then send OTP ──
  const handleVerifyPasscode = async () => {
    if (!adminPasscode) { setAdminError('Enter passcode'); return; }
    setAdminLoading(true);
    setAdminError('');
    try {
      const res = await fetch('/api/admin/verify-passcode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: adminPasscode }),
      });
      const data = await res.json();
      if (data.success) {
        // Passcode correct - now send OTP
        setAdminStep('email');
        await sendOTPInternal();
      } else {
        setAdminError(data.message || 'Incorrect passcode');
      }
    } catch {
      setAdminError('Network error');
    } finally {
      setAdminLoading(false);
    }
  };

  // ── Admin: Internal OTP sender ──
  const sendOTPInternal = async () => {
    setAdminLoading(true);
    setAdminError('');
    try {
      const res = await fetch('/api/admin/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'auto' }),
      });
      const data = await res.json();
      if (data.success) {
        setAdminStep('otp');
      } else {
        setAdminError(data.message || 'Failed to send OTP');
      }
    } catch {
      setAdminError('Network error');
    } finally {
      setAdminLoading(false);
    }
  };

  // ── Admin: Send OTP ──
  const handleSendOTP = async () => {
    if (!adminEmail) {
      setAdminError('Please enter email');
      return;
    }
    
    setAdminLoading(true);
    setAdminError('');
    
    try {
      const response = await fetch('/api/admin/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: adminEmail }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setAdminStep('otp');
      } else {
        setAdminError(data.message || 'Failed to send OTP');
      }
    } catch (error) {
      setAdminError('Network error. Please try again.');
    } finally {
      setAdminLoading(false);
    }
  };

  // ── Admin: Verify OTP ──
  const handleVerifyOTP = async () => {
    if (!adminOTP || adminOTP.length !== 5) {
      setAdminError('Please enter 5-digit code');
      return;
    }
    
    setAdminLoading(true);
    setAdminError('');
    
    try {
      const response = await fetch('/api/admin/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ otp: adminOTP }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setAdminToken(data.token);
        setAdminStep('name'); // Go to name step first time
      } else {
        setAdminError(data.message || 'Invalid OTP');
      }
    } catch (error) {
      setAdminError('Verification failed. Please try again.');
    } finally {
      setAdminLoading(false);
    }
  };

  // ── Admin: Save device name permanently ──
  const handleSaveAdminName = async () => {
    if (!adminName.trim()) { setAdminError('Please enter your name'); return; }
    
    const deviceId = getDeviceId();
    const token = adminToken; // Only use JWT token from OTP verification
    
    // Save locally first
    localStorage.setItem('ru_admin_device_name', adminName.trim());
    localStorage.setItem('ru_admin_device_verified', 'true');
    localStorage.setItem('ru_admin_token', token);
    localStorage.setItem('ru_admin_device_id', deviceId);
    
    // Register device on server
    try {
      const res = await fetch('/api/admin/devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          token, 
          deviceId, 
          deviceName: adminName.trim() 
        }),
      });
      const data = await res.json();
      if (!data.success) {
        console.warn('Device registration failed:', data.message);
      } else {
        console.log('Device registered successfully:', data.device);
      }
    } catch (error) {
      console.error('Device registration error:', error);
    }
    
    setIsAdminDevice(true);
    setAdminDeviceName(adminName.trim());
    setAdminToken(token);
    setAdminStep('editor');
  };

  // ── 20-Tap Counter Handler ──
  const handleAdminDeviceTap = () => {
    if (!isAdminDevice) return;
    
    const now = Date.now();
    if (now - lastTapTime > 1000) {
      setTapCount(1);
    } else {
      setTapCount(prev => prev + 1);
    }
    setLastTapTime(now);
    
    if (tapCount + 1 >= 20) {
      setShowDeviceManager(true);
      setTapCount(0);
      loadAdminDevices();
    }
  };

  // ── Load Admin Devices ──
  const loadAdminDevices = async () => {
    try {
      const token = localStorage.getItem('ru_admin_token') || adminToken;
      
      if (!token) {
        console.error('No admin token available');
        return;
      }
      
      console.log('Loading devices with token:', token ? 'Token present' : 'No token');
      
      const res = await fetch('/api/admin/devices', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await res.json();
      console.log('Devices loaded:', data);
      
      if (data.success) {
        setAdminDevices(data.devices);
      } else {
        console.error('Failed to load devices:', data.message);
      }
    } catch (error) {
      console.error('Load devices error:', error);
    }
  };

  // ── Revoke Device ──
  const handleRevokeDevice = async (deviceId: string) => {
    if (!confirm('Are you sure you want to revoke this device?')) return;
    
    try {
      const token = localStorage.getItem('ru_admin_token') || adminToken;
      
      if (!token) {
        alert('Authentication required');
        return;
      }
      
      const res = await fetch('/api/admin/devices', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, deviceId }),
      });
      const data = await res.json();
      if (data.success) {
        setAdminDevices(prev => prev.filter(d => d.deviceId !== deviceId));
        
        // If revoking current device, reset
        if (deviceId === getDeviceId()) {
          localStorage.removeItem('ru_admin_device_name');
          localStorage.removeItem('ru_admin_device_verified');
          localStorage.removeItem('ru_admin_token');
          localStorage.removeItem('ru_admin_device_id');
          setIsAdminDevice(false);
          setAdminDeviceName('');
          setShowDeviceManager(false);
          alert('Current device has been revoked. Please verify again to regain access.');
        }
      } else {
        alert(data.message || 'Failed to revoke device');
      }
    } catch (error) {
      console.error('Revoke error:', error);
      alert('Failed to revoke device');
    }
  };

  // ── Menu Suggestion Handlers ──
  const handleOpenSuggestionModal = (mealType: string) => {
    setSelectedMealType(mealType);
    const existing = getSuggestions(mealType);
    // Pre-fill with existing suggestions or empty strings
    const filled = [...existing];
    while (filled.length < 5) filled.push("");
    setSuggestionInputs(filled.slice(0, 5));
    setShowSuggestionModal(true);
    setSuggestionSubmitted(false);
  };

  const handleSuggestionInputChange = (index: number, value: string) => {
    // Limit to 50 characters per dish
    const trimmed = value.slice(0, 50);
    setSuggestionInputs(prev => {
      const updated = [...prev];
      updated[index] = trimmed;
      return updated;
    });
  };

  const handleSubmitSuggestions = () => {
    if (!selectedMealType) return;
    
    // Filter out empty inputs
    const dishes = suggestionInputs.map(s => s.trim()).filter(s => s.length > 0);
    
    // Validate at least one dish is entered
    if (dishes.length === 0) {
      alert("Please enter at least one dish suggestion");
      return;
    }
    
    // Save to localStorage
    saveSuggestions(selectedMealType, dishes);
    
    // Show success state
    setSuggestionSubmitted(true);
    
    // Close modal after 2 seconds
    setTimeout(() => {
      handleCloseSuggestionModal();
    }, 2000);
  };

  const handleCloseSuggestionModal = () => {
    setShowSuggestionModal(false);
    setSuggestionInputs(["", "", "", "", ""]);
    setSelectedMealType(null);
    setSuggestionSubmitted(false);
  };


  // ── Preference Response Handler ──
  const handlePreferenceResponse = async (questionId: string, response: 'yes' | 'no') => {
    const deviceId = getDeviceId();
    
    // Save locally
    const newResponses = { ...preferenceResponses, [questionId]: response };
    setPreferenceResponses(newResponses);
    localStorage.setItem('ru_preference_responses', JSON.stringify(newResponses));
    
    // Send to server
    try {
      await fetch('/api/preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deviceId, question: questionId, response }),
      });
      
      // Refresh stats for admin devices
      if (isAdminDevice) {
        loadPreferenceStats();
      }
    } catch (error) {
      console.error('Failed to save preference:', error);
    }
  };

  // ── Load Preference Stats (Admin Only) ──
  const loadPreferenceStats = async () => {
    if (!isAdminDevice) return;
    
    console.log('🔄 Loading preference stats...');
    setLoadingStats(true);
    
    try {
      const stats: Record<string, {total: number; yesCount: number; noCount: number}> = {};
      
      for (const q of PREFERENCE_QUESTIONS) {
        const res = await fetch(`/api/preferences?question=${q.id}`);
        const data = await res.json();
        
        if (data.success) {
          stats[q.id] = {
            total: data.total,
            yesCount: data.yesCount,
            noCount: data.noCount,
          };
        }
      }
      
      console.log('✅ Stats loaded:', stats);
      setPreferenceStats(stats);
    } catch (error) {
      console.error('❌ Failed to load preference stats:', error);
    } finally {
      setLoadingStats(false);
      console.log('🏁 Loading stats finished');
    }
  };

  // ── Admin: Close modal ──
  const closeAdminModal = () => {
    setShowAdminModal(false);
    setAdminStep('passcode');
    setAdminEmail('');
    setAdminOTP('');
    if (!isAdminDevice) setAdminToken('');
    setAdminError('');
    setAdminPasscode('');
    setAdminName('');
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

  // Countdown timer to Oct 5, 2024 12:00 PM
  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDate = new Date('2024-10-05T12:00:00');
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft("Starts At 12 PM");
        return;
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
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

  // Load admin device state from localStorage
  useEffect(() => {
    const savedName = localStorage.getItem('ru_admin_device_name');
    const savedVerified = localStorage.getItem('ru_admin_device_verified');
    const savedToken = localStorage.getItem('ru_admin_token');
    
    if (savedName && savedVerified === 'true' && savedToken) {
      setIsAdminDevice(true);
      setAdminDeviceName(savedName);
      setAdminToken(savedToken);
      
      // Also register this device if not already registered
      const deviceId = getDeviceId();
      
      fetch('/api/admin/devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          token: savedToken, 
          deviceId, 
          deviceName: savedName 
        }),
      }).then(res => res.json()).then(data => {
        console.log('Device auto-registration:', data.success ? 'Success' : data.message);
      }).catch(err => {
        console.error('Auto-registration error:', err);
      });
      
      // Load preference stats for admin
      loadPreferenceStats();
    }

    // Load preference responses
    const savedPreferences = localStorage.getItem('ru_preference_responses');
    if (savedPreferences) {
      try {
        setPreferenceResponses(JSON.parse(savedPreferences));
      } catch (e) {
        console.error('Failed to parse preferences:', e);
      }
    }
  }, []);

  // Auto-refresh stats every 10 seconds for admin devices
  useEffect(() => {
    if (!isAdminDevice) return;
    
    const interval = setInterval(() => {
      loadPreferenceStats();
    }, 10000); // 10 seconds
    
    return () => clearInterval(interval);
  }, [isAdminDevice]);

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
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-extrabold text-foreground">Today</span>
                <Sparkles className="h-5 w-5 text-yellow-500 animate-spin" style={{ animationDuration: '3s' }} />
              </div>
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
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-extrabold text-foreground">
                  {isViewingToday ? "Today" : viewingDay}
                </span>
                {isAdminDevice && (
                  <Sparkles className="h-5 w-5 text-yellow-500 animate-spin" style={{ animationDuration: '3s' }} />
                )}
              </div>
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

      {/* ── Student: Menu Suggestions ── */}
      {!isAdminDevice && menuForDay && (
        <div className="w-full max-w-md px-4 mt-6">
          <div className="space-y-3">
            {/* Section Header */}
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <h3 className="text-sm font-bold text-foreground">Suggest Menu Items</h3>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold">
                STUDENT
              </span>
            </div>

            {/* 4 Meal Type Buttons in 2x2 Grid */}
            <div className="grid grid-cols-2 gap-3">
              {MEAL_SLOTS.map(({ key, label, icon: Icon, color }) => (
                <button
                  key={key}
                  onClick={() => handleOpenSuggestionModal(key)}
                  className="group relative overflow-hidden rounded-2xl border-2 border-amber-200/60 dark:border-amber-800/40 bg-amber-50/80 dark:bg-amber-950/30 p-4 transition-all hover:scale-105 hover:shadow-lg active:scale-95"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(transparent, transparent 19px, rgba(203, 213, 225, 0.15) 19px, rgba(203, 213, 225, 0.15) 20px)',
                  }}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className={`p-2 rounded-xl bg-white/60 dark:bg-gray-900/40 ${color} transition-transform group-hover:rotate-6`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-sm font-semibold text-foreground">
                      {label}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Admin: View Student Menu Suggestions ── */}
      {isAdminDevice && menuForDay && (
        <div className="w-full max-w-md px-4 mt-6">
          <div className="space-y-3">
            {/* Section Header */}
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <h3 className="text-base font-bold text-foreground">Student Menu Suggestions</h3>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold">
                ADMIN VIEW
              </span>
            </div>

            {/* Display suggestions grouped by meal type */}
            <div className="space-y-4">
              {MEAL_SLOTS.map(({ key, label, icon: Icon, color }) => {
                const suggestions = getSuggestions(key);
                const hasSuggestions = suggestions.length > 0;

                return (
                  <div 
                    key={key}
                    className="rounded-2xl border-2 border-amber-200/60 dark:border-amber-800/40 bg-amber-50/80 dark:bg-amber-950/30 overflow-hidden"
                    style={{
                      backgroundImage: 'repeating-linear-gradient(transparent, transparent 19px, rgba(203, 213, 225, 0.15) 19px, rgba(203, 213, 225, 0.15) 20px)',
                    }}
                  >
                    {/* Meal Type Header */}
                    <div className="flex items-center gap-2 px-4 py-3 bg-amber-100/60 dark:bg-amber-950/40 border-b border-amber-200/60 dark:border-amber-800/40">
                      <Icon className={`h-4 w-4 ${color}`} />
                      <span className="font-bold text-sm text-foreground">{label}</span>
                      {hasSuggestions && (
                        <span className="ml-auto px-2 py-0.5 rounded-full bg-green-500/20 text-green-700 dark:text-green-300 text-[10px] font-bold">
                          {suggestions.length} {suggestions.length === 1 ? 'suggestion' : 'suggestions'}
                        </span>
                      )}
                    </div>

                    {/* Suggestions Display */}
                    <div className="p-4">
                      {hasSuggestions ? (
                        <div className="bg-white/60 dark:bg-gray-900/40 rounded-xl overflow-hidden border border-amber-200/40 dark:border-amber-800/30">
                          <Table>
                            <TableHeader>
                              <TableRow className="bg-amber-50/60 dark:bg-amber-950/40 hover:bg-amber-50/60 dark:hover:bg-amber-950/40">
                                <TableHead className="font-bold text-foreground">#</TableHead>
                                <TableHead className="font-bold text-foreground">Dish Name</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {suggestions.map((dish, index) => (
                                <TableRow key={index}>
                                  <TableCell className="font-semibold text-muted-foreground w-12">
                                    {index + 1}
                                  </TableCell>
                                  <TableCell className="font-medium text-foreground">
                                    {dish}
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      ) : (
                        <div className="text-center py-6">
                          <p className="text-xs text-muted-foreground italic">
                            No suggestions submitted yet
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── Footer ── */}
      <div className="mt-6 flex flex-col items-center gap-3 w-full max-w-md px-4 relative z-10">

        {/* Admin Device Badge - Tappable (Secret & Hidden) */}
        {isAdminDevice && (
          <div 
            className="h-4 w-full cursor-pointer"
            onClick={handleAdminDeviceTap}
            onTouchStart={handleAdminDeviceTap}
          />
        )}

        {/* Preference Questions */}
        {PREFERENCE_QUESTIONS.length > 0 && (
          <div className="w-full space-y-2.5 mt-3 mb-8">
            
            {PREFERENCE_QUESTIONS.map((q) => {
            const hasResponded = preferenceResponses[q.id] !== undefined;
            const response = preferenceResponses[q.id];
            const stats = preferenceStats[q.id];

            return (
              <div key={q.id} className={`rounded-xl p-3 border transition-all ${
                hasResponded 
                  ? response === 'yes'
                    ? 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800'
                    : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800'
                  : 'bg-muted/30 border-border/50'
              }`}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className="font-semibold text-xs text-foreground leading-tight flex-1">{q.question}</p>
                  
                  {/* Admin Stats Badge */}
                  {isAdminDevice && (
                    <div className="flex gap-1 shrink-0 items-center">
                      {loadingStats ? (
                        <div className="flex items-center justify-center w-10 h-5">
                          <svg className="animate-spin h-4 w-4 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                        </div>
                      ) : stats ? (
                        <>
                          <span className="px-1.5 py-0.5 rounded bg-green-500/20 text-green-700 dark:text-green-300 text-[10px] font-bold">
                            ✓ {stats.yesCount}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-red-500/20 text-red-700 dark:text-red-300 text-[10px] font-bold">
                            ✗ {stats.noCount}
                          </span>
                        </>
                      ) : (
                        <span className="text-[10px] text-muted-foreground">Loading...</span>
                      )}
                    </div>
                  )}
                </div>

                {hasResponded ? (
                  <div className={`rounded-lg p-2 flex items-center justify-center ${
                    response === 'yes'
                      ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300'
                      : 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300'
                  }`}>
                    <span className="font-bold text-xs">
                      ✓ {response === 'yes' ? 'Yes - Response Submitted' : 'No - Response Submitted'}
                    </span>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handlePreferenceResponse(q.id, 'yes')}
                      className="flex-1 h-9 rounded-lg bg-green-500/10 hover:bg-green-500/20 active:scale-95 text-green-600 dark:text-green-400 font-bold text-xs transition-all border border-green-500/30 touch-manipulation"
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => handlePreferenceResponse(q.id, 'no')}
                      className="flex-1 h-9 rounded-lg bg-red-500/10 hover:bg-red-500/20 active:scale-95 text-red-600 dark:text-red-400 font-bold text-xs transition-all border border-red-500/30 touch-manipulation"
                    >
                      No
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        )}

      </div>



      <style>{`
        .shiny-admin-text {
          background-image: linear-gradient(90deg,
            #7f1d1d 0%,
            #991b1b 25%,
            #dc2626 50%,
            #991b1b 75%,
            #7f1d1d 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine 2s linear infinite;
          text-shadow: 0 0 20px rgba(127, 29, 29, 0.5);
        }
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
        .shiny-pointers {
          background-image: linear-gradient(90deg,
            #71717a 0%,
            #f4f4f5 25%,
            #ffffff 50%,
            #f4f4f5 75%,
            #71717a 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine 3s linear infinite;
        }
        .shiny-vote {
          background-image: linear-gradient(90deg,
            #dc2626 0%,
            #991b1b 20%,
            #000000 40%,
            #dc2626 50%,
            #000000 60%,
            #991b1b 80%,
            #dc2626 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine 2s linear infinite;
        }
        @keyframes shine {
          0%   { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        .admin-theme {
          --tw-bg-opacity: 1;
        }
        .admin-theme-overlay {
          background-color: rgba(10, 14, 26, 0.88);
        }
        .admin-badge {
          background: linear-gradient(135deg, #fbbf24, #f59e0b);
          color: #1a0a00;
          font-size: 10px;
          font-weight: 800;
          padding: 2px 8px;
          border-radius: 99px;
          letter-spacing: 0.05em;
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
              
              {/* Admin Settings Button */}
              <button
                onClick={handleAdminModalOpen}
                className="w-full h-12 rounded-xl bg-muted/60 text-foreground font-bold text-sm hover:bg-muted/80 transition-colors flex items-center justify-center gap-2"
              >
                <Settings className="h-4 w-4" />
                Admin Settings
              </button>
              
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
      
      {/* ── Admin Modal ── */}
      {showAdminModal && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
          onClick={adminStep === 'editor' ? undefined : closeAdminModal}
        >
          <div
            className={`w-full bg-card rounded-3xl overflow-hidden ${adminStep === 'editor' ? 'max-w-sm max-h-[90vh] overflow-y-auto' : 'max-w-sm'}`}
            onClick={e => e.stopPropagation()}
          >
            {adminStep !== 'editor' && (
              <div className="bg-primary/10 p-6 flex flex-col items-center gap-3">
                <div className="p-4 bg-primary/20 rounded-full text-primary">
                  <Settings className="h-8 w-8" />
                </div>
                <h3 className="font-extrabold text-lg text-foreground">Admin Access</h3>
              </div>
            )}

            {adminStep === 'editor' && (
              <div className="bg-yellow-500/20 px-5 pt-5 pb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-yellow-500" />
                  <h3 className="font-extrabold text-base text-foreground">Menu Editor</h3>
                </div>
                <span className="admin-badge">{adminDeviceName || 'Admin'}</span>
              </div>
            )}
            
            <div className="p-5 space-y-4">
              {/* Passcode Step */}
              {adminStep === 'passcode' && (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Enter Passcode</label>
                    <input
                      type="password"
                      value={adminPasscode}
                      onChange={(e) => setAdminPasscode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      onKeyDown={(e) => e.key === 'Enter' && handleVerifyPasscode()}
                      placeholder="••••"
                      maxLength={6}
                      autoFocus
                      className="w-full h-14 px-4 rounded-xl bg-muted/40 border border-border/50 text-foreground text-center text-2xl font-bold tracking-widest placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      disabled={adminLoading}
                    />
                  </div>
                  {adminError && (
                    <p className="text-xs text-destructive text-center">{adminError}</p>
                  )}
                  <button
                    onClick={handleVerifyPasscode}
                    disabled={adminLoading || !adminPasscode}
                    className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
                  >
                    {adminLoading ? 'Verifying...' : 'Continue'}
                  </button>
                </>
              )}

              {/* Loading Step */}
              {adminStep === 'email' && (
                <div className="flex flex-col items-center gap-4 py-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent"></div>
                  <p className="text-sm text-muted-foreground">Sending verification code...</p>
                  {adminError && (
                    <p className="text-xs text-destructive text-center">{adminError}</p>
                  )}
                </div>
              )}
              
              {/* OTP Step */}
              {adminStep === 'otp' && (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Enter 5-Digit Code</label>
                    <input
                      type="text"
                      value={adminOTP}
                      onChange={(e) => setAdminOTP(e.target.value.replace(/\D/g, '').slice(0, 5))}
                      placeholder="12345"
                      maxLength={5}
                      autoFocus
                      className="w-full h-14 px-4 rounded-xl bg-muted/40 border border-border/50 text-foreground text-center text-2xl font-bold tracking-widest placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      disabled={adminLoading}
                    />
                    <p className="text-xs text-muted-foreground text-center">Check your email for the code</p>
                  </div>
                  {adminError && (
                    <p className="text-xs text-destructive text-center">{adminError}</p>
                  )}
                  <button
                    onClick={handleVerifyOTP}
                    disabled={adminLoading || adminOTP.length !== 5}
                    className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
                  >
                    {adminLoading ? 'Verifying...' : 'Verify & Access'}
                  </button>
                  <button
                    onClick={handleAdminModalOpen}
                    disabled={adminLoading}
                    className="w-full text-xs text-muted-foreground hover:text-foreground disabled:opacity-50"
                  >
                    Resend Code
                  </button>
                </>
              )}
              
              {/* Name Step */}
              {adminStep === 'name' && (
                <>
                  <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl p-3 text-center">
                    <p className="text-xs font-semibold text-green-600 dark:text-green-400">✓ Verification Successful!</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Your Name</label>
                    <p className="text-xs text-muted-foreground">This device will be permanently marked as Admin. Name cannot be changed later.</p>
                    <input
                      type="text"
                      value={adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSaveAdminName()}
                      placeholder="Enter your name..."
                      autoFocus
                      className="w-full h-12 px-4 rounded-xl bg-muted/40 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary font-semibold"
                    />
                  </div>
                  {adminError && <p className="text-xs text-destructive text-center">{adminError}</p>}
                  <button
                    onClick={handleSaveAdminName}
                    disabled={!adminName.trim()}
                    className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
                  >
                    Save & Open Admin Portal
                  </button>
                </>
              )}

              {/* Editor Step */}
              {adminStep === 'editor' && (
                <AdminMenuEditor token={adminToken} onClose={closeAdminModal} />
              )}
              
              {adminStep !== 'editor' && (
                <button
                  onClick={closeAdminModal}
                  className="w-full text-xs text-muted-foreground hover:text-foreground"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Device Manager Modal ── */}
      {showDeviceManager && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-3xl p-6 w-full max-w-md shadow-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold">Admin Devices</h3>
              <button
                onClick={() => setShowDeviceManager(false)}
                className="text-muted-foreground hover:text-foreground text-2xl leading-none"
              >
                ×
              </button>
            </div>

            <p className="text-xs text-muted-foreground mb-4">
              {adminDevices.length} device(s) with admin access
            </p>

            {adminDevices.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p className="text-sm">No devices registered</p>
              </div>
            ) : (
              <div className="space-y-3">
                {adminDevices.map((device) => {
                  const isCurrentDevice = device.deviceId === getDeviceId();
                  return (
                    <div
                      key={device.deviceId}
                      className="bg-muted/30 rounded-xl p-4 border border-border/50"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-foreground flex items-center gap-2">
                            {device.deviceName}
                            {isCurrentDevice && (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">
                                This Device
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Added: {new Date(device.addedAt).toLocaleString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                          <p className="text-xs text-muted-foreground/60 mt-0.5 font-mono truncate">
                            ID: {device.deviceId.slice(0, 8)}...
                          </p>
                        </div>
                        <button
                          onClick={() => handleRevokeDevice(device.deviceId)}
                          className="px-3 py-1.5 rounded-lg bg-destructive/10 text-destructive text-xs font-bold hover:bg-destructive/20 transition-colors shrink-0"
                        >
                          Revoke
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <button
              onClick={() => setShowDeviceManager(false)}
              className="w-full mt-4 h-11 rounded-xl bg-primary/10 text-primary font-bold hover:bg-primary/20 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ── Menu Suggestion Modal ── */}
      <Dialog open={showSuggestionModal} onOpenChange={(open) => !open && handleCloseSuggestionModal()}>
        <DialogContent 
          className="w-full max-w-md rounded-3xl p-0 border-2 border-amber-200/60 dark:border-amber-800/40 overflow-hidden"
          style={{
            backgroundImage: 'repeating-linear-gradient(transparent, transparent 39px, rgba(203, 213, 225, 0.1) 39px, rgba(203, 213, 225, 0.1) 40px)',
            backgroundColor: 'rgb(255 251 235 / 0.95)',
          }}
        >
          <div className="bg-amber-100/60 dark:bg-amber-950/40 px-6 pt-6 pb-4 border-b-2 border-amber-200/60 dark:border-amber-800/40">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-foreground capitalize flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-500" />
                Suggest Menu for {selectedMealType}
              </DialogTitle>
            </DialogHeader>
          </div>

          <div className="p-6 space-y-4 dark:bg-amber-950/20">
            {suggestionSubmitted ? (
              /* Success State */
              <div className="flex flex-col items-center gap-4 py-8">
                <div className="p-4 rounded-full bg-green-500/20">
                  <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-400" />
                </div>
                <div className="text-center space-y-2">
                  <h4 className="text-lg font-bold text-green-600 dark:text-green-400">
                    ✓ Suggestions Saved!
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Your suggestions have been stored locally.
                  </p>
                </div>
              </div>
            ) : (
              /* Input Form */
              <>
                <p className="text-xs text-muted-foreground font-medium">
                  Enter up to 5 dish suggestions for this meal. Leave blank if you have fewer suggestions.
                </p>

                <div className="space-y-3">
                  {suggestionInputs.map((value, index) => (
                    <div key={index} className="space-y-1">
                      <label className="text-xs font-semibold text-foreground uppercase tracking-wide">
                        Dish {index + 1}
                      </label>
                      <Input
                        type="text"
                        value={value}
                        onChange={(e) => handleSuggestionInputChange(index, e.target.value)}
                        placeholder={`e.g., ${index === 0 ? 'Paneer Butter Masala' : index === 1 ? 'Dal Makhani' : index === 2 ? 'Jeera Rice' : index === 3 ? 'Mixed Vegetables' : 'Gulab Jamun'}`}
                        maxLength={50}
                        className="h-10 rounded-xl border-b-2 border-amber-300/40 bg-white/60 dark:bg-gray-900/40 text-sm font-medium placeholder:text-muted-foreground/60 focus:border-amber-500 transition-colors"
                        style={{
                          backgroundImage: 'linear-gradient(transparent 38px, rgba(203, 213, 225, 0.2) 38px)',
                          backgroundSize: '100% 40px',
                        }}
                      />
                      {value.length > 40 && (
                        <p className="text-[10px] text-amber-600 dark:text-amber-400">
                          {50 - value.length} characters remaining
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <DialogFooter className="flex flex-row gap-2 pt-2">
                  <button
                    onClick={handleCloseSuggestionModal}
                    className="flex-1 h-11 rounded-xl bg-muted/60 text-foreground font-bold text-sm hover:bg-muted/80 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmitSuggestions}
                    className="flex-1 h-11 rounded-xl bg-amber-500 text-white font-bold text-sm hover:bg-amber-600 transition-colors shadow-md"
                  >
                    Submit
                  </button>
                </DialogFooter>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Preferences Modal ── */}
      {showPreferences && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-3xl p-6 w-full max-w-md shadow-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-extrabold">Your Preferences</h3>
              <button
                onClick={() => setShowPreferences(false)}
                className="text-muted-foreground hover:text-foreground text-2xl leading-none"
              >
                ×
              </button>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              Please answer these questions to help us improve our menu services
            </p>

            <div className="space-y-6">
              {PREFERENCE_QUESTIONS.map((q) => {
                const hasResponded = preferenceResponses[q.id] !== undefined;
                const response = preferenceResponses[q.id];

                return (
                  <div key={q.id} className="bg-muted/20 rounded-2xl p-4 border border-border/50">
                    <p className="font-bold text-foreground mb-4">{q.question}</p>

                    {hasResponded ? (
                      <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl p-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-green-600 dark:text-green-400 font-bold text-sm">
                            ✓ Your answer: {response === 'yes' ? 'Yes' : 'No'}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            const newResponses = { ...preferenceResponses };
                            delete newResponses[q.id];
                            setPreferenceResponses(newResponses);
                            localStorage.setItem('ru_preference_responses', JSON.stringify(newResponses));
                          }}
                          className="text-xs text-muted-foreground hover:text-foreground underline"
                        >
                          Change
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-3">
                        <button
                          onClick={() => handlePreferenceResponse(q.id, 'yes')}
                          className="flex-1 h-12 rounded-xl bg-green-500/10 hover:bg-green-500/20 text-green-600 dark:text-green-400 font-bold transition-colors border border-green-500/30"
                        >
                          Yes
                        </button>
                        <button
                          onClick={() => handlePreferenceResponse(q.id, 'no')}
                          className="flex-1 h-12 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 font-bold transition-colors border border-red-500/30"
                        >
                          No
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setShowPreferences(false)}
              className="w-full mt-6 h-11 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
