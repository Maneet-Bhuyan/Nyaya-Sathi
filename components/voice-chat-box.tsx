"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FileText,
  Mic,
  MicOff,
  Phone,
  Send,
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
}

const CHAT_STORAGE_KEY = "nyaya-sathi-chat-history";

export function VoiceChatBox({ onSelectComplaintTopic }: VoiceChatBoxProps) {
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
    <section
      id="qa-section"
      className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            {t.qa.title}
          </h2>
          <p className="mt-1 text-sm text-stone-600">{t.qa.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs text-stone-600">
            {syncMode === "supabase" ? t.qa.storageSupabase : t.qa.storageLocal}
          </span>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearHistory}
              className="inline-flex items-center gap-1 rounded-md border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-600 hover:bg-stone-100 hover:text-slate-900"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {t.qa.clearChat}
            </button>
          )}
        </div>
      </div>

      {/* Quick prompts */}
      <div className="mb-4">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-stone-500">
          {t.qa.quickPromptsLabel}
        </p>
        <div className="flex flex-wrap gap-2">
          {t.qa.quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => void submitQuestion(prompt)}
              className="rounded-full border border-stone-300 bg-stone-50 px-3 py-1.5 text-left text-xs font-medium text-slate-800 transition-colors hover:border-amber-700 hover:bg-amber-50/70"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation feed */}
      <div className="mb-4 max-h-[440px] space-y-4 overflow-y-auto rounded-lg border border-stone-200 bg-[#FAF8F5] p-4">
        {messages.length === 0 ? (
          <div className="rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-700">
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
                <div className="max-w-[85%] rounded-xl rounded-br-sm bg-slate-900 px-4 py-2.5 text-sm text-white">
                  {msg.text}
                </div>
              ) : (
                <div className="w-full rounded-xl rounded-bl-sm border border-stone-200 bg-white p-4 text-sm text-slate-800 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      {msg.topic && (
                        <span className="mb-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
                          {msg.topic.title[locale]}
                        </span>
                      )}
                      <p className="font-medium text-slate-900">{msg.text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSpeak(msg)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100"
                      aria-label={
                        speakingId === msg.id ? t.qa.stopSpeaking : t.qa.speakAnswer
                      }
                    >
                      {speakingId === msg.id ? (
                        <>
                          <VolumeX className="h-3.5 w-3.5 text-amber-800" />
                          {t.qa.stopSpeaking}
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5" />
                          {t.qa.speakAnswer}
                        </>
                      )}
                    </button>
                  </div>

                  {msg.topic ? (
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                          {t.qa.rightsHeading}
                        </h3>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-stone-700">
                          {msg.topic.rights[locale].map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                          {t.qa.stepsHeading}
                        </h3>
                        <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-stone-700">
                          {msg.topic.steps[locale].map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  ) : (
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-stone-700">
                      <li>
                        Emergency threat: dial <strong>112</strong> immediately.
                      </li>
                      <li>
                        Cyber / UPI fraud: dial <strong>1930</strong> and log on cybercrime.gov.in.
                      </li>
                      <li>
                        Women distress / domestic abuse: dial <strong>181</strong>.
                      </li>
                      <li>
                        Free legal aid advocate: dial <strong>15100</strong> (NALSA).
                      </li>
                    </ul>
                  )}

                  {msg.topic && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-3 text-xs">
                      <div className="space-y-0.5 text-stone-600">
                        <p>
                          <strong className="text-slate-800">{t.qa.lawHeading}:</strong>{" "}
                          {msg.topic.lawReference[locale]}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`tel:${msg.topic.helplineNumber}`}
                          className="inline-flex items-center gap-1.5 rounded-md border border-amber-700/30 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-900 hover:bg-amber-100"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          {t.qa.helplineHeading}: {msg.topic.helplineNumber}
                        </a>
                        <button
                          type="button"
                          onClick={() => onSelectComplaintTopic(msg.topic!.id)}
                          className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 font-medium text-white hover:bg-slate-800"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          {t.qa.draftAction}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.qa.placeholder}
            aria-label={t.qa.title}
            className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-stone-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={toggleListening}
            disabled={!speechSupported}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors",
              isListening
                ? "border-red-600 bg-red-600 text-white"
                : "border-stone-300 bg-white text-slate-800 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50"
            )}
          >
            {isListening ? (
              <>
                <MicOff className="h-4 w-4" />
                {t.qa.listening}
              </>
            ) : (
              <>
                <Mic className="h-4 w-4" />
                {t.qa.micStart}
              </>
            )}
          </button>
          <button
            type="submit"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 sm:flex-initial"
          >
            <Send className="h-4 w-4" />
            {t.qa.askButton}
          </button>
        </div>
      </form>

      {!speechSupported && (
        <p className="mt-2 text-xs text-stone-500">{t.qa.micUnsupported}</p>
      )}
    </section>
  );
}
