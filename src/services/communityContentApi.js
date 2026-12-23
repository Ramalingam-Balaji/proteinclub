/**
 * Approved community-leader content (details, rules, posts, challenges,
 * events) from the Community API.
 *
 * Leaders send changes from the Community Leader dashboard; the admin panel
 * approves them; only approved content is returned here. Until the backend
 * is live, the leader dashboard (proteinclub-leader) serves a demo API at
 * http://localhost:3200/api. Set VITE_COMMUNITY_API_URL to turn this on.
 *
 * If the API is off or unreachable, every helper returns the input unchanged,
 * so the website keeps working on its own data.
 */
const BASE = (import.meta.env.VITE_COMMUNITY_API_URL || "").replace(/\/$/, "");
const CACHE_MS = 15000;
const RETRY_AFTER_FAIL_MS = 2 * 60 * 1000;
const TIMEOUT_MS = 2500;

let cache = { at: 0, data: null, failedAt: 0, pending: null };

/** All approved content keyed by community id, or {} when unavailable. */
export async function fetchPublishedContent() {
  if (!BASE) return {};
  const now = Date.now();
  if (cache.data && now - cache.at < CACHE_MS) return cache.data;
  if (now - cache.failedAt < RETRY_AFTER_FAIL_MS) return cache.data || {};
  if (cache.pending) return cache.pending;

  cache.pending = (async () => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(`${BASE}/published`, { signal: ctrl.signal });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      cache = { at: Date.now(), data, failedAt: 0, pending: null };
      return data;
    } catch {
      cache = { ...cache, failedAt: Date.now(), pending: null };
      return cache.data || {};
    } finally {
      clearTimeout(timer);
    }
  })();
  return cache.pending;
}

const PROFILE_KEYS = ["title", "shortTitle", "category", "goal", "description", "about", "benefits", "welcomeMessage"];

const dateLabel = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const time12 = (t = "") => {
  const [h, m] = t.split(":").map(Number);
  if (Number.isNaN(h)) return "";
  return `${((h + 11) % 12) + 1}:${String(m || 0).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

export const toWebsiteChallenge = (c) => ({
  id: c.id,
  title: c.title,
  subtitle: c.subtitle,
  communityId: c.communityId,
  durationDays: Number(c.durationDays) || 21,
  goal: c.goal,
  participantsCount: c.participantsCount || 0,
  rewardPoints: Number(c.rewardPoints) || 0,
  rewardCoins: Number(c.rewardCoins) || 0,
  dailyTasks: c.dailyTasks || [],
  startDate: c.startDate,
  leaderName: c.leader?.name || "",
  status: "active",
});

const toWebsiteEvent = (e, communityTitle) => ({
  id: e.id,
  title: e.title,
  communityId: e.communityId,
  communityTitle,
  hostName: e.hostName,
  dateLabel: dateLabel(e.date),
  timeLabel: `${time12(e.startTime)} – ${time12(e.endTime)} IST`,
  type: e.type,
  description: e.description,
  location: e.mode === "offline" ? e.location : "Online",
  joinLink: e.mode === "online" ? e.link : "",
  capacity: e.capacity,
  rsvpCount: 0,
  date: e.date,
  status: e.date >= new Date().toISOString().slice(0, 10) ? "upcoming" : "past",
});

const toWebsitePost = (p, slug) => ({
  id: p.id,
  communityId: slug,
  communitySlug: slug,
  authorId: `leader-${p.leader?.id || "team"}`,
  authorName: p.leader?.name || "Community Leader",
  authorRole: "Community Leader",
  category: p.category || "Tips",
  text: p.title ? `${p.title}\n\n${p.text}` : p.text,
  tags: p.tags || [],
  imageUrl: p.imageUrl || "",
  pollOptions: [],
  likesCount: 0,
  commentsCount: 0,
  status: "published",
  isPinned: Boolean(p.isPinned),
  createdAt: p.approvedAt || p.createdAt,
  fromLeader: true,
});

/** Community with its approved details, rules and challenges applied. */
export function applyCommunityContent(community, published) {
  const pub = published?.[community.id];
  if (!pub) return community;
  const next = { ...community };
  if (pub.profile) PROFILE_KEYS.forEach((k) => pub.profile[k] != null && (next[k] = pub.profile[k]));
  if (pub.rules?.length) next.rules = pub.rules;
  if (pub.challenges?.length) {
    const extra = pub.challenges.map((c) => ({
      id: c.id,
      title: c.title,
      participants: "New",
      startsLabel: c.startDate ? `Starts ${dateLabel(c.startDate)}` : "Active Now",
    }));
    next.activeChallenges = [...extra, ...(community.activeChallenges || [])];
    next.challengesCount = Number(community.challengesCount || 0) + extra.length;
  }
  return next;
}

export const leaderPostsFor = (published, slug) => (published?.[slug]?.posts || []).map((p) => toWebsitePost(p, slug));

export const leaderChallenges = (published) =>
  Object.values(published || {}).flatMap((pub) => (pub.challenges || []).map(toWebsiteChallenge));

export const leaderEvents = (published, communities) =>
  Object.entries(published || {}).flatMap(([cid, pub]) => {
    const title = communities.find((c) => c.id === cid)?.title || "";
    return (pub.events || []).map((e) => toWebsiteEvent(e, title));
  });
