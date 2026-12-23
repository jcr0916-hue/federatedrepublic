// Eleventy config for The Federated Republic — Phase 4
// Proven: 37/37 news pages rebuild byte-identical (see PROOF-RESULT.md).
import fs from "node:fs";
import path from "node:path";
import { collect } from "./scripts/public-assets.mjs";
import {loadStateTestIndex, stateTestCitations} from './lib/state-tests.mjs';
import {renderStateConstitutionBody} from './lib/state-constitution-display.mjs';
import {renderCompactBody} from './lib/territorial-compact-display.mjs';

import {currentSite, rewriteHtmlLinks, pruneOtherSite, sitemapXml, siteOfPath} from './lib/sites.mjs';
import {readLedger, areaActivity, LIT_HOURS} from './lib/world-published.mjs';
import {siteHead, robotsTxt, rssItems} from './lib/site-head.mjs';
import matter from 'gray-matter';
import {torenthiaHead, firstSentence, roleLine, recentAreas} from './lib/torenthia-look.mjs';
import {withPolls} from './lib/polls.mjs';
import {mapOverlaySvg} from './lib/map-overlay.mjs';
import {buildCrossLinks, injectProvisionScenarios, injectSheetScenarios} from './lib/cross-links.mjs';
import {loadScenarios} from './lib/scenarios.mjs';
import {personRecords, annotatePeople, clearPeopleCache} from './lib/people.mjs';
import {validateWorld, chronology, relatedWorld, dossierRecords, validateDossiers, worldNewest, narrativeWorld, nrsRecords, streamRecords} from './lib/world.mjs';

