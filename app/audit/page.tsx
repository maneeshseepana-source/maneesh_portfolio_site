"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ChartBar,
  Check,
  ChevronDown,
  TrendingUp,
  Video,
} from "runeicons-react";
import { siteContent } from "../../data/siteContent";

interface FormFieldProps {
  id: string;
  label: string;
  type?: "text" | "email" | "url" | "number" | "textarea";
  name: string;
  value: string;
  placeholder: string;
  required?: boolean;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  hint?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  onBlur?: (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

const INPUT_BASE =
  "w-full rounded-lg border border-white/[0.11] bg-[#0B0B0F] px-3.5 sm:px-4 py-3 text-[16px] sm:text-[14px] text-white placeholder-zinc-600 hover:border-white/[0.2] focus:outline-none focus:border-[#D4AF37]/65 transition-colors duration-200";

function FormField({
  id,
  label,
  type = "text",
  name,
  value,
  placeholder,
  required = false,
  autoComplete,
  inputMode,
  hint,
  onChange,
  onBlur,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="text-[12.5px] sm:text-[12px] font-medium text-zinc-300 tracking-[-0.01em]"
        >
          {label}
          {required && (
            <span aria-hidden="true" className="text-[#E7CB73] ml-1">
              *
            </span>
          )}
        </label>
        {!required && (
          <span className="text-[11px] text-zinc-500">Optional</span>
        )}
      </div>

      {type === "textarea" ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-required={required}
          rows={3}
          placeholder={placeholder}
          className={`${INPUT_BASE} resize-y min-h-[96px]`}
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          aria-required={required}
          autoComplete={autoComplete}
          inputMode={inputMode}
          min={type === "number" ? 0 : undefined}
          placeholder={placeholder}
          className={INPUT_BASE}
        />
      )}

      {hint && <span className="text-[11.5px] text-zinc-500">{hint}</span>}
    </div>
  );
}

interface SelectFieldProps {
  id: string;
  label: string;
  name: string;
  value: string;
  options: readonly string[];
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

function SelectField({
  id,
  label,
  name,
  value,
  options,
  placeholder,
  onChange,
}: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="text-[12.5px] sm:text-[12px] font-medium text-zinc-300 tracking-[-0.01em]"
        >
          {label}
        </label>
        <span className="text-[11px] text-zinc-500">Optional</span>
      </div>

      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          className={`${INPUT_BASE} appearance-none pr-10 cursor-pointer [color-scheme:dark] ${
            value ? "text-white" : "text-zinc-500"
          }`}
        >
          <option value="" className="bg-[#0B0B0F] text-zinc-500">
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-[#0B0B0F] text-white">
              {opt}
            </option>
          ))}
        </select>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
        >
          <ChevronDown size={15} />
        </span>
      </div>
    </div>
  );
}

function DeliverableIcon({
  kind,
}: {
  kind: "scorecard" | "video" | "recommendations";
}) {
  switch (kind) {
    case "scorecard":
      return <ChartBar size={15} />;
    case "video":
      return <Video size={15} />;
    case "recommendations":
    default:
      return <TrendingUp size={15} />;
  }
}

