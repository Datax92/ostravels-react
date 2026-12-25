// Two-way links between blog posts and the country pages they are about, so
// every guide gets contextual links from the pages that rank for the visa and
// every post sends readers on to the consultant and service pages.
// Used by the React pages and scripts/prerender.js.

import { blogPosts } from "./blogPosts.js";
import { countryDirectory, consultantPath } from "./countryDirectory.js";

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// "Dubai (UAE)" → ["Dubai (UAE)", "Dubai", "UAE"]
function namesOf(entry) {
  const n = entry.name;
  const inner = n.match(/\(([^)]+)\)/)?.[1];
  return [n, n.replace(/\s*\(.*\)\s*/, "").trim(), inner].filter(Boolean);
}

function mentions(post, entry) {
  const text = post.title;
  if (namesOf(entry).some((name) => new RegExp(`\\b${esc(name)}\\b`, "i").test(text))) return true;
  return new RegExp(`(^|-)${esc(entry.key)}-`).test(post.slug);
}

// Countries each post is about (at most 3, in the order they appear in the title).
const POST_COUNTRIES = Object.fromEntries(
  blogPosts.map((post) => {
    const found = countryDirectory.filter((e) => mentions(post, e));
    found.sort((a, b) => post.title.toLowerCase().indexOf(a.name.toLowerCase()) - post.title.toLowerCase().indexOf(b.name.toLowerCase()));
    return [post.slug, found.slice(0, 3)];
  })
);

// Topic pages that are not single countries.
const TOPIC_LINKS = [
  { test: /schengen/i, label: "Schengen visa file processing", path: "/schengen-visa-file-processing/" },
  { test: /umrah/i, label: "Umrah packages 2027 from Pakistan", path: "/umrah-packages/" },
  { test: /drop.?box/i, label: "Authorized visa drop box agent in Islamabad", path: "/visa-consultant-in-islamabad/" },
];

// Links for the "apply for this visa" box at the end of a post.
export function serviceLinksForPost(post) {
  const links = [];
  for (const e of POST_COUNTRIES[post.slug] || []) {
    links.push({ label: `${e.name} visa consultant in Islamabad`, path: consultantPath(e.key) });
    links.push({ label: `${e.name} visa fee & service`, path: e.servicePath });
  }
  for (const t of TOPIC_LINKS) if (t.test.test(post.slug)) links.push({ label: t.label, path: t.path });
  return links;
}

// Blog guides about one country, for the country's consultant / guide pages.
export function postsForCountry(key) {
  return blogPosts
    .filter((p) => (POST_COUNTRIES[p.slug] || []).some((e) => e.key === key))
    .map((p) => ({ label: p.title, path: `/blog/${p.slug}/` }));
}
