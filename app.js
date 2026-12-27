// Kotha — Real-time Conversational Web App (Pure HTML/CSS/JS + Firebase Modular SDK)

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-analytics.js";
import {
  getAuth,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js";
import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  limitToLast,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js";

// Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDOHC7d-A349VpXuNrRh2BUWBEcXO1QvEM",
  authDomain: "afnan-cd689.firebaseapp.com",
  projectId: "afnan-cd689",
  storageBucket: "afnan-cd689.firebasestorage.app",
  messagingSenderId: "1090742905468",
  appId: "1:1090742905468:web:bbc5f219cceb4f8f6ff7f9",
  measurementId: "G-HLLS77ZQWX",
};

const app = initializeApp(firebaseConfig);
try {
  getAnalytics(app);
} catch (_) {
  // Ignore analytics blocking in privacy-focused browsers
}
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// Constants
const AVATAR_COLORS = [
  "#0f766e",
  "#1d4ed8",
  "#6d28d9",
  "#be123c",
  "#c2410c",
  "#15803d",
  "#334155",
  "#0e7490",
];

const AVATAR_PRESETS = ["🙂", "😎", "🧑‍💻", "🎨", "☕", "🌿", "🎧", "🚀", "🌙", "🦊", "🐱", "🐼"];

const GROUP_SYMBOLS = ["💬", "👥", "🎮", "📚", "☕", "🎉", "💼", "🌍", "🎵", "⚡", "🏠", "🌟"];

const EMOJI_DATA = [
  {
    id: "smileys",
    icon: "😊",
    label: "Smileys",
    items: [
      ["😀", "grin happy smile"], ["😃", "smile joy"], ["😄", "laugh happy"], ["😁", "grin beam"],
      ["😅", "sweat laugh nervous"], ["😂", "lol tears laugh"], ["🤣", "rofl laugh"], ["😊", "blush happy warm"],
      ["😇", "angel innocent"], ["🙂", "slight smile"], ["😉", "wink"], ["😍", "love heart eyes"],
      ["🥰", "hearts adore"], ["😘", "kiss love"], ["😋", "yum food"], ["😎", "cool sunglasses"],
      ["🤩", "star eyes excited"], ["🥳", "party celebrate"], ["😏", "smirk"], ["🤔", "think"],
      ["🫡", "salute respect"], ["😴", "sleep tired"], ["😮", "wow surprised"], ["🥺", "plead cute"],
      ["😢", "cry sad"], ["😭", "sob cry"], ["😤", "huff annoyed"], ["😡", "angry mad"],
      ["🤯", "mind blown"], ["🤗", "hug warm"], ["🤭", "giggle shy"], ["😬", "awkward cringe"],
    ],
  },
  {
    id: "gestures",
    icon: "👍",
    label: "Hands",
    items: [
      ["👍", "thumbs up yes ok"], ["👎", "thumbs down no"], ["👌", "ok perfect"], ["✌️", "peace victory"],
      ["🤞", "fingers crossed luck"], ["🤟", "love you"], ["🤘", "rock"], ["👋", "wave hello bye"],
      ["🤝", "handshake deal"], ["👏", "clap bravo"], ["🙌", "raise hands yay"], ["🙏", "pray thanks please"],
      ["💪", "strong flex"], ["🫶", "heart hands love"], ["✍️", "write"], ["👀", "eyes look"],
      ["🫡", "salute"], ["🤷", "shrug idk"], ["🤦", "facepalm"], ["☝️", "point up"],
      ["👉", "point right"], ["👈", "point left"], ["🎉", "party popper"], ["✨", "sparkles shine"],
    ],
  },
  {
    id: "hearts",
    icon: "❤️",
    label: "Hearts",
    items: [
      ["❤️", "red heart love"], ["🧡", "orange heart"], ["💛", "yellow heart"], ["💚", "green heart"],
      ["💙", "blue heart"], ["💜", "purple heart"], ["🤎", "brown heart"], ["🖤", "black heart"],
      ["🤍", "white heart"], ["💖", "sparkling heart"], ["💗", "growing heart"], ["💓", "beating heart"],
      ["💞", "revolving hearts"], ["💕", "two hearts"], ["💘", "cupid heart"], ["💔", "broken heart"],
      ["🔥", "fire lit hot"], ["💯", "hundred 100"], ["⭐", "star"], ["🌟", "glowing star"],
      ["💫", "dizzy star"], ["⚡", "lightning bolt"], ["🎊", "confetti"], ["🏆", "trophy win"],
    ],
  },
  {
    id: "food",
    icon: "☕",
    label: "Food",
    items: [
      ["☕", "coffee tea cup"], ["🍵", "green tea matcha"], ["🧋", "boba bubble tea"], ["🥤", "drink soda"],
      ["🍕", "pizza"], ["🍔", "burger"], ["🍟", "fries"], ["🌮", "taco"],
      ["🍜", "noodles ramen"], ["🍛", "curry rice"], ["🍚", "rice"], ["🍣", "sushi"],
      ["🍰", "cake dessert"], ["🎂", "birthday cake"], ["🍪", "cookie"], ["🍩", "donut"],
      ["🍫", "chocolate"], ["🍦", "ice cream"], ["🍉", "watermelon"], ["🍓", "strawberry"],
      ["🥭", "mango"], ["🍎", "apple"], ["🥑", "avocado"], ["🍿", "popcorn movie"],
    ],
  },
  {
    id: "nature",
    icon: "🌿",
    label: "Nature",
    items: [
      ["🌿", "leaf plant nature"], ["🌱", "seedling grow"], ["🌸", "cherry blossom flower"], ["🌹", "rose flower"],
      ["🌻", "sunflower"], ["🌴", "palm tree"], ["☀️", "sun sunny"], ["🌙", "moon night"],
      ["⛅", "cloud sun"], ["🌧️", "rain"], ["⛈️", "storm"], ["🌈", "rainbow"],
      ["🌊", "ocean wave"], ["🐶", "dog puppy"], ["🐱", "cat kitty"], ["🐼", "panda"],
      ["🦊", "fox"], ["🦁", "lion"], ["butterfly", ""], ["🦋", "butterfly"],
      ["🐝", "bee"], ["🕊️", "dove peace"], ["🐢", "turtle"], ["🐬", "dolphin"],
    ].filter(([e]) => e !== "butterfly"),
  },
  {
    id: "objects",
    icon: "🎧",
    label: "Activity",
    items: [
      ["🎧", "headphones music"], ["🎵", "music note"], ["🎸", "guitar"], ["🎮", "gaming controller"],
      ["⚽", "football soccer"], ["🏏", "cricket"], ["🏀", "basketball"], ["🏆", "trophy"],
      ["📚", "books study"], ["💻", "laptop code work"], ["📱", "phone mobile"], ["📷", "camera photo"],
      ["🎬", "movie film"], ["✈️", "plane travel"], ["🚗", "car drive"], ["🏠", "home house"],
      ["💡", "idea bulb"], ["📌", "pin note"], ["⏰", "alarm clock time"], ["📅", "calendar date"],
      ["🎁", "gift present"], ["💼", "work briefcase"], ["🔒", "lock private"], ["✅", "check done"],
    ],
  },
];

