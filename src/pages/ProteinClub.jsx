// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   Award,
//   Calculator,
//   CalendarDays,
//   CheckCircle2,
//   Coins,
//   Dumbbell,
//   Flame,
//   Gift,
//   HeartPulse,
//   ShieldCheck,
//   Smartphone,
//   Sparkles,
//   Target,
//   Trophy,
//   Users,
//   Utensils,
// } from "lucide-react";
// import {
//   clubImages,
//   communities,
//   defaultChampions,
//   defaultRewards,
// } from "./ProteinClub/data/communities";
// import { useProteinClubAuth } from "../context/ProteinClubAuthContext";

// const goalCards = [
//   { title: "Build Muscle", sub: "Lean muscle & strength", icon: Dumbbell, color: "text-protein-green", bg: "bg-protein-soft" },
//   { title: "Lose Fat", sub: "Satiety & calorie balance", icon: Flame, color: "text-theme-accent", bg: "bg-theme-accent-soft" },
//   { title: "Improve Health", sub: "Immunity & daily energy", icon: HeartPulse, color: "text-theme-primary", bg: "bg-theme-surface-alt" },
//   { title: "Family Nutrition", sub: "Balanced meals for all", icon: Users, color: "text-theme-primary", bg: "bg-theme-surface-alt" },
//   { title: "Eat More Protein", sub: "Make protein a habit", icon: Utensils, color: "text-amber-700", bg: "bg-amber-50" },
//   { title: "Stay Active", sub: "Stamina & active living", icon: Target, color: "text-protein-green", bg: "bg-protein-soft" },
// ];

// const whyJoinItems = [
//   {
//     num: "01.",
//     title: "Goal-Based Communities",
//     desc: "Join dedicated groups for muscle gain, weight management, women's wellness, family meals, or vegetarian nutrition.",
//   },
//   {
//     num: "02.",
//     title: "21-Day Habit Challenges",
//     desc: "Follow guided daily tasks that turn protein targets into an effortless everyday routine.",
//   },
//   {
//     num: "03.",
//     title: "Healthy Engagement Rewards",
//     desc: "Earn Protein Points for consistency and Protein Coins redeemable for discounts, delivery passes, and starter boxes.",
//   },
//   {
//     num: "04.",
//     title: "Unified EatProtein Account",
//     desc: "Your protein target, streak, and community profile sync seamlessly across Website, Protein Club, and EatProtein App.",
//   },
// ];

// const stories = [
//   {
//     name: "Priya Sharma",
//     role: "Nutrition Coach · Hyderabad",
//     metric: "102g/day sustained · 21-Day Streak",
//     quote:
//       "Before Protein Club I struggled to cross 55g on a vegetarian diet. Swapping breakfast and tracking daily pushed me past 100g consistently without supplements.",
//   },
//   {
//     name: "Rohit Varma",
//     role: "Strength Enthusiast · Visakhapatnam",
//     metric: "+2,760 Points · 4-Month Active Member",
//     quote:
//       "Checking in with the Build Muscle community kept me accountable on busy workweeks. My energy in morning gym sessions improved within two weeks.",
//   },
//   {
//     name: "Sita Reddy",
//     role: "Working Mother · Bengaluru",
//     metric: "Family Goal Met · 3 Communities",
//     quote:
//       "The Family Nutrition recipes helped me add 20g extra protein to our kids' lunchboxes and evening snacks using paneer, eggs, and sprouted moong.",
//   },
// ];

// function LocalAppQrSvg() {
//   const cells = [
//     1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
//     1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1,
//     1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1,
//     1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1,
//     1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1,
//     0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0,
//     1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0,
//     0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1,
//     1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1,
//     1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0,
//     1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 1,
//     1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1,
//     1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1,
//   ];
//   return (
//     <svg
//       viewBox="0 0 13 13"
//       className="h-28 w-28 rounded-xl border border-theme-border bg-white p-2 text-protein-dark"
//       aria-label="EatProtein App QR Code"
//     >
//       {cells.map((active, idx) =>
//         active ? (
//           <rect
//             key={idx}
//             x={idx % 13}
//             y={Math.floor(idx / 13)}
//             width="0.92"
//             height="0.92"
//             rx="0.12"
//             fill="currentColor"
//           />
//         ) : null
//       )}
//     </svg>
//   );
// }

// export default function ProteinClub() {
//   const { user } = useProteinClubAuth();
//   const primaryCtaTo = user ? "/protein-club/my-club" : "/protein-club/register";
//   const primaryCtaLabel = user ? "Open My Protein Club" : "Join Protein Club – FREE";

//   return (
//     <div className="min-h-screen bg-white text-protein-text">
//       {/* 1. HERO SECTION */}
//       <section className="relative overflow-hidden bg-gradient-to-br from-protein-soft via-white to-protein-tint">
//         <div className="mx-auto grid max-w-[1440px] items-stretch gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-14">
//           <div className="flex flex-col justify-center lg:col-span-6">
//             <span className="text-xs font-bold uppercase tracking-wider text-protein-green">
//               EatProtein Protein Club · Free Member Community
//             </span>

//             <h1
//               style={{ textWrap: "balance" }}
//               className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-protein-dark sm:text-4xl lg:text-5xl"
//             >
//               Your protein journey is better together.
//             </h1>

//             <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-700 sm:text-lg">
//               Set your personalized daily protein target, connect with goal-based nutrition communities, complete the 21-Day Protein Challenge, and earn Protein Coins.
//             </p>

//             <div className="mt-6 flex flex-wrap items-center gap-3">
//               <Link
//                 to={primaryCtaTo}
//                 className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-protein-orange to-protein-orange px-7 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:text-base"
//               >
//                 {primaryCtaLabel}
//                 <ArrowRight size={18} />
//               </Link>

//               <Link
//                 to="/protein-club/communities"
//                 className="inline-flex items-center justify-center gap-2 rounded-full border border-protein-green bg-white px-6 py-3.5 text-sm font-bold text-protein-green transition hover:bg-protein-soft sm:text-base"
//               >
//                 Explore Communities
//               </Link>
//             </div>

//             <div className="mt-8 grid grid-cols-3 divide-x divide-theme-border border-t border-theme-border pt-5">
//               <div>
//                 <p className="text-xl font-extrabold tabular-nums text-protein-dark sm:text-2xl">
//                   12,840+
//                 </p>
//                 <p className="text-xs font-medium text-gray-600">Active Members</p>
//               </div>
//               <div className="pl-4">
//                 <p className="text-xl font-extrabold tabular-nums text-protein-dark sm:text-2xl">
//                   9 Official
//                 </p>
//                 <p className="text-xs font-medium text-gray-600">Goal Communities</p>
//               </div>
//               <div className="pl-4">
//                 <p className="text-xl font-extrabold tabular-nums text-protein-dark sm:text-2xl">
//                   21 Days
//                 </p>
//                 <p className="text-xs font-medium text-gray-600">Habit Challenge</p>
//               </div>
//             </div>
//           </div>

