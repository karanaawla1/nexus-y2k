// ═══════════════════════════════════════════════
//  NEXUS Y2K — Shared App Logic
// ═══════════════════════════════════════════════

// ── Sparkle Effect ──
const SPARKS = ['✨','🌸','💕','⭐','🦋','💫','🌟','💜','🌈','🎀'];
function spark(e) {
  const el = document.createElement('div');
  el.className = 'sparkle-el';
  el.textContent = SPARKS[Math.floor(Math.random() * SPARKS.length)];
  el.style.left = (e.clientX - 10) + 'px';
  el.style.top  = (e.clientY - 10) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

// ── Toast ──
function showToast(msg) {
  let wrap = document.getElementById('toast-container');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'toast-container';
    wrap.className = 'toast-container';
    document.body.appendChild(wrap);
  }
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.3s';
    setTimeout(() => el.remove(), 300);
  }, 2300);
}

// ── Sidebar ──
function renderSidebar(activePage) {
  const me = getMe();
  const navItems = [
    { id: 'home',          icon: '🏠', label: 'Home',          href: '../index.html' },
    { id: 'explore',       icon: '🌈', label: 'Explore',        href: 'explore.html' },
    { id: 'notifications', icon: '🔔', label: 'Notifications',  href: 'notifications.html', badge: 3 },
    { id: 'messages',      icon: '💌', label: 'Messages',       href: 'pages/messages.html' },
    { id: 'bookmarks',     icon: '🌟', label: 'Bookmarks',      href: 'pages/bookmarks.html' },
    { id: 'profile',       icon: '🦋', label: 'Profile',        href: 'profile.html' },
  ];

  return `
  <aside class="sidebar">
    <div class="logo-wrap">
      <div class="logo-icon">
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="5"  r="2.5" fill="white" opacity=".92"/>
          <circle cx="4"  cy="18" r="2.5" fill="white" opacity=".92"/>
          <circle cx="20" cy="18" r="2.5" fill="white" opacity=".92"/>
          <line x1="12" y1="7.5"  x2="4"  y2="15.5" stroke="white" stroke-width="1.8" opacity=".75" stroke-linecap="round"/>
          <line x1="12" y1="7.5"  x2="20" y2="15.5" stroke="white" stroke-width="1.8" opacity=".75" stroke-linecap="round"/>
          <line x1="6.5" y1="18"  x2="17.5" y2="18" stroke="white" stroke-width="1.8" opacity=".75" stroke-linecap="round"/>
        </svg>
      </div>
      <div>
        <div class="logo-text">Nexus</div>
        <div class="logo-tagline">where worlds connect ✦</div>
      </div>
    </div>

    ${navItems.map(item => `
      <a href="${item.href}" class="nav-item ${activePage === item.id ? 'active' : ''}">
        <span class="nav-icon">${item.icon}</span>
        <span>${item.label}</span>
        ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
      </a>
    `).join('')}

    <div class="nav-divider"></div>
    <button class="post-btn" onclick="openCompose()">✦ New Post</button>

    <div class="sidebar-profile" onclick="window.location='pages/profile.html'">
      <img src="${me.avatar}" class="sp-avatar" alt="me">
      <div>
        <div class="sp-name">${me.name}</div>
        <div class="sp-handle">${me.handle}</div>
      </div>
    </div>
  </aside>`;
}

// ── Right Panel ──
function renderRightPanel() {
  const suggestions = USERS.filter(u => !u.isMe).slice(0, 3);
  return `
  <aside class="right-panel">
    <div class="search-wrap">
      <span class="search-icon">🔍</span>
      <input type="text" placeholder="Search Nexus~ 🌸" oninput="handleSearch(this.value)">
    </div>

    <div class="live-banner" onclick="showToast('🔴 3 live worlds rn!')">
      <div class="live-dot"></div>
      <div>
        <div class="live-title">Live on Nexus 🌸</div>
        <div class="live-sub">3 worlds connecting now~</div>
      </div>
      <span style="font-size:18px">✨</span>
    </div>

    <div class="widget-card">
      <div class="widget-title">🔥 Trending Vibes</div>
      ${TRENDING.map((t, i) => `
        <div class="trend-item" onclick="spark(event);showToast('Searching ${t.tag}~')">
          <span class="trend-rank">${i + 1}</span>
          <div>
            <div class="trend-cat">${t.cat}</div>
            <div class="trend-tag">${t.tag}</div>
            <div class="trend-count">${t.n}</div>
          </div>
          ${t.fire ? '<span>🔥</span>' : ''}
        </div>`).join('')}
    </div>

    <div class="widget-card">
      <div class="widget-title">🦋 Expand Your Circle</div>
      ${suggestions.map(u => `
        <div class="suggest-user">
          <div class="su-ring"><img src="${u.avatar}" alt="${u.name}"></div>
          <div style="flex:1;min-width:0">
            <div class="su-name">${u.name}</div>
            <div class="su-handle">${u.handle}</div>
          </div>
          <button class="follow-btn" onclick="toggleFollow(this,'${u.name}')">Follow 💕</button>
        </div>`).join('')}
    </div>

    <div style="font-size:10px;font-weight:700;color:var(--t3);text-align:center;line-height:2">
      made with 💕 · Nexus © 2025 ✨
    </div>
  </aside>`;
}

