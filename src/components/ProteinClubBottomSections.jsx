import { useState } from "react";
import { ArrowRight, ArrowLeft, CheckCircle2, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { useProteinClubAuth } from "../context/ProteinClubAuthContext";
import {
  testimonials,
  joinAvatars,
  joinBenefits,
  PLAY_STORE_URL,
} from "../pages/ProteinClub/data/homeSections";

export function CommunitySuccessStories() {
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleTestimonials = Array.from(
    { length: 3 },
    (_, i) => testimonials[(activeIndex + i) % testimonials.length]
  );

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);

  const previous = () =>
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  const arrowClass =
    "flex h-9 w-9 items-center justify-center rounded-full border border-theme-border bg-white text-theme-primary-deep shadow-sm transition hover:border-theme-primary hover:bg-theme-primary hover:text-white";

  return (
    <section
      id="community-success-stories"
      className="scroll-mt-24 px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-[220px_1fr] lg:items-center">
        {/* Intro */}
        <div className="flex flex-row items-end justify-between gap-3 lg:flex-col lg:items-start">
          <div>
            <h2 className="text-xl font-extrabold leading-tight text-theme-primary-deep sm:text-2xl">
              Community
              <br className="hidden lg:block" /> Success Stories
            </h2>

            <div className="mt-2 h-1 w-12 rounded-full bg-theme-accent" />

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-theme-ink-muted">
              Real people. Real results. Healthier lives with the EatProtein
              Protein Club.
            </p>
          </div>

          {/* Controls */}
          <div className="flex shrink-0 gap-2 lg:mt-3">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous success story"
              className={arrowClass}
            >
              <ArrowLeft size={17} />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next success story"
              className={arrowClass}
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* Testimonials: 1 on phones, 2 on tablets, 3 on laptops and up */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3" aria-live="polite">
          {visibleTestimonials.map((person, index) => (
            <article
              key={`${person.name}-${activeIndex}`}
              className={`animate-fade-in gap-3 rounded-2xl border border-theme-border/75 bg-white p-3.5 shadow-sm transition hover:shadow-md ${
                index === 0
                  ? "flex"
                  : index === 1
                    ? "hidden md:flex"
                    : "hidden xl:flex"
              }`}
            >
              <img
                src={person.image}
                alt={person.name}
                className="h-14 w-14 shrink-0 rounded-full border-2 border-theme-sparkle-border object-cover sm:h-16 sm:w-16"
                loading="lazy"
                decoding="async"
              />

              <div className="min-w-0">
                <p className="text-sm leading-relaxed text-theme-ink/90">
                  <span className="mr-1 text-lg font-black text-theme-accent">“</span>
                  {person.quote}
                  <span className="ml-1 text-lg font-black text-theme-accent">”</span>
                </p>

                <p className="mt-2 text-sm font-extrabold text-theme-primary-deep">
                  {person.name}
                </p>

                <p className="text-xs text-theme-ink-muted">
                  {person.location} · {person.goal}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JoinProteinClubBanner() {
  const { user } = useProteinClubAuth();
  return (
    <section id="protein-club-join" className="scroll-mt-24 px-4 py-4 sm:px-6 lg:px-8">
      <div className="bg-club-pattern relative mx-auto max-w-[1440px] overflow-hidden rounded-3xl text-white shadow-md">
        <div className="relative grid grid-cols-1 gap-5 p-5 sm:p-7 md:grid-cols-[auto_1fr] md:items-center lg:grid-cols-[1.1fr_1.4fr_0.9fr] lg:gap-7 lg:p-8">
          {/* Member image group */}
          <div className="flex items-center justify-center lg:justify-start">
            <div className="flex -space-x-5 sm:-space-x-6">
              {joinAvatars.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`Protein Club member ${i + 1}`}
                  className="h-16 w-16 rounded-full border-[3px] border-theme-primary-deep object-cover shadow-md sm:h-20 sm:w-20 lg:h-[88px] lg:w-[88px]"
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-extrabold leading-tight sm:text-2xl lg:text-3xl">
              Join the EatProtein{" "}
              <span className="text-theme-sparkle">Protein Club</span>
            </h2>

            <p className="mt-2 text-sm text-white/90 sm:text-base">
              Fuel up, feel good — build better protein habits together.
            </p>

            <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row md:justify-start">
              <Link
                to={user ? "/protein-club/my-club" : "/protein-club/register"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-theme-accent px-6 py-2.5 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-theme-accent-hover hover:shadow-lg"
              >
                {user ? "Open My Protein Club" : "Join Free"} <ArrowRight size={16} />
              </Link>

              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-extrabold text-theme-primary-deep shadow-sm transition hover:bg-theme-surface"
              >
                <Download size={16} />
                Download App
              </a>
            </div>
          </div>

          {/* Benefits */}
          <ul className="grid gap-2 border-t border-white/20 pt-4 sm:grid-cols-2 md:col-span-2 lg:col-span-1 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
            {joinBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-theme-sparkle" />
                <span className="text-xs font-medium text-white sm:text-sm">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function ProteinClubBottomSections() {
  return (
    <>
      <CommunitySuccessStories />
      <JoinProteinClubBanner />
    </>
  );
}
