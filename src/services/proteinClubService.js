/**
 * Protein Club service layer (temporary local version)
 * ----------------------------------------------------
 * Every Protein Club screen gets and saves data only through the functions in
 * this file. Right now they work on sample data (pages/ProteinClub/data) plus
 * the member's own activity saved in localStorage (see proteinClubStore.js).
 *
 * To connect the backend: keep each function's name, arguments and return
 * shape, and replace its body with the matching API call. Each one is marked
 * `API:` with what it should do.
 */
import {
  communities as seedCommunities,
  defaultChallenges,
  defaultEvents,
  defaultRewards,
} from "../pages/ProteinClub/data/communities";
import { communityPosts as seedPostsBySlug } from "../pages/ProteinClub/data/communityPosts";
import {
  applyCommunityContent,
  fetchPublishedContent,
  leaderChallenges,
  leaderEvents,
  leaderPostsFor,
} from "./communityContentApi";
import {
  clone,
  makeId,
  readStore,
  todayStr,
  updateStore,
  wait,
} from "./proteinClubStore";

// =====================================================
// HELPERS & VALIDATION
// =====================================================
export const clampStr = (val, maxLen) =>
  typeof val === "string" ? val.trim().slice(0, maxLen) : "";

export const clampUrl = (val) => {
  if (typeof val !== "string") return "";
  const trimmed = val.trim();
  if (!trimmed || trimmed.startsWith("data:") || trimmed.length > 500) return "";
  return trimmed;
};

export const VALID_GOALS = [
  "Build Muscle",
  "Lose Fat",
  "Improve Health",
  "Family Nutrition",
  "Eat More Protein",
  "Stay Active",
];

export const VALID_DIETS = [
  "Veg",
  "Vegetarian",
  "Non-Veg",
  "Non-Vegetarian",
  "Eggetarian",
  "Egg & Dairy",
  "Vegan",
  "Any",
];

const memberName = (user, profile) =>
  clampStr(profile?.displayName || user?.displayName || "Member", 80);

/** Add points / coins / counters to a member's profile. */
function bumpProfile(state, uid, changes) {
  const entry = state.users[uid];
  if (!entry?.profile) return;
  const profile = entry.profile;
  Object.entries(changes).forEach(([key, amount]) => {
    profile[key] = Math.max(0, Math.min(1000000, Number(profile[key] || 0) + amount));
  });
}

export function calculateProteinNeed({
  weightKg = 69,
  goal = "Build Muscle",
  activityLevel = "Moderately Active",
}) {
  const safeWeight = Math.max(25, Math.min(250, Number(weightKg) || 69));

  let baseFactor = 1.0;
  if (goal === "Build Muscle") baseFactor = 1.6;
  else if (goal === "Lose Fat") baseFactor = 1.4;
  else if (goal === "Stay Active") baseFactor = 1.3;
  else if (goal === "Eat More Protein") baseFactor = 1.25;
  else if (goal === "Family Nutrition" || goal === "Improve Health") baseFactor = 1.1;

  const level = String(activityLevel).toLowerCase();
  let activityMult = 1.0;
  if (level.includes("sedentary")) activityMult = 0.85;
  else if (level.includes("light")) activityMult = 0.95;
  else if (level.includes("moderate")) activityMult = 1.0;
  else if (level.includes("very")) activityMult = 1.15;

  const gramsPerKg = Number(Math.min(2.4, Math.max(0.8, baseFactor * activityMult)).toFixed(1));
  const dailyGrams = Math.min(400, Math.max(25, Math.round(safeWeight * gramsPerKg)));

  return { dailyGrams, gramsPerKg, weeklyGrams: dailyGrams * 7, weightKg: safeWeight };
}

// =====================================================
// ACCOUNT & PROFILE  (used by ProteinClubAuthContext)
// =====================================================

/** API: sign in (Google / OTP) and return the signed-in user. */
export async function authSignIn({ method = "google", phoneNumber = "" } = {}) {
  await wait(400);
  const uid = method === "phone" ? `phone_${phoneNumber.replace(/\D/g, "")}` : "demo_google_member";
  updateStore((state) => {
    if (!state.users[uid]) {
      state.users[uid] = {
        user: {
          uid,
          displayName: method === "phone" ? "" : "EatProtein Member",
          email: method === "phone" ? "" : "member@example.com",
          phoneNumber: method === "phone" ? phoneNumber : "",
          photoURL: "",
        },
        profile: null,
        privateInfo: null,
      };
    }
    state.sessionUid = uid;
  });
  return getSessionAccount();
}

