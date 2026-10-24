# Implementation Plan — Menu Suggestions Feature (Redis-backed)

**Goal:** Replace the broken localStorage-only suggestion system with a real Redis-backed
student→admin pipeline. Students submit dish suggestions per meal type; admin sees all
submissions from all devices in a bottom sheet.

**Root cause of the current bug:** `getSuggestions` / `saveSuggestions` read/write from
`localStorage`, which is device-local. Submissions from a student's phone are invisible
on the admin's device. Fix: move storage to Upstash Redis via a Next.js API route.

---

## Redis Key Schema

```
suggestions:{mealType}   — Redis List (LPUSH to prepend newest first)

Each list element is a JSON string:
{
  "dishes":    string[],   // non-empty dish names, max 5
  "deviceId":  string,     // UUID from getDeviceId()
  "timestamp": string      // ISO-8601 UTC
}
```

Valid `mealType` values: `breakfast`, `lunch`, `snacks`, `dinner`

List is unbounded (append-only, admin sees all); no TTL needed for now.

---

## Items

- [ ] 1. Create the suggestions API route with POST and GET handlers.

  **POST `/api/suggestions`** — called by students to submit.
  - Accept JSON body: `{ mealType: string, dishes: string[], deviceId: string }`
  - Validate: `mealType` must be one of the four valid values; `dishes` must be a
    non-empty array of strings (trim each, filter blanks, max 5 entries); `deviceId`
    must be a non-empty string.
  - Build the entry object: `{ dishes, deviceId, timestamp: new Date().toISOString() }`.
  - Call `redis.lpush("suggestions:" + mealType, JSON.stringify(entry))` — prepends so
    newest is first when read.
  - Return `{ success: true }` on 200, or appropriate error JSON on 400/500.

  **GET `/api/suggestions?mealType=...`** — called by admin to read.
  - Read `mealType` from query params; validate it is one of the four valid values.
  - Call `redis.lrange("suggestions:" + mealType, 0, -1)` to get all entries.
  - Parse each JSON string and return `{ success: true, suggestions: [...] }`.
  - On error return `{ success: false, message: "..." }` with status 500.

  Use the exact Redis instantiation pattern from `src/app/api/admin/send-otp/route.ts`:
  ```ts
  import { Redis } from '@upstash/redis';
  const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
  });
  ```
  No rate limiting needed for suggestions (internal app, small user base).

  **File to create:** `src/app/api/suggestions/route.ts`

  **Verify:** `npm run build` — should compile without TypeScript errors.

---

- [ ] 2. Add submission state variables and remove localStorage helpers from
  suggestion UI.

  In `src/components/MessMenu.tsx`:

  **Add these state variables** near the existing suggestion states (around line 592):
  ```ts
  const [suggestionSubmitting, setSuggestionSubmitting] = useState(false);
  const [suggestionSubmitted, setSuggestionSubmitted] = useState(false);
  const [suggestionError, setSuggestionError] = useState<string | null>(null);
  ```

  **Remove** the `saveSuggestions` function (lines ~597–605) and the `getSuggestions`
  function (lines ~607–617) entirely.

  **Remove** the `useEffect` block that seeds `suggestionInputs` from `getSuggestions`
  (the block starting around line 1137–1145 that reads:
  `"// Load suggestion inputs from localStorage"`).

  **Keep** `getDeviceId()` — it is still used.

  **File to modify:** `src/components/MessMenu.tsx`

  **Verify:** `npm run build` — will fail until step 3 fixes the call sites, so treat
  this as an intermediate state. Alternatively, leave the functions in place and remove
  them after step 3.

---

