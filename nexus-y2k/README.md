# ✦ Nexus Y2K — Social Media App
> Where Worlds Connect 🌸✨

A full Y2K pastel-themed social media frontend built with pure HTML, CSS & JavaScript. No frameworks, no build tools — just open and enjoy!

---

## 🚀 Quick Start

1. Extract the ZIP
2. Open `index.html` in your browser
3. That's it! ✨

---

## 📁 Project Structure

```
nexus-y2k/
├── index.html              ← Home Feed (main page)
├── pages/
│   ├── explore.html        ← Explore / Search
│   ├── notifications.html  ← Notifications
│   └── profile.html        ← User Profile
├── css/
│   └── main.css            ← Full stylesheet (Y2K theme)
├── js/
│   ├── images.js           ← Image URL configuration
│   ├── data.js             ← Mock users, posts, stories
│   └── app.js              ← Shared components & logic
└── images/
    └── favicon.svg         ← Nexus logo favicon
```

---

## 🌈 Pages & Features

### Home Feed (`index.html`)
- Stories bar with gradient rings
- Post compose box with modal
- Full feed with like, repost, bookmark, share
- Load more posts button

### Explore (`pages/explore.html`)
- Search bar
- Trending topics with rank
- Photo grid (Instagram-style)
- People tab with follow button

### Notifications (`pages/notifications.html`)
- All / Mentions / Likes / Follows tabs
- Unread indicators with pink dot
- "Mark all read" button
- Click to mark individual read

### Profile (`pages/profile.html`)
- Animated SVG banner art
- Posts / Replies / Media / Liked tabs
- Stats: Following, Followers, Posts
- Edit profile button

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary | `#ff6eb4` (Pink) |
| Secondary | `#c084fc` (Lavender) |
| Accent | `#67e8f9` (Cyan) |
| Background | `#fdf0f8` |
| Font | Fredoka One + Nunito |

---

## 🖼️ Swapping Images

Edit `js/images.js` to use your own images:

```js
const IMAGES = {
  avatars: {
    arjun: "your-image-url.jpg",
    // ...
  },
  posts: [
    "your-post-image-1.jpg",
    // ...
  ],
};
```

---

## ✦ Interactions

| Action | Result |
|--------|--------|
| Click Like 🤍 | Turns 💖 + count goes up |
| Click Follow | "Following 💕" state |
| Click story | Toast notification |
| Type + Post | New post appears in feed |
| Click notif | Marks as read |
| Explore tabs | Content switches |
| Any interaction | ✨ Sparkle animation |

---

made with 💕 · Nexus © 2025 ✨
