"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, Bot } from "lucide-react";
import { generateConciergeReply } from "@/lib/ai-engine";
import type { Language } from "@/lib/data";
import { TRANSLATIONS } from "@/lib/i18n";

interface Message {
  role: "assistant" | "user";
  text: string;
}

export function AiConcierge({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].ai;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const visibleMessages: Message[] =
    messages.length > 0
      ? messages
      : [{ role: "assistant", text: t.welcome }];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleMessages.length, open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const historySnapshot = messages;
    setMessages((prev) => [
      ...(prev.length === 0 ? [{ role: "assistant" as const, text: t.welcome }] : prev),
      { role: "user", text: trimmed },
    ]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: historySnapshot,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as { reply?: string };
        if (data.reply) {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", text: data.reply! },
          ]);
          return;
        }
      }

      // Guaranteed client-side default AI fallback
      const fallbackReply = generateConciergeReply(trimmed, lang);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: fallbackReply },
      ]);
    } catch {
      const fallbackReply = generateConciergeReply(trimmed, lang);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: fallbackReply },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 w-[calc(100vw-3rem)] sm:w-96 rounded-3xl bg-[#faf7f0] border border-[#d4af37]/50 shadow-[0_25px_70px_-20px_rgba(28,24,19,0.45)] overflow-hidden"
          >
            <div className="bg-[#1c1813] text-[#faf7f0] px-5 py-4 flex items-center justify-between border-b border-[#d4af37]/30">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-full bg-[#d4af37]/20 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-[#d4af37]" />
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.title}</div>
                  <div className="text-[11px] text-[#e8cd79]/85">{t.subtitle}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="h-8 w-8 rounded-full hover:bg-[#faf7f0]/10 flex items-center justify-center cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="h-72 overflow-y-auto p-4 space-y-3 bg-[#faf7f0]"
            >
              {visibleMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#1c1813] text-[#faf7f0] rounded-br-sm"
                        : "bg-[#f2ead9] text-[#1c1813] border border-[#d4af37]/25 rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="text-xs text-[#a8842a] italic px-2">
                  AI печатает...
                </div>
              )}
            </div>

            {/* Quick prompts */}
            <div className="px-4 py-2 bg-[#faf7f0] border-t border-[#e6dac2] flex gap-1.5 overflow-x-auto">
              {t.quickPrompts.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendMessage(q)}
                  className="shrink-0 rounded-full bg-[#f2ead9] hover:bg-[#e6dac2] border border-[#d4af37]/30 px-3 py-1 text-[11px] font-medium text-[#1c1813] transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input);
              }}
              className="p-3 bg-[#faf7f0] border-t border-[#e6dac2] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                className="flex-1 rounded-full bg-[#f2ead9]/60 border border-[#d4af37]/40 px-4 py-2 text-xs sm:text-sm text-[#1c1813] focus:outline-none focus:border-[#d4af37]"
              />
              <button
                type="submit"
                disabled={loading}
                className="h-9 w-9 rounded-full diamond-gradient text-[#1c1813] flex items-center justify-center hover:brightness-105 transition-all cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2.5 rounded-full bg-[#1c1813] border border-[#d4af37]/60 text-[#faf7f0] px-5 py-3.5 shadow-[0_14px_35px_-10px_rgba(28,24,19,0.55)] hover:bg-[#2a241b] transition-colors cursor-pointer"
      >
        <Sparkles className="h-4 w-4 text-[#d4af37]" />
        <span className="text-xs font-semibold uppercase tracking-[0.14em]">
          {lang === "ru"
            ? "AI Консультант"
            : lang === "uz"
            ? "AI Konsultant"
            : "AI Consultant"}
        </span>
      </motion.button>
    </div>
  );
}