const FIRESTORE_RULES_SNIPPET = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function signedIn() {
      return request.auth != null;
    }
    function isSelf(uid) {
      return signedIn() && request.auth.uid == uid;
    }

    match /users/{uid} {
      allow read: if signedIn();
      allow create: if isSelf(uid) && request.resource.data.uid == uid;
      allow update: if isSelf(uid);
      allow delete: if false;

      match /friends/{friendUid} {
        allow read: if isSelf(uid);
        allow write: if isSelf(uid) || isSelf(friendUid);
      }
      match /nicknames/{targetUid} {
        allow read, write: if isSelf(uid);
      }
      match /blocked/{targetUid} {
        allow read: if isSelf(uid) || isSelf(targetUid);
        allow write: if isSelf(uid);
      }
    }

    match /usernames/{uname} {
      allow read: if signedIn();
      allow create: if signedIn() && request.resource.data.uid == request.auth.uid;
      allow update, delete: if signedIn() && resource.data.uid == request.auth.uid;
    }

    match /friendRequests/{reqId} {
      allow get: if signedIn() && (resource == null || resource.data.fromUid == request.auth.uid || resource.data.toUid == request.auth.uid);
      allow list: if signedIn() && (resource.data.fromUid == request.auth.uid || resource.data.toUid == request.auth.uid);
      allow create: if signedIn() && request.resource.data.fromUid == request.auth.uid;
      allow update: if signedIn() && (resource.data.fromUid == request.auth.uid || resource.data.toUid == request.auth.uid);
      allow delete: if signedIn() && (resource.data.fromUid == request.auth.uid || resource.data.toUid == request.auth.uid);
    }

    match /conversations/{convId} {
      allow get: if signedIn() && (resource == null || request.auth.uid in resource.data.members);
      allow list: if signedIn() && request.auth.uid in resource.data.members;
      allow create: if signedIn() && request.auth.uid in request.resource.data.members;
      allow update: if signedIn() && request.auth.uid in resource.data.members;
      allow delete: if false;

      match /messages/{msgId} {
        allow read: if signedIn() && request.auth.uid in get(/databases/$(database)/documents/conversations/$(convId)).data.members;
        allow create: if signedIn() && request.auth.uid in get(/databases/$(database)/documents/conversations/$(convId)).data.members && request.resource.data.senderId == request.auth.uid;
        allow update: if signedIn() && request.auth.uid in get(/databases/$(database)/documents/conversations/$(convId)).data.members;
        allow delete: if false;
      }
    }
  }
}`;

// App State
const state = {
  authUser: null,
  myProfile: null,
  activeSection: "chats",
  chatFilter: "all",
  friendsTab: "list",
  searchQuery: "",
  activeConvId: null,
  drawerOpen: false,
  replyTo: null,
  emojiCategory: "recent",
  reactionTargetMsgId: null,
  blockedByPeer: false,
  shownPermissionWarning: false,

  conversations: [],
  messages: [],
  friends: [], // array of friendUid
  nicknames: {}, // { [uid]: string }
  blocked: new Set(), // Set of uids I blocked
  incomingRequests: [],
  outgoingRequests: [],
  usersCache: new Map(), // uid -> profile

  unsubs: [],
  msgUnsub: null,
};

// DOM References
const $ = (id) => document.getElementById(id);

const els = {
  bootScreen: $("boot-screen"),
  authScreen: $("auth-screen"),
  appShell: $("app-shell"),

  tabLogin: $("tab-login"),
  tabSignup: $("tab-signup"),
  loginForm: $("login-form"),
  signupForm: $("signup-form"),
  loginError: $("login-error"),
  signupError: $("signup-error"),
  googleBtn: $("google-signin-btn"),
  openSetupBtn: $("open-setup-guide-btn"),

  railMyAvatar: $("rail-my-avatar"),
  badgeChats: $("badge-chats"),
  badgeRequests: $("badge-requests"),
  tabIncomingCount: $("tab-incoming-count"),

  chatSearchInput: $("chat-search-input"),
  conversationList: $("conversation-list"),
  friendsListContainer: $("friends-list-container"),
  groupsListContainer: $("groups-list-container"),
  blockedListContainer: $("blocked-list-container"),

  emptyStage: $("empty-stage"),
  activeThread: $("active-thread"),
  chatHeaderAvatar: $("chat-header-avatar"),
  chatHeaderTitle: $("chat-header-title"),
  chatHeaderSubtitle: $("chat-header-subtitle"),
  messagesViewport: $("messages-viewport"),
  messagesContainer: $("messages-container"),
  blockedBanner: $("blocked-banner"),
  blockedBannerText: $("blocked-banner-text"),
  btnBannerUnblock: $("btn-banner-unblock"),
  composerWrap: $("composer-wrap"),
  replyBar: $("reply-bar"),
  replyBarAuthor: $("reply-bar-author"),
  replyBarText: $("reply-bar-text"),
  messageForm: $("message-form"),
  messageInput: $("message-input"),
  btnEmojiToggle: $("btn-emoji-toggle"),
  emojiPicker: $("emoji-picker"),
  emojiCategories: $("emoji-categories"),
  emojiSearchInput: $("emoji-search-input"),
  emojiGrid: $("emoji-grid"),

  infoDrawer: $("info-drawer"),
  drawerTitle: $("drawer-title"),
  infoDrawerBody: $("info-drawer-body"),

  modalBackdrop: $("modal-backdrop"),
  modalTitle: $("modal-title"),
  modalBody: $("modal-body"),
  toastRegion: $("toast-region"),
  reactionPopover: $("reaction-popover"),
};

// Utilities
function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeUsername(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/^@+/, "")
    .replace(/[^a-z0-9_]/g, "");
}

function getInitials(name) {
  const clean = String(name || "?").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function getDmConvId(uidA, uidB) {
  return "dm_" + [uidA, uidB].sort().join("_");
}

function getTimestampMs(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === "function") return ts.toMillis();
  if (typeof ts.seconds === "number") return ts.seconds * 1000;
  if (ts instanceof Date) return ts.getTime();
  return 0;
}

function formatListTime(ts) {
  const ms = getTimestampMs(ts);
  if (!ms) return "";
  const d = new Date(ms);
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  if (sameDay) {
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  const diffDays = Math.floor((now - d) / 86400000);
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return d.toLocaleDateString([], { weekday: "short" });
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

function formatMsgTime(ts) {
  const ms = getTimestampMs(ts);
  if (!ms) return "Sending…";
  return new Date(ms).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatDayLabel(ts) {
  const ms = getTimestampMs(ts);
  if (!ms) return "Today";
  const d = new Date(ms);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return "Today";
  const y = new Date(now);
  y.setDate(now.getDate() - 1);
  if (d.toDateString() === y.toDateString()) return "Yesterday";
  return d.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });
}

function formatLastSeen(profile) {
  if (!profile) return "";
  if (profile.isOnline) {
    if (profile.statusMode === "busy") return profile.statusText || "Busy";
    if (profile.statusMode === "away") return profile.statusText || "Away";
    return profile.statusText || "Online";
  }
  const ms = getTimestampMs(profile.lastSeen);
  if (!ms) return profile.statusText || "Offline";
  return "Last seen " + formatListTime(profile.lastSeen);
}

function isEmojiOnly(text) {
  const trimmed = String(text || "").trim();
  if (!trimmed || trimmed.length > 18) return false;
  try {
    const stripped = trimmed.replace(/\s+/g, "");
    const re = /^(\p{Extended_Pictographic}|\p{Emoji_Component})+$/u;
    return re.test(stripped);
  } catch (_) {
    return false;
  }
}

function toast(message, isError = false) {
  const node = document.createElement("div");
  node.className = "toast" + (isError ? " error" : "");
  node.textContent = message;
  els.toastRegion.appendChild(node);
  window.setTimeout(() => {
    node.style.opacity = "0";
    window.setTimeout(() => node.remove(), 180);
  }, 3200);
}

function handleFirebaseError(err, context = "") {
  const code = err?.code || "";
  console.error("[Kotha Firebase Error]", {
    context,
    code,
    message: err?.message,
    uid: state.authUser?.uid || null,
  });

  if (code === "permission-denied") {
    if (!state.shownPermissionWarning) {
      state.shownPermissionWarning = true;
      openSetupGuideModal("Firestore rules need to be updated before Kotha can read and write your data.");
    }
    toast("Firestore permission denied. Open Setup checklist for rules.", true);
    return;
  }
  if (code === "auth/operation-not-allowed") {
    toast("Enable this sign-in method in Firebase Console → Authentication.", true);
    return;
  }
  if (code === "auth/unauthorized-domain") {
    toast("Add this domain in Firebase Console → Authentication → Settings → Authorized domains.", true);
    return;
  }
  if (code === "auth/popup-blocked") {
    toast("Popup blocked. Allow popups for Google sign-in.", true);
    return;
  }
  if (code === "auth/popup-closed-by-user") {
    return;
  }
  if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
    toast("Incorrect email or password.", true);
    return;
  }
  if (code === "auth/email-already-in-use") {
    toast("An account with this email already exists.", true);
    return;
  }
  if (code === "auth/weak-password") {
    toast("Password must be at least 6 characters.", true);
    return;
  }
  if (code === "resource-exhausted") {
    toast("Firebase quota reached. Please try again later.", true);
    return;
  }
  toast(err?.message || "Something went wrong. Please try again.", true);
}

// Theme Persistence
function initTheme() {
  const saved = localStorage.getItem("kotha-theme");
  const theme = saved === "dark" || saved === "light" ? saved : "light";
  document.documentElement.setAttribute("data-theme", theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("kotha-theme", next);
}

// Recent Emoji Persistence
function getRecentEmojis() {
  try {
    const parsed = JSON.parse(localStorage.getItem("kotha-recent-emojis") || "[]");
    return Array.isArray(parsed) && parsed.length
      ? parsed.slice(0, 24)
      : ["❤️", "👍", "😂", "😊", "🙏", "🔥", "🎉", "☕"];
  } catch (_) {
    return ["❤️", "👍", "😂", "😊", "🙏", "🔥", "🎉", "☕"];
  }
}

function pushRecentEmoji(emoji) {
  const list = getRecentEmojis().filter((e) => e !== emoji);
  list.unshift(emoji);
  localStorage.setItem("kotha-recent-emojis", JSON.stringify(list.slice(0, 24)));
}

// Display Helpers (Personal Nickname Support!)
function getDisplayName(uid, fallback = "User") {
  if (uid === state.authUser?.uid) {
    return state.myProfile?.displayName || state.authUser?.displayName || "You";
  }
  const nick = state.nicknames[uid];
  if (nick && nick.trim()) return nick.trim();
  const profile = state.usersCache.get(uid);
  return profile?.displayName || fallback;
}

function getRealName(uid, fallback = "User") {
  if (uid === state.authUser?.uid) return state.myProfile?.displayName || "You";
  return state.usersCache.get(uid)?.displayName || fallback;
}

function renderAvatarHtml(profile, sizeClass = "avatar-sm", options = {}) {
  const { showStatus = false, isGroup = false, groupName = "Group", groupColor = "#0f766e", groupSymbol = "💬" } = options;
  if (isGroup) {
    const content = groupSymbol ? escapeHtml(groupSymbol) : escapeHtml(getInitials(groupName));
    return `<span class="avatar ${sizeClass}" style="background:${escapeHtml(groupColor)}"><span class="avatar-inner-clip">${content}</span></span>`;
  }
  const color = profile?.avatarColor || "#0f766e";
  const name = profile?.displayName || "?";
  let inner = escapeHtml(getInitials(name));
  if (profile?.photoData) {
    inner = `<img src="${escapeHtml(profile.photoData)}" alt="${escapeHtml(name)}" referrerpolicy="no-referrer" />`;
  } else if (profile?.avatarPreset && profile.avatarPreset !== "initials" && profile.avatarPreset !== "custom") {
    inner = `<span style="font-size:1.15em">${escapeHtml(profile.avatarPreset)}</span>`;
  }
  let dot = "";
  if (showStatus && profile?.isOnline) {
    const modeClass = profile.statusMode === "busy" ? " busy" : profile.statusMode === "away" ? " away" : "";
    dot = `<span class="avatar-dot${modeClass}" aria-hidden="true"></span>`;
  }
  return `<span class="avatar ${sizeClass}" style="background:${escapeHtml(color)}"><span class="avatar-inner-clip">${inner}</span>${dot}</span>`;
}

// Firestore Profile Cache
async function fetchUserProfile(uid, force = false) {
  if (!uid) return null;
  if (!force && state.usersCache.has(uid)) {
    return state.usersCache.get(uid);
  }
  try {
    const snap = await getDoc(doc(db, "users", uid));
    if (snap.exists()) {
      const data = { uid: snap.id, ...snap.data() };
      state.usersCache.set(uid, data);
      if (uid === state.authUser?.uid) {
        state.myProfile = data;
      }
      return data;
    }
  } catch (err) {
    handleFirebaseError(err, "fetchUserProfile");
  }
  return null;
}

async function ensureProfilesLoaded(uids) {
  const missing = [...new Set(uids)].filter((id) => id && !state.usersCache.has(id));
  if (!missing.length) return;
  await Promise.all(missing.map((id) => fetchUserProfile(id)));
}

// Ensure User Profile Exists on First Sign-In
async function ensureMyProfile(user, extra = {}) {
  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);
  if (snap.exists()) {
    const existing = { uid: snap.id, ...snap.data() };
    state.myProfile = existing;
    state.usersCache.set(user.uid, existing);
    await updateDoc(userRef, {
      isOnline: true,
      lastSeen: serverTimestamp(),
    }).catch(() => {});
    return existing;
  }

  const baseName = (extra.displayName || user.displayName || user.email?.split("@")[0] || "User").trim().slice(0, 50);
  let baseUsername = normalizeUsername(extra.username || baseName || "user").slice(0, 20);
  if (baseUsername.length < 3) baseUsername = "user" + Math.floor(100 + Math.random() * 900);

  // Try reserving unique username atomically
  let chosenUsername = baseUsername;
  for (let attempt = 0; attempt < 6; attempt++) {
    const candidate = attempt === 0 ? baseUsername : `${baseUsername}${Math.floor(100 + Math.random() * 899)}`;
    const unameRef = doc(db, "usernames", candidate);
    try {
      const claimed = await runTransaction(db, async (tx) => {
        const uSnap = await tx.get(unameRef);
        if (uSnap.exists() && uSnap.data().uid !== user.uid) {
          return false;
        }
        tx.set(unameRef, { uid: user.uid, createdAt: serverTimestamp() });
        return true;
      });
      if (claimed) {
        chosenUsername = candidate;
        break;
      }
    } catch (err) {
      if (err?.code === "permission-denied") throw err;
    }
  }

  const profileData = {
    uid: user.uid,
    displayName: baseName,
    displayNameLower: baseName.toLowerCase(),
    username: chosenUsername,
    email: user.email || "",
    emailLower: (user.email || "").toLowerCase(),
    bio: "",
    statusText: "Available",
    statusMode: "available",
    avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
    avatarPreset: "initials",
    photoData: "",
    isOnline: true,
    lastSeen: serverTimestamp(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await setDoc(userRef, profileData);
  state.myProfile = profileData;
  state.usersCache.set(user.uid, profileData);
  return profileData;
}

// Clear Active Listeners
function detachListeners() {
  state.unsubs.forEach((fn) => {
    try {
      fn();
    } catch (_) {}
  });
  state.unsubs = [];
  if (state.msgUnsub) {
    try {
      state.msgUnsub();
    } catch (_) {}
    state.msgUnsub = null;
  }
}

// Subscribe to Real-Time Workspace Streams
function attachWorkspaceListeners(uid) {
  detachListeners();

  // 1. Conversations
  const convQ = query(
    collection(db, "conversations"),
    where("members", "array-contains", uid),
    limit(60)
  );
  state.unsubs.push(
    onSnapshot(
      convQ,
      async (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => getTimestampMs(b.lastMessageAt || b.updatedAt) - getTimestampMs(a.lastMessageAt || a.updatedAt));
        state.conversations = list;

        const memberIds = [];
        list.forEach((c) => (c.members || []).forEach((m) => memberIds.push(m)));
        await ensureProfilesLoaded(memberIds);

        renderConversations();
        renderGroupsList();
        if (state.activeConvId) {
          const active = list.find((c) => c.id === state.activeConvId);
          if (!active) {
            closeActiveConversation();
          } else {
            renderChatHeader(active);
            if (state.drawerOpen) renderInfoDrawer(active);
          }
        }
        updateBadges();
      },
      (err) => handleFirebaseError(err, "conversations:list")
    )
  );

  // 2. Friends list
  state.unsubs.push(
    onSnapshot(
      collection(db, "users", uid, "friends"),
      async (snap) => {
        state.friends = snap.docs.map((d) => d.id);
        await ensureProfilesLoaded(state.friends);
        renderFriendsSection();
        updateBadges();
      },
      (err) => handleFirebaseError(err, "friends:list")
    )
  );

  // 3. Nicknames (private per user)
  state.unsubs.push(
    onSnapshot(
      collection(db, "users", uid, "nicknames"),
      (snap) => {
        const map = {};
        snap.docs.forEach((d) => {
          const n = d.data()?.nickname;
          if (n) map[d.id] = n;
        });
        state.nicknames = map;
        renderConversations();
        renderFriendsSection();
        renderGroupsList();
        if (state.activeConvId) {
          const active = state.conversations.find((c) => c.id === state.activeConvId);
          if (active) {
            renderChatHeader(active);
            renderMessages();
            if (state.drawerOpen) renderInfoDrawer(active);
          }
        }
      },
      (err) => handleFirebaseError(err, "nicknames:list")
    )
  );

  // 4. Blocked Users
  state.unsubs.push(
    onSnapshot(
      collection(db, "users", uid, "blocked"),
      async (snap) => {
        state.blocked = new Set(snap.docs.map((d) => d.id));
        await ensureProfilesLoaded([...state.blocked]);
        renderBlockedSection();
        renderFriendsSection();
        renderConversations();
        if (state.activeConvId) {
          updateComposerLockState();
          const active = state.conversations.find((c) => c.id === state.activeConvId);
          if (active && state.drawerOpen) renderInfoDrawer(active);
        }
      },
      (err) => handleFirebaseError(err, "blocked:list")
    )
  );

  // 5. Incoming Friend Requests
  const inQ = query(collection(db, "friendRequests"), where("toUid", "==", uid), limit(50));
  state.unsubs.push(
    onSnapshot(
      inQ,
      async (snap) => {
        state.incomingRequests = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .filter((r) => r.status === "pending")
          .sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
        await ensureProfilesLoaded(state.incomingRequests.map((r) => r.fromUid));
        renderFriendsSection();
        updateBadges();
      },
      (err) => handleFirebaseError(err, "friendRequests:incoming")
    )
  );

  // 6. Outgoing Friend Requests
  const outQ = query(collection(db, "friendRequests"), where("fromUid", "==", uid), limit(50));
  state.unsubs.push(
    onSnapshot(
      outQ,
      async (snap) => {
        state.outgoingRequests = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .filter((r) => r.status === "pending")
          .sort((a, b) => getTimestampMs(b.createdAt) - getTimestampMs(a.createdAt));
        await ensureProfilesLoaded(state.outgoingRequests.map((r) => r.toUid));
        renderFriendsSection();
      },
      (err) => handleFirebaseError(err, "friendRequests:outgoing")
    )
  );
}

// Presence
function setMyPresence(online) {
  if (!state.authUser) return;
  updateDoc(doc(db, "users", state.authUser.uid), {
    isOnline: online,
    lastSeen: serverTimestamp(),
  }).catch(() => {});
}

// Badge Counters
function updateBadges() {
  const uid = state.authUser?.uid;
  const reqCount = state.incomingRequests.length;
  els.badgeRequests.textContent = String(reqCount);
  els.badgeRequests.classList.toggle("hidden", reqCount === 0);
  els.tabIncomingCount.textContent = reqCount > 0 ? `(${reqCount})` : "";
  els.tabIncomingCount.classList.toggle("hidden", reqCount === 0);

  let unreadConvs = 0;
  state.conversations.forEach((c) => {
    if (isConversationUnread(c, uid)) unreadConvs++;
  });
  els.badgeChats.textContent = String(unreadConvs);
  els.badgeChats.classList.toggle("hidden", unreadConvs === 0);
}

function isConversationUnread(conv, uid) {
  if (!conv || !uid || conv.id === state.activeConvId) return false;
  if (!conv.lastMessageAt || conv.lastMessageSenderId === uid) return false;
  const lastRead = getTimestampMs(conv.lastReadAt?.[uid]);
  const lastMsg = getTimestampMs(conv.lastMessageAt);
  return lastMsg > lastRead;
}

function getPeerUid(conv) {
  if (!conv || conv.type !== "dm") return null;
  return (conv.members || []).find((m) => m !== state.authUser?.uid) || null;
}

// Render My Rail Avatar
function renderMyAvatar() {
  els.railMyAvatar.outerHTML = renderAvatarHtml(state.myProfile, "avatar-sm", { showStatus: true });
  // Re-bind reference because outerHTML replaced the span
  const newNode = document.querySelector("#open-profile-btn .avatar");
  if (newNode) {
    newNode.id = "rail-my-avatar";
    els.railMyAvatar = newNode;
  }
}

// Switch Sidebar Section
function switchSection(section) {
  state.activeSection = section;
  document.querySelectorAll(".rail-btn[data-section]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === section);
  });
  ["chats", "friends", "groups", "blocked"].forEach((s) => {
    const el = document.getElementById(`section-${s}`);
    if (el) el.classList.toggle("hidden", s !== section);
  });
  if (window.innerWidth <= 767) {
    els.appShell.classList.remove("mobile-thread-open");
  }
}

// Render Conversation List
function renderConversations() {
  const uid = state.authUser?.uid;
  const q = state.searchQuery.trim().toLowerCase();

  let items = state.conversations.filter((conv) => {
    if (state.chatFilter === "dm" && conv.type !== "dm") return false;
    if (state.chatFilter === "group" && conv.type !== "group") return false;
    if (q) {
      const title =
        conv.type === "group"
          ? conv.name || "Group"
          : getDisplayName(getPeerUid(conv), "User");
      const lastText = conv.lastMessageText || "";
      if (!title.toLowerCase().includes(q) && !lastText.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  if (!items.length) {
    els.conversationList.innerHTML = `
      <div class="empty-list">
        <p>${q ? "No matching conversations." : "No conversations yet. Add a friend or create a group to begin."}</p>
        ${!q ? `<button type="button" class="btn btn-secondary btn-sm" id="list-empty-add-btn">Find friends</button>` : ""}
      </div>`;
    const addBtn = document.getElementById("list-empty-add-btn");
    if (addBtn) addBtn.onclick = openAddFriendModal;
    return;
  }

  els.conversationList.innerHTML = items
    .map((conv) => {
      const isActive = conv.id === state.activeConvId;
      const unread = isConversationUnread(conv, uid);
      let avatarHtml = "";
      let title = "";
      if (conv.type === "group") {
        title = conv.name || "Group";
        avatarHtml = renderAvatarHtml(null, "avatar-md", {
          isGroup: true,
          groupName: title,
          groupColor: conv.avatarColor || "#0f766e",
          groupSymbol: conv.avatarSymbol || "💬",
        });
      } else {
        const peerId = getPeerUid(conv);
        const peerProfile = state.usersCache.get(peerId);
        title = getDisplayName(peerId, "Friend");
        avatarHtml = renderAvatarHtml(peerProfile, "avatar-md", {
          showStatus: !state.blocked.has(peerId),
        });
      }

      const prefix =
        conv.lastMessageSenderId === uid && conv.lastMessageType !== "system" ? "You: " : "";
      const previewText = conv.lastMessageText
        ? prefix + conv.lastMessageText
        : conv.type === "group"
        ? "Group created"
        : "Say hello 👋";
      const timeStr = formatListTime(conv.lastMessageAt || conv.updatedAt);

      return `
        <button type="button" class="list-row${isActive ? " active" : ""}" data-conv-id="${escapeHtml(conv.id)}" role="listitem">
          ${avatarHtml}
          <span class="row-body">
            <span class="row-top">
              <span class="row-title">${escapeHtml(title)}</span>
              <span class="row-time">${escapeHtml(timeStr)}</span>
            </span>
            <span class="row-bottom">
              <span class="row-preview${unread ? " unread" : ""}">${escapeHtml(previewText)}</span>
              ${unread ? '<span class="unread-mark" aria-label="Unread"></span>' : ""}
            </span>
          </span>
        </button>`;
    })
    .join("");

  els.conversationList.querySelectorAll("[data-conv-id]").forEach((btn) => {
    btn.onclick = () => openConversation(btn.dataset.convId);
  });
}

// Render Groups Sidebar Section
function renderGroupsList() {
  const groups = state.conversations.filter((c) => c.type === "group");
  if (!groups.length) {
    els.groupsListContainer.innerHTML = `
      <div class="empty-list">
        <p>Create a group to chat with several friends in one place.</p>
        <button type="button" class="btn btn-secondary btn-sm" id="groups-empty-btn">New group</button>
      </div>`;
    const btn = document.getElementById("groups-empty-btn");
    if (btn) btn.onclick = openCreateGroupModal;
    return;
  }

  els.groupsListContainer.innerHTML = groups
    .map((g) => {
      const count = (g.members || []).length;
      const avatarHtml = renderAvatarHtml(null, "avatar-md", {
        isGroup: true,
        groupName: g.name || "Group",
        groupColor: g.avatarColor || "#0f766e",
        groupSymbol: g.avatarSymbol || "💬",
      });
      return `
        <button type="button" class="list-row${g.id === state.activeConvId ? " active" : ""}" data-group-id="${escapeHtml(g.id)}">
          ${avatarHtml}
          <span class="row-body">
            <span class="row-top">
              <span class="row-title">${escapeHtml(g.name || "Group")}</span>
              <span class="row-time">${escapeHtml(formatListTime(g.lastMessageAt || g.updatedAt))}</span>
            </span>
            <span class="row-bottom">
              <span class="row-preview">${count} member${count === 1 ? "" : "s"}${g.description ? " · " + escapeHtml(g.description) : ""}</span>
            </span>
          </span>
        </button>`;
    })
    .join("");

  els.groupsListContainer.querySelectorAll("[data-group-id]").forEach((btn) => {
    btn.onclick = () => {
      switchSection("chats");
      openConversation(btn.dataset.groupId);
    };
  });
}

// Render Friends & Requests Section
function renderFriendsSection() {
  if (state.friendsTab === "list") {
    const visible = state.friends.filter((uid) => !state.blocked.has(uid));
    if (!visible.length) {
      els.friendsListContainer.innerHTML = `
        <div class="empty-list">
          <p>No friends added yet. Search by username or email to send a request.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="friends-empty-add-btn">Add friend</button>
        </div>`;
      const btn = document.getElementById("friends-empty-add-btn");
      if (btn) btn.onclick = openAddFriendModal;
      return;
    }

    els.friendsListContainer.innerHTML = visible
      .map((fUid) => {
        const p = state.usersCache.get(fUid);
        const nick = state.nicknames[fUid];
        const displayName = nick || p?.displayName || "Friend";
        const subParts = [];
        if (nick && p?.displayName) subParts.push(p.displayName);
        if (p?.username) subParts.push("@" + p.username);
        else if (p?.email) subParts.push(p.email);
        const statusLabel = formatLastSeen(p);

        return `
          <div class="contact-card">
            <div class="contact-card-top">
              ${renderAvatarHtml(p, "avatar-md", { showStatus: true })}
              <div class="contact-meta">
                <div class="contact-name">${escapeHtml(displayName)}</div>
                <div class="contact-sub">${escapeHtml(subParts.join(" · "))}</div>
                <div class="contact-sub">${escapeHtml(statusLabel)}</div>
              </div>
            </div>
            <div class="contact-actions">
              <button type="button" class="btn btn-primary btn-sm" data-action="message" data-uid="${escapeHtml(fUid)}">Message</button>
              <button type="button" class="btn btn-secondary btn-sm" data-action="nickname" data-uid="${escapeHtml(fUid)}">${nick ? "Edit nickname" : "Nickname"}</button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="block" data-uid="${escapeHtml(fUid)}">Block</button>
            </div>
          </div>`;
      })
      .join("");

    els.friendsListContainer.querySelectorAll("[data-action='message']").forEach((b) => {
      b.onclick = () => startDirectMessage(b.dataset.uid);
    });
    els.friendsListContainer.querySelectorAll("[data-action='nickname']").forEach((b) => {
      b.onclick = () => openNicknameModal(b.dataset.uid);
    });
    els.friendsListContainer.querySelectorAll("[data-action='block']").forEach((b) => {
      b.onclick = () => blockUser(b.dataset.uid);
    });
    return;
  }

  if (state.friendsTab === "incoming") {
    if (!state.incomingRequests.length) {
      els.friendsListContainer.innerHTML = `<div class="empty-list"><p>No pending friend requests right now.</p></div>`;
      return;
    }
    els.friendsListContainer.innerHTML = state.incomingRequests
      .map((req) => {
        const p = state.usersCache.get(req.fromUid);
        return `
          <div class="contact-card">
            <div class="contact-card-top">
              ${renderAvatarHtml(p, "avatar-md")}
              <div class="contact-meta">
                <div class="contact-name">${escapeHtml(p?.displayName || "User")}</div>
                <div class="contact-sub">${p?.username ? "@" + escapeHtml(p.username) : escapeHtml(p?.email || "")} · ${escapeHtml(formatListTime(req.createdAt))}</div>
              </div>
            </div>
            ${req.note ? `<p class="contact-note">${escapeHtml(req.note)}</p>` : ""}
            <div class="contact-actions">
              <button type="button" class="btn btn-primary btn-sm" data-req-accept="${escapeHtml(req.id)}" data-from="${escapeHtml(req.fromUid)}">Accept</button>
              <button type="button" class="btn btn-secondary btn-sm" data-req-decline="${escapeHtml(req.id)}">Decline</button>
              <button type="button" class="btn btn-ghost btn-sm" data-req-block="${escapeHtml(req.fromUid)}" data-req-id="${escapeHtml(req.id)}">Block</button>
            </div>
          </div>`;
      })
      .join("");

    els.friendsListContainer.querySelectorAll("[data-req-accept]").forEach((b) => {
      b.onclick = () => acceptFriendRequest(b.dataset.reqAccept, b.dataset.from);
    });
    els.friendsListContainer.querySelectorAll("[data-req-decline]").forEach((b) => {
      b.onclick = () => respondFriendRequest(b.dataset.reqDecline, "declined");
    });
    els.friendsListContainer.querySelectorAll("[data-req-block]").forEach((b) => {
      b.onclick = async () => {
        await respondFriendRequest(b.dataset.reqId, "declined");
        await blockUser(b.dataset.reqBlock);
      };
    });
    return;
  }

  // Sent tab
  if (!state.outgoingRequests.length) {
    els.friendsListContainer.innerHTML = `<div class="empty-list"><p>You haven't sent any pending requests.</p></div>`;
    return;
  }
  els.friendsListContainer.innerHTML = state.outgoingRequests
    .map((req) => {
      const p = state.usersCache.get(req.toUid);
      return `
        <div class="contact-card">
          <div class="contact-card-top">
            ${renderAvatarHtml(p, "avatar-md")}
            <div class="contact-meta">
              <div class="contact-name">${escapeHtml(p?.displayName || "User")}</div>
              <div class="contact-sub">${p?.username ? "@" + escapeHtml(p.username) : escapeHtml(p?.email || "")} · Pending</div>
            </div>
          </div>
          <div class="contact-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-req-cancel="${escapeHtml(req.id)}">Cancel request</button>
          </div>
        </div>`;
    })
    .join("");
  els.friendsListContainer.querySelectorAll("[data-req-cancel]").forEach((b) => {
    b.onclick = () => cancelFriendRequest(b.dataset.reqCancel);
  });
}

