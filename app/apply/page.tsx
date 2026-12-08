"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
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
  const inputClasses =
    "bg-[#050507] border border-white/[0.1] rounded-xl px-4 py-3 text-[15px] text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-[#D4AF37]/70 focus:ring-1 focus:ring-[#D4AF37]/40 transition-all duration-200 w-full";

  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          rows={4}
          className={`${inputClasses} resize-none`}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className={inputClasses}
          placeholder={placeholder}
        />
      )}
    </div>
  );
};

export default function ApplyPage() {
  const { form, title, description } = siteContent.finalCta;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    website: "",
    bottleneck: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
      ...formData,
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
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Connection error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-[calc(100dvh-72px)] bg-[#050507] py-16 md:py-24 px-6 relative overflow-hidden flex flex-col items-center justify-center">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(212,175,55,0.1), transparent 70%)",
        }}
      />

      <div className="relative max-w-2xl w-full mx-auto text-center flex flex-col items-center z-10 mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-white hover:border-white/[0.18] transition-colors font-mono text-[11px] uppercase tracking-[0.16em]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <h1 className="font-serif font-normal text-[40px] md:text-[54px] text-[#FAFAFA] mb-4 leading-[1.04] tracking-[-0.025em]">
          {title.main}{" "}
          <span className="block italic text-[#E7CB73] mt-1">
            {title.highlight}
          </span>
        </h1>
        <p className="text-[16px] md:text-[17px] text-zinc-400 leading-[1.65] max-w-lg font-light">
          {description}
        </p>
      </div>

      <div className="w-full max-w-2xl relative z-10">
        {isSubmitted ? (
          <div className="flex flex-col items-center gap-4 p-10 md:p-12 bg-[#09090D] border border-[#D4AF37]/35 rounded-2xl text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)] hairline-sheen-gold">
            <div className="w-14 h-14 rounded-full bg-[#D4AF37] flex items-center justify-center mb-2 shadow-[0_0_30px_rgba(212,175,55,0.35)]">
              <Check className="w-7 h-7 text-[#050507]" strokeWidth={2.5} />
            </div>
            <h3 className="font-serif font-normal text-3xl text-[#FAFAFA]">
              Application Received
            </h3>
            <p className="text-zinc-400 text-[16px] mb-4 max-w-md font-light">
              {form.success}
            </p>
            <Link
              href="/"
              className="px-7 py-3 text-[14px] font-medium text-[#050507] rounded-full bg-white hover:bg-zinc-200 transition-colors"
            >
              Return Home
            </Link>
          </div>
        ) : (
          <form
            className="bg-[#09090D] border border-white/[0.08] rounded-2xl p-7 md:p-10 text-left shadow-[0_24px_80px_rgba(0,0,0,0.65)] hairline-sheen relative overflow-hidden"
            onSubmit={handleSubmit}
          >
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

            <div className="flex items-center justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`group flex w-full md:w-auto items-center justify-center gap-2.5 px-7 py-3.5 text-[14px] font-medium text-[#050507] rounded-full bg-white hover:bg-zinc-200 transition-all cursor-pointer shadow-[0_0_25px_rgba(255,255,255,0.12)] ${
                  isSubmitting ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                <span>{isSubmitting ? "Architecting..." : form.submit}</span>
                {!isSubmitting && (
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