/** API: request an OTP for a mobile number. Demo: any 6-digit code works. */
export async function authSendOtp(phoneNumber) {
  await wait(400);
  return {
    confirm: async (code) => {
      if (!/^\d{6}$/.test(String(code))) throw new Error("Invalid OTP code.");
      return authSignIn({ method: "phone", phoneNumber });
    },
  };
}

/** API: sign out. */
export async function authSignOut() {
  updateStore((state) => {
    state.sessionUid = null;
  });
}

/** API: get the signed-in user with their profile, or null. */
export function getSessionAccount() {
  const state = readStore();
  const entry = state.sessionUid ? state.users[state.sessionUid] : null;
  if (!entry) return null;

  const account = clone(entry);
  // "Today's protein" starts again from 0 every day.
  if (account.profile && account.profile.todayProteinDate !== todayStr()) {
    account.profile.todayProtein = 0;
  }
  return account;
}

/** API: create or update the member's public profile and private info. */
export async function saveUserProfile(uid, { profile = {}, privateInfo = {} }) {
  await wait();
  updateStore((state) => {
    const entry = state.users[uid];
    if (!entry) throw new Error("Please sign in first to save your profile.");

    entry.profile = {
      uid,
      todayProtein: 0,
      todayProteinDate: todayStr(),
      streak: 0,
      points: 0,
      coins: 0,
      rankBadge: "Protein Member",
      status: "active",
      joinedCommunitiesCount: 0,
      activeChallengesCount: 0,
      ...(entry.profile || {}),
      ...profile,
    };
    entry.privateInfo = { uid, ...(entry.privateInfo || {}), ...privateInfo };

    if (profile.displayName) entry.user.displayName = profile.displayName;
    if (profile.photoURL) entry.user.photoURL = profile.photoURL;
  });
}

// =====================================================
// COMMUNITIES & MEMBERSHIPS
// =====================================================
function withCommunityCounts(state, community) {
  const counts = state.communityCounts[community.id] || {};
  return { ...community, ...counts };
}

/** API: list active communities, most members first. */
export async function fetchCommunities() {
  await wait();
  const state = readStore();
  const published = await fetchPublishedContent();
  return seedCommunities
    .filter((c) => c.status !== "paused")
    .map((c) => applyCommunityContent(withCommunityCounts(state, c), published))
    .sort((a, b) => (b.membersCount || 0) - (a.membersCount || 0));
}

/** API: get one community by its slug (or id). */
export async function fetchCommunityBySlug(slug) {
  await wait();
  const state = readStore();
  const found = seedCommunities.find((c) => c.slug === slug || c.id === slug);
  if (!found) return null;
  // Approved leader changes (details, rules, challenges) from the Community API.
  const published = await fetchPublishedContent();
  return applyCommunityContent(withCommunityCounts(state, found), published);
}

/** API: ids of the communities a member has joined. */
export async function getUserJoinedCommunities(uid) {
  if (!uid) return [];
  await wait(100);
  return [...(readStore().joined[uid] || [])];
}

/** API: join a community. */
export async function joinCommunity({ community, user }) {
  if (!user || !community) return { joined: false };
  await wait();
  let alreadyMember = false;
  updateStore((state) => {
    const list = state.joined[user.uid] || [];
    if (list.includes(community.id)) {
      alreadyMember = true;
      return;
    }
    state.joined[user.uid] = [...list, community.id];
    const counts = withCommunityCounts(state, community);
    state.communityCounts[community.id] = {
      membersCount: Number(counts.membersCount || 0) + 1,
      discussionsCount: Number(counts.discussionsCount || 0),
    };
    bumpProfile(state, user.uid, { joinedCommunitiesCount: 1 });
  });
  return { joined: true, alreadyMember };
}

/** API: leave a community. */
export async function leaveCommunity({ community, user }) {
  if (!user || !community) return { joined: true };
  await wait();
  updateStore((state) => {
    const list = state.joined[user.uid] || [];
    if (!list.includes(community.id)) return;
    state.joined[user.uid] = list.filter((id) => id !== community.id);
    const counts = withCommunityCounts(state, community);
    state.communityCounts[community.id] = {
      membersCount: Math.max(0, Number(counts.membersCount || 1) - 1),
      discussionsCount: Number(counts.discussionsCount || 0),
    };
    bumpProfile(state, user.uid, { joinedCommunitiesCount: -1 });
  });
  return { joined: false };
}