// Render Blocked Users Section
function renderBlockedSection() {
  const blockedIds = [...state.blocked];
  if (!blockedIds.length) {
    els.blockedListContainer.innerHTML = `<div class="empty-list"><p>No blocked users.</p></div>`;
    return;
  }

  els.blockedListContainer.innerHTML = blockedIds
    .map((uid) => {
      const p = state.usersCache.get(uid);
      return `
        <div class="contact-card">
          <div class="contact-card-top">
            ${renderAvatarHtml(p, "avatar-md")}
            <div class="contact-meta">
              <div class="contact-name">${escapeHtml(p?.displayName || "User")}</div>
              <div class="contact-sub">${p?.username ? "@" + escapeHtml(p.username) : "Blocked"}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-unblock-uid="${escapeHtml(uid)}">Unblock</button>
          </div>
        </div>`;
    })
    .join("");

  els.blockedListContainer.querySelectorAll("[data-unblock-uid]").forEach((b) => {
    b.onclick = () => unblockUser(b.dataset.unblockUid);
  });
}

// Start or Open Direct Message Conversation
async function startDirectMessage(friendUid) {
  if (!state.authUser || !friendUid) return;
  if (state.blocked.has(friendUid)) {
    toast("Unblock this user first to send a message.", true);
    return;
  }
  const convId = getDmConvId(state.authUser.uid, friendUid);
  const existing = state.conversations.find((c) => c.id === convId);
  if (existing) {
    switchSection("chats");
    await openConversation(convId, existing);
    return;
  }

  const convRef = doc(db, "conversations", convId);
  const newConvData = {
    type: "dm",
    members: [state.authUser.uid, friendUid].sort(),
    lastMessageText: "",
    lastMessageSenderId: "",
    lastMessageType: "text",
    lastMessageAt: serverTimestamp(),
    lastReadAt: {
      [state.authUser.uid]: serverTimestamp(),
    },
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(convRef, newConvData);
    const localConv = { id: convId, ...newConvData, lastMessageAt: new Date(), lastReadAt: { [state.authUser.uid]: new Date() } };
    if (!state.conversations.some((c) => c.id === convId)) {
      state.conversations.unshift(localConv);
    }
    switchSection("chats");
    await openConversation(convId, localConv);
  } catch (err) {
    handleFirebaseError(err, "startDirectMessage");
  }
}

