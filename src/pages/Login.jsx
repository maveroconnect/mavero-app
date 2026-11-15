import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import userData from "../data/user.json";

export default function LoginScreen() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Custom Toast helper for Web
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      showToast("Please enter your email and password.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const user = userData.users.find(
        (item) => item.email.toLowerCase() === cleanEmail
      );

      if (!user) {
        setLoading(false);
        showToast("No account found with this email.");
        return;
      }

      if (user.password !== cleanPassword) {
        setLoading(false);
        showToast("Incorrect password. Please try again.");
        return;
      }

      setLoading(false);
      showToast(`Welcome back, ${user.firstname}!`);
      navigate("/home", { state: { user } });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white md:bg-gray-50 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8 relative">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#1E1E1E] text-white text-sm py-2.5 px-5 rounded-full shadow-xl transition-all duration-300">
          {toastMessage}
        </div>
      )}

      {/* Main Container Card */}
      <div className="w-full max-w-md md:max-w-4xl bg-white md:shadow-lg md:rounded-2xl overflow-hidden flex flex-col md:flex-row">
        {/* Left Hero Banner (Visible on Tablet/Desktop) */}
        <div className="hidden md:flex md:w-1/2 bg-[#1B4F8B] p-10 flex-col justify-between text-white">
          <div>
            <h1 className="text-3xl font-extrabold tracking-wide mb-2">MAVERO</h1>
            <p className="text-[#DDEAF5] text-sm">
              Your home services partner. Book trusted professionals in just a few clicks.
            </p>
          </div>

          <div className="bg-[#153e6d] p-4 rounded-xl border border-white/10">
            <p className="text-[#D4AF37] font-bold text-xs uppercase tracking-wider mb-1">
              Quick Tip
            </p>
            <p className="text-xs text-[#DDEAF5] leading-relaxed">
              Use your registered email to access all active bookings and service history.
            </p>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          {/* Header */}
          <div className="text-center md:text-left mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] mb-2">
              Welcome Back
            </h2>
            <p className="text-sm text-[#777777]">
              Sign in to your Mavero account to continue.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[54px] px-4 text-sm border-1.5 border-[#E1E1E1] rounded-xl text-[#222222] placeholder-[#999999] focus:outline-none focus:border-[#1B4F8B] transition-colors"
                autoCapitalize="none"
                autoComplete="email"
              />
            </div>

            {/* Password Input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => showToast("Forgot password feature coming soon.")}
                  className="text-xs font-semibold text-[#1B4F8B] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <div className="relative flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-[54px] pl-4 pr-16 text-sm border-1.5 border-[#E1E1E1] rounded-xl text-[#222222] placeholder-[#999999] focus:outline-none focus:border-[#1B4F8B] transition-colors"
                  autoCapitalize="none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 text-xs font-bold text-[#D4AF37] hover:opacity-80 transition"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full h-[55px] bg-[#1B4F8B] text-white font-extrabold text-base rounded-xl transition-all duration-200 mt-2 shadow-md hover:bg-[#153e6d] ${
                loading ? "opacity-65 cursor-not-allowed" : "active:scale-[0.99]"
              }`}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="flex justify-center items-center mt-6 text-sm text-[#777777]">
            <span>Don't have an account?</span>
            <Link
              to="/register"
              className="ml-1.5 font-extrabold text-[#1B4F8B] hover:underline"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}