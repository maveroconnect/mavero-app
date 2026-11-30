import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import localforage from "localforage";
import {
  ArrowLeft,
  Loader2,
  CheckCircle2,
  MessageCircle,
  FileText,
  Clock,
  ShieldCheck,
  X,
} from "lucide-react";
import API_URL from "../components/BackendUrl.jsx";

const COMPANY_WHATSAPP = "2348116545522"; // digits only

export default function CreateOrder() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state || {};
  const prefilled = state.prefilled || {};

  const [form, setForm] = useState({
    type: prefilled.type || state.service?.title || "",
    description: prefilled.description || "",
    location: prefilled.location || "",
  });
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [loading, setLoading] = useState(false);
  const [createdOrder, setCreatedOrder] = useState(null);

  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(true);

  // Fetch user once
  useEffect(() => {
    const load = async () => {
      try {
        const token = await localforage.getItem("mavero_token");
        if (!token) {
          navigate("/login", { replace: true });
          return;
        }

        // Cached user (instant), then refresh from API
        const cached = await localforage.getItem("mavero_user");
        if (cached) setUser(cached);

        const res = await axios.get(`${API_URL}/getUser`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const fetched = res.data?.user || res.data || null;
        setUser(fetched);
        await localforage.setItem("mavero_user", fetched);
      } catch (err) {
        if (err?.response?.status === 401) {
          await localforage.removeItem("mavero_token");
          await localforage.removeItem("mavero_user");
          navigate("/login", { replace: true });
        }
      } finally {
        setUserLoading(false);
      }
    };

    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.type.trim()) errs.type = "Please provide a service type";
    if (!form.description.trim())
      errs.description = "Please provide a description";
    if (!form.location.trim())
      errs.location = "Please provide a service location";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const userId = user?._id || user?.id;
  const userName = user?.firstname
    ? `${user.firstname} ${user.lastname || ""}`.trim()
    : user?.name || undefined;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError("");
    if (!validate()) return;

    if (!userId) {
      setGeneralError("Couldn't identify your account. Please log in again.");
      return;
    }

    setLoading(true);

    try {
      const token = await localforage.getItem("mavero_token");

      const data = {
        type: form.type.trim(),
        description: form.description.trim(),
        location: form.location.trim(),
        userId: userId,
        customer_name: userName,
      };
      const res = await axios.post(`${API_URL}/create`, data
      );

      const order = res.data?.order || res.data;
      setCreatedOrder(order);
    } catch (err) {
      setGeneralError(
        err?.response?.data?.message ||
          err?.message ||
          "Something went wrong. Please try again.",
      );

      if (err?.response?.status === 401) {
        await localforage.removeItem("mavero_token");
        await localforage.removeItem("mavero_user");
        navigate("/login", { replace: true });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const message =
      `Hello, I'd like to request an estimate quote for my order.%0A%0A` +
      `*Order ID:* ${encodeURIComponent(createdOrder?._id || "N/A")}%0A` +
      `*Service Type:* ${encodeURIComponent(form.type)}%0A` +
      `*Description:* ${encodeURIComponent(form.description)}%0A` +
      `*Location:* ${encodeURIComponent(form.location)}%0A` +
      (userName ? `*Customer:* ${encodeURIComponent(userName)}%0A` : "") +
      `%0AThank you.`;

    window.open(`https://wa.me/${COMPANY_WHATSAPP}?text=${message}`, "_blank");
  };

  /* ------------------- Success ------------------- */
  if (createdOrder) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4 py-10 pb-[env(safe-area-inset-bottom)]">
        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-6 sm:p-8 max-w-md w-full shadow-sm">
          <div className="flex justify-end">
            <button
              onClick={() => navigate("/history", { replace: true })}
              className="w-9 h-9 rounded-full bg-[#F7F8FA] hover:bg-[#EEF5FB] flex items-center justify-center text-[#777777] hover:text-[#1B4F8B] transition cursor-pointer"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex justify-center -mt-2">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-50 flex items-center justify-center">
              <CheckCircle2 size={40} className="text-green-500" />
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E1E1E] text-center mt-4 mb-2">
            Order Created!
          </h2>
          <p className="text-sm text-[#777777] text-center mb-1">
            Your order has been successfully submitted.
          </p>
          {createdOrder._id && (
            <p className="text-xs text-center text-[#999999] font-mono mb-6">
              Ref: {createdOrder._id}
            </p>
          )}

          <div className="rounded-xl bg-[#EEF5FB] border border-[#1B4F8B]/10 p-4 sm:p-5 mb-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
                <FileText size={20} className="text-[#1B4F8B]" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-[#1E1E1E] mb-1">
                  Get your estimate quote faster
                </h3>
                <p className="text-xs text-[#555555] leading-relaxed">
                  Message our team on WhatsApp with your order details so we can
                  prepare your estimate quote right away.
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#555555]">
                <Clock size={14} className="text-[#1B4F8B] shrink-0" />
                <span>Faster response time</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#555555]">
                <ShieldCheck size={14} className="text-[#1B4F8B] shrink-0" />
                <span>Direct with our team — no waiting</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleWhatsApp}
              className="w-full h-12 rounded-xl bg-[#1B4F8B] hover:bg-[#15406f] active:bg-[#0f2f52] text-white font-extrabold text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <MessageCircle size={18} />
              Request Estimate Quote on WhatsApp
            </button>
            <button
              onClick={() => navigate("/history", { replace: true })}
              className="w-full h-12 rounded-xl border border-[#E8E8E8] text-[#1E1E1E] font-bold text-sm hover:bg-[#F7F8FA] transition cursor-pointer"
            >
              Maybe later
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------ Form ------------------------------ */
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-[env(safe-area-inset-bottom)]">
      <div className="sticky top-0 z-10 bg-[#F8FAFC]/95 backdrop-blur border-b border-[#EAEAEA] md:border-0 md:bg-transparent md:static">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-auto md:py-6 flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm font-bold text-[#1B4F8B] cursor-pointer hover:opacity-80 transition"
          >
            <ArrowLeft size={18} /> Back
          </button>
          <h1 className="md:hidden text-base font-extrabold text-[#1E1E1E] ml-3 truncate">
            New Order
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-0 pb-10">
        <div className="hidden md:block mb-6">
          <h1 className="text-2xl lg:text-3xl font-extrabold text-[#1E1E1E] mb-1">
            New Order
          </h1>
          <p className="text-sm text-[#777777]">
            Tell us what you need. Our team will review your request and provide
            an estimate quote.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EAEAEA] p-5 sm:p-6 lg:p-8 shadow-sm">
          {generalError && (
            <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">
              {generalError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div>
              <label className="block text-sm font-bold text-[#1E1E1E] mb-1.5">
                Service Type <span className="text-[#D4AF37]">*</span>
              </label>
              <input
                type="text"
                name="type"
                value={form.type}
                onChange={handleChange}
                placeholder="e.g. Plumbing"
                className="w-full h-12 rounded-xl border border-[#E8E8E8] px-4 text-sm focus:outline-none focus:border-[#1B4F8B] focus:ring-2 focus:ring-[#1B4F8B]/10 transition"
              />
              {errors.type && (
                <p className="text-xs text-red-500 mt-1">{errors.type}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-bold text-[#1E1E1E] mb-1.5">
                Description <span className="text-[#D4AF37]">*</span>
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Describe what you need done..."
                className="w-full rounded-xl border border-[#E8E8E8] px-4 py-3 text-sm focus:outline-none focus:border-[#1B4F8B] focus:ring-2 focus:ring-[#1B4F8B]/10 transition resize-none"
              />
              {errors.description && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.description}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-bold text-[#1E1E1E] mb-1.5">
                Service Location <span className="text-[#D4AF37]">*</span>
              </label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Enter your address"
                className="w-full h-12 rounded-xl border border-[#E8E8E8] px-4 text-sm focus:outline-none focus:border-[#1B4F8B] focus:ring-2 focus:ring-[#1B4F8B]/10 transition"
              />
              {errors.location && (
                <p className="text-xs text-red-500 mt-1">{errors.location}</p>
              )}
            </div>

            <div className="rounded-xl bg-[#F7F8FA] border border-[#EAEAEA] p-3.5 flex items-start gap-2.5">
              <ShieldCheck
                size={18}
                className="text-[#1B4F8B] shrink-0 mt-0.5"
              />
              <p className="text-xs text-[#555555] leading-relaxed">
                <span className="font-bold text-[#1E1E1E]">
                  No payment required yet.
                </span>{" "}
                Our team will review your request and provide an estimate quote
                before any work begins.
              </p>
            </div>

            <div className="pt-2 sm:pt-4">
              <button
                type="submit"
                disabled={loading || userLoading || !userId}
                className="w-full h-12 rounded-xl bg-[#1B4F8B] hover:bg-[#15406f] active:bg-[#0f2f52] text-white font-extrabold text-sm transition disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Creating
                    order...
                  </>
                ) : userLoading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Loading
                    account...
                  </>
                ) : (
                  "Create Order"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