/** API: members of a community (name + role). */
export async function fetchCommunityMembers(communityId) {
  await wait(100);
  const state = readStore();
  return Object.entries(state.joined)
    .filter(([, ids]) => ids.includes(communityId))
    .map(([uid]) => {
      const profile = state.users[uid]?.profile;
      return {
        id: uid,
        uid,
        displayName: profile?.displayName || state.users[uid]?.user?.displayName || "Member",
        role: profile?.rankBadge || "Member",
      };
    })
    .slice(0, 20);
}

// =====================================================
// POSTS, COMMENTS & INTERACTIONS
// =====================================================
function memberPostsFor(state, communityId) {
  return state.posts
    .filter((p) => p.communityId === communityId && !state.removedPostIds.includes(p.id))
    .map((p) => ({ ...p, _fromFirestore: true }));
}

/** API: published posts of a community, pinned first, newest first. */
export async function fetchPostsByCommunity(communityId, slug) {
  await wait();
  const state = readStore();
  const memberPosts = memberPostsFor(state, communityId).reverse();
  const seedPosts = (seedPostsBySlug[slug] || []).filter(
    (p) => !state.removedPostIds.includes(p.id)
  );
  // Leader posts approved by the admin (Community API).
  const leaderPosts = leaderPostsFor(await fetchPublishedContent(), slug || communityId).filter(
    (p) => !state.removedPostIds.includes(p.id)
  );
  return [...leaderPosts, ...memberPosts, ...seedPosts].sort(
    (a, b) => Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned))
  );
}

/** API: latest posts across all communities (for the dashboard). */
export async function fetchRecentFeedPosts(limitCount = 6) {
  await wait();
  const state = readStore();
  const memberPosts = state.posts
    .filter((p) => !state.removedPostIds.includes(p.id))
    .slice()
    .reverse();
  return [
    ...memberPosts,
    ...(seedPostsBySlug["build-muscle"] || []),
    ...(seedPostsBySlug["weight-management"] || []),
  ].slice(0, limitCount);
}

/** API: publish a post (+50 points, +10 coins). */
export async function createPost({
  communityId,
  communitySlug,
  user,
  profile,
  category = "Progress",
  text,
  tags = [],
  imageUrl = "",
  pollOptions = [],
}) {
  await wait();
  const allowedCategories = ["Progress", "Questions", "Tips", "Recipes", "Workouts", "Poll"];
  const payload = {
    id: makeId("post"),
    communityId,
    communitySlug: communitySlug || communityId,
    authorId: user.uid,
    authorName: memberName(user, profile),
    authorAvatar: clampUrl(profile?.photoURL || user.photoURL || ""),
    authorRole: clampStr(profile?.rankBadge || "Member", 40),
    category: allowedCategories.includes(category) ? category : "Progress",
    text: clampStr(text, 2000),
    tags: tags.slice(0, 10).map((t) => clampStr(t, 40)).filter(Boolean),
    imageUrl: clampUrl(imageUrl),
    pollOptions: pollOptions.slice(0, 6).map((o) => clampStr(o, 80)).filter(Boolean),
    likesCount: 0,
    commentsCount: 0,
    status: "published",
    isPinned: false,
    createdAt: new Date().toISOString(),
  };

  updateStore((state) => {
    state.posts.push(payload);
    const community = seedCommunities.find((c) => c.id === communityId);
    if (community) {
      const counts = withCommunityCounts(state, community);
      state.communityCounts[communityId] = {
        membersCount: Number(counts.membersCount || 0),
        discussionsCount: Number(counts.discussionsCount || 0) + 1,
      };
    }
    bumpProfile(state, user.uid, { points: 50, coins: 10 });
  });
  return payload;
}

/** API: like / unlike a member post. */
export async function toggleLikePost({ post, user }) {
  if (!user || !post?._fromFirestore) return null;
  await wait(100);
  let result = null;
  updateStore((state) => {
    const stored = state.posts.find((p) => p.id === post.id);
    if (!stored) return;
    const liked = state.likes[user.uid] || [];
    const isLiked = liked.includes(post.id);
    state.likes[user.uid] = isLiked ? liked.filter((id) => id !== post.id) : [...liked, post.id];
    stored.likesCount = Math.max(0, Number(stored.likesCount || 0) + (isLiked ? -1 : 1));
    result = { liked: !isLiked, likesCount: stored.likesCount };
  });
  return result;
}

