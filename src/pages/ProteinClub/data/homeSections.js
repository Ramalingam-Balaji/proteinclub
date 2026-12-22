import {
  Users,
  Flame,
  Trophy,
  CalendarDays,
  Gift,
  Calculator,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

import proteinClubHero from "../../../assets/protein-club/protein-club-hero.webp";
import avatarRohit from "../../../assets/protein-club/avatar-rohit.webp";
import avatarPriya from "../../../assets/protein-club/avatar-priya.webp";
import avatarSuresh from "../../../assets/protein-club/avatar-suresh.webp";
import avatarAnjali from "../../../assets/protein-club/avatar-anjali.webp";
import avatarVikram from "../../../assets/protein-club/avatar-vikram.webp";
import avatarMeera from "../../../assets/protein-club/avatar-meera.webp";

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.mannschaft.eatprotien";

export const APP_STORE_URL = "https://apps.apple.com/in/app/eat-protein/id6636532383";

export const clubImages = {
  hero: proteinClubHero,
  rohit: avatarRohit,
  priya: avatarPriya,
  suresh: avatarSuresh,
  anjali: avatarAnjali,
  vikram: avatarVikram,
  meera: avatarMeera,
};

// Icon colour pairs taken from the site theme (teal / orange / lime).
const TEAL = { color: "text-theme-primary", bg: "bg-theme-surface-alt" };
const ORANGE = { color: "text-theme-accent", bg: "bg-theme-accent-soft" };
const LIME = { color: "text-theme-sparkle", bg: "bg-theme-sparkle-soft" };

// "to" is the Protein Club page each card opens.
export const clubFeatures = [
  {
    icon: CalendarDays,
    title: "21-Day",
    subtitle: "Protein Challenge",
    description: "Build a consistent protein habit",
    ...TEAL,
    to: "/protein-club/challenges",
  },
  {
    icon: Users,
    title: "Protein Groups",
    description: "Fitness, weight loss, family nutrition & more",
    ...LIME,
    to: "/protein-club/communities",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    title: "Leaderboard",
    description: "Stay motivated and see your progress",
    ...ORANGE,
    to: "/protein-club/leaderboard",
  },
  {
    icon: Gift,
    title: "Rewards",
    description: "Complete challenges, earn Protein Coins & get benefits",
    ...ORANGE,
    to: "/protein-club/rewards",
  },
];

export const clubStats = [
  { icon: Users, value: "12,482", label: "Members", color: "text-theme-primary" },
  { icon: Flame, value: "2,341", label: "Active Challengers", color: "text-theme-accent" },
  { icon: Trophy, value: "18,650", label: "Goals Completed", color: "text-theme-accent-gold" },
];

export const clubSteps = [
  {
    number: "1",
    icon: Calculator,
    title: "Calculate Your Protein",
    description: "Know how much protein you need daily.",
    ...TEAL,
  },
  {
    number: "2",
    icon: CalendarDays,
    title: "Join a Challenge",
    description: "Take up the 21-Day Protein Challenge.",
    ...TEAL,
  },
  {
    number: "3",
    icon: ChartNoAxesColumnIncreasing,
    title: "Track Your Progress",
    description: "Log your protein, stay consistent and see results.",
    ...LIME,
  },
  {
    number: "4",
    icon: Gift,
    title: "Earn Rewards",
    description: "Complete challenges, maintain streaks and earn Protein Coins.",
    ...ORANGE,
  },
];

export const testimonials = [
  {
    name: "Rohit S.",
    location: "Vijayawada",
    goal: "Muscle Gain",
    image: avatarRohit,
    quote:
      "The 21-Day Challenge helped me build a consistent protein routine. I've gained 4 kg of lean muscle!",
  },
  {
    name: "Priya M.",
    location: "Hyderabad",
    goal: "Family Health",
    image: avatarPriya,
    quote:
      "As a working mom, the EatProtein community gives me easy, practical protein ideas for my whole family.",
  },
  {
    name: "Suresh K.",
    location: "Kavali",
    goal: "Better Health",
    image: avatarSuresh,
    quote:
      "I'm 52 and feel more energetic after tracking my protein and joining the community.",
  },
  {
    name: "Anjali R.",
    location: "Guntur",
    goal: "Healthy Lifestyle",
    image: avatarAnjali,
    quote:
      "Tracking my daily protein intake has helped me become more mindful about my food choices.",
  },
  {
    name: "Vikram P.",
    location: "Chennai",
    goal: "Fitness",
    image: avatarVikram,
    quote:
      "The challenges keep me motivated. It's easier to stay consistent when people support you.",
  },
];

export const joinAvatars = [avatarRohit, avatarPriya, avatarSuresh, avatarMeera];

export const joinBenefits = [
  "Know your protein requirement",
  "Join challenges & stay motivated",
  "Track your progress",
  "Get expert tips & support",
  "Earn rewards & special offers",
];
