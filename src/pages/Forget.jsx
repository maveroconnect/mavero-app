import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Eye,
  EyeOff,
  Loader2,
  ArrowLeft,
  CheckCircle2,
  Mail,
  ShieldCheck,
  LockKeyhole,
} from "lucide-react";

import BACKEND_URL from "../components/BackendUrl";

export default function ForgotPasswordScreen() {
  const navigate = useNavigate();

  // Current step
  const [step, setStep] = useState(1);

  // Form data
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // UI states
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const otpRefs = useRef([]);

  // =====================================
  // STEP 1: SEND RESET CODE
  // =====================================

  const handleSendCode = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        `${BACKEND_URL}/api/auth/forgot-password`,
        {
          email: email.trim(),
        }
      );

      toast.success("Verification code sent to your email.");

      setStep(2);

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to send verification code. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };


  // =====================================
  // OTP INPUT HANDLING
  // =====================================

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;

    const updatedOtp = [...otp];

    updatedOtp[index] = value;

    setOtp(updatedOtp);

    // Move to next input
    if (value && index < 3) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace
  const handleOtpKeyDown = (index, e) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  // Handle pasting OTP
  const handleOtpPaste = (e) => {
    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 4);

    if (!pastedValue) return;

    e.preventDefault();

    const updatedOtp = [...otp];

    pastedValue.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);

    const nextIndex = Math.min(pastedValue.length, 3);

    otpRefs.current[nextIndex]?.focus();
  };


  // =====================================
  // STEP 2: VERIFY OTP
  // =====================================

  const handleVerifyCode = async (e) => {
    e.preventDefault();

    const verificationCode = otp.join("");

    if (verificationCode.length !== 4) {
      toast.error("Please enter the complete 4-digit code.");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        `${BACKEND_URL}/api/auth/verify-reset-code`,
        {
          email: email.trim(),
          code: verificationCode,
        }
      );

      toast.success("Email verified successfully!");

      setStep(3);

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Invalid or expired verification code."
      );
    } finally {
      setLoading(false);
    }
  };


  // =====================================
  // RESEND OTP
  // =====================================

  const handleResendCode = async () => {
    try {
      setLoading(true);

      await axios.post(
        `${BACKEND_URL}/api/auth/forgot-password`,
        {
          email: email.trim(),
        }
      );

      setOtp(["", "", "", ""]);

      toast.success("A new verification code has been sent.");

      otpRefs.current[0]?.focus();

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to resend verification code."
      );
    } finally {
      setLoading(false);
    }
  };


  // =====================================
  // STEP 3: RESET PASSWORD
  // =====================================

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        `${BACKEND_URL}/api/auth/reset-password`,
        {
          email: email.trim(),
          code: otp.join(""),
          newPassword,
          confirmPassword,
        }
      );

      toast.success(
        "Password reset successful! Please login."
      );

      navigate("/login");

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to reset password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };


  // =====================================
  // BRANDING PANEL
  // =====================================

  return (
    <main className="min-h-screen w-full overflow-hidden bg-white">

      <div className="relative flex min-h-screen w-full flex-col md:flex-row">

        {/* =====================================
            LEFT BRANDING PANEL
        ====================================== */}

        <section className="mavero-brand relative flex min-h-[220px] w-full items-center justify-center overflow-hidden bg-[#174FB9] md:absolute md:inset-y-0 md:left-0 md:min-h-screen md:w-[62%]">

          <div
            className="absolute inset-0 bg-[#2870EF]"
            style={{
              clipPath:
                "polygon(0 0, 100% 0, 58% 100%, 0 100%)",
            }}
          />

          <div
            className="absolute -left-20 -top-32 h-[390px] w-[330px] rounded-[90px] bg-[#1761DD]"
            style={{
              transform: "rotate(17deg)",
            }}
          />

          <div
            className="absolute -bottom-28 left-[8%] h-48 w-[350px] rounded-[70px] bg-[#347CF5] opacity-60"
            style={{
              transform: "rotate(12deg)",
            }}
          />

          <div
            className="absolute right-[16%] top-[8%] h-24 w-12 rounded-lg border border-white/10"
            style={{
              transform: "skewY(-28deg)",
            }}
          />

          {/* Brand content */}
          <div className="relative z-10 flex flex-col items-center text-center md:mr-[12%]">

            {/* Logo */}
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
            RIGHT PASSWORD RESET PANEL
        ====================================== */}

        <section className="mavero-login relative z-20 flex min-h-[calc(100vh-220px)] w-full items-center justify-center bg-white px-6 py-12 md:absolute md:inset-y-0 md:right-0 md:min-h-screen md:w-[38%] md:justify-start md:px-0 md:py-8">

          <div className="w-full max-w-[360px] md:absolute md:right-[8%] md:w-[min(360px,29vw)]">


            {/* =====================================
                PROGRESS INDICATOR
            ====================================== */}

            <div className="mb-8">

              <div className="mb-5 flex items-center justify-between">

                {[1, 2, 3].map((number) => (

                  <div
                    key={number}
                    className="flex flex-1 items-center"
                  >

                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition ${
                        step >= number
                          ? "bg-[#2870EF] text-white"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {step > number ? (
                        <CheckCircle2 size={17} />
                      ) : (
                        number
                      )}
                    </div>

                    {number !== 3 && (
                      <div
                        className={`mx-2 h-[2px] w-full ${
                          step > number
                            ? "bg-[#2870EF]"
                            : "bg-gray-200"
                        }`}
                      />
                    )}

                  </div>

                ))}

              </div>

              <div className="flex justify-between text-[10px] text-gray-400">

                <span className={step >= 1 ? "text-[#174FB9]" : ""}>
                  Email
                </span>

                <span className={step >= 2 ? "text-[#174FB9]" : ""}>
                  Verification
                </span>

                <span className={step >= 3 ? "text-[#174FB9]" : ""}>
                  New Password
                </span>

              </div>

            </div>


            {/* =====================================
                STEP 1: EMAIL
            ====================================== */}

            {step === 1 && (

              <div>

                <div className="mb-7">

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#2870EF]">
                    <Mail size={23} />
                  </div>

                  <h2 className="text-3xl font-bold tracking-tight text-[#174FB9]">
                    Forgot Password?
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    Don't worry! Enter your registered email
                    address and we'll send you a verification
                    code to reset your password.
                  </p>

                </div>


                <form
                  onSubmit={handleSendCode}
                  className="space-y-7"
                >

                  <div className="flex items-center gap-4">

                    <label
                      htmlFor="email"
                      className="w-[64px] shrink-0 text-sm text-[#174FB9]"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) =>
                        setEmail(e.target.value)
                      }
                      autoComplete="email"
                      required
                      className="w-full border-b border-gray-300 bg-transparent pb-2 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#2870EF]"
                    />

                  </div>


                  <button
                    type="submit"
                    disabled={loading}
                    className="flex h-11 w-full items-center justify-center rounded-md bg-[#2870EF] text-sm font-semibold text-white transition hover:bg-[#174FB9] disabled:cursor-not-allowed disabled:opacity-60"
                  >

                    {loading ? (
                      <>
                        <Loader2
                          size={17}
                          className="mr-2 animate-spin"
                        />
                        Sending code...
                      </>
                    ) : (
                      "Send Verification Code"
                    )}

                  </button>

                </form>

              </div>

            )}


            {/* =====================================
                STEP 2: VERIFY OTP
            ====================================== */}

            {step === 2 && (

              <div>

                <div className="mb-7">

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#2870EF]">
                    <ShieldCheck size={23} />
                  </div>

                  <h2 className="text-3xl font-bold tracking-tight text-[#174FB9]">
                    Verify Email
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    We've sent a 4-digit verification code
                    to your email address.
                  </p>

                  <p className="mt-2 break-all text-sm font-semibold text-[#174FB9]">
                    {email}
                  </p>

                </div>


                <form
                  onSubmit={handleVerifyCode}
                  className="space-y-7"
                >

                  {/* OTP INPUTS */}
                  <div>

                    <label className="mb-4 block text-sm text-[#174FB9]">
                      Enter verification code
                    </label>

                    <div className="flex justify-between gap-3">

                      {otp.map((digit, index) => (

                        <input
                          key={index}
                          ref={(el) =>
                            (otpRefs.current[index] = el)
                          }
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) =>
                            handleOtpChange(
                              index,
                              e.target.value
                            )
                          }
                          onKeyDown={(e) =>
                            handleOtpKeyDown(index, e)
                          }
                          onPaste={handleOtpPaste}
                          className="h-12 w-12 rounded-md border border-gray-300 text-center text-xl font-bold text-[#174FB9] outline-none transition focus:border-[#2870EF] focus:ring-2 focus:ring-blue-100"
                          required
                        />

                      ))}

                    </div>

                  </div>


                  <button
                    type="submit"
                    disabled={loading}
                    className="flex h-11 w-full items-center justify-center rounded-md bg-[#2870EF] text-sm font-semibold text-white transition hover:bg-[#174FB9] disabled:cursor-not-allowed disabled:opacity-60"
                  >

                    {loading ? (
                      <>
                        <Loader2
                          size={17}
                          className="mr-2 animate-spin"
                        />
                        Verifying...
                      </>
                    ) : (
                      "Verify Code"
                    )}

                  </button>

                </form>


                {/* RESEND CODE */}
                <div className="mt-7 text-center">

                  <p className="text-sm text-gray-500">

                    Didn't receive the code?{" "}

                    <button
                      type="button"
                      onClick={handleResendCode}
                      disabled={loading}
                      className="font-semibold text-[#174FB9] hover:underline disabled:opacity-50"
                    >
                      Resend Code
                    </button>

                  </p>

                </div>

              </div>

            )}


            {/* =====================================
                STEP 3: NEW PASSWORD
            ====================================== */}

            {step === 3 && (

              <div>

                <div className="mb-7">

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#2870EF]">
                    <LockKeyhole size={23} />
                  </div>

                  <h2 className="text-3xl font-bold tracking-tight text-[#174FB9]">
                    New Password
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    Create a new password for your Mavero
                    account. Make sure it's secure and easy
                    for you to remember.
                  </p>

                </div>


                <form
                  onSubmit={handleResetPassword}
                  className="space-y-7"
                >

                  {/* NEW PASSWORD */}
                  <div className="flex items-center gap-4">

                    <label
                      htmlFor="newPassword"
                      className="w-[85px] shrink-0 text-sm text-[#174FB9]"
                    >
                      Password
                    </label>

                    <div className="flex w-full items-center border-b border-gray-300 pb-2 transition focus-within:border-[#2870EF]">

                      <input
                        id="newPassword"
                        type={
                          showPassword ? "text" : "password"
                        }
                        placeholder="New password"
                        value={newPassword}
                        onChange={(e) =>
                          setNewPassword(e.target.value)
                        }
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
                        className="ml-2 text-gray-400 hover:text-[#174FB9]"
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
                        type={
                          showConfirmPassword
                            ? "text"
                            : "password"
                        }
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) =>
                          setConfirmPassword(e.target.value)
                        }
                        autoComplete="new-password"
                        minLength={8}
                        required
                        className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword((prev) => !prev)
                        }
                        className="ml-2 text-gray-400 hover:text-[#174FB9]"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={16} />
                        ) : (
                          <Eye size={16} />
                        )}
                      </button>

                    </div>

                  </div>


                  {/* PASSWORD REQUIREMENT */}
                  <p className="-mt-3 text-xs text-gray-400">
                    Password must contain at least 8 characters.
                  </p>


                  {/* RESET BUTTON */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex h-11 w-full items-center justify-center rounded-md bg-[#2870EF] text-sm font-semibold text-white transition hover:bg-[#174FB9] disabled:cursor-not-allowed disabled:opacity-60"
                  >

                    {loading ? (
                      <>
                        <Loader2
                          size={17}
                          className="mr-2 animate-spin"
                        />
                        Resetting password...
                      </>
                    ) : (
                      "Reset Password"
                    )}

                  </button>

                </form>

              </div>

            )}


            {/* =====================================
                BACK TO LOGIN
            ====================================== */}

            <div className="mt-8 text-center">

              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#174FB9] transition hover:text-[#2870EF]"
              >

                <ArrowLeft size={15} />

                Back to Login

              </Link>

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}