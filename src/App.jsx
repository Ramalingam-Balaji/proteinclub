import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import { Suspense, useState } from "react";
import Home from "./pages/Home";
import WebsiteLoader from "./components/WebsiteLoader";
import lazyWithRetry from "./utils/lazyWithRetry";

// Other pages are downloaded only when they are opened, so the first load of
// the site stays small (the registration form also pulls in the map libraries).
const Franchise = lazyWithRetry(() => import("./pages/Franchise"));
const FoodStores = lazyWithRetry(() => import("./pages/FoodStores"));
const CategoryStores = lazyWithRetry(() => import("./pages/CategoryStores"));
const Contact = lazyWithRetry(() => import("./pages/Contact"));
const Store = lazyWithRetry(() => import("./pages/Store"));
const StoreRegistrationForm = lazyWithRetry(() => import("./pages/StoreRegistrationForm"));
const StoreDetails = lazyWithRetry(() => import("./pages/StoreDetails"));
const Terms = lazyWithRetry(() => import("./pages/Terms"));
const Privacy = lazyWithRetry(() => import("./pages/Privacy"));
const FoodSafety = lazyWithRetry(() => import("./pages/FoodSafety"));
const SellerTerms = lazyWithRetry(() => import("./pages/SellerTerms"));
const Shipping = lazyWithRetry(() => import("./pages/Shipping"));
const Refund = lazyWithRetry(() => import("./pages/Refund"));
const Grievance = lazyWithRetry(() => import("./pages/Grievance"));
const SellerPrivacy = lazyWithRetry(() => import("./pages/SellerPrivacy"));
const SellerMarketingConsent = lazyWithRetry(() => import("./pages/SellerMarketingConsent"));

// Protein Club module (main page + sub pages in pages/ProteinClub/)
const ProteinClub = lazyWithRetry(() => import("./pages/ProteinClub.jsx"));
const ProteinClubAuth = lazyWithRetry(() => import("./pages/ProteinClub/ProteinClubAuth"));
const ProteinGoal = lazyWithRetry(() => import("./pages/ProteinClub/ProteinGoal"));
const ExploreCommunities = lazyWithRetry(() => import("./pages/ProteinClub/ExploreCommunities"));
const CommunityDetails = lazyWithRetry(() => import("./pages/ProteinClub/CommunityDetails"));
const ProteinChallenge = lazyWithRetry(() => import("./pages/ProteinClub/ProteinChallenge"));
const LeaderboardRewards = lazyWithRetry(() => import("./pages/ProteinClub/LeaderboardRewards"));
const EventsResources = lazyWithRetry(() => import("./pages/ProteinClub/EventsResources"));
const MyProteinClub = lazyWithRetry(() => import("./pages/ProteinClub/MyProteinClub"));
const ProteinClubDashboard = lazyWithRetry(() => import("./pages/ProteinClub/ProteinClubDashboard"));
const SuggestCommunity = lazyWithRetry(() => import("./pages/ProteinClub/SuggestCommunity"));
const ProteinLeaderApplication = lazyWithRetry(() => import("./pages/ProteinClub/ProteinLeaderApplication"));
const FamilyHealthGame = lazyWithRetry(() => import("./pages/ProteinClub/FamilyHealthGame"));
const KitCheckout = lazyWithRetry(() => import("./pages/ProteinClub/KitCheckout"));
const KitOrderList = lazyWithRetry(() => import("./pages/ProteinClub/KitOrders").then((m) => ({ default: m.KitOrderList })));
const KitOrderDetail = lazyWithRetry(() => import("./pages/ProteinClub/KitOrders").then((m) => ({ default: m.KitOrderDetail })));

function PageFallback() {
  return (
    <div className="flex min-h-[calc(60vh/var(--app-zoom,1))] items-center justify-center" aria-busy="true">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-theme-primary/20 border-t-theme-primary" />
    </div>
  );
}

// Policy pages are opened directly from the mobile app, so they skip the logo
// animation and show the page straight away.
const POLICY_PATHS = [
  "/terms",
  "/privacy",
  "/food-safety",
  "/seller-terms",
  "/shipping",
  "/refund",
  "/grievance",
  "/seller-privacy",
  "/seller-marketing-consent",
];

