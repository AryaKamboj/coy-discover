
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Compass,
  Home,
  MessageCircle,
  X,
  Sparkles,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

type Profile = {
  id: string;
  name: string;
  age: number;
  photo: string;
  bio: string;
  city: string;
  interests: string;
};

type Match = {
  id: string;
  createdAt: string;
  profile: Profile;
};

type Tab = "Home" | "Discover" | "Matches";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<Tab>("Discover");
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [swipeDirection, setSwipeDirection] =
  useState<"left" | "right">("left");
  const [swiping, setSwiping] = useState(false);
  const [error, setError] = useState("");
  const [newMatch, setNewMatch] = useState<Profile | null>(null);

  const currentProfile = profiles[0];

  // Fetch profiles from our backend
  useEffect(() => {
    async function loadFeed() {
      try {
        const response = await fetch("/feed");
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error("Could not load profiles");
        }

        setProfiles(data.profiles);
      } catch {
        setError("Couldn't load profiles. Please refresh the page.");
      } finally {
        setLoading(false);
      }
    }

    loadFeed();
  }, []);

  // Fetch mutual matches
  useEffect(() => {
    if (activeTab !== "Matches") return;

    async function loadMatches() {
      try {
        const response = await fetch("/matches");
        const data = await response.json();

        if (data.success) {
          setMatches(data.matches);
        }
      } catch {
        setError("Couldn't load your matches.");
      }
    }

    loadMatches();
  }, [activeTab]);

  // Like or pass a profile
  async function handleSwipe(action: "LIKE" | "PASS") {
    if (!currentProfile || swiping) return;

    setSwiping(true);
    setError("");
    setSwipeDirection(action === "LIKE" ? "right" : "left");
    try {
      const response = await fetch("/swipe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          profileId: currentProfile.id,
          action,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Swipe failed");
      }

      // Remove the current profile from the feed
      setProfiles((previous) => previous.slice(1));

      // Display celebration if the like was mutual
      if (data.isMatch && data.match) {
        setNewMatch(data.match);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setSwiping(false);
    }
  }

  const navigation = [
    { name: "Home" as Tab, icon: Home },
    { name: "Discover" as Tab, icon: Compass },
    { name: "Matches" as Tab, icon: Heart },
  ];

  return (
    <main className="min-h-screen bg-white text-[#17131c] pb-24 md:pb-0">
      <div className="flex min-h-screen">

        {/* Desktop sidebar */}
        <aside className="hidden w-64 shrink-0 border-r-2 border-black bg-white p-7 md:flex md:flex-col">
          <div className="mb-14 text-3xl font-black tracking-tight">
            coy<span className="text-[#ff3984]">.</span>
          </div>

          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-gray-400">
            Menu
          </p>

          <nav className="space-y-3">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.name)}
                  className={`flex w-full items-center gap-4 rounded-xl border-2 px-4 py-3 font-bold transition ${
                    active
                      ? "border-black bg-[#e9e0ff] shadow-[3px_3px_0px_#17131c]"
                      : "border-transparent hover:border-black hover:bg-[#fff0f5]"
                  }`}
                >
                  <Icon size={20} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto border-t-2 border-black pt-6">
            <p className="font-bold">Alex</p>
            <p className="text-sm text-gray-500">Your profile</p>
          </div>
        </aside>

        {/* Main area */}
        <section className="mx-auto w-full max-w-6xl px-5 py-7 md:px-10 md:py-10">

          {/* Header */}
          <header className="mb-8 flex items-center justify-between">
            <div>
              <div className="text-2xl font-black tracking-tight md:hidden">
                coy<span className="text-[#ff3984]">.</span>
              </div>

              <p className="mt-2 text-sm text-gray-500">
                {activeTab === "Discover"
                  ? "A little curiosity goes a long way."
                  : activeTab === "Matches"
                  ? "People who like you back."
                  : "Your space on Coy."}
              </p>

              <h1 className="mt-1 text-3xl font-black md:text-4xl">
                {activeTab === "Discover"
                  ? "Discover people"
                  : activeTab === "Matches"
                  ? "Your matches"
                  : "Hey, Alex!"}
              </h1>
            </div>

            <div className="hidden items-center gap-2 rounded-full border-2 border-black bg-[#e9e0ff] px-4 py-2 text-sm font-bold sm:flex">
              <Sparkles size={16} />
              Find your people
            </div>
          </header>

          {/* Error message */}
          {error && (
            <div className="mb-5 rounded-xl border-2 border-black bg-[#ffe5ec] p-4 text-sm font-semibold">
              {error}
            </div>
          )}

          {/* DISCOVER */}
          {activeTab === "Discover" && (
            <div className="mx-auto max-w-xl">

              <div className="mb-5 flex items-center justify-between">
                <p className="font-bold">Your next connection</p>
                <span className="rounded-full bg-[#e9e0ff] px-3 py-1 text-xs font-bold">
                  <Sparkles size={13} className="mr-1 inline" />
                  For you
                </span>
              </div>

              {loading ? (
                <div className="rounded-3xl border-2 border-black bg-[#e9e0ff] p-16 text-center shadow-[5px_5px_0px_#17131c]">
                  <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-[#ff3984] border-t-transparent" />
                  <p className="font-bold">Finding your people...</p>
                </div>
              ) : currentProfile ? (
                
<AnimatePresence mode="wait" custom={swipeDirection}>
  <motion.div
    key={currentProfile.id}
    custom={swipeDirection}
    variants={{
      initial: {
        opacity: 0,
        x: 60,
        rotate: 3,
      },
      animate: {
        opacity: 1,
        x: 0,
        rotate: 0,
      },
      exit: (direction: "left" | "right") => ({
        opacity: 0,
        x: direction === "right" ? 500 : -500,
        rotate: direction === "right" ? 12 : -12,
        transition: { duration: 0.3 },
      }),
    }}
    initial="initial"
    animate="animate"
    exit="exit"
    drag="x"
    dragConstraints={{ left: 0, right: 0 }}
    dragElastic={0.7}
    onDragEnd={(_, info) => {
      if (info.offset.x > 100) {
        handleSwipe("LIKE");
      } else if (info.offset.x < -100) {
        handleSwipe("PASS");
      }
    }}
    className="overflow-hidden rounded-3xl border-2 border-black bg-white shadow-[6px_6px_0px_#17131c]"
  >
    <div className="relative h-[390px] bg-[#e9e0ff] sm:h-[460px]">
      <img
        src={currentProfile.photo}
        alt={currentProfile.name}
        className="h-full w-full object-cover"
      />

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 pt-24 text-white">
        <h2 className="text-3xl font-black">
          {currentProfile.name}, {currentProfile.age}
        </h2>
        <p className="mt-1 font-medium">
          {currentProfile.city}
        </p>
      </div>
    </div>

    <div className="p-6">
      <p className="text-sm leading-6 text-gray-600">
        {currentProfile.bio}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {currentProfile.interests
          .split(",")
          .map((interest) => (
            <span
              key={interest}
              className="rounded-full border border-black bg-[#e9e0ff] px-3 py-1.5 text-xs font-bold"
            >
              {interest.trim()}
            </span>
          ))}
      </div>

      <p className="mt-5 text-center text-xs text-gray-400">
        Swipe right to like · Swipe left to pass
      </p>

      <div className="mt-5 flex items-center justify-center gap-7">
        <button
          disabled={swiping}
          onClick={() => handleSwipe("PASS")}
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-black bg-white shadow-[3px_3px_0px_#17131c] transition hover:-translate-y-1 hover:bg-[#e9e0ff] disabled:opacity-50"
          aria-label="Pass"
        >
          <X size={25} />
        </button>

        <button
          disabled={swiping}
          onClick={() => handleSwipe("LIKE")}
          className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-black bg-[#ff3984] text-white shadow-[3px_3px_0px_#17131c] transition hover:-translate-y-1 hover:bg-[#ed2671] disabled:opacity-50"
          aria-label="Like"
        >
          <Heart size={27} fill="white" />
        </button>
      </div>
    </div>
  </motion.div>
</AnimatePresence>

              ) : (
                <div className="rounded-3xl border-2 border-black bg-[#e9e0ff] p-12 text-center shadow-[5px_5px_0px_#17131c]">
                  <Heart size={42} className="mx-auto text-[#ff3984]" />
                  <h2 className="mt-5 text-2xl font-black">
                    You're all caught up!
                  </h2>
                  <p className="mt-2 text-sm text-gray-600">
                    You've discovered everyone for now. Come back later for
                    more connections.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* HOME */}
          {activeTab === "Home" && (
            <div className="rounded-3xl border-2 border-black bg-[#e9e0ff] p-8 shadow-[5px_5px_0px_#17131c]">
              <Sparkles size={35} />
              <h2 className="mt-5 text-3xl font-black">
                Find your people.
              </h2>
              <p className="mt-3 max-w-md text-gray-600">
                Discover new profiles, make connections and see where things
                go.
              </p>
              <button
                onClick={() => setActiveTab("Discover")}
                className="mt-7 rounded-full border-2 border-black bg-[#ff3984] px-7 py-3 font-bold shadow-[3px_3px_0px_#17131c] transition hover:-translate-y-1"
              >
                Start discovering <ArrowRight className="ml-2 inline" size={17} />
              </button>
            </div>
          )}

          {/* MATCHES */}
          {activeTab === "Matches" && (
            <div className="space-y-4">
              {matches.length === 0 ? (
                <div className="rounded-3xl border-2 border-black bg-[#e9e0ff] p-12 text-center shadow-[5px_5px_0px_#17131c]">
                  <Heart size={42} className="mx-auto text-[#ff3984]" />
                  <h2 className="mt-5 text-2xl font-black">
                    No matches yet
                  </h2>
                  <p className="mt-2 text-sm text-gray-600">
                    When someone you like likes you back, you'll find them here.
                  </p>
                  <button
                    onClick={() => setActiveTab("Discover")}
                    className="mt-6 rounded-full border-2 border-black bg-[#ff3984] px-6 py-3 font-bold shadow-[3px_3px_0px_#17131c]"
                  >
                    Discover people
                  </button>
                </div>
              ) : (
                matches.map((match) => (
                  <div
                    key={match.id}
                    className="flex items-center gap-4 rounded-2xl border-2 border-black bg-white p-4 shadow-[3px_3px_0px_#17131c]"
                  >
                    <img
                      src={match.profile.photo}
                      alt={match.profile.name}
                      className="h-16 w-16 rounded-full border-2 border-black object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-black">
                        {match.profile.name}, {match.profile.age}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {match.profile.city}
                      </p>
                    </div>
                    <Heart size={23} fill="#ff3984" color="#ff3984" />
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      </div>

      {/* Mobile bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 flex justify-around border-t-2 border-black bg-white px-3 py-3 md:hidden">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.name;

          return (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex min-w-20 flex-col items-center gap-1 rounded-xl px-4 py-1 text-xs font-bold ${
                active ? "text-black" : "text-gray-500"
              }`}
            >
              <span
                className={`rounded-full p-2 ${
                  active ? "bg-[#ff3984] ring-2 ring-black" : ""
                }`}
              >
                <Icon size={21} />
              </span>
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Match celebration */}
      <AnimatePresence>
        {newMatch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5"
          >
            <motion.div
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7 }}
              className="w-full max-w-sm rounded-3xl border-2 border-black bg-[#e9e0ff] p-8 text-center shadow-[7px_7px_0px_#17131c]"
            >
              <Sparkles size={38} className="mx-auto text-[#ff3984]" />
              <h2 className="mt-4 text-4xl font-black">It's a match!</h2>
              <p className="mt-2 text-gray-600">
                You and {newMatch.name} like each other.
              </p>
              <img
                src={newMatch.photo}
                alt={newMatch.name}
                className="mx-auto mt-6 h-28 w-28 rounded-full border-2 border-black object-cover"
              />
              <button
                onClick={() => {
                  setNewMatch(null);
                  setActiveTab("Matches");
                }}
                className="mt-7 w-full rounded-full border-2 border-black bg-[#ff3984] px-6 py-3 font-bold shadow-[3px_3px_0px_#17131c]"
              >
                See your matches
              </button>
              <button
                onClick={() => setNewMatch(null)}
                className="mt-4 text-sm font-semibold text-gray-500"
              >
                Keep discovering
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