// Open Conversation Thread
async function openConversation(convId, prefetchedConv = null) {
  if (!convId) return;
  state.activeConvId = convId;
  state.replyTo = null;
  state.blockedByPeer = false;
  hideReplyBar();
  hideEmojiPicker();
  hideReactionPopover();

  els.emptyStage.classList.add("hidden");
  els.activeThread.classList.remove("hidden");
  els.appShell.classList.add("mobile-thread-open");

  let conv = prefetchedConv || state.conversations.find((c) => c.id === convId);
  if (!conv) {
    try {
      const snap = await getDoc(doc(db, "conversations", convId));
      if (snap.exists()) conv = { id: snap.id, ...snap.data() };
    } catch (err) {
      handleFirebaseError(err, "openConversation:get");
    }
  }
  if (!conv) return;

  await ensureProfilesLoaded(conv.members || []);
  renderChatHeader(conv);
  renderConversations();

  // Check if peer blocked me (for DMs)
  if (conv.type === "dm") {
    const peerId = getPeerUid(conv);
    if (peerId) {
      try {
        const peerBlockSnap = await getDoc(doc(db, "users", peerId, "blocked", state.authUser.uid));
        state.blockedByPeer = peerBlockSnap.exists();
      } catch (_) {
        state.blockedByPeer = false;
      }
    }
  }
  updateComposerLockState();

  // Mark conversation read
  updateDoc(doc(db, "conversations", convId), {
    [`lastReadAt.${state.authUser.uid}`]: serverTimestamp(),
  }).catch(() => {});

  // Attach messages listener
  if (state.msgUnsub) {
    try {
      state.msgUnsub();
    } catch (_) {}
    state.msgUnsub = null;
  }

  els.messagesContainer.innerHTML = `<div class="system-msg">Loading messages…</div>`;

  const msgQ = query(
    collection(db, "conversations", convId, "messages"),
    orderBy("createdAt", "asc"),
    limitToLast(100)
  );
  state.msgUnsub = onSnapshot(
    msgQ,
    async (snap) => {
      state.messages = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const senders = state.messages.map((m) => m.senderId).filter(Boolean);
      await ensureProfilesLoaded(senders);
      renderMessages(true);
      updateDoc(doc(db, "conversations", convId), {
        [`lastReadAt.${state.authUser.uid}`]: serverTimestamp(),
      }).catch(() => {});
    },
    (err) => handleFirebaseError(err, "messages:list")
  );

  if (state.drawerOpen) {
    renderInfoDrawer(conv);
  }
  updateBadges();
}

function closeActiveConversation() {
  state.activeConvId = null;
  state.messages = [];
  if (state.msgUnsub) {
    try {
      state.msgUnsub();
    } catch (_) {}
    state.msgUnsub = null;
  }
  els.activeThread.classList.add("hidden");
  els.emptyStage.classList.remove("hidden");
  els.infoDrawer.classList.add("hidden");
  state.drawerOpen = false;
  els.appShell.classList.remove("mobile-thread-open");
  renderConversations();
}

function renderChatHeader(conv) {
  if (!conv) return;
  let avatarHtml = "";
  let title = "";
  let subtitle = "";

  if (conv.type === "group") {
    title = conv.name || "Group";
    const count = (conv.members || []).length;
    subtitle = `${count} member${count === 1 ? "" : "s"}${conv.description ? " · " + conv.description : ""}`;
    avatarHtml = renderAvatarHtml(null, "avatar-md", {
      isGroup: true,
      groupName: title,
      groupColor: conv.avatarColor || "#0f766e",
      groupSymbol: conv.avatarSymbol || "💬",
    });
  } else {
    const peerId = getPeerUid(conv);
    const p = state.usersCache.get(peerId);
    const nick = state.nicknames[peerId];
    title = nick || p?.displayName || "Friend";
    const parts = [];
    if (nick && p?.displayName) parts.push(p.displayName);
    if (p?.username) parts.push("@" + p.username);
    if (state.blocked.has(peerId)) {
      parts.push("Blocked");
    } else if (p) {
      parts.push(formatLastSeen(p));
    }
    subtitle = parts.join(" · ");
    avatarHtml = renderAvatarHtml(p, "avatar-md", { showStatus: !state.blocked.has(peerId) });
  }

  els.chatHeaderAvatar.outerHTML = avatarHtml;
  const freshAvatar = document.querySelector("#chat-header-profile-trigger .avatar");
  if (freshAvatar) {
    freshAvatar.id = "chat-header-avatar";
    els.chatHeaderAvatar = freshAvatar;
  }
  els.chatHeaderTitle.textContent = title;
  els.chatHeaderSubtitle.textContent = subtitle;
}

function updateComposerLockState() {
  const conv = state.conversations.find((c) => c.id === state.activeConvId);
  if (!conv || conv.type === "group") {
    els.blockedBanner.classList.add("hidden");
    els.composerWrap.classList.remove("hidden");
    return;
  }
  const peerId = getPeerUid(conv);
  if (state.blocked.has(peerId)) {
    els.blockedBannerText.textContent = `You blocked ${getRealName(peerId)}. Unblock to send messages.`;
    els.btnBannerUnblock.classList.remove("hidden");
    els.btnBannerUnblock.onclick = () => unblockUser(peerId);
    els.blockedBanner.classList.remove("hidden");
    els.composerWrap.classList.add("hidden");
  } else if (state.blockedByPeer) {
    els.blockedBannerText.textContent = "You can't send messages to this conversation right now.";
    els.btnBannerUnblock.classList.add("hidden");
    els.blockedBanner.classList.remove("hidden");
    els.composerWrap.classList.add("hidden");
  } else {
    els.blockedBanner.classList.add("hidden");
    els.composerWrap.classList.remove("hidden");
  }
}

// Render Messages Stream
function renderMessages(autoScroll = false) {
  const conv = state.conversations.find((c) => c.id === state.activeConvId);
  if (!conv) return;
  const uid = state.authUser?.uid;
  const isGroup = conv.type === "group";

  if (!state.messages.length) {
    els.messagesContainer.innerHTML = `<div class="system-msg">No messages yet. Send a greeting or emoji to break the ice.</div>`;
    return;
  }

  let html = "";
  let prevDay = "";
  let prevSender = "";
  let prevMs = 0;

  state.messages.forEach((msg, idx) => {
    const ms = getTimestampMs(msg.createdAt);
    const dayLabel = formatDayLabel(msg.createdAt);
    if (dayLabel !== prevDay) {
      html += `<div class="date-divider"><span>${escapeHtml(dayLabel)}</span></div>`;
      prevDay = dayLabel;
      prevSender = "";
    }

    if (msg.type === "system") {
      html += `<div class="system-msg">${escapeHtml(msg.text || "")}</div>`;
      prevSender = "";
      return;
    }

    const mine = msg.senderId === uid;
    const isGroupStart = msg.senderId !== prevSender || ms - prevMs > 300000;
    const nextMsg = state.messages[idx + 1];
    const isLastInCluster =
      !nextMsg ||
      nextMsg.type === "system" ||
      nextMsg.senderId !== msg.senderId ||
      getTimestampMs(nextMsg.createdAt) - ms > 300000;

    const senderProfile = state.usersCache.get(msg.senderId);
    const senderLabel = getDisplayName(msg.senderId, "User");
    const emojiBig = !msg.deleted && isEmojiOnly(msg.text);

    let replyHtml = "";
    if (msg.replyTo && !msg.deleted) {
      const rName =
        msg.replyTo.senderId === uid ? "You" : getDisplayName(msg.replyTo.senderId, msg.replyTo.senderName || "User");
      replyHtml = `
        <div class="msg-reply-quote">
          <strong>${escapeHtml(rName)}</strong>
          <span>${escapeHtml(msg.replyTo.text || "")}</span>
        </div>`;
    }

    // Reactions
    let rxHtml = "";
    if (msg.reactions && typeof msg.reactions === "object") {
      const entries = Object.entries(msg.reactions).filter(([, arr]) => Array.isArray(arr) && arr.length > 0);
      if (entries.length) {
        rxHtml =
          `<div class="msg-reactions">` +
          entries
            .map(([emoji, arr]) => {
              const reacted = arr.includes(uid);
              return `<button type="button" class="rx-chip${reacted ? " mine" : ""}" data-rx-msg="${escapeHtml(msg.id)}" data-rx-emoji="${escapeHtml(emoji)}" aria-label="${escapeHtml(emoji)} ${arr.length}">${escapeHtml(emoji)} <span>${arr.length}</span></button>`;
            })
            .join("") +
          `</div>`;
      }
    }

    const toolsHtml = msg.deleted
      ? ""
      : `
      <div class="msg-tools">
        <button type="button" class="msg-tool-btn" data-tool="react" data-msg-id="${escapeHtml(msg.id)}" title="React" aria-label="Add reaction">😊</button>
        <button type="button" class="msg-tool-btn" data-tool="reply" data-msg-id="${escapeHtml(msg.id)}" title="Reply" aria-label="Reply">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>
        </button>
        ${mine ? `<button type="button" class="msg-tool-btn danger" data-tool="delete" data-msg-id="${escapeHtml(msg.id)}" title="Delete" aria-label="Delete message"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg></button>` : ""}
      </div>`;

    html += `
      <div class="msg-row ${mine ? "outgoing" : "incoming"}${isGroupStart ? " group-start" : ""}">
        ${!mine && isGroup ? `<div class="msg-avatar-slot">${isLastInCluster ? renderAvatarHtml(senderProfile, "avatar-sm") : ""}</div>` : ""}
        <div class="msg-col">
          ${!mine && isGroup && isGroupStart ? `<span class="msg-sender-name">${escapeHtml(senderLabel)}</span>` : ""}
          <div class="msg-bubble-wrap">
            <div class="msg-bubble${emojiBig ? " emoji-only" : ""}${msg.deleted ? " deleted" : ""}">
              ${replyHtml}${msg.deleted ? "Message removed" : escapeHtml(msg.text || "")}
            </div>
            ${toolsHtml}
          </div>
          ${rxHtml}
          ${isLastInCluster ? `<span class="msg-meta">${escapeHtml(formatMsgTime(msg.createdAt))}</span>` : ""}
        </div>
      </div>`;

    prevSender = msg.senderId;
    prevMs = ms;
  });

  const vp = els.messagesViewport;
  const nearBottom = vp.scrollHeight - vp.scrollTop - vp.clientHeight < 140;
  els.messagesContainer.innerHTML = html;

  // Bind message tool buttons
  els.messagesContainer.querySelectorAll("[data-tool='react']").forEach((b) => {
    b.onclick = (e) => {
      e.stopPropagation();
      openReactionPopover(b.dataset.msgId, b);
    };
  });
  els.messagesContainer.querySelectorAll("[data-tool='reply']").forEach((b) => {
    b.onclick = () => startReply(b.dataset.msgId);
  });
  els.messagesContainer.querySelectorAll("[data-tool='delete']").forEach((b) => {
    b.onclick = () => deleteMessage(b.dataset.msgId);
  });
  els.messagesContainer.querySelectorAll("[data-rx-msg]").forEach((b) => {
    b.onclick = () => toggleReaction(b.dataset.rxMsg, b.dataset.rxEmoji);
  });

  if (autoScroll || nearBottom) {
    vp.scrollTop = vp.scrollHeight;
  }
}

