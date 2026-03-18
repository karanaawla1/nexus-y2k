// ═══════════════════════════════════════════════
//  NEXUS Y2K — Mock Data
// ═══════════════════════════════════════════════

const USERS = [
  {
    id: 1, name: "Arjun Mehta", handle: "@arjun_m",
    avatar: IMAGES.avatars.arjun,
    bio: "Building things that matter 🚀 @StudioNova — crafting digital experiences one pixel at a time ✨",
    location: "Mumbai, India", website: "arjunmehta.io", joined: "March 2021",
    followers: 14800, following: 342, posts: 892,
    verified: true, isMe: true
  },
  {
    id: 2, name: "Priya Sharma", handle: "@priya.designs",
    avatar: IMAGES.avatars.priya,
    bio: "UI/UX designer. Coffee first, pixels second ☕ Making the world prettier 🌸",
    location: "Bangalore", website: "priyaui.in", joined: "Jan 2020",
    followers: 8920, following: 210, posts: 540, verified: true, isMe: false
  },
  {
    id: 3, name: "Rohan Kapoor", handle: "@rohan.codes",
    avatar: IMAGES.avatars.rohan,
    bio: "Full-stack dev. Open source contributor. Building @OpenDevLabs 💻",
    location: "Delhi", website: "rohan.dev", joined: "June 2019",
    followers: 22400, following: 890, posts: 1204, verified: false, isMe: false
  },
  {
    id: 4, name: "Sneha Nair", handle: "@sneha_creates",
    avatar: IMAGES.avatars.sneha,
    bio: "Creative director. Typography nerd. Always traveling 🌍✈️",
    location: "Kochi", website: "sneha.co", joined: "May 2020",
    followers: 31200, following: 512, posts: 780, verified: true, isMe: false
  },
  {
    id: 5, name: "Vikram Tiwari", handle: "@vikram.ux",
    avatar: IMAGES.avatars.vikram,
    bio: "Sr. Product Manager @TechBridge. Ex-Flipkart. Writing about product strategy 💡",
    location: "Pune", website: "vikrampm.com", joined: "Aug 2018",
    followers: 9870, following: 344, posts: 456, verified: false, isMe: false
  },
  {
    id: 6, name: "Ananya Roy", handle: "@ananya.dev",
    avatar: IMAGES.avatars.ananya,
    bio: "Frontend developer. React & Next.js. Making the web prettier 💫",
    location: "Kolkata", website: "ananya.codes", joined: "Oct 2021",
    followers: 5640, following: 210, posts: 320, verified: false, isMe: false
  }
];

const POSTS = [
  {
    id: 1, userId: 2,
    text: "Just shipped a new design system 🎨 3 months of work, 200+ components, full dark mode support. The amount of edge cases in a button component alone is unhinged 🧵✨",
    image: IMAGES.posts[0],
    likes: 847, comments: 93, reposts: 124, views: "12.4K",
    time: "2h", liked: false, reposted: false, bookmarked: false
  },
  {
    id: 2, userId: 3,
    text: "hot take: senior engineers spend 80% of their time on communication, not code 💻\n\nthe best code you write is documentation that helps your team ship faster ✨\n\n#engineering #softskills",
    image: null,
    likes: 2340, comments: 187, reposts: 412, views: "34.1K",
    time: "4h", liked: true, reposted: false, bookmarked: true
  },
  {
    id: 3, userId: 4,
    text: "golden hour + film camera 🌅 exploring Lisbon backstreets — every corner is literally a postcard 🌸 the colors, the light, the vibe... unreal 😭",
    image: IMAGES.posts[1],
    likes: 4120, comments: 234, reposts: 89, views: "58.7K",
    time: "6h", liked: false, reposted: false, bookmarked: false
  },
  {
    id: 4, userId: 5,
    text: "5 things i wish someone told me before my first PM role 💭\n\n① say no, not yes\n② data tells what, not why\n③ roadmaps lie — strategy wins\n④ ship fast, learn faster\n⑤ trust your engineers\n\n#product #career",
    image: null,
    likes: 3890, comments: 341, reposts: 876, views: "89K",
    time: "8h", liked: false, reposted: true, bookmarked: false
  },
  {
    id: 5, userId: 6,
    text: "finally switched to neovim full time after 4 years on VS Code 💻 the learning curve is REAL but 3 weeks in and i'm genuinely faster. the mental model click is worth it\n\n#webdev #vim",
    image: IMAGES.posts[2],
    likes: 1230, comments: 156, reposts: 198, views: "22.3K",
    time: "11h", liked: false, reposted: false, bookmarked: false
  },
  {
    id: 6, userId: 1,
    text: "products feel magical not because of features — it's the micro-moments between actions. the animations, the empty states, the error messages. that's where the soul lives 🌸✨",
    image: null,
    likes: 5670, comments: 412, reposts: 1023, views: "120K",
    time: "1d", liked: true, reposted: false, bookmarked: true
  }
];

const STORIES = [
  { id: 1, userId: 2, seen: false },
  { id: 2, userId: 3, seen: false },
  { id: 3, userId: 4, seen: true  },
  { id: 4, userId: 5, seen: false },
  { id: 5, userId: 6, seen: true  },
];

const TRENDING = [
  { id: 1, cat: "Technology ✨", tag: "#OpenAI",     n: "84.2K posts", fire: true  },
  { id: 2, cat: "Design 🎨",     tag: "#UIDesign",   n: "32.1K posts", fire: false },
  { id: 3, cat: "Dev 💻",        tag: "#JavaScript", n: "56.8K posts", fire: false },
  { id: 4, cat: "Business 💪",   tag: "#StartupLife",n: "21.4K posts", fire: false },
  { id: 5, cat: "India 🌸",      tag: "#MadeInIndia",n: "142K posts",  fire: false },
];

const NOTIFICATIONS = [
  { id: 1, type: "like",    userId: 2, text: "loved your post about micro-moments 💖",           time: "2m",  unread: true  },
  { id: 2, type: "follow",  userId: 3, text: "joined your Nexus 🦋",                             time: "15m", unread: true  },
  { id: 3, type: "comment", userId: 4, text: 'replied: "this is SO real bestie ✨"',              time: "1h",  unread: true  },
  { id: 4, type: "repost",  userId: 5, text: "reposted your thread 🌸",                          time: "2h",  unread: false },
  { id: 5, type: "like",    userId: 6, text: "and 47 others loved your post 💕",                 time: "3h",  unread: false },
  { id: 6, type: "comment", userId: 2, text: 'commented: "design systems girlies rise up 🎨"',  time: "5h",  unread: false },
  { id: 7, type: "follow",  userId: 4, text: "started following you back 🌸",                    time: "8h",  unread: false },
];

// ── Helpers ──
function getUserById(id) { return USERS.find(u => u.id === id); }
function getMe()         { return USERS.find(u => u.isMe); }
function fmt(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return String(n);
}
function processText(txt) {
  return txt
    .replace(/\n/g, '<br>')
    .replace(/#(\w+)/g, '<span class="hashtag">#$1</span>')
    .replace(/@([\w.]+)/g, '<span class="mention">@$1</span>');
}