/** API: comments on a post. */
export async function fetchCommentsByPost(postId) {
  await wait(100);
  return clone(readStore().comments[postId] || []);
}

/** API: add a comment or reply (+20 points). */
export async function addComment({ postId, user, profile, text, parentCommentId = "" }) {
  await wait();
  const commentData = {
    id: makeId("cmt"),
    postId,
    authorId: user.uid,
    authorName: memberName(user, profile),
    parentCommentId: clampStr(parentCommentId, 128),
    text: clampStr(text, 1000),
    likesCount: 0,
    status: "published",
    createdAt: new Date().toISOString(),
  };
  updateStore((state) => {
    state.comments[postId] = [...(state.comments[postId] || []), commentData];
    const stored = state.posts.find((p) => p.id === postId);
    if (stored) stored.commentsCount = Number(stored.commentsCount || 0) + 1;
    bumpProfile(state, user.uid, { points: 20 });
  });
  return commentData;
}

/** API: save / unsave a post. Returns true when it is now saved. */
export async function toggleSavePost({ user, postId }) {
  if (!user) return false;
  await wait(100);
  let nowSaved = false;
  updateStore((state) => {
    const list = state.saved[user.uid] || [];
    nowSaved = !list.includes(postId);
    state.saved[user.uid] = nowSaved ? [...list, postId] : list.filter((id) => id !== postId);
  });
  return nowSaved;
}

/** API: ids of the posts a member saved. */
export async function fetchSavedPostIds(uid) {
  if (!uid) return [];
  return [...(readStore().saved[uid] || [])];
}

/** API: block a member (their posts are hidden for this user). */
export async function blockUser({ user, blockedUid }) {
  if (!user || !blockedUid) return;
  await wait(100);
  updateStore((state) => {
    const list = state.blocked[user.uid] || [];
    if (!list.includes(blockedUid)) state.blocked[user.uid] = [...list, blockedUid];
  });
}

/** API: ids of the members this user blocked. */
export async function fetchBlockedUserIds(uid) {
  if (!uid) return [];
  return [...(readStore().blocked[uid] || [])];
}

/** API: report a post / comment / member to moderators. */
export async function submitReport({ user, profile, targetType, targetId, communityId = "", reason }) {
  await wait();
  const reportId = makeId("rep");
  updateStore((state) => {
    state.reports.push({
      id: reportId,
      reporterId: user.uid,
      reporterName: memberName(user, profile),
      targetType: ["post", "comment", "member"].includes(targetType) ? targetType : "post",
      targetId,
      communityId,
      reason: clampStr(reason, 500),
      status: "pending",
      createdAt: new Date().toISOString(),
    });
  });
  return reportId;
}

/** API (admin): hide a post. */
export async function adminModeratePost(postId) {
  await wait(100);
  updateStore((state) => {
    if (!state.removedPostIds.includes(postId)) state.removedPostIds.push(postId);
  });
}

/** API (admin or author): delete a post. */
export async function adminDeletePost(postId) {
  await wait(100);
  updateStore((state) => {
    state.posts = state.posts.filter((p) => p.id !== postId);
    if (!state.removedPostIds.includes(postId)) state.removedPostIds.push(postId);
  });
}

// =====================================================
// CHALLENGES & PROGRESS
// =====================================================

/** API: active challenges. */
export async function fetchChallenges() {
  await wait();
  const state = readStore();
  const published = await fetchPublishedContent();
  return [...defaultChallenges, ...leaderChallenges(published)]
    .filter((c) => c.status === "active")
    .map((c) => ({
      ...c,
      participantsCount: state.challengeCounts[c.id] ?? c.participantsCount,
    }));
}

/** API: a member's progress in a challenge, or null if not joined. */
export async function fetchChallengeParticipation(challengeId, uid) {
  if (!uid) return null;
  await wait(100);
  return clone(readStore().participation[challengeId]?.[uid] || null);
}

/** API: challenge participants, most points first. */
export async function fetchChallengeLeaderboard(challengeId) {
  await wait(100);
  const rows = Object.values(readStore().participation[challengeId] || {});
  return clone(rows).sort((a, b) => (b.pointsEarned || 0) - (a.pointsEarned || 0));
}

