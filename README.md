# 🚀 AppVerse — Modern App Listing Platform

AppVerse is a responsive, modern web application built using React + Vite that displays a collection of applications with detailed information, live search, filtering, installation tracking, and charts visualization.  
It is designed following best UI/UX practices and works smoothly across all devices.

---

## 🌐 Live Demo

🔗 [Deployed Link (Netlify)](https://meek-salamander-5dbc89.netlify.app/)
🔗 [Deployed Link (Github)](https://limon-l.github.io/hero-app-io2/)

## 🧭 Navigation

- Home — Overview with banner, state stats, and top apps.
- Apps — Explore all available applications with live search and filters.
- Installation — View your installed apps stored in `localStorage`.
- Error Page — Custom error screen for invalid routes.

---

## 🧱 Layout & Data Design

### Header

- Contains logo (navigates to Home on click).
- Navigation links: `Home`, `Apps`, `Installation`.
- Active route indication using styled links.
- **Contribution Button** → Linked to developer’s GitHub profile.

### Footer

- Custom-designed footer built with creativity using Tailwind CSS gradients and responsive layout.

### JSON Data

Created a `apps.json` file containing **35 app objects** with:

```json
{
  "image": "string",
  "title": "string",
  "companyName": "string",
  "id": "number",
  "description": "string",
  "size": "number",
  "reviews": "number",
  "ratingAvg": "number",
  "downloads": "number",
  "ratings": [
    { "name": "1 star", "count": "number" },
    { "name": "2 star", "count": "number" },
    { "name": "3 star", "count": "number" },
    { "name": "4 star", "count": "number" },
    { "name": "5 star", "count": "number" }
  ]
}
```
