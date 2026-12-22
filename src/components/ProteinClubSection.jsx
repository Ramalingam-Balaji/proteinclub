import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useProteinClubAuth } from "../context/ProteinClubAuthContext";
import { clubImages, clubFeatures, clubStats } from "../pages/ProteinClub/data/homeSections";

function ProteinClub() {
  const { user } = useProteinClubAuth();
  return (
    <section className="w-full px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[28px] border border-theme-border bg-theme-surface shadow-card">
        <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-7 md:grid-cols-2 lg:grid-cols-12 lg:gap-5 lg:p-8">
          {/* Community Members Image */}
          <div className="relative h-[220px] overflow-hidden rounded-2xl border border-theme-border bg-theme-surface-alt sm:h-[260px] lg:col-span-3 lg:h-[250px]">
            <img
              src={clubImages.hero}
              alt="EatProtein Protein Club community members holding high-protein meals"
              className="h-full w-full object-cover object-[50%_60%]"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Main Community Content */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-4 lg:px-2">
            <span className="mb-2 text-xs font-bold uppercase tracking-wider text-theme-primary">
              EatProtein Community
            </span>

            <h2 className="text-2xl font-extrabold leading-tight text-theme-primary-deep sm:text-3xl lg:text-[34px]">
              EatProtein <span className="text-theme-accent">Protein Club</span>
            </h2>

            <p className="mt-1 text-base font-semibold text-theme-ink-muted sm:text-lg">
              Your protein journey is better together.
            </p>

            {/* Community Stats */}
            <div className="mt-6 grid grid-cols-3 divide-x divide-theme-border">
              {clubStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center px-1.5 text-center sm:px-3"
                  >
                    <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-2">
                      <Icon className={`${stat.color} h-5 w-5 shrink-0 sm:h-6 sm:w-6`} />
                      <span className="text-base font-extrabold tabular-nums text-theme-primary-deep sm:text-xl">
                        {stat.value}
                      </span>
                    </div>
                    <span className="mt-1 text-[11px] font-medium leading-tight text-theme-ink-muted sm:text-sm">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <Link
              to={user ? "/protein-club/my-club" : "/protein-club/register"}
              className="mt-6 inline-flex w-full items-center justify-center gap-3 self-start rounded-full bg-theme-accent px-6 py-3 text-base font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-theme-accent-hover hover:shadow-lg sm:w-auto"
            >
              {user ? "Open My Protein Club" : "Join Free"}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-2 lg:col-span-5">
            {clubFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.title}
                  to={feature.to}
                  className="group flex min-h-[110px] items-start gap-3 rounded-2xl border border-theme-border/70 bg-white p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-theme-primary/40 hover:shadow-md sm:min-h-[120px] sm:p-5"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${feature.bg}`}
                  >
                    <Icon className={`h-7 w-7 ${feature.color}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-extrabold text-theme-primary-deep sm:text-lg">
                      {feature.title}
                    </h3>
                    {feature.subtitle && (
                      <p className="text-sm font-semibold text-theme-ink/80">
                        {feature.subtitle}
                      </p>
                    )}
                    <p className="mt-1 text-sm leading-snug text-theme-ink-muted">
                      {feature.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProteinClub;
