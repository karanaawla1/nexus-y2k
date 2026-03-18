<div align="center">

```
███╗   ██╗███████╗██╗  ██╗██╗   ██╗███████╗
████╗  ██║██╔════╝╚██╗██╔╝██║   ██║██╔════╝
██╔██╗ ██║█████╗   ╚███╔╝ ██║   ██║███████╗
██║╚██╗██║██╔══╝   ██╔██╗ ██║   ██║╚════██║
██║ ╚████║███████╗██╔╝ ██╗╚██████╔╝███████║
╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝
```

### ✦ *where worlds connect* ✦

**A Y2K pastel social media app — pure HTML, CSS & JS. No frameworks. No build tools. Just vibes.** 🌸

<br>

![HTML](https://img.shields.io/badge/HTML5-ff6eb4?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-c084fc?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-67e8f9?style=for-the-badge&logo=javascript&logoColor=black)
![No Framework](https://img.shields.io/badge/No_Framework-fbbf24?style=for-the-badge&logoColor=black)

</div>

---

## ✨ what is nexus?

> *"Products feel magical not from features — it's the micro-moments between actions. The animations, the empty states, the error messages. That's where the soul lives."*

Nexus is a fully functional **Y2K pastel-themed social media frontend** built with zero dependencies. Open `index.html` and it just works — no npm install, no webpack, no nonsense.

---

## 🚀 quick start

```bash
# clone the repo
git clone https://github.com/karanaawla1/nexus-y2k.git

# open in browser — that's literally it
open nexus-y2k/index.html
```

> **Or just download the ZIP, extract it, and double-click `index.html`.** Done. Live. 🌸

---

## 🗂️ file structure

```
nexus-y2k/
│
├── 📄 index.html                  ← home feed
│
├── 📁 pages/
│   ├── 📄 explore.html            ← trending + photos + people
│   ├── 📄 notifications.html      ← all your pings
│   ├── 📄 messages.html           ← chat interface
│   ├── 📄 bookmarks.html          ← saved posts
│   └── 📄 profile.html            ← your world
│
├── 📁 css/
│   └── 🎨 main.css                ← everything pretty
│
├── 📁 js/
│   ├── 🖼️  images.js              ← swap images here
│   ├── 🗄️  data.js                ← mock users + posts
│   └── ⚙️  app.js                 ← shared logic + components
│
└── 📁 images/
    └── favicon.svg                ← the nexus logo
```

---

## 🌈 pages at a glance

| page | what's inside |
|------|--------------|
| 🏠 **Home** | stories · feed · compose · like · repost · bookmark |
| 🌈 **Explore** | trending topics · photo grid · people search |
| 🔔 **Notifications** | all · mentions · likes · follows · mark read |
| 💌 **Messages** | chat list · real-time conversation UI · send messages |
| 🌟 **Bookmarks** | saved posts · media tab · remove + clear all |
| 🦋 **Profile** | SVG banner · stats · posts · media · liked tabs |

---

## 🎨 design system

```
Colors ────────────────────────────────────
  Primary     #ff6eb4   ██  Hot Pink
  Secondary   #c084fc   ██  Lavender
  Accent      #67e8f9   ██  Cyber Cyan
  Background  #fdf0f8   ██  Blush White
  Dark Mode   #0e0a14   ██  Deep Purple Black

Fonts ─────────────────────────────────────
  Display     Fredoka One   — bubbly, bold, iconic
  Body        Nunito        — rounded, warm, readable
```

---

## 📱 features

```
✦ 6 fully navigable pages
✦ dark mode toggle — remembered across sessions
✦ mobile responsive — bottom nav + FAB button
✦ sparkle animation on every interaction ✨
✦ like, repost, bookmark, share — all working
✦ post composer — live posts appear in feed
✦ real chat interface with send functionality
✦ stories bar with gradient rings
✦ trending topics + explore photo grid
✦ Y2K pastel aesthetic — light + dark
```

---

## 🌙 dark mode

The toggle is in the sidebar next to the Nexus logo. Your preference is saved to `localStorage` — so every time you come back, your vibe is remembered. 💜

---

## 🖼️ swap your own images

Open `js/images.js` and replace the URLs:

```js
const IMAGES = {
  avatars: {
    arjun: "https://your-image.com/arjun.jpg",
  },
  posts: [
    "https://your-image.com/post1.jpg",
  ],
};
```

---

## 🚀 deploy in 30 seconds

**Netlify Drop** — no account needed:
1. Go to **[app.netlify.com/drop](https://app.netlify.com/drop)**
2. Drag your `nexus-y2k` folder onto the page
3. Get a live URL instantly ✦

---

## 🛠️ tech stack

| what | how |
|------|-----|
| Structure | Semantic HTML5 |
| Styling | Pure CSS3 — variables, animations, grid, flexbox |
| Logic | Vanilla JavaScript — no jQuery, no React |
| Fonts | Google Fonts — Fredoka One + Nunito |
| Images | Picsum Photos + Pravatar (placeholders) |
| Deploy | Netlify / GitHub Pages / Vercel |

---

## 🤍 interactions

```
🤍 → 💖     like a post
🔁          repost it
🌟          save to bookmarks
✦           open compose modal
💌          open a chat
🌙 / ☀️     toggle dark / light mode
✨           sparkle on every click
```

---

<div align="center">

**made with 💕 by [@karanaawla1](https://github.com/karanaawla1)**

*Nexus Y2K — where worlds connect ✦*

</div>
