// Sample content for the Family Health & Happiness Challenge (family game).
// UI only for now: replace with API data when the backend is ready.
import challengeRunner from "../../../assets/protein-club/family-game/challenge-runner.webp";
import familyKitPreview from "../../../assets/protein-club/family-game/family-kit-preview.webp";
import familyHero from "../../../assets/protein-club/family-game/family-hero.webp";
import kitContents from "../../../assets/protein-club/family-game/kit-contents.webp";
import stepKit from "../../../assets/protein-club/family-game/step-kit.webp";
import stepScan from "../../../assets/protein-club/family-game/step-scan.webp";
import stepFamily from "../../../assets/protein-club/family-game/step-family.webp";
import stepGoals from "../../../assets/protein-club/family-game/step-goals.webp";
import stepDaily from "../../../assets/protein-club/family-game/step-daily.webp";
import stepCoins from "../../../assets/protein-club/family-game/step-coins.webp";
import appHome from "../../../assets/protein-club/family-game/app-home.webp";
import appChallenge from "../../../assets/protein-club/family-game/app-challenge.webp";
import appHabits from "../../../assets/protein-club/family-game/app-habits.webp";
import appRewards from "../../../assets/protein-club/family-game/app-rewards.webp";
import badge3 from "../../../assets/protein-club/family-game/badge-3-day.webp";
import badge7 from "../../../assets/protein-club/family-game/badge-7-day.webp";
import badge14 from "../../../assets/protein-club/family-game/badge-14-day.webp";
import badge21 from "../../../assets/protein-club/family-game/badge-21-day.webp";
import coinsStack from "../../../assets/protein-club/family-game/coins-stack.webp";
import coinsCart from "../../../assets/protein-club/family-game/coins-cart.webp";
import ctaFamily from "../../../assets/protein-club/family-game/cta-family.webp";

export const FAMILY_GAME_PATH = "/protein-club/family-game";

// SAMPLE price shown in the "Get Your Family Kit" popup. Replace with the real
// price (or load it from the API) before launch.
export const familyKitOffer = {
  currency: "\u20b9",
  price: 999,
  mrp: 1499,
  note: "Inclusive of all taxes \u00b7 Free delivery \u00b7 App access included",
  deliveryCharge: 0,
};

// Website checkout for the family kit, and the member's order history.
export const KIT_CHECKOUT_PATH = "/protein-club/checkout/family-kit";
export const ORDERS_PATH = "/protein-club/orders";

// "How It Works" walkthrough. Put the file in public/videos/ with this name
// (or change the path / use a CDN URL). Until then the popup shows "coming soon".
export const FAMILY_GAME_VIDEO = "/videos/family-game-how-it-works.mp4";
export const FAMILY_GAME_VIDEO_TITLE = "How the Family Health & Happiness Challenge Works";

export const familyGameImages = {
  challengeRunner,
  familyKitPreview,
  familyHero,
  kitContents,
  coinsStack,
  coinsCart,
  ctaFamily,
};

export const kitItems = [
  { title: "Family Challenge Game Board", sub: "(Daily Habit & Protein Tracker)" },
  { title: "21 Activity Challenge Cards", sub: "(Nutrition, Fitness & Happiness)" },
  { title: "6 Reward Stars & Mood Magnets", sub: "(Happy / Okay / Need Care)" },
  { title: "Dry-Erase Marker", sub: "(Reusable & Eco-Friendly)" },
  { title: "QR Code to Activate in App", sub: "(Track, Earn & Redeem Coins)" },
];

// tone: which colour set the journey card uses on the page.
export const journeyStages = [
  {
    days: "Days 1 – 7",
    title: "Nutrition Challenges",
    desc: "Eat better, try new foods and make protein a family habit.",
    tone: "green",
  },
  {
    days: "Days 8 – 14",
    title: "Fitness & Healthy Habits",
    desc: "Move more, stay active, sleep well and reduce screen time.",
    tone: "orange",
  },
  {
    days: "Days 15 – 21",
    title: "Happiness & Family Bonding",
    desc: "Build gratitude, kindness and stronger family connections.",
    tone: "pink",
  },
];

export const howItWorksSteps = [
  { num: 1, title: "Get the Family Kit", image: stepKit },
  { num: 2, title: "Scan QR & Activate in App", image: stepScan },
  { num: 3, title: "Create Your Family", image: stepFamily },
  { num: 4, title: "Set Goals", sub: "(Protein & Habits)", image: stepGoals },
  { num: 5, title: "Play Daily Challenges", sub: "(21 Days)", image: stepDaily },
  { num: 6, title: "Earn Protein Coins & Use for Orders", image: stepCoins, highlight: true },
];

export const appScreens = [
  { image: appHome, alt: "Family Health & Happiness Challenge app home screen" },
  { image: appChallenge, alt: "My Family Challenge progress screen" },
  { image: appHabits, alt: "Daily habits checklist screen" },
  { image: appRewards, alt: "My Rewards protein coins screen" },
];

export const milestones = [
  { title: "3-Day Streak", coins: "+300 Coins", badge: badge3 },
  { title: "7-Day Achiever", coins: "+500 Coins", badge: badge7 },
  { title: "14-Day Hero", coins: "+1,000 Coins", badge: badge14 },
  { title: "21-Day Family Champion", coins: "+2,000 Coins", badge: badge21, highlight: true },
];
