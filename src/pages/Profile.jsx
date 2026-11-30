import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import localforage from "localforage";
import {
  User,
  Check,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  Heart,
  ChevronRight,
  LogOut,
  Bell,
  HelpCircle,
  ShieldCheck,
  Loader2,
  AlertCircle,
} from "lucide-react";

import API_URL from "../components/BackendUrl.jsx";

// ✅ localforage instance (IndexedDB, falls back to localStorage)
const userStore = localforage.createInstance({
  name: "mavero",
  storeName: "user",
});

const USER_CACHE_KEY = "profile";

export default function ProfileScreen({ user: propUser }) {
  const navigate = useNavigate();

  const [user, setUser] = useState(propUser || null);
  const [loading, setLoading] = useState(!propUser);
  const [error, setError] = useState("");

  /* ---------------------------------------------------------------------
   * Cache-first fetch:
   * 1. Show cached user immediately (if any)
   * 2. Fetch fresh data from /getUser in background
   * 3. Save to localforage
   * ------------------------------------------------------------------- */
  useEffect(() => {
    if (propUser) return;

    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError("");

      // 1. Try cache
      try {
        const cached = await userStore.getItem(USER_CACHE_KEY);
        if (cached && !cancelled) setUser(cached);
      } catch (e) {
        // ignore cache read errors
      }

      // 2. Fetch from API
      try {
        const token = await localforage.getItem("mavero_token");
        if (!token) {
          navigate("/login", { replace: true });
          return;
        }

        const res = await axios.get(`${API_URL}/getUser`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (cancelled) return;

        const fetched = res.data?.user || res.data || null;
        setUser(fetched);

        // 3. Update cache
        if (fetched) {
          try {
            await userStore.setItem(USER_CACHE_KEY, fetched);
          } catch (e) {
            // cache write errors are non-critical
          }
        }
      } catch (err) {
        if (cancelled) return;

        const message =
          err?.response?.data?.message ||
          err?.message ||
          "Failed to load profile";
        setError(message);

        if (err?.response?.status === 401) {
          localStorage.removeItem("token");
          await userStore.removeItem(USER_CACHE_KEY);
          navigate("/login", { replace: true });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [propUser, navigate]);

  /* ------------------------------ Derived ------------------------------ */
  const firstname = user?.firstname || user?.name?.split(" ")[0] || "User";
  const lastname =
    user?.lastname || user?.name?.split(" ").slice(1).join(" ") || "";
  const email = user?.email || "No email";
  const phone = user?.phonenumber || user?.phone || "No phone number";
  const fullName = `${firstname} ${lastname}`.trim();
  const initials = `${firstname.charAt(0)}${lastname.charAt(0)}`.toUpperCase();

  const orderCount = user?.orders?.length || 0;

  const completedCount = useMemo(
    () =>
      (user?.orders || []).filter(
        (o) => String(o?.status || "").toLowerCase() === "completed"
      ).length,
    [user]
  );

  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to logout?")) return;
    try {
      await userStore.removeItem(USER_CACHE_KEY);
    } catch (e) {
      /* ignore */
    }
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  const menuItems = [
    {
      id: "1",
      title: "Edit Profile",
      subtitle: "Update your personal information",
      icon: User,
      onClick: () => alert("Profile editing coming soon."),
    },
    {
      id: "2",
      title: "My Bookings",
      subtitle: "View all your service bookings",
      icon: Calendar,
      onClick: () => navigate("/history", { state: { user } }),
    },
    {
      id: "3",
      title: "Notifications",
      subtitle: "Manage your notification preferences",
      icon: Bell,
      onClick: () => alert("Notification settings coming soon."),
    },
    {
      id: "4",
      title: "Help & Support",
      subtitle: "Get help with Mavero",
      icon: HelpCircle,
      onClick: () => alert("Support center coming soon."),
    },
    {
      id: "5",
      title: "Terms & Privacy",
      subtitle: "Review Mavero policies",
      icon: ShieldCheck,
      onClick: () => alert("Terms and privacy information coming soon."),
    },
  ];

  const stats = [
    {
      id: "bookings",
      label: orderCount === 1 ? "Booking" : "Bookings",
      value: orderCount,
      icon: Calendar,
    },
    {
      id: "completed",
      label: "Completed",
      value: completedCount,
      icon: CheckCircle,
    },
    {
      id: "saved",
      label: "Saved",
      value: 0,
      icon: Heart,
    },
  ];

  /* ------------------------------ Loading ------------------------------ */
  if (loading && !user) {
    return (
      <div className="min-h-screen w-full bg-[#F8FAFC] lg:py-10 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-[#1B4F8B] animate-spin mx-auto mb-3" />
          <p className="text-sm text-[#777777]">Loading your profile…</p>
        </div>
      </div>
    );
  }

  /* ------------------------------- Error ------------------------------- */
  if (error && !user) {
    return (
      <div className="min-h-screen w-full bg-[#F8FAFC] lg:py-10 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-8 max-w-sm w-full text-center shadow-xs">
          <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
          <h3 className="text-lg font-extrabold text-[#1E1E1E] mb-1">
            Couldn't load profile
          </h3>
          <p className="text-sm text-[#777777] mb-5">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-[#1B4F8B] hover:bg-[#163f70] text-white text-sm font-extrabold py-2.5 px-5 rounded-xl"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] lg:py-10">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 bg-white lg:bg-transparent min-h-screen lg:min-h-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-8 space-y-6">
            {/* Profile Hero Card */}
            <div className="bg-[#1B4F8B] rounded-2xl flex flex-col sm:flex-row lg:flex-col items-center sm:items-center lg:items-center text-center sm:text-left lg:text-center py-7 px-6 shadow-sm">
              <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white flex justify-center items-center mb-3.5 sm:mb-0 sm:mr-5 lg:mr-0 lg:mb-4 relative shadow-xs shrink-0">
                <span className="text-2xl md:text-3xl font-extrabold text-[#1B4F8B]">
                  {initials || "U"}
                </span>

                <div className="absolute right-0 bottom-0.5 w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-[#D4AF37] flex justify-center items-center border-2 border-[#1B4F8B]">
                  <Check className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-white" strokeWidth={3} />
                </div>
              </div>

              <div className="flex flex-col items-center sm:items-start lg:items-center min-w-0 flex-1">
                <h1 className="text-white text-xl md:text-2xl font-extrabold mb-1 truncate max-w-full">
                  {fullName}
                </h1>
                <p className="text-[#DCE9F4] text-xs md:text-sm mb-3 truncate max-w-full">
                  {email}
                </p>
              </div>
            </div>

            {/* Desktop Logout & Version */}
            <div className="hidden lg:block space-y-4">
              <button
                onClick={handleLogout}
                className="w-full h-12 rounded-xl border border-[#F1D4D4] bg-[#FFF8F8] hover:bg-[#ffeaea] flex justify-center items-center transition-colors cursor-pointer shadow-xs"
              >
                <LogOut className="w-5 h-5 text-[#D64545] mr-2" />
                <span className="text-[#D64545] text-sm font-extrabold">Logout</span>
              </button>

              <p className="text-center text-[#AAAAAA] text-xs">Mavero v1.0.0</p>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-7">
            {/* Your Activity */}
            <section>
              <h2 className="text-base md:text-lg font-extrabold text-[#1E1E1E] mb-3">
                Your Activity
              </h2>

              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {stats.map((stat) => {
                  const StatIcon = stat.icon;
                  return (
                    <div
                      key={stat.id}
                      className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center sm:justify-start lg:justify-center xl:justify-start py-4 px-3 sm:px-4 rounded-2xl bg-[#F8FAFC] lg:bg-white border border-[#EAEAEA] shadow-2xs gap-2 sm:gap-3 lg:gap-2 xl:gap-3.5"
                    >
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#EEF5FB] flex justify-center items-center shrink-0">
                        <StatIcon className="w-5 h-5 text-[#1B4F8B]" />
                      </div>
                      <div className="text-center sm:text-left lg:text-center xl:text-left">
                        <span className="text-lg md:text-xl font-extrabold text-[#1E1E1E] block leading-tight">
                          {stat.value}
                        </span>
                        <span className="text-[11px] md:text-xs text-[#777777] font-medium">
                          {stat.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Personal Information */}
            <section>
              <h2 className="text-base md:text-lg font-extrabold text-[#1E1E1E] mb-3">
                Personal Information
              </h2>

              <div className="border border-[#EAEAEA] rounded-2xl bg-white shadow-xs overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#EEEEEE]">
                <div className="flex items-center p-4">
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#EEF5FB] flex justify-center items-center mr-3.5 shrink-0">
                    <Mail className="w-5 h-5 text-[#1B4F8B]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-[#999999] uppercase tracking-wider block mb-0.5">
                      Email Address
                    </span>
                    <span className="text-xs md:text-sm text-[#1E1E1E] font-semibold truncate block">
                      {email}
                    </span>
                  </div>
                </div>

                <div className="flex items-center p-4">
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#EEF5FB] flex justify-center items-center mr-3.5 shrink-0">
                    <Phone className="w-5 h-5 text-[#1B4F8B]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold text-[#999999] uppercase tracking-wider block mb-0.5">
                      Phone Number
                    </span>
                    <span className="text-xs md:text-sm text-[#1E1E1E] font-semibold truncate block">
                      {phone}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Account Menu */}
            <section>
              <h2 className="text-base md:text-lg font-extrabold text-[#1E1E1E] mb-3">
                Account
              </h2>

              <div className="border border-[#EAEAEA] rounded-2xl bg-white overflow-hidden shadow-xs divide-y divide-[#EEEEEE]">
                {menuItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={item.onClick}
                      className="w-full flex items-center px-4 py-3.5 md:py-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer text-left group"
                    >
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#EEF5FB] group-hover:bg-[#1B4F8B] transition-colors flex justify-center items-center mr-3.5 shrink-0">
                        <IconComponent className="w-5 h-5 text-[#1B4F8B] group-hover:text-white transition-colors" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs md:text-sm font-bold text-[#1E1E1E] mb-0.5 truncate">
                          {item.title}
                        </h4>
                        <p className="text-[11px] md:text-xs text-[#999999] truncate">
                          {item.subtitle}
                        </p>
                      </div>

                      <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-[#AAAAAA] group-hover:text-[#1B4F8B] group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Mobile/Tablet Logout */}
            <div className="lg:hidden pt-1 space-y-5">
              <button
                onClick={handleLogout}
                className="w-full h-12 rounded-xl border border-[#F1D4D4] bg-[#FFF8F8] hover:bg-[#ffeaea] flex justify-center items-center transition-colors cursor-pointer shadow-xs"
              >
                <LogOut className="w-5 h-5 text-[#D64545] mr-2" />
                <span className="text-[#D64545] text-sm md:text-base font-extrabold">
                  Logout
                </span>
              </button>

              <p className="text-center text-[#AAAAAA] text-[11px] pb-4">
                Mavero v1.0.0
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}