/** API: join a challenge (+100 points, +25 coins). */
export async function joinChallenge({ challengeId, user, profile }) {
  await wait();
  let data = null;
  updateStore((state) => {
    state.participation[challengeId] = state.participation[challengeId] || {};
    const existing = state.participation[challengeId][user.uid];
    if (existing) {
      data = existing;
      return;
    }
    data = {
      uid: user.uid,
      challengeId,
      displayName: memberName(user, profile),
      currentDay: 1,
      completedDays: [],
      streak: 0,
      pointsEarned: 100,
      coinsEarned: 25,
      status: "in_progress",
      joinedAt: new Date().toISOString(),
    };
    state.participation[challengeId][user.uid] = data;

    const seed = defaultChallenges.find((c) => c.id === challengeId);
    const current = state.challengeCounts[challengeId] ?? seed?.participantsCount ?? 0;
    state.challengeCounts[challengeId] = Number(current) + 1;

    bumpProfile(state, user.uid, { points: 100, coins: 25, activeChallengesCount: 1 });
  });
  return clone(data);
}

/** API: mark a challenge day complete. */
export async function completeChallengeDay({ challengeId, dayNumber, user }) {
  await wait();
  let result = null;
  updateStore((state) => {
    const existing = state.participation[challengeId]?.[user.uid];
    if (!existing) throw new Error("Join the challenge first before marking a day complete.");

    const prevDays = Array.isArray(existing.completedDays) ? existing.completedDays : [];
    if (prevDays.includes(dayNumber)) {
      result = { ...existing };
      return;
    }

    const newStreak = Number(existing.streak || 0) + 1;
    const isStreakBonus = newStreak % 7 === 0;
    const pointsAward = dayNumber === 21 || isStreakBonus ? 500 : 100;
    const coinsAward = dayNumber === 21 || isStreakBonus ? 100 : 30;
    const completedDays = [...prevDays, dayNumber].sort((a, b) => a - b);

    Object.assign(existing, {
      currentDay: Math.min(21, Math.max(Number(existing.currentDay || 1), dayNumber + 1)),
      completedDays,
      streak: newStreak,
      pointsEarned: Number(existing.pointsEarned || 0) + pointsAward,
      coinsEarned: Number(existing.coinsEarned || 0) + coinsAward,
      status: completedDays.length >= 21 ? "completed" : "in_progress",
    });

    bumpProfile(state, user.uid, { points: pointsAward, coins: coinsAward });
    const profile = state.users[user.uid]?.profile;
    if (profile) profile.streak = Math.max(Number(profile.streak || 0), newStreak);

    result = { ...existing, pointsAward, coinsAward, isStreakBonus };
  });
  return clone(result);
}

// =====================================================
// DAILY PROTEIN LOGGING
// =====================================================

/** API: log a meal's protein (+20 points, +10 coins). */
export async function logProteinIntake({ user, profile, mealName, proteinGrams, notes = "" }) {
  await wait();
  const grams = Math.max(1, Math.min(250, Math.round(Number(proteinGrams) || 15)));
  const logData = {
    id: makeId("log"),
    uid: user.uid,
    date: todayStr(),
    mealName: clampStr(mealName, 120),
    proteinGrams: grams,
    notes: clampStr(notes, 300),
    createdAt: new Date().toISOString(),
  };
  const newTodayTotal = Math.min(500, Number(profile?.todayProtein || 0) + grams);

  updateStore((state) => {
    state.logs[user.uid] = [logData, ...(state.logs[user.uid] || [])].slice(0, 100);
    const stored = state.users[user.uid]?.profile;
    if (stored) {
      stored.todayProtein = newTodayTotal;
      stored.todayProteinDate = todayStr();
    }
    bumpProfile(state, user.uid, { points: 20, coins: 10 });
  });
  return { logData, newTodayTotal };
}

/** API: a member's recent protein logs. */
export async function fetchProteinLogs(uid) {
  if (!uid) return [];
  await wait(100);
  return clone((readStore().logs[uid] || []).slice(0, 30));
}

// =====================================================
// LEADERBOARD & REWARDS
// =====================================================

/** API: members ranked by points. */
export async function fetchLeaderboardUsers() {
  await wait();
  return Object.values(readStore().users)
    .filter((entry) => entry.profile)
    .map(({ profile }) => ({
      id: profile.uid,
      uid: profile.uid,
      displayName: profile.displayName,
      location: profile.location,
      points: Number(profile.points || 0),
      streak: Number(profile.streak || 0),
      rankBadge: profile.rankBadge,
    }))
    .sort((a, b) => b.points - a.points);
}

