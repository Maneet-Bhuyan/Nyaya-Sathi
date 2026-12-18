import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Locale } from "@/lib/i18n";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return cachedClient;
}

export function getAnonymousSessionId(): string {
  if (typeof window === "undefined") return "server";
  const key = "nyaya-sathi-session-id";
  const existing = window.localStorage.getItem(key);
  if (existing) return existing;
  const generated = `ns_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  window.localStorage.setItem(key, generated);
  return generated;
}

export async function logQaTurn(payload: {
  locale: Locale;
  question: string;
  matchedTopic: string | null;
}): Promise<"supabase" | "local"> {
  const client = getSupabaseClient();
  if (!client) return "local";

  try {
    const { error } = await client.from("qa_sessions").insert({
      session_id: getAnonymousSessionId(),
      locale: payload.locale,
      question: payload.question,
      matched_topic: payload.matchedTopic,
    });
    return error ? "local" : "supabase";
  } catch {
    return "local";
  }
}

export async function saveComplaintDraftRemote(payload: {
  templateId: string;
  complainantName: string;
  districtState: string;
  incidentDate: string;
  subject: string;
  summary: string;
}): Promise<"supabase" | "local"> {
  const client = getSupabaseClient();
  if (!client) return "local";

  try {
    const { error } = await client.from("complaint_drafts").insert({
      session_id: getAnonymousSessionId(),
      template_id: payload.templateId,
      complainant_name: payload.complainantName,
      district_state: payload.districtState,
      incident_date: payload.incidentDate,
      subject: payload.subject,
      summary: payload.summary,
    });
    return error ? "local" : "supabase";
  } catch {
    return "local";
  }
}
