"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  FiChevronDown,
  FiEdit,
  FiList,
  FiMail,
  FiMapPin,
  FiPhone,
  FiRefreshCw,
  FiSend,
  FiUser,
} from "react-icons/fi";
import { FaCheckCircle, FaEnvelope } from "react-icons/fa";
import { BsChatLeftText } from "react-icons/bs";
import { getHomeContent } from "@/lib/homeLocales";

const contactInfo = [
  { icon: FiMail, text: "hello@devsrank.com" },
  { icon: FiMapPin, text: "Faisalabad, Pakistan" },
  { icon: FiPhone, text: "+92 (300) 1234 968" },
];

const inputWrapper =
  "flex items-center gap-3 rounded-2xl border border-[#EAE4F5] bg-white px-4 sm:px-4";

const inputField =
  "w-full bg-transparent py-4 text-base text-neutral-900 placeholder:text-neutral-500 outline-none";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
};

async function fetchCaptcha() {
  const response = await fetch("/api/contact/captcha", { cache: "no-store" });
  const result = await response.json();

  if (!response.ok || !result.image || !result.token) {
    throw new Error("Could not load CAPTCHA");
  }

  return result;
}

export default function Contact({ locale = "us" }) {
  const content = getHomeContent(locale).contact;
  const [formData, setFormData] = useState(emptyForm);
  const [captcha, setCaptcha] = useState({ image: "", token: "", answer: "" });
  const [isCaptchaLoading, setIsCaptchaLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const refreshCaptcha = useCallback(async () => {
    setIsCaptchaLoading(true);
    setCaptcha((current) => ({ ...current, answer: "" }));

    try {
      const result = await fetchCaptcha();
      setCaptcha({ image: result.image, token: result.token, answer: "" });
    } catch {
      setFeedback({
        type: "error",
        message: content.loadError,
      });
    } finally {
      setIsCaptchaLoading(false);
    }
  }, [content.loadError]);

  useEffect(() => {
    let active = true;

    async function loadCaptcha() {
      try {
        const result = await fetchCaptcha();
        if (active) {
          setCaptcha({ image: result.image, token: result.token, answer: "" });
        }
      } catch {
        if (active) {
          setFeedback({
            type: "error",
            message: content.loadError,
          });
        }
      } finally {
        if (active) setIsCaptchaLoading(false);
      }
    }

    void loadCaptcha();
    return () => {
      active = false;
    };
  }, [content.loadError]);

  const canSubmit =
    Object.values(formData).every((value) => value.trim()) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()) &&
    captcha.answer.trim().length === 6 &&
    Boolean(captcha.image && captcha.token) &&
    !isCaptchaLoading &&
    !isSubmitting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          captchaAnswer: captcha.answer,
          captchaToken: captcha.token,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        setFeedback({
          type: "error",
          message: content.sendError,
        });

        if (result.code === "INVALID_CAPTCHA") {
          await refreshCaptcha();
          setFeedback({
            type: "error",
            message: content.captchaError,
          });
        }
        return;
      }

      setFormData(emptyForm);
      setFeedback({
        type: "success",
        message: content.sentFallback,
      });
    } catch {
      setFeedback({
        type: "error",
        message: content.sendError,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full py-12 md:py-16">
      <div className="mycontainer">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D3BBFF] bg-[#F7F4FF] px-4 py-2 text-sm font-semibold text-neutral-900">
              <FaEnvelope className="text-lg text-[#6B15C6]" />
              {content.badge}
            </span>

            <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
              {content.headingBefore}{" "}
              <span className="text-[#6B15C6]">{content.headingHighlight}</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-black sm:text-lg">
              {content.intro}
            </p>

            <div className="mt-8 flex max-w-md flex-col gap-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-4 rounded-full border border-[#6B15C633] bg-white px-5 py-3 sm:px-6 sm:py-5"
                  >
                    <Icon className="shrink-0 text-xl text-[#6B15C6]" />
                    <span className="text-base text-neutral-900 sm:text-lg">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form Card */}
          <div className="rounded-[32px] border border-purple-200 bg-white p-5 shadow-xl shadow-[#0000001A] sm:p-8 lg:col-span-3 lg:rounded-[40px]">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#6B15C6] sm:h-14 sm:w-14 sm:rounded-2xl">
                {feedback?.type === "success" ? (
                  <FaCheckCircle className="text-xl text-white sm:text-2xl" />
                ) : (
                  <BsChatLeftText className="text-xl text-white sm:text-2xl" />
                )}
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
                {feedback?.type === "success"
                  ? content.sentHeading
                  : content.sendHeading}
              </h3>
            </div>

            {feedback?.type === "success" ? (
              <div
                role="status"
                className="mt-6 flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-[#D3BBFF] bg-[#F7F4FF] px-6 py-10 text-center"
              >
                <FaCheckCircle
                  className="text-5xl text-[#6B15C6]"
                  aria-hidden="true"
                />
                <h4 className="mt-5 text-2xl font-bold text-neutral-900">
                  {content.thanks}
                </h4>
                <p className="mt-3 max-w-md text-base leading-relaxed text-neutral-700">
                  {feedback.message} {content.teamReply}
                </p>
                <p className="mt-4 text-sm text-neutral-500">
                  {content.sentVia}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 flex flex-col gap-4"
              >
              {/* Names */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className={inputWrapper}>
                  <FiUser className="shrink-0 text-xl text-neutral-600" />
                  <input
                    type="text"
                    name="firstName"
                    autoComplete="given-name"
                    placeholder={content.fields.firstName}
                    className={inputField}
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        firstName: e.target.value,
                      }))
                    }
                    required
                  />
                </label>

                <label className={inputWrapper}>
                  <FiUser className="shrink-0 text-xl text-neutral-600" />
                  <input
                    type="text"
                    name="lastName"
                    autoComplete="family-name"
                    placeholder={content.fields.lastName}
                    className={inputField}
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        lastName: e.target.value,
                      }))
                    }
                    required
                  />
                </label>
              </div>

              {/* Email */}
              <label className={inputWrapper}>
                <FiMail className="shrink-0 text-xl text-neutral-600" />
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder={content.fields.email}
                  className={inputField}
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((current) => ({
                      ...current,
                      email: e.target.value,
                    }))
                  }
                  required
                />
              </label>

              {/* Subject */}
              <label className={`${inputWrapper} relative`}>
                <FiList className="shrink-0 text-xl text-neutral-600" />
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData((current) => ({
                      ...current,
                      subject: e.target.value,
                    }))
                  }
                  className="w-full cursor-pointer appearance-none bg-transparent py-4 pr-8 text-base text-neutral-900 outline-none"
                  required
                >
                  <option value="" disabled>
                    {content.fields.subject}
                  </option>
                  <option value="support">{content.fields.support}</option>
                  <option value="feedback">{content.fields.feedback}</option>
                  <option value="partnership">{content.fields.partnership}</option>
                  <option value="other">{content.fields.other}</option>
                </select>
                <FiChevronDown className="pointer-events-none absolute right-4 text-xl text-neutral-700 sm:right-6" />
              </label>

              {/* Message */}
              <label className={`${inputWrapper} items-start py-4`}>
                <FiEdit className="mt-0.5 shrink-0 text-xl text-neutral-600" />
                <textarea
                  rows={6}
                  name="message"
                  placeholder={content.fields.message}
                  className="w-full resize-none bg-transparent text-base text-neutral-900 placeholder:text-neutral-500 outline-none"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((current) => ({
                      ...current,
                      message: e.target.value,
                    }))
                  }
                  maxLength={5000}
                  required
                />
              </label>

              {/* CAPTCHA */}
              <div
                role="group"
                aria-label={content.securityCheck}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border border-[#EAE4F5] bg-[#FAF8FF] p-2 sm:flex"
              >
                {captcha.image ? (
                  <Image
                    src={captcha.image}
                    alt={content.captchaAlt}
                    width={320}
                    height={90}
                    unoptimized
                    className="h-auto w-full min-w-[88px] max-w-[190px] rounded-lg border border-[#EAE4F5] bg-white sm:order-1 sm:w-[48%]"
                  />
                ) : (
                  <span
                    className="flex h-12 w-full min-w-[88px] max-w-[190px] items-center justify-center rounded-lg border border-[#EAE4F5] bg-white text-xs text-neutral-600 sm:order-1 sm:w-[48%]"
                    role="status"
                  >
                    {isCaptchaLoading ? content.loading : content.unavailable}
                  </span>
                )}

                <input
                  type="text"
                  name="captchaAnswer"
                  aria-label={content.captchaInput}
                  className="col-span-2 row-start-2 h-12 min-w-0 rounded-xl border border-[#EAE4F5] bg-white px-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-500 focus:border-[#6B15C6] sm:order-2 sm:flex-1"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  maxLength={6}
                  placeholder={content.fields.code}
                  value={captcha.answer}
                  onChange={(e) =>
                    setCaptcha((current) => ({
                      ...current,
                      answer: e.target.value,
                    }))
                  }
                  required
                />

                <button
                  type="button"
                  onClick={() => void refreshCaptcha()}
                  disabled={isCaptchaLoading}
                  aria-label={content.refreshCaptcha}
                  title={content.newCode}
                  className="col-start-2 row-start-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D3BBFF] bg-white text-[#6B15C6] transition hover:bg-[#F7F4FF] disabled:cursor-not-allowed disabled:opacity-50 sm:order-3"
                >
                  <FiRefreshCw
                    className={isCaptchaLoading ? "animate-spin" : ""}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {feedback?.type === "error" && (
                <p
                  role="alert"
                  className="text-sm text-red-700"
                >
                  {feedback.message}
                </p>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6B15C6] py-4 text-base font-semibold text-white transition-colors duration-300 sm:text-lg ${
                  canSubmit
                    ? "cursor-pointer hover:bg-[#5a10a9]"
                    : "cursor-not-allowed opacity-50"
                }`}
              >
                {isSubmitting ? content.sending : content.send}
                <FiSend className="text-xl" aria-hidden="true" />
              </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