// Send Message
async function sendMessage(text) {
  const clean = String(text || "").trim();
  const convId = state.activeConvId;
  const uid = state.authUser?.uid;
  if (!clean || !convId || !uid) return;

  const conv = state.conversations.find((c) => c.id === convId);
  if (conv?.type === "dm") {
    const peerId = getPeerUid(conv);
    if (state.blocked.has(peerId) || state.blockedByPeer) {
      toast("Cannot send messages to a blocked conversation.", true);
      return;
    }
  }

  const replyPayload = state.replyTo
    ? {
        id: state.replyTo.id,
        senderId: state.replyTo.senderId,
        senderName: state.replyTo.senderName,
        text: state.replyTo.text.slice(0, 140),
      }
    : null;

  els.messageInput.value = "";
  autoGrowTextarea();
  hideReplyBar();
  hideEmojiPicker();

  try {
    await addDoc(collection(db, "conversations", convId, "messages"), {
      senderId: uid,
      type: "text",
      text: clean.slice(0, 2000),
      replyTo: replyPayload,
      reactions: {},
      edited: false,
      deleted: false,
      createdAt: serverTimestamp(),
    });
    await updateDoc(doc(db, "conversations", convId), {
      lastMessageText: clean.slice(0, 140),
      lastMessageSenderId: uid,
      lastMessageType: "text",
      lastMessageAt: serverTimestamp(),
      [`lastReadAt.${uid}`]: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirebaseError(err, "sendMessage");
  }
}

async function deleteMessage(msgId) {
  if (!state.activeConvId || !msgId) return;
  try {
    await updateDoc(doc(db, "conversations", state.activeConvId, "messages", msgId), {
      deleted: true,
      text: "",
      reactions: {},
    });
    toast("Message removed");
  } catch (err) {
    handleFirebaseError(err, "deleteMessage");
  }
}

// Reply Bar
function startReply(msgId) {
  const msg = state.messages.find((m) => m.id === msgId);
  if (!msg) return;
  const senderName = msg.senderId === state.authUser?.uid ? "You" : getDisplayName(msg.senderId, "User");
  state.replyTo = {
    id: msg.id,
    senderId: msg.senderId,
    senderName,
    text: msg.text || "",
  };
  els.replyBarAuthor.textContent = `Replying to ${senderName}`;
  els.replyBarText.textContent = msg.text || "";
  els.replyBar.classList.remove("hidden");
  els.messageInput.focus();
}

function hideReplyBar() {
  state.replyTo = null;
  els.replyBar.classList.add("hidden");
}

// Emoji Reactions
function openReactionPopover(msgId, anchorBtn) {
  state.reactionTargetMsgId = msgId;
  const rect = anchorBtn.getBoundingClientRect();
  const pop = els.reactionPopover;
  pop.classList.remove("hidden");
  const popW = pop.offsetWidth || 228;
  const left = Math.max(8, Math.min(window.innerWidth - popW - 8, rect.left - popW / 2 + rect.width / 2));
  const top = rect.top > 60 ? rect.top - 50 : rect.bottom + 8;
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

function hideReactionPopover() {
  state.reactionTargetMsgId = null;
  els.reactionPopover.classList.add("hidden");
}

async function toggleReaction(msgId, emoji) {
  const convId = state.activeConvId;
  const uid = state.authUser?.uid;
  if (!convId || !msgId || !uid || !emoji) return;

  const msg = state.messages.find((m) => m.id === msgId);
  const nextReactions = { ...(msg?.reactions && typeof msg.reactions === "object" ? msg.reactions : {}) };
  const current = Array.isArray(nextReactions[emoji]) ? [...nextReactions[emoji]] : [];
  const idx = current.indexOf(uid);
  if (idx >= 0) current.splice(idx, 1);
  else current.push(uid);
  if (current.length > 0) nextReactions[emoji] = current;
  else delete nextReactions[emoji];

  hideReactionPopover();
  try {
    const msgRef = doc(db, "conversations", convId, "messages", msgId);
    await updateDoc(msgRef, { reactions: nextReactions });
  } catch (err) {
    handleFirebaseError(err, "toggleReaction");
  }
}

// Emoji Picker
function initEmojiPicker() {
  const cats = [{ id: "recent", icon: "🕘", label: "Recent" }, ...EMOJI_DATA];
  els.emojiCategories.innerHTML = cats
    .map(
      (c) =>
        `<button type="button" class="emoji-cat-btn${c.id === state.emojiCategory ? " active" : ""}" data-cat="${c.id}" title="${c.label}" aria-label="${c.label}">${c.icon}</button>`
    )
    .join("");
  els.emojiCategories.querySelectorAll(".emoji-cat-btn").forEach((btn) => {
    btn.onclick = () => {
      state.emojiCategory = btn.dataset.cat;
      els.emojiSearchInput.value = "";
      els.emojiCategories.querySelectorAll(".emoji-cat-btn").forEach((b) =>
        b.classList.toggle("active", b.dataset.cat === state.emojiCategory)
      );
      renderEmojiGrid();
    };
  });
  renderEmojiGrid();
}

function renderEmojiGrid() {
  const term = els.emojiSearchInput.value.trim().toLowerCase();
  let list = [];
  if (term) {
    EMOJI_DATA.forEach((cat) => {
      cat.items.forEach(([emoji, keywords]) => {
        if (keywords.includes(term) || emoji.includes(term)) list.push(emoji);
      });
    });
  } else if (state.emojiCategory === "recent") {
    list = getRecentEmojis();
  } else {
    const cat = EMOJI_DATA.find((c) => c.id === state.emojiCategory);
    list = cat ? cat.items.map(([e]) => e) : [];
  }

  if (!list.length) {
    els.emojiGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:24px 8px;color:var(--text-muted);font-size:13px">No matching emoji</div>`;
    return;
  }

  els.emojiGrid.innerHTML = list
    .map((e) => `<button type="button" class="emoji-item" data-insert-emoji="${escapeHtml(e)}" aria-label="Insert ${escapeHtml(e)}">${escapeHtml(e)}</button>`)
    .join("");
  els.emojiGrid.querySelectorAll("[data-insert-emoji]").forEach((btn) => {
    btn.onclick = () => {
      insertEmojiAtCursor(btn.dataset.insertEmoji);
      pushRecentEmoji(btn.dataset.insertEmoji);
    };
  });
}

function insertEmojiAtCursor(emoji) {
  const input = els.messageInput;
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? input.value.length;
  input.value = input.value.slice(0, start) + emoji + input.value.slice(end);
  const next = start + emoji.length;
  input.setSelectionRange(next, next);
  input.focus();
  autoGrowTextarea();
}

function toggleEmojiPicker() {
  const open = !els.emojiPicker.classList.contains("hidden");
  if (open) hideEmojiPicker();
  else {
    els.emojiPicker.classList.remove("hidden");
    els.btnEmojiToggle.setAttribute("aria-expanded", "true");
    renderEmojiGrid();
  }
}

function hideEmojiPicker() {
  els.emojiPicker.classList.add("hidden");
  els.btnEmojiToggle.setAttribute("aria-expanded", "false");
}

function autoGrowTextarea() {
  const ta = els.messageInput;
  ta.style.height = "auto";
  ta.style.height = Math.min(ta.scrollHeight, 132) + "px";
}

// Info Drawer (Profile, Nickname, Block, Group Management)
function toggleInfoDrawer(forceOpen) {
  const conv = state.conversations.find((c) => c.id === state.activeConvId);
  if (!conv) return;
  const next = typeof forceOpen === "boolean" ? forceOpen : !state.drawerOpen;
  state.drawerOpen = next;
  els.infoDrawer.classList.toggle("hidden", !next);
  if (next) renderInfoDrawer(conv);
}

function renderInfoDrawer(conv) {
  const uid = state.authUser?.uid;
  if (conv.type === "dm") {
    const peerId = getPeerUid(conv);
    const p = state.usersCache.get(peerId);
    const nick = state.nicknames[peerId] || "";
    const isBlocked = state.blocked.has(peerId);
    const isFriend = state.friends.includes(peerId);

    els.drawerTitle.textContent = "Contact info";
    els.infoDrawerBody.innerHTML = `
      <div class="drawer-hero">
        ${renderAvatarHtml(p, "avatar-xl", { showStatus: !isBlocked })}
        <h4>${escapeHtml(nick || p?.displayName || "User")}</h4>
        <p class="drawer-hero-sub">
          ${nick && p?.displayName ? escapeHtml(p.displayName) + " · " : ""}${p?.username ? "@" + escapeHtml(p.username) : escapeHtml(p?.email || "")}
        </p>
        ${p?.statusText ? `<p class="drawer-hero-sub">${escapeHtml(p.statusText)}</p>` : ""}
        ${p?.bio ? `<p class="drawer-bio">${escapeHtml(p.bio)}</p>` : ""}
      </div>

      <div class="drawer-section">
        <span class="drawer-section-title">Personal nickname</span>
        <p class="field-hint">Only visible to you across chats and groups.</p>
        <div class="nickname-row">
          <input id="drawer-nick-input" type="text" maxlength="40" placeholder="Add a nickname…" value="${escapeHtml(nick)}" />
          <button type="button" id="drawer-nick-save" class="btn btn-primary btn-sm">Save</button>
        </div>
        ${nick ? `<button type="button" id="drawer-nick-clear" class="btn btn-ghost btn-sm">Reset to real name</button>` : ""}
      </div>

      <div class="drawer-section">
        <span class="drawer-section-title">Privacy &amp; connection</span>
        ${isFriend ? `<button type="button" id="drawer-unfriend-btn" class="btn btn-secondary btn-sm">Remove friend</button>` : ""}
        <button type="button" id="drawer-block-btn" class="btn ${isBlocked ? "btn-secondary" : "btn-danger"} btn-sm">
          ${isBlocked ? "Unblock user" : "Block user"}
        </button>
      </div>
    `;

    $("drawer-nick-save").onclick = () => saveNickname(peerId, $("drawer-nick-input").value);
    const clearBtn = $("drawer-nick-clear");
    if (clearBtn) clearBtn.onclick = () => saveNickname(peerId, "");
    const unfriendBtn = $("drawer-unfriend-btn");
    if (unfriendBtn) unfriendBtn.onclick = () => unfriendUser(peerId);
    $("drawer-block-btn").onclick = () => (isBlocked ? unblockUser(peerId) : blockUser(peerId));
    return;
  }

  // Group Drawer
  const isAdmin = Array.isArray(conv.admins) && conv.admins.includes(uid);
  const members = conv.members || [];
  els.drawerTitle.textContent = "Group info";
  els.infoDrawerBody.innerHTML = `
    <div class="drawer-hero">
      ${renderAvatarHtml(null, "avatar-xl", {
        isGroup: true,
        groupName: conv.name || "Group",
        groupColor: conv.avatarColor || "#0f766e",
        groupSymbol: conv.avatarSymbol || "💬",
      })}
      <h4>${escapeHtml(conv.name || "Group")}</h4>
      <p class="drawer-hero-sub">${members.length} member${members.length === 1 ? "" : "s"}</p>
      ${conv.description ? `<p class="drawer-bio">${escapeHtml(conv.description)}</p>` : ""}
    </div>

    ${
      isAdmin
        ? `
      <div class="drawer-section">
        <span class="drawer-section-title">Group settings</span>
        <div class="nickname-row">
          <input id="drawer-group-name" type="text" maxlength="60" value="${escapeHtml(conv.name || "")}" placeholder="Group name" />
          <button type="button" id="drawer-group-save" class="btn btn-primary btn-sm">Save</button>
        </div>
        <button type="button" id="drawer-add-members" class="btn btn-secondary btn-sm">Add members</button>
      </div>`
        : ""
    }

    <div class="drawer-section">
      <span class="drawer-section-title">Members</span>
      <div class="member-list">
        ${members
          .map((mUid) => {
            const mp = state.usersCache.get(mUid);
            const mName = mUid === uid ? "You" : getDisplayName(mUid, "Member");
            const roleText = (conv.admins || []).includes(mUid) ? "Admin" : mp?.username ? "@" + mp.username : "Member";
            const canRemove = isAdmin && mUid !== uid;
            return `
              <div class="member-row">
                ${renderAvatarHtml(mp, "avatar-sm", { showStatus: mUid !== uid })}
                <div class="member-row-info">
                  <div class="member-row-name">${escapeHtml(mName)}</div>
                  <div class="member-row-meta">${escapeHtml(roleText)}</div>
                </div>
                ${canRemove ? `<button type="button" class="btn btn-ghost btn-sm" data-remove-member="${escapeHtml(mUid)}">Remove</button>` : ""}
              </div>`;
          })
          .join("")}
      </div>
    </div>

    <div class="drawer-section">
      <button type="button" id="drawer-leave-group" class="btn btn-danger btn-sm">Leave group</button>
    </div>
  `;

  if (isAdmin) {
    $("drawer-group-save").onclick = () => renameGroup(conv.id, $("drawer-group-name").value);
    $("drawer-add-members").onclick = () => openAddMembersModal(conv);
  }
  els.infoDrawerBody.querySelectorAll("[data-remove-member]").forEach((b) => {
    b.onclick = () => removeGroupMember(conv, b.dataset.removeMember);
  });
  $("drawer-leave-group").onclick = () => leaveGroup(conv);
}

// Actions: Nicknames
async function saveNickname(targetUid, rawNick) {
  const uid = state.authUser?.uid;
  if (!uid || !targetUid) return;
  const nick = String(rawNick || "").trim().slice(0, 40);
  try {
    const ref = doc(db, "users", uid, "nicknames", targetUid);
    if (!nick) {
      await deleteDoc(ref);
      toast("Nickname reset to real name.");
    } else {
      await setDoc(ref, { targetUid, nickname: nick, updatedAt: serverTimestamp() });
      toast(`Nickname saved as "${nick}".`);
    }
  } catch (err) {
    handleFirebaseError(err, "saveNickname");
  }
}

function openNicknameModal(targetUid) {
  const p = state.usersCache.get(targetUid);
  const existing = state.nicknames[targetUid] || "";
  openModal(
    "Set personal nickname",
    `
    <p class="field-hint" style="margin:0">Give <strong>${escapeHtml(p?.displayName || "this user")}</strong> a custom name visible only to you.</p>
    <div class="field">
      <label for="modal-nick-input">Nickname</label>
      <input id="modal-nick-input" type="text" maxlength="40" value="${escapeHtml(existing)}" placeholder="e.g. Bestie, Brother, Study Partner" />
    </div>
    <div class="modal-actions">
      ${existing ? `<button type="button" id="modal-nick-clear" class="btn btn-ghost">Clear</button>` : ""}
      <button type="button" id="modal-nick-cancel" class="btn btn-secondary">Cancel</button>
      <button type="button" id="modal-nick-save" class="btn btn-primary">Save nickname</button>
    </div>`
  );
  $("modal-nick-cancel").onclick = closeModal;
  const clearBtn = $("modal-nick-clear");
  if (clearBtn) {
    clearBtn.onclick = async () => {
      await saveNickname(targetUid, "");
      closeModal();
    };
  }
  $("modal-nick-save").onclick = async () => {
    await saveNickname(targetUid, $("modal-nick-input").value);
    closeModal();
  };
}

// Actions: Block / Unblock / Unfriend
async function blockUser(targetUid) {
  const uid = state.authUser?.uid;
  if (!uid || !targetUid || targetUid === uid) return;
  try {
    await setDoc(doc(db, "users", uid, "blocked", targetUid), {
      targetUid,
      createdAt: serverTimestamp(),
    });
    toast("User blocked.");
  } catch (err) {
    handleFirebaseError(err, "blockUser");
  }
}

async function unblockUser(targetUid) {
  const uid = state.authUser?.uid;
  if (!uid || !targetUid) return;
  try {
    await deleteDoc(doc(db, "users", uid, "blocked", targetUid));
    toast("User unblocked.");
  } catch (err) {
    handleFirebaseError(err, "unblockUser");
  }
}

async function unfriendUser(friendUid) {
  const uid = state.authUser?.uid;
  if (!uid || !friendUid) return;
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, "users", uid, "friends", friendUid));
    batch.delete(doc(db, "users", friendUid, "friends", uid));
    await batch.commit();
    toast("Friend removed.");
    if (state.drawerOpen) {
      const active = state.conversations.find((c) => c.id === state.activeConvId);
      if (active) renderInfoDrawer(active);
    }
  } catch (err) {
    handleFirebaseError(err, "unfriendUser");
  }
}

