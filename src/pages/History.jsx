import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Droplets,
  Zap,
  Sparkles,
  Snowflake,
  Hammer,
  Palette,
  Wrench,
  BatteryCharging,
  MapPin,
  ChevronRight,
  Receipt,
  Briefcase,
  Plus,
} from "lucide-react";

import userData from "../data/user.json";

const serviceIcons = {
  plumbing: Droplets,
  electrician: Zap,
  cleaning: Sparkles,
  "ac-repair": Snowflake,
  carpentry: Hammer,
  painting: Palette,
  "appliance-repair": Wrench,
  generator: BatteryCharging,
};

const formatServiceName = (type) => {
  if (!type) return "Service";
  return type
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

export default function HistoryScreen({ user: propUser }) {
  const navigate = useNavigate();

  // Use the logged-in user when available, fall back to the first user in JSON.
  const user = propUser || userData.users[0];

  const orders = useMemo(() => {
    return user?.orders || [];
  }, [user]);

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] lg:py-10">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 bg-white lg:bg-transparent min-h-screen lg:min-h-0">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#1E1E1E]">
              History
            </h1>
            <p className="mt-1 text-xs md:text-sm text-[#777777]">
              Your booked home services
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="min-w-[68px] py-2 px-3.5 rounded-xl bg-[#EEF5FB] flex flex-col items-center">
              <span className="text-lg font-extrabold text-[#1B4F8B] leading-tight">
                {orders.length}
              </span>
              <span className="mt-0.5 text-[10px] font-medium text-[#777777]">
                {orders.length === 1 ? "Booking" : "Bookings"}
              </span>
            </div>

            {orders.length > 0 && (
              <button
                onClick={() => navigate("/home")}
                className="hidden sm:inline-flex items-center gap-1.5 bg-[#1B4F8B] hover:bg-[#163f70] text-white text-xs md:text-sm font-bold py-2.5 px-4 rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Book New</span>
              </button>
            )}
          </div>
        </div>

        {/* Summary Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1B4F8B] p-4 sm:p-5 md:p-6 rounded-2xl mb-7 shadow-sm">
          <div className="flex items-center">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-white flex justify-center items-center mr-3.5 md:mr-4 shrink-0 shadow-sm">
              <Briefcase className="w-6 h-6 md:w-7 md:h-7 text-[#1B4F8B]" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white text-sm md:text-base font-extrabold mb-1">
                Your service activity
              </h3>
              <p className="text-[#DCE9F4] text-xs md:text-sm leading-relaxed">
                Keep track of the services you have requested through Mavero.
              </p>
            </div>
          </div>

          {orders.length > 0 && (
            <button
              onClick={() => navigate("/home")}
              className="sm:hidden w-full bg-white/15 hover:bg-white/20 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors cursor-pointer text-center"
            >
              + Book Another Service
            </button>
          )}
        </div>

        {orders.length > 0 && (
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base md:text-lg font-extrabold text-[#1E1E1E]">
              Recent bookings
            </h2>
            <span className="text-xs text-[#777777] hidden sm:inline">
              Showing {orders.length} {orders.length === 1 ? "request" : "requests"}
            </span>
          </div>
        )}

        {/* Orders Grid / Empty State */}
        {orders.length === 0 ? (
          <div className="flex flex-col justify-center items-center px-6 py-14 md:py-20 text-center bg-white rounded-2xl border border-[#EAEAEA] shadow-xs">
            <div className="w-20 h-20 rounded-3xl bg-[#EEF5FB] flex justify-center items-center mb-4">
              <Receipt className="w-10 h-10 text-[#1B4F8B]" />
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold text-[#1E1E1E] mb-2">
              No bookings yet
            </h3>
            <p className="text-xs md:text-sm text-[#777777] max-w-sm mb-6 leading-relaxed">
              Services you book through Mavero will appear here.
            </p>
            <button
              onClick={() => navigate("/home")}
              className="bg-[#1B4F8B] hover:bg-[#163f70] text-white text-xs md:text-sm font-extrabold py-3 px-6 rounded-xl transition-colors duration-150 cursor-pointer shadow-sm"
            >
              Book a Service
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {orders.map((item, index) => {
              const serviceName = formatServiceName(item.type);
              const IconComponent =
                serviceIcons[item.type?.toLowerCase()] || Wrench;

              return (
                <div
                  key={`order-${index}`}
                  className="flex flex-col justify-between rounded-2xl border border-[#E9E9E9] bg-white p-4 md:p-5 shadow-xs hover:shadow-md hover:border-[#D5E3F2] transition-all duration-150"
                >
                  <div>
                    {/* Top Section */}
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#EEF5FB] flex justify-center items-center mr-3 shrink-0">
                        <IconComponent className="w-6 h-6 text-[#1B4F8B]" />
                      </div>

                      <div className="flex-1 min-w-0 pr-2">
                        <h4 className="text-sm md:text-base font-extrabold text-[#1E1E1E] truncate mb-0.5">
                          {serviceName}
                        </h4>
                        <span className="text-[11px] text-[#999999]">
                          Booking #{String(index + 1).padStart(3, "0")}
                        </span>
                      </div>

                      {/* Request Badge */}
                      <div className="flex items-center py-1.5 px-2.5 rounded-full bg-[#FBFAF3] border border-[#EEE6C7] shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mr-1.5" />
                        <span className="text-[9px] font-extrabold text-[#8C751E] tracking-wider">
                          REQUEST
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="mb-4">
                      <span className="text-[10px] font-bold text-[#999999] uppercase tracking-wider block mb-1">
                        Description
                      </span>
                      <p className="text-xs md:text-sm text-[#555555] leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div>
                    {/* Location */}
                    <div className="flex items-center bg-[#F8FAFC] p-3 rounded-xl mb-4">
                      <MapPin className="w-4 h-4 md:w-5 md:h-5 text-[#1B4F8B] shrink-0" />
                      <div className="flex-1 ml-2.5 min-w-0">
                        <span className="text-[10px] font-bold text-[#999999] uppercase tracking-wider block mb-0.5">
                          Service Location
                        </span>
                        <p className="text-xs text-[#555555] truncate">
                          {item.location}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Row */}
                    <div className="flex items-center justify-between pt-3.5 border-t border-[#EEEEEE]">
                      <div>
                        <span className="text-[10px] font-bold text-[#999999] uppercase tracking-wider block mb-0.5">
                          Estimated Price
                        </span>
                        <span className="text-sm md:text-base font-extrabold text-[#1B4F8B]">
                          ₦{Number(item.estimate_price || 0).toLocaleString()}
                        </span>
                      </div>

                      <button className="flex items-center py-2 px-3 rounded-lg hover:bg-[#EEF5FB] text-[#1B4F8B] transition-colors cursor-pointer group">
                        <span className="text-xs font-bold mr-1">
                          View Details
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#1B4F8B] group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}