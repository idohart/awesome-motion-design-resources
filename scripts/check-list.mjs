// Checks README.md against the rules in CONTRIBUTING.md. Exits 1 if one is broken.
// Usage: node scripts/check-list.mjs [file]
import { readFileSync } from "node:fs";

const MAX_PER_SECTION = 8;
const MIN_PER_SECTION = 3;
const MAX_TOTAL = 80;
const NOT_SECTIONS = new Set(["Contents", "Contributing", "Footnotes"]);
const OWN_HOST = /^https:\/\/([\w-]+\.)*kisto\.app(\/|$)/;
const OWN_LABEL = "Made by the maintainer of this list.";
const TRACKING = /^(utm_\w+|ref|referral|aff|affiliate|aff_id|via|fbclid|gclid)$/i;

const file = process.argv[2] ?? "README.md";
const lines = readFileSync(file, "utf8").split(/\r?\n/);
const problems = [];
const report = (line, message) => problems.push(`${file}:${line} ${message}`);

const sections = new Map();
const seenUrls = new Map();
const contents = [];
let section = null;

lines.forEach((text, index) => {
  const line = index + 1;
  if (/[\u2013\u2014]/.test(text)) report(line, "use a hyphen, comma or period in place of a long dash");

  for (const [, url] of text.matchAll(/\]\((https?:[^)]+)\)/g)) {
    if (url.startsWith("http:")) report(line, `use https: ${url}`);
    for (const key of new URL(url).searchParams.keys()) {
      if (TRACKING.test(key)) report(line, `remove the "${key}" parameter: ${url}`);
    }
  }

  const heading = text.match(/^## (.+)$/);
  if (heading) {
    section = heading[1];
    if (!NOT_SECTIONS.has(section)) sections.set(section, []);
    return;
  }
  if (!/^\s*[-*+] /.test(text)) return;
  if (section === "Contents") {
    contents.push(text.match(/\[([^\]]+)\]/)?.[1]);
    return;
  }
  if (!sections.has(section)) return;

  const entry = text.match(/^- \[([^\]]+)\]\((https:\/\/[^)\s]+)\) - (.+)$/);
  if (!entry) return report(line, "write entries as: - [Name](https://example.com) - Description.");
  const [, name, url, description] = entry;
  if (!/^[A-Z0-9]/.test(description)) report(line, `start the description of "${name}" with a capital letter`);
  if (!description.endsWith(".")) report(line, `end the description of "${name}" with a period`);

  const key = url.replace(/\/$/, "").toLowerCase();
  if (seenUrls.has(key)) report(line, `already listed on line ${seenUrls.get(key)}: ${url}`);
  seenUrls.set(key, line);

  const own = OWN_HOST.test(url);
  if (own !== description.includes(OWN_LABEL)) report(line, `"${name}": the maintainer label must match who made it`);
  sections.get(section).push({ name, line, own });
});

let total = 0;
for (const [title, entries] of sections) {
  total += entries.length;
  if (entries.length > MAX_PER_SECTION) report(entries.at(-1).line, `"${title}" has ${entries.length} entries, the limit is ${MAX_PER_SECTION}`);
  if (entries.length < MIN_PER_SECTION) report(1, `"${title}" has ${entries.length} entries, a section needs ${MIN_PER_SECTION}`);
  if (entries.filter((e) => e.own).length > 1) report(entries[0].line, `"${title}" has more than one entry by the maintainer`);
  const byName = (a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" });
  entries.forEach((e, i) => {
    if (i && byName(entries[i - 1], e) > 0) report(e.line, `"${e.name}" should come before "${entries[i - 1].name}"`);
  });
}
if (total > MAX_TOTAL) report(1, `${total} entries, the limit is ${MAX_TOTAL}`);
if (contents.join("|") !== [...sections.keys()].join("|")) report(1, "Contents does not match the sections");

for (const [title, entries] of sections) console.log(`${String(entries.length).padStart(3)}  ${title}`);
console.log(`${String(total).padStart(3)}  total`);
if (problems.length) {
  console.error(`\n${problems.join("\n")}`);
  process.exit(1);
}