// Actions: Friend Requests
async function sendFriendRequest(targetUid, note = "") {
  const uid = state.authUser?.uid;
  if (!uid || !targetUid || targetUid === uid) return;
  if (state.blocked.has(targetUid)) {
    toast("Unblock this user before sending a friend request.", true);
    return;
  }
  const reqId = `${uid}_${targetUid}`;
  try {
    await setDoc(doc(db, "friendRequests", reqId), {
      fromUid: uid,
      toUid: targetUid,
      status: "pending",
      note: String(note || "").trim().slice(0, 120),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    toast("Friend request sent!");
  } catch (err) {
    handleFirebaseError(err, "sendFriendRequest");
  }
}

async function acceptFriendRequest(reqId, fromUid) {
  const uid = state.authUser?.uid;
  if (!uid || !fromUid) return;
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, "friendRequests", reqId), {
      status: "accepted",
      updatedAt: serverTimestamp(),
    });
    batch.set(doc(db, "users", uid, "friends", fromUid), {
      friendUid: fromUid,
      createdAt: serverTimestamp(),
    });
    batch.set(doc(db, "users", fromUid, "friends", uid), {
      friendUid: uid,
      createdAt: serverTimestamp(),
    });
    await batch.commit();
    toast("Friend request accepted!");
    await startDirectMessage(fromUid);
  } catch (err) {
    handleFirebaseError(err, "acceptFriendRequest");
  }
}

async function respondFriendRequest(reqId, status) {
  try {
    await updateDoc(doc(db, "friendRequests", reqId), {
      status,
      updatedAt: serverTimestamp(),
    });
    toast(status === "declined" ? "Request declined." : "Request updated.");
  } catch (err) {
    handleFirebaseError(err, "respondFriendRequest");
  }
}

async function cancelFriendRequest(reqId) {
  try {
    await deleteDoc(doc(db, "friendRequests", reqId));
    toast("Friend request cancelled.");
  } catch (err) {
    handleFirebaseError(err, "cancelFriendRequest");
  }
}

// Modal: Find & Add Friends
function openAddFriendModal() {
  openModal(
    "Add a friend",
    `
    <p class="field-hint" style="margin:0">Search by exact <strong>@username</strong>, email address, or name.</p>
    <form id="friend-search-form" class="search-bar-inline">
      <input id="friend-search-input" type="search" placeholder="e.g. @rafi or name or email" required />
      <button type="submit" class="btn btn-primary btn-sm">Search</button>
    </form>
    <div class="field">
      <label for="friend-req-note">Optional greeting</label>
      <input id="friend-req-note" type="text" maxlength="120" placeholder="Hi! Let's connect on Kotha." />
    </div>
    <div id="friend-search-results" style="display:flex;flex-direction:column;gap:8px">
      <p class="field-hint" style="margin:0;text-align:center;padding:12px 0">Results will appear here.</p>
    </div>`
  );

  $("friend-search-form").onsubmit = async (e) => {
    e.preventDefault();
    const raw = $("friend-search-input").value.trim().toLowerCase();
    const resultsBox = $("friend-search-results");
    if (!raw) return;
    resultsBox.innerHTML = `<p class="field-hint" style="margin:0;text-align:center;padding:12px 0">Searching…</p>`;

    try {
      const foundMap = new Map();
      const cleanedUser = raw.replace(/^@/, "");

      const tasks = [
        getDocs(query(collection(db, "users"), where("username", "==", cleanedUser), limit(5))),
        getDocs(query(collection(db, "users"), where("emailLower", "==", raw), limit(5))),
        getDocs(
          query(
            collection(db, "users"),
            where("displayNameLower", ">=", raw),
            where("displayNameLower", "<=", raw + "\uf8ff"),
            limit(8)
          )
        ),
      ];
      const snaps = await Promise.all(tasks);
      snaps.forEach((snap) => {
        snap.docs.forEach((d) => {
          if (d.id !== state.authUser?.uid) {
            const p = { uid: d.id, ...d.data() };
            foundMap.set(d.id, p);
            state.usersCache.set(d.id, p);
          }
        });
      });

      const results = [...foundMap.values()];
      if (!results.length) {
        resultsBox.innerHTML = `<p class="field-hint" style="margin:0;text-align:center;padding:12px 0">No matching users found. Ask your friend for their exact @username or email.</p>`;
        return;
      }

      resultsBox.innerHTML = results
        .map((p) => {
          const isFriend = state.friends.includes(p.uid);
          const isBlocked = state.blocked.has(p.uid);
          const isSent = state.outgoingRequests.some((r) => r.toUid === p.uid);
          const isIncoming = state.incomingRequests.some((r) => r.fromUid === p.uid);

          let actionHtml = `<button type="button" class="btn btn-primary btn-sm" data-send-req="${escapeHtml(p.uid)}">Add friend</button>`;
          if (isBlocked) actionHtml = `<span class="field-hint">Blocked</span>`;
          else if (isFriend) actionHtml = `<button type="button" class="btn btn-secondary btn-sm" data-open-dm="${escapeHtml(p.uid)}">Message</button>`;
          else if (isSent) actionHtml = `<span class="field-hint">Request sent</span>`;
          else if (isIncoming) actionHtml = `<span class="field-hint">Sent you a request</span>`;

          return `
            <div class="contact-card" style="margin-bottom:0">
              <div class="contact-card-top">
                ${renderAvatarHtml(p, "avatar-md")}
                <div class="contact-meta">
                  <div class="contact-name">${escapeHtml(p.displayName || "User")}</div>
                  <div class="contact-sub">${p.username ? "@" + escapeHtml(p.username) : ""}${p.bio ? " · " + escapeHtml(p.bio) : ""}</div>
                </div>
                ${actionHtml}
              </div>
            </div>`;
        })
        .join("");

      resultsBox.querySelectorAll("[data-send-req]").forEach((btn) => {
        btn.onclick = async () => {
          const note = $("friend-req-note")?.value || "";
          btn.disabled = true;
          btn.textContent = "Sending…";
          await sendFriendRequest(btn.dataset.sendReq, note);
          btn.textContent = "Request sent";
        };
      });
      resultsBox.querySelectorAll("[data-open-dm]").forEach((btn) => {
        btn.onclick = () => {
          closeModal();
          startDirectMessage(btn.dataset.openDm);
        };
      });
    } catch (err) {
      resultsBox.innerHTML = `<p class="form-error">Could not search users. Check Firestore rules.</p>`;
      handleFirebaseError(err, "searchUsers");
    }
  };
}

