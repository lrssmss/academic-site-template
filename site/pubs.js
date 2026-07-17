/* Live publications feed.
   -------------------------------------------------------------------------
   Primary source: the ORCID public API, called from the visitor's browser.
   No server, no build step, no API key: ORCID allows cross-origin reads of
   public records.

   The idea: you deposit a publication once (in HAL, or wherever your
   institution requires), that repository pushes it to ORCID, and this page
   reads ORCID. You never edit this website when you publish something.

   THE ONLY LINE YOU MUST CHANGE IS THE NEXT ONE.
   ------------------------------------------------------------------------- */

const ORCID_ID = "0000-0000-0000-0000";   // <-- EDIT: your ORCID iD

/* Fallback list. Shown only if ORCID cannot be reached (it is occasionally
   down, and some university networks block it). Its job is to stop the page
   ever being blank in front of a reader. Six entries is plenty; the live feed
   is the real record. Edit these once, then largely forget them. */
const FALLBACK = [
  { year: 2025, type: "Book",            title: "EDIT: Book title",            meta: "Publisher, edition" },
  { year: 2024, type: "Journal article", title: "EDIT: Article title",         meta: "Journal name" },
  { year: 2023, type: "Book chapter",    title: "EDIT: Chapter title",         meta: "In: Volume, publisher" }
];

const TYPE_LABELS = {
  "journal-article": "Journal article",
  "book": "Book",
  "book-chapter": "Book chapter",
  "edited-book": "Edited book",
  "conference-paper": "Conference paper",
  "report": "Report",
  "dissertation-thesis": "Thesis",
  "other": "Other"
};

function esc(s) {
  return (s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function niceType(t) {
  if (!t) return "";
  const key = t.toLowerCase().replace(/_/g, "-");
  return TYPE_LABELS[key] || t.replace(/[-_]/g, " ").replace(/\b\w/g, m => m.toUpperCase());
}

function render(items, note) {
  const root = document.getElementById("pub-list");
  const status = document.getElementById("pub-status");
  if (!items.length) { status.textContent = "No publications found."; return; }

  items.sort((a, b) => (b.year || 0) - (a.year || 0));
  let html = "";
  let lastYear = null;
  for (const it of items) {
    const y = it.year || "Undated";
    if (y !== lastYear) { html += `<div class="pub-year">${esc(String(y))}</div>`; lastYear = y; }
    const link = it.url ? ` &nbsp;<a href="${esc(it.url)}" target="_blank" rel="noopener">link</a>` : "";
    const meta = it.meta ? `<div class="meta">${esc(it.meta)}</div>` : "";
    html += `<div class="pub"><div class="t"><span class="type-tag">${esc(niceType(it.type))}</span>${esc(it.title)}${link}</div>${meta}</div>`;
  }
  root.innerHTML = html;
  status.innerHTML = note || "";
}

async function loadFromOrcid() {
  const url = `https://pub.orcid.org/v3.0/${ORCID_ID}/works`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error("ORCID HTTP " + res.status);
  const data = await res.json();
  const groups = (data && data.group) || [];
  const items = groups.map(g => {
    const s = (g["work-summary"] && g["work-summary"][0]) || {};
    const title = s.title && s.title.title ? s.title.title.value : "(untitled)";
    const year = s["publication-date"] && s["publication-date"].year ? parseInt(s["publication-date"].year.value, 10) : null;
    const journal = s["journal-title"] ? s["journal-title"].value : "";
    let link = s.url ? s.url.value : "";
    const ids = s["external-ids"] && s["external-ids"]["external-id"] ? s["external-ids"]["external-id"] : [];
    const doi = ids.find(x => (x["external-id-type"] || "").toLowerCase() === "doi");
    if (doi) link = (doi["external-id-url"] && doi["external-id-url"].value) || ("https://doi.org/" + doi["external-id-value"]);
    return { title, year, type: s.type, meta: journal, url: link };
  });
  return items;
}

(async function () {
  const status = document.getElementById("pub-status");
  status.textContent = "Loading publications from ORCID…";
  try {
    if (/^0000-0000-0000-0000$/.test(ORCID_ID)) throw new Error("ORCID iD not set yet");
    const items = await loadFromOrcid();
    if (!items.length) throw new Error("empty");
    render(items, `Live feed from <a href="https://orcid.org/${ORCID_ID}" target="_blank" rel="noopener">ORCID</a>. Updates automatically when a new work is added.`);
  } catch (e) {
    render(FALLBACK, `Live ORCID feed unavailable right now; showing a curated list. It refreshes automatically once the feed is reachable.`);
  }
})();
