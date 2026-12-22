import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  Gift,
  Heart,
  Home,
  PlayCircle,
  Salad,
  Settings,
  ShoppingCart,
  Star,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import VideoPopup from "../../components/ProteinClub/VideoPopup";
import FamilyKitPopup from "../../components/ProteinClub/FamilyKitPopup";
import {
  FAMILY_GAME_VIDEO,
  FAMILY_GAME_VIDEO_TITLE,
  appScreens,
  familyGameImages,
  familyKitOffer,
  KIT_CHECKOUT_PATH,
  howItWorksSteps,
  journeyStages,
  kitItems,
  milestones,
} from "./data/familyGame";

const heroFeatures = [
  { icon: Gift, label: "Physical Kit +", sub: "Mobile App" },
  { icon: CalendarDays, label: "21 Days", sub: "Family Challenge" },
  { icon: Users, label: "For All", sub: "Age Groups" },
  { icon: Star, label: "Earn", sub: "Family Stars" },
  { icon: ShoppingCart, label: "Earn", sub: "Protein Coins", highlight: true },
];

const journeyTones = {
  green: { card: "bg-theme-sparkle-soft border-theme-sparkle-border", icon: "text-protein-green", Icon: Salad },
  orange: { card: "bg-theme-accent-soft border-theme-accent-border", icon: "text-theme-accent", Icon: Zap },
  pink: { card: "bg-rose-50 border-rose-200", icon: "text-rose-500", Icon: Heart },
};

const cardClass = "rounded-3xl border border-theme-border bg-white p-5 shadow-sm sm:p-6";

function SectionTitle({ icon: Icon, iconClass = "text-protein-green", children, extra }) {
  return (
    <h2 className="flex flex-wrap items-center gap-2 text-xl font-extrabold text-protein-dark sm:text-2xl">
      <Icon size={26} className={`shrink-0 ${iconClass}`} />
      {children}
      {extra && <span className="text-sm font-semibold text-gray-600 sm:text-base">{extra}</span>}
    </h2>
  );
}

