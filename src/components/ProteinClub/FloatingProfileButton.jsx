import { Link, useLocation } from "react-router-dom";
import { useProteinClubAuth } from "../../context/ProteinClubAuthContext";

// The dashboard and every page with the Protein Club sidebar (same routes as
// sidebarLinks in ProteinClubLayout.jsx): the shortcut hides there, as the
// sidebar already links to My Protein Club.
const HIDDEN_PATHS = [
  "/protein-club/my-club",
  "/protein-club/dashboard",
  "/protein-club/communities",
  "/protein-club/explore-communities",
  "/protein-club/community",
  "/protein-club/challenges",
  "/protein-club/21-day-protein-challenge",
  "/protein-club/leaderboard",
  "/protein-club/leaderboard-rewards",
  "/protein-club/rewards",
  "/protein-club/events",
  "/protein-club/resources",
  "/protein-club/orders",
  "/protein-club/checkout",
  // Sign-in, profile form and goal pages.
  "/protein-club/login",
  "/protein-club/register",
  "/protein-club/goal",
];

/**
 * Round profile shortcut under the header's Download App button.
 * Shown only to a signed-in member, and not on the dashboard or sidebar pages;
 * one click opens My Protein Club.
 */
export default function FloatingProfileButton() {
  const { user, profile } = useProteinClubAuth();
  const { pathname } = useLocation();

  if (!user) return null;
  if (HIDDEN_PATHS.some((path) => pathname.startsWith(path))) return null;

  const name = profile?.displayName || user.displayName || "Member";
  const photo = profile?.photoURL || user.photoURL;

  return (
    <div className="pointer-events-none absolute inset-x-0 top-full">
      <div className="mx-auto flex w-full max-w-[1450px] justify-end px-4 pt-3 sm:px-5 lg:px-6 2xl:px-8">
        <Link
          to="/protein-club/my-club"
          aria-label="Open My Protein Club dashboard"
          className="group pointer-events-auto relative flex items-center"
        >
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-xl border border-theme-border bg-white px-3 py-1.5 text-xs font-bold text-protein-dark opacity-0 shadow-lg transition group-hover:opacity-100 sm:block">
            My Protein Club
          </span>

          <span className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-protein-green to-protein-dark p-[3px] shadow-xl transition-transform duration-300 group-hover:scale-110">
            <span className="absolute inset-0 animate-ping rounded-full bg-protein-green opacity-20" />
            {photo ? (
              <img
                src={photo}
                alt={name}
                className="relative h-full w-full rounded-full border-2 border-white object-cover"
              />
            ) : (
              <span className="relative grid h-full w-full place-items-center rounded-full border-2 border-white bg-protein-soft text-lg font-black text-protein-green">
                {name[0]}
              </span>
            )}
            <span className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-theme-sparkle" />
          </span>
        </Link>
      </div>
    </div>
  );
}
