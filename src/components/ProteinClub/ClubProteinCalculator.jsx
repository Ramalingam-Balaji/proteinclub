import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Info,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Utensils,
} from "lucide-react";
import { LuUserRound, LuBaby } from "react-icons/lu";
import { GiWeightLiftingUp } from "react-icons/gi";
import { FaPersonPregnant, FaPersonBreastfeeding } from "react-icons/fa6";
import { FaChild, FaFemale } from "react-icons/fa";

import {
  ADULT_PROTEIN_FACTOR,
  BODYBUILDER_PROTEIN_FACTOR,
  LACTATION_STAGES,
  TRIMESTERS,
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
  Adult: `Healthy-weight based · ${ADULT_PROTEIN_FACTOR} g per kg (1.0 g at 60+)`,
  Kid: "Fixed ICMR-NIN 2020 values by age and gender",
  "Pregnant Woman": `Weight × ${ADULT_PROTEIN_FACTOR} g/kg + extra for the trimester`,
  "Feeding Mother": `Weight × ${ADULT_PROTEIN_FACTOR} g/kg + extra for months after delivery`,
  Bodybuilder: `Training target · ${BODYBUILDER_PROTEIN_FACTOR} g per kg body weight`,
};

const AGE_RANGES = {
  Adult: { min: 19, max: 100, defaultAge: 25 },
  Kid: { min: 1, max: 18, defaultAge: 10 },
  "Pregnant Woman": { min: 18, max: 50, defaultAge: 26 },
  "Feeding Mother": { min: 18, max: 50, defaultAge: 26 },
  Bodybuilder: { min: 18, max: 100, defaultAge: 25 },
};

const GENDER_OPTIONS = [
  { id: "Boy", label: "Boy", Icon: FaChild },
  { id: "Girl", label: "Girl", Icon: FaFemale },
];

const LB_PER_KG = 0.45359237;
const CM_PER_FT = 30.48;

const formatExtra = (grams) => (grams > 0 ? `+${grams} g` : "No extra");

const bmiTone = (bmiClass = "") => {
  if (bmiClass.startsWith("Underweight")) return "bg-theme-accent-soft text-theme-accent";
  if (bmiClass.startsWith("Normal")) return "bg-theme-sparkle-soft text-theme-primary";
  if (bmiClass.startsWith("Overweight")) return "bg-amber-100 text-amber-800";
  return "bg-red-100 text-red-700";
};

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
        <span className="text-[11px] font-bold uppercase tracking-wider text-theme-ink-muted">
          {label}
        </span>
        {right}
      </div>
      <div className="mt-0.5">{children}</div>
    </div>
  );
}

