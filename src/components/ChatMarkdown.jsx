import { Link } from "react-router-dom";

// Small, safe Markdown renderer for assistant replies: paragraphs, headings,
// bullet / numbered lists, **bold**, *italic* and [links](…). Never injects
// HTML. Internal paths become router links; only http(s), wa.me, tel: and
// mailto: links are allowed out.

function safeHref(url) {
  const u = url.trim();
  if (u.startsWith("/") && !u.startsWith("//")) return { internal: true, href: u };
  const local = u.replace(/^https?:\/\/(www\.)?ostravels\.com/i, "");
  if (local !== u) return { internal: true, href: local || "/" };
  if (/^(https?:\/\/|tel:|mailto:)/i.test(u)) return { internal: false, href: u };
  return null;
}

function inline(text, keyBase) {
  const out = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\*(?!\s)([^*]+?)\*|(https?:\/\/[^\s)]+)/g;
  let last = 0;
  let m;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${i++}`;
    if (m[1]) out.push(<strong key={key}>{inline(m[1], key)}</strong>);
    else if (m[2]) {
      const link = safeHref(m[3]);
      if (!link) out.push(m[2]);
      else if (link.internal) out.push(<Link key={key} to={link.href}>{m[2]}</Link>);
      else out.push(<a key={key} href={link.href} target="_blank" rel="noopener noreferrer nofollow">{m[2]}</a>);
    } else if (m[4]) out.push(<em key={key}>{m[4]}</em>);
    else if (m[5]) {
      const link = safeHref(m[5]);
      out.push(link?.internal
        ? <Link key={key} to={link.href}>{link.href}</Link>
        : <a key={key} href={m[5]} target="_blank" rel="noopener noreferrer nofollow">{m[5]}</a>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function ChatMarkdown({ text }) {
  const lines = String(text || "").replace(/\r/g, "").split("\n");
  const blocks = [];
  let list = null;
  let para = [];

  const flushPara = () => {
    if (para.length) blocks.push({ type: "p", text: para.join(" ") });
    para = [];
  };
  const flushList = () => {
    if (list) blocks.push(list);
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    const bullet = line.match(/^[-*•]\s+(.*)/);
    const num = line.match(/^\d+[.)]\s+(.*)/);
    const head = line.match(/^#{1,4}\s+(.*)/);
    if (!line) { flushPara(); flushList(); continue; }
    if (bullet || num) {
      flushPara();
      const type = bullet ? "ul" : "ol";
      if (!list || list.type !== type) { flushList(); list = { type, items: [] }; }
      list.items.push((bullet || num)[1]);
      continue;
    }
    flushList();
    if (head) { flushPara(); blocks.push({ type: "h", text: head[1] }); continue; }
    para.push(line);
  }
  flushPara();
  flushList();

  return (
    <div className="md">
      {blocks.map((b, i) => {
        if (b.type === "p") return <p key={i}>{inline(b.text, i)}</p>;
        if (b.type === "h") return <p key={i} className="md__h">{inline(b.text, i)}</p>;
        const Tag = b.type;
        return <Tag key={i}>{b.items.map((it, j) => <li key={j}>{inline(it, `${i}-${j}`)}</li>)}</Tag>;
      })}
    </div>
  );
}
