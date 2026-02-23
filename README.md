# Andrew Hawkinson — About Me (Single Page Web Application)

A responsive, single-page personal portfolio web application built as the capstone project for **ICS 499: Software Engineering and Capstone** at **Metropolitan State University**.

---

## About the Project

This project serves as a personal "About Me" page showcasing academic background, technical skills, and project experience. It was built from scratch using only vanilla HTML, CSS, and JavaScript — no frameworks or external libraries.

> **Note:** This repository represents the original class submission. A full redesign is planned for [andrewhawkinson.dev](https://andrewhawkinson.dev), rebuilding it from the ground up as a more complete DevOps-focused personal site.

---

## Features

- Sticky navigation bar with smooth scrolling and active link highlighting
- Hero section with animated gradient background
- About / Education section with degree history
- Skills section with animated progress bars (triggered on scroll via IntersectionObserver)
- Project cards with fade-in animations and links to GitHub repos
- Contact section with email, LinkedIn, and GitHub links
- Dark mode toggle with `localStorage` persistence
- Fully responsive design (mobile, tablet, desktop)
- Print stylesheet

---

## Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Markup     | HTML5                   |
| Styling    | CSS3 (custom properties, grid, flexbox, animations) |
| Behavior   | Vanilla JavaScript (ES6+) |
| Local Dev  | XAMPP (Apache)          |
| Version Control | Git / GitHub       |

---

## Project Structure

```
onepage/
├── index.html          # Main page
├── assets/
│   ├── style.css       # All styles and responsive breakpoints
│   └── scripts.js      # All interactivity and animations
└── public_html         # Deployment directory
```

---

## Running Locally

1. Clone the repo:
   ```bash
   git clone https://github.com/Hawk1nson/one-page.git
   ```
2. Place the folder inside your XAMPP `htdocs` directory (or serve with any static file server).
3. Start Apache in XAMPP and navigate to `http://localhost/onepage/`.

---

## Academic Context

- **Course:** ICS 499 — Software Engineering and Capstone
- **Institution:** Metropolitan State University
- **Degree Program:** Bachelor of Science in Computer Information Technology (Expected May 2026)

---

## Future Plans

This repository is a snapshot of the class submission. The domain [andrewhawkinson.dev](https://andrewhawkinson.dev) has been purchased and a new, full-featured DevOps-oriented personal site will be built in its place.

---

&copy; 2026 Andrew Hawkinson
