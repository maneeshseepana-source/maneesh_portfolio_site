import { NextResponse } from "next/server";

interface CoreAuditPayload {
  stage: "core";
  submissionId: string;
  fullName: string;
  workEmail: string;
  companyName: string;
  companyWebsite: string;
  whatCompanySells: string;
  idealCustomer: string;
  acquisitionChannels: string;
  acquisitionChallenges: string;
}

interface EnrichmentAuditPayload {
  stage: "enrichment";
  submissionId: string;
  fullName: string;
  workEmail: string;
  companyName: string;
  monthlyMarketingBudget: string;
  averageDealSize: string;
  monthlyWebsiteTraffic: string;
  monthlyQualifiedLeads: string;
  primaryPipelineGoal: string;
}

type AuditRequestBody =
  | ({ stage: "core" } & Partial<Omit<CoreAuditPayload, "stage">>)
  | ({ stage: "enrichment" } & Partial<Omit<EnrichmentAuditPayload, "stage">>);

function formatIstTimestamp(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  return `${get("year")}-${get("month")}-${get("day")} ${get("hour")}:${get("minute")}:${get("second")} IST`;
}

async function postToGoogleSheet(payload: Record<string, unknown>) {
  const webhookUrl = process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    throw new Error(
      "GOOGLE_APPS_SCRIPT_WEBHOOK_URL is not configured in environment variables."
    );
  }

  const res = await fetch(webhookUrl, {
    method: "POST",
    redirect: "follow",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  let parsed: { success?: boolean; error?: string } = {};
  try {
    parsed = JSON.parse(text) as { success?: boolean; error?: string };
  } catch {
    if (!res.ok) {
      throw new Error(`Google Sheet webhook returned HTTP ${res.status}`);
    }
  }

  if (!res.ok || parsed.success === false) {
    throw new Error(
      parsed.error || `Google Sheet webhook failed with HTTP ${res.status}`
    );
  }
}

async function notifyWeb3FormsIfConfigured(payload: Record<string, unknown>) {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) return;

  try {
    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        ...payload,
      }),
    });
  } catch (err) {
    console.warn("Optional Web3Forms notification failed:", err);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<AuditRequestBody>;

    if (body.stage !== "core" && body.stage !== "enrichment") {
      return NextResponse.json(
        { success: false, error: "Invalid audit submission stage." },
        { status: 400 }
      );
    }

    const payloadBody = body as AuditRequestBody;
    const now = new Date();
    const submittedAt = formatIstTimestamp(now);
    const submittedAtIso = now.toISOString();

    if (payloadBody.stage === "core") {
      if (
        !payloadBody.fullName?.trim() ||
        !payloadBody.workEmail?.trim() ||
        !payloadBody.companyName?.trim() ||
        !payloadBody.companyWebsite?.trim() ||
        !payloadBody.whatCompanySells?.trim() ||
        !payloadBody.idealCustomer?.trim() ||
        !payloadBody.acquisitionChallenges?.trim()
      ) {
        return NextResponse.json(
          { success: false, error: "Missing required pipeline audit fields." },
          { status: 400 }
        );
      }

      const sheetPayload = {
        stage: "core",
        submissionId: payloadBody.submissionId || crypto.randomUUID(),
        submittedAt,
        submittedAtIso,
        fullName: payloadBody.fullName.trim(),
        workEmail: payloadBody.workEmail.trim(),
        companyName: payloadBody.companyName.trim(),
        companyWebsite: payloadBody.companyWebsite.trim(),
        whatCompanySells: payloadBody.whatCompanySells.trim(),
        idealCustomer: payloadBody.idealCustomer.trim(),
        acquisitionChannels: payloadBody.acquisitionChannels || "None specified",
        acquisitionChallenges: payloadBody.acquisitionChallenges,
      };

      await Promise.all([
        postToGoogleSheet(sheetPayload),
        notifyWeb3FormsIfConfigured({
          subject: `Free Pipeline Audit Request — ${sheetPayload.companyName}`,
          ...sheetPayload,
        }),
      ]);

      return NextResponse.json({
        success: true,
        submissionId: sheetPayload.submissionId,
        submittedAt,
      });
    }

    const enrichmentPayload = {
      stage: "enrichment",
      submissionId: payloadBody.submissionId || "",
      enrichedAt: submittedAt,
      enrichedAtIso: submittedAtIso,
      fullName: payloadBody.fullName?.trim() || "",
      workEmail: payloadBody.workEmail?.trim() || "",
      companyName: payloadBody.companyName?.trim() || "",
      monthlyMarketingBudget:
        payloadBody.monthlyMarketingBudget || "Not specified",
      averageDealSize: payloadBody.averageDealSize || "Not specified",
      monthlyWebsiteTraffic:
        payloadBody.monthlyWebsiteTraffic || "Not specified",
      monthlyQualifiedLeads:
        payloadBody.monthlyQualifiedLeads || "Not specified",
      primaryPipelineGoal: payloadBody.primaryPipelineGoal || "Not specified",
    };

    await Promise.all([
      postToGoogleSheet(enrichmentPayload),
      notifyWeb3FormsIfConfigured({
        subject: `Pipeline Audit Enrichment — ${enrichmentPayload.companyName}`,
        ...enrichmentPayload,
      }),
    ]);

    return NextResponse.json({
      success: true,
      submissionId: enrichmentPayload.submissionId,
      enrichedAt: submittedAt,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to record audit submission.";
    console.error("POST /api/audit error:", err);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