// ── Post Card ──
function renderPost(post, index = 0) {
  const user = getUserById(post.userId);
  if (!user) return '';
  return `
  <article class="post-card" style="animation-delay:${index * 0.08}s" data-id="${post.id}">
    <div class="post-head">
      <div class="post-av-ring ${user.verified ? '' : 'plain'}">
        <img src="${user.avatar}" alt="${user.name}" onclick="window.location='pages/profile.html'">
      </div>
      <div style="flex:1">
        <div class="post-author">
          ${user.name}
          ${user.verified ? '<span class="verified-badge">NEXUS</span>' : ''}
        </div>
        <div class="post-handle">${user.handle} · ${post.time}</div>
      </div>
      <button class="post-menu" onclick="showToast('Options coming soon~')">···</button>
    </div>

    <div class="post-text">${processText(post.text)}</div>

    ${post.image ? `
      <div class="post-media">
        <img src="${post.image}" alt="post" loading="lazy">
        <div class="views-badge">👁 ${post.views}</div>
      </div>` : ''}

    <div class="post-actions">
      <button class="action-btn reply" onclick="showToast('💬 ${post.comments} replies~')">
        <span class="icon">💬</span>${fmt(post.comments)}
      </button>
      <button class="action-btn repost" onclick="toggleRepost(this, ${post.id})">
        <span class="icon">🔁</span><span class="rp-count">${fmt(post.reposts)}</span>
      </button>
      <button class="action-btn like ${post.liked ? 'liked' : ''}" onclick="spark(event);toggleLike(this, ${post.id})">
        <span class="icon">${post.liked ? '💖' : '🤍'}</span>
        <span class="lk-count">${fmt(post.likes)}</span>
      </button>
      <button class="action-btn share" onclick="spark(event);showToast('🔗 Link copied~')" style="margin-left:auto">
        <span class="icon">↗</span>
      </button>
      <button class="action-btn" onclick="toggleBookmark(this, ${post.id})">
        <span class="icon">${post.bookmarked ? '🌟' : '☆'}</span>
      </button>
    </div>
  </article>`;
}

