import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import localforage from "localforage";
import toast from "react-hot-toast";
import { Eye, EyeOff, Loader2 } from "lucide-react";

import BACKEND_URL from "../components/BackendUrl";

export default function RegisterScreen() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phonenumber: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle registration
  const handleRegister = async (e) => {
    e.preventDefault();

    const {
      firstname,
      lastname,
      email,
      phonenumber,
      password,
      confirmPassword,
    } = formData;

    // Validate empty fields
    if (
      !firstname.trim() ||
      !lastname.trim() ||
      !email.trim() ||
      !phonenumber.trim() ||
      !password ||
      !confirmPassword
    ) {
      toast.error("Please fill in all fields.");
      return;
    }

    // Validate password length
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    // Validate password match
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${BACKEND_URL}/api/auth/register`,
        {
          firstname: firstname.trim(),
          lastname: lastname.trim(),
          email: email.trim(),
          phonenumber: phonenumber.trim(),
          password,
          confirmPassword,
        }
      );

      const data = response.data;

      const user = data.user || data.data?.user;

      const token =
        data.token ||
        data.accessToken ||
        data.data?.token;

      // Save authentication details if returned
      if (user && token) {
        await localforage.setItem("mavero_token", token);
        await localforage.setItem("mavero_user", user);

        toast.success("Account created successfully!");

        if (
          user.role === "provider" ||
          user.role === "service_provider"
        ) {
          navigate("/provider/dashboard");
        } else {
          navigate("/home");
        }
      } else {
        toast.success(
          data.message || "Registration successful! Please login."
        );

        navigate("/login");
      }

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to create account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full overflow-hidden bg-white">

      <div className="relative flex min-h-screen w-full flex-col md:flex-row">

        {/* =====================================
            LEFT BRANDING PANEL
        ====================================== */}

        <section className="mavero-brand relative flex min-h-[220px] w-full items-center justify-center overflow-hidden bg-[#174FB9] md:absolute md:inset-y-0 md:left-0 md:min-h-screen md:w-[62%]">

          {/* Main blue background shape */}
          <div
            className="absolute inset-0 bg-[#2870EF]"
            style={{
              clipPath:
                "polygon(0 0, 100% 0, 58% 100%, 0 100%)",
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

            {/* Mavero logo symbol */}
            <div className="relative mb-7 h-[82px] w-[100px]">

              <div
                className="absolute left-[8px] top-[4px] h-[62px] w-[78px] rounded-md bg-white/60"
                style={{
                  transform: "skew(-25deg) rotate(-10deg)",
                }}
              />

              <div
                className="absolute left-[18px] top-[22px] h-[62px] w-[78px] rounded-md bg-white"
                style={{
                  transform: "skew(-25deg) rotate(-10deg)",
                }}
              />

            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              MAVERO
            </h1>

            <p className="mt-1 text-base font-light tracking-[3px] text-white/90 md:text-lg">
              CONNECT
            </p>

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

              <p className="mt-2 text-sm text-gray-500">
                Join Mavero and get started today.
              </p>

            </div>


            {/* Signup form */}
            <form
              onSubmit={handleRegister}
              className="space-y-5"
            >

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
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                    className="ml-2 text-gray-400 transition hover:text-[#174FB9]"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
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
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                    className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    className="ml-2 text-gray-400 transition hover:text-[#174FB9]"
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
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


              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="mt-3 flex h-11 w-full items-center justify-center rounded-md bg-[#2870EF] text-sm font-semibold text-white transition duration-200 hover:bg-[#174FB9] disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading ? (
                  <>
                    <Loader2
                      size={17}
                      className="mr-2 animate-spin"
                    />
                    Creating account...
                  </>
                ) : (
                  "Create Account"
                )}

              </button>

            </form>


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