export default function FreePipelineAuditPage() {
  const uid = useId();
  const challengesRef = useRef<HTMLFieldSetElement>(null);

  const {
    title,
    description,
    deliverablesHeading,
    deliverables,
    channelOptions,
    challengeOptions,
    budgetOptions,
    dealSizeOptions,
    trafficOptions,
  } = siteContent.pipelineAudit;

  const [step1Submitting, setStep1Submitting] = useState(false);
  const [step1Submitted, setStep1Submitted] = useState(false);
  const [step1Error, setStep1Error] = useState<string | null>(null);
  const [challengeError, setChallengeError] = useState<string | null>(null);

  const [coreData, setCoreData] = useState({
    fullName: "",
    workEmail: "",
    companyWebsite: "",
    companyName: "",
    productDescription: "",
    idealCustomer: "",
    otherChannel: "",
    otherChallenge: "",
  });

  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [selectedChallenges, setSelectedChallenges] = useState<string[]>([]);

  const [enrichmentSubmitting, setEnrichmentSubmitting] = useState(false);
  const [enrichmentSubmitted, setEnrichmentSubmitted] = useState(false);
  const [enrichmentError, setEnrichmentError] = useState<string | null>(null);

  const [enrichmentData, setEnrichmentData] = useState({
    monthlyBudget: "",
    dealSize: "",
    customDealSize: "",
    monthlyTraffic: "",
    monthlyQualifiedLeads: "",
    pipelineGoal: "",
  });

  const handleCoreChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setCoreData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const normalizeWebsite = () => {
    const trimmed = coreData.companyWebsite.trim();
    if (!trimmed) return;
    if (!/^https?:\/\//i.test(trimmed)) {
      setCoreData((prev) => ({ ...prev, companyWebsite: `https://${trimmed}` }));
    }
  };

  const toggleSelection = (
    option: string,
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    clearError?: () => void
  ) => {
    setList((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
    clearError?.();
  };

  const handleCoreSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep1Error(null);

    if (selectedChallenges.length === 0) {
      setChallengeError("Please select at least one acquisition challenge.");
      challengesRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    const websiteNormalized =
      coreData.companyWebsite.trim() &&
      !/^https?:\/\//i.test(coreData.companyWebsite.trim())
        ? `https://${coreData.companyWebsite.trim()}`
        : coreData.companyWebsite.trim();

    setStep1Submitting(true);

    const formattedChannels = selectedChannels.map((ch) =>
      ch === "Other" && coreData.otherChannel.trim()
        ? `Other: ${coreData.otherChannel.trim()}`
        : ch
    );

    const formattedChallenges = selectedChallenges.map((c) =>
      c === "Other." && coreData.otherChallenge.trim()
        ? `Other: ${coreData.otherChallenge.trim()}`
        : c
    );

    const payload = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
      subject: `Free Pipeline Audit Request — ${coreData.companyName}`,
      fullName: coreData.fullName,
      email: coreData.workEmail,
      companyName: coreData.companyName,
      companyWebsite: websiteNormalized,
      whatCompanySells: coreData.productDescription,
      idealCustomer: coreData.idealCustomer,
      acquisitionChannels: formattedChannels.join(", ") || "None specified",
      acquisitionChallenges: formattedChallenges.join(", "),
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
        setStep1Submitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setStep1Error("Unable to submit right now. Please try again.");
      }
    } catch (err) {
      console.error("Audit submit error:", err);
      setStep1Error("Connection error. Please check your internet and retry.");
    } finally {
      setStep1Submitting(false);
    }
  };

  const handleEnrichmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnrichmentError(null);
    setEnrichmentSubmitting(true);

    const resolvedDealSize =
      enrichmentData.dealSize === "Custom amount" &&
      enrichmentData.customDealSize.trim()
        ? `$${enrichmentData.customDealSize.trim()}`
        : enrichmentData.dealSize;

    const payload = {
      access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
      subject: `Pipeline Audit Enrichment — ${coreData.companyName}`,
      fullName: coreData.fullName,
      email: coreData.workEmail,
      companyName: coreData.companyName,
      monthlyMarketingBudget: enrichmentData.monthlyBudget || "Not specified",
      averageDealSize: resolvedDealSize || "Not specified",
      monthlyWebsiteTraffic: enrichmentData.monthlyTraffic || "Not specified",
      monthlyQualifiedLeads:
        enrichmentData.monthlyQualifiedLeads || "Not specified",
      primaryPipelineGoal: enrichmentData.pipelineGoal || "Not specified",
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
        setEnrichmentSubmitted(true);
      } else {
        setEnrichmentError("Unable to send additional details. Please retry.");
      }
    } catch (err) {
      console.error("Audit enrichment error:", err);
      setEnrichmentError("Connection error. Please try again.");
    } finally {
      setEnrichmentSubmitting(false);
    }
  };

  return (
    <main
      id="main-content"
      className="min-h-[calc(100dvh-96px)] bg-[#050506] py-8 sm:py-14 md:py-20 px-4 sm:px-6 relative overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(212,175,55,0.075), transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-[760px] mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 mb-5 sm:mb-7 px-3.5 py-2 min-h-[40px] rounded-lg border border-white/[0.1] bg-white/[0.03] text-zinc-400 hover:text-[#E7CB73] hover:border-[#D4AF37]/40 transition-colors duration-200 text-[12px]"
          >
            <span className="inline-flex shrink-0">
              <ArrowLeft size={14} />
            </span>
            <span>Back to Home</span>
          </Link>

          <h1 className="font-serif font-normal text-[33px] sm:text-[44px] md:text-[52px] text-white mb-3.5 sm:mb-4 leading-[1.06] tracking-[-0.03em] text-balance">
            {title.main}{" "}
            <span className="italic font-normal text-slash-gold">
              {title.highlight}
            </span>
          </h1>

          <p className="text-[14px] sm:text-[15.5px] text-zinc-400 leading-[1.6] max-w-xl mx-auto mb-6 sm:mb-8">
            {description}
          </p>

          {/* Compact Minimalist Deliverables Strip */}
          <div
            aria-label={deliverablesHeading}
            className="rounded-xl border border-white/[0.08] bg-[#09090D]/90 p-3.5 sm:p-4 text-left"
          >
            <div className="text-[10.5px] font-mono uppercase tracking-[0.15em] text-[#E7CB73] mb-2.5 sm:mb-3 text-center sm:text-left">
              {deliverablesHeading}
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4">
              {deliverables.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-2.5 text-[12.5px] sm:text-[13px] text-zinc-200 leading-snug"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-md border border-[#D4AF37]/30 bg-[#14110A] text-[#E7CB73] shrink-0 mt-0.5">
                    <DeliverableIcon kind={item.key} />
                  </span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Phase 2: Submission Confirmation + Optional Enrichment */}
        {step1Submitted ? (
          <div className="space-y-6">
            <div
              role="status"
              aria-live="polite"
              className="studio-card-featured rounded-2xl p-6 sm:p-8 text-center"
            >
              <div className="w-11 h-11 rounded-full bg-white text-[#050506] inline-flex items-center justify-center mb-3">
                <Check size={20} />
              </div>
              <h2 className="font-serif text-[26px] sm:text-[32px] text-white tracking-[-0.02em] mb-2">
                {enrichmentSubmitted
                  ? "Full Context Received"
                  : "Pipeline Audit Request Received"}
              </h2>
              <p className="text-[13.5px] sm:text-[14.5px] text-zinc-400 max-w-md mx-auto leading-[1.6]">
                {enrichmentSubmitted
                  ? "Thank you — I have your full business metrics and will send your personalised scorecard and 5-8 minute video walkthrough soon."
                  : `I'll review ${coreData.companyName}'s acquisition setup and send your personalised scorecard and video walkthrough to ${coreData.workEmail}.`}
              </p>

              {enrichmentSubmitted && (
                <div className="mt-6">
                  <Link
                    href="/"
                    className="inline-flex min-h-[44px] items-center justify-center px-6 py-2.5 rounded-lg bg-white text-[#050506] text-[13px] font-medium btn-gold-hover"
                  >
                    Return Home
                  </Link>
                </div>
              )}
            </div>

            {!enrichmentSubmitted && (
              <form
                onSubmit={handleEnrichmentSubmit}
                className="studio-card rounded-2xl p-5 sm:p-8 space-y-5"
              >
                <div className="border-b border-white/[0.08] pb-4">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#E7CB73] mb-1">
                    Optional Enrichment
                  </div>
                  <h3 className="font-serif text-[22px] sm:text-[25px] text-white tracking-[-0.015em]">
                    Help me make your recommendations even sharper
                  </h3>
                  <p className="text-[13px] text-zinc-400 mt-1">
                    Skip any field you aren&apos;t sure about — your audit request is already saved.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <SelectField
                    id={`${uid}-budget`}
                    label="Monthly marketing budget"
                    name="monthlyBudget"
                    value={enrichmentData.monthlyBudget}
                    options={budgetOptions}
                    placeholder="Select budget range"
                    onChange={(e) =>
                      setEnrichmentData((prev) => ({
                        ...prev,
                        monthlyBudget: e.target.value,
                      }))
                    }
                  />

                  <SelectField
                    id={`${uid}-deal-size`}
                    label="Average customer deal size"
                    name="dealSize"
                    value={enrichmentData.dealSize}
                    options={dealSizeOptions}
                    placeholder="Select deal size"
                    onChange={(e) =>
                      setEnrichmentData((prev) => ({
                        ...prev,
                        dealSize: e.target.value,
                      }))
                    }
                  />
                </div>

                {enrichmentData.dealSize === "Custom amount" && (
                  <FormField
                    id={`${uid}-custom-deal`}
                    label="Custom average deal size (USD)"
                    type="number"
                    name="customDealSize"
                    value={enrichmentData.customDealSize}
                    inputMode="numeric"
                    placeholder="e.g. 18000"
                    onChange={(e) =>
                      setEnrichmentData((prev) => ({
                        ...prev,
                        customDealSize: e.target.value,
                      }))
                    }
                  />
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <SelectField
                    id={`${uid}-traffic`}
                    label="Monthly website traffic"
                    name="monthlyTraffic"
                    value={enrichmentData.monthlyTraffic}
                    options={trafficOptions}
                    placeholder="Select monthly visitors"
                    onChange={(e) =>
                      setEnrichmentData((prev) => ({
                        ...prev,
                        monthlyTraffic: e.target.value,
                      }))
                    }
                  />

                  <FormField
                    id={`${uid}-leads`}
                    label="Monthly qualified leads"
                    type="number"
                    name="monthlyQualifiedLeads"
                    value={enrichmentData.monthlyQualifiedLeads}
                    inputMode="numeric"
                    placeholder="e.g. 15"
                    onChange={(e) =>
                      setEnrichmentData((prev) => ({
                        ...prev,
                        monthlyQualifiedLeads: e.target.value,
                      }))
                    }
                  />
                </div>

                <FormField
                  id={`${uid}-goal`}
                  label="Primary revenue or pipeline goal"
                  type="text"
                  name="pipelineGoal"
                  value={enrichmentData.pipelineGoal}
                  placeholder="e.g. Add $500K qualified pipeline over the next 2 quarters"
                  onChange={(e) =>
                    setEnrichmentData((prev) => ({
                      ...prev,
                      pipelineGoal: e.target.value,
                    }))
                  }
                />

                {enrichmentError && (
                  <p
                    role="alert"
                    className="text-[13px] text-amber-300 bg-amber-500/10 border border-amber-400/25 rounded-lg px-3.5 py-2.5"
                  >
                    {enrichmentError}
                  </p>
                )}

                <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                  <Link
                    href="/"
                    className="inline-flex min-h-[44px] items-center justify-center text-[13px] text-zinc-400 hover:text-zinc-200 transition-colors"
                  >
                    Skip &amp; Return Home
                  </Link>

                  <button
                    type="submit"
                    disabled={enrichmentSubmitting}
                    className={`group inline-flex w-full sm:w-auto min-h-[46px] items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-[#050506] text-[13.5px] font-medium cursor-pointer btn-gold-hover ${
                      enrichmentSubmitting ? "opacity-60 cursor-not-allowed" : ""
                    }`}
                  >
                    <span>
                      {enrichmentSubmitting
                        ? "Saving..."
                        : "Send Additional Context"}
                    </span>
                    {!enrichmentSubmitting && (
                      <span className="inline-flex transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={15} />
                      </span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* Phase 1: Core Audit Questionnaire */
          <form
            onSubmit={handleCoreSubmit}
            className="studio-card rounded-2xl p-5 sm:p-8 md:p-10 space-y-6 sm:space-y-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
          >
            {/* Section 1: Business & Contact */}
            <fieldset className="space-y-4">
              <legend className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#E7CB73] mb-1">
                01 · Business Details
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <FormField
                  id={`${uid}-full-name`}
                  label="Full Name"
                  name="fullName"
                  value={coreData.fullName}
                  required
                  autoComplete="name"
                  placeholder="Alex Rivera"
                  onChange={handleCoreChange}
                />

                <FormField
                  id={`${uid}-work-email`}
                  label="Work Email"
                  type="email"
                  name="workEmail"
                  value={coreData.workEmail}
                  required
                  autoComplete="email"
                  inputMode="email"
                  placeholder="alex@company.com"
                  onChange={handleCoreChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <FormField
                  id={`${uid}-company-name`}
                  label="Company Name"
                  name="companyName"
                  value={coreData.companyName}
                  required
                  autoComplete="organization"
                  placeholder="Acme AI"
                  onChange={handleCoreChange}
                />

                <FormField
                  id={`${uid}-company-website`}
                  label="Company Website"
                  type="url"
                  name="companyWebsite"
                  value={coreData.companyWebsite}
                  required
                  autoComplete="url"
                  inputMode="url"
                  placeholder="https://acme.ai"
                  onChange={handleCoreChange}
                  onBlur={normalizeWebsite}
                />
              </div>
            </fieldset>

            {/* Section 2: Product & ICP */}
            <fieldset className="space-y-4 pt-5 border-t border-white/[0.07]">
              <legend className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#E7CB73] mb-1">
                02 · Product &amp; Ideal Customer
              </legend>

              <FormField
                id={`${uid}-sells`}
                label="What does your company sell?"
                name="productDescription"
                value={coreData.productDescription}
                required
                placeholder="e.g. AI workflow automation platform for finance teams"
                onChange={handleCoreChange}
              />

              <FormField
                id={`${uid}-icp`}
                label="Who is your ideal customer?"
                type="textarea"
                name="idealCustomer"
                value={coreData.idealCustomer}
                required
                placeholder="Describe company size, industry, buyer titles, and deal motion"
                onChange={handleCoreChange}
              />
            </fieldset>

            {/* Section 3: Acquisition Channels (Optional Multi-Select) */}
            <fieldset className="pt-5 border-t border-white/[0.07]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <legend className="text-[13px] sm:text-[13.5px] font-medium text-white">
                  Which channels are you currently using to acquire customers?
                </legend>
                <span className="text-[11px] text-zinc-500">
                  Optional · Select all that apply
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {channelOptions.map((channel) => {
                  const checked = selectedChannels.includes(channel);
                  return (
                    <label
                      key={channel}
                      className={`inline-flex items-center gap-2 min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border text-[12.5px] cursor-pointer transition-all duration-200 select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#E7CB73] ${
                        checked
                          ? "border-[#D4AF37]/60 bg-[#151109] text-[#FAF0D7]"
                          : "border-white/[0.1] bg-[#0B0B0F] text-zinc-400 hover:border-white/[0.2] hover:text-zinc-200"
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={checked}
                        onChange={() =>
                          toggleSelection(channel, setSelectedChannels)
                        }
                      />
                      <span
                        aria-hidden="true"
                        className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-[4px] border transition-colors ${
                          checked
                            ? "border-[#E7CB73] bg-[#E7CB73] text-[#050506]"
                            : "border-white/20 bg-transparent text-transparent"
                        }`}
                      >
                        <Check size={10} />
                      </span>
                      <span>{channel}</span>
                    </label>
                  );
                })}
              </div>

              {selectedChannels.includes("Other") && (
                <div className="mt-3">
                  <FormField
                    id={`${uid}-other-channel`}
                    label="Specify other channel"
                    name="otherChannel"
                    value={coreData.otherChannel}
                    placeholder="e.g. Events, Partner co-marketing, Podcasts"
                    onChange={handleCoreChange}
                  />
                </div>
              )}
            </fieldset>

            {/* Section 4: Acquisition Challenges (Required Multi-Select) */}
            <fieldset
              ref={challengesRef}
              aria-invalid={Boolean(challengeError)}
              className="pt-5 border-t border-white/[0.07]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <legend className="text-[13px] sm:text-[13.5px] font-medium text-white">
                  What&apos;s your biggest customer acquisition challenge?
                  <span aria-hidden="true" className="text-[#E7CB73] ml-1">
                    *
                  </span>
                </legend>
                <span className="text-[11px] text-zinc-500">
                  Select one or more
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {challengeOptions.map((challenge) => {
                  const checked = selectedChallenges.includes(challenge);
                  return (
                    <label
                      key={challenge}
                      className={`flex items-start gap-2.5 min-h-[44px] px-3.5 py-2.5 rounded-lg border text-[13px] leading-snug cursor-pointer transition-all duration-200 select-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#E7CB73] ${
                        checked
                          ? "border-[#D4AF37]/60 bg-[#151109] text-white"
                          : "border-white/[0.1] bg-[#0B0B0F] text-zinc-300 hover:border-white/[0.2] hover:text-white"
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={checked}
                        onChange={() =>
                          toggleSelection(challenge, setSelectedChallenges, () =>
                            setChallengeError(null)
                          )
                        }
                      />
                      <span
                        aria-hidden="true"
                        className={`inline-flex items-center justify-center w-4 h-4 rounded-[4px] border shrink-0 mt-0.5 transition-colors ${
                          checked
                            ? "border-[#E7CB73] bg-[#E7CB73] text-[#050506]"
                            : "border-white/25 bg-transparent text-transparent"
                        }`}
                      >
                        <Check size={11} />
                      </span>
                      <span>{challenge}</span>
                    </label>
                  );
                })}
              </div>

              {selectedChallenges.includes("Other.") && (
                <div className="mt-3">
                  <FormField
                    id={`${uid}-other-challenge`}
                    label="Describe your challenge"
                    name="otherChallenge"
                    value={coreData.otherChallenge}
                    placeholder="Share a quick sentence on what's slowing pipeline down"
                    onChange={handleCoreChange}
                  />
                </div>
              )}

              {challengeError && (
                <p
                  role="alert"
                  className="mt-3 text-[12.5px] text-amber-300 bg-amber-500/10 border border-amber-400/25 rounded-lg px-3.5 py-2"
                >
                  {challengeError}
                </p>
              )}
            </fieldset>

            {step1Error && (
              <p
                role="alert"
                className="text-[13px] text-amber-300 bg-amber-500/10 border border-amber-400/25 rounded-lg px-3.5 py-2.5"
              >
                {step1Error}
              </p>
            )}

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-[12px] text-zinc-500">
                Takes ~90 seconds · Reviewed personally by Maneesh Seepana
              </span>

              <button
                type="submit"
                disabled={step1Submitting}
                className={`group inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 px-7 py-3 rounded-lg bg-white text-[#050506] text-[14px] font-medium cursor-pointer btn-gold-hover shrink-0 ${
                  step1Submitting ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                <span>
                  {step1Submitting
                    ? "Submitting..."
                    : "Get My Free Pipeline Audit"}
                </span>
                {!step1Submitting && (
                  <span className="inline-flex transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={15} />
                  </span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
