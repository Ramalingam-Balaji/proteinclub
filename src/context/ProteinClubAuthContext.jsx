import { createContext, useCallback, useContext, useState } from "react";
import {
  authSendOtp,
  authSignIn,
  authSignOut,
  clampStr,
  clampUrl,
  getSessionAccount,
  saveUserProfile,
  VALID_DIETS,
  VALID_GOALS,
} from "../services/proteinClubService";

/**
 * Protein Club account state: the signed-in member, their public profile and
 * private info, plus a toast message helper.
 *
 * Sign-in is a local demo for now (see services/proteinClubService.js).
 * Replace authSignIn / authSendOtp / saveUserProfile with the real API and
 * this context keeps working unchanged.
 */
const ProteinClubAuthContext = createContext(null);

export function ProteinClubAuthProvider({ children }) {
  const [account, setAccount] = useState(() => getSessionAccount());
  const [toast, setToast] = useState(null);

  const user = account?.user || null;
  const profile = account?.profile || null;
  const privateInfo = account?.privateInfo || null;
  const isAdmin = false;

  const showToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToast({ message, type, id });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 4000);
  }, []);

  const refreshProfile = useCallback(async () => {
    const next = getSessionAccount();
    setAccount(next);
    return next?.profile || null;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const next = await authSignIn({ method: "google" });
    setAccount(next);
    return { user: next.user, hasProfile: Boolean(next.profile) };
  }, []);

  /** Sends an OTP; returns { confirm(code) } that signs the member in. */
  const signInWithPhone = useCallback(async (phoneNumber) => {
    const pending = await authSendOtp(phoneNumber);
    return {
      confirm: async (code) => {
        const next = await pending.confirm(code);
        setAccount(next);
        return next;
      },
    };
  }, []);

  const saveProfile = useCallback(
    async ({
      fullName,
      mobile = "",
      email = "",
      age = 30,
      gender = "Male",
      location = "Visakhapatnam, AP",
      dietPreference = "Non-Vegetarian",
      photoURL = "",
      goal = "Build Muscle",
      dailyProteinTarget = 90,
      heightCm = 165,
      weightKg = 69,
      activityLevel = "Moderately Active",
    }) => {
      if (!user) throw new Error("Please sign in first to save your profile.");

      const cleanName = clampStr(fullName || user.displayName || "EatProtein Member", 80);
      await saveUserProfile(user.uid, {
        profile: {
          displayName: cleanName,
          photoURL: clampUrl(photoURL || user.photoURL || ""),
          location: clampStr(location, 100),
          goal: VALID_GOALS.includes(goal) ? goal : "Build Muscle",
          dietPreference: VALID_DIETS.includes(dietPreference) ? dietPreference : "Non-Vegetarian",
          dailyProteinTarget: Math.min(400, Math.max(20, Number(dailyProteinTarget) || 90)),
        },
        privateInfo: {
          fullName: clampStr(fullName || cleanName, 100),
          email: clampStr(email || user.email || "", 160),
          mobile: clampStr(mobile || user.phoneNumber || "", 20),
          age: Math.min(120, Math.max(1, Number(age) || 30)),
          gender: ["Male", "Female", "Other", ""].includes(gender) ? gender : "Other",
          heightCm: Math.min(260, Math.max(40, Number(heightCm) || 165)),
          weightKg: Math.min(350, Math.max(5, Number(weightKg) || 69)),
          activityLevel: clampStr(activityLevel, 60),
        },
      });
      await refreshProfile();
    },
    [user, refreshProfile]
  );

  const saveGoalAndTarget = useCallback(
    async ({ goal, dailyProteinTarget, dietPreference, age, weightKg, heightCm, activityLevel }) => {
      if (!user) throw new Error("Please sign in to save your protein goal.");

      await saveUserProfile(user.uid, {
        profile: {
          displayName: profile?.displayName || user.displayName || "EatProtein Member",
          location: profile?.location || "India",
          goal: VALID_GOALS.includes(goal) ? goal : "Build Muscle",
          dailyProteinTarget: Math.min(400, Math.max(20, Math.round(Number(dailyProteinTarget) || 90))),
          dietPreference: VALID_DIETS.includes(dietPreference)
            ? dietPreference
            : profile?.dietPreference || "Non-Vegetarian",
        },
        privateInfo: {
          age: Math.min(120, Math.max(1, Number(age || privateInfo?.age || 30))),
          heightCm: Math.min(260, Math.max(40, Number(heightCm || privateInfo?.heightCm || 165))),
          weightKg: Math.min(350, Math.max(5, Number(weightKg || privateInfo?.weightKg || 69))),
          activityLevel: clampStr(activityLevel || privateInfo?.activityLevel || "Moderately Active", 60),
        },
      });
      await refreshProfile();
    },
    [user, profile, privateInfo, refreshProfile]
  );

  const logout = useCallback(async () => {
    await authSignOut();
    setAccount(null);
    showToast("Signed out successfully.", "info");
  }, [showToast]);

  return (
    <ProteinClubAuthContext.Provider
      value={{
        user,
        profile,
        privateInfo,
        isAdmin,
        authLoading: false,
        loading: false,
        signInWithGoogle,
        signInWithPhone,
        saveProfile,
        saveGoalAndTarget,
        refreshProfile,
        logout,
        toast,
        showToast,
        clearToast: () => setToast(null),
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-24 left-4 right-4 z-[9999] flex max-w-sm items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-lg transition-all sm:left-auto sm:bottom-6 sm:right-24 ${
            toast.type === "error"
              ? "border-red-200 bg-red-50 text-red-800"
              : toast.type === "info"
              ? "border-theme-border-strong bg-theme-surface-alt text-theme-primary-deep"
              : "border-theme-primary bg-theme-primary-deep text-white"
          }`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-2 shrink-0 text-xs font-bold opacity-80 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}
    </ProteinClubAuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProteinClubAuth() {
  const context = useContext(ProteinClubAuthContext);
  if (!context) {
    throw new Error("useProteinClubAuth must be used inside ProteinClubAuthProvider");
  }
  return context;
}