- [ ] 3. Rewrite the student suggestion modal to submit to POST /api/suggestions.

  In `src/components/MessMenu.tsx`, replace the current student modal JSX
  (the `{/* ── Suggestion Modal (Bottom Sheet) ── */}` block, lines ~1490–1563).

  **New behavior:**
  - 5 plain `<input>` fields for dish names — identical to what exists, bound to
    `suggestionInputs[openSuggestionMeal]` state. Remove the `onBlur` handlers that
    called `saveSuggestions`.
  - Replace the "Done" button with a **Submit** button. On click:
    1. Set `setSuggestionSubmitting(true)`, clear `suggestionError`.
    2. Collect dishes: `(suggestionInputs[openSuggestionMeal] || []).filter(d => d.trim())`.
    3. If no dishes filled, set `setSuggestionError("Add at least one dish")` and return.
    4. POST to `/api/suggestions` with body `{ mealType: openSuggestionMeal, dishes, deviceId: getDeviceId() }`.
    5. On success: set `setSuggestionSubmitted(true)`, clear inputs for that meal
       (`setSuggestionInputs(prev => ({ ...prev, [openSuggestionMeal!]: [] }))`).
    6. After 1500 ms close the modal (`setOpenSuggestionMeal(null)`) and reset
       `suggestionSubmitted` and `suggestionSubmitting`.
    7. On fetch error: set `setSuggestionError("Failed to submit. Try again.")`.
    8. In all cases: `setSuggestionSubmitting(false)` in finally.
  - **Success state**: while `suggestionSubmitted` is true (before auto-close), replace
    the inputs area with a minimal success message:
    ```
    ✓  Suggestion submitted
    ```
    (just a centered line of text with a checkmark; no animation, no heavy styling).
  - **Error state**: if `suggestionError` is set, show a small red text line above the
    Submit button.
  - Keep the sheet's existing header/close button and overall structure unchanged.
  - The Submit button is disabled and shows "Submitting…" text while `suggestionSubmitting`
    is true.
  - Reset `suggestionSubmitted`, `suggestionError`, and `suggestionSubmitting` when the
    modal opens (in the button's `onClick` that sets `openSuggestionMeal`):
    ```ts
    setSuggestionSubmitted(false);
    setSuggestionError(null);
    setSuggestionSubmitting(false);
    ```

  **Also update the 2×2 grid card** (around line 1465): remove the line
  `const dishes = suggestionInputs[key] || getSuggestions(key);` — replace with
  `const dishes = suggestionInputs[key] || [];` and remove the `filledCount` badge
  entirely (just show the meal icon + label, no counter). This keeps the card minimal.

  **File to modify:** `src/components/MessMenu.tsx`

  **Verify:** `npm run build` — should compile cleanly. Manually open the student view,
  fill in a dish, tap Submit — network tab in DevTools should show a POST to
  `/api/suggestions` returning 200.

---

- [ ] 4. Rewrite the admin suggestions sheet to fetch from GET /api/suggestions.

  In `src/components/MessMenu.tsx`, replace the admin sheet JSX
  (the `{/* ── Admin Suggestions Sheet (Bottom Sheet) ── */}` block, lines ~1586–1633)
  and its opener button (lines ~1565–1583).

  **New state needed** (add near the other suggestion states from step 2):
  ```ts
  const [adminSuggestionsData, setAdminSuggestionsData] = useState<
    Record<string, Array<{ dishes: string[]; deviceId: string; timestamp: string }>>
  >({});
  const [adminSuggestionsLoading, setAdminSuggestionsLoading] = useState(false);
  ```

  **Add a `loadAdminSuggestions` async function** (not a hook, just a plain async
  function inside the component, like the existing `loadPreferenceStats`):
  ```ts
  const loadAdminSuggestions = async () => {
    setAdminSuggestionsLoading(true);
    try {
      const results = await Promise.all(
        ['breakfast','lunch','snacks','dinner'].map(async mealType => {
          const res = await fetch(`/api/suggestions?mealType=${mealType}`);
          const data = await res.json();
          return [mealType, data.success ? data.suggestions : []] as const;
        })
      );
      setAdminSuggestionsData(Object.fromEntries(results));
    } catch {
      // silently fail — stale data stays visible
    } finally {
      setAdminSuggestionsLoading(false);
    }
  };
  ```

  **Opener button** — keep the existing amber-styled "See suggested responses" button
  but change its `onClick` to:
  ```ts
  onClick={() => { setShowAdminSuggestionsSheet(true); loadAdminSuggestions(); }}
  ```

  **Admin sheet JSX — new structure:**
  - Header: "Student Suggestions" title + close button (keep existing style). Add a
    small **Refresh** button (text only, no icon needed) in the header row that calls
    `loadAdminSuggestions()`. Disable/show "..." while `adminSuggestionsLoading`.
  - **Meal tabs**: four tab buttons across the top of the content area, one per meal
    (`breakfast | lunch | snacks | dinner`). Track active tab with a new state
    `const [adminSuggestionsTab, setAdminSuggestionsTab] = useState('breakfast')`.
    Style: simple underline on the active tab, muted text for inactive. Use plain
    `<button>` elements in a `flex` row — no Radix tabs needed.
  - **Content area** (scrollable): show entries for `adminSuggestionsData[adminSuggestionsTab]`.
    - Loading spinner: while `adminSuggestionsLoading` and no data yet, show a centered
      "Loading…" text.
    - Empty state: "No suggestions yet" centered text.
    - Each entry is a simple card (border, rounded, padding):
      - Line 1: `deviceId` (truncated to first 8 chars + "…") + timestamp formatted as
        `DD Mon, HH:MM` (IST). Use `new Date(ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', ... })`.
      - Line 2+: numbered list of dishes (`1. Dish name`, `2. Dish name`, …).
    - At the top of the content area show the submission count for the active tab:
      `N submission(s)` in small muted text.

  **Add `adminSuggestionsTab` state** near the other suggestion states.

  **File to modify:** `src/components/MessMenu.tsx`

  **Verify:** `npm run build` — compiles cleanly. As admin, open the sheet — network tab
  should show GET `/api/suggestions?mealType=breakfast` (and the other three) returning
  200 with the Redis data.

---

- [ ] 5. Final cleanup: remove dead localStorage references.

  After steps 2–4 are complete, audit `MessMenu.tsx` for any remaining calls to
  `saveSuggestions` or `getSuggestions`. There should be none. If the functions were left
  in step 2 as a temporary measure, delete them now.

  Verify the 2×2 student grid no longer references them. Verify the admin sheet no longer
  references them.

  **File to modify:** `src/components/MessMenu.tsx`

  **Verify:** `npm run build` passes with zero TypeScript errors. Then run
  `grep -n "saveSuggestions\|getSuggestions" src/components/MessMenu.tsx` — must return
  no results.

---

## Dependency order

1 → 2 → 3 → 4 → 5 (strictly sequential; each step depends on the previous).

Steps 2 and 3 can be done together in one edit pass if preferred — they both touch the
same state declarations and the same modal JSX block.

## Env variables required

Both already expected to be set (used by other routes in the project):
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

No new env vars needed.

## Notes / assumptions

- No authentication guard on POST `/api/suggestions` — the app has no student auth, and
  the audience is small/trusted (hostel students). If abuse becomes a concern later,
  add per-deviceId rate limiting with `@upstash/ratelimit` following the pattern in
  `src/app/api/admin/send-otp/route.ts`.
- No auth guard on GET `/api/suggestions` either — only admin devices show the UI button
  to open the sheet, so obscurity is sufficient here too.
- The Redis list is append-only. No delete/clear endpoint is planned. Admin can clear
  keys directly from the Upstash console if needed.
- `MEAL_SLOTS` is `as const` so its `.key` type is a union literal — the API route's
  validation set `['breakfast','lunch','snacks','dinner']` must match it exactly.
