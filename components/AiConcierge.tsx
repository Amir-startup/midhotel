"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, Bot } from "lucide-react";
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

  const visibleMessages: Message[] =
    messages.length > 0
      ? messages
      : [{ role: "assistant", text: t.welcome }];

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;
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
        body: JSON.stringify({ message: trimmed, lang }),
      });
      const data = (await res.json()) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply ?? t.welcome,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: t.welcome },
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
            className="mb-4 w-[calc(100vw-3rem)] sm:w-96 rounded-3xl bg-[#faf7f2] border border-[#dfd3c0] shadow-[0_25px_70px_-20px_rgba(40,39,39,0.35)] overflow-hidden"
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
                className="h-8 w-8 rounded-full hover:bg-[#f5f2ef]/10 flex items-center justify-center cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="h-72 overflow-y-auto p-4 space-y-3 bg-[#f5f2ef]">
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
                        ? "bg-[#344541] text-[#f5f2ef] rounded-br-sm"
                        : "bg-[#ebe3d5] text-[#282727] rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="text-xs text-[#7a6b58] italic px-2">...</div>
              )}
            </div>

            {/* Quick prompts */}
            <div className="px-4 py-2 bg-[#faf7f2] border-t border-[#e4dacb] flex gap-1.5 overflow-x-auto">
              {t.quickPrompts.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="shrink-0 rounded-full bg-[#ebe3d5] hover:bg-[#dfd3c0] px-3 py-1 text-[11px] font-medium text-[#282727] transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 bg-[#faf7f2] border-t border-[#e4dacb] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                className="flex-1 rounded-full bg-[#f5f2ef] border border-[#dfd3c0] px-4 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#344541]"
              />
              <button
                type="submit"
                disabled={loading}
                className="h-9 w-9 rounded-full bg-[#344541] text-[#f5f2ef] flex items-center justify-center hover:bg-[#282727] transition-colors cursor-pointer"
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
          AI Concierge
        </span>
      </motion.button>
    </div>
  );
}
