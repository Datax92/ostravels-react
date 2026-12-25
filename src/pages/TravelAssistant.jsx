import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import FAQAccordion from "../components/FAQAccordion";
import ChatMarkdown from "../components/ChatMarkdown";
import useTravelChat from "../components/useTravelChat";
import { assistantPage as P } from "../data/travelAssistant";
import { site } from "../data/site";

function CopyButton({ text }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="ta__action"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        });
      }}
      aria-label="Copy answer"
    >
      <i className={done ? "ri-check-line" : "ri-file-copy-line"}></i> {done ? "Copied" : "Copy"}
    </button>
  );
}

export default function TravelAssistant() {
  const { messages, loading, send, reset } = useTravelChat();
  const [input, setInput] = useState("");
  const endRef = useRef(null);
  const boxRef = useRef(null);
  const taRef = useRef(null);

  useEffect(() => {
    if (messages.length) boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  // Auto-grow the textarea up to ~6 lines.
  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`;
  }, [input]);

  const submit = (text) => {
    const q = (text ?? input).trim();
    if (!q || loading) return;
    send(q);
    setInput("");
    taRef.current?.focus();
  };

  const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content || "";
  const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi O.S Travel, ${lastUser || "I have a travel question."}`)}`;

  return (
    <>
      <SEO
        title={P.title}
        description={P.description}
        keywords={["travel assistant", "visa chatbot Pakistan", "Umrah package questions", "OS Travels assistant", "visa price Pakistan"]}
        path={P.path}
        breadcrumbs={[{ name: "Home", url: "/" }, { name: P.name }]}
      />

      <section className="ta">
        <div className="ta__shell">
          <header className="ta__bar">
            <div className="ta__who">
              <span className="ta__avatar" aria-hidden="true"><i className="ri-sparkling-2-fill"></i></span>
              <div>
                <h1 className="ta__name">{P.name}</h1>
                <p className="ta__sub">O.S Travel &amp; Tours · DTS #{site.dtsNumber} · Blue Area, Islamabad</p>
              </div>
            </div>
            <div className="ta__bar-actions">
              {messages.length > 0 && (
                <button type="button" className="ta__ghost" onClick={reset}>
                  <i className="ri-add-line"></i> New chat
                </button>
              )}
              <a className="ta__ghost ta__ghost--wa" href={waLink} target="_blank" rel="noopener noreferrer">
                <i className="ri-whatsapp-fill"></i> <span>WhatsApp</span>
              </a>
            </div>
          </header>

          <div className="ta__scroll" ref={boxRef} aria-live="polite">
            {messages.length === 0 ? (
              <div className="ta__welcome">
                <span className="ta__avatar ta__avatar--lg" aria-hidden="true"><i className="ri-sparkling-2-fill"></i></span>
                <h2>Assalam-o-Alaikum! Where are you planning to go?</h2>
                <p>{P.intro}</p>
                <div className="ta__starters">
                  {P.starters.map((s) => (
                    <button type="button" key={s.title} className="ta__starter" onClick={() => submit(s.q)}>
                      <i className={s.icon} aria-hidden="true"></i>
                      <span className="ta__starter-title">{s.title}</span>
                      <span className="ta__starter-q">{s.q}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="ta__thread">
                {messages.map((m, i) =>
                  m.role === "user" ? (
                    <div key={i} className="ta__msg ta__msg--user"><p>{m.content}</p></div>
                  ) : (
                    <div key={i} className={`ta__msg ta__msg--bot${m.error ? " ta__msg--error" : ""}`}>
                      <span className="ta__avatar ta__avatar--sm" aria-hidden="true"><i className="ri-sparkling-2-fill"></i></span>
                      <div className="ta__bot-body">
                        <ChatMarkdown text={m.content} />
                        {!m.error && (
                          <div className="ta__actions">
                            <CopyButton text={m.content} />
                            <a className="ta__action" href={waLink} target="_blank" rel="noopener noreferrer">
                              <i className="ri-whatsapp-line"></i> Continue on WhatsApp
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                )}
                {loading && (
                  <div className="ta__msg ta__msg--bot">
                    <span className="ta__avatar ta__avatar--sm" aria-hidden="true"><i className="ri-sparkling-2-fill"></i></span>
                    <div className="ta__typing" aria-label="Assistant is typing"><span></span><span></span><span></span></div>
                  </div>
                )}
                <div ref={endRef} />
              </div>
            )}
          </div>

          <form
            className="ta__composer"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <label htmlFor="ta-input" className="sr-only">Ask Your Own Travel Assistant</label>
            <textarea
              id="ta-input"
              ref={taRef}
              rows={1}
              maxLength={1500}
              placeholder="Ask about a visa, Umrah package, ticket…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  submit();
                }
              }}
            />
            <button type="submit" className="ta__send" disabled={loading || !input.trim()} aria-label="Send question">
              <i className="ri-send-plane-2-fill"></i>
            </button>
          </form>
          <p className="ta__note">
            Answers come from ostravels.com prices and guides and can be wrong. Confirm with our visa desk before you pay.
          </p>
        </div>
      </section>

      <section className="section__container ta__about landing__body">
        <h2>What You Can Ask</h2>
        <ul className="req__list">
          {P.topics.map((t) => (
            <li key={t.path}><i className="ri-arrow-right-circle-fill"></i> <Link to={t.path}>{t.label}</Link></li>
          ))}
        </ul>
        <FAQAccordion items={P.faqs} id="travel-assistant" />
      </section>
    </>
  );
}
