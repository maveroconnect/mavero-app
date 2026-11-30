import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Droplet,
  Zap,
  Sparkles,
  Snowflake,
  Hammer,
  Palette,
  Home,
  ShieldCheck,
  MapPin,
  Bell,
  Search,
  XCircle,
  ArrowRight,
  Grid2x2,
  PlusCircle,
  Fan,
  Bug,
  Truck,
  KeyRound,
  Wrench,
  Trees,
  Layers,
  Tv,
  Lock,
  Refrigerator,
  PaintRoller,
  Sofa,
  Building2,
  X,
  Loader2,
} from "lucide-react";
import localforage from "localforage";

import API_URL from "../components/BackendUrl.jsx"; // ✅ reuse your existing URL config

/* ---------------------------------------------------------------------------
 * BROAD CATEGORIES — "What do you need?"
 * ------------------------------------------------------------------------- */
const categories = [
  { title: "Plumbing", icon: Droplet, category: "plumbing" },
  { title: "Electrical", icon: Zap, category: "electrician" },
  { title: "Cleaning", icon: Sparkles, category: "cleaning" },
  { title: "AC & Cooling", icon: Snowflake, category: "ac-repair" },
  { title: "Carpentry", icon: Hammer, category: "carpentry" },
  { title: "Painting", icon: PaintRoller, category: "painting" },
];

/* ---------------------------------------------------------------------------
 * ALL CATEGORIES — used in "More" modal
 * ------------------------------------------------------------------------- */
const allCategories = [
  ...categories,
  {
    title: "Appliance Repair",
    icon: Refrigerator,
    category: "appliance-repair",
  },
  { title: "Pest Control", icon: Bug, category: "pest-control" },
  { title: "Moving & Hauling", icon: Truck, category: "moving" },
  { title: "Locksmith", icon: KeyRound, category: "locksmith" },
  { title: "Handyman", icon: Wrench, category: "handyman" },
  { title: "Landscaping", icon: Trees, category: "landscaping" },
  { title: "Roofing", icon: Layers, category: "roofing" },
  { title: "TV & Mounting", icon: Tv, category: "tv-mounting" },
  { title: "Security", icon: Lock, category: "security" },
  { title: "Furniture Assembly", icon: Sofa, category: "furniture-assembly" },
  { title: "Fumigation", icon: Fan, category: "fumigation" },
  { title: "Office Setup", icon: Building2, category: "office-setup" },
];

/* ---------------------------------------------------------------------------
 * POPULAR SERVICES — distinct from categories
 * ------------------------------------------------------------------------- */
const popularServices = [
  {
    id: "p1",
    title: "Leak & Pipe Repair",
    category: "plumbing",
    icon: Droplet,
    description: "Stop leaks, unblock pipes, and fix faulty taps or toilets.",
  },
  {
    id: "p2",
    title: "Socket & Wiring Fix",
    category: "electrician",
    icon: Zap,
    description: "Faulty sockets, tripping breakers, and safe rewiring.",
  },
  {
    id: "p3",
    title: "Deep House Cleaning",
    category: "cleaning",
    icon: Sparkles,
    description: "Top-to-bottom deep clean for homes and apartments.",
  },
  {
    id: "p4",
    title: "AC Servicing",
    category: "ac-repair",
    icon: Snowflake,
    description: "AC gas refill, servicing, and general maintenance.",
  },
  {
    id: "p5",
    title: "Furniture Assembly",
    category: "furniture-assembly",
    icon: Sofa,
    description: "Beds, wardrobes, cabinets and IKEA-style furniture.",
  },
  {
    id: "p6",
    title: "TV Wall Mounting",
    category: "tv-mounting",
    icon: Tv,
    description: "Secure wall mounting and cable tidy-up for TVs.",
  },
  {
    id: "p7",
    title: "Door Lock Change",
    category: "locksmith",
    icon: KeyRound,
    description: "Replace locks, fix jammed doors, and key duplication.",
  },
  {
    id: "p8",
    title: "Pest Fumigation",
    category: "pest-control",
    icon: Bug,
    description: "Safe fumigation for roaches, rodents, and insects.",
  },
];

