import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import localforage from "localforage";
import {toast, Toaster} from "react-hot-toast";
import { Eye, EyeOff, Loader2, ArrowLeft, ArrowRight, Check } from "lucide-react";
import logo from "../assets/logo1.png";

import BACKEND_URL from "../components/BackendUrl";

export default function RegisterScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Step state (1 = personal info, 2 = security)
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phonenumber: "",
    password: "",
    confirmPassword: "",
    referralCode: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  // Pre-fill referral code from URL (?ref=XXXX or ?referralCode=XXXX)
  useEffect(() => {
    const refFromUrl =
      searchParams.get("ref") ||
      searchParams.get("referralCode") ||
      searchParams.get("referral") ||
      "";
    if (refFromUrl) {
      setFormData((prev) => ({ ...prev, referralCode: refFromUrl }));
    }
  }, [searchParams]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // ---------- STEP 1 VALIDATION ----------
  const validateStep1 = () => {
    const { firstname, lastname, email, phonenumber } = formData;

    if (
      !firstname.trim() ||
      !lastname.trim() ||
      !email.trim() ||
      !phonenumber.trim()
    ) {
      toast.error("Please fill in all fields.");
      return false;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return false;
    }

    // Basic phone validation (digits, optional +, min 7)
    const phoneRegex = /^\+?[\d\s\-()]{7,}$/;
    if (!phoneRegex.test(phonenumber.trim())) {
      toast.error("Please enter a valid phone number.");
      return false;
    }

    return true;
  };

  // Move to step 2
  const handleNext = (e) => {
    e.preventDefault();
    if (validateStep1()) {
      setStep(2);
    }
  };

  // Go back to step 1
  const handleBack = () => {
    setStep(1);
  };

  // ---------- STEP 2 / FINAL SUBMIT ----------
  const handleRegister = async (e) => {
    e.preventDefault();

    const { password, confirmPassword } = formData;

    if (!password || !confirmPassword) {
      toast.error("Please fill in your password fields.");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        firstname: formData.firstname.trim(),
        lastname: formData.lastname.trim(),
        email: formData.email.trim(),
        phonenumber: formData.phonenumber.trim(),
        password,
        confirmPassword,
      };

      // Only include referral code if provided
      if (formData.referralCode.trim()) {
        payload.referralCode = formData.referralCode.trim();
      }

      const response = await axios.post(`${BACKEND_URL}/signup`, payload);

      const data = response.data;

      const user = data.user || data.data?.user;
      const token = data.token || data.accessToken || data.data?.token;

      // Save authentication details if returned
      if (user && token) {
        await localforage.setItem("mavero_token", token);
        await localforage.setItem("mavero_user", user);

        toast.success("Account created successfully!");
          navigate("/home");
      } else {
        toast.success(
          data.message || "Registration successful! Please login."
        );
        navigate("/login");
      }
    } catch (error) {
      // No response = network / server unreachable / CORS
      if (!error.response) {
        toast.error(
          error.message === "Network Error"
            ? "Cannot reach the server. Please check your connection."
            : error.message || "Something went wrong. Please try again."
        );
        return;
      }

      // Backend responded with an error
      const backendMessage =
        error.response.data?.message ||
        error.response.data?.error ||
        "Unable to create account. Please try again.";

      toast.error(backendMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full overflow-hidden bg-white">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="relative flex min-h-screen w-full flex-col md:flex-row">
        {/* =====================================
            LEFT BRANDING PANEL
        ====================================== */}

        <section className="mavero-brand relative flex min-h-[220px] w-full items-center justify-center overflow-hidden bg-[#174FB9] md:absolute md:inset-y-0 md:left-0 md:min-h-screen md:w-[62%]">
          {/* Main blue background shape */}
          <div
            className="absolute inset-0 bg-[#2870EF]"
            style={{
              clipPath: "polygon(0 0, 100% 0, 58% 100%, 0 100%)",
            }}
          />

          {/* Decorative top shape */}
          <div
            className="absolute -left-20 -top-32 h-[390px] w-[330px] rounded-[90px] bg-[#1761DD]"
            style={{
              transform: "rotate(17deg)",
            }}
          />

          {/* Decorative bottom shape */}
          <div
            className="absolute -bottom-28 left-[8%] h-48 w-[350px] rounded-[70px] bg-[#347CF5] opacity-60"
            style={{
              transform: "rotate(12deg)",
            }}
          />

          {/* Decorative transparent shape */}
          <div
            className="absolute right-[16%] top-[8%] h-24 w-12 rounded-lg border border-white/10"
            style={{
              transform: "skewY(-28deg)",
            }}
          />

          {/* Brand content */}
          <div className="relative z-10 flex flex-col items-center text-center md:mr-[12%]">
            <img src={logo} alt="Mavero Logo" className="w-[100px]" />

            <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              MAVERO
            </h1>

            <p className="mt-5 hidden max-w-[230px] text-sm leading-6 text-white/80 md:block">
              Connecting people with trusted service providers.
            </p>
          </div>
        </section>

        {/* =====================================
            RIGHT SIGNUP PANEL
        ====================================== */}

        <section className="mavero-login relative z-20 flex min-h-[calc(100vh-220px)] w-full items-center justify-center bg-white px-6 py-10 md:absolute md:inset-y-0 md:right-0 md:min-h-screen md:w-[38%] md:justify-start md:px-0 md:py-8">
          <div className="w-full max-w-[360px] md:absolute md:right-[8%] md:w-[min(360px,29vw)]">
            {/* Signup heading */}
            <div className="mb-7">
              <h2 className="text-3xl font-bold tracking-tight text-[#174FB9]">
                Create Account
              </h2>
            </div>

            {/* =====================================
                STEP 1 — PERSONAL INFO
            ====================================== */}
            {step === 1 && (
              <form onSubmit={handleNext} className="space-y-5">
                {/* FIRST NAME */}
                <div className="flex items-center gap-4">
                  <label
                    htmlFor="firstname"
                    className="w-[85px] shrink-0 text-sm text-[#174FB9]"
                  >
                    First name
                  </label>

                  <input
                    id="firstname"
                    name="firstname"
                    type="text"
                    placeholder="First name"
                    value={formData.firstname}
                    onChange={handleChange}
                    autoComplete="given-name"
                    required
                    className="w-full border-b border-gray-300 bg-transparent pb-2 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#2870EF]"
                  />
                </div>

                {/* LAST NAME */}
                <div className="flex items-center gap-4">
                  <label
                    htmlFor="lastname"
                    className="w-[85px] shrink-0 text-sm text-[#174FB9]"
                  >
                    Last name
                  </label>

                  <input
                    id="lastname"
                    name="lastname"
                    type="text"
                    placeholder="Last name"
                    value={formData.lastname}
                    onChange={handleChange}
                    autoComplete="family-name"
                    required
                    className="w-full border-b border-gray-300 bg-transparent pb-2 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#2870EF]"
                  />
                </div>

                {/* EMAIL */}
                <div className="flex items-center gap-4">
                  <label
                    htmlFor="email"
                    className="w-[85px] shrink-0 text-sm text-[#174FB9]"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    className="w-full border-b border-gray-300 bg-transparent pb-2 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#2870EF]"
                  />
                </div>

                {/* PHONE NUMBER */}
                <div className="flex items-center gap-4">
                  <label
                    htmlFor="phonenumber"
                    className="w-[85px] shrink-0 text-sm text-[#174FB9]"
                  >
                    Phone
                  </label>

                  <input
                    id="phonenumber"
                    name="phonenumber"
                    type="tel"
                    placeholder="Phone number"
                    value={formData.phonenumber}
                    onChange={handleChange}
                    autoComplete="tel"
                    required
                    className="w-full border-b border-gray-300 bg-transparent pb-2 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#2870EF]"
                  />
                </div>

                {/* NEXT BUTTON */}
                <button
                  type="submit"
                  className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#2870EF] text-sm font-semibold text-white transition duration-200 hover:bg-[#174FB9]"
                >
                  Continue
                  <ArrowRight size={16} />
                </button>
              </form>
            )}

            {/* =====================================
                STEP 2 — SECURITY & REFERRAL
            ====================================== */}
            {step === 2 && (
              <form onSubmit={handleRegister} className="space-y-5">
                {/* PASSWORD */}
                <div className="flex items-center gap-4">
                  <label
                    htmlFor="password"
                    className="w-[85px] shrink-0 text-sm text-[#174FB9]"
                  >
                    Password
                  </label>

                  <div className="flex w-full items-center border-b border-gray-300 pb-2 transition focus-within:border-[#2870EF]">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create password"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      minLength={8}
                      required
                      className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="ml-2 text-gray-400 transition hover:text-[#174FB9]"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* CONFIRM PASSWORD */}
                <div className="flex items-center gap-4">
                  <label
                    htmlFor="confirmPassword"
                    className="w-[85px] shrink-0 text-sm text-[#174FB9]"
                  >
                    Confirm
                  </label>

                  <div className="flex w-full items-center border-b border-gray-300 pb-2 transition focus-within:border-[#2870EF]">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      autoComplete="new-password"
                      required
                      className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      className="ml-2 text-gray-400 transition hover:text-[#174FB9]"
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>
                </div>

                {/* REFERRAL CODE (optional) */}
                <div className="flex items-center gap-4">
                  <label
                    htmlFor="referralCode"
                    className="w-[85px] shrink-0 text-sm text-[#174FB9]"
                  >
                    Referral
                  </label>

                  <input
                    id="referralCode"
                    name="referralCode"
                    type="text"
                    placeholder="Referral code (optional)"
                    value={formData.referralCode}
                    onChange={handleChange}
                    autoComplete="off"
                    className="w-full border-b border-gray-300 bg-transparent pb-2 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#2870EF]"
                  />
                </div>

                {/* ACTION BUTTONS */}
                <div className="mt-3 flex gap-3">
                  {/* BACK */}
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={loading}
                    className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-[#2870EF] text-sm font-semibold text-[#2870EF] transition duration-200 hover:bg-[#2870EF]/10 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <ArrowLeft size={16} />
                    Back
                  </button>

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex h-11 flex-[1.5] items-center justify-center rounded-md bg-[#2870EF] text-sm font-semibold text-white transition duration-200 hover:bg-[#174FB9] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={17} className="mr-2 animate-spin" />
                        Creating account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* LOGIN LINK */}
            <div className="mt-7 text-center">
              <p className="text-sm text-gray-500">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-[#174FB9] hover:underline"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}