export default function FamilyHealthGame() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [kitOpen, setKitOpen] = useState(false);
  const navigate = useNavigate();

  // The Family Kit is ordered in the app: both "Get Your Family Kit" buttons
  // open a popup with the price and the App Store / Google Play links.
  const handleGetKit = () => setKitOpen(true);

  return (
    <div className="bg-white">
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-protein-soft via-white to-protein-tint">
        <div className="mx-auto max-w-[1440px] px-4 pb-6 pt-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-gray-700">
            <Link to="/" aria-label="Home" className="text-protein-green hover:text-protein-dark">
              <Home size={17} />
            </Link>
            <ChevronRight size={14} className="text-gray-400" />
            <Link to="/protein-club" className="hover:text-protein-green">
              Protein Club
            </Link>
            <ChevronRight size={14} className="text-gray-400" />
            <span className="font-semibold text-protein-dark">Family Health &amp; Happiness Challenge</span>
          </nav>

          <div className="mt-4 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-theme-sparkle-soft px-3.5 py-1.5 text-sm font-extrabold text-protein-green">
                <Users size={17} /> Protein Club
              </span>
              <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] text-protein-dark sm:text-5xl">
                Family Health &amp;
                <br />
                Happiness <span className="text-protein-green">Challenge</span>
              </h1>
              <p className="mt-3 max-w-md text-base leading-relaxed text-gray-700 sm:text-lg">
                A fun, 21-day family program that builds healthy eating, daily habits, fitness and stronger family bonding.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleGetKit}
                  className="inline-flex items-center gap-2 rounded-full bg-theme-accent px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-theme-accent-hover"
                >
                  Get Your Family Kit <ArrowRight size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-protein-green bg-white px-5 py-2.5 text-sm font-extrabold text-protein-green transition hover:bg-protein-soft"
                >
                  How It Works <PlayCircle size={18} />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-5 gap-1.5">
                {heroFeatures.map(({ icon: Icon, label, sub, highlight }) => (
                  <div
                    key={sub}
                    className={`flex flex-col items-center rounded-xl px-1 py-2 text-center ${
                      highlight ? "bg-protein-cream" : ""
                    }`}
                  >
                    <Icon size={26} className={highlight ? "text-theme-accent" : "text-protein-green"} />
                    <span className="mt-1.5 text-[11px] font-semibold leading-tight text-protein-dark sm:text-xs">
                      {label}
                      <br />
                      {sub}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <img
                src={familyGameImages.familyHero}
                alt="Family playing the EatProtein Family Health & Happiness Challenge game"
                className="w-full rounded-3xl object-cover mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] space-y-4 px-4 py-5 sm:px-6 lg:px-8">
        {/* 2. KIT + JOURNEY */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <section id="family-kit" className={cardClass}>
            <SectionTitle icon={Settings}>What&apos;s in the Family Kit?</SectionTitle>
            <div className="mt-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
              <ul className="space-y-3">
                {kitItems.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-protein-green text-white">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-protein-dark">{item.title}</span>
                      <span className="block text-xs text-gray-600">{item.sub}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <img
                src={familyGameImages.kitContents}
                alt="EatProtein Family Kit box, game board, cards and reward stars"
                className="mx-auto w-full max-w-sm object-contain mix-blend-multiply"
              />
            </div>
          </section>

          <section className={cardClass}>
            <SectionTitle icon={CalendarDays}>21-Day Challenge Journey</SectionTitle>
            <p className="mt-1 text-sm text-gray-600">Three simple themes to build complete family wellness.</p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {journeyStages.map((stage) => {
                const tone = journeyTones[stage.tone];
                const Icon = tone.Icon;
                return (
                  <div key={stage.days} className={`rounded-2xl border p-4 text-center ${tone.card}`}>
                    <Icon size={40} className={`mx-auto ${tone.icon}`} />
                    <p className="mt-2 text-base font-extrabold text-protein-dark">{stage.days}</p>
                    <p className="text-lg font-extrabold leading-tight text-protein-dark">{stage.title}</p>
                    <p className="mt-2 text-sm leading-snug text-gray-700">{stage.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* 3. HOW IT WORKS */}
        <section id="how-it-works" className={`${cardClass} scroll-mt-28`}>
          <SectionTitle icon={Settings} extra="(From Kit to Rewards)">
            How It Works?
          </SectionTitle>
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:flex lg:items-stretch lg:gap-2">
            {howItWorksSteps.map((step, idx) => (
              <React.Fragment key={step.num}>
                <div
                  className={`relative flex flex-1 flex-col items-center rounded-2xl px-2 pb-3 pt-6 text-center ${
                    step.highlight ? "bg-protein-cream" : "bg-theme-sparkle-soft/70"
                  }`}
                >
                  <span className="absolute -top-3.5 grid h-7 w-7 place-items-center rounded-full bg-protein-green text-sm font-extrabold text-white shadow">
                    {step.num}
                  </span>
                  <p className="text-sm font-extrabold leading-tight text-protein-dark">{step.title}</p>
                  {step.sub && <p className="text-xs text-gray-600">{step.sub}</p>}
                  <img
                    src={step.image}
                    alt=""
                    className="mt-auto h-20 w-auto max-w-full object-contain pt-2 mix-blend-multiply"
                  />
                </div>
                {idx < howItWorksSteps.length - 1 && (
                  <ArrowRight size={18} className="hidden shrink-0 self-center text-protein-green lg:block" />
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* 4. APP + REWARDS */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <section className={cardClass}>
            <SectionTitle icon={Settings}>Experience it in the EatProtein App</SectionTitle>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {appScreens.map((screen) => (
                <img
                  key={screen.alt}
                  src={screen.image}
                  alt={screen.alt}
                  className="w-full rounded-2xl object-contain mix-blend-multiply"
                />
              ))}
            </div>
          </section>

          <section className={cardClass}>
            <SectionTitle icon={Trophy} iconClass="text-theme-accent-gold">
              Rewards &amp; Milestones
            </SectionTitle>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:flex sm:items-stretch sm:gap-2">
              {milestones.map((m, idx) => (
                <React.Fragment key={m.title}>
                  <div
                    className={`flex flex-1 flex-col items-center rounded-2xl px-2 py-3 text-center ${
                      m.highlight ? "bg-protein-cream" : "bg-theme-sparkle-soft/70"
                    }`}
                  >
                    <img src={m.badge} alt="" className="h-14 w-14 object-contain mix-blend-multiply" />
                    <p className="mt-1 text-sm font-extrabold leading-tight text-protein-dark">{m.title}</p>
                    <p className="mt-1 text-sm font-extrabold text-theme-accent">{m.coins}</p>
                  </div>
                  {idx < milestones.length - 1 && (
                    <ArrowRight size={16} className="hidden shrink-0 self-center text-protein-dark sm:block" />
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="mt-4 flex flex-col items-center gap-3 rounded-2xl border border-theme-sparkle-border bg-theme-sparkle-soft/50 p-4 text-center sm:flex-row sm:text-left">
              <img src={familyGameImages.coinsStack} alt="" className="h-20 w-20 shrink-0 object-contain mix-blend-multiply" />
              <div className="flex-1">
                <h3 className="text-lg font-extrabold text-protein-green">Use Your Protein Coins for Orders!</h3>
                <p className="mt-1 text-sm text-gray-700">
                  Redeem your earned coins for discounts, free delivery and special offers on EatProtein.
                </p>
                <Link
                  to="/protein-club/rewards"
                  className="mt-3 inline-flex items-center gap-2 rounded-full border-2 border-protein-green bg-white px-4 py-1.5 text-sm font-extrabold text-protein-green transition hover:bg-protein-soft"
                >
                  Learn About Redeeming Coins <ArrowRight size={15} />
                </Link>
              </div>
              <img
                src={familyGameImages.coinsCart}
                alt=""
                className="hidden h-24 w-auto shrink-0 object-contain mix-blend-multiply sm:block"
              />
            </div>
          </section>
        </div>

        {/* 5. CTA */}
        <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-protein-green to-protein-dark text-white shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Image fills the card's full height */}
            <div className="relative min-h-[13rem] md:col-span-4 md:min-h-[15rem]">
              <img
                src={familyGameImages.ctaFamily}
                alt="Happy family ready for the challenge"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </div>
            <div className="self-center px-5 py-5 md:col-span-5">
              <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                Ready to Try the
                <br />
                <span className="text-theme-accent-gold">Family Health &amp; Happiness Challenge?</span>
              </h2>
              <p className="mt-2 text-sm text-white/90 sm:text-base">
                Bring home the EatProtein Family Kit and start your 21-day wellness game today!
              </p>
            </div>
            <div className="flex flex-col justify-center gap-3 px-5 pb-5 md:col-span-3 md:pb-0">
              <button
                type="button"
                onClick={handleGetKit}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-theme-accent px-6 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-theme-accent-hover"
              >
                Get Your Family Kit <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </section>
      </div>

      <VideoPopup
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        src={FAMILY_GAME_VIDEO}
        poster={familyGameImages.familyHero}
        title={FAMILY_GAME_VIDEO_TITLE}
      />

      <FamilyKitPopup
        open={kitOpen}
        onClose={() => setKitOpen(false)}
        backgroundImage={familyGameImages.familyHero}
        offer={familyKitOffer}
        includes={kitItems.map((item) => item.title)}
        onBuy={() => navigate(KIT_CHECKOUT_PATH)}
      />
    </div>
  );
}
