import React from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Check,
  Star,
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
} from "lucide-react";

import userData from "../data/user.json";

export default function ProfileScreen({ user: propUser }) {
  const navigate = useNavigate();

  // Use logged-in user when passed as prop, otherwise use first user from JSON.
  const user = propUser || userData.users[0];

  const firstname = user?.firstname || "User";
  const lastname = user?.lastname || "";
  const email = user?.email || "No email";
  const phone = user?.phonenumber || "No phone number";

  const fullName = `${firstname} ${lastname}`.trim();

  // Generate initials automatically
  const initials = `${firstname.charAt(0)}${lastname.charAt(0)}`.toUpperCase();
  const orderCount = user?.orders?.length || 0;

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      navigate("/login");
    }
  };

  const menuItems = [
    {
      id: "1",
      title: "Edit Profile",
      subtitle: "Update your personal information",
      icon: User,
      onClick: () => {
        alert("Profile editing coming soon.");
      },
    },
    {
      id: "2",
      title: "My Bookings",
      subtitle: "View all your service bookings",
      icon: Calendar,
      onClick: () => {
        navigate("/history", { state: { user } });
      },
    },
    {
      id: "3",
      title: "Notifications",
      subtitle: "Manage your notification preferences",
      icon: Bell,
      onClick: () => {
        alert("Notification settings coming soon.");
      },
    },
    {
      id: "4",
      title: "Help & Support",
      subtitle: "Get help with Mavero",
      icon: HelpCircle,
      onClick: () => {
        alert("Support center coming soon.");
      },
    },
    {
      id: "5",
      title: "Terms & Privacy",
      subtitle: "Review Mavero policies",
      icon: ShieldCheck,
      onClick: () => {
        alert("Terms and privacy information coming soon.");
      },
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
      value: 0,
      icon: CheckCircle,
    },
    {
      id: "saved",
      label: "Saved",
      value: 0,
      icon: Heart,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] lg:py-10">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 bg-white lg:bg-transparent min-h-screen lg:min-h-0">
        {/* Desktop Split Grid / Mobile Stacked Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* LEFT COLUMN (Desktop Sidebar: Profile Card + Logout) */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-8 space-y-6">
            {/* Profile Hero Card */}
            <div className="bg-[#1B4F8B] rounded-2xl flex flex-col sm:flex-row lg:flex-col items-center sm:items-center lg:items-center text-center sm:text-left lg:text-center py-7 px-6 shadow-sm">
              <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white flex justify-center items-center mb-3.5 sm:mb-0 sm:mr-5 lg:mr-0 lg:mb-4 relative shadow-xs shrink-0">
                <span className="text-2xl md:text-3xl font-extrabold text-[#1B4F8B]">
                  {initials}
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

                <div className="inline-flex items-center bg-white/15 px-3 py-1.5 rounded-full">
                  <Star className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="ml-1.5 text-white text-[10px] md:text-xs font-bold">
                    Mavero Customer
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop Logout & Version (Hidden on mobile, shown on lg+) */}
            <div className="hidden lg:block space-y-4">
              <button
                onClick={handleLogout}
                className="w-full h-12 rounded-xl border border-[#F1D4D4] bg-[#FFF8F8] hover:bg-[#ffeaea] flex justify-center items-center transition-colors cursor-pointer shadow-xs"
              >
                <LogOut className="w-5 h-5 text-[#D64545] mr-2" />
                <span className="text-[#D64545] text-sm font-extrabold">Logout</span>
              </button>

              <p className="text-center text-[#AAAAAA] text-xs">
                Mavero v1.0.0
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN (Main Content: Activity, Info, Menu) */}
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

            {/* Mobile/Tablet Logout & Version (Hidden on lg+) */}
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