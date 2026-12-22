/**
 * Protein Club — temporary local data store
 * -----------------------------------------
 * The Protein Club UI is built before its backend. Until the APIs exist,
 * everything a member does (sign in, join communities, posts, challenge
 * progress, coins, RSVPs…) is kept in this browser's localStorage so every
 * screen and flow can be clicked through.
 *
 * When the backend is ready, replace the functions in
 * `proteinClubService.js` (and the auth calls in
 * `context/ProteinClubAuthContext.jsx`) with real API calls. Nothing else in
 * the module reads this file directly.
 */

const STORAGE_KEY = "eatprotein_protein_club_demo_v1";

const emptyState = () => ({
  sessionUid: null,
  users: {}, // uid -> { user, profile, privateInfo }
  joined: {}, // uid -> [communityId]
  communityCounts: {}, // communityId -> { membersCount, discussionsCount }
  posts: [], // member-created posts
  removedPostIds: [], // hidden / deleted posts (seed or member)
  comments: {}, // postId -> [comment]
  likes: {}, // uid -> [postId]
  saved: {}, // uid -> [postId]
  blocked: {}, // uid -> [uid]
  reports: [],
  participation: {}, // challengeId -> { uid -> participation }
  challengeCounts: {}, // challengeId -> participantsCount
  logs: {}, // uid -> [proteinLog]
  redemptions: [],
  rsvps: {}, // eventId -> [uid]
  eventCounts: {}, // eventId -> rsvpCount
  suggestions: [],
  leaderApplications: [],
  addresses: {}, // uid -> [saved delivery address]
  kitOrders: [], // family kit orders (website checkout)
});

let cache = null;

export function readStore() {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cache = raw ? { ...emptyState(), ...JSON.parse(raw) } : emptyState();
  } catch {
    cache = emptyState();
  }
  return cache;
}

/** Apply a change to the store and save it. */
export function updateStore(mutator) {
  const state = readStore();
  mutator(state);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked (private mode): keep working in memory.
  }
  return state;
}

/** Small pause so loading states can be seen, like a real request. */
export const wait = (ms = 200) =>
  new Promise((resolve) => window.setTimeout(resolve, ms));

export const makeId = (prefix) =>
  `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

export const todayStr = () => new Date().toISOString().slice(0, 10);

/** Deep copy so screens never change stored objects by accident. */
export const clone = (value) =>
  value === undefined ? value : JSON.parse(JSON.stringify(value));
