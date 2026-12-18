"use client";

import React, { useEffect, useState } from "react";
import { Download, Printer, RotateCcw, Save } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { getTopicById, LEGAL_TOPICS, type TopicId } from "@/lib/legal-kb";
import {
  buildComplaintLetterText,
  containsNonLatinScript,
  downloadComplaintPdf,
  type ComplaintFormData,
} from "@/lib/pdf-generator";
import { saveComplaintDraftRemote } from "@/lib/supabase";

const DRAFT_STORAGE_KEY = "nyaya-sathi-complaint-draft";

function createInitialData(topicId: TopicId): ComplaintFormData {
  const topic = getTopicById(topicId);
  return {
    templateId: topic.id,
    complainantName: "",
    complainantPhone: "",
    complainantAddress: "",
    districtState: "",
    recipientTitle: topic.defaultRecipient,
    oppositeParty: "",
    incidentDate: "",
    incidentLocation: "",
    subject: topic.defaultSubject,
    facts: "",
    evidence: "",
    relief: topic.defaultRelief,
  };
}

interface PdfComplaintFormProps {
  selectedTopicId: TopicId;
  onTopicChange: (topicId: TopicId) => void;
}

export function PdfComplaintForm({
  selectedTopicId,
  onTopicChange,
}: PdfComplaintFormProps) {
  const { t } = useLocale();
  const [formData, setFormData] = useState<ComplaintFormData>(() =>
    createInitialData(selectedTopicId)
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Load saved draft once on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ComplaintFormData>;
        setFormData((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Ignore malformed local drafts
    }
  }, []);

  // Update template defaults when user jumps here from Q&A or Guides
  useEffect(() => {
    const topic = getTopicById(selectedTopicId);
    setFormData((prev) => {
      if (prev.templateId === selectedTopicId) return prev;
      return {
        ...prev,
        templateId: topic.id,
        recipientTitle: topic.defaultRecipient,
        subject: topic.defaultSubject,
        relief: topic.defaultRelief,
      };
    });
  }, [selectedTopicId]);

  const updateField = <K extends keyof ComplaintFormData>(
    key: K,
    value: ComplaintFormData[K]
  ) => {
    setErrorMsg(null);
    setStatusMsg(null);
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleTemplateSelect = (nextId: TopicId) => {
    onTopicChange(nextId);
    const topic = getTopicById(nextId);
    setFormData((prev) => ({
      ...prev,
      templateId: topic.id,
      recipientTitle: topic.defaultRecipient,
      subject: topic.defaultSubject,
      relief: topic.defaultRelief,
    }));
  };

  const handleSaveDraft = async () => {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
    } catch {
      // Ignore localStorage quota errors
    }

    const mode = await saveComplaintDraftRemote({
      templateId: formData.templateId,
      complainantName: formData.complainantName || "Anonymous",
      districtState: formData.districtState,
      incidentDate: formData.incidentDate,
      subject: formData.subject,
      summary: formData.facts.slice(0, 1000),
    });

    setStatusMsg(
      mode === "supabase"
        ? `${t.complaint.draftSaved} (Supabase + local)`
        : t.complaint.draftSaved
    );
  };

  const handleDownloadPdf = () => {
    if (
      !formData.complainantName.trim() ||
      !formData.subject.trim() ||
      !formData.facts.trim()
    ) {
      setErrorMsg(t.complaint.validationError);
      return;
    }
    setErrorMsg(null);
    downloadComplaintPdf(formData);
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleReset = () => {
    const fresh = createInitialData(selectedTopicId);
    setFormData(fresh);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const previewText = buildComplaintLetterText(formData);
  const hasNonLatin = containsNonLatinScript(formData);

  return (
    <section
      id="complaint-section"
      className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            {t.complaint.title}
          </h2>
          <p className="mt-1 text-sm text-stone-600">{t.complaint.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t.complaint.resetForm}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form Inputs */}
        <div className="space-y-4 lg:col-span-6">
          <div>
            <label
              htmlFor="template-select"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-600"
            >
              {t.complaint.templateLabel}
            </label>
            <select
              id="template-select"
              value={formData.templateId}
              onChange={(e) => handleTemplateSelect(e.target.value as TopicId)}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            >
              {LEGAL_TOPICS.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {t.complaint.templates[topic.id]}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-stone-700">
                {t.complaint.fields.complainantName} *
              </label>
              <input
                type="text"
                value={formData.complainantName}
                onChange={(e) => updateField("complainantName", e.target.value)}
                placeholder={t.complaint.placeholders.complainantName}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-stone-700">
                {t.complaint.fields.complainantPhone}
              </label>
              <input
                type="tel"
                value={formData.complainantPhone}
                onChange={(e) => updateField("complainantPhone", e.target.value)}
                placeholder={t.complaint.placeholders.complainantPhone}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-stone-700">
                {t.complaint.fields.complainantAddress}
              </label>
              <input
                type="text"
                value={formData.complainantAddress}
                onChange={(e) => updateField("complainantAddress", e.target.value)}
                placeholder={t.complaint.placeholders.complainantAddress}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-stone-700">
                {t.complaint.fields.districtState}
              </label>
              <input
                type="text"
                value={formData.districtState}
                onChange={(e) => updateField("districtState", e.target.value)}
                placeholder={t.complaint.placeholders.districtState}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-stone-700">
              {t.complaint.fields.recipientTitle}
            </label>
            <input
              type="text"
              value={formData.recipientTitle}
              onChange={(e) => updateField("recipientTitle", e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-stone-700">
                {t.complaint.fields.incidentDate}
              </label>
              <input
                type="date"
                value={formData.incidentDate}
                onChange={(e) => updateField("incidentDate", e.target.value)}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-stone-700">
                {t.complaint.fields.incidentLocation}
              </label>
              <input
                type="text"
                value={formData.incidentLocation}
                onChange={(e) => updateField("incidentLocation", e.target.value)}
                placeholder={t.complaint.placeholders.incidentLocation}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-stone-700">
                {t.complaint.fields.oppositeParty}
              </label>
              <input
                type="text"
                value={formData.oppositeParty}
                onChange={(e) => updateField("oppositeParty", e.target.value)}
                placeholder={t.complaint.placeholders.oppositeParty}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-stone-700">
              {t.complaint.fields.subject} *
            </label>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) => updateField("subject", e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-stone-700">
              {t.complaint.fields.facts} *
            </label>
            <textarea
              rows={4}
              value={formData.facts}
              onChange={(e) => updateField("facts", e.target.value)}
              placeholder={t.complaint.placeholders.facts}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-stone-700">
              {t.complaint.fields.evidence}
            </label>
            <textarea
              rows={3}
              value={formData.evidence}
              onChange={(e) => updateField("evidence", e.target.value)}
              placeholder={t.complaint.placeholders.evidence}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-stone-700">
              {t.complaint.fields.relief}
            </label>
            <textarea
              rows={2}
              value={formData.relief}
              onChange={(e) => updateField("relief", e.target.value)}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>

          {errorMsg && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
              {errorMsg}
            </p>
          )}

          {statusMsg && (
            <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
              {statusMsg}
            </p>
          )}

          {hasNonLatin && (
            <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              {t.complaint.nonLatinNote}
            </p>
          )}

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              <Download className="h-4 w-4" />
              {t.complaint.downloadPdf}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-stone-100"
            >
              <Printer className="h-4 w-4" />
              {t.complaint.printDoc}
            </button>
            <button
              type="button"
              onClick={() => void handleSaveDraft()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-stone-100"
            >
              <Save className="h-4 w-4" />
              {t.complaint.saveDraft}
            </button>
          </div>
        </div>

        {/* Live Document Preview (also targeted by print stylesheet) */}
        <div className="lg:col-span-6">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
              {t.complaint.previewTitle}
            </h3>
            <span className="text-xs text-stone-500">A4 Formal Letter</span>
          </div>
          <div
            id="printable-complaint"
            className="min-h-[540px] rounded-xl border border-stone-300 bg-[#FFFEFC] p-6 font-serif text-sm leading-relaxed text-slate-900 shadow-inner sm:p-8"
          >
            <div className="mb-4 border-b-2 border-amber-800/80 pb-2 text-center">
              <p className="text-xs font-bold tracking-[0.14em] text-slate-900">
                FORMAL COMPLAINT / REPRESENTATION
              </p>
            </div>
            <pre className="whitespace-pre-wrap break-words font-serif text-[13.5px] leading-6 text-slate-900">
              {previewText}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
