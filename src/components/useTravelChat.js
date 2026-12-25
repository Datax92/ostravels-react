import { useCallback, useEffect, useState } from "react";

// Shared chat state for "Your Own Travel Assistant" (full page + floating
// button). The conversation is kept for the browser session.
const STORE = "os-travel-assistant";
const ENDPOINT = "/api/chat/";

function load() {
  try {
    const v = JSON.parse(sessionStorage.getItem(STORE) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export default function useTravelChat() {
  const [messages, setMessages] = useState(load);
  const [loading, setLoading] = useState(false);

  // Persist, and keep the floating chat and the full page in sync.
  useEffect(() => {
    try {
      const json = JSON.stringify(messages.slice(-30));
      if (sessionStorage.getItem(STORE) === json) return;
      sessionStorage.setItem(STORE, json);
      window.dispatchEvent(new Event(STORE));
    } catch { /* storage full or blocked */ }
  }, [messages]);

  useEffect(() => {
    const sync = () => {
      const stored = sessionStorage.getItem(STORE) || "[]";
      setMessages((cur) => (JSON.stringify(cur.slice(-30)) === stored ? cur : load()));
    };
    window.addEventListener(STORE, sync);
    return () => window.removeEventListener(STORE, sync);
  }, []);

  const send = useCallback(async (text) => {
    const q = String(text || "").trim();
    if (!q || loading) return;
    const next = [...messages, { role: "user", content: q }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => !m.error).slice(-12) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) throw new Error(data.error || "failed");
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", error: true, content: "Sorry, I couldn't reach the assistant just now. Please try again, or message our visa desk on WhatsApp." }]);
    } finally {
      setLoading(false);
    }
  }, [messages, loading]);

  const reset = useCallback(() => setMessages([]), []);

  return { messages, loading, send, reset };
}