// ── Interactions ──
function toggleLike(btn, id) {
  const post = POSTS.find(p => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  btn.classList.toggle('liked', post.liked);
  btn.querySelector('.icon').textContent = post.liked ? '💖' : '🤍';
  btn.querySelector('.lk-count').textContent = fmt(post.likes);
  if (post.liked) {
    const icon = btn.querySelector('.icon');
    icon.style.transform = 'scale(1.6)';
    setTimeout(() => icon.style.transform = '', 320);
    showToast('💖 Loved!');
  }
}

function toggleRepost(btn, id) {
  const post = POSTS.find(p => p.id === id);
  if (!post) return;
  post.reposted = !post.reposted;
  post.reposts += post.reposted ? 1 : -1;
  btn.querySelector('.rp-count').textContent = fmt(post.reposts);
  btn.style.color = post.reposted ? 'var(--mt)' : '';
  showToast(post.reposted ? '🔁 Reposted~ ✨' : 'Repost removed');
}

function toggleBookmark(btn, id) {
  const post = POSTS.find(p => p.id === id);
  if (!post) return;
  post.bookmarked = !post.bookmarked;
  btn.querySelector('.icon').textContent = post.bookmarked ? '🌟' : '☆';
  showToast(post.bookmarked ? '🌟 Saved to bookmarks!' : 'Removed from bookmarks');
}

function toggleFollow(btn, name) {
  const following = btn.classList.toggle('following');
  btn.textContent = following ? 'Following 💕' : 'Follow 💕';
  showToast(following ? `🦋 Following ${name}~` : `Unfollowed ${name}`);
}

function handleSearch(val) {
  if (val.length > 2) showToast(`🔍 Searching "${val}"~`);
}

// ── Compose Modal ──
function openCompose() {
  document.getElementById('compose-modal').classList.add('open');
  setTimeout(() => document.getElementById('compose-input').focus(), 100);
}
function closeCompose() {
  document.getElementById('compose-modal').classList.remove('open');
}

function renderComposeModal() {
  const me = getMe();
  return `
  <div id="compose-modal" style="display:none;position:fixed;inset:0;background:rgba(255,200,230,0.55);backdrop-filter:blur(10px);z-index:1000;align-items:center;justify-content:center" onclick="handleModalClick(event)">
    <div style="background:var(--s1);border:2px solid var(--b2);border-radius:24px;width:90%;max-width:520px;overflow:hidden;box-shadow:var(--shadow-lg);animation:popIn .35s cubic-bezier(.34,1.56,.64,1)">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:2px solid var(--b1);background:var(--grd2)">
        <h3 style="font-size:18px;background:var(--grd);-webkit-background-clip:text;-webkit-text-fill-color:transparent">Share Your Vibe ✨</h3>
        <button onclick="closeCompose()" style="width:32px;height:32px;border-radius:50%;background:var(--s3);border:2px solid var(--b2);font-size:16px;display:flex;align-items:center;justify-content:center;transition:all .2s" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform=''">✕</button>
      </div>
      <div class="compose-box" style="border:none;padding:18px 20px">
        <div class="compose-ring"><img src="${me.avatar}" alt="me"></div>
        <div class="compose-area">
          <textarea id="compose-input" class="compose-textarea" placeholder="What's your vibe today?~ 🌸" rows="4" oninput="updateCharCount(this)"></textarea>
          <div class="compose-toolbar">
            <button class="compose-tool" onclick="showToast('📷 Image upload~')">📷</button>
            <button class="compose-tool" onclick="showToast('🎬 Video~')">🎬</button>
            <button class="compose-tool" onclick="showToast('🎵 Music~')">🎵</button>
            <button class="compose-tool" onclick="showToast('🌈 Mood~')">🌈</button>
            <span class="char-count" id="modal-chars">280</span>
            <button class="submit-btn" onclick="submitPost()">Post ✦</button>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function handleModalClick(e) {
  if (e.target === e.currentTarget) closeCompose();
}

function updateCharCount(el) {
  const remaining = 280 - el.value.length;
  const counter = document.getElementById('modal-chars');
  if (counter) {
    counter.textContent = remaining;
    counter.className = 'char-count' + (remaining < 20 ? ' warn' : '');
  }
}

function submitPost() {
  const input = document.getElementById('compose-input');
  const text = input?.value.trim();
  if (!text) { showToast('⚠️ Write something bestie!'); return; }

  const me = getMe();
  const newPost = {
    id: Date.now(), userId: me.id,
    text: text + ' ✨',
    image: null,
    likes: 0, comments: 0, reposts: 0, views: '0',
    time: 'Just now', liked: false, reposted: false, bookmarked: false
  };
  POSTS.unshift(newPost);
  closeCompose();
  showToast('🌸 Posted! slay bestie ✨');

  const feed = document.getElementById('main-feed');
  if (feed) {
    const d = document.createElement('div');
    d.innerHTML = renderPost(newPost, 0);
    feed.prepend(d.firstElementChild);
  }
  if (input) input.value = '';
}

// show compose modal using display flex
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('compose-modal');
  if (modal) {
    const origOpen = openCompose;
    window.openCompose = function() {
      modal.style.display = 'flex';
      setTimeout(() => document.getElementById('compose-input')?.focus(), 100);
    };
    window.closeCompose = function() {
      modal.style.display = 'none';
    };
  }

  // ── Inject Mobile Bottom Nav ──
  injectMobileNav();
});

function injectMobileNav() {
  // Remove old if exists
  const old = document.getElementById('mobile-nav');
  if (old) old.remove();

  const inPages = window.location.pathname.includes('/pages/');
  const p = inPages ? '' : 'pages/';
  const base = inPages ? '../index.html' : 'index.html';

  // Detect active page
  const path = window.location.pathname;
  const getActive = () => {
    if (path.includes('explore'))       return 'explore';
    if (path.includes('notifications')) return 'notifications';
    if (path.includes('messages'))      return 'messages';
    if (path.includes('bookmarks'))     return 'bookmarks';
    if (path.includes('profile'))       return 'profile';
    return 'home';
  };
  const active = getActive();

  const nav = document.createElement('nav');
  nav.id = 'mobile-nav';
  nav.className = 'mobile-nav';
  nav.innerHTML = `
    <a href="${base}" class="${active==='home'?'active':''}">
      <span class="mn-icon">🏠</span>
      <span class="mn-label">Home</span>
    </a>
    <a href="${p}explore.html" class="${active==='explore'?'active':''}">
      <span class="mn-icon">🌈</span>
      <span class="mn-label">Explore</span>
    </a>
    <a href="${p}notifications.html" class="${active==='notifications'?'active':''}">
      <span class="mn-icon">🔔</span>
      <span class="mn-label">Alerts</span>
      <span class="mn-badge">3</span>
    </a>
    <a href="${p}messages.html" class="${active==='messages'?'active':''}">
      <span class="mn-icon">💌</span>
      <span class="mn-label">Messages</span>
    </a>
    <a href="${p}profile.html" class="${active==='profile'?'active':''}">
      <span class="mn-icon">🦋</span>
      <span class="mn-label">Profile</span>
    </a>`;

  document.body.appendChild(nav);

  // FAB button
  const fab = document.createElement('button');
  fab.className = 'mobile-fab';
  fab.innerHTML = '✦';
  fab.onclick = () => openCompose();
  document.body.appendChild(fab);
}