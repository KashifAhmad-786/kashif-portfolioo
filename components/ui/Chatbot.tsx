"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, LoaderCircle, MessageCircle, Send, X } from "lucide-react";

const CHAT_WEBHOOK_URL =
  "https://kashif001.app.n8n.cloud/webhook/790b5e38-e118-4d04-8490-18901afc5cee/chat";
const SESSION_STORAGE_KEY = "portfolio-chat-session-id";

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  content: string;
};

function getReply(payload: unknown): string | null {
  if (typeof payload === "string") {
    return payload.trim() || null;
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const reply = getReply(item);
      if (reply) return reply;
    }
    return null;
  }

  if (payload && typeof payload === "object") {
    const data = payload as Record<string, unknown>;
    for (const key of ["output", "response", "message", "text", "data"]) {
      if (key in data) {
        const reply = getReply(data[key]);
        if (reply) return reply;
      }
    }
  }

  return null;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: "assistant",
      content: "Hi! I’m Kashif’s AI assistant. Ask me about his skills, projects, or experience.",
    },
  ]);
  const conversationRef = useRef<HTMLDivElement>(null);
  const nextMessageId = useRef(1);

  useEffect(() => {
    conversationRef.current?.scrollTo({
      top: conversationRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isSending, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const sendMessage = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const chatInput = input.trim();
    if (!chatInput || isSending) return;

    setInput("");
    setIsSending(true);
    setMessages((current) => [
      ...current,
      { id: nextMessageId.current++, role: "user", content: chatInput },
    ]);

    try {
      let sessionId = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (!sessionId) {
        sessionId = window.crypto.randomUUID();
        window.sessionStorage.setItem(SESSION_STORAGE_KEY, sessionId);
      }

      const response = await fetch(CHAT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sendMessage", sessionId, chatInput }),
      });

      if (!response.ok) {
        throw new Error(`Chat service returned status ${response.status}`);
      }

      const payload: unknown = await response.json();
      const reply = getReply(payload);
      if (!reply) {
        throw new Error("Chat service returned an empty or unsupported response");
      }

      setMessages((current) => [
        ...current,
        { id: nextMessageId.current++, role: "assistant", content: reply },
      ]);
    } catch (error) {
      console.error("Chatbot request failed:", error);
      setMessages((current) => [
        ...current,
        {
          id: nextMessageId.current++,
          role: "assistant",
          content: "Sorry, I couldn’t connect just now. Please try again in a moment.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] sm:bottom-7 sm:right-7">
      {isOpen && (
        <section
          aria-label="Chat with Kashif's AI assistant"
          className="mb-4 flex h-[min(620px,calc(100dvh-120px))] w-[calc(100vw-2.5rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50 sm:h-[min(620px,calc(100dvh-130px))]"
          style={{
            background: "rgba(17,17,24,0.97)",
            backdropFilter: "blur(20px)",
          }}
        >
          <header
            className="flex items-center justify-between border-b border-white/[0.08] px-4 py-4"
            style={{ background: "linear-gradient(135deg,rgba(108,99,255,0.16),rgba(0,212,255,0.08))" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                style={{ background: "linear-gradient(135deg,#6C63FF,#00D4FF)" }}
              >
                <Bot size={21} />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-white">Kashif&apos;s AI Assistant</h2>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#8888AA]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Here to help
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-2 text-[#8888AA] transition-colors hover:bg-white/5 hover:text-white"
            >
              <X size={18} />
            </button>
          </header>

          <div
            ref={conversationRef}
            className="flex-1 space-y-4 overflow-y-auto px-4 py-5"
            aria-live="polite"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "rounded-br-sm text-white"
                      : "rounded-bl-sm border border-white/[0.07] text-[#F0F0FF]"
                  }`}
                  style={
                    message.role === "user"
                      ? { background: "linear-gradient(135deg,#6C63FF,#5750d8)" }
                      : { background: "rgba(255,255,255,0.045)" }
                  }
                >
                  {message.content}
                </p>
              </div>
            ))}
            {isSending && (
              <div className="flex justify-start">
                <div
                  className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-white/[0.07] px-3.5 py-2.5 text-xs text-[#8888AA]"
                  style={{ background: "rgba(255,255,255,0.045)" }}
                  aria-label="Assistant is typing"
                >
                  <LoaderCircle size={14} className="animate-spin text-[#6C63FF]" />
                  Thinking...
                </div>
              </div>
            )}
          </div>

          <form onSubmit={sendMessage} className="border-t border-white/[0.08] p-3">
            <label htmlFor="chatbot-message" className="sr-only">
              Type your message
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-black/20 p-1.5 transition-colors focus-within:border-[#6C63FF]/60">
              <input
                id="chatbot-message"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask me anything..."
                disabled={isSending}
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-[#77778d] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isSending || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                style={{ background: "linear-gradient(135deg,#6C63FF,#00D4FF)" }}
              >
                <Send size={16} />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-[#77778d]">
              AI responses may not always be accurate.
            </p>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close AI chat" : "Open AI chat"}
        aria-expanded={isOpen}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg shadow-violet-950/40 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D4FF]"
        style={{ background: "linear-gradient(135deg,#6C63FF,#00D4FF)" }}
      >
        {isOpen ? <X size={23} /> : <MessageCircle size={23} />}
      </button>
    </div>
  );
}
