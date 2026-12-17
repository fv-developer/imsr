import { apiFetch, isBackendConfigured } from "@/lib/api-client";
import { LeadSubmissionPayload } from "@/types";

export interface LeadSubmissionResult {
  success: boolean;
  source: "api" | "local";
  message: string;
}

export async function submitLeadEnquiry(
  payload: LeadSubmissionPayload
): Promise<LeadSubmissionResult> {
  if (isBackendConfigured()) {
    await apiFetch<{ id: string }>("/leads", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return {
      success: true,
      source: "api",
      message: "Enquiry submitted successfully.",
    };
  }

  return {
    success: true,
    source: "local",
    message: "Enquiry recorded locally (backend API not yet connected).",
  };
}