export default function (eleventyConfig) {

  let stateIndex;
  const stateTests = () => stateIndex ||= loadStateTestIndex();
  eleventyConfig.on('eleventy.before', () => { stateIndex = undefined; });
  // Fictional date remains the original Year.MM string in data. Eleventy's
  // page.date is only filesystem metadata, never a canonical event date.
  eleventyConfig.addDateParsing(function() {
    if(this.page.inputPath.replace(/^\.\//,'').startsWith('state-tests/')) return 'created';
  });
  eleventyConfig.addCollection('stateTests', api => {
    const pieces=api.getAll().filter(p=>p.data.stateTest);
    for(const p of pieces) if(stateTests().byId[p.data.testId]?.url !== '/'+p.inputPath.replace(/^\.\//,''))
      throw Error(`State test outside its validated source path: ${p.inputPath}`);
    return pieces.sort((a,b)=>a.data.state.localeCompare(b.data.state)||a.data.testNumber-b.data.testNumber);
  });
  eleventyConfig.addTransform('stateTestCitations', function(content) {
    const file=(this.page.inputPath||'').replace(/^\.\//,'');
    if(!file.startsWith('state-tests/')) return content;
    const entry=stateTests().entries.find(e=>e.url==='/'+file);
    if(!entry) throw Error(`Unvalidated State test: ${file}`);
    const links=stateTestCitations(entry);
    if(content.includes('</main>')) return content.replace('</main>',links+'</main>');
    if(content.includes('</body>')) return content.replace('</body>',links+'</body>');
    return content+links;
  });

  // ── THE WORLD COLLECTION ──────────────────────────────────────────────────
  // Every world-content page declares itself in front matter (worldKind, worldDate,
  // worldTitle, worldOutlet, worldBlurb). Eleventy STRIPS that front matter from the
  // output — verified: all 57 pages build byte-identical to their pre-front-matter
  // originals — so the reader sees nothing and the build gains a queryable record.
  //
  // WHY THIS EXISTS: The Record and The World were hand-maintained. The World fell
  // 48 pieces and two months behind and did not know the biggest story of the year
  // had happened. A feed that restates what the pages already know will always
  // eventually lie. Derive it or delete it.
  //
  // Publishing: add a reviewed World file; see docs/torenthia/PUBLISHING.md.
  const constitutionData=JSON.parse(fs.readFileSync('constitution_data.json','utf8'));
  const provisionNumbers=new Set(constitutionData.flatMap(a=>a.provisions.map(p=>p.num)));
  const currentFiles=JSON.parse(fs.readFileSync('_data/currentFiles.json','utf8'));
  eleventyConfig.addCollection("world", api => {
    const pieces=validateWorld(api.getAll().filter(p=>p.data.worldKind),provisionNumbers).sort(chronology);
    validateDossiers(pieces,currentFiles,provisionNumbers);
    return pieces;
  });
  eleventyConfig.addCollection("narrativeWorld", api => narrativeWorld(api.getAll().filter(p=>p.data.worldKind)));
  eleventyConfig.addCollection("nrsRecords", api => nrsRecords(api.getAll().filter(p=>p.data.worldKind)));
  eleventyConfig.addFilter("streamRecords", streamRecords);
  eleventyConfig.addFilter("relatedWorld", relatedWorld);
  eleventyConfig.addFilter("dossierRecords", dossierRecords);
  // People of note (Who's Who profiles and name pop-ups); see lib/people.mjs.
  eleventyConfig.on('eleventy.before', () => clearPeopleCache());
  eleventyConfig.addFilter("personRecords", personRecords);

  // One entry per State and Territory with its three newest non-routine records and their real
  // publication times (_data/worldPublished.json). The States map lights a place client-side
  // while its newest record is under LIT_HOURS old, so the page needs no rebuild to fade.
  // Newest dispatches that are not already shown elsewhere in the section.
  eleventyConfig.addFilter("voices",(pieces,shown,n)=>{const skip=new Set([...shown].map(p=>p.url));return [...pieces].reverse().filter(p=>p.data.worldKind==="dispatch"&&!skip.has(p.url)).slice(0,n);});
  eleventyConfig.addFilter("areaActivity", pieces=>areaActivity(pieces,readLedger('.')));
  eleventyConfig.addFilter("recentAreas", (areas,n)=>recentAreas(areas,n));
  eleventyConfig.addFilter("firstSentence", firstSentence);
  eleventyConfig.addFilter("roleLine", roleLine);
  eleventyConfig.addFilter("mapOverlay", (geography) => mapOverlaySvg(geography));
  eleventyConfig.addFilter("withPolls", (executive, pieces) => withPolls(executive, pieces));
  eleventyConfig.addGlobalData("litHours", LIT_HOURS);
  eleventyConfig.addFilter("jsonForScript", v=>JSON.stringify(v).replace(/</g,"\\u003c"));
  eleventyConfig.addFilter("arcRecords", (pieces,arc)=>pieces.filter(p=>p.data.worldArcs.includes(arc)));
  eleventyConfig.addFilter("jurisdictionRecords", (pieces,name)=>pieces.filter(p=>p.data.worldJurisdictions.includes(name)));
  eleventyConfig.addFilter("siteOf", url => siteOfPath(url) || "framework");
  eleventyConfig.addFilter("take", (items,n)=>items.slice(0,n));
  eleventyConfig.addFilter("worldDateLabel", value=>{if(!value)return 'No published records';const [y,m]=value.split('.');return `Year ${Number(y)}, Month ${Number(m)}`;});
  eleventyConfig.addFilter("provisionAnchor", ref=>'s'+ref.slice(1).replace('.', '-').replaceAll('.',''));
  eleventyConfig.addFilter("recordById", (pieces,id)=>pieces.find(p=>p.data.worldId===id));
  eleventyConfig.addFilter("worldNewest", worldNewest);

  // Optional highlight views can exclude mundane records; latest feeds include them.
  eleventyConfig.addFilter("worldHighlights", pieces =>
    pieces.filter(piece => !piece.data.worldMundane));

  // Related State coverage follows explicit jurisdiction metadata.
  eleventyConfig.addFilter("stateFeed", (pieces,name)=>[...pieces].reverse().filter(p=>p.data.worldJurisdictions.includes(name)));
  // A record counts as the place's own routine filing: a State's record-system entry, or a Territory's routine NRS filing that names that Territory first.
  const feedIsLocal=(p,place,mode)=>mode==='territory' ? (p.data.worldKind==='nrs' && p.data.worldMundane===true && p.data.worldJurisdictions[0]===place) : Boolean(p.data.worldRecordSystem);
  eleventyConfig.addFilter("feedIsLocal", feedIsLocal);
  // Feed: newest first, but routine local filings never take more than `maxLocal` of the `limit` slots.
  eleventyConfig.addFilter("feedTop", (pieces,place,mode='state',limit=10,maxLocal=4)=>{let local=0;const out=[];for(const p of pieces){if(out.length>=limit)break;if(feedIsLocal(p,place,mode)){if(local>=maxLocal)continue;local++;}out.push(p);}return out;});
  eleventyConfig.addFilter("stateTestsFor", (entries,name)=>entries.filter(test=>test.state===String(name).toLowerCase()));
  eleventyConfig.addFilter("stateTestsForProvision", (entries,state,number)=>entries.filter(test=>test.state===String(state).toLowerCase() && test.displayProvision===String(number)));
  eleventyConfig.addFilter("stateTestDateLabel", value=>{const [year,month]=String(value).split('.');return `Year ${Number(year)}, Month ${Number(month)}`;});
  eleventyConfig.addFilter("stateConstitutionBody", renderStateConstitutionBody);
  eleventyConfig.addFilter("compactBody", renderCompactBody);
  eleventyConfig.addPassthroughCopy("State Constitutions/harren-state-constitution.md");
  eleventyConfig.addPassthroughCopy("State Constitutions/varek-state-constitution.md");
  eleventyConfig.addPassthroughCopy("State Constitutions/norvane-state-constitution.md");
  eleventyConfig.addPassthroughCopy("State Constitutions/kelvant-state-constitution.md");
  eleventyConfig.addPassthroughCopy("State Constitutions/rhovane-state-constitution.md");
  eleventyConfig.addPassthroughCopy("State Constitutions/corindal-state-constitution.md");
  eleventyConfig.addPassthroughCopy("State Constitutions/aldenmere-state-constitution.md");
  eleventyConfig.addPassthroughCopy("State Constitutions/caldenmere-state-constitution.md");
  eleventyConfig.addPassthroughCopy("State Constitutions/arvane-state-constitution.md");
  eleventyConfig.addPassthroughCopy("State Constitutions/orath-state-constitution.md");
  eleventyConfig.addPassthroughCopy("State Constitutions/merath-state-constitution.md");
  eleventyConfig.addPassthroughCopy("State Constitutions/selvane-state-constitution.md");

  // Assets Eleventy does not template — copy through untouched.
  // If any of these is missing from _site, every page that uses it 404s.
  const passthrough = [
    "site.css", "links.css", "republic.css", "nav.js", "glossary-pop.js", "glossary-pop.css", "site-search.js", "discovery.js", "related-rail.js", "ballot.js", "ballot.css", "map-data.js", "search-index.js", "sw.js",
    "favicon.ico", "favicon-32.png", "apple-touch-icon.png",
    "torenthia.css", "fonts/torenthia", "torenthia-favicon-32.png", "torenthia-apple-touch-icon.png", "torenthia-share.png",
    "verentum-four-founders-card.webp",
    "crossroads-engine.js", "korda-crossroads.json", "tier2-borders.json", "tier2-labels.json",
    "rhovane-flag.svg", "corindal-flag.svg", "aldenmere-flag.svg", "arvane-flag.svg",
    "orath-flag.svg", "merath-flag.svg",
    "test-crossroads.json",
    "Flag Options", "Previous Versions Constitution DOCX",
  ];
  passthrough.forEach(p => eleventyConfig.addPassthroughCopy(p));

  // Only rendered public pages and their runtime dependencies select library assets.
  // Keep legacy flattened image/PDF URLs and /logos/ URLs unchanged.
  eleventyConfig.ignores.add("docs/**");
  eleventyConfig.ignores.add("scripts/**");
  // Cold storage: source retained in-repo but omitted from the public build.
  eleventyConfig.ignores.add("survey.html");
  eleventyConfig.ignores.add("crossroads.html"); // Living Crossroads, in storage since 2026-11-29 (John)
  eleventyConfig.addWatchTarget("images/");
  eleventyConfig.addWatchTarget("logos/");
  eleventyConfig.addWatchTarget("pdf/");
  let assetMetadata = [];
  eleventyConfig.on("eleventy.before", () => { assetMetadata = []; });
  eleventyConfig.addCollection("publicAssetMetadata", api => {
    assetMetadata = api.getAll().filter(p => p.url).map(p => ({
      url: p.url,
      // Front matter is stripped from HTML. In particular worldImage must survive
      // even when a piece is outside the currently visible feed window.
      values: Object.entries(p.data)
        .filter(([key, value]) => /(?:image|asset|icon|poster)$/i.test(key) && typeof value === "string")
        .map(([, value]) => value)
    }));
    return [];
  });
  eleventyConfig.on("eleventy.after", ({ dir }) => {
    collect({ output: dir.output, metadata: assetMetadata });
  });
  eleventyConfig.addPassthroughCopy("*.txt");

  // ---- GLOSSARY AUTO-DEFINE ----------------------------------------------
  // There is no separate glossary page: definitions appear in place. This
  // transform wraps the FIRST occurrence of each glossary term on each page
  // (on the Constitution, the first in each Article) in a <span class="def">
  // with a gold underline. Hover previews it on desktop; tap or click opens it
  // (glossary-pop.js keeps the box fully on screen, as a bottom panel on
  // phones). Definitions live in _data/glossary.json; edit there once and
  // every page updates on the next build. Only uncommon terms belong there.
  //
  // Deliberately conservative about WHERE it will match:
  //   - never inside a tag (attributes, hrefs, class names)
  //   - never inside <a>, <script>, <style>, <code>, or an existing .def
  //   - never inside headings (h1-h4) or the page <title>
  //   - only terms with "autoMatch": true (label or any of its "aliases")
  //   - only the first occurrence per page (per Article on annotated.html)
  // Provision ↔ scenario ↔ quick sheet links, built from the same bridges the scenario pages show.
  let crossLinks;
  eleventyConfig.on('eleventy.before', () => { crossLinks = undefined; });
  const links = () => crossLinks ||= (() => {
    const library = loadScenarios();
    const curated = JSON.parse(fs.readFileSync('_data/scenarioBridges.json', 'utf8'));
    const reading = JSON.parse(fs.readFileSync('_data/reading.json', 'utf8'));
    return buildCrossLinks({entries: library.categories.flatMap(c => c.entries), bridges: library.bridges, curatedBridges: curated, reading});
  })();
  eleventyConfig.addTransform("crossLinks", function (content) {
    const input = (this.page.inputPath || "").replace(/^\.\//, "");
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    if (input === "annotated.html") return injectProvisionScenarios(content, links().provisions);
    if (/^quicksheet-[a-z0-9-]+\.html$/.test(input)) return injectSheetScenarios(content, links().sheets.get(input));
    return content;
  });

  eleventyConfig.addTransform("glossaryDefine", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    // State offices and majority denominators have their own definitions. Federal
    // popups must not reinterpret State prose or the State constitutional text.
    // Territorial Compact pages carry their own text and are likewise left unannotated.
    // The federal print page likewise contains only canonical text.
    if (/\/(?:constitution-print|state-constitution-[a-z]+|territory-[a-z]+-compact|torenthia-state-[a-z]+)\.html$/.test(this.page.inputPath || "")) return content;

    let glossary;
    try {
      glossary = JSON.parse(
        fs.readFileSync(path.join(process.cwd(), "_data/glossary.json"), "utf8")
      );
    } catch { return content; }

    const terms = Object.entries(glossary)
      .filter(([, v]) => v.autoMatch && v.popup)
      .flatMap(([slug, v]) => [v.label, ...(v.aliases || [])].map((text) => ({
        slug, text, label: v.label, popup: v.popup, ref: v.ref,
        cite: (v.citation || [])[0], notAfter: v.notAfter || [],
      })))
      // longest first, so "Acting Civic Consul" wins over "Civic Consul"
      .sort((a, b) => b.text.length - a.text.length);
    if (!terms.length) return content;

    // Split into segments we may touch and segments we must not.
    // Also block provision/term name labels — a heading shouldn't define itself.
    const BLOCKED = /<(script|style|code|a|h1|h2|h3|h4|title|button|label|select|option|summary|textarea)\b[^>]*>[\s\S]*?<\/\1>|<span class="(prov-name|prov-num|term-name|sccard-title|article-headline)"[^>]*>[\s\S]*?<\/span>|<div class="(prov-label|scenario-title|article-headline|qs-scope|qs-title)"[^>]*>[\s\S]*?<\/div>|<span class="def"[\s\S]*?<\/span>\s*<\/span>|<[^>]+>/gi;
    const used = new Set();
    const inserted = [];
    // On the Constitution, readers jump straight to an Article, so each
    // Article gets its own first occurrence.
    const PROVISION = /^<div class="provision" id="s(\d+)-/;
    let article = null;

    const pieces = [];
    let last = 0, m;
    while ((m = BLOCKED.exec(content)) !== null) {
      pieces.push({ text: content.slice(last, m.index), safe: true });
      pieces.push({ text: m[0], safe: false });
      last = m.index + m[0].length;
    }
    pieces.push({ text: content.slice(last), safe: true });

    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const escAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

    for (const piece of pieces) {
      if (!piece.safe) {
        const prov = PROVISION.exec(piece.text);
        if (prov && prov[1] !== article) { article = prov[1]; used.clear(); }
        continue;
      }
      // Text outside <body> (e.g. stray whitespace in <head>) is never prose.
      if (!piece.text.trim()) continue;
      for (const term of terms) {
        if (used.has(term.slug)) continue;
        // Acronyms (NRS, JMC) match case-sensitively; names match any case.
        const flags = /^[A-Z]{2,5}$/.test(term.text) ? "g" : "gi";
        const re = new RegExp(`(?<![\\w-])(${esc(term.text)})(?![\\w-])`, flags);
        // Some labels also name State-level bodies ("Aldenmere State Assembly").
        // Skip a match whose preceding word marks it as State or Territory level.
        const qualified = term.notAfter.length
          ? new RegExp(`\\b(?:${term.notAfter.map(esc).join("|")})\\s+$`, "i")
          : null;
        let done = false;
        piece.text = piece.text.replace(re, (match, _g, offset, whole) => {
          if (done) return match;
          if (qualified && qualified.test(whole.slice(0, offset))) return match;
          done = true;
          const ref = term.ref
            ? ` data-ref="/annotated.html#${escAttr(term.ref)}" data-cite="${escAttr(term.cite || "")}"`
            : "";
          // A placeholder for now, so later (shorter) terms never match inside
          // this term's definition text; swapped for the markup below.
          inserted.push(`<span class="def" tabindex="0" role="button" aria-expanded="false" data-term="${escAttr(term.label)}"${ref}>${match}` +
            `<span class="def-pop" role="tooltip">${escAttr(term.popup)}</span></span>`);
          return `\u0000${inserted.length - 1}\u0000`;
        });
        if (!done) continue;
        used.add(term.slug);
        piece.defined = true;
      }
    }
    if (!pieces.some((p) => p.defined)) return content;
    let out = pieces.map((p) => p.text).join("").replace(/\u0000(\d+)\u0000/g, (_, i) => inserted[+i]);
    if (!out.includes("glossary-pop.css")) {
      out = out.replace(/<\/head>/i, '<link rel="stylesheet" href="/glossary-pop.css"></head>');
    }
    if (!out.includes("glossary-pop.js")) {
      out = out.replace(/<\/body>(?![\s\S]*<\/body>)/i, '<script src="/glossary-pop.js" defer></script></body>');
    }
    return out;
  });

  // Name pop-ups for people of note, on World records, dossiers and profiles. Runs after the
  // glossary so a term's pop-up is never split; both share glossary-pop.js and its box.
  eleventyConfig.addTransform("personAnnotate", async function (content) {
    const input = (this.page.inputPath || "").replace(/^\.\//, "");
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    const profilePage = input === "torenthia-person.html";
    if (!(input.startsWith("torenthia/") || /^dossier-[a-z0-9-]+\.html$/.test(input) || profilePage)) return content;
    const { default: whoswho } = await import("./_data/whoswho.js");
    const self = profilePage ? (/torenthia-person-([a-z0-9-]+)\.html$/.exec(this.page.outputPath) || [])[1] : null;
    return annotatePeople(content, whoswho.profiles, self);
  });

  // Accessibility: Quick Sheets are visually designed like one-page infographics.
  // Preserve that layout while exposing the same hierarchy and sequence in the DOM.
  eleventyConfig.addTransform("quickSheetSemantics", function(content) {
    const input=this.page.inputPath || "";
    if(!/quicksheet-[^/]+\.html$/i.test(input)) return content;

    content=content
      .replace(/<a([^>]*class="[^"]*qs-download-btn[^"]*"[^>]*)>\s*Download PDF\s*<\/a>/gi,'<a$1 aria-label="Download PDF version. This page is the accessible HTML version.">Download PDF<span class="sr-only">; optional, this page contains the HTML version</span></a>')
      .replace(/<div class="qs-title">([\s\S]*?)<\/div>/gi,'<h1 class="qs-title">$1</h1>')
      .replace(/<div class="section-label">([\s\S]*?)<\/div>/gi,'<h2 class="section-label">$1</h2>')
      .replace(/<div class="facts-row">/gi,'<div class="facts-row" role="list">')
      .replace(/<div class="fact-pill">/gi,'<div class="fact-pill" role="listitem">')
      .replace(/<div class="cascade-row">/gi,'<div class="cascade-row" role="list" aria-label="Sequence">')
      .replace(/<div class="cas-step([^"]*)">/gi,'<div class="cas-step$1" role="listitem">')
      .replace(/<div class="abs-grid">/gi,'<div class="abs-grid" role="list">')
      .replace(/<div class="abs-card">/gi,'<div class="abs-card" role="listitem">')
      .replace(/<div class="tier-row">/gi,'<div class="tier-row" role="list">')
      .replace(/<div class="tier-card([^"]*)">/gi,'<div class="tier-card$1" role="listitem">')
      .replace(/<div class="floor-grid">/gi,'<div class="floor-grid" role="list">')
      .replace(/<div class="floor-card">/gi,'<div class="floor-card" role="listitem">')
      .replace(/<([a-z0-9]+) class="(cas-arrow|flow-arrow)"([^>]*)>/gi,'<$1 class="$2"$3 aria-hidden="true">');

    return content;
  });

  // Accessibility: NRS seals and watermarks repeat adjacent institutional text.
  // Keep the visual identity while avoiding duplicate announcements.
  eleventyConfig.addTransform("decorativeInstitutionalSeals", function(content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/<img\b(?=[^>]*\bclass="[^"]*\bnrs-seal\b)[^>]*>/gi, tag => {
      let out=tag.replace(/\s+alt="[^"]*"/i,' alt=""');
      if(!/\saria-hidden=/i.test(out)) out=out.replace(/>$/,' aria-hidden="true">');
      return out;
    });
  });

  // Accessibility: visual section labels in long-form World documents become
  // semantic headings without changing their existing classes or appearance.
  eleventyConfig.addTransform("longFormSemanticHeadings", function(content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    content = content.replace(/<div class="article-subhead">([\s\S]*?)<\/div>/gi, '<h2 class="article-subhead">$1</h2>');
    content = content.replace(/<div class="doc-section-label">([\s\S]*?)<\/div>/gi, '<h2 class="doc-section-label">$1</h2>');
    return content;
  });

  // Accessibility: metadata tables use their first cell as a row label.
  // Convert those labels to semantic row headers at build time across all NRS/public documents.
  eleventyConfig.addTransform("metadataTableRowHeaders", function(content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/(<table\b[^>]*class="[^"]*meta-table[^"]*"[^>]*>[\s\S]*?<\/table>)/gi, table => {
      let upgraded=table.replace(/<tr>([\s\S]*?)<td>([\s\S]*?)<\/td>/gi, '<tr>$1<th scope="row">$2</th>');
      if(!/<caption\b/i.test(upgraded)) upgraded=upgraded.replace(/(<table\b[^>]*>)/i,'$1<caption class="sr-only">Document metadata</caption>');
      return upgraded;
    });
  });

  // Eleventy defaults to "pretty" permalinks (page.html -> page/index.html), which would
  // break vercel.json's /(.*) -> /$1.html route on EVERY page. Force output filenames to
  // mirror the source exactly.
  eleventyConfig.addGlobalData("permalink", () => (data) => {
    const stem = data.page.filePathStem;
    // Published Torenthia records may live in source subdirectories, but their
    // historical public URLs remain rooted at /torenthia-*.html.
    if (/^\/torenthia\/(?:nrs|news|court|dispatches)\/torenthia-(?:(?:news|nrs|sc)-\d+|dispatch[^/]*)$/.test(stem))
      return `/${stem.split('/').at(-1)}.html`;
    return `${stem}.html`;
  });

  // ---- TORENTHIA'S OWN LOOK (lib/torenthia-look.mjs) -------------------------
  // Torenthia pages get their own stylesheet, self-hosted type and the flag as their icon,
  // in every build mode. Framework pages are untouched.
  const lookOut = path.resolve(process.env.SITE_OUT || "_site");
  eleventyConfig.addTransform("torenthiaLook", function (content) {
    const out = this.page.outputPath || "";
    if (!out.endsWith(".html")) return content;
    const rel = path.relative(lookOut, path.resolve(out)).split(path.sep).join("/");
    return siteOfPath(rel) === "torenthia" ? torenthiaHead(content) : content;
  });

  // Canonical address, description and link-preview tags for every page (lib/site-head.mjs).
  const blurbs=new Map();
  const blurbOf=(input)=>{ if(!blurbs.has(input)){ let b; try{ b=matter(fs.readFileSync(input,'utf8')).data.worldBlurb; }catch{} blurbs.set(input,b); } return blurbs.get(input); };
  eleventyConfig.on('eleventy.before', () => blurbs.clear());
  eleventyConfig.addFilter("rssItems", rssItems);
  eleventyConfig.addTransform("siteHead", function (content) {
    const out = this.page.outputPath || "";
    if (!out.endsWith(".html")) return content;
    const rel = path.relative(lookOut, path.resolve(out)).split(path.sep).join("/");
    return siteHead(content, rel, { blurb: blurbOf(this.page.inputPath) });
  });

  // ---- SISTER SITES (docs/torenthia/SISTER-SITE-PLAN.md, phase 2) ----------
  // With SITE unset the build is the single site and nothing below runs. With
  // SITE=framework or SITE=torenthia the build keeps only that site's pages, sends
  // every cross-site link to the other site's address, and writes a sitemap.
  const site = currentSite();
  if (site) {
    eleventyConfig.addTransform("siteLinks", function (content) {
      if (!(this.page.outputPath || "").endsWith(".html")) return content;
      return rewriteHtmlLinks(content, site.id);
    });
    eleventyConfig.on("eleventy.after", ({ dir, results }) => {
      const out = path.resolve(dir.output);
      pruneOtherSite(fs, path, out, results.map(r => r.outputPath).filter(Boolean), site);
      const pages = [];
      const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
        const full = path.join(d, e.name);
        if (e.isDirectory()) walk(full);
        else if (e.name.endsWith(".html") && siteOfPath(path.relative(out, full).split(path.sep).join("/")) === site.id && e.name !== "404.html")
          pages.push(path.relative(out, full).split(path.sep).join("/"));
      });
      walk(out);
      fs.writeFileSync(path.join(out, "sitemap.xml"), sitemapXml(site, pages));
      fs.writeFileSync(path.join(out, "robots.txt"), robotsTxt(site));
    });
  }

  return {
    dir: { input: ".", output: process.env.SITE_OUT || "_site", includes: "_includes", data: "_data" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: false,   // do NOT template the .md docs in the repo
    templateFormats: ["html"],       // ONLY html — .md arc docs stay untouched
  };
}
