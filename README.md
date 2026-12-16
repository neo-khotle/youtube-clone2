# youtube-clone2

A responsive YouTube homepage clone built with semantic HTML5, CSS3, and vanilla JavaScript. Designed to closely replicate YouTube's layout across desktop, tablet, and mobile devices while adding interactive UI features without external libraries or frameworks.

## Live Demo

- **Live Site:** https://neo-khotle.github.io/youtube-clone2/
---

## Features

### Responsive Layout & UI
- **Sticky Navigation Header:** Includes the sidebar toggle button, YouTube logo, search bar, voice search button, Create button, notifications icon, and user profile button.
- **Responsive CSS Grid:** Automatically adjusts from **3 columns** on desktop (`≥ 1024px`), to **2 columns** on tablet (`768px–1023px`), to **1 column** on mobile (`≤ 767px`).
- **Hover Video Previews (CSS):** Hovering over desktop video thumbnails smoothly fades in a muted, looping `.mp4` preview alongside the video duration badge.
- **Semantic & Accessible HTML5:** Structured with `<header>`, `<aside>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`, `<dialog>`, and ARIA attributes.

### Interactive JavaScript Features
- **Collapsible Sidebar & Mobile Drawer:**
  - **Desktop (`≥ 1024px`):** Clicking the menu button collapses the sidebar from `235px` to a `72px` icon-only rail and expands the video feed.
  - **Tablet & Mobile (`< 1024px`):** Clicking the menu button slides open a full-height navigation drawer over a dimmed backdrop (closable via the drawer button, backdrop click, or `Esc` key).
- **Live Video Search & Expandable Mobile Search Bar:**
  - Filters video cards in real time by **title** or **channel name**, prevents page reload on form submit, and shows a `"No videos found."` message when there are no matches.
  - On mobile (`≤ 767px`), tapping the magnifying glass expands a full-width search bar with a back button (`←`) that closes search and restores the feed.
- **Click-to-Watch Video Player Modal:**
  - Uses event delegation on `.video-grid` to open any clicked video in a native HTML5 `<dialog>` modal with playback controls, channel avatar, name, and view stats.
  - Automatically pauses playback and clears the video source whenever the modal is closed (button, backdrop click, or `Esc`).

---

## Tech Stack

- **HTML5** (Semantic Elements & `<dialog>` API)
- **CSS3** (Flexbox, CSS Grid, Media Queries, Transitions)
- **Vanilla JavaScript (ES6+)** (DOM Manipulation, Event Delegation)
- **Google Fonts (`Roboto`) & Material Icons**

---

## Project Structure

```text
├── index.html      # Semantic HTML5 structure and video cards
├── style.css       # Responsive styling (Desktop, Tablet, Mobile)
├── script.js       # Sidebar toggle, live search, and video modal logic
├── README.md       # Project documentation
└── assets/         # Icons, channel avatars, and favicon
```

---

## Getting Started

To run this project locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/neo-khotle/youtube-clone2.git
   ```
2. **Open the project folder:**
   ```bash
   cd youtube-clone2
   ```
3. **Launch in your browser:**
   Open `index.html` directly in your browser, or run it using the **Live Server** extension in VS Code / Cursor.

---

## Deployment

Deployed statically on **Netlify**. Ensure all files—including the `assets/` folder with exact lowercase filenames—are committed to the repository so all icons and images load cleanly in production.

---

## Key Takeaways

- Writing semantic HTML makes CSS layouts and JavaScript selectors cleaner and easier to maintain.
- Core vanilla JavaScript patterns like `classList.toggle()`, `closest()` event delegation, and the HTML5 `<dialog>` API can power interactive features cleanly without frameworks.
- Testing across desktop, tablet, and mobile breakpoints helps catch responsive UX details like expandable search bars and slide-out drawers.

---

## Acknowledgements

- Built as part of the **Zaio YouTube Clone** project.
- Video previews and sample thumbnails used for educational demonstration purposes.