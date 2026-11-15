import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Home, History, User } from "lucide-react";

const tabs = [
  {
    name: "Home",
    path: "/home",
    Icon: Home,
  },
  {
    name: "History",
    path: "/history",
    Icon: History,
  },
  {
    name: "Profile",
    path: "/profile",
    Icon: User,
  },
];

export default function ResponsiveNav() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* Navigation Bar: Fixed bottom on mobile, fixed left sidebar on desktop */}
      <nav
        className="
          fixed bottom-0 left-0 right-0 h-[70px] bg-white border-t border-[#EEEEEE] shadow-lg 
          flex justify-around items-center py-2 z-50
          md:top-0 md:bottom-0 md:right-auto md:w-64 md:h-screen md:flex-col md:justify-start 
          md:items-stretch md:border-t-0 md:border-r md:shadow-none md:px-4 md:py-6 md:gap-2
        "
      >
        {/* Optional Desktop Brand Header */}
        <div className="hidden md:block px-3 mb-6 text-xl font-bold text-[#1B4F8B]">
          Mavero
        </div>

        {tabs.map(({ name, path, Icon }) => (
          <NavLink
            key={name}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex flex-col md:flex-row items-center justify-center md:justify-start 
              flex-1 md:flex-initial h-full md:h-12 md:px-4 md:rounded-lg 
              text-[12px] md:text-[15px] font-semibold transition-colors duration-150 ${
                isActive
                  ? "text-[#1B4F8B] md:bg-[#1B4F8B]/10"
                  : "text-[#999999] hover:text-[#1B4F8B] md:hover:bg-gray-100"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className="w-6 h-6 mb-1 md:mb-0 md:mr-3 transition-transform duration-150"
                  strokeWidth={isActive ? 2.5 : 1.75}
                />
                <span>{name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Main Content: Bottom padding on mobile, left margin on desktop */}
      <main className="flex-1 pb-[70px] md:pb-0 md:pl-64">
        <div className="max-w-5xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}