const ads = [
  {
    id: "1",
    title: "Need help around the house?",
    subtitle: "Book trusted professionals with Mavero.",
    icon: Home,
  },
  {
    id: "2",
    title: "Your home, handled.",
    subtitle: "From plumbing to cleaning, book in a few taps.",
    icon: ShieldCheck,
  },
  {
    id: "3",
    title: "Professional help when you need it.",
    subtitle: "Tell us what you need and let Mavero connect you.",
    icon: Zap,
  },
];

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

export default function HomeScreen({ user: propUser }) {
  const navigate = useNavigate();

  // ✅ User now comes from the backend (unless a prop is passed in)
  const [user, setUser] = useState(propUser || null);
  const [userLoading, setUserLoading] = useState(!propUser);
  const [userError, setUserError] = useState("");

  const [search, setSearch] = useState("");
  const [showMore, setShowMore] = useState(false);
  const greeting = getGreeting();

  /* ---------------------------------------------------------------------
   * Fetch the logged-in user from the backend on mount.
   * Skips the request if the parent already passed a `user` prop.
   * ------------------------------------------------------------------- */
  useEffect(() => {
    if (propUser) return; // parent already provided user — no fetch

    let cancelled = false;
    const fetchUser = async () => {
      setUserLoading(true);
      setUserError("");
      try {
        const token = await localforage.getItem("mavero_token");
        const res = await axios.get(`${API_URL}/getUser`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const user = res.data?.user || res.data;

        if (cancelled) return;

        // Accept either { user: {...} } or the raw user object
        const fetched = res.data?.user || res.data || null;
        setUser(fetched);
      } catch (err) {
        if (cancelled) return;
        const message =
          err?.response?.data?.message || err?.message || "Failed to load user";
        setUserError(message);
        // If unauthenticated → send to login
        if (err?.response?.status === 401) {
          navigate("/login", { replace: true });
        }
      } finally {
        if (!cancelled) setUserLoading(false);
      }
    };

    fetchUser();
    return () => {
      cancelled = true;
    };
  }, [propUser, navigate]);

  const latestLocation =
    user?.orders?.length > 0
      ? user.orders[user.orders.length - 1].location
      : "Your location";

  const filteredServices = useMemo(() => {
    if (!search.trim()) return popularServices;
    const q = search.toLowerCase();
    return popularServices.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q),
    );
  }, [search]);

  const filteredCategories = useMemo(() => {
    if (!search.trim()) return categories;
    const q = search.toLowerCase();
    return categories.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q),
    );
  }, [search]);

  /* ---------------------------------------------------------------------
   * openBooking — serializable state only (no icon, no functions)
   * ------------------------------------------------------------------- */
  const openBooking = (service) => {
    const serializable = {
      id: service?.id,
      title: service?.title,
      category: service?.category,
      description: service?.description,
    };

    navigate("/create", {
      state: {
        service: serializable,
        user: {
          _id: user?._id,
          id: user?.id,
          firstname: user?.firstname,
          lastname: user?.lastname,
        },
        prefilled: {
          type: service?.title || "",
          description: "",
          location: latestLocation !== "Your location" ? latestLocation : "",
        },
      },
    });
  };

  const openCustomOrder = () => {
    navigate("/create", {
      state: {
        service: { title: "", category: "other", description: "" },
        user: {
          _id: user?._id,
          id: user?.id,
          firstname: user?.firstname,
          lastname: user?.lastname,
        },
        prefilled: {
          type: "",
          description: "",
          location: latestLocation !== "Your location" ? latestLocation : "",
        },
      },
    });
  };

  const categoryToService = (item) => ({
    id: item.category,
    title: item.title,
    category: item.category,
    icon: item.icon,
    description: `Professional ${item.title.toLowerCase()} services.`,
  });

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F8FAFC] lg:py-10">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 bg-white lg:bg-transparent min-h-screen lg:min-h-0 text-[#1E1E1E]">
        {/* Header & Search Bar Row */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-6 md:mb-8">
          <header className="flex justify-between items-start lg:items-center flex-1 min-w-0">
            <div className="flex-1 min-w-0 pr-3">
              <p className="text-sm md:text-[15px] text-[#777777] mb-0.5">
                {greeting},
              </p>

              {/* ✅ Loading skeleton for name */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E1E] mb-1.5 truncate">
                {userLoading ? (
                  <span className="inline-block h-7 w-32 bg-[#EEF5FB] rounded-md animate-pulse align-middle" />
                ) : (
                  user?.firstname || "there"
                )}
              </h1>

              <div className="flex items-center max-w-full">
                <MapPin size={15} className="text-[#1B4F8B] shrink-0" />
                <span className="ml-1.5 text-xs md:text-sm text-[#777777] truncate">
                  {userLoading
                    ? "Loading location..."
                    : userError
                      ? "Location unavailable"
                      : latestLocation}
                </span>
              </div>

              {/* ✅ Small inline error (non-blocking) */}
              {userError && !userLoading && (
                <p className="text-[11px] text-red-500 mt-1">{userError}</p>
              )}
            </div>

            <button
              aria-label="Notifications"
              className="lg:hidden relative w-11 h-11 rounded-full bg-[#EEF5FB] flex justify-center items-center hover:bg-[#dcebf8] transition shrink-0 cursor-pointer"
            >
              <Bell size={22} className="text-[#1B4F8B]" />
              <span className="absolute w-2 h-2 rounded-full bg-[#D4AF37] top-2.5 right-2.5" />
            </button>
          </header>

          <div className="flex items-center gap-3 w-full lg:w-auto lg:min-w-[380px]">
            <div className="flex-1 h-12 md:h-[54px] rounded-2xl bg-[#F7F8FA] lg:bg-white border border-[#E8E8E8] focus-within:border-[#1B4F8B] transition-colors flex items-center px-4 shadow-2xs">
              <Search size={20} className="text-[#888888] shrink-0" />
              <input
                type="text"
                className="flex-1 min-w-0 h-full ml-2.5 bg-transparent text-sm text-[#1E1E1E] placeholder:text-[#999999] focus:outline-none"
                placeholder="What service do you need?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search.length > 0 && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="cursor-pointer shrink-0"
                >
                  <XCircle
                    size={19}
                    className="text-[#AAAAAA] hover:text-[#777777]"
                  />
                </button>
              )}
            </div>

            <button
              aria-label="Notifications"
              className="hidden lg:flex relative w-[54px] h-[54px] rounded-2xl bg-white border border-[#E8E8E8] justify-center items-center hover:bg-[#EEF5FB] transition shrink-0 cursor-pointer shadow-2xs"
            >
              <Bell size={22} className="text-[#1B4F8B]" />
              <span className="absolute w-2.5 h-2.5 rounded-full bg-[#D4AF37] top-3.5 right-3.5" />
            </button>
          </div>
        </div>

        {/* Promo Banners */}
        <section className="mb-8 w-full">
          <div className="w-full flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scrollbar-none pb-2 lg:pb-0 gap-3.5 md:gap-4">
            {ads.map((ad) => {
              const AdIcon = ad.icon;
              return (
                <div
                  key={ad.id}
                  className="snap-start shrink-0 w-[86%] sm:w-[340px] lg:w-auto min-h-[164px] rounded-2xl bg-[#1B4F8B] p-4 sm:p-5 flex items-center justify-between overflow-hidden text-white shadow-sm"
                >
                  <div className="flex-1 min-w-0 pr-3 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center mb-2">
                        <Zap
                          size={12}
                          className="text-[#D4AF37] fill-[#D4AF37] shrink-0"
                        />
                        <span className="ml-1.5 text-[10px] font-extrabold tracking-widest">
                          MAVERO
                        </span>
                      </div>
                      <h2 className="text-base sm:text-lg md:text-xl leading-snug font-extrabold mb-1.5">
                        {ad.title}
                      </h2>
                      <p className="text-xs text-[#DDEAF5] leading-relaxed">
                        {ad.subtitle}
                      </p>
                    </div>

                    <button
                      onClick={() => navigate("/history")}
                      className="self-start mt-4 bg-white text-[#1B4F8B] rounded-xl px-3.5 py-2 flex items-center font-extrabold text-[11px] shadow-xs hover:bg-[#F0F6FC] transition cursor-pointer"
                    >
                      <span className="mr-1">View activity</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="w-14 sm:w-16 xl:w-20 flex justify-center items-center opacity-90 shrink-0">
                    <AdIcon className="w-12 h-12 sm:w-14 sm:h-14 xl:w-16 xl:h-16 text-white" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Categories Section */}
        <section className="mb-8 w-full">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base md:text-lg font-extrabold text-[#1E1E1E]">
              What do you need?
            </h2>
            {search && (
              <button
                onClick={() => setSearch("")}
                className="text-xs font-bold text-[#1B4F8B] hover:underline cursor-pointer"
              >
                Reset filter
              </button>
            )}
          </div>

          <div className="w-full flex md:grid md:grid-cols-7 overflow-x-auto md:overflow-visible scrollbar-none pb-2 md:pb-0 gap-3 md:gap-4">
            {filteredCategories.map((item) => {
              const CatIcon = item.icon;
              return (
                <button
                  key={item.category}
                  onClick={() => openBooking(categoryToService(item))}
                  className="w-[78px] md:w-auto flex flex-col items-center shrink-0 p-2 md:p-3.5 rounded-2xl md:bg-white md:border md:border-[#EAEAEA] md:hover:border-[#1B4F8B]/40 md:hover:shadow-xs transition group cursor-pointer"
                >
                  <div className="w-14 h-14 md:w-12 md:h-12 rounded-2xl bg-[#EEF5FB] group-hover:bg-[#1B4F8B] flex justify-center items-center mb-2 transition-colors">
                    <CatIcon
                      size={24}
                      className="text-[#1B4F8B] group-hover:text-white transition-colors"
                    />
                  </div>
                  <span className="text-[11px] md:text-xs text-[#1E1E1E] text-center font-bold">
                    {item.title}
                  </span>
                </button>
              );
            })}

            <button
              onClick={() => setShowMore(true)}
              className="w-[78px] md:w-auto flex flex-col items-center shrink-0 p-2 md:p-3.5 rounded-2xl md:bg-white md:border md:border-[#EAEAEA] md:hover:border-[#1B4F8B]/40 md:hover:shadow-xs transition group cursor-pointer"
            >
              <div className="w-14 h-14 md:w-12 md:h-12 rounded-2xl bg-[#FFF8E5] group-hover:bg-[#D4AF37] flex justify-center items-center mb-2 transition-colors">
                <Grid2x2
                  size={24}
                  className="text-[#D4AF37] group-hover:text-white transition-colors"
                />
              </div>
              <span className="text-[11px] md:text-xs text-[#1E1E1E] text-center font-bold">
                More
              </span>
            </button>
          </div>
        </section>

        {/* Popular Services Section */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base md:text-lg font-extrabold text-[#1E1E1E]">
              Popular services
            </h2>
            <span className="text-xs text-[#777777] font-medium">
              {filteredServices.length}{" "}
              {filteredServices.length === 1 ? "service" : "services"}
            </span>
          </div>

          {filteredServices.length === 0 ? (
            <div className="text-center py-12 px-4 bg-white rounded-2xl border border-[#EAEAEA]">
              <p className="text-sm font-bold text-[#1E1E1E] mb-1">
                No services found for "{search}"
              </p>
              <p className="text-xs text-[#777777] mb-4">
                Try a different keyword, or create a custom order below.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <button
                  onClick={() => setSearch("")}
                  className="text-xs font-extrabold text-[#1B4F8B] bg-[#EEF5FB] hover:bg-[#dcebf8] px-4 py-2 rounded-xl transition cursor-pointer"
                >
                  Clear search
                </button>
                <button
                  onClick={openCustomOrder}
                  className="text-xs font-extrabold text-white bg-[#1B4F8B] hover:bg-[#15406f] px-4 py-2 rounded-xl transition cursor-pointer"
                >
                  Create custom order
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-4">
              {filteredServices.map((service) => {
                const ServiceIcon = service.icon;
                return (
                  <div
                    key={service.id}
                    onClick={() => openBooking(service)}
                    className="rounded-2xl bg-white border border-[#EAEAEA] p-4 md:p-5 flex flex-col justify-between cursor-pointer hover:shadow-md hover:border-[#1B4F8B]/30 transition-all group"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-3.5">
                        <div className="w-12 h-12 rounded-2xl bg-[#EEF5FB] group-hover:bg-[#1B4F8B] flex justify-center items-center transition-colors">
                          <ServiceIcon
                            size={25}
                            className="text-[#1B4F8B] group-hover:text-white transition-colors"
                          />
                        </div>
                        <div className="w-8 h-8 rounded-full bg-[#F7F8FA] group-hover:bg-[#EEF5FB] flex justify-center items-center transition-colors">
                          <ArrowRight
                            size={16}
                            className="text-[#1B4F8B] group-hover:translate-x-0.5 transition-transform"
                          />
                        </div>
                      </div>

                      <h3 className="text-sm md:text-[15px] font-extrabold text-[#1E1E1E] mb-1.5">
                        {service.title}
                      </h3>
                      <p className="text-[11px] md:text-xs leading-relaxed text-[#777777] line-clamp-2 mb-3">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* "Not listed?" card */}
              <div
                onClick={openCustomOrder}
                className="rounded-2xl bg-gradient-to-br from-[#EEF5FB] to-white border border-dashed border-[#1B4F8B]/30 p-4 md:p-5 flex flex-col justify-between cursor-pointer hover:shadow-md hover:border-[#1B4F8B]/60 transition-all group"
              >
                <div>
                  <div className="flex justify-between items-start mb-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-[#1B4F8B] flex justify-center items-center transition-colors border border-[#1B4F8B]/15">
                      <PlusCircle
                        size={25}
                        className="text-[#1B4F8B] group-hover:text-white transition-colors"
                      />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white group-hover:bg-[#EEF5FB] flex justify-center items-center transition-colors">
                      <ArrowRight
                        size={16}
                        className="text-[#1B4F8B] group-hover:translate-x-0.5 transition-transform"
                      />
                    </div>
                  </div>

                  <h3 className="text-sm md:text-[15px] font-extrabold text-[#1E1E1E] mb-1.5">
                    Not listed?
                  </h3>
                  <p className="text-[11px] md:text-xs leading-relaxed text-[#777777] line-clamp-2 mb-3">
                    Tell us what you need — we'll match you with the right pro.
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* "More services" modal */}
      {showMore && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setShowMore(false)}
        >
          <div
            className="w-full sm:max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl shadow-xl max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#EAEAEA]">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#1E1E1E]">
                  All services
                </h3>
                <p className="text-xs text-[#777777] mt-0.5">
                  Pick a category or create a custom order.
                </p>
              </div>
              <button
                onClick={() => setShowMore(false)}
                className="w-9 h-9 rounded-full bg-[#F7F8FA] hover:bg-[#EEF5FB] flex items-center justify-center text-[#777777] hover:text-[#1B4F8B] transition cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="overflow-y-auto px-4 sm:px-6 py-4">
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {allCategories.map((item) => {
                  const CatIcon = item.icon;
                  return (
                    <button
                      key={item.category}
                      onClick={() => {
                        setShowMore(false);
                        openBooking(categoryToService(item));
                      }}
                      className="flex flex-col items-center p-3 rounded-2xl bg-[#F7F8FA] hover:bg-[#EEF5FB] border border-transparent hover:border-[#1B4F8B]/30 transition group cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-[#1B4F8B] flex justify-center items-center mb-2 transition-colors border border-[#EAEAEA]">
                        <CatIcon
                          size={22}
                          className="text-[#1B4F8B] group-hover:text-white transition-colors"
                        />
                      </div>
                      <span className="text-[11px] text-[#1E1E1E] text-center font-bold leading-tight">
                        {item.title}
                      </span>
                    </button>
                  );
                })}

                <button
                  onClick={() => {
                    setShowMore(false);
                    openCustomOrder();
                  }}
                  className="flex flex-col items-center p-3 rounded-2xl bg-gradient-to-br from-[#FFF8E5] to-white border border-dashed border-[#D4AF37]/50 hover:border-[#D4AF37] transition group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-[#D4AF37] flex justify-center items-center mb-2 transition-colors border border-[#D4AF37]/30">
                    <PlusCircle
                      size={22}
                      className="text-[#D4AF37] group-hover:text-white transition-colors"
                    />
                  </div>
                  <span className="text-[11px] text-[#1E1E1E] text-center font-bold leading-tight">
                    Not listed?
                  </span>
                </button>
              </div>
            </div>

            <div className="px-5 sm:px-6 py-4 border-t border-[#EAEAEA]">
              <button
                onClick={() => {
                  setShowMore(false);
                  openCustomOrder();
                }}
                className="w-full h-11 rounded-xl bg-[#1B4F8B] hover:bg-[#15406f] text-white font-extrabold text-sm transition cursor-pointer"
              >
                Create a custom order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
