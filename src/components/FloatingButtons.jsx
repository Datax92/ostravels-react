import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ChatMarkdown from "./ChatMarkdown";
import useTravelChat from "./useTravelChat";

const WHATSAPP_NUMBER = "923335542877";

const WELCOME = "Hi! I'm Your Own Travel Assistant from O.S Travel & Tours. Ask me about visa prices and documents, Umrah packages, air tickets or insurance.";

export default function FloatingButtons() {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}`;
  const { pathname } = useLocation();
  const onAssistantPage = pathname.startsWith("/travel-assistant");

  const [chatOpen, setChatOpen] = useState(false);
  const { messages, loading, send } = useTravelChat();
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, chatOpen]);

  const submit = () => {
    const text = input.trim();
    if (!text || loading) return;
    send(text);
    setInput("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <>
      <div className="floating__buttons">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="floating__btn floating__btn--whatsapp"
          aria-label="Chat with us on WhatsApp"
        >
          <span className="floating__btn-pulse"></span>
          <i className="ri-whatsapp-fill"></i>
        </a>

        {!onAssistantPage && <button
          type="button"
          onClick={() => setChatOpen((o) => !o)}
          className="floating__btn floating__btn--chatbot"
          aria-label={chatOpen ? "Close chat" : "Chat with our bot"}
        >
          <i className={chatOpen ? "ri-close-line" : "ri-customer-service-2-fill"}></i>
        </button>}
      </div>

      {chatOpen && !onAssistantPage && (
          <div className="chatbot__window chatbot__window--enter" role="dialog" aria-label="Your Own Travel Assistant chat">
            <div className="chatbot__header">
              <p className="chatbot__title">Your Own Travel Assistant</p>
              <p className="chatbot__subtitle">O.S Travel &amp; Tours</p>
            </div>

            <div className="chatbot__messages" ref={scrollRef}>
              <div className="chatbot__bubble assistant">{WELCOME}</div>
              {messages.map((m, i) => (
                <div key={i} className={`chatbot__bubble ${m.role}`}>
                  {m.role === "assistant" ? <ChatMarkdown text={m.content} /> : m.content}
                </div>
              ))}
              {loading && (
                <div className="chatbot__bubble assistant chatbot__typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              )}
            </div>

            <div className="chatbot__input-row">
              <textarea
                rows={1}
                aria-label="Type your travel question"
                placeholder="Ask about a visa, Umrah, ticket…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
              />
              <button onClick={submit} disabled={loading || !input.trim()} aria-label="Send">
                <i className="ri-send-plane-fill"></i>
              </button>
            </div>
            <Link to="/travel-assistant/" className="chatbot__more" onClick={() => setChatOpen(false)}>Open the full assistant →</Link>
          </div>
        )}
    </>
  );
}
