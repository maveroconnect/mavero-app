import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function SignupScreen() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phonenumber: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Custom Toast helper for Web
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const updateField = (field, value) => {
    setForm({
      ...form,
      [field]: value,
    });
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    const {
      firstname,
      lastname,
      email,
      phonenumber,
      password,
      confirmPassword,
    } = form;

    // Check empty fields
    if (
      !firstname ||
      !lastname ||
      !email ||
      !phonenumber ||
      !password ||
      !confirmPassword
    ) {
      showToast("Please fill in all fields.");
      return;
    }

    // Check password match
    if (password !== confirmPassword) {
      showToast("Password and confirm password do not match.");
      return;
    }

    // Basic password validation
    if (password.length < 8) {
      showToast("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    // Simulate server request
    setTimeout(() => {
      setLoading(false);
      showToast("Your Mavero account has been created successfully.");
      
      setTimeout(() => {
        navigate("/login");
      }, 1000);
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
            <p className="text-[#DDEAF5] text-sm leading-relaxed">
              Join Mavero today and get connected instantly with trusted home service professionals.
            </p>
          </div>

          <div className="bg-[#153e6d] p-4 rounded-xl border border-white/10">
            <p className="text-[#D4AF37] font-bold text-xs uppercase tracking-wider mb-1">
              Why Join Us?
            </p>
            <p className="text-xs text-[#DDEAF5] leading-relaxed">
              Verified experts, transparent pricing, and 24/7 customer support for all your household needs.
            </p>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1B1B1B] mb-2">
              Create Account
            </h2>
            <p className="text-sm text-[#777777]">
              Enter your details to get started with Mavero.
            </p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-4">
            {/* First & Last Name Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="First name"
                  value={form.firstname}
                  onChange={(e) => updateField("firstname", e.target.value)}
                  className="w-full h-[50px] px-4 text-sm border-1.5 border-[#E2E2E2] rounded-xl text-[#222222] placeholder-[#999999] focus:outline-none focus:border-[#1B4F8B] transition-colors"
                  autoCapitalize="words"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Last name"
                  value={form.lastname}
                  onChange={(e) => updateField("lastname", e.target.value)}
                  className="w-full h-[50px] px-4 text-sm border-1.5 border-[#E2E2E2] rounded-xl text-[#222222] placeholder-[#999999] focus:outline-none focus:border-[#1B4F8B] transition-colors"
                  autoCapitalize="words"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="w-full h-[50px] px-4 text-sm border-1.5 border-[#E2E2E2] rounded-xl text-[#222222] placeholder-[#999999] focus:outline-none focus:border-[#1B4F8B] transition-colors"
                autoCapitalize="none"
                autoComplete="email"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={form.phonenumber}
                onChange={(e) => updateField("phonenumber", e.target.value)}
                className="w-full h-[50px] px-4 text-sm border-1.5 border-[#E2E2E2] rounded-xl text-[#222222] placeholder-[#999999] focus:outline-none focus:border-[#1B4F8B] transition-colors"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={form.password}
                  onChange={(e) => updateField("password", e.target.value)}
                  className="w-full h-[50px] pl-4 pr-16 text-sm border-1.5 border-[#E2E2E2] rounded-xl text-[#222222] placeholder-[#999999] focus:outline-none focus:border-[#1B4F8B] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 text-xs font-bold text-[#D4AF37] hover:opacity-80 transition"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <p className="text-[11px] text-[#999999] mt-1">
                Password must be at least 8 characters.
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-bold text-[#333333] uppercase tracking-wider mb-2">
                Confirm Password
              </label>
              <div className="relative flex items-center">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={form.confirmPassword}
                  onChange={(e) => updateField("confirmPassword", e.target.value)}
                  className="w-full h-[50px] pl-4 pr-16 text-sm border-1.5 border-[#E2E2E2] rounded-xl text-[#222222] placeholder-[#999999] focus:outline-none focus:border-[#1B4F8B] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 text-xs font-bold text-[#D4AF37] hover:opacity-80 transition"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full h-[52px] bg-[#1B4F8B] text-white font-extrabold text-base rounded-xl transition-all duration-200 mt-2 shadow-md hover:bg-[#153e6d] ${
                loading ? "opacity-65 cursor-not-allowed" : "active:scale-[0.99]"
              }`}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          {/* Login Link */}
          <div className="flex justify-center items-center mt-6 text-sm text-[#777777]">
            <span>Already have an account?</span>
            <Link
              to="/"
              className="ml-1.5 font-extrabold text-[#1B4F8B] hover:underline"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}