// Modal: Create Group
function openCreateGroupModal() {
  const selectableFriends = state.friends.filter((id) => !state.blocked.has(id));
  let chosenColor = AVATAR_COLORS[0];
  let chosenSymbol = GROUP_SYMBOLS[0];

  openModal(
    "Create a group",
    `
    <form id="create-group-form" style="display:flex;flex-direction:column;gap:14px">
      <div class="profile-preview-box">
        <span id="grp-preview-avatar" class="avatar avatar-lg" style="background:${chosenColor}"><span class="avatar-inner-clip">${chosenSymbol}</span></span>
        <div class="profile-preview-info">
          <h4 id="grp-preview-name">New group</h4>
          <p id="grp-preview-desc">Select friends below</p>
        </div>
      </div>

      <div class="field">
        <label for="grp-name-input">Group name</label>
        <input id="grp-name-input" type="text" maxlength="60" placeholder="e.g. Weekend Hangout" required />
      </div>

      <div class="field">
        <label for="grp-desc-input">Description (optional)</label>
        <input id="grp-desc-input" type="text" maxlength="200" placeholder="What is this group about?" />
      </div>

      <div class="field">
        <label>Group icon</label>
        <div class="preset-grid" id="grp-symbol-grid">
          ${GROUP_SYMBOLS.map((s) => `<button type="button" class="preset-btn${s === chosenSymbol ? " active" : ""}" data-symbol="${s}">${s}</button>`).join("")}
        </div>
      </div>

      <div class="field">
        <label>Accent color</label>
        <div class="swatch-grid" id="grp-color-grid">
          ${AVATAR_COLORS.map((c) => `<button type="button" class="swatch-btn${c === chosenColor ? " active" : ""}" data-color="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join("")}
        </div>
      </div>

      <div class="field">
        <label>Add friends (${selectableFriends.length} available)</label>
        ${
          selectableFriends.length
            ? `<div class="check-list">
                ${selectableFriends
                  .map((fUid) => {
                    const p = state.usersCache.get(fUid);
                    const name = getDisplayName(fUid, "Friend");
                    return `
                      <label class="check-row">
                        <input type="checkbox" name="groupMember" value="${escapeHtml(fUid)}" />
                        ${renderAvatarHtml(p, "avatar-sm")}
                        <span style="font-size:14px;font-weight:500">${escapeHtml(name)}</span>
                      </label>`;
                  })
                  .join("")}
               </div>`
            : `<p class="field-hint" style="margin:0">You can add friends later once they accept your request.</p>`
        }
      </div>

      <div class="modal-actions">
        <button type="button" id="grp-cancel-btn" class="btn btn-secondary">Cancel</button>
        <button type="submit" id="grp-submit-btn" class="btn btn-primary">Create group</button>
      </div>
    </form>`
  );

  const updatePreview = () => {
    const name = $("grp-name-input").value.trim() || "New group";
    const desc = $("grp-desc-input").value.trim() || "Group conversation";
    $("grp-preview-name").textContent = name;
    $("grp-preview-desc").textContent = desc;
    $("grp-preview-avatar").style.background = chosenColor;
    $("grp-preview-avatar").innerHTML = `<span class="avatar-inner-clip">${chosenSymbol}</span>`;
  };

  $("grp-name-input").oninput = updatePreview;
  $("grp-desc-input").oninput = updatePreview;
  $("grp-cancel-btn").onclick = closeModal;

  $("grp-symbol-grid").querySelectorAll("[data-symbol]").forEach((btn) => {
    btn.onclick = () => {
      chosenSymbol = btn.dataset.symbol;
      $("grp-symbol-grid").querySelectorAll(".preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
      updatePreview();
    };
  });
  $("grp-color-grid").querySelectorAll("[data-color]").forEach((btn) => {
    btn.onclick = () => {
      chosenColor = btn.dataset.color;
      $("grp-color-grid").querySelectorAll(".swatch-btn").forEach((b) => b.classList.toggle("active", b === btn));
      updatePreview();
    };
  });

  $("create-group-form").onsubmit = async (e) => {
    e.preventDefault();
    const name = $("grp-name-input").value.trim().slice(0, 60);
    const description = $("grp-desc-input").value.trim().slice(0, 200);
    if (!name) return;
    const selected = [...document.querySelectorAll("input[name='groupMember']:checked")].map((i) => i.value);
    const members = [...new Set([state.authUser.uid, ...selected])];

    $("grp-submit-btn").disabled = true;
    try {
      const convRef = await addDoc(collection(db, "conversations"), {
        type: "group",
        name,
        description,
        avatarColor: chosenColor,
        avatarSymbol: chosenSymbol,
        members,
        admins: [state.authUser.uid],
        createdBy: state.authUser.uid,
        lastMessageText: `${state.myProfile?.displayName || "Someone"} created the group`,
        lastMessageSenderId: state.authUser.uid,
        lastMessageType: "system",
        lastMessageAt: serverTimestamp(),
        lastReadAt: { [state.authUser.uid]: serverTimestamp() },
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await addDoc(collection(db, "conversations", convRef.id, "messages"), {
        senderId: state.authUser.uid,
        type: "system",
        text: `${state.myProfile?.displayName || "Someone"} created "${name}"`,
        reactions: {},
        deleted: false,
        createdAt: serverTimestamp(),
      });
      closeModal();
      switchSection("chats");
      await openConversation(convRef.id);
      toast("Group created!");
    } catch (err) {
      $("grp-submit-btn").disabled = false;
      handleFirebaseError(err, "createGroup");
    }
  };
}

async function renameGroup(convId, newName) {
  const clean = String(newName || "").trim().slice(0, 60);
  if (!clean) return;
  try {
    await updateDoc(doc(db, "conversations", convId), {
      name: clean,
      updatedAt: serverTimestamp(),
    });
    toast("Group name updated.");
  } catch (err) {
    handleFirebaseError(err, "renameGroup");
  }
}

function openAddMembersModal(conv) {
  const candidates = state.friends.filter((id) => !state.blocked.has(id) && !(conv.members || []).includes(id));
  openModal(
    "Add members",
    candidates.length
      ? `
      <div class="check-list">
        ${candidates
          .map((fUid) => {
            const p = state.usersCache.get(fUid);
            return `
              <label class="check-row">
                <input type="checkbox" name="addMember" value="${escapeHtml(fUid)}" />
                ${renderAvatarHtml(p, "avatar-sm")}
                <span style="font-size:14px;font-weight:500">${escapeHtml(getDisplayName(fUid, "Friend"))}</span>
              </label>`;
          })
          .join("")}
      </div>
      <div class="modal-actions">
        <button type="button" id="add-mem-cancel" class="btn btn-secondary">Cancel</button>
        <button type="button" id="add-mem-confirm" class="btn btn-primary">Add selected</button>
      </div>`
      : `<p class="field-hint" style="margin:0">All of your friends are already in this group.</p>
         <div class="modal-actions"><button type="button" id="add-mem-cancel" class="btn btn-secondary">Close</button></div>`
  );
  $("add-mem-cancel").onclick = closeModal;
  const confirmBtn = $("add-mem-confirm");
  if (confirmBtn) {
    confirmBtn.onclick = async () => {
      const picked = [...document.querySelectorAll("input[name='addMember']:checked")].map((i) => i.value);
      if (!picked.length) return;
      try {
        await updateDoc(doc(db, "conversations", conv.id), {
          members: arrayUnion(...picked),
          updatedAt: serverTimestamp(),
        });
        const names = picked.map((id) => getRealName(id)).join(", ");
        await addDoc(collection(db, "conversations", conv.id, "messages"), {
          senderId: state.authUser.uid,
          type: "system",
          text: `${state.myProfile?.displayName || "Admin"} added ${names}`,
          reactions: {},
          deleted: false,
          createdAt: serverTimestamp(),
        });
        closeModal();
        toast("Members added.");
      } catch (err) {
        handleFirebaseError(err, "addGroupMembers");
      }
    };
  }
}

async function removeGroupMember(conv, targetUid) {
  try {
    await updateDoc(doc(db, "conversations", conv.id), {
      members: arrayRemove(targetUid),
      admins: arrayRemove(targetUid),
      updatedAt: serverTimestamp(),
    });
    await addDoc(collection(db, "conversations", conv.id, "messages"), {
      senderId: state.authUser.uid,
      type: "system",
      text: `${state.myProfile?.displayName || "Admin"} removed ${getRealName(targetUid)}`,
      reactions: {},
      deleted: false,
      createdAt: serverTimestamp(),
    });
    toast("Member removed.");
  } catch (err) {
    handleFirebaseError(err, "removeGroupMember");
  }
}

async function leaveGroup(conv) {
  const uid = state.authUser?.uid;
  if (!uid) return;
  try {
    await addDoc(collection(db, "conversations", conv.id, "messages"), {
      senderId: uid,
      type: "system",
      text: `${state.myProfile?.displayName || "Someone"} left the group`,
      reactions: {},
      deleted: false,
      createdAt: serverTimestamp(),
    });
    await updateDoc(doc(db, "conversations", conv.id), {
      members: arrayRemove(uid),
      admins: arrayRemove(uid),
      updatedAt: serverTimestamp(),
    });
    closeActiveConversation();
    toast("You left the group.");
  } catch (err) {
    handleFirebaseError(err, "leaveGroup");
  }
}

// Modal: Profile Customization ("profile sajanor option")
function compressImageFile(file, maxSize = 140) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = maxSize;
        canvas.height = maxSize;
        const ctx = canvas.getContext("2d");
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, maxSize, maxSize);
        resolve(canvas.toDataURL("image/jpeg", 0.74));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function openProfileModal() {
  const p = state.myProfile || {};
  let draftColor = p.avatarColor || AVATAR_COLORS[0];
  let draftPreset = p.avatarPreset || "initials";
  let draftPhoto = p.photoData || "";

  openModal(
    "Customize profile",
    `
    <form id="profile-form" style="display:flex;flex-direction:column;gap:14px">
      <div class="profile-preview-box">
        <div id="prof-preview-avatar-slot"></div>
        <div class="profile-preview-info">
          <h4 id="prof-preview-name">${escapeHtml(p.displayName || "User")}</h4>
          <p id="prof-preview-sub">@${escapeHtml(p.username || "user")} · ${escapeHtml(p.statusText || "Available")}</p>
        </div>
      </div>

      <div class="field">
        <label>Profile photo</label>
        <div class="avatar-upload-row">
          <label class="btn btn-secondary btn-sm file-label">
            Upload photo
            <input id="prof-photo-input" type="file" accept="image/*" class="file-input-hidden" />
          </label>
          <button type="button" id="prof-use-initials" class="btn btn-ghost btn-sm">Use initials</button>
          ${draftPhoto ? `<button type="button" id="prof-clear-photo" class="btn btn-ghost btn-sm">Remove photo</button>` : ""}
        </div>
      </div>

      <div class="field">
        <label>Or pick an avatar icon</label>
        <div class="preset-grid" id="prof-preset-grid">
          ${AVATAR_PRESETS.map((em) => `<button type="button" class="preset-btn${draftPreset === em && !draftPhoto ? " active" : ""}" data-preset="${em}">${em}</button>`).join("")}
        </div>
      </div>

      <div class="field">
        <label>Avatar color</label>
        <div class="swatch-grid" id="prof-color-grid">
          ${AVATAR_COLORS.map((c) => `<button type="button" class="swatch-btn${draftColor === c ? " active" : ""}" data-color="${c}" style="background:${c}" aria-label="Color ${c}"></button>`).join("")}
        </div>
      </div>

      <div class="field">
        <label for="prof-name-input">Display name</label>
        <input id="prof-name-input" type="text" maxlength="50" value="${escapeHtml(p.displayName || "")}" required />
      </div>

      <div class="field">
        <label for="prof-username-input">Username</label>
        <div class="input-prefix-wrap">
          <span class="input-prefix">@</span>
          <input id="prof-username-input" type="text" maxlength="24" value="${escapeHtml(p.username || "")}" required />
        </div>
      </div>

      <div class="field">
        <label for="prof-status-mode">Status</label>
        <select id="prof-status-mode">
          <option value="available"${p.statusMode === "available" ? " selected" : ""}>Available</option>
          <option value="busy"${p.statusMode === "busy" ? " selected" : ""}>Busy</option>
          <option value="away"${p.statusMode === "away" ? " selected" : ""}>Away</option>
        </select>
      </div>

      <div class="field">
        <label for="prof-status-text">Status line</label>
        <input id="prof-status-text" type="text" maxlength="40" value="${escapeHtml(p.statusText || "")}" placeholder="e.g. Available, At college, Coding…" />
      </div>

      <div class="field">
        <label for="prof-bio-input">Bio</label>
        <textarea id="prof-bio-input" maxlength="160" placeholder="Write a short line about yourself…">${escapeHtml(p.bio || "")}</textarea>
      </div>

      <p id="prof-error" class="form-error hidden"></p>

      <div class="modal-actions" style="justify-content:space-between">
        <button type="button" id="prof-signout-btn" class="btn btn-danger btn-sm">Sign out</button>
        <div style="display:flex;gap:8px">
          <button type="button" id="prof-cancel-btn" class="btn btn-secondary">Cancel</button>
          <button type="submit" id="prof-save-btn" class="btn btn-primary">Save profile</button>
        </div>
      </div>
    </form>`
  );

  const renderPreview = () => {
    const previewObj = {
      displayName: $("prof-name-input").value.trim() || "User",
      avatarColor: draftColor,
      avatarPreset: draftPreset,
      photoData: draftPhoto,
      isOnline: true,
      statusMode: $("prof-status-mode").value,
    };
    $("prof-preview-avatar-slot").innerHTML = renderAvatarHtml(previewObj, "avatar-lg", { showStatus: true });
    $("prof-preview-name").textContent = previewObj.displayName;
    const uname = normalizeUsername($("prof-username-input").value) || "user";
    const statusText = $("prof-status-text").value.trim() || previewObj.statusMode;
    $("prof-preview-sub").textContent = `@${uname} · ${statusText}`;
  };
  renderPreview();

  ["prof-name-input", "prof-username-input", "prof-status-text"].forEach((id) => {
    $(id).oninput = renderPreview;
  });
  $("prof-status-mode").onchange = renderPreview;

  $("prof-photo-input").onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      draftPhoto = await compressImageFile(file, 140);
      draftPreset = "custom";
      $("prof-preset-grid").querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
      renderPreview();
    } catch (_) {
      toast("Could not read image file.", true);
    }
  };

  $("prof-use-initials").onclick = () => {
    draftPhoto = "";
    draftPreset = "initials";
    $("prof-preset-grid").querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    renderPreview();
  };

  const clearPhotoBtn = $("prof-clear-photo");
  if (clearPhotoBtn) {
    clearPhotoBtn.onclick = () => {
      draftPhoto = "";
      draftPreset = "initials";
      renderPreview();
    };
  }

  $("prof-preset-grid").querySelectorAll("[data-preset]").forEach((btn) => {
    btn.onclick = () => {
      draftPhoto = "";
      draftPreset = btn.dataset.preset;
      $("prof-preset-grid").querySelectorAll(".preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderPreview();
    };
  });

  $("prof-color-grid").querySelectorAll("[data-color]").forEach((btn) => {
    btn.onclick = () => {
      draftColor = btn.dataset.color;
      $("prof-color-grid").querySelectorAll(".swatch-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderPreview();
    };
  });

  $("prof-cancel-btn").onclick = closeModal;
  $("prof-signout-btn").onclick = async () => {
    setMyPresence(false);
    detachListeners();
    closeModal();
    await signOut(auth);
  };

  $("profile-form").onsubmit = async (e) => {
    e.preventDefault();
    const errEl = $("prof-error");
    errEl.classList.add("hidden");

    const displayName = $("prof-name-input").value.trim().slice(0, 50);
    const nextUsername = normalizeUsername($("prof-username-input").value);
    const bio = $("prof-bio-input").value.trim().slice(0, 160);
    const statusMode = $("prof-status-mode").value;
    const statusText = $("prof-status-text").value.trim().slice(0, 40) || "Available";

    if (!displayName) {
      errEl.textContent = "Display name is required.";
      errEl.classList.remove("hidden");
      return;
    }
    if (nextUsername.length < 3 || nextUsername.length > 24) {
      errEl.textContent = "Username must be 3–24 characters (letters, numbers, underscore).";
      errEl.classList.remove("hidden");
      return;
    }

    $("prof-save-btn").disabled = true;
    try {
      const uid = state.authUser.uid;
      const oldUsername = p.username;
      if (nextUsername !== oldUsername) {
        const newRef = doc(db, "usernames", nextUsername);
        const claimed = await runTransaction(db, async (tx) => {
          const snap = await tx.get(newRef);
          if (snap.exists() && snap.data().uid !== uid) return false;
          tx.set(newRef, { uid, updatedAt: serverTimestamp() });
          if (oldUsername) tx.delete(doc(db, "usernames", oldUsername));
          return true;
        });
        if (!claimed) {
          errEl.textContent = `@${nextUsername} is already taken. Try another.`;
          errEl.classList.remove("hidden");
          $("prof-save-btn").disabled = false;
          return;
        }
      }

      const updates = {
        displayName,
        displayNameLower: displayName.toLowerCase(),
        username: nextUsername,
        bio,
        statusMode,
        statusText,
        avatarColor: draftColor,
        avatarPreset: draftPreset,
        photoData: draftPhoto,
        updatedAt: serverTimestamp(),
      };
      await updateDoc(doc(db, "users", uid), updates);
      state.myProfile = { ...state.myProfile, ...updates };
      state.usersCache.set(uid, state.myProfile);
      renderMyAvatar();
      renderConversations();
      closeModal();
      toast("Profile updated!");
    } catch (err) {
      $("prof-save-btn").disabled = false;
      handleFirebaseError(err, "saveProfile");
    }
  };
}

// Modal: Firebase Setup Guide
function openSetupGuideModal(introMessage = "") {
  openModal(
    "Firebase setup checklist",
    `
    ${introMessage ? `<p class="form-error" style="margin:0">${escapeHtml(introMessage)}</p>` : ""}
    <ol class="setup-steps">
      <li>Open <strong>Firebase Console</strong> → project <code>afnan-cd689</code>.</li>
      <li>Under <strong>Authentication → Sign-in method</strong>, enable <strong>Email/Password</strong> and <strong>Google</strong>.</li>
      <li>Under <strong>Authentication → Settings → Authorized domains</strong>, add your GitHub Pages domain (e.g. <code>username.github.io</code>).</li>
      <li>Under <strong>Firestore Database</strong>, create the database and paste these rules in the <strong>Rules</strong> tab, then click <strong>Publish</strong>:</li>
    </ol>
    <pre class="code-block" id="rules-code-block">${escapeHtml(FIRESTORE_RULES_SNIPPET)}</pre>
    <div class="modal-actions">
      <button type="button" id="copy-rules-btn" class="btn btn-primary btn-sm">Copy rules</button>
      <button type="button" id="close-setup-btn" class="btn btn-secondary btn-sm">Close</button>
    </div>`
  );
  $("close-setup-btn").onclick = closeModal;
  $("copy-rules-btn").onclick = async () => {
    try {
      await navigator.clipboard.writeText(FIRESTORE_RULES_SNIPPET);
      toast("Firestore rules copied!");
    } catch (_) {
      toast("Select and copy the rules text manually.", true);
    }
  };
}

// Modal Helpers
function openModal(title, bodyHtml) {
  els.modalTitle.textContent = title;
  els.modalBody.innerHTML = bodyHtml;
  els.modalBackdrop.classList.remove("hidden");
}

function closeModal() {
  els.modalBackdrop.classList.add("hidden");
  els.modalBody.innerHTML = "";
}

// Auth UI Wiring
function setAuthTab(mode) {
  const isLogin = mode === "login";
  els.tabLogin.classList.toggle("active", isLogin);
  els.tabSignup.classList.toggle("active", !isLogin);
  els.tabLogin.setAttribute("aria-selected", String(isLogin));
  els.tabSignup.setAttribute("aria-selected", String(!isLogin));
  els.loginForm.classList.toggle("hidden", !isLogin);
  els.signupForm.classList.toggle("hidden", isLogin);
  els.loginError.classList.add("hidden");
  els.signupError.classList.add("hidden");
}

function bindEvents() {
  // Theme toggles
  $("auth-theme-btn").onclick = toggleTheme;
  $("theme-toggle-btn").onclick = toggleTheme;
  $("btn-mobile-theme").onclick = toggleTheme;

  // Auth tabs & forms
  els.tabLogin.onclick = () => setAuthTab("login");
  els.tabSignup.onclick = () => setAuthTab("signup");
  els.openSetupBtn.onclick = () => openSetupGuideModal();

  els.loginForm.onsubmit = async (e) => {
    e.preventDefault();
    els.loginError.classList.add("hidden");
    const email = $("login-email").value.trim();
    const pass = $("login-password").value;
    $("login-submit").disabled = true;
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (err) {
      els.loginError.textContent =
        err?.code === "auth/invalid-credential" || err?.code === "auth/wrong-password"
          ? "Incorrect email or password."
          : err?.message || "Could not sign in.";
      els.loginError.classList.remove("hidden");
      handleFirebaseError(err, "login");
    } finally {
      $("login-submit").disabled = false;
    }
  };

  els.signupForm.onsubmit = async (e) => {
    e.preventDefault();
    els.signupError.classList.add("hidden");
    const name = $("signup-name").value.trim().slice(0, 50);
    const username = normalizeUsername($("signup-username").value);
    const email = $("signup-email").value.trim();
    const pass = $("signup-password").value;

    if (!name) {
      els.signupError.textContent = "Please enter your display name.";
      els.signupError.classList.remove("hidden");
      return;
    }
    if (username.length < 3 || username.length > 24) {
      els.signupError.textContent = "Username must be 3–24 characters (letters, numbers, underscore).";
      els.signupError.classList.remove("hidden");
      return;
    }
    if (pass.length < 6) {
      els.signupError.textContent = "Password must be at least 6 characters.";
      els.signupError.classList.remove("hidden");
      return;
    }

    $("signup-submit").disabled = true;
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      await updateProfile(cred.user, { displayName: name });
      await ensureMyProfile(cred.user, { displayName: name, username });
      toast("Welcome to Kotha!");
    } catch (err) {
      els.signupError.textContent = err?.message || "Could not create account.";
      els.signupError.classList.remove("hidden");
      handleFirebaseError(err, "signup");
    } finally {
      $("signup-submit").disabled = false;
    }
  };

  els.googleBtn.onclick = async () => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      await ensureMyProfile(cred.user);
    } catch (err) {
      handleFirebaseError(err, "googleSignIn");
    }
  };

  // Left rail navigation
  document.querySelectorAll(".rail-btn[data-section]").forEach((btn) => {
    btn.onclick = () => switchSection(btn.dataset.section);
  });
  $("rail-brand-btn").onclick = () => switchSection("chats");
  $("open-profile-btn").onclick = openProfileModal;

  // Filters & search
  els.chatSearchInput.oninput = (e) => {
    state.searchQuery = e.target.value;
    renderConversations();
  };

  document.querySelectorAll("[data-chat-filter]").forEach((btn) => {
    btn.onclick = () => {
      state.chatFilter = btn.dataset.chatFilter;
      document.querySelectorAll("[data-chat-filter]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderConversations();
    };
  });

  document.querySelectorAll("[data-friends-tab]").forEach((btn) => {
    btn.onclick = () => {
      state.friendsTab = btn.dataset.friendsTab;
      document.querySelectorAll("[data-friends-tab]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderFriendsSection();
    };
  });

  // Action buttons
  $("btn-open-add-friend").onclick = openAddFriendModal;
  $("empty-add-friend-btn").onclick = openAddFriendModal;
  $("btn-create-group").onclick = openCreateGroupModal;
  $("btn-new-group-quick").onclick = openCreateGroupModal;
  $("empty-new-group-btn").onclick = openCreateGroupModal;

  // Chat header & drawer
  $("btn-back-to-list").onclick = () => els.appShell.classList.remove("mobile-thread-open");
  $("btn-toggle-info").onclick = () => toggleInfoDrawer();
  $("chat-header-profile-trigger").onclick = () => toggleInfoDrawer(true);
  $("btn-close-info").onclick = () => toggleInfoDrawer(false);

  // Composer
  $("btn-cancel-reply").onclick = hideReplyBar;
  els.btnEmojiToggle.onclick = (e) => {
    e.stopPropagation();
    toggleEmojiPicker();
  };
  els.emojiSearchInput.oninput = renderEmojiGrid;

  els.messageInput.oninput = autoGrowTextarea;
  els.messageInput.onkeydown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(els.messageInput.value);
    }
  };
  els.messageForm.onsubmit = (e) => {
    e.preventDefault();
    sendMessage(els.messageInput.value);
  };

  // Reaction popover buttons
  els.reactionPopover.querySelectorAll(".rx-btn").forEach((btn) => {
    btn.onclick = () => {
      if (state.reactionTargetMsgId) {
        toggleReaction(state.reactionTargetMsgId, btn.dataset.emoji);
      }
    };
  });

  // Close popovers on outside click / Escape
  document.addEventListener("click", (e) => {
    if (!els.emojiPicker.classList.contains("hidden") && !els.emojiPicker.contains(e.target) && e.target !== els.btnEmojiToggle) {
      hideEmojiPicker();
    }
    if (!els.reactionPopover.classList.contains("hidden") && !els.reactionPopover.contains(e.target)) {
      hideReactionPopover();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.modalBackdrop.classList.contains("hidden")) closeModal();
      else if (!els.emojiPicker.classList.contains("hidden")) hideEmojiPicker();
      else if (!els.reactionPopover.classList.contains("hidden")) hideReactionPopover();
      else if (state.drawerOpen) toggleInfoDrawer(false);
    }
  });

  // Modal close
  $("btn-close-modal").onclick = closeModal;
  els.modalBackdrop.onclick = (e) => {
    if (e.target === els.modalBackdrop) closeModal();
  };

  // Presence lifecycle
  document.addEventListener("visibilitychange", () => {
    if (state.authUser) setMyPresence(document.visibilityState === "visible");
  });
  window.addEventListener("pagehide", () => {
    if (state.authUser) setMyPresence(false);
  });
}

// Boot
initTheme();
initEmojiPicker();
bindEvents();

onAuthStateChanged(auth, async (user) => {
  els.bootScreen.classList.add("hidden");
  if (!user) {
    detachListeners();
    state.authUser = null;
    state.myProfile = null;
    state.activeConvId = null;
    state.conversations = [];
    state.messages = [];
    state.friends = [];
    state.nicknames = {};
    state.blocked = new Set();
    state.incomingRequests = [];
    state.outgoingRequests = [];
    els.appShell.classList.add("hidden");
    els.authScreen.classList.remove("hidden");
    return;
  }

  state.authUser = user;
  state.shownPermissionWarning = false;
  els.authScreen.classList.add("hidden");
  els.appShell.classList.remove("hidden");

  try {
    await ensureMyProfile(user);
    renderMyAvatar();
    attachWorkspaceListeners(user.uid);
  } catch (err) {
    handleFirebaseError(err, "authBoot");
  }
});