//           <div className="lg:col-span-6">
//             <div className="relative h-full min-h-[280px] overflow-hidden rounded-3xl border border-theme-border bg-protein-tint shadow-sm">
//               <img
//                 src={clubImages.hero}
//                 alt="EatProtein Protein Club members enjoying healthy high-protein meals"
//                 className="h-full w-full object-cover"
//               />
//               <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 text-white">
//                 <p className="text-xs font-bold uppercase tracking-wider text-theme-sparkle">
//                   Community · Challenges · Rewards
//                 </p>
//                 <p className="mt-1 text-base font-bold sm:text-lg">
//                   Learn · Share · Challenge · Grow Together
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 2. WHY JOIN */}
//       <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
//         <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
//           <div>
//             <h2 className="text-2xl font-extrabold text-protein-dark sm:text-3xl">
//               Why Join Protein Club?
//             </h2>
//             <p className="mt-1 text-sm text-gray-600 sm:text-base">
//               Built as your daily support system for sustainable nutrition and strength.
//             </p>
//           </div>
//           <Link
//             to="/protein-club/goal"
//             className="inline-flex items-center gap-1.5 text-sm font-bold text-protein-green hover:underline"
//           >
//             Set Your Protein Goal <ArrowRight size={16} />
//           </Link>
//         </div>

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           {whyJoinItems.map((item) => (
//             <div
//               key={item.num}
//               className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-theme-border-strong"
//             >
//               <span className="text-sm font-extrabold tabular-nums text-protein-green">
//                 {item.num}
//               </span>
//               <h3 className="mt-2 text-lg font-extrabold text-gray-900">
//                 {item.title}
//               </h3>
//               <p className="mt-2 text-sm leading-relaxed text-gray-600">
//                 {item.desc}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 3. PROTEIN CALCULATOR & 4. 21-DAY CHALLENGE SPLIT */}
//       <section className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
//           {/* Protein Calculator Spotlight */}
//           <div className="flex flex-col justify-between rounded-3xl border border-theme-border bg-protein-surface p-6 sm:p-8 lg:col-span-5">
//             <div>
//               <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-protein-green text-white">
//                 <Calculator size={24} />
//               </div>
//               <h2 className="mt-4 text-2xl font-extrabold text-protein-dark">
//                 Know Your Exact Daily Protein Target
//               </h2>
//               <p className="mt-2 text-sm leading-relaxed text-gray-700">
//                 Use our EatProtein Calculator to compute your daily protein requirement in grams based on your age, weight, activity level, and primary goal.
//               </p>
//               <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-theme-border bg-white p-4">
//                 <div>
//                   <p className="text-xs font-medium text-gray-500">Example Target</p>
//                   <p className="mt-0.5 text-2xl font-extrabold tabular-nums text-protein-green">
//                     90 g/day
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-xs font-medium text-gray-500">Synced Goal</p>
//                   <p className="mt-0.5 text-base font-bold text-gray-900">
//                     Build Muscle
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <div className="mt-6 flex flex-wrap gap-3">
//               <Link
//                 to="/protein-club/goal"
//                 className="inline-flex items-center gap-2 rounded-full bg-protein-green px-5 py-3 text-sm font-bold text-white transition hover:bg-protein-hover"
//               >
//                 Set Goal & Calculate <ArrowRight size={16} />
//               </Link>
//               <Link
//                 to="/protein-calculator"
//                 className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-bold text-gray-800 transition hover:bg-gray-50"
//               >
//                 Full Calculator
//               </Link>
//             </div>
//           </div>

//           {/* 21-Day Protein Challenge Spotlight */}
//           <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-r from-protein-dark via-protein-hover to-protein-green p-6 text-white sm:p-8 lg:col-span-7">
//             <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
//               <div className="sm:col-span-7">
//                 <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-theme-sparkle">
//                   <CalendarDays size={15} /> Flagship Habit Program
//                 </span>
//                 <h2 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">
//                   21-Day Protein Challenge
//                 </h2>
//                 <p className="mt-2 text-sm leading-relaxed text-white/90">
//                   Day 1: Know Your Requirement · Day 2: Protein-Rich Breakfast · Day 7: Track Your Intake · Day 21: Become a Protein Champion.
//                 </p>
//                 <div className="mt-4 space-y-1.5 text-xs font-medium text-white/80">
//                   <div className="flex items-center gap-2">
//                     <CheckCircle2 size={15} className="text-theme-sparkle" />
//                     <span>+100 Protein Points per daily task completed</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <CheckCircle2 size={15} className="text-theme-sparkle" />
//                     <span>+500 Bonus Points for 7-day & 14-day streaks</span>
//                   </div>
//                 </div>
//                 <Link
//                   to="/protein-club/challenges"
//                   className="mt-6 inline-flex items-center gap-2 rounded-full bg-protein-orange px-6 py-3 text-sm font-extrabold text-white shadow transition hover:bg-protein-orange2"
//                 >
//                   Join 21-Day Challenge <ArrowRight size={16} />
//                 </Link>
//               </div>
//               <div className="sm:col-span-5">
//                 <img
//                   src={clubImages.challengeDuo}
//                   alt="21-Day Protein Challenge participants"
//                   className="h-52 w-full rounded-2xl object-cover shadow-md sm:h-64"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 5. CHOOSE YOUR GOAL */}
//       <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
//         <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
//           <div>
//             <h2 className="text-2xl font-extrabold text-protein-dark sm:text-3xl">
//               Choose Your Goal
//             </h2>
//             <p className="mt-1 text-sm text-gray-600">
//               Select a goal to get personalized daily targets and matching communities.
//             </p>
//           </div>
//           <Link
//             to="/protein-club/goal"
//             className="inline-flex items-center gap-1 text-sm font-bold text-protein-green hover:underline"
//           >
//             Personalize My Goal <ArrowRight size={15} />
//           </Link>
//         </div>

//         <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
//           {goalCards.map((g) => {
//             const Icon = g.icon;
//             return (
//               <Link
//                 key={g.title}
//                 to={`/protein-club/goal?goal=${encodeURIComponent(g.title)}`}
//                 className="group flex flex-col items-start rounded-2xl border border-gray-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-protein-green hover:shadow-sm"
//               >
//                 <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${g.bg}`}>
//                   <Icon size={22} className={g.color} />
//                 </div>
//                 <h3 className="mt-3 text-sm font-extrabold text-gray-900 group-hover:text-protein-green">
//                   {g.title}
//                 </h3>
//                 <p className="mt-1 text-xs text-gray-600">{g.sub}</p>
//               </Link>
//             );
//           })}
//         </div>
//       </section>

//       {/* 6. FIND YOUR COMMUNITY */}
//       <section id="communities" className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
//         <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
//           <div>
//             <h2 className="text-2xl font-extrabold text-protein-dark sm:text-3xl">
//               Find Your Community
//             </h2>
//             <p className="mt-1 text-sm text-gray-600">
//               Connect with people pursuing the same fitness, diet, or family nutrition goals.
//             </p>
//           </div>
//           <Link
//             to="/protein-club/communities"
//             className="inline-flex items-center gap-1.5 text-sm font-bold text-protein-green hover:underline"
//           >
//             Explore All Communities <ArrowRight size={16} />
//           </Link>
//         </div>

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           {communities.slice(0, 8).map((c) => (
//             <Link
//               key={c.id}
//               to={`/protein-club/community/${c.slug}`}
//               className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-0.5 hover:border-theme-border-strong hover:shadow-sm"
//             >
//               <div className="relative h-36 overflow-hidden bg-protein-soft">
//                 <img
//                   src={c.heroImage}
//                   alt={c.title}
//                   className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
//                 <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white">
//                   {c.goal} · {c.category}
//                 </span>
//               </div>
//               <div className="p-4">
//                 <h3 className="text-base font-extrabold text-gray-900 group-hover:text-protein-green">
//                   {c.title}
//                 </h3>
//                 <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-600">
//                   {c.description}
//                 </p>
//                 <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2.5 text-xs font-bold">
//                   <span className="tabular-nums text-gray-700">
//                     {c.membersCount.toLocaleString()} members
//                   </span>
//                   <span className="text-protein-green">Open Community →</span>
//                 </div>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </section>

//       {/* 7. PROTEIN CHAMPIONS & REWARDS */}
//       <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
//           {/* Champions */}
//           <div className="rounded-3xl border border-gray-200 bg-white p-6 lg:col-span-6">
//             <div className="mb-4 flex items-center justify-between">
//               <div className="flex items-center gap-2.5">
//                 <Trophy className="text-amber-500" size={24} />
//                 <h2 className="text-xl font-extrabold text-protein-dark">
//                   This Week&apos;s Protein Champions
//                 </h2>
//               </div>
//               <Link
//                 to="/protein-club/leaderboard"
//                 className="text-xs font-bold text-protein-green hover:underline"
//               >
//                 Full Leaderboard →
//               </Link>
//             </div>
//             <div className="divide-y divide-gray-100">
//               {defaultChampions.slice(0, 5).map((champ, idx) => (
//                 <div
//                   key={champ.uid}
//                   className="flex items-center justify-between py-3 text-sm"
//                 >
//                   <div className="flex items-center gap-3">
//                     <span
//                       className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${
//                         idx === 0
//                           ? "bg-amber-100 text-amber-800"
//                           : idx === 1
//                           ? "bg-gray-100 text-gray-700"
//                           : idx === 2
//                           ? "bg-theme-accent-soft text-orange-800"
//                           : "bg-theme-surface-alt text-protein-green"
//                       }`}
//                     >
//                       #{idx + 1}
//                     </span>
//                     <div>
//                       <p className="font-bold text-gray-900">{champ.displayName}</p>
//                       <p className="text-xs text-gray-500">
//                         {champ.streak}-day streak · {champ.location}
//                       </p>
//                     </div>
//                   </div>
//                   <span className="font-extrabold tabular-nums text-protein-green">
//                     {champ.points.toLocaleString()} pts
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Rewards */}
//           <div className="rounded-3xl border border-theme-border bg-protein-surface p-6 lg:col-span-6">
//             <div className="mb-4 flex items-center justify-between">
//               <div className="flex items-center gap-2.5">
//                 <Coins className="text-amber-500" size={24} />
//                 <h2 className="text-xl font-extrabold text-protein-dark">
//                   Protein Coins & Member Rewards
//                 </h2>
//               </div>
//               <Link
//                 to="/protein-club/rewards"
//                 className="text-xs font-bold text-protein-green hover:underline"
//               >
//                 Redeem Coins →
//               </Link>
//             </div>
//             <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//               {defaultRewards.map((rw) => (
//                 <div
//                   key={rw.id}
//                   className="flex flex-col justify-between rounded-2xl border border-theme-border bg-white p-4"
//                 >
//                   <div>
//                     <span className="text-xs font-semibold text-gray-500">
//                       {rw.category}
//                     </span>
//                     <h3 className="mt-1 text-sm font-extrabold text-gray-900">
//                       {rw.title}
//                     </h3>
//                     <p className="mt-1 text-xs text-gray-600">{rw.description}</p>
//                   </div>
//                   <div className="mt-3 flex items-center justify-between pt-2 text-xs font-extrabold">
//                     <span className="tabular-nums text-amber-700">
//                       {rw.coinsCost} Coins
//                     </span>
//                     <Link
//                       to="/protein-club/rewards"
//                       className="text-protein-green hover:underline"
//                     >
//                       View Reward →
//                     </Link>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 8. SUCCESS STORIES */}
//       <section className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
//         <div className="mb-5">
//           <h2 className="text-2xl font-extrabold text-protein-dark sm:text-3xl">
//             Member Success Stories
//           </h2>
//           <p className="mt-1 text-sm text-gray-600">
//             Real outcomes from consistent daily protein habits.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
//           {stories.map((story) => (
//             <div
//               key={story.name}
//               className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6"
//             >
//               <div>
//                 <p className="text-xs font-bold text-protein-green">{story.metric}</p>
//                 <p className="mt-3 text-sm leading-relaxed text-gray-700">
//                   &ldquo;{story.quote}&rdquo;
//                 </p>
//               </div>
//               <div className="mt-4 border-t border-gray-100 pt-3">
//                 <p className="text-sm font-extrabold text-gray-900">{story.name}</p>
//                 <p className="text-xs text-gray-500">{story.role}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 9. DOWNLOAD APP / WEB -> MOBILE BRIDGE */}
//       <section
//         id="download-app"
//         className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8"
//       >
//         <div className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl bg-gradient-to-r from-protein-dark via-protein-hover to-protein-green p-6 text-white sm:p-10 lg:grid-cols-12">
//           <div className="lg:col-span-6">
//             <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-theme-sparkle">
//               <Smartphone size={15} /> Web + Mobile Sync
//             </span>
//             <h2 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">
//               Track Daily Meals & Streaks in the EatProtein App
//             </h2>
//             <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
//               Your Protein Club account, daily protein requirement, challenge progress, and Protein Coins stay in sync between web and mobile.
//             </p>
//             <div className="mt-5 flex flex-wrap gap-3">
//               <Link
//                 to="/protein-club/my-club"
//                 className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-protein-dark transition hover:bg-theme-surface-alt"
//               >
//                 Open Web Dashboard <ArrowRight size={16} />
//               </Link>
//               <Link
//                 to="/protein-club/leader-application"
//                 className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
//               >
//                 <Award size={16} />
//                 Apply to be Protein Leader
//               </Link>
//             </div>
//           </div>

//           <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:col-span-6 lg:justify-end">
//             <img
//               src={clubImages.appPhones}
//               alt="EatProtein Mobile App screens"
//               className="h-48 w-auto rounded-2xl object-contain"
//               onError={(e) => {
//                 e.currentTarget.style.display = "none";
//               }}
//             />
//             <div className="flex flex-col items-center rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
//               <LocalAppQrSvg />
//               <span className="mt-2 text-xs font-bold text-theme-sparkle">
//                 Scan for EatProtein App
//               </span>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }


import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Gift,
  RefreshCw,
  Award,
  BarChart3,
  Gamepad2,
  Play,
  SquareCheck,
  Star,
  CalendarDays,
  Coins,
  Smartphone,
  Trophy,
  Users,
} from "lucide-react";
import {
  clubImages,
  communities,
  defaultChampions,
  defaultRewards,
} from "./ProteinClub/data/communities";
import { useProteinClubAuth } from "../context/ProteinClubAuthContext";
import ClubProteinCalculator from "../components/ProteinClub/ClubProteinCalculator";
import {
  FAMILY_GAME_PATH,
  FAMILY_GAME_VIDEO,
  FAMILY_GAME_VIDEO_TITLE,
  familyGameImages,
} from "./ProteinClub/data/familyGame";
import VideoPopup from "../components/ProteinClub/VideoPopup";
import goalBuildMuscle from "../assets/protein-club/goals/build-muscle.webp";
import goalLoseFat from "../assets/protein-club/goals/lose-fat.webp";
import goalImproveHealth from "../assets/protein-club/goals/improve-health.webp";
import goalFamilyNutrition from "../assets/protein-club/goals/family-nutrition.webp";
import goalEatMoreProtein from "../assets/protein-club/goals/eat-more-protein.webp";
import goalStayActive from "../assets/protein-club/goals/stay-active.webp";

const goalCards = [
  { title: "Build Muscle", lines: ["Build", "Muscle"], image: goalBuildMuscle },
  { title: "Lose Fat", lines: ["Lose", "Fat"], image: goalLoseFat },
  { title: "Improve Health", lines: ["Improve", "Health"], image: goalImproveHealth },
  { title: "Family Nutrition", lines: ["Family", "Nutrition"], image: goalFamilyNutrition },
  { title: "Eat More Protein", lines: ["Eat More", "Protein"], image: goalEatMoreProtein },
  { title: "Stay Active", lines: ["Stay", "Active"], image: goalStayActive },
];

const challengeHighlights = [
  { icon: CalendarDays, label: "21 Fun", sub: "Challenges" },
  { icon: Activity, label: "Track", sub: "& Protein" },
  { icon: BarChart3, label: "Track Habit", sub: "Progress" },
  { icon: Trophy, label: "Day 21", sub: "Protein Champion", gold: true },
];

const familyGameHighlights = [
  { icon: SquareCheck, label: "Physical Kit", sub: "+ App" },
  { icon: CalendarDays, label: "21 Fun", sub: "Challenges" },
  { icon: Star, label: "Earn", sub: "Family Stars" },
  { icon: Award, label: "Get", sub: "Certificate" },
];

const whyJoinItems = [
  {
    icon: Users,
    iconBg: "bg-theme-sparkle-soft text-protein-green",
    title: "Goal-Based Communities",
    desc: "Join dedicated groups for muscle gain, weight management, women's wellness, family meals, or vegetarian nutrition.",
  },
  {
    icon: CalendarDays,
    iconBg: "bg-theme-accent-soft text-theme-accent",
    title: "21-Day Habit Challenges",
    desc: "Follow guided daily tasks that turn protein targets into an effortless everyday routine.",
  },
  {
    icon: Gift,
    iconBg: "bg-protein-cream text-theme-accent-gold",
    title: "Healthy Engagement Rewards",
    desc: "Earn Protein Points for consistency and Protein Coins redeemable for discounts, delivery passes, and starter boxes.",
  },
  {
    icon: RefreshCw,
    iconBg: "bg-theme-surface-alt text-theme-primary",
    title: "Unified EatProtein Account",
    desc: "Your protein target, streak, and community profile sync seamlessly across Website, Protein Club, and EatProtein App.",
  },
];

const stories = [
  {
    name: "Priya Sharma",
    role: "Nutrition Coach · Hyderabad",
    metric: "102g/day sustained · 21-Day Streak",
    quote:
      "Before Protein Club I struggled to cross 55g on a vegetarian diet. Swapping breakfast and tracking daily pushed me past 100g consistently without supplements.",
  },
  {
    name: "Rohit Varma",
    role: "Strength Enthusiast · Visakhapatnam",
    metric: "+2,760 Points · 4-Month Active Member",
    quote:
      "Checking in with the Build Muscle community kept me accountable on busy workweeks. My energy in morning gym sessions improved within two weeks.",
  },
  {
    name: "Sita Reddy",
    role: "Working Mother · Bengaluru",
    metric: "Family Goal Met · 3 Communities",
    quote:
      "The Family Nutrition recipes helped me add 20g extra protein to our kids' lunchboxes and evening snacks using paneer, eggs, and sprouted moong.",
  },
];

function LocalAppQrSvg() {
  const cells = [
    1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
    1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1,
    1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1,
    1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1,
    1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1,
    0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0,
    1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0,
    0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1,
    1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1,
    1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0,
    1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 1,
    1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1,
    1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1,
  ];
  return (
    <svg
      viewBox="0 0 13 13"
      className="h-28 w-28 rounded-xl border border-theme-border bg-white p-2 text-protein-dark"
      aria-label="EatProtein App QR Code"
    >
      {cells.map((active, idx) =>
        active ? (
          <rect
            key={idx}
            x={idx % 13}
            y={Math.floor(idx / 13)}
            width="0.92"
            height="0.92"
            rx="0.12"
            fill="currentColor"
          />
        ) : null
      )}
    </svg>
  );
}


export default function ProteinClub() {
  const { user } = useProteinClubAuth();
  const [selectedGoal, setSelectedGoal] = useState("");
  const [videoOpen, setVideoOpen] = useState(false);

  const primaryCtaTo = user ? "/protein-club/my-club" : "/protein-club/register";
  const primaryCtaLabel = user ? "Open My Protein Club" : "Join Protein Club – FREE";

  // Match each goal against the goal/category/title fields in community data.
  // Add or adjust keywords here if your communities.js uses different names.
  const goalAliases = {
    "Build Muscle": ["build muscle", "muscle gain", "strength"],
    "Lose Fat": ["lose fat", "weight loss", "weight management"],
    "Improve Health": ["improve health", "health", "wellness", "immunity"],
    "Family Nutrition": ["family nutrition", "family meals", "family"],
    "Eat More Protein": ["eat more protein", "high protein", "vegetarian protein", "protein habit"],
    "Stay Active": ["stay active", "active living", "fitness", "stamina"],
  };

  const filteredCommunities = selectedGoal
    ? communities.filter((community) => {
        const searchableText = [
          community.goal,
          community.category,
          community.title,
          community.description,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return (goalAliases[selectedGoal] || []).some((keyword) =>
          searchableText.includes(keyword)
        );
      })
    : communities;

  return (
    <div className="min-h-screen bg-white text-protein-text">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-protein-soft via-white to-protein-tint">
        <div className="mx-auto grid max-w-[1440px] items-stretch gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-14">
          <div className="flex flex-col justify-center lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-protein-green">
              EatProtein Protein Club · Free Member Community
            </span>

            <h1
              style={{ textWrap: "balance" }}
              className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-protein-dark sm:text-4xl lg:text-5xl"
            >
              Your protein journey is better together.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-700 sm:text-lg">
              Set your personalized daily protein target, connect with goal-based nutrition communities, complete the 21-Day Protein Challenge, and earn Protein Coins.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={primaryCtaTo}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-protein-orange to-protein-orange px-7 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:text-base"
              >
                {primaryCtaLabel}
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/protein-club/communities"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-protein-green bg-white px-6 py-3.5 text-sm font-bold text-protein-green transition hover:bg-protein-soft sm:text-base"
              >
                Explore Communities
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-3 divide-x divide-theme-border border-t border-theme-border pt-5">
              <div>
                <p className="text-xl font-extrabold tabular-nums text-protein-dark sm:text-2xl">
                  12,840+
                </p>
                <p className="text-xs font-medium text-gray-600">Active Members</p>
              </div>
              <div className="pl-4">
                <p className="text-xl font-extrabold tabular-nums text-protein-dark sm:text-2xl">
                  9 Official
                </p>
                <p className="text-xs font-medium text-gray-600">Goal Communities</p>
              </div>
              <div className="pl-4">
                <p className="text-xl font-extrabold tabular-nums text-protein-dark sm:text-2xl">
                  21 Days
                </p>
                <p className="text-xs font-medium text-gray-600">Habit Challenge</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-3xl border border-theme-border bg-protein-tint shadow-sm">
              <img
                src={clubImages.hero}
                alt="EatProtein Protein Club members enjoying healthy high-protein meals"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-theme-sparkle">
                  Community · Challenges · Rewards
                </p>
                <p className="mt-1 text-base font-bold sm:text-lg">
                  Learn · Share · Challenge · Grow Together
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY JOIN */}
      <section className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-protein-dark sm:text-3xl">
              Why Join Protein Club?
            </h2>
            <p className="mt-1 text-sm text-gray-600 sm:text-base">
              Built as your daily support system for sustainable nutrition and strength.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyJoinItems.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-theme-border-strong hover:shadow-sm"
            >
              <span
                className={`grid h-12 w-12 place-items-center rounded-2xl transition group-hover:scale-105 ${item.iconBg}`}
              >
                <item.icon size={24} />
              </span>
              <h3 className="mt-3 text-lg font-extrabold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PROTEIN CALCULATOR */}
      <section className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8">
        <ClubProteinCalculator />
      </section>

      {/* 4. 21-DAY PROTEIN CHALLENGE + FAMILY GAME */}
      <section className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-2">
          {/* 21-Day Protein Challenge */}
          <div className="relative flex items-center gap-4 overflow-hidden rounded-3xl bg-gradient-to-r from-protein-tint via-white to-white p-4 sm:p-5">
            <img
              src={familyGameImages.challengeRunner}
              alt="Woman taking the 21-Day Protein Challenge"
              className="hidden h-60 w-auto shrink-0 object-contain mix-blend-multiply sm:block"
            />
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-theme-accent px-3.5 py-1 text-sm font-extrabold text-white shadow-sm">
                <Star size={15} fill="currentColor" /> 21-Day
              </span>
              <h2 className="mt-2 text-3xl font-extrabold leading-tight text-protein-dark sm:text-4xl">
                Protein Challenge
              </h2>
              <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-gray-700">
                A simple, guided 21-day program to build a lasting protein habit.
              </p>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {challengeHighlights.map(({ icon: Icon, label, sub, gold }) => (
                  <div key={label + sub} className="flex flex-col items-center text-center">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl ${
                        gold ? "bg-protein-cream text-theme-accent-gold" : "bg-theme-sparkle-soft text-protein-green"
                      }`}
                    >
                      <Icon size={20} />
                    </span>
                    <span className="mt-1.5 text-[11px] font-semibold leading-tight text-protein-dark sm:text-xs">
                      {label}
                      <br />
                      {sub}
                    </span>
                  </div>
                ))}
              </div>
              <Link
                to="/protein-club/challenges"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-theme-accent hover:text-theme-accent-hover"
              >
                Join the 21-Day Challenge <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Family Health & Happiness Game */}
          <div className="grid grid-cols-1 items-center gap-4 rounded-3xl border-2 border-theme-sparkle-border bg-white p-4 shadow-sm sm:grid-cols-5 sm:p-5">
            <div className="sm:col-span-3">
              <div className="flex items-start gap-3">
                <Gamepad2 size={38} className="mt-1 shrink-0 text-protein-green" />
                <div>
                  <span className="inline-flex rounded-full bg-theme-accent px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-white">
                    New
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold leading-tight text-protein-dark sm:text-[1.7rem]">
                    Family Health &amp;
                    <br />
                    Happiness Game
                  </h2>
                </div>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                A fun, 21-day family game to build healthy eating, daily habits, fitness and stronger family bonding.
              </p>
              <div className="mt-3 grid grid-cols-4 gap-1.5">
                {familyGameHighlights.map(({ icon: Icon, label, sub }) => (
                  <div key={label + sub} className="flex items-start gap-1">
                    <Icon size={14} className="mt-0.5 shrink-0 text-protein-green" />
                    <span className="text-[10px] font-semibold leading-tight text-protein-dark sm:text-[11px]">
                      {label}
                      <br />
                      {sub}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to={FAMILY_GAME_PATH}
                  className="inline-flex items-center gap-2 rounded-full bg-theme-accent px-5 py-2.5 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-theme-accent-hover"
                >
                  Explore Family Game <ArrowRight size={16} />
                </Link>
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-protein-green px-4 py-2 text-sm font-extrabold text-protein-green transition hover:bg-protein-soft"
                >
                  How It Works <Play size={13} fill="currentColor" />
                </button>
              </div>
            </div>
            <img
              src={familyGameImages.familyKitPreview}
              alt="EatProtein Family Health & Happiness game kit"
              className="mx-auto w-full max-w-xs object-contain mix-blend-multiply sm:col-span-2"
            />
          </div>
        </div>
      </section>

      {/* 5. CHOOSE YOUR GOAL */}
      <section className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="mb-4 text-center">
          <h2 className="text-2xl font-extrabold text-protein-dark sm:text-3xl">
            What&apos;s Your Goal?
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Choose your goal and get personalized communities, challenges and content.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {goalCards.map((g) => {
            const isSelected = selectedGoal === g.title;
            return (
              <button
                type="button"
                key={g.title}
                onClick={() => setSelectedGoal(isSelected ? "" : g.title)}
                aria-pressed={isSelected}
                className={`group flex items-center gap-3 rounded-xl border bg-white px-3 py-2.5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                  isSelected
                    ? "border-protein-green ring-1 ring-protein-green"
                    : "border-theme-border hover:border-theme-border-strong"
                }`}
              >
                <img
                  src={g.image}
                  alt=""
                  className="h-14 w-14 shrink-0 object-contain mix-blend-multiply"
                />
                <span className="text-sm font-extrabold leading-tight text-protein-dark group-hover:text-protein-green">
                  {g.lines[0]}
                  <br />
                  {g.lines[1]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 6. FIND YOUR COMMUNITY */}
      <section id="communities" className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold text-protein-dark sm:text-3xl">
              Find Your Community
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              {selectedGoal
                ? `Communities matching your goal: ${selectedGoal}`
                : "Connect with people pursuing the same fitness, diet, or family nutrition goals."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {selectedGoal && (
              <button
                type="button"
                onClick={() => setSelectedGoal("")}
                className="text-sm font-bold text-red-600 hover:underline"
              >
                Clear Filter ×
              </button>
            )}
            <Link
              to="/protein-club/communities"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-protein-green hover:underline"
            >
              Explore All Communities <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {filteredCommunities.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCommunities.slice(0, 8).map((c) => (
            <Link
              key={c.id}
              to={`/protein-club/community/${c.slug}`}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-0.5 hover:border-theme-border-strong hover:shadow-sm"
            >
              <div className="relative h-36 overflow-hidden bg-protein-soft">
                <img
                  src={c.heroImage}
                  alt={c.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white">
                  {c.goal} · {c.category}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-base font-extrabold text-gray-900 group-hover:text-protein-green">
                  {c.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-600">
                  {c.description}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2.5 text-xs font-bold">
                  <span className="tabular-nums text-gray-700">
                    {c.membersCount.toLocaleString()} members
                  </span>
                  <span className="text-protein-green">Open Community →</span>
                </div>
              </div>
            </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-5 py-12 text-center">
            <Users size={36} className="mx-auto text-gray-400" />
            <h3 className="mt-3 text-lg font-bold text-gray-800">
              No Matching Communities Found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              We couldn't find communities for this goal yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedGoal("")}
              className="mt-4 rounded-full bg-protein-green px-5 py-2.5 text-sm font-bold text-white hover:bg-protein-hover"
            >
              View All Communities
            </button>
          </div>
        )}
      </section>

      {/* 7. PROTEIN CHAMPIONS & REWARDS */}
      <section className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Champions */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Trophy className="text-amber-500" size={24} />
                <h2 className="text-xl font-extrabold text-protein-dark">
                  This Week&apos;s Protein Champions
                </h2>
              </div>
              <Link
                to="/protein-club/leaderboard"
                className="text-xs font-bold text-protein-green hover:underline"
              >
                Full Leaderboard →
              </Link>
            </div>
            <div className="divide-y divide-gray-100">
              {defaultChampions.slice(0, 5).map((champ, idx) => (
                <div
                  key={champ.uid}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${
                        idx === 0
                          ? "bg-amber-100 text-amber-800"
                          : idx === 1
                          ? "bg-gray-100 text-gray-700"
                          : idx === 2
                          ? "bg-theme-accent-soft text-orange-800"
                          : "bg-theme-surface-alt text-protein-green"
                      }`}
                    >
                      #{idx + 1}
                    </span>
                    <div>
                      <p className="font-bold text-gray-900">{champ.displayName}</p>
                      <p className="text-xs text-gray-500">
                        {champ.streak}-day streak · {champ.location}
                      </p>
                    </div>
                  </div>
                  <span className="font-extrabold tabular-nums text-protein-green">
                    {champ.points.toLocaleString()} pts
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Rewards */}
          <div className="rounded-3xl border border-theme-border bg-protein-surface p-6 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Coins className="text-amber-500" size={24} />
                <h2 className="text-xl font-extrabold text-protein-dark">
                  Protein Coins & Member Rewards
                </h2>
              </div>
              <Link
                to="/protein-club/rewards"
                className="text-xs font-bold text-protein-green hover:underline"
              >
                Redeem Coins →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {defaultRewards.map((rw) => (
                <div
                  key={rw.id}
                  className="flex flex-col justify-between rounded-2xl border border-theme-border bg-white p-4"
                >
                  <div>
                    <span className="text-xs font-semibold text-gray-500">
                      {rw.category}
                    </span>
                    <h3 className="mt-1 text-sm font-extrabold text-gray-900">
                      {rw.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-600">{rw.description}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between pt-2 text-xs font-extrabold">
                    <span className="tabular-nums text-amber-700">
                      {rw.coinsCost} Coins
                    </span>
                    <Link
                      to="/protein-club/rewards"
                      className="text-protein-green hover:underline"
                    >
                      View Reward →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. SUCCESS STORIES */}
      <section className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6 lg:px-8">
        <div className="mb-5">
          <h2 className="text-2xl font-extrabold text-protein-dark sm:text-3xl">
            Member Success Stories
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Real outcomes from consistent daily protein habits.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {stories.map((story) => (
            <div
              key={story.name}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6"
            >
              <div>
                <p className="text-xs font-bold text-protein-green">{story.metric}</p>
                <p className="mt-3 text-sm leading-relaxed text-gray-700">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>
              <div className="mt-4 border-t border-gray-100 pt-3">
                <p className="text-sm font-extrabold text-gray-900">{story.name}</p>
                <p className="text-xs text-gray-500">{story.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. DOWNLOAD APP / WEB -> MOBILE BRIDGE */}
      <section
        id="download-app"
        className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl bg-gradient-to-r from-protein-dark via-protein-hover to-protein-green p-6 text-white sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-theme-sparkle">
              <Smartphone size={15} /> Web + Mobile Sync
            </span>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">
              Track Daily Meals & Streaks in the EatProtein App
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
              Your Protein Club account, daily protein requirement, challenge progress, and Protein Coins stay in sync between web and mobile.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/protein-club/my-club"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-protein-dark transition hover:bg-theme-surface-alt"
              >
                Open Web Dashboard <ArrowRight size={16} />
              </Link>
              <Link
                to="/protein-club/leader-application"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Award size={16} />
                Apply to be Protein Leader
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:col-span-6 lg:justify-end">
            <img
              src={clubImages.appPhones}
              alt="EatProtein Mobile App screens"
              className="h-48 w-auto rounded-2xl object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="flex flex-col items-center rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
              <LocalAppQrSvg />
              <span className="mt-2 text-xs font-bold text-theme-sparkle">
                Scan for EatProtein App
              </span>
            </div>
          </div>
        </div>
      </section>

      <VideoPopup
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        src={FAMILY_GAME_VIDEO}
        poster={familyGameImages.familyHero}
        title={FAMILY_GAME_VIDEO_TITLE}
      />
    </div>
  );
}


// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowRight, Award, Calculator, CalendarDays, CheckCircle2, Coins,
//   Dumbbell, Flame, Gift, HeartPulse, Smartphone, Target, Trophy,
//   Users, Utensils, Leaf, Activity, BarChart3, ShieldCheck, Star,
// } from "lucide-react";
// import {
//   clubImages,
//   communities,
//   defaultChampions,
//   defaultRewards,
// } from "./ProteinClub/data/communities";
// import { useProteinClubAuth } from "../context/ProteinClubAuthContext";


// const goalCards = [
//   { title: "Build Muscle", sub: "Build strength", icon: Dumbbell, color: "text-theme-accent", bg: "bg-theme-accent-soft" },
//   { title: "Lose Fat", sub: "Manage weight", icon: Flame, color: "text-amber-600", bg: "bg-amber-50" },
//   { title: "Improve Health", sub: "Feel healthier", icon: HeartPulse, color: "text-rose-600", bg: "bg-rose-50" },
//   { title: "Family Nutrition", sub: "Healthy family", icon: Users, color: "text-pink-600", bg: "bg-pink-50" },
//   { title: "Eat More Protein", sub: "Protein habits", icon: Leaf, color: "text-protein-green", bg: "bg-protein-soft" },
//   { title: "Stay Active", sub: "Move every day", icon: Activity, color: "text-blue-600", bg: "bg-blue-50" },
// ];

// const benefits = [
//   { title: "Stay Accountable", desc: "with a like-minded community", icon: Dumbbell },
//   { title: "Eat Better", desc: "with simple protein-rich guidance", icon: Utensils },
//   { title: "Stay Active", desc: "with challenges and programs", icon: Activity },
//   { title: "Learn from Experts", desc: "nutrition, fitness and wellness", icon: Users },
//   { title: "Track Progress", desc: "and see real results", icon: BarChart3 },
//   { title: "Get Rewards", desc: "for healthy habits", icon: Gift },
// ];

// const stories = [
//   { name: "Priya Sharma", role: "Nutrition Coach · Hyderabad", metric: "102g/day sustained · 21-Day Streak", quote: "Before Protein Club I struggled to cross 55g on a vegetarian diet. Swapping breakfast and tracking daily pushed me past 100g consistently without supplements." },
//   { name: "Rohit Varma", role: "Strength Enthusiast · Visakhapatnam", metric: "+2,760 Points · 4-Month Active Member", quote: "Checking in with the Build Muscle community kept me accountable on busy workweeks. My energy in morning gym sessions improved within two weeks." },
//   { name: "Sita Reddy", role: "Working Mother · Bengaluru", metric: "Family Goal Met · 3 Communities", quote: "The Family Nutrition recipes helped me add more protein to our lunchboxes and evening snacks using paneer, eggs, and sprouted moong." },
// ];

// function LocalAppQrSvg() {
//   const cells = [
//     1,1,1,1,1,0,1,0,1,1,1,1,1, 1,0,0,0,1,0,0,1,1,0,0,0,1,
//     1,0,1,0,1,0,1,0,1,0,1,0,1, 1,0,0,0,1,0,1,1,1,0,0,0,1,
//     1,1,1,1,1,0,0,1,1,1,1,1,1, 0,0,0,0,0,0,1,0,0,0,0,0,0,
//     1,0,1,1,0,1,1,0,1,1,0,1,0, 0,1,0,1,1,0,0,1,0,1,1,0,1,
//     1,1,1,1,1,0,1,1,0,1,0,1,1, 1,0,0,0,1,0,1,0,1,0,1,0,0,
//     1,0,1,0,1,0,0,1,1,1,0,1,1, 1,0,0,0,1,0,1,0,0,1,1,0,1,
//     1,1,1,1,1,0,1,1,0,0,1,1,1,
//   ];
//   return (
//     <svg viewBox="0 0 13 13" className="h-28 w-28 rounded-xl border border-theme-border bg-white p-2 text-protein-dark" aria-label="EatProtein App QR Code">
//       {cells.map((active, idx) => active ? <rect key={idx} x={idx % 13} y={Math.floor(idx / 13)} width="0.92" height="0.92" rx="0.12" fill="currentColor" /> : null)}
//     </svg>
//   );
// }


// export default function ProteinClub() {
//   const { user } = useProteinClubAuth();
//   const primaryCtaTo = user ? "/protein-club/my-club" : "/protein-club/register";
//   const primaryCtaLabel = user ? "Open My Protein Club" : "Join Protein Club – FREE";
//   const sectionHeading = "text-xl font-extrabold tracking-tight text-protein-dark sm:text-2xl";
//   const smallLink = "inline-flex items-center gap-1.5 text-xs font-bold text-protein-green hover:underline";
//   const cardBase = "rounded-2xl border border-slate-200/80 bg-white shadow-sm";

//   return (
//     <main className="min-h-screen bg-protein-surface text-protein-text">
//       {/* HERO */}
//       <section className="overflow-hidden bg-protein-surface">
//         <div className="mx-auto grid max-w-[1600px] items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:px-10 lg:py-12">
//           <div className="relative z-10 lg:col-span-5">
//             <p className="font-display-rounded inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-protein-green">
//               <Users size={15} /> EatProtein Protein Club
//             </p>
//             <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-protein-charcoal sm:text-5xl lg:text-[56px]">
//               Your protein journey is better <span className="text-protein-green">together.</span>
//             </h1>
//             <p className="mt-5 max-w-2xl text-base leading-relaxed text-protein-muted sm:text-lg lg:text-xl">
//               Fuel up, feel good. A supportive community to help you eat real food, hit your protein goals, stay active, and live strong.
//             </p>
//             <div className="mt-7 flex flex-wrap items-center gap-4">
//               <Link to={primaryCtaTo} className="bg-brand-ember inline-flex items-center gap-2 rounded-xl px-7 py-4 text-base font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg">
//                 {primaryCtaLabel} <ArrowRight size={17} />
//               </Link>
//               <Link to="/protein-club/communities" className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-base font-semibold text-protein-dark hover:bg-protein-soft">
//                 <span className="flex h-8 w-8 items-center justify-center rounded-full border border-protein-green/30 text-protein-green"><ArrowRight size={15} /></span> Explore Communities
//               </Link>
//             </div>
//             <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-slate-100 pt-5">
//               <div className="flex items-center gap-2"><Users className="text-protein-green" size={22}/><div><p className="text-base font-black text-slate-900">50,000+</p><p className="text-xs text-slate-500">Members</p></div></div>
//               <div className="hidden h-8 w-px bg-slate-200 sm:block" />
//               <div className="flex items-center gap-2"><Users className="text-protein-green" size={22}/><div><p className="text-base font-black text-slate-900">100+</p><p className="text-xs text-slate-500">Communities</p></div></div>
//               <div className="hidden h-8 w-px bg-slate-200 sm:block" />
//               <div className="flex items-center gap-2"><Trophy className="text-protein-green" size={22}/><div><p className="text-base font-black text-slate-900">25+</p><p className="text-xs text-slate-500">Challenges</p></div></div>
//               <div className="flex items-center gap-2"><Leaf className="text-protein-green" size={22}/><div><p className="text-base font-black text-slate-900">Real</p><p className="text-xs text-slate-500">Results</p></div></div>
//             </div>
//           </div>
//           <div className="relative lg:col-span-7">
//             <div className="absolute -right-10 -top-10 h-72 w-72 rounded-full bg-theme-surface-alt blur-2xl" />
//             <div className="relative overflow-hidden rounded-3xl bg-theme-surface-alt lg:min-h-[330px]">
//               <img src={clubImages.hero} alt="EatProtein Protein Club members" className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[500px]" />
//               <div className="absolute bottom-3 right-3 max-w-[260px] rounded-2xl border border-white/60 bg-white/90 p-4 shadow-lg backdrop-blur">
//                 <p className="text-sm font-black text-protein-green">A community for a healthier, stronger you!</p>
//                 <p className="mt-2 text-xs text-slate-600">Learn · Share · Challenge · Grow</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>


//       {/* BENEFITS STRIP */}
//       <section className="mx-auto max-w-[1600px] px-5 pt-6 sm:px-8 lg:px-10">
//         <div className={`${cardBase} grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 lg:grid-cols-7 lg:items-center lg:gap-3 lg:p-6`}>
//           <div className="flex items-center justify-center border-b border-slate-100 pb-2 lg:col-span-1 lg:border-b-0 lg:pb-0 lg:pr-3">
//             <h2 className="text-lg font-black leading-tight text-protein-dark sm:text-xl">Why Join<br/>Protein Club?</h2>
//           </div>
//           {benefits.map((b, i) => { const Icon = b.icon; return (
//             <div key={b.title} className={`flex flex-col items-center justify-center px-3 text-center ${i > 0 ? "lg:border-l lg:border-slate-200" : ""}`}>
//               <Icon className="mb-2 text-protein-green" size={30}/><p className="text-sm font-extrabold text-slate-900">{b.title}</p><p className="mt-1 max-w-[160px] text-xs leading-snug text-slate-600">{b.desc}</p>
//             </div>
//           )})}
//         </div>
//       </section>


//       {/* SPOTLIGHT CARDS */}
//       <section className="mx-auto max-w-[1600px] px-5 pt-6 sm:px-8 lg:px-10">
//         <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
//           <div className="flex min-h-[260px] items-center gap-5 rounded-3xl border border-protein-border bg-protein-soft p-6 sm:p-7">
//             <div className="min-w-0 flex-1"><div className="flex items-center gap-2"><Calculator className="text-protein-green" size={24}/><h2 className={sectionHeading}>Protein Calculator</h2></div><p className="mt-3 max-w-sm text-sm leading-relaxed text-protein-charcoal/80 sm:text-base">Know your daily protein requirement based on your goal, age, weight and activity.</p><Link to="" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-protein-green px-4 py-3 text-sm font-bold text-protein-green hover:bg-white">Calculate Now <ArrowRight size={14}/></Link></div>
//             <div className="hidden w-36 shrink-0 rounded-2xl bg-white p-4 shadow-md sm:block"><div className="rounded-xl bg-protein-green p-3 text-xs font-bold text-white">Daily Protein</div><div className="mt-3 flex h-20 items-center justify-center rounded-full border-[7px] border-theme-sparkle border-b-protein-soft border-r-protein-soft border-t-protein-soft text-2xl font-black tabular-nums text-protein-dark">90<small className="text-[8px]">g/day</small></div></div>
//           </div>
//           <div className="relative flex min-h-[260px] items-center overflow-hidden rounded-3xl border border-protein-orange/20 bg-protein-peach p-6 sm:p-7">
//             <div className="relative z-10 max-w-[65%]"><div className="flex items-center gap-2"><CalendarDays className="text-protein-orange" size={24}/><h2 className={sectionHeading}>21-Day Protein Challenge</h2></div><p className="mt-2 text-sm leading-relaxed text-protein-charcoal/80 sm:text-base">Build a consistent protein habit in just 21 days. Simple daily tasks, expert guidance and community support.</p><Link to="/protein-club/challenges" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-protein-orange bg-white/80 px-4 py-3 text-sm font-bold text-protein-orange hover:bg-white">Join the 21-Day Challenge <ArrowRight size={14}/></Link></div>
//             <img src={clubImages.challengeDuo} alt="21 day protein challenge" className="absolute bottom-1 right-1 h-40 w-[36%] object-contain sm:h-48" />
//           </div>
//           <div className="rounded-3xl border border-protein-border bg-white p-6 sm:p-7">
//             <div className="flex items-center gap-2"><Target className="text-protein-green" size={24}/><h2 className={sectionHeading}>Choose Your Goal</h2></div><p className="mt-2 text-sm text-protein-muted sm:text-base">Pick your health goal and get the right plan, community and support.</p>
//             <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
//               {goalCards.map((g) => {const Icon = g.icon; return <Link key={g.title} to={`/protein-club/goal?goal=${encodeURIComponent(g.title)}`} className="flex min-h-[92px] flex-col items-center justify-center rounded-2xl border border-protein-border/60 bg-protein-surface px-2 py-3 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-protein-green/40"><span className={`mb-2 flex h-9 w-9 items-center justify-center rounded-xl ${g.bg}`}><Icon size={19} className={g.color}/></span><span className="text-xs font-extrabold leading-tight text-protein-charcoal">{g.title}</span></Link>})}
//             </div>
//           </div>
//         </div>
//       </section>


//       {/* COMMUNITIES + CHAMPIONS */}
//       <section id="communities" className="mx-auto max-w-[1600px] px-5 pt-6 sm:px-8 lg:px-10">
//         <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
//           <div className={`${cardBase} p-6 sm:p-7 lg:col-span-7`}>
//             <div className="flex flex-wrap items-end justify-between gap-3"><div><div className="flex items-center gap-2"><Users className="text-protein-green" size={24}/><h2 className={sectionHeading}>Find Your Community</h2></div><p className="mt-2 text-sm text-protein-muted">Join goal-based communities and share your journey.</p></div><Link to="/protein-club/communities" className={smallLink}>Explore Communities <ArrowRight size={14}/></Link></div>
//             <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
//               {communities.slice(0,4).map(c => <Link key={c.id} to={`/protein-club/community/${c.slug}`} className="group overflow-hidden rounded-xl border border-protein-border/60 bg-white transition hover:border-protein-green/50 hover:shadow-sm"><img src={c.heroImage} alt={c.title} className="h-28 w-full object-cover transition group-hover:scale-[1.03]"/><div className="p-3"><p className="line-clamp-1 text-sm font-extrabold text-protein-charcoal">{c.title}</p><p className="mt-1 text-xs text-protein-muted">{c.membersCount.toLocaleString()} Members</p></div></Link>)}
//             </div>
//           </div>
//           <div className={`${cardBase} flex items-center gap-5 overflow-hidden bg-protein-soft/60 p-6 sm:p-7 lg:col-span-5`}>
//             <div className="min-w-0 flex-1"><div className="flex items-center gap-2"><Trophy className="text-protein-green" size={24}/><h2 className={sectionHeading}>Protein Champions</h2></div><p className="mt-2 text-sm text-protein-muted">Get inspired by top community members and learn by example.</p><Link to="/protein-club/leaderboard" className="mt-4 inline-flex items-center gap-2 rounded-xl border border-protein-green px-4 py-3 text-sm font-bold text-protein-green hover:bg-white">Meet Our Champions <ArrowRight size={14}/></Link></div>
//             <div className="flex shrink-0 items-center -space-x-2"><div className="flex h-[76px] w-[76px] items-center justify-center rounded-full border-2 border-white bg-protein-soft text-protein-green"><Award size={25}/></div><div className="flex h-[76px] w-[76px] items-center justify-center rounded-full border-2 border-white bg-protein-peach text-protein-orange"><Trophy size={28}/></div><div className="flex h-[76px] w-[76px] items-center justify-center rounded-full border-2 border-white bg-theme-sparkle/25 text-protein-dark"><Star size={24}/></div></div>
//           </div>
//         </div>
//       </section>


//       {/* REWARDS / STORIES / APP */}
//       <section className="mx-auto max-w-[1600px] px-5 pb-10 pt-6 sm:px-8 lg:px-10">
//         <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
//           <div className={`${cardBase} bg-protein-peach/65 p-6 sm:p-7 lg:col-span-3`}><div className="flex items-center gap-2"><Gift className="text-protein-orange" size={25}/><h2 className={sectionHeading}>Rewards</h2></div><p className="mt-2 text-sm text-protein-charcoal/80 sm:text-base">Stay consistent, participate in challenges and earn Protein Coins and exclusive benefits.</p><Link to="/protein-club/rewards" className="mt-4 inline-flex items-center gap-2 rounded-xl border border-protein-orange bg-white/80 px-4 py-3 text-sm font-bold text-protein-orange hover:bg-white">See Rewards <ArrowRight size={14}/></Link><div className="mt-3 flex items-center gap-2"><Coins className="text-protein-amber" size={34}/><span className="text-2xl font-black text-protein-orange">P</span></div></div>
//           <div className={`${cardBase} p-6 sm:p-7 lg:col-span-4`}><div className="flex items-center gap-2"><Star className="text-protein-orange" size={25}/><h2 className={sectionHeading}>Success Stories</h2></div><p className="mt-2 text-sm text-protein-muted sm:text-base">Real people. Real journeys. See how the Protein Club is helping members build healthier, stronger lives.</p><div className="mt-4 grid grid-cols-2 gap-3">{stories.slice(0,2).map(s=><div key={s.name} className="rounded-2xl bg-protein-surface p-4"><p className="line-clamp-2 text-xs font-semibold leading-relaxed text-protein-charcoal/85">“{s.quote}”</p><p className="mt-2 text-xs font-extrabold text-protein-green">{s.name}</p></div>)}</div></div>
//           <div className="relative overflow-hidden rounded-2xl border border-protein-border bg-white p-6 sm:p-7 lg:col-span-5"><div className="flex items-start gap-2"><Smartphone className="text-protein-green" size={24}/><div><h2 className={sectionHeading}>Download the EatProtein App</h2><p className="mt-2 text-sm text-protein-muted sm:text-base">Take your protein journey anywhere. Track protein, get meal plans, recipes and more.</p></div></div><div className="mt-5 flex flex-wrap items-center gap-4"><div className="flex flex-col gap-1"><Link to="/protein-club/my-club" className="rounded-xl bg-protein-charcoal px-4 py-3 text-xs font-bold text-white hover:bg-protein-dark">Open My Protein Club</Link><Link to="/protein-club/leader-application" className="rounded-xl border border-protein-border px-4 py-3 text-xs font-bold text-protein-green hover:bg-protein-soft">Apply as Protein Leader</Link></div><LocalAppQrSvg/><img src={clubImages.appPhones} alt="EatProtein app preview" className="h-32 w-auto max-w-[150px] object-contain" onError={e=>{e.currentTarget.style.display="none";}}/></div></div>
//         </div>
//       </section>
//     </main>
//   );
// }
