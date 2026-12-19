import { ArrowRight } from "lucide-react";
import { clubSteps } from "../pages/ProteinClub/data/homeSections";

export default function HowProteinClubWorks() {
  return (
    <section className="px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-4 rounded-3xl border border-theme-border/80 bg-theme-surface-alt p-4 sm:p-5 lg:grid-cols-[260px_1fr] lg:items-center lg:gap-6 lg:p-6">
          {/* Intro */}
          <div className="flex flex-col justify-center">
            <h2 className="text-xl font-extrabold leading-tight text-theme-primary-deep sm:text-2xl">
              How Protein Club Works
            </h2>

            <div className="mt-2 h-1 w-12 rounded-full bg-theme-accent" />

            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-theme-ink-muted">
              A simple 4-step journey to build lasting protein habits with a
              supportive community.
            </p>
          </div>

          {/* Steps */}
          <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {clubSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <li key={step.number} className="relative flex items-center">
                  <div className="relative h-full w-full rounded-2xl border border-theme-border/70 bg-white p-3 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-4">
                    {/* <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-theme-primary text-[11px] font-extrabold text-white">
                      {step.number}
                    </span> */}

                    <div className="flex items-start gap-2.5 pr-6">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${step.bg}`}
                      >
                        <Icon className={`h-6 w-6 ${step.color}`} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-sm font-extrabold leading-tight text-theme-primary-deep sm:text-base">
                          {step.title}
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-theme-ink-muted sm:text-sm">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {index !== clubSteps.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="mx-1 hidden h-5 w-5 shrink-0 text-theme-accent xl:block"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
