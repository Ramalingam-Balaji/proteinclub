import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Apple,
  ArrowRight,
  BarChart3,
  Info,
  Minus,
  Plus,
  Sparkles,
  Target,
} from "lucide-react";
import { LuUserRound, LuBaby } from "react-icons/lu";
import { GiWeightLiftingUp } from "react-icons/gi";
import { FaPersonPregnant, FaPersonBreastfeeding } from "react-icons/fa6";

import {
  ADULT_PROTEIN_FACTOR,
  BODYBUILDER_PROTEIN_FACTOR,
  LACTATION_STAGES,
  TRIMESTERS,
  bmiTone,
  calculateProtein,
} from "../../utils/proteinCalculator";

// Same rules and limits as the Home page calculator (components/ProteinCalculator.jsx).
const PROFILES = [
  { id: "Adult", short: "Adult", Icon: LuUserRound },
  { id: "Kid", short: "Kid", Icon: LuBaby },
  { id: "Pregnant Woman", short: "Pregnant", Icon: FaPersonPregnant },
  { id: "Feeding Mother", short: "Feeding Mom", Icon: FaPersonBreastfeeding },
  { id: "Bodybuilder", short: "Bodybuilder", Icon: GiWeightLiftingUp },
];

const PROFILE_HINTS = {
  Adult: `Healthy-weight based · ${ADULT_PROTEIN_FACTOR} g/kg (1.0 g at 60+)`,
  Kid: "Fixed ICMR-NIN 2020 values by age and gender",
  "Pregnant Woman": `Weight × ${ADULT_PROTEIN_FACTOR} g/kg + trimester extra`,
  "Feeding Mother": `Weight × ${ADULT_PROTEIN_FACTOR} g/kg + extra after delivery`,
  Bodybuilder: `Training target · ${BODYBUILDER_PROTEIN_FACTOR} g/kg body weight`,
};

const AGE_RANGES = {
  Adult: { min: 19, max: 100, defaultAge: 25 },
  Kid: { min: 1, max: 18, defaultAge: 10 },
  "Pregnant Woman": { min: 18, max: 50, defaultAge: 26 },
  "Feeding Mother": { min: 18, max: 50, defaultAge: 26 },
  Bodybuilder: { min: 18, max: 100, defaultAge: 25 },
};

const INTRO_POINTS = [
  { Icon: Target, label: "Understand your body" },
  { Icon: BarChart3, label: "Get your daily target" },
  { Icon: Apple, label: "Make better food choices" },
];

const LB_PER_KG = 0.45359237;
const CM_PER_FT = 30.48;

const fieldLabel = "mb-1 block text-[11px] font-semibold text-theme-ink-muted";
const metricInput =
  "w-full min-w-0 bg-transparent text-xl font-extrabold tabular-nums text-protein-dark outline-none placeholder:text-theme-ink-muted/40";

