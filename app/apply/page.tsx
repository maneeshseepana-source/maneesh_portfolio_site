"use client";

import { Suspense, useId, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "runeicons-react";
import { siteContent } from "../../data/siteContent";

interface InputFieldProps {
  label: string;
  type?: "text" | "email" | "url" | "textarea";
  name: string;
  value: string;
  placeholder: string;
  required?: boolean;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

const InputField = ({
  label,
  type = "text",
  name,
  value,
  placeholder,
  required = true,
  onChange,
}: InputFieldProps) => {
  const fieldId = useId();
  const inputClasses =
    "bg-[#0B0B0E] border border-white/[0.1] rounded-lg px-4 py-3 text-[16px] sm:text-[14px] text-white placeholder-zinc-600 hover:border-white/[0.2] focus:outline-none focus:border-[#D4AF37]/60 transition-colors duration-200 w-full";

  return (
    <div className="flex flex-col gap-2 w-full">
      <label
        htmlFor={fieldId}
        className="text-[12px] font-medium text-zinc-300 tracking-[-0.01em]"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="text-[#E7CB73] ml-1">
            *
          </span>
        )}
      </label>
      {type === "textarea" ? (
        <textarea
          id={fieldId}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          aria-required={required}
          rows={4}
          className={`${inputClasses} resize-none`}
          placeholder={placeholder}
        />
      ) : (
        <input
          id={fieldId}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          aria-required={required}
          className={inputClasses}
          placeholder={placeholder}
        />
      )}
    </div>
  );
};

function ApplyFormContent() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") ?? "";
  const selectedSystem = searchParams.get("system") ?? "";

  const { form, title, description } = siteContent.finalCta;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: initialEmail,
    website: "",
    bottleneck: selectedSystem
      ? `Interested in: ${selectedSystem}\n\n`
      : "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
      ...formData,
      selectedSystem: selectedSystem || undefined,
      subject: `New Strategy Application from ${formData.firstName} ${formData.lastName}`,
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (result.success) {
        setIsSubmitted(true);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          website: "",
          bottleneck: "",
        });
      } else {
        setSubmitError("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitError("Connection error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="relative max-w-2xl w-full mx-auto text-center flex flex-col items-center z-10 mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-8 px-3.5 py-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] text-zinc-400 hover:text-[#E7CB73] hover:border-[#D4AF37]/40 transition-colors duration-200 text-[12px]"
        >
          <span className="inline-flex">
            <ArrowLeft size={14} />
          </span>
          <span>Back to Home</span>
        </Link>

        <h1 className="font-serif font-normal text-[34px] sm:text-[44px] md:text-[56px] text-white mb-4 leading-[1.04] tracking-[-0.03em] text-balance">
          {title.main}{" "}
          <span className="italic font-normal text-slash-gold">
            {title.highlight}
          </span>
        </h1>
        <p className="text-[15px] text-zinc-400 leading-[1.6] max-w-md">
          {description}
        </p>
      </div>

      <div className="w-full max-w-2xl relative z-10">
        {isSubmitted ? (
          <div className="studio-card-featured flex flex-col items-center gap-4 p-10 md:p-12 rounded-xl text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-2 text-[#050506]">
              <Check size={22} />
            </div>
            <h3 className="font-serif font-normal text-3xl text-white">
              Application Received
            </h3>
            <p className="text-zinc-400 text-[14px] mb-4 max-w-md">
              {form.success}
            </p>
            <Link
              href="/"
              className="px-6 py-2.5 text-[13px] font-medium text-[#050506] rounded-lg bg-white btn-gold-hover"
            >
              Return Home
            </Link>
          </div>
        ) : (
          <form
            className="studio-card rounded-xl p-5 sm:p-7 md:p-10 text-left shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
            onSubmit={handleSubmit}
          >
            {selectedSystem && (
              <div className="mb-6 pb-5 border-b border-white/[0.08] flex items-center justify-between text-[12px]">
                <span className="text-zinc-400">Selected System</span>
                <span className="text-[#E7CB73] font-medium">
                  {selectedSystem}
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <InputField
                label={form.fields.firstName.label}
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder={form.fields.firstName.placeholder}
              />
              <InputField
                label={form.fields.lastName.label}
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder={form.fields.lastName.placeholder}
              />
            </div>

            <div className="mb-5">
              <InputField
                label={form.fields.email.label}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={form.fields.email.placeholder}
              />
            </div>

            <div className="mb-5">
              <InputField
                label={form.fields.website.label}
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder={form.fields.website.placeholder}
              />
            </div>

            <div className="mb-7">
              <InputField
                label={form.fields.bottleneck.label}
                type="textarea"
                name="bottleneck"
                value={formData.bottleneck}
                onChange={handleChange}
                placeholder={form.fields.bottleneck.placeholder}
              />
            </div>

            {submitError && (
              <p
                role="alert"
                className="mb-4 text-[13px] text-amber-300/95 bg-amber-500/10 border border-amber-400/25 rounded-lg px-3.5 py-2.5"
              >
                {submitError}
              </p>
            )}

            <div className="flex items-center justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`group flex w-full md:w-auto min-h-[44px] items-center justify-center gap-2 px-6 py-3 text-[13px] font-medium text-[#050506] rounded-lg bg-white cursor-pointer btn-gold-hover ${isSubmitting ? "opacity-60 cursor-not-allowed" : ""
                  }`}
              >
                <span>{isSubmitting ? "Submitting..." : form.submit}</span>
                {!isSubmitting && (
                  <span className="inline-flex">
                    <ArrowUpRight size={15} />
                  </span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}

export default function ApplyPage() {
  return (
    <main
      id="main-content"
      className="min-h-[calc(100dvh-100px)] bg-[#050506] py-12 sm:py-16 md:py-24 px-5 sm:px-6 relative overflow-x-clip flex flex-col items-center justify-center"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(212,175,55,0.06), transparent 70%)",
        }}
      />

      <Suspense
        fallback={
          <div className="text-zinc-400 text-[13px]">Loading application...</div>
        }
      >
        <ApplyFormContent />
      </Suspense>
    </main>
  );
}