function ChoiceRow({ title, helper, options, value, onChange }) {
  return (
    <div className="rounded-2xl border border-dashed border-theme-border-strong/60 bg-theme-surface/60 p-2.5">
      <div className="flex flex-wrap items-baseline justify-between gap-1">
        <p className="text-xs font-bold text-protein-dark">{title}</p>
        {helper && (
          <p className="text-[10px] font-medium text-theme-ink-muted">{helper}</p>
        )}
      </div>
      <div
        role="radiogroup"
        aria-label={title}
        className={`mt-1.5 grid gap-1.5 ${options.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}
      >
        {options.map((option) => {
          const selected = value === option.id;
          const Icon = option.Icon;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.id)}
              className={`relative flex min-w-0 flex-col items-center justify-center rounded-lg border px-1.5 py-1.5 text-center transition-all ${
                selected
                  ? "border-theme-primary bg-white text-theme-primary shadow-md"
                  : "border-transparent bg-white/70 text-theme-ink-muted hover:border-theme-border-strong"
              }`}
            >
              {selected && (
                <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-theme-primary text-white">
                  <Check size={10} strokeWidth={3} />
                </span>
              )}
              <span className="flex items-center gap-1.5 text-[12px] font-bold leading-tight">
                {Icon && <Icon size={14} />}
                {option.label}
              </span>
              {option.hint && (
                <span className="mt-0.5 text-[10px] font-medium leading-tight text-theme-ink-muted">
                  {option.hint}
                </span>
              )}
              {option.badge && (
                <span
                  className={`mt-0.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    selected
                      ? "bg-theme-primary text-white"
                      : "bg-theme-sparkle-soft text-theme-primary"
                  }`}
                >
                  {option.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ProteinRing({ grams }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(1, Math.max(0.08, grams / 160));
  return (
    <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="var(--color-sparkle, #7CC242)"
          className="stroke-theme-sparkle transition-[stroke-dashoffset] duration-700 ease-out"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-black leading-none tabular-nums">
          {grams}
        </span>
        <span className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-white/75">
          g / day
        </span>
      </div>
    </div>
  );
}

export default function ClubProteinCalculator() {
  const [profile, setProfile] = useState("Adult");
  const [age, setAge] = useState(AGE_RANGES.Adult.defaultAge);
  const [heightUnit, setHeightUnit] = useState("cm");
  const [height, setHeight] = useState(170);
  const [weightUnit, setWeightUnit] = useState("kg");
  const [weight, setWeight] = useState(70);
  const [gender, setGender] = useState(null);
  const [trimester, setTrimester] = useState(null);
  const [lactation, setLactation] = useState(null);
  const [result, setResult] = useState(null);
  const [resultWeightKg, setResultWeightKg] = useState(null);
  const [error, setError] = useState("");

  const { min: ageMin, max: ageMax } = AGE_RANGES[profile];

  const reset = () => {
    setResult(null);
    setError("");
  };

  const handleProfileChange = (next) => {
    if (next === profile) return;
    setProfile(next);
    setAge(AGE_RANGES[next].defaultAge);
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

    setResultWeightKg(weightKg);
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

  const hasProtein = Boolean(result) && result.protein !== null;
  const perMeal = hasProtein ? Math.round(result.protein / 3) : 0;
  const perKg =
    hasProtein && resultWeightKg ? (result.protein / resultWeightKg).toFixed(2) : "–";

  const inputClass =
    "w-full min-w-0 bg-transparent text-xl font-extrabold tabular-nums text-protein-dark outline-none";

  return (
    <div className="mt-4 flex flex-1 flex-col gap-3">
      {/* Profile picker */}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-theme-ink-muted">
          Who is this for?
        </p>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5 sm:grid-cols-5">
          {PROFILES.map(({ id, short, Icon }) => {
            const active = profile === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleProfileChange(id)}
                aria-pressed={active}
                className={`group flex flex-col items-center gap-1 rounded-xl border px-1 py-1.5 text-center transition-all duration-200 ${
                  active
                    ? "border-transparent bg-gradient-to-br from-protein-green to-protein-dark text-white shadow-md shadow-theme-primary/25"
                    : "border-theme-border bg-white text-protein-dark hover:-translate-y-0.5 hover:border-theme-border-strong hover:shadow-md"
                }`}
              >
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full transition ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-theme-surface-alt text-theme-primary group-hover:bg-theme-sparkle-soft"
                  }`}
                >
                  <Icon size={15} />
                </span>
                <span className="text-[11px] font-bold leading-tight">{short}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-1.5 flex items-start gap-1.5 text-[11px] font-medium text-theme-ink-muted">
          <Info size={13} className="mt-0.5 shrink-0 text-theme-primary" />
          {PROFILE_HINTS[profile]}
        </p>
      </div>

      {/* Body metrics */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <MetricTile
          label="Age"
          right={<span className="text-[10px] font-semibold text-theme-ink-muted">{ageMin}–{ageMax} yrs</span>}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepAge(-1)}
              aria-label="Decrease age"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-theme-surface-alt text-theme-primary transition hover:bg-theme-primary hover:text-white"
            >
              <Minus size={15} />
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
              className={`${inputClass} text-center`}
            />
            <button
              type="button"
              onClick={() => stepAge(1)}
              aria-label="Increase age"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-theme-surface-alt text-theme-primary transition hover:bg-theme-primary hover:text-white"
            >
              <Plus size={15} />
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
              className={inputClass}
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
              className={inputClass}
            />
            <span className="text-sm font-bold text-theme-ink-muted">{weightUnit}</span>
          </div>
        </MetricTile>
      </div>

      {/* Profile-specific options */}
      {profile === "Kid" && (
        <ChoiceRow
          title="Gender"
          helper="Optional · lower value is used if not selected"
          options={GENDER_OPTIONS}
          value={gender}
          onChange={(v) => {
            setGender(v);
            reset();
          }}
        />
      )}
      {profile === "Pregnant Woman" && (
        <ChoiceRow
          title="Trimester"
          helper="Extra protein on top of the base"
          options={TRIMESTERS.map((t) => ({
            id: t.id,
            label: t.label.replace(" Trimester", ""),
            hint: t.hint,
            badge: formatExtra(t.extra),
          }))}
          value={trimester}
          onChange={(v) => {
            setTrimester(v);
            reset();
          }}
        />
      )}
      {profile === "Feeding Mother" && (
        <ChoiceRow
          title="Months since delivery"
          helper="Required"
          options={LACTATION_STAGES.map((s) => ({
            id: s.id,
            label: s.label,
            badge: formatExtra(s.extra),
          }))}
          value={lactation}
          onChange={(v) => {
            setLactation(v);
            reset();
          }}
        />
      )}

      {error && (
        <p className="flex items-start gap-2 rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
          <AlertTriangle size={14} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleCalculate}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-theme-accent to-theme-accent-hover px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-theme-accent/30 transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
      >
        <Sparkles size={17} />
        {result ? "Recalculate My Protein" : "Calculate My Protein"}
        <ArrowRight size={17} className="transition group-hover:translate-x-1" />
      </button>

      {/* Result */}
      {result ? (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-protein-dark via-protein-hover to-protein-green p-4 text-white shadow-xl">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-theme-sparkle/20 blur-2xl" />

          <div className="relative flex flex-col items-center gap-4 sm:flex-row sm:items-center">
            {hasProtein ? (
              <ProteinRing grams={result.protein} />
            ) : (
              <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full border-4 border-white/20 text-center text-xs font-bold text-white/80">
                No value
              </div>
            )}

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <p className="text-[11px] font-bold uppercase tracking-wider text-theme-sparkle">
                {result.label}
              </p>
              <h3 className="mt-0.5 text-lg font-extrabold leading-tight">
                {hasProtein ? `${result.protein} g protein every day` : "Infant-feeding guidance"}
              </h3>
              <p className="mt-1 text-xs leading-snug text-white/80">{result.breakdown}</p>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                  BMI {result.bmi.toFixed(1)}
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${bmiTone(result.bmiClass)}`}>
                  {result.bmiClass}
                </span>
              </div>
            </div>
          </div>

          {hasProtein && (
            <div className="relative mt-3 grid grid-cols-3 gap-2 text-center">
              {[
                { label: "Per meal", value: `~${perMeal} g`, sub: "3 meals" },
                { label: "Per kg", value: perKg, sub: "g / kg" },
                { label: "Per week", value: `${result.protein * 7}`, sub: "grams" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl bg-white/10 px-2 py-1.5 backdrop-blur-sm">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/65">{stat.label}</p>
                  <p className="text-base font-black leading-tight tabular-nums">{stat.value}</p>
                  <p className="text-[10px] font-medium text-white/65">{stat.sub}</p>
                </div>
              ))}
            </div>
          )}

          {(result.bmiNote || result.reviewReasons.length > 0) && (
            <div className="relative mt-3 space-y-1 text-[11px] leading-relaxed">
              {result.bmiNote && (
                <p className="flex items-start gap-1.5 text-white/75">
                  <Info size={13} className="mt-0.5 shrink-0" />
                  {result.bmiNote}
                </p>
              )}
              {result.reviewReasons.map((reason) => (
                <p key={reason} className="flex items-start gap-1.5 font-semibold text-theme-accent-gold">
                  <AlertTriangle size={13} className="mt-0.5 shrink-0" />
                  {reason}
                </p>
              ))}
            </div>
          )}

          <div className="relative mt-3 flex flex-col gap-2 sm:flex-row">
            <Link
              to="/protein-club/goal"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-extrabold text-protein-dark transition hover:bg-theme-sparkle-soft"
            >
              Set This as My Goal
              <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <RotateCcw size={15} />
              Start Over
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 items-center gap-4 rounded-2xl border-2 border-dashed border-theme-border-strong/50 bg-white/60 p-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-theme-sparkle-soft text-theme-primary">
            <Utensils size={19} />
          </span>
          <div>
            <p className="text-sm font-extrabold text-protein-dark">Your protein target appears here</p>
            <p className="mt-0.5 text-xs text-theme-ink-muted">
              Includes BMI, a per-meal split and how the number is worked out (ICMR-NIN 2020).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
