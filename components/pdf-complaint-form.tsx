"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckSquare,
  Download,
  Eye,
  Pencil,
  Printer,
  RotateCcw,
  Save,
  Square,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { getTopicById, LEGAL_TOPICS, type TopicId } from "@/lib/legal-kb";
import {
  buildComplaintLetterText,
  containsNonLatinScript,
  downloadComplaintPdf,
  type ComplaintFormData,
} from "@/lib/pdf-generator";
import { saveComplaintDraftRemote } from "@/lib/supabase";
import { cn } from "@/lib/utils";

const DRAFT_STORAGE_KEY = "nyaya-sathi-complaint-draft";

type WizardStep = 1 | 2 | 3;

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
  const [step, setStep] = useState<WizardStep>(1);
  const [mobileShowPreview, setMobileShowPreview] = useState(false);
  const [formData, setFormData] = useState<ComplaintFormData>(() =>
    createInitialData(selectedTopicId)
  );
  const [submitChecks, setSubmitChecks] = useState<Record<number, boolean>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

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

  const handleNext = () => {
    setErrorMsg(null);
    if (step === 1) {
      if (!formData.complainantName.trim() || !formData.recipientTitle.trim()) {
        setErrorMsg(t.complaint.validationStep1);
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!formData.subject.trim() || !formData.facts.trim()) {
        setErrorMsg(t.complaint.validationStep2);
        return;
      }
      setStep(3);
    }
  };

  const handleSaveDraft = async () => {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
    } catch {
      // Ignore storage quota errors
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
    setStep(1);
    setSubmitChecks({});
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

  const stepsMeta: { id: WizardStep; label: string }[] = [
    { id: 1, label: t.complaint.steps.step1 },
    { id: 2, label: t.complaint.steps.step2 },
    { id: 3, label: t.complaint.steps.step3 },
  ];

  return (
    <div id="complaint-section" className="space-y-5">
      {/* Header */}
      <div
        id="complaint-section-header"
        className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4"
      >
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#17203A]">
            {t.complaint.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t.complaint.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Mobile preview toggle */}
          <button
            type="button"
            onClick={() => setMobileShowPreview((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-300 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-[#3730A3] hover:bg-indigo-100 lg:hidden"
          >
            {mobileShowPreview ? (
              <>
                <Pencil className="h-3.5 w-3.5" />
                {t.complaint.togglePreviewHide}
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                {t.complaint.togglePreviewShow}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.complaint.resetForm}
          </button>
        </div>
      </div>

      {/* Main Grid: 3-Step Wizard + Live A4 Preview */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: 3-Step UX4G Stepper Wizard */}
        <div
          id="complaint-wizard-col"
          className={cn(
            "space-y-5 lg:col-span-6",
            mobileShowPreview ? "hidden lg:block" : "block"
          )}
        >
          {/* UX4G Stepper Bar */}
          <nav aria-label="Complaint builder steps" className="grid grid-cols-3 gap-2">
            {stepsMeta.map((item) => {
              const isCurrent = step === item.id;
              const isDone = step > item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setStep(item.id);
                  }}
                  aria-current={isCurrent ? "step" : undefined}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors",
                    isCurrent
                      ? "border-[#3730A3] bg-[#3730A3] text-white"
                      : isDone
                        ? "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                      isCurrent
                        ? "bg-white text-[#3730A3]"
                        : isDone
                          ? "bg-emerald-700 text-white"
                          : "bg-slate-200 text-slate-700"
                    )}
                  >
                    {isDone ? <Check className="h-3 w-3" /> : item.id}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Step Body */}
          <div className="rounded-xl border border-slate-200 bg-[#F5F7FB] p-5">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#17203A]">
                  {t.complaint.step1Heading}
                </h3>

                <div>
                  <label
                    htmlFor="template-select"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    {t.complaint.templateLabel}
                  </label>
                  <select
                    id="template-select"
                    value={formData.templateId}
                    onChange={(e) => handleTemplateSelect(e.target.value as TopicId)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#3730A3] focus:outline-none"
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
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {t.complaint.fields.complainantName} *
                    </label>
                    <input
                      type="text"
                      value={formData.complainantName}
                      onChange={(e) => updateField("complainantName", e.target.value)}
                      placeholder={t.complaint.placeholders.complainantName}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3730A3] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {t.complaint.fields.complainantPhone}
                    </label>
                    <input
                      type="tel"
                      value={formData.complainantPhone}
                      onChange={(e) => updateField("complainantPhone", e.target.value)}
                      placeholder={t.complaint.placeholders.complainantPhone}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3730A3] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {t.complaint.fields.complainantAddress}
                    </label>
                    <input
                      type="text"
                      value={formData.complainantAddress}
                      onChange={(e) => updateField("complainantAddress", e.target.value)}
                      placeholder={t.complaint.placeholders.complainantAddress}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3730A3] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {t.complaint.fields.districtState}
                    </label>
                    <input
                      type="text"
                      value={formData.districtState}
                      onChange={(e) => updateField("districtState", e.target.value)}
                      placeholder={t.complaint.placeholders.districtState}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3730A3] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.complaint.fields.recipientTitle} *
                  </label>
                  <input
                    type="text"
                    value={formData.recipientTitle}
                    onChange={(e) => updateField("recipientTitle", e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#3730A3] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#17203A]">
                  {t.complaint.step2Heading}
                </h3>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {t.complaint.fields.incidentDate}
                    </label>
                    <input
                      type="date"
                      value={formData.incidentDate}
                      onChange={(e) => updateField("incidentDate", e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#3730A3] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {t.complaint.fields.incidentLocation}
                    </label>
                    <input
                      type="text"
                      value={formData.incidentLocation}
                      onChange={(e) => updateField("incidentLocation", e.target.value)}
                      placeholder={t.complaint.placeholders.incidentLocation}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3730A3] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {t.complaint.fields.oppositeParty}
                    </label>
                    <input
                      type="text"
                      value={formData.oppositeParty}
                      onChange={(e) => updateField("oppositeParty", e.target.value)}
                      placeholder={t.complaint.placeholders.oppositeParty}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3730A3] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.complaint.fields.subject} *
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => updateField("subject", e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#3730A3] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.complaint.fields.facts} *
                  </label>
                  <textarea
                    rows={5}
                    value={formData.facts}
                    onChange={(e) => updateField("facts", e.target.value)}
                    placeholder={t.complaint.placeholders.facts}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3730A3] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-[#17203A]">
                  {t.complaint.step3Heading}
                </h3>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.complaint.fields.relief}
                  </label>
                  <textarea
                    rows={3}
                    value={formData.relief}
                    onChange={(e) => updateField("relief", e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#3730A3] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.complaint.fields.evidence}
                  </label>
                  <textarea
                    rows={3}
                    value={formData.evidence}
                    onChange={(e) => updateField("evidence", e.target.value)}
                    placeholder={t.complaint.placeholders.evidence}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3730A3] focus:outline-none"
                  />
                </div>

                {/* Submission Readiness Checklist */}
                <div className="rounded-lg border border-indigo-200 bg-white p-4">
                  <p className="mb-2.5 text-xs font-bold uppercase tracking-wide text-[#3730A3]">
                    {t.complaint.submissionChecklistTitle}
                  </p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {t.complaint.submissionChecklist.map((item, idx) => {
                      const checked = Boolean(submitChecks[idx]);
                      return (
                        <li key={idx}>
                          <button
                            type="button"
                            onClick={() =>
                              setSubmitChecks((prev) => ({ ...prev, [idx]: !prev[idx] }))
                            }
                            aria-pressed={checked}
                            className={cn(
                              "flex w-full items-start gap-2 text-left",
                              checked && "text-slate-500 line-through"
                            )}
                          >
                            {checked ? (
                              <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                            ) : (
                              <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                            )}
                            <span>{item}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {hasNonLatin && (
                  <p className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs text-[#17203A]">
                    {t.complaint.nonLatinNote}
                  </p>
                )}
              </div>
            )}

            {/* Validation / Status Feedback */}
            {errorMsg && (
              <p className="mt-4 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-900">
                {errorMsg}
              </p>
            )}

            {statusMsg && (
              <p className="mt-4 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900">
                {statusMsg}
              </p>
            )}

            {/* Wizard Navigation / Export Bar */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setStep((prev) => (prev === 3 ? 2 : 1));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {t.complaint.prevStep}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleSaveDraft()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  {t.complaint.saveDraft}
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#3730A3] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2C2585]"
                >
                  {t.complaint.nextStep}
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleSaveDraft()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    <Save className="h-4 w-4" />
                    {t.complaint.saveDraft}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    <Printer className="h-4 w-4" />
                    {t.complaint.printDoc}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#3730A3] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2C2585]"
                  >
                    <Download className="h-4 w-4" />
                    {t.complaint.downloadPdf}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Live A4 Preview (always visible on desktop, toggleable on mobile) */}
        <div
          id="complaint-preview-col"
          className={cn(
            "lg:col-span-6",
            mobileShowPreview ? "block" : "hidden lg:block"
          )}
        >
          <div
            id="complaint-preview-bar"
            className="mb-2 flex items-center justify-between"
          >
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-600">
              {t.complaint.previewTitle}
            </h3>
            <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              A4 Formal Format
            </span>
          </div>
          <div
            id="printable-complaint"
            className="min-h-[540px] rounded-xl border border-slate-300 bg-white p-6 font-serif text-sm leading-relaxed text-slate-900 shadow-sm sm:p-8"
          >
            <div className="mb-4 border-b-2 border-[#3730A3] pb-2 text-center">
              <p className="text-xs font-bold tracking-[0.14em] text-[#17203A]">
                FORMAL COMPLAINT / REPRESENTATION
              </p>
            </div>
            <pre className="whitespace-pre-wrap break-words font-serif text-[13.5px] leading-6 text-slate-900">
              {previewText}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
