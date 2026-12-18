"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FileText,
  Mic,
  MicOff,
  PhoneCall,
  Send,
  ShieldAlert,
  Trash2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { getSpeechLang } from "@/lib/i18n";
import { matchLegalTopic, type LegalTopic, type TopicId } from "@/lib/legal-kb";
import { isSupabaseConfigured, logQaTurn } from "@/lib/supabase";
import { cn } from "@/lib/utils";

interface BrowserSpeechRecognitionEvent {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechWindow extends Window {
  SpeechRecognition?: new () => BrowserSpeechRecognition;
  webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  topic?: LegalTopic | null;
}

interface VoiceChatBoxProps {
  onSelectComplaintTopic: (topicId: TopicId) => void;
  inputRef?: React.RefObject<HTMLInputElement>;
}

const CHAT_STORAGE_KEY = "nyaya-sathi-chat-history";

export function VoiceChatBox({ onSelectComplaintTopic, inputRef }: VoiceChatBoxProps) {
  const { locale, t } = useLocale();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [syncMode, setSyncMode] = useState<"local" | "supabase">(
    isSupabaseConfigured() ? "supabase" : "local"
  );

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const w = window as SpeechWindow;
    setSpeechSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));

    try {
      const saved = window.localStorage.getItem(CHAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // Ignore malformed local history
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-12)));
    } catch {
      // Ignore storage write errors
    }
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const submitQuestion = async (rawText: string) => {
    const question = rawText.trim();
    if (!question) return;

    const matched = matchLegalTopic(question);
    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      text: question,
    };

    const assistantMsg: ChatMessage = {
      id: `a_${Date.now() + 1}`,
      role: "assistant",
      text: matched ? matched.summary[locale] : t.qa.fallbackIntro,
      topic: matched,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput("");

    const storageResult = await logQaTurn({
      locale,
      question,
      matchedTopic: matched?.id ?? null,
    });
    setSyncMode(storageResult);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitQuestion(input);
  };

  const toggleListening = () => {
    if (typeof window === "undefined") return;
    const w = window as SpeechWindow;
    const RecognitionCtor = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!RecognitionCtor) {
      setSpeechSupported(false);
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new RecognitionCtor();
    recognition.lang = getSpeechLang(locale);
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript ?? "";
      if (transcript.trim()) {
        setInput(transcript);
        void submitQuestion(transcript);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const toggleSpeak = (msg: ChatMessage) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (speakingId === msg.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const parts: string[] = [msg.text];
    if (msg.topic) {
      parts.push(...msg.topic.steps[locale]);
    }
    const utterance = new SpeechSynthesisUtterance(parts.join(". "));
    utterance.lang = getSpeechLang(locale);
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(msg.id);
    window.speechSynthesis.speak(utterance);
  };

  const clearHistory = () => {
    setMessages([]);
    try {
      window.localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#17203A]">
            {t.qa.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t.qa.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
            {syncMode === "supabase" ? t.qa.storageSupabase : t.qa.storageLocal}
          </span>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearHistory}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {t.qa.clearChat}
            </button>
          )}
        </div>
      </div>

      {/* Prominent Voice + Text Composer */}
      <div className="rounded-xl border border-indigo-200 bg-[#EEF2FF]/60 p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <button
            type="button"
            onClick={toggleListening}
            disabled={!speechSupported}
            className={cn(
              "inline-flex shrink-0 items-center justify-center gap-2.5 rounded-lg px-5 py-3 text-sm font-semibold shadow-sm transition-colors",
              isListening
                ? "bg-red-700 text-white hover:bg-red-800"
                : "bg-[#17203A] text-white hover:bg-[#233158] disabled:cursor-not-allowed disabled:opacity-50"
            )}
          >
            {isListening ? (
              <>
                <MicOff className="h-5 w-5 animate-pulse" />
                {t.qa.listening}
              </>
            ) : (
              <>
                <Mic className="h-5 w-5 text-indigo-200" />
                {t.qa.micStart}
              </>
            )}
          </button>

          <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-2 sm:flex-row">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.qa.placeholder}
              aria-label={t.qa.title}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#3730A3] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#3730A3] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2C2585]"
            >
              <Send className="h-4 w-4" />
              {t.qa.askButton}
            </button>
          </form>
        </div>

        {!speechSupported && (
          <p className="mt-2 text-xs text-slate-600">{t.qa.micUnsupported}</p>
        )}

        {/* Quick prompts */}
        <div className="mt-3 pt-3 border-t border-indigo-200/70">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
            {t.qa.quickPromptsLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {t.qa.quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void submitQuestion(prompt)}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-left text-xs font-medium text-slate-800 transition-colors hover:border-[#3730A3] hover:bg-indigo-50 hover:text-[#17203A]"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Conversation feed */}
      <div className="max-h-[480px] space-y-4 overflow-y-auto rounded-xl border border-slate-200 bg-[#F5F7FB] p-4">
        {messages.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700">
            {t.qa.welcome}
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex flex-col",
                msg.role === "user" ? "items-end" : "items-start"
              )}
            >
              {msg.role === "user" ? (
                <div className="max-w-[85%] rounded-xl rounded-br-sm bg-[#17203A] px-4 py-2.5 text-sm font-medium text-white">
                  {msg.text}
                </div>
              ) : (
                <div className="w-full rounded-xl rounded-bl-sm border border-slate-200 bg-white p-5 text-sm text-slate-800 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      {msg.topic && (
                        <span className="mb-1.5 inline-block rounded bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-semibold text-[#3730A3]">
                          {msg.topic.title[locale]}
                        </span>
                      )}
                      <p className="font-semibold text-[#17203A]">{msg.text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSpeak(msg)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      aria-label={
                        speakingId === msg.id ? t.qa.stopSpeaking : t.qa.speakAnswer
                      }
                    >
                      {speakingId === msg.id ? (
                        <>
                          <VolumeX className="h-3.5 w-3.5 text-[#3730A3]" />
                          {t.qa.stopSpeaking}
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5 text-[#3730A3]" />
                          {t.qa.speakAnswer}
                        </>
                      )}
                    </button>
                  </div>

                  {/* Contextual Emergency Helpline Chips when distress/fraud/police detected */}
                  {msg.topic && msg.topic.contextualHelplines.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                        <ShieldAlert className="h-3.5 w-3.5 text-red-700" />
                        {t.qa.urgentChipLabel}:
                      </span>
                      {msg.topic.contextualHelplines.map((chip) => (
                        <a
                          key={chip.number}
                          href={`tel:${chip.number}`}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                            chip.urgent
                              ? "border-red-300 bg-red-50 text-red-900 hover:bg-red-100"
                              : "border-indigo-200 bg-indigo-50 text-[#3730A3] hover:bg-indigo-100"
                          )}
                        >
                          <PhoneCall className="h-3 w-3" />
                          {chip.label[locale]}
                        </a>
                      ))}
                    </div>
                  )}

                  {msg.topic ? (
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                        <h3 className="text-xs font-bold uppercase tracking-wide text-[#17203A]">
                          {t.qa.rightsHeading}
                        </h3>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700">
                          {msg.topic.rights[locale].map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                        <h3 className="text-xs font-bold uppercase tracking-wide text-[#17203A]">
                          {t.qa.stepsHeading}
                        </h3>
                        <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700">
                          {msg.topic.steps[locale].map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href="tel:112"
                        className="inline-flex items-center gap-1.5 rounded-full border border-red-300 bg-red-50 px-3 py-1 text-xs font-semibold text-red-900 hover:bg-red-100"
                      >
                        <PhoneCall className="h-3 w-3" /> 112 Emergency
                      </a>
                      <a
                        href="tel:1930"
                        className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-950 hover:bg-amber-100"
                      >
                        <PhoneCall className="h-3 w-3" /> 1930 Cybercrime
                      </a>
                      <a
                        href="tel:181"
                        className="inline-flex items-center gap-1.5 rounded-full border border-red-300 bg-red-50 px-3 py-1 text-xs font-semibold text-red-900 hover:bg-red-100"
                      >
                        <PhoneCall className="h-3 w-3" /> 181 Women Helpline
                      </a>
                      <a
                        href="tel:15100"
                        className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#3730A3] hover:bg-indigo-100"
                      >
                        <PhoneCall className="h-3 w-3" /> 15100 NALSA Legal Aid
                      </a>
                    </div>
                  )}

                  {msg.topic && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3.5 text-xs">
                      <div className="max-w-2xl space-y-1 text-slate-700">
                        <p>
                          <strong className="text-[#17203A]">{t.qa.lawHeading}:</strong>{" "}
                          {msg.topic.lawReference[locale]}
                        </p>
                        <p className="text-slate-600">
                          {msg.topic.lawPlainExplanation[locale]}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectComplaintTopic(msg.topic!.id)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#3730A3] px-3.5 py-2 font-semibold text-white hover:bg-[#2C2585]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        {t.qa.draftAction}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
}