/** API: rewards that can be redeemed with coins. */
export async function fetchRewards() {
  await wait();
  return defaultRewards.filter((r) => r.status === "active").map((r) => ({ ...r }));
}

/** API: redeem a reward and get a voucher code. */
export async function redeemReward({ reward, user, profile }) {
  const currentCoins = Number(profile?.coins || 0);
  const cost = Number(reward.coinsCost || 0);
  if (currentCoins < cost) {
    throw new Error(`You need ${cost - currentCoins} more Protein Coins to redeem this reward.`);
  }
  await wait();

  const redemption = {
    id: makeId("rdm"),
    uid: user.uid,
    rewardId: reward.id,
    rewardTitle: clampStr(reward.title, 120),
    coinsSpent: cost,
    couponCode: `${reward.codePrefix || "EP"}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    status: "issued",
    redeemedAt: new Date().toISOString(),
  };
  updateStore((state) => {
    state.redemptions.push(redemption);
    bumpProfile(state, user.uid, { coins: -cost });
  });
  return redemption;
}

/** API: vouchers a member has redeemed, newest first. */
export async function fetchUserRedemptions(uid) {
  if (!uid) return [];
  await wait(100);
  return clone(readStore().redemptions.filter((r) => r.uid === uid).reverse());
}

// =====================================================
// EVENTS & RSVPS
// =====================================================

/** API: upcoming events and webinars. */
export async function fetchEvents() {
  await wait();
  const state = readStore();
  const published = await fetchPublishedContent();
  return [...defaultEvents, ...leaderEvents(published, seedCommunities)]
    .filter((e) => e.status === "upcoming")
    .map((e) => ({ ...e, rsvpCount: state.eventCounts[e.id] ?? e.rsvpCount }));
}

/** API: register / cancel registration for an event. */
export async function toggleEventRsvp({ eventItem, user }) {
  await wait();
  let result = null;
  updateStore((state) => {
    const list = state.rsvps[eventItem.id] || [];
    const registered = !list.includes(user.uid);
    state.rsvps[eventItem.id] = registered
      ? [...list, user.uid]
      : list.filter((uid) => uid !== user.uid);

    const seed = defaultEvents.find((e) => e.id === eventItem.id);
    const current = Number(state.eventCounts[eventItem.id] ?? seed?.rsvpCount ?? 0);
    state.eventCounts[eventItem.id] = Math.max(0, current + (registered ? 1 : -1));
    result = { registered, rsvpCount: state.eventCounts[eventItem.id] };
  });
  return result;
}

/** API: ids of the events a member registered for. */
export async function fetchUserRsvpIds(uid) {
  if (!uid) return [];
  const { rsvps } = readStore();
  return Object.keys(rsvps).filter((eventId) => rsvps[eventId].includes(uid));
}

// =====================================================
// SUGGESTIONS & LEADER APPLICATIONS
// =====================================================

/** API: suggest a new community for admin review. */
export async function submitCommunitySuggestion({ user, data }) {
  await wait(400);
  const id = makeId("sug");
  updateStore((state) => {
    state.suggestions.push({
      id,
      uid: user.uid,
      communityName: clampStr(data.communityName, 120),
      audience: clampStr(data.audience, 60),
      goal: clampStr(data.goal, 60),
      diet: clampStr(data.diet || "Any", 40),
      reason: clampStr(data.reason, 1000),
      useCase: clampStr(data.useCase || "", 1000),
      status: "pending",
      createdAt: new Date().toISOString(),
    });
  });
  return id;
}

/** API: apply to become a Protein Leader. */
export async function submitLeaderApplication({ user, data }) {
  await wait(400);
  const id = makeId("ldr");
  updateStore((state) => {
    state.leaderApplications.push({
      id,
      uid: user.uid,
      fullName: clampStr(data.fullName, 100),
      city: clampStr(data.city, 80),
      occupation: clampStr(data.occupation, 80),
      experience: clampStr(data.experience || "", 300),
      interest: clampStr(data.interest, 120),
      reason: clampStr(data.reason, 1500),
      status: "pending",
      createdAt: new Date().toISOString(),
    });
  });
  return id;
}
