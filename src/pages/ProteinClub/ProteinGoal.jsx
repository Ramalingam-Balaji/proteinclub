import React, { useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Dumbbell,
  Flame,
  HeartPulse,
  Target,
  Users,
  Utensils,
} from "lucide-react";
import { useProteinClubAuth } from "../../context/ProteinClubAuthContext";
import { calculateProteinNeed } from "../../services/proteinClubService";

const goalOptions = [
  {
    id: "Build Muscle",
    title: "Build Muscle",
    desc: "Gain lean muscle, strength and stamina",
    icon: Dumbbell,
    color: "text-protein-green",
    bg: "bg-protein-soft",
  },
  {
    id: "Lose Fat",
    title: "Lose Fat",
    desc: "Reduce body fat and stay fit",
    icon: Flame,
    color: "text-theme-accent",
    bg: "bg-theme-accent-soft",
  },
  {
    id: "Improve Health",
    title: "Improve Health",
    desc: "Support immunity, metabolism and wellness",
    icon: HeartPulse,
    color: "text-theme-primary",
    bg: "bg-theme-surface-alt",
  },
  {
    id: "Family Nutrition",
    title: "Family Nutrition",
    desc: "Meet protein needs for the entire family",
    icon: Users,
    color: "text-theme-primary",
    bg: "bg-theme-surface-alt",
  },
  {
    id: "Eat More Protein",
    title: "Eat More Protein",
    desc: "Make protein a daily habit with right foods",
    icon: Utensils,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    id: "Stay Active",
    title: "Stay Active",
    desc: "Maintain energy, fitness and active life",
    icon: Target,
    color: "text-protein-green",
    bg: "bg-protein-soft",
  },
];

export default function ProteinGoal() {
  const navigate = useNavigate();
  const location = useLocation();
  // Set when coming from "Edit Profile": go back to the dashboard after saving.
  const returnTo = location.state?.returnTo;
  const [searchParams] = useSearchParams();
  const { user, profile, privateInfo, saveGoalAndTarget, showToast } =
    useProteinClubAuth();

  const initialGoal =
    searchParams.get("goal") || profile?.goal || "Build Muscle";

  const [selectedGoal, setSelectedGoal] = useState(
    goalOptions.some((g) => g.id === initialGoal) ? initialGoal : "Build Muscle"
  );
  // The calculator panel was removed from this page; the target is still worked
  // out from the saved profile (or defaults) so it can be stored with the goal.
  const age = Number(privateInfo?.age) || 30;
  const weightKg = Number(privateInfo?.weightKg) || 69;
  const heightCm = Number(privateInfo?.heightCm) || 165;
  const activityLevel =
    privateInfo?.activityLevel || "Moderately Active (3–5 days/week)";
  const dietPreference =
    profile?.dietPreference === "Non-Veg"
      ? "Non-Vegetarian"
      : profile?.dietPreference || "Non-Vegetarian";
  const [saving, setSaving] = useState(false);

  const calculation = useMemo(
    () =>
      calculateProteinNeed({
        weightKg,
        goal: selectedGoal,
        activityLevel,
      }),
    [weightKg, selectedGoal, activityLevel]
  );

  const handleContinue = async () => {
    setSaving(true);
    try {
      if (user) {
        await saveGoalAndTarget({
          goal: selectedGoal,
          dailyProteinTarget: calculation.dailyGrams,
          dietPreference,
          age,
          weightKg,
          heightCm,
          activityLevel,
        });
        showToast(
          `Goal "${selectedGoal}" & ${calculation.dailyGrams}g/day target saved!`
        );
        navigate(
          returnTo ||
            `/protein-club/communities?goal=${encodeURIComponent(selectedGoal)}`
        );
      } else {
        sessionStorage.setItem(
          "eatprotein_pending_goal",
          JSON.stringify({
            goal: selectedGoal,
            dailyProteinTarget: calculation.dailyGrams,
            dietPreference,
          })
        );
        showToast("Goal selected! Sign in to save your target & join communities.", "info");
        navigate("/protein-club/register");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-protein-surface px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        {/* 3-Step Onboarding Progress Header */}
        <div className="mx-auto mb-8 flex max-w-xl items-center justify-between gap-2">
          {[
            { num: 1, label: "Join / Profile", done: true },
            { num: 2, label: "Goal & Protein", active: true },
            { num: 3, label: "Explore Communities", done: false },
          ].map((step, idx) => (
            <React.Fragment key={step.num}>
              <div className="flex flex-col items-center text-center">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold ${
                    step.done || step.active
                      ? "bg-protein-green text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {step.done ? <CheckCircle2 size={16} /> : step.num}
                </span>
                <span
                  className={`mt-1.5 text-xs font-bold ${
                    step.active || step.done ? "text-protein-dark" : "text-gray-500"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {idx < 2 && (
                <div
                  className={`h-0.5 flex-1 ${
                    idx === 0 ? "bg-protein-green" : "bg-gray-200"
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Title */}
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-protein-dark sm:text-4xl">
            What is your goal?
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-gray-600 sm:text-base">
            Choose your primary goal to get a personalized daily protein recommendation and the right communities for you.
          </p>
        </div>

        {/* 6 Selectable Goal Cards */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {goalOptions.map((g) => {
            const Icon = g.icon;
            const active = selectedGoal === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedGoal(g.id)}
                className={`relative flex flex-col items-center rounded-2xl border p-4 text-center transition ${
                  active
                    ? "border-2 border-protein-green bg-white shadow-md"
                    : "border-gray-200 bg-white hover:border-theme-border-strong"
                }`}
              >
                {active && (
                  <CheckCircle2
                    size={18}
                    className="absolute right-2.5 top-2.5 text-protein-green"
                  />
                )}
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${g.bg}`}
                >
                  <Icon size={24} className={g.color} />
                </div>
                <h3 className="mt-3 text-sm font-extrabold text-gray-900">
                  {g.title}
                </h3>
                <p className="mt-1 text-xs leading-snug text-gray-600">
                  {g.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Continue */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleContinue}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-protein-green px-9 py-3.5 text-base font-extrabold text-white shadow-md transition hover:bg-protein-hover disabled:opacity-60"
          >
            {saving
              ? "Saving Your Goal..."
              : returnTo
                ? "Save & Go to Dashboard"
                : "Continue to Protein Club"}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