// Removes stray characters a copied or mistyped link can carry at the end,
// e.g. "/shipping'" or "/shipping%22/" -> "/shipping".
function cleanPath(pathname) {
  let cleaned = pathname;
  let previous;
  do {
    previous = cleaned;
    cleaned = cleaned
      .replace(/(?:%27|%22|%60|['"`\s]|%20)+$/i, "")
      .replace(/\/+$/, "");
  } while (cleaned !== previous);
  return (cleaned || "/").toLowerCase();
}

const isPolicyPath = (pathname) => POLICY_PATHS.includes(cleanPath(pathname));

// Unknown address: fix a link with stray characters, otherwise say the page
// was not found instead of showing an empty page.
function UnknownRoute() {
  const location = useLocation();
  const cleaned = cleanPath(location.pathname);

  if (cleaned !== location.pathname) {
    return (
      <Navigate
        to={{ pathname: cleaned, search: location.search, hash: location.hash }}
        replace
      />
    );
  }

  return (
    <div className="flex min-h-[calc(60vh/var(--app-zoom,1))] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-2xl font-bold text-theme-ink">Page not found</h1>
      <p className="mt-2 text-theme-ink/70">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-xl bg-theme-accent px-5 py-2.5 font-semibold text-white"
      >
        Go to Home
      </Link>
    </div>
  );
}

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
//import ScrollToTop from "./components/ScrollToTop";
import WhatsAppSupport from "./components/WhatsAppSupport";
import ProtectedRoute from "./components/ProteinClub/ProtectedRoute";
import { ProteinClubAuthProvider } from "./context/ProteinClubAuthContext";

  export default function AppRoutes() {
  // Show the logo animation only when the site is not opened on a policy page.
  const [isLoading, setIsLoading] = useState(
    () => !isPolicyPath(window.location.pathname)
  );

  return (
    <ProteinClubAuthProvider>
    <div className="flex min-h-screen w-full min-w-0 flex-col bg-white">
      {/* Website Loader */}
      {isLoading && (
        <WebsiteLoader onComplete={() => setIsLoading(false)} />
      )}
      <ScrollManager />
      

      <Navbar />

      <main className="w-full min-w-0 flex-1">
        <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/food-stores" element={<FoodStores />} />
          <Route path="/food-stores/:category" element={<CategoryStores />} />

          <Route
            path="/food-stores/:categorySlug/:storeName"
            element={<StoreDetails />}
          />

          <Route path="/store-registration" element={<Store />} />
          <Route path="/store-registration/form" element={<StoreRegistrationForm />} />
          <Route path="/franchise" element={<Franchise />} />
          <Route path="/contact" element={<Contact />} />

          {/* Protein Club */}
          <Route path="/protein-club" element={<ProteinClub />} />
          <Route path="/protein-club/login" element={<ProteinClubAuth />} />
          <Route path="/protein-club/register" element={<ProteinClubAuth />} />
          <Route path="/protein-club/goal" element={<ProteinGoal />} />
          <Route path="/protein-club/communities" element={<ExploreCommunities />} />
          <Route path="/protein-club/explore-communities" element={<ExploreCommunities />} />
          <Route path="/protein-club/community/:slug" element={<CommunityDetails />} />
          <Route path="/protein-club/challenges" element={<ProteinChallenge />} />
          <Route path="/protein-club/21-day-protein-challenge" element={<ProteinChallenge />} />
          <Route path="/protein-club/leaderboard" element={<LeaderboardRewards defaultTab="leaderboard" />} />
          <Route path="/protein-club/rewards" element={<LeaderboardRewards defaultTab="rewards" />} />
          <Route path="/protein-club/leaderboard-rewards" element={<LeaderboardRewards defaultTab="leaderboard" />} />
          <Route path="/protein-club/events" element={<EventsResources mode="events" />} />
          <Route path="/protein-club/resources" element={<EventsResources mode="resources" />} />
          <Route path="/protein-club/my-club" element={<MyProteinClub />} />
          <Route
            path="/protein-club/dashboard"
            element={
              <ProtectedRoute>
                <ProteinClubDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/protein-club/suggest-community" element={<SuggestCommunity />} />
          <Route path="/protein-club/leader-application" element={<ProteinLeaderApplication />} />
          <Route path="/protein-club/family-game" element={<FamilyHealthGame />} />
          <Route path="/protein-club/checkout/family-kit" element={<KitCheckout />} />
          <Route path="/protein-club/orders" element={<KitOrderList />} />
          <Route path="/protein-club/orders/:orderId" element={<KitOrderDetail />} />
          {/* Club pages link here; the calculator lives on the Home page */}
          <Route
            path="/protein-calculator"
            element={<Navigate to="/" replace state={{ scrollTo: "protein-calculator" }} />}
          />

          {/* Legal pages */}
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/food-safety" element={<FoodSafety />} />
          <Route path="/seller-terms" element={<SellerTerms />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/refund" element={<Refund />} />
          <Route path="/grievance" element={<Grievance />} />
          <Route path="/seller-privacy" element={<SellerPrivacy />} />
          <Route path="/seller-marketing-consent" element={<SellerMarketingConsent />} />

          <Route path="*" element={<UnknownRoute />} />
        </Routes>
        </Suspense>
      </main>

      <Footer />
     <WhatsAppSupport isLoading={isLoading} />
    </div>
    </ProteinClubAuthProvider>
  );
}
