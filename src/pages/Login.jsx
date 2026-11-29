import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import localforage from "localforage";
import {toast, Toaster} from "react-hot-toast";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import logo from "../assets/logo1.png";

import BACKEND_URL from "../components/BackendUrl";

export default function LoginScreen() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      toast.error("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(`${BACKEND_URL}/login`, {
        email: formData.email.trim(),
        password: formData.password,
      });

      const data = response.data;

      // Backend returns: { success, token, user }
      const user = data.user;
      const token = data.token;

      if (!user || !token) {
        throw new Error("Invalid login response from server.");
      }

      await localforage.setItem("mavero_token", token);
      await localforage.setItem("mavero_user", user);

      toast.success("Login successful!");

      if (user.role === "provider" || user.role === "service_provider") {
        navigate("/provider/dashboard");
      } else {
        navigate("/home");
      }
    } catch (error) {
      // No response = network / server unreachable / CORS issue
      if (!error.response) {
        toast.error(
          error.message === "Network Error"
            ? "Cannot reach the server. Please check your connection."
            : error.message || "Something went wrong. Please try again."
        );
        return;
      }

      // Backend responded with an error status
      // Expected shape: { success: false, message: "..." }
      const backendMessage =
        error.response.data?.message ||
        error.response.data?.error ||
        "Something went wrong. Please try again.";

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

        <section className="mavero-brand relative flex min-h-[250px] w-full items-center justify-center overflow-hidden bg-[#174FB9] md:absolute md:inset-y-0 md:left-0 md:w-[62%]">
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

            {/* Brand name */}
            <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              MAVERO
            </h1>

            <p className="mt-5 hidden max-w-[230px] text-sm leading-6 text-white/80 md:block">
              Connecting people with trusted service providers.
            </p>
          </div>
        </section>

        {/* =====================================
            RIGHT LOGIN PANEL
        ====================================== */}

        <section className="mavero-login relative z-20 flex min-h-[calc(100vh-250px)] w-full items-center justify-center bg-white px-6 py-6 md:absolute md:inset-y-0 md:right-0 md:min-h-screen md:w-[38%] md:justify-start md:px-0 md:py-0">
          <div className="w-full max-w-[340px] md:absolute md:right-[8%] md:w-[min(340px,29vw)]">
            {/* Login heading */}
            <div className="mb-9">
              <h2 className="text-3xl font-bold tracking-tight text-[#174FB9]">
                Login
              </h2>
            </div>

            {/* Login form */}
            <form onSubmit={handleLogin} className="space-y-7">
              {/* EMAIL FIELD */}
              <div className="flex items-center gap-4">
                <label
                  htmlFor="email"
                  className="w-[64px] shrink-0 text-sm text-[#174FB9]"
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

              {/* PASSWORD FIELD */}
              <div className="flex items-center gap-4">
                <label
                  htmlFor="password"
                  className="w-[64px] shrink-0 text-sm text-[#174FB9]"
                >
                  Password
                </label>

                <div className="flex w-full items-center border-b border-gray-300 pb-2 transition focus-within:border-[#2870EF]">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                    className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="ml-2 text-gray-400 transition hover:text-[#174FB9]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* FORGOT PASSWORD */}
              <div className="-mt-2 flex justify-end">
                <Link
                  to="/forget"
                  className="text-xs text-gray-500 transition hover:text-[#174FB9]"
                >
                  Forgot password?
                </Link>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center rounded-md bg-[#2870EF] text-sm font-semibold text-white transition duration-200 hover:bg-[#174FB9] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={17} className="mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </form>

            {/* REGISTER */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-[#174FB9] hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}