function Segmented({ options, value, onChange, label }) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="flex h-10 overflow-hidden rounded-xl border border-theme-border bg-white shadow-sm"
    >
      {options.map((option) => {
        const selected = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.id)}
            className={`flex min-w-0 flex-1 flex-col items-center justify-center px-1 text-[11px] font-bold leading-tight transition sm:text-xs ${
              selected
                ? "bg-protein-green text-white"
                : "text-protein-dark hover:bg-theme-surface-alt"
            }`}
          >
            <span className="truncate">{option.label}</span>
            {option.extra && (
              <span className={`text-[9px] font-semibold ${selected ? "text-white/80" : "text-theme-ink-muted"}`}>
                {option.extra}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function UnitToggle({ options, value, onChange }) {
  return (
    <div className="flex rounded-full bg-theme-surface-alt p-0.5">
      {options.map((unit) => (
        <button
          key={unit}
          type="button"
          onClick={() => onChange(unit)}
          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase transition ${
            value === unit
              ? "bg-theme-primary text-white shadow-sm"
              : "text-theme-ink-muted hover:text-theme-primary"
          }`}
        >
          {unit}
        </button>
      ))}
    </div>
  );
}

function MetricTile({ label, right, children }) {
  return (
    <div className="rounded-xl border border-theme-border bg-white px-3 py-2 shadow-sm transition focus-within:border-theme-primary focus-within:ring-2 focus-within:ring-theme-primary/15">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-theme-ink-muted">{label}</span>
        {right}
      </div>
      <div className="mt-1">{children}</div>
    </div>
  );
}

function ProteinRing({ grams }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(1, Math.max(0, grams / 160));
  return (
    <div className="relative h-24 w-24 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          className="stroke-theme-sparkle transition-[stroke-dashoffset] duration-700 ease-out"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-black leading-none tabular-nums">{grams}</span>
        <span className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-white/75">g / day</span>
      </div>
    </div>
  );
}

export default function ClubProteinCalculator() {
  const [profile, setProfile] = useState("Adult");
  const [age, setAge] = useState("");
  const [heightUnit, setHeightUnit] = useState("cm");
  const [height, setHeight] = useState("");
  const [weightUnit, setWeightUnit] = useState("kg");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState(null);
  const [trimester, setTrimester] = useState(null);
  const [lactation, setLactation] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const { min: ageMin, max: ageMax } = AGE_RANGES[profile];

  // Any change clears the old answer, as on the Home calculator.
  const reset = () => {
    setResult(null);
    setError("");
  };

  const handleProfileChange = (next) => {
    if (next === profile) return;
    setProfile(next);
    setAge("");
    reset();
  };

  const stepAge = (delta) => {
    const current = Number(age);
    const base = age !== "" && Number.isFinite(current) ? current : ageMin;
    setAge(Math.min(ageMax, Math.max(ageMin, base + delta)));
    reset();
  };

  const handleHeightUnitChange = (next) => {
    if (next === heightUnit) return;
    const value = Number(height);
    if (Number.isFinite(value) && value > 0) {
      setHeight(next === "ft" ? Number((value / CM_PER_FT).toFixed(1)) : Math.round(value * CM_PER_FT));
    }
    setHeightUnit(next);
    reset();
  };

  const handleWeightUnitChange = (next) => {
    if (next === weightUnit) return;
    const value = Number(weight);
    if (Number.isFinite(value) && value > 0) {
      setWeight(next === "lb" ? Math.round(value / LB_PER_KG) : Math.round(value * LB_PER_KG));
    }
    setWeightUnit(next);
    reset();
  };

  const validate = () => {
    const a = Number(age);
    const h = Number(height);
    const w = Number(weight);

    if (age === "" || !Number.isFinite(a) || a < ageMin || a > ageMax) {
      return `For the ${profile} profile, age must be between ${ageMin} and ${ageMax} years.`;
    }
    if (!Number.isFinite(h) || h <= 0) return "Please enter a valid height.";
    if (heightUnit === "cm" && (h < 50 || h > 249)) return "Height must be between 50 and 249 cm.";
    if (heightUnit === "ft" && (h < 2 || h > 11.9)) return "Height must be between 2 and 11.9 ft.";
    if (!Number.isFinite(w) || w <= 0) return "Please enter a valid weight.";
    if (weightUnit === "kg" && (w < 5 || w > 209)) return "Weight must be between 5 and 209 kg.";
    if (weightUnit === "lb" && (w < 11 || w > 419)) return "Weight must be between 11 and 419 lb.";
    if (profile === "Feeding Mother" && !lactation) {
      return "Please select how many months it has been since delivery.";
    }
    return "";
  };

  const handleCalculate = () => {
    const message = validate();
    if (message) {
      setError(message);
      setResult(null);
      return;
    }
    setError("");

    const weightKg = weightUnit === "kg" ? Number(weight) : Number(weight) * LB_PER_KG;
    const heightCm = heightUnit === "cm" ? Number(height) : Number(height) * CM_PER_FT;

    setResult(
      calculateProtein({
        profile,
        age: Number(age),
        weightKg,
        heightCm,
        gender: profile === "Kid" ? gender : null,
        trimester: profile === "Pregnant Woman" ? trimester : null,
        lactation: profile === "Feeding Mother" ? lactation : null,
      })
    );
  };

  const grams = result?.protein ?? 0;
  const resultWeightKg = weightUnit === "kg" ? Number(weight) : Number(weight) * LB_PER_KG;
  const perKg = result && grams && resultWeightKg ? (grams / resultWeightKg).toFixed(2) : "0";

  return (
    <div className="grid grid-cols-1 gap-5 rounded-3xl border border-theme-border bg-protein-surface p-4 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-6">
      {/* Intro */}
      <div className="lg:col-span-4">
        <span className="inline-flex rounded-full bg-theme-sparkle-soft px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-theme-primary">
          Protein Calculator
        </span>
        <h2 className="mt-3 text-2xl font-extrabold leading-tight text-protein-dark sm:text-3xl">
          Know Your
          <br className="hidden sm:block" /> Daily Protein Need
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-700">
          Get your personalized protein requirement based on your age, height, weight and life stage in 60 seconds.
        </p>
        <div className="mt-4 grid max-w-md grid-cols-3 gap-2">
          {INTRO_POINTS.map(({ Icon, label }) => (
            <div key={label} className="flex flex-col items-center text-center">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-protein-green shadow-sm">
                <Icon size={20} />
              </span>
              <span className="mt-1.5 text-[11px] font-medium leading-tight text-protein-dark">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="rounded-2xl border border-theme-border bg-white p-4 shadow-md lg:col-span-5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-theme-ink-muted">
          Who is this for?
        </p>
        <div className="mt-2 grid grid-cols-5 gap-1.5">
          {PROFILES.map(({ id, short, Icon }) => {
            const active = profile === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleProfileChange(id)}
                aria-pressed={active}
                className={`group flex flex-col items-center gap-1 rounded-xl border px-0.5 py-2 text-center transition-all duration-200 ${
                  active
                    ? "border-transparent bg-gradient-to-br from-protein-green to-protein-dark text-white shadow-md shadow-theme-primary/25"
                    : "border-theme-border bg-white text-protein-dark hover:-translate-y-0.5 hover:border-theme-border-strong hover:shadow-sm"
                }`}
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-full transition ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-theme-surface-alt text-theme-primary group-hover:bg-theme-sparkle-soft"
                  }`}
                >
                  <Icon size={16} />
                </span>
                <span className="text-[10px] font-bold leading-tight sm:text-[11px]">{short}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 flex items-start gap-1.5 text-[11px] font-medium text-theme-ink-muted">
          <Info size={13} className="mt-0.5 shrink-0 text-theme-primary" />
          {PROFILE_HINTS[profile]}
        </p>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <MetricTile
            label="Age"
            right={<span className="text-[10px] font-semibold text-theme-ink-muted">{ageMin}–{ageMax} yrs</span>}
          >
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepAge(-1)}
                aria-label="Decrease age"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-theme-surface-alt text-theme-primary transition hover:bg-theme-primary hover:text-white"
              >
                <Minus size={14} />
              </button>
              <input
                type="number"
                inputMode="numeric"
                min={ageMin}
                max={ageMax}
                value={age}
                onChange={(e) => {
                  setAge(e.target.value);
                  reset();
                }}
                aria-label="Age in years"
                placeholder="0"
                className={`${metricInput} text-center`}
              />
              <button
                type="button"
                onClick={() => stepAge(1)}
                aria-label="Increase age"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-theme-surface-alt text-theme-primary transition hover:bg-theme-primary hover:text-white"
              >
                <Plus size={14} />
              </button>
            </div>
          </MetricTile>

          <MetricTile
            label="Height"
            right={<UnitToggle options={["cm", "ft"]} value={heightUnit} onChange={handleHeightUnitChange} />}
          >
            <div className="flex items-baseline gap-1">
              <input
                type="number"
                inputMode="decimal"
                step={heightUnit === "cm" ? 1 : 0.1}
                min={heightUnit === "cm" ? 50 : 2}
                max={heightUnit === "cm" ? 249 : 11.9}
                value={height}
                onChange={(e) => {
                  setHeight(e.target.value);
                  reset();
                }}
                aria-label={`Height in ${heightUnit}`}
                placeholder="0"
                className={metricInput}
              />
              <span className="text-sm font-bold text-theme-ink-muted">{heightUnit}</span>
            </div>
          </MetricTile>

          <MetricTile
            label="Weight"
            right={<UnitToggle options={["kg", "lb"]} value={weightUnit} onChange={handleWeightUnitChange} />}
          >
            <div className="flex items-baseline gap-1">
              <input
                type="number"
                inputMode="decimal"
                min={weightUnit === "kg" ? 5 : 11}
                max={weightUnit === "kg" ? 209 : 419}
                value={weight}
                onChange={(e) => {
                  setWeight(e.target.value);
                  reset();
                }}
                aria-label={`Weight in ${weightUnit}`}
                placeholder="0"
                className={metricInput}
              />
              <span className="text-sm font-bold text-theme-ink-muted">{weightUnit}</span>
            </div>
          </MetricTile>
        </div>

        {profile === "Kid" && (
          <div className="mt-3">
            <span className={fieldLabel}>Gender (optional)</span>
            <Segmented
              label="Gender"
              options={[
                { id: "Boy", label: "Boy" },
                { id: "Girl", label: "Girl" },
              ]}
              value={gender}
              onChange={(v) => {
                setGender(v);
                reset();
              }}
            />
          </div>
        )}
        {profile === "Pregnant Woman" && (
          <div className="mt-3">
            <span className={fieldLabel}>Trimester</span>
            <Segmented
              label="Trimester"
              options={TRIMESTERS.map((t) => ({ id: t.id, label: t.label.replace(" Trimester", ""), extra: `+${t.extra} g` }))}
              value={trimester}
              onChange={(v) => {
                setTrimester(v);
                reset();
              }}
            />
          </div>
        )}
        {profile === "Feeding Mother" && (
          <div className="mt-3">
            <span className={fieldLabel}>Months since delivery</span>
            <Segmented
              label="Months since delivery"
              options={LACTATION_STAGES.map((st) => ({ id: st.id, label: st.label, extra: st.extra > 0 ? `+${st.extra} g` : "No extra" }))}
              value={lactation}
              onChange={(v) => {
                setLactation(v);
                reset();
              }}
            />
          </div>
        )}

        {error && (
          <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
            <AlertTriangle size={14} className="mt-0.5 shrink-0" />
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={handleCalculate}
          className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-theme-accent to-theme-accent-hover px-5 py-3 text-sm font-extrabold text-white shadow-md shadow-theme-accent/30 transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
        >
          <Sparkles size={17} />
          {result ? "Recalculate My Protein" : "Calculate My Protein"}
          <ArrowRight size={17} className="transition group-hover:translate-x-1" />
        </button>
      </div>

      {/* Result */}
      <div className="lg:col-span-3 lg:border-l lg:border-theme-border lg:pl-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-protein-dark via-protein-hover to-protein-green p-4 text-white shadow-xl">
          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-theme-sparkle/20 blur-2xl" />

          <div className="relative flex items-center gap-4">
            <ProteinRing grams={grams} />
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-theme-sparkle">
                {result ? result.label : "Your daily protein"}
              </p>
              <h3 className="mt-0.5 text-base font-extrabold leading-tight">
                {result
                  ? result.protein !== null
                    ? `${result.protein} g protein every day`
                    : "Infant-feeding guidance"
                  : "Calculate to see your target"}
              </h3>
              {result ? (
                <p className="mt-1 text-[11px] leading-snug text-white/80">{result.breakdown}</p>
              ) : (
                <p className="mt-1 text-[11px] leading-snug text-white/75">
                  Enter your details and tap calculate.
                </p>
              )}
            </div>
          </div>

          {result && (
            <div className="relative mt-3 flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
                BMI {result.bmi.toFixed(1)}
              </span>
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${bmiTone(result.bmiClass).onDark}`}>
                {result.bmiClass}
              </span>
            </div>
          )}

          <div className="relative mt-3 grid grid-cols-3 gap-1.5 text-center">
            {[
              { label: "Per meal", value: `~${Math.round(grams / 3)} g`, sub: "3 meals" },
              { label: "Per kg", value: perKg, sub: "g / kg" },
              { label: "Per week", value: `${grams * 7}`, sub: "grams" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/10 px-1 py-1.5 backdrop-blur-sm">
                <p className="text-[9px] font-bold uppercase tracking-wider text-white/65">{stat.label}</p>
                <p className="text-sm font-black leading-tight tabular-nums">{stat.value}</p>
                <p className="text-[9px] font-medium text-white/65">{stat.sub}</p>
              </div>
            ))}
          </div>

          {result?.reviewReasons.map((reason) => (
            <p key={reason} className="relative mt-2 flex items-start gap-1.5 text-[11px] font-semibold leading-snug text-theme-accent-gold">
              <AlertTriangle size={12} className="mt-0.5 shrink-0" />
              {reason}
            </p>
          ))}

          <Link
            to="/protein-club/goal"
            className="relative mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-protein-dark transition hover:bg-theme-sparkle-soft"
          >
            Set This as My Goal
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
