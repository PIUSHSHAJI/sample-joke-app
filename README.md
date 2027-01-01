# ⚡ Minimalist Joke Generator `v3.0`

![Views](https://visitor-badge.laobi.icu/badge?page_id=PIUSHSHAJI.sample-joke-app&left_color=%230f172a&right_color=%230284c7&left_text=Views)

A sleek, futuristic, and fluid front-end web application that fetches random dad jokes in real time using a public REST API—wrapped in a dark-blue glassmorphism UI with smooth animations, auto-play, and local favorites.

## 🚀 Live Demo

Launch the live app on GitHub Pages: **[View Live App](https://piushshaji.github.io/sample-joke-app/)**

## ✨ What's New in v3.0

- **Fluid Ambient UI:** Animated dark-blue and cyan drifting orbs behind a frosted glass card with *Space Grotesk* and *Inter* typography.
- **Smooth Transitions:** Fade-and-lift animations when loading fresh jokes.
- **Auto-Play Mode:** Hands-free mode that fetches a new joke every 10 seconds with a live progress bar.
- **Favorites Drawer:** Save and manage your best jokes locally in the browser using `localStorage` (no account or database needed).
- **One-Click Copy:** Instantly copy the current joke to your clipboard with toast feedback.
- **Session Counter:** Tracks how many jokes you've read during your current visit.
- **Keyboard Shortcuts:** Navigate effortlessly without touching your mouse.

## ⌨️ Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `Space` / `Enter` | Fetch a new joke |
| `C` | Copy the current joke |
| `S` | Save or remove from Favorites |

## 🛠️ Built With

- **HTML5** — Semantic layout and accessible structure
- **CSS3** — Glassmorphism, CSS variables, keyframe animations, and responsive design
- **JavaScript (ES6+)** — Asynchronous `fetch()` API handling, Clipboard API, timers, and `localStorage` persistence
- **API** — [icanhazdadjoke](https://icanhazdadjoke.com/api) public REST endpoint

## 📂 Project Structure

```text
sample-joke-app/
├── index.html   # App layout and semantic markup
├── style.css    # Futuristic glass UI and fluid animations
├── script.js    # API fetching, auto-play, shortcuts, and favorites
└── README.md    # Project documentation
```

## 🔧 Running Locally

No build tools or dependencies required:

1. Clone the repository:
   ```bash
   git clone [https://github.com/PIUSHSHAJI/sample-joke-app.git](https://github.com/PIUSHSHAJI/sample-joke-app.git)
   ```
2. Open `index.html` directly in your browser (or use the Live Server extension in VS Code).

---

*Built by [PIUSHSHAJI](https://github.com/PIUSHSHAJI) • Latest release: `v3.0.0`*
