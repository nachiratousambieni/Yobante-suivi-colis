# YES! – Parcel Tracking Screen

**Candidate:** Nachiratou SAMBIENI
**Role:** Junior Frontend & Mobile Developer Associate – Yobante Express (Mastercard Foundation Associates Program)

A small, responsive parcel-tracking screen for a merchant, built with **React** (Vite).
It shows three mock parcels with their status, a search field, status filters and an empty state.
No backend: all data is fictitious and stored in `src/data/parcels.js`.

![Desktop screenshot](docs/screenshot-desktop.png)

| Mobile | Empty state |
| --- | --- |
| ![Mobile](docs/screenshot-mobile.png) | ![Empty state](docs/screenshot-empty.png) |

---

## 1. Setup

Requirements: Node.js 18 or later and npm.

```bash
npm install      # install dependencies
npm run dev      # start the app at http://localhost:5173
npm test         # run the unit tests (Vitest)
npm run build    # production build in dist/
```

## 2. Features

- **3 mock parcels** with reference, client, route, last update and status.
- **Status shown twice:** a coloured badge for a quick glance, and a 3-step progress bar
  (In preparation → In transit → Delivered) to see where the parcel is.
- **Search** by parcel reference, client name or destination (case-insensitive, extra spaces ignored).
- **Status filter** buttons, each showing how many parcels match the current search.
- **Empty state** explaining what to check, with a button that resets the search and filter.
- **Responsive:** 3 columns on desktop, 1 column on mobile (CSS Grid `auto-fill`).
- **Accessibility:** real `<label>` for the search field, `aria-pressed` on filters,
  `aria-live` on the result count, `aria-current` on the current step, visible keyboard focus,
  text colours chosen for contrast on white.
- **Branding:** colours taken from the YES logo (teal `#3E8794`, gold `#E4B455`, brown `#7C4949`).

## 3. Project structure

```
src/
├── data/parcels.js           # mock parcels + list of statuses
├── utils/filterParcels.js    # search + filter logic (pure function)
├── utils/filterParcels.test.js
├── components/
│   ├── Header.jsx / Logo.jsx
│   ├── SearchBar.jsx         # controlled input with a clear button
│   ├── StatusFilter.jsx      # filter buttons with counts
│   ├── ParcelCard.jsx        # one parcel: badge, route, progress steps, details
│   └── EmptyState.jsx
├── App.jsx                   # holds the state and puts the components together
├── App.css                   # component styles
└── index.css                 # colour variables and base styles
```

**Main choices**

- Only two pieces of state live in `App`: `searchTerm` and `selectedStatus`.
  The visible list and the counters are *calculated* from them, so they can never be out of sync.
- The filtering logic is a separate pure function. It has no React code, so it is easy to test
  and could be reused as-is in a React Native app.
- Statuses are defined once (`STATUSES`). The badge, the filters and the progress bar all read
  from that list, so adding a new status (e.g. "Out for delivery") is a one-line change.
- I kept plain CSS with variables instead of adding a UI library, to stay light for a 45–60 min task.

**What I would add next with more time:** fetch parcels from a REST API with loading and error
states, TypeScript types for a parcel, a parcel detail page, and component tests.

## 4. Same experience in React Native and Flutter

**React Native**
- `parcels.js`, `STATUSES` and `filterParcels.js` can be reused unchanged (plain JavaScript).
- The components keep the same structure, but HTML tags become native ones:
  `<div>` → `<View>`, `<p>/<h3>` → `<Text>`, `<input>` → `<TextInput>`, `<button>` → `<Pressable>`.
- The list would use `<FlatList>` (renders only visible items, better for many parcels),
  with `ListEmptyComponent` for the empty state.
- Styles move from CSS to `StyleSheet.create()` (Flexbox works the same; no CSS Grid,
  so columns are handled with `numColumns` or by the screen width).
- Accessibility: `accessibilityLabel`, `accessibilityRole="button"` and `accessibilityState={{ selected }}`.

**Flutter**
- Written in Dart, so the logic is rewritten, but the same design applies:
  a `Parcel` class, a `ParcelStatus` enum and a `filterParcels` function.
- The screen is a `StatefulWidget` holding the search text and selected status
  (`setState`, or Provider/Riverpod if the app grows).
- Widgets: `TextField` for search, `ChoiceChip` for filters, `ListView.builder` + `Card` for parcels,
  `Stepper`-like custom `Row` for progress, and a `Center` + `Column` for the empty state.
- Colours go into a `ThemeData` so the YES palette is defined once.
- Accessibility: `Semantics` widgets and labels on interactive elements.

## 5. What I would test

| Level | What | Tool |
| --- | --- | --- |
| Unit (done) | `filterParcels`: no filter, search by reference/destination, case and spaces, filter by status, search + status combined, unknown reference → empty list | Vitest (7 tests) |
| Component | Typing in the search updates the list; clicking a filter shows only that status; the empty state appears and "Reset" brings back the 3 parcels; the clear (×) button empties the field | React Testing Library / Flutter `widgetTest` / RN Testing Library |
| Accessibility | Keyboard-only navigation, screen-reader announcement of the result count, colour contrast | axe DevTools, Lighthouse, manual check |
| Responsive / devices | Small phone (320 px), tablet, desktop; Android and iOS for mobile versions | Browser dev tools, emulators |
| Later, with an API | Loading state, network error, offline message, slow network | Mocked API (MSW), integration tests |

## 6. AI tools disclosure

**How I worked**

1. **Research:** I looked at the Yobante Express website (parcel tracking page) to understand
   the visual style, the brand colours and the parcel number format (`YES…`).
2. **Design ideas:** I used **ChatGPT** to explore layout ideas for a tracking screen, and
   **Figma** to sketch and compare possible designs.
3. **First version on my own:** I created the React project with Vite and built a first working
   version myself (one `App.jsx` with three mock parcels, a search on the reference, status
   badges and an empty state).
4. **Improvements with Claude (Anthropic):** I used Claude to improve the visual design using the brand colours, organise the code into reusable components, add status filters and parcel progress indicators, and write unit tests. Claude also helped me draft this README and the React Native / Flutter implementation notes, which I reviewed and adapted.

**What I checked myself**

- Ran the app locally and tested the search, the status filters, the empty state,
  the "Reset" and clear (×) buttons.
- Checked the mobile view with the browser developer tools.
- Ran `npm test` (7 tests passing).
- Read the code and comments to understand how the state, the filtering function
  and the components work together.

**Data:** only fictitious data was used. No personal or company data was shared with any AI tool.