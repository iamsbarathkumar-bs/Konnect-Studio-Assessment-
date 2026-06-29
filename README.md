# KonnectStudios — Studio Bookings Dashboard

A professional, high-fidelity studio session management dashboard built using **React 19, Vite, and Vanilla CSS**. This application serves as a full-featured admin tool where studio operators can view, search, filter, sort, and add client bookings, alongside a live real-time booking scheduler.

## 🚀 Getting Started

To run the application locally, follow these simple steps:

1. **Clone & Navigate** to the repository directory.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Start the Local Development Server**:
   ```bash
   npm run dev
   ```
4. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📂 Project Organization & Component Boundaries

The codebase is structured to be modular, easy to understand in under 2 minutes, and highly reusable.

```text
Konnectstudio/
├── index.html                  # SEO-optimized HTML entry point
├── package.json                # Project dependencies and run scripts
├── src/
│   ├── main.jsx                # Application root mounting file
│   ├── index.css               # Global styling variables, custom scrollbars, and fonts (Outfit)
│   ├── App.jsx                 # Main state hub & layout coordinator
│   ├── App.css                 # Desktop & Mobile responsive styling sheets
│   ├── data/
│   │   └── bookings.json       # Initial bookings dataset (Data Source)
│   └── components/
│       ├── Sidebar.jsx         # App navigation sidebar
│       ├── StatsGrid.jsx       # Dynamic key performance indicator cards
│       ├── BookingFilters.jsx  # Multi-stage searching, sorting, and filtering controls
│       ├── BookingCard.jsx     # Individual card layout container for bookings
│       ├── BookingList.jsx     # Master rendering component for Grid/Table layouts & Empty States
│       ├── BookingForm.jsx     # Form panel featuring client-side validation logic
│       └── CalEmbed.jsx        # Live interactive Cal.com scheduling iframe (Bonus Integration)
```

---

## ✨ Features Implemented

### 1. High-Contrast, Premium List View
- **Visual Hierarchy**: Clearly styled titles, subheadings, and layout grids keep the focus on client data.
- **Dynamic Views**: Switch seamlessly between a modern **Card Grid View** and a responsive **Data Table View**.
- **Distinguishable Cues**: Color-coded badges and border indicators visually signal status (`confirmed` is Emerald green, `pending` is Amber/Yellow, and `cancelled` is Crimson/Red).

### 2. Multi-Stage Filtering, Searching, & Sorting
- **Filter**: Filter bookings dynamically by status (`Confirmed`, `Pending`, `Cancelled`, or `All`).
- **Search**: Interactive search bar filters records on-the-fly by **Client Name** or **Session Type** (case-insensitive).
- **Sort**: Order records chronologically (Earliest First or Latest First).

### 3. State-Driven Form & Validations
- Form controls check fields before saving:
  - Rejects empty **Client Name** and names under 2 characters.
  - Rejects empty **Session Type** (if adding a custom type under the "Other" option).
  - Rejects booking dates in the past (validated dynamically against today's local date).
- Focus glows and inline error messages appear underneath invalid inputs to guide the user.

### 4. Interactive State Actions (Extra Mile)
- **Delete Booking**: Administrative ability to remove an entry from state with a safety confirmation prompt.
- **Cycle Status**: Direct toggle action on cards/rows to rotate status dynamically through `confirmed ➔ pending ➔ cancelled ➔ confirmed` for rapid admin editing.

### 5. Beautiful Empty State
- When search or filter returns zero matches, a custom empty state is displayed with an icon and a CTA button to quickly clear all filters and restore the list.

### 6. Live Scheduling Panel (Bonus Option)
- Includes a client-side scheduling demo with selectable date/time slots and booking confirmation, plus an embedded scheduling widget panel for quick access.
- This section is intentionally separate from the admin bookings list so embedded bookings remain clearly labeled as a bonus workflow.

---

## 🛠️ Architectural Trade-offs & Decisions

1. **Vanilla CSS vs. CSS Frameworks**:
   - **Trade-off**: Tailwind or Bootstrap would speed up styling but add external package bloat and boilerplate classes.
   - **Decision**: Used pure CSS with CSS custom variables to achieve premium transitions, backdrop blurs, customizable scrollbars, and media-query responsive designs from scratch.

2. **Date Validation Anchor**:
   - **Trade-off**: Hardcoding a reference date ensures consistent behavior but fails as real time progresses.
   - **Decision**: Implemented dynamic day comparison comparing selected date strings directly with `new Date()` formatted in local time. This prevents past bookings while keeping future bookings relative to the actual current date.

3. **Status Cycling (Rapid Edits)**:
   - **Trade-off**: A complex inline dropdown takes space and feels heavy.
   - **Decision**: Implemented a "Cycle Status" button that allows changing states in one-click, making the admin panel lightweight and highly interactive.
