import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Droplet,
  Zap,
  Sparkles,
  Snowflake,
  Hammer,
  Palette,
  Wrench,
  BatteryCharging,
  Home,
  ShieldCheck,
  MapPin,
  Bell,
  Search,
  XCircle,
  ArrowRight,
} from "lucide-react";

import userData from "../data/user.json";

const services = [
  {
    id: "1",
    title: "Plumbing",
    category: "plumbing",
    icon: Droplet,
    description:
      "Fix leaks, blocked pipes, taps, toilets and other plumbing problems.",
    price: 25000,
  },
  {
    id: "2",
    title: "Electrician",
    category: "electrician",
    icon: Zap,
    description:
      "Electrical installations, repairs, sockets, switches and lighting.",
    price: 35000,
  },
  {
    id: "3",
    title: "Cleaning",
    category: "cleaning",
    icon: Sparkles,
    description: "Professional home, apartment and office cleaning services.",
    price: 20000,
  },
  {
    id: "4",
    title: "AC Repair",
    category: "ac-repair",
    icon: Snowflake,
    description: "AC servicing, installation, maintenance and repairs.",
    price: 30000,
  },
  {
    id: "5",
    title: "Carpentry",
    category: "carpentry",
    icon: Hammer,
    description: "Furniture repairs, installations, shelves and custom woodwork.",
    price: 30000,
  },
  {
    id: "6",
    title: "Painting",
    category: "painting",
    icon: Palette,
    description: "Interior and exterior painting for homes and commercial spaces.",
    price: 45000,
  },
  {
    id: "7",
    title: "Appliance Repair",
    category: "appliance-repair",
    icon: Wrench,
    description: "Repairs for refrigerators, washing machines, cookers and more.",
    price: 25000,
  },
  {
    id: "8",
    title: "Generator Repair",
    category: "generator",
    icon: BatteryCharging,
    description: "Generator servicing, diagnostics, maintenance and repairs.",
    price: 30000,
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

const categories = [
  { title: "Plumbing", icon: Droplet, category: "plumbing" },
  { title: "Electrician", icon: Zap, category: "electrician" },
  { title: "Cleaning", icon: Sparkles, category: "cleaning" },
  { title: "AC Repair", icon: Snowflake, category: "ac-repair" },
  { title: "Carpentry", icon: Hammer, category: "carpentry" },
  { title: "Painting", icon: Palette, category: "painting" },
];

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

export default function HomeScreen({ user: propUser }) {
  const navigate = useNavigate();
  const user = propUser || userData?.users?.[0] || {};

  const [search, setSearch] = useState("");
  const greeting = getGreeting();

  const latestLocation =
    user?.orders?.length > 0
      ? user.orders[user.orders.length - 1].location
      : "Your location";

  const filteredServices = useMemo(() => {
    if (!search.trim()) return services;
    return services.filter((service) =>
      service.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const openBooking = (service) => {
    navigate("/create-order", { state: { service, user } });
  };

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
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1E1E] mb-1.5 truncate">
                {user?.firstname || "there"}
              </h1>
              <div className="flex items-center max-w-full">
                <MapPin size={15} className="text-[#1B4F8B] shrink-0" />
                <span className="ml-1.5 text-xs md:text-sm text-[#777777] truncate">
                  {latestLocation}
                </span>
              </div>
            </div>

            {/* Notification Bell (Mobile/Tablet position) */}
            <button
              aria-label="Notifications"
              className="lg:hidden relative w-11 h-11 rounded-full bg-[#EEF5FB] flex justify-center items-center hover:bg-[#dcebf8] transition shrink-0 cursor-pointer"
            >
              <Bell size={22} className="text-[#1B4F8B]" />
              <span className="absolute w-2 h-2 rounded-full bg-[#D4AF37] top-2.5 right-2.5" />
            </button>
          </header>

          {/* Search & Desktop Bell */}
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
                  <XCircle size={19} className="text-[#AAAAAA] hover:text-[#777777]" />
                </button>
              )}
            </div>

            {/* Notification Bell (Desktop position) */}
            <button
              aria-label="Notifications"
              className="hidden lg:flex relative w-[54px] h-[54px] rounded-2xl bg-white border border-[#E8E8E8] justify-center items-center hover:bg-[#EEF5FB] transition shrink-0 cursor-pointer shadow-2xs"
            >
              <Bell size={22} className="text-[#1B4F8B]" />
              <span className="absolute w-2.5 h-2.5 rounded-full bg-[#D4AF37] top-3.5 right-3.5" />
            </button>
          </div>
        </div>

        {/* Promo Banners: Contained horizontal scroll on mobile, 3-column grid on desktop */}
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
                        <Zap size={12} className="text-[#D4AF37] fill-[#D4AF37] shrink-0" />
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

          {/* Contained horizontal scroll on mobile, 6-column grid on md+ */}
          <div className="w-full flex md:grid md:grid-cols-6 overflow-x-auto md:overflow-visible scrollbar-none pb-2 md:pb-0 gap-3 md:gap-4">
            {categories.map((item) => {
              const CatIcon = item.icon;
              return (
                <button
                  key={item.category}
                  onClick={() => {
                    const service = services.find(
                      (s) => s.category === item.category
                    );
                    if (service) openBooking(service);
                  }}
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
                Try searching for plumbing, electrical, cleaning, or AC repair.
              </p>
              <button
                onClick={() => setSearch("")}
                className="text-xs font-extrabold text-[#1B4F8B] bg-[#EEF5FB] hover:bg-[#dcebf8] px-4 py-2 rounded-xl transition cursor-pointer"
              >
                Clear search
              </button>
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

                    <div className="pt-2.5 border-t border-[#F2F2F2] flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-[#999999] uppercase tracking-wider">
                        From
                      </span>
                      <span className="text-xs md:text-sm font-extrabold text-[#1B4F8B]">
                        ₦{service.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}