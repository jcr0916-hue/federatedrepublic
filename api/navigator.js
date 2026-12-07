// Vercel Serverless Function: Constitution Navigator
// Node.js format — compatible with all Vercel project types

const path = require('path');
const { anthropicMessage, gatewayMessage, gatewayToken } = require('./_ai-transport.js');
const MODEL = process.env.AI_MODEL_NAVIGATOR || 'anthropic/claude-sonnet-5';
const SHADOW_MODEL = process.env.AI_MODEL_NAVIGATOR_SHADOW || 'anthropic/claude-haiku-4.5';
const SHADOW_ENABLED = process.env.AI_NAVIGATOR_SHADOW_ENABLED === '1';

const { expandQuery, rankProvisions, retrievalGate, retrievalSufficiency, explicitSectionRefs, uniqueTitleMatch, contextualSectionRefs } = require('./_navigator-core.js');
const { topicMatch } = require('./_navigator-topics.js');
const { annotatedHref, resourceBundle } = require('./_navigator-resources.js');
const { buildNavigatorContextPacket } = require('./_navigator-context.js');
const { navigatorMetric } = require('./_navigator-metrics.js');

const SCENARIOS = [
  {title:'The First Twelve Years',file:'scenario-the-first-twelve-years.html',kw:['transition','ratification','day zero','article xix','merger','founding','caretaker','predecessor','union','§19.1','§19.2','§19.3','§19.5','§19.6','§19.9']},
  {title:'The First War',file:'scenario-the-first-war.html',kw:['transition','invasion','war','defense','caretaker','military','state forces','handoff','article xix','§19.3.a','§14.1','§14.5','§2.2']},
  {title:'Ordinary Law',file:'scenario-ordinary.html',kw:['assembly','budget','bill','formation','nrs','ordinary']},
  {title:'The Stalemate',file:'scenario-coordination-failure.html',kw:['lc','cc','domain','domain dispute','conflict','coordination','dual executive','council of ministers','cyberattack','grid','suspended']},
  {title:'The Alliance Clause',file:'scenario-alliance-clause.html',kw:['military','treaty','lc','deploy','alliance','defense','foreign']},
  {title:'The Decapitation',file:'scenario-decapitation.html',kw:['decapitation','continuity','state emergency council','emergency designee','succession','strike','attack','reversion','2.9.a','15.7.a','7.15']},
  {title:'The Recall',file:'scenario-the-recall.html',kw:['recall','removal','legat consul','referendum','participation','turnout','2.13','abuse of office']},
  {title:'The Other Veto',file:'scenario-the-other-veto.html',kw:['security veto','legat veto','intelligence','override','2.3.a','veto','lapse']},
  {title:'The Flood',file:'scenario-the-flood.html',kw:['flood','natural disaster','domestic emergency','cross-domain assistance','operational lead','postpone','postponement','2.14.b','7.2.a']},
  {title:'Lawful at Home',file:'scenario-lawful-at-home.html',kw:['lawful elsewhere','another state','cross-border','judgment recognition','double jeopardy','1.14.a','4.6','prosecution']},
  {title:'The Sealed Trial',file:'scenario-the-sealed-trial.html',kw:['public trial','closed trial','secret evidence','classified evidence','retroactive','espionage','fair trial','1.11','1.12','1.13']},
  {title:'The Twenty-Four Hours',file:'scenario-the-twenty-four-hours.html',kw:['incapacity','council of ministers','restoration','succession','declination','acting','unable','2.16','executive incapacity','ministers']},
  {title:'The Objection',file:'scenario-the-objection.html',kw:['reconsideration','fiscal','objection','cc','budget','assembly']},
  {title:'The Direction',file:'scenario-the-direction.html',kw:['direction','cc','prosecution','solicitor','written']},
  {title:'The Finality Act',file:'scenario-finality-act.html',kw:['judicial','review','strip','immigration','court']},
  {title:'The Critical Finding',file:'scenario-critical-finding.html',kw:['lm','legislative monitor','critical','finding','fiscal','revenue','suspension','monitor removal','disclosure','9.7.a']},
  {title:'The Deadlock',file:'scenario-deadlock.html',kw:['monitor','appointment','speaker','deadlock','lottery']},
  {title:'The Suspension',file:'scenario-the-suspension.html',kw:['removal','monitor','suspension','referendum','independence']},
  {title:'The Redaction',file:'scenario-the-redaction.html',kw:['classification','declassification','redaction','secrecy','petition']},
  {title:'The Severed Clause',file:'scenario-the-severed-clause.html',kw:['initiative','direct democracy','referendum','severability','judicial review']},
  {title:'The Formation',file:'scenario-the-formation.html',kw:['formation','civic consul','assembly','cascade','snap election']},
  {title:'The Second Declaration',file:'scenario-second-declaration.html',kw:['emergency','declaration','extension']},
  {title:'The Automatic Floor',file:'scenario-automatic-floor.html',kw:['budget','automatic','floor','appropriation']},
  {title:'The Void Exception',file:'scenario-void-exception.html',kw:['amendment','entrenchment','void','unconstitutional']},
  {title:'The Order',file:'scenario-the-order.html',kw:['military','order','refusal','lawful','soldier']},
  {title:'The Organized Third',file:'scenario-organized-third.html',kw:['citizen','referendum','petition','organized']},
  {title:'The Second Path',file:'scenario-the-second-path.html',kw:['initiative','citizen','referendum','assembly','appropriation','matching fund','§13.2']},
  {title:'The Harder Ballot',file:'scenario-harder-ballot.html',kw:['voting','state','nvs','access','residency','ballot']},
  {title:'The Long Count',file:'scenario-long-count.html',kw:['election','count','certification','nvs','results','elections panel']},
  {title:'The Recalled Senator',file:'scenario-recalled-senator.html',kw:['senator','recall','state','senate']},
  {title:'The Map',file:'scenario-the-map.html',kw:['redistricting','district','map','lm','compactness','elections']},
  {title:'The Sponsoring State',file:'scenario-sponsoring-state.html',kw:['immigration','sponsorship','state','resident','vested','national origin','sponsorship denial','6.1','6.2']},
  {title:'The Audit',file:'scenario-the-audit.html',kw:['statehood','territory','audit','three monitors','transfer','inaction','senate','15.2.a']},
  {title:'The Petition',file:'scenario-the-petition.html',kw:['voluntary devolution','state','territory','petition','referendum','devolution']},
  {title:'The Sixty Percent',file:'scenario-the-sixty-percent.html',kw:['national trust','land','amendment','referendum','supermajority','sixty']},
  {title:'The Third Strike',file:'scenario-the-third-strike.html',kw:['provisional','audit failure','state','statehood','devolution','three','strike','restoration','senate seats','15.1.a']},
  {title:'The Administrator',file:'scenario-the-administrator.html',kw:['election','state','nvs','compliance','elections panel','§11.3','administrator']},
  {title:'The Return',file:'scenario-the-return.html',kw:['immigration','return','resident','re-entry','discrimination']},
  {title:'The Classification',file:'scenario-the-classification.html',kw:['classification','secrecy','nrs','void','em','audit','transparency']},
  {title:'The Ledger',file:'scenario-the-ledger.html',kw:['electoral finance','contribution','disclosure','corporate','campaign','elections panel','straw donor']},
  {title:'The Contraction',file:'scenario-the-contraction.html',kw:['endowment','monetary authority','ma','revenue','social state','recession','backstop']},
  {title:'The Waiver',file:'scenario-the-waiver.html',kw:['consular','election','rcv','waiver','state plurality','60','runoff']},
  {title:'The Unremovable',file:'scenario-the-unremovable.html',kw:['removal order','detention','asylum','refoulement','stateless','security','judicial review']},
  {title:'The Changed Mission',file:'scenario-the-second-renewal.html',kw:['military','authorization','renewal','transition','reconstruction','withdrawal','senate']},
  {title:'The Unpopular War',file:'scenario-the-unpopular-war.html',kw:['war','unpopular','war powers','defensive','imminent','alert posture','preemptive','strike','interdiction','referendum','repeal','state forces','classification','2.2','14.2','14.5','13.1']},
  {title:'The Declared War',file:'scenario-the-declared-war.html',kw:['declaration of war','declare war','declared war','long war','named adversary','crimes against humanity','non-ally','friendly nation','islands','lapse','terminate','senate','internment','treaty ally','14.2.a','14.1','2.2']},
  {title:'The Coalition',file:'scenario-the-coalition.html',kw:['no confidence','constructive','removal','civic consul','successor','majority','accountability','§2.6','§2.6.a']},
  {title:'The Formula',file:'scenario-the-formula.html',kw:['fiscal equalization','em','fiscal capacity','social state','90 days','§12.6','§12.1','monetary authority']},
  {title:'The Graduation',file:'scenario-the-graduation.html',kw:['voting','residency','nvs','student','ordinary','franchise','§1.8','§11.2','ballot']},
  {title:'The Holdout',file:'scenario-the-holdout.html',kw:['sc nomination','senate','refuses vote','rejection','first nomination','judicial pool','day 120','judicial','confirmation','§4.4','holdout']},
  {title:'The Prior Claim',file:'scenario-the-prior-claim.html',kw:['indigenous','prior sovereignty','compact','federal mandate','state','§16.1','§16.2','§15.7','§4.5']},
  {title:'The Departure',file:'scenario-the-departure.html',kw:['indigenous','associated community','independence','sovereign','withdrawal','§20.4','exit','citizenship']},
  {title:'The Founding Choice',file:'scenario-the-founding-choice.html',kw:['indigenous','status election','associated community','territory','§16.2','founding','inducement','sovereignty']},
  {title:'The Referendum',file:'scenario-the-referendum.html',kw:['independence','referendum','three stages','national vote','state','elections panel','nrs','§15.9']},
  {title:'The Vote',file:'scenario-the-vote.html',kw:['suspensive veto','cc','tabled','senate','2/3','override','bill lapses','§2.7','§2.6']},
  {title:'The Three Recusals',file:'scenario-the-three-recusals.html',kw:['conflict of interest','recusal','financial disclosure','ethics','monitor general','procurement','§7.10','§9.9.a','§7.13','§9.9','voidable','gift']},
];

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

let cachedProvisions = null;

async function getProvisions() {
  if (cachedProvisions) return cachedProvisions;
  const data = require('../constitution_data.json');
  cachedProvisions = data.flatMap(a => a.provisions);
  return cachedProvisions;
}

function topScenarios(terms, n = 2) {
  return SCENARIOS
    .map(s => ({ s, score: s.kw.reduce((acc, kw) => acc + (terms.some(t => kw.includes(t) || t.includes(kw)) ? 1 : 0), 0) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map(x => ({ title: x.s.title, file: x.s.file }));
}

function provisionView(provision, extra = {}) {
  return {
    num: provision.num,
    name: provision.name,
    href: annotatedHref(provision.num),
    ...extra,
  };
}

function guideFallback(question, matched, scenarios, reason) {
  const nearest = matched.slice(0, 3);
  const names = nearest.map(p => `${p.num} — ${p.name}`);
  const topic = names.length
    ? `The closest constitutional material I found is ${names.join('; ')}.`
    : 'I could not identify a controlling constitutional provision from the wording alone.';
  const next = names.length
    ? 'Those provisions and the related resources below are the best place to continue; if you want a more definite answer, ask about the relationship, event, or decision you want to test.'
    : 'The Annotated Constitution is the best place to browse by office, right, or process, and you can rephrase the question around the specific relationship or event you want to test.';
  return {
    summary: `${topic} ${next}`,
    provisions: nearest.map(p => provisionView(p)),
    scenarios,
    resources: resourceBundle(nearest, scenarios),
    retrieval: { sufficient: false, reason },
    answerState: names.length ? 'guided' : 'resource-only',
  };
}

module.exports = async (req, res) => {
  Object.entries(CORS).forEach(([k, v]) => res.setHeader(k, v));

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

  const { question } = req.body || {};
  if (!question || !question.trim()) return res.status(400).json({ error: 'Question required' });

  try {
    const provisions = await getProvisions();
    const terms = expandQuery(question);
    const lexicalRanked = rankProvisions(provisions, terms, 5);
    const contextualRefs = contextualSectionRefs(question);
    const byNum = new Map(provisions.map(p => [p.num, p]));
    const contextualRanked = contextualRefs
      .map((num, index) => byNum.get(num) ? ({ provision: byNum.get(num), score: 100 - index, via: 'context' }) : null)
      .filter(Boolean);
    const contextualNums = new Set(contextualRanked.map(x => x.provision.num));
    const ranked = [...contextualRanked, ...lexicalRanked.filter(x => !contextualNums.has(x.provision.num))].slice(0, 5);
    const matched = ranked.map(x => x.provision);
    const gate = retrievalGate(question, ranked);
    let scenarios = topScenarios(terms, 2);
    if (contextualRefs.length && !scenarios.some(s => s.file === 'scenario-coordination-failure.html')) {
      scenarios = [{ title:'The Stalemate', file:'scenario-coordination-failure.html', relevance:'Tests cross-domain disagreement between the two executives.' }, ...scenarios].slice(0, 2);
    }

    const topic = topicMatch(question);
    if (topic) {
      const topicProvisions = topic.sections
        .map(([num, relevance]) => {
          const provision = provisions.find(p => p.num === num);
          return provision ? { provision, relevance } : null;
        })
        .filter(Boolean);

      if (topicProvisions.length !== topic.sections.length) {
        throw new Error(`Navigator topic registry references missing provision(s): ${topic.id}`);
      }

      console.info('[navigator-deterministic]', {
        gateStatus: 'TOPIC_REGISTRY',
        topic: topic.id,
        sections: topicProvisions.map(x => x.provision.num),
      });

      const topicViews = topicProvisions.map(({ provision, relevance }) =>
        provisionView(provision, { relevance })
      );
      const resources = resourceBundle(topicProvisions, scenarios);
      navigatorMetric({
        route:'deterministic-topic',
        aiCalls:0,
        answerState:'full',
        gateStatus:'TOPIC_REGISTRY',
        matchedCount:topicProvisions.length,
        resourceCount:resources.length,
      });
      return res.status(200).json({
        summary: topic.answer,
        provisions: topicViews,
        scenarios,
        resources,
        answerState: 'full',
      });
    }

    // Deterministic title matching is independent of fuzzy retrieval, so it must
    // run before the no-match fallback.
    const titleMatch = uniqueTitleMatch(question, provisions);
    if (titleMatch) {
      console.info('[navigator-deterministic]', {
        gateStatus: 'TIER_A_TITLE',
        gateReason: 'UNIQUE_FULL_PROVISION_TITLE',
        section: titleMatch.num,
      });

      const resources = resourceBundle([{ provision:titleMatch, relevance:'Read the exact provision in the Annotated Constitution.' }], scenarios);
      navigatorMetric({
        route:'deterministic-title',
        aiCalls:0,
        answerState:'full',
        gateStatus:'TIER_A_TITLE',
        gateReason:'UNIQUE_FULL_PROVISION_TITLE',
        matchedCount:1,
        resourceCount:resources.length,
      });
      return res.status(200).json({
        summary: `Direct provision lookup: ${titleMatch.num} — ${titleMatch.name}. The constitutional text is reproduced verbatim below; no AI paraphrase was used.`,
        provisions: [provisionView(titleMatch, {
          relevance: 'Unique provision title matched',
          text: titleMatch.text,
          verbatim: true,
        })],
        scenarios,
        resources,
        answerState: 'full',
      });
    }

    if (matched.length === 0) {
      const resources = [
        { kind:'general', title:'Annotated Constitution', href:'annotated.html', note:'Browse the Constitution by article and provision.' },
        { kind:'general', title:'Scenarios', href:'scenarios.html', note:'See constitutional mechanisms tested in concrete situations.' },
      ];
      navigatorMetric({
        route:'resource-only',
        aiCalls:0,
        answerState:'resource-only',
        gateStatus:gate.status,
        gateReason:gate.reason,
        resourceCount:resources.length,
      });
      return res.status(200).json({
        summary: 'I cannot identify a controlling constitutional provision from the wording alone. The Annotated Constitution is the best place to browse by office, right, or process; if you rephrase around the relationship, event, or decision you want to test, Navigator can usually narrow it further.',
        provisions: [],
        scenarios: [],
        resources,
        answerState: 'resource-only',
      });
    }

    // Deterministic Tier A: an explicit single-section lookup needs no model.
    // Return the controlling constitutional text verbatim. Cross-provision,
    // interpretive, and unanchored questions continue to the model path below.
    if (gate.status === 'TIER_A_CANDIDATE' && gate.reason === 'EXPLICIT_SINGLE_SECTION') {
      const refs = explicitSectionRefs(question);
      const controlling = refs.length === 1
        ? provisions.find(p => p.num === refs[0])
        : null;

      if (controlling) {
        console.info('[navigator-deterministic]', {
          gateStatus: gate.status,
          gateReason: gate.reason,
          section: controlling.num,
        });

        const resources = resourceBundle([{ provision:controlling, relevance:'Read the exact provision in the Annotated Constitution.' }], scenarios);
        navigatorMetric({
          route:'deterministic-section',
          aiCalls:0,
          answerState:'full',
          gateStatus:gate.status,
          gateReason:gate.reason,
          matchedCount:1,
          resourceCount:resources.length,
        });
        return res.status(200).json({
          summary: `Direct section lookup: ${controlling.num} — ${controlling.name}. The constitutional text is reproduced verbatim below; no AI paraphrase was used.`,
          provisions: [provisionView(controlling, {
            relevance: 'Exact section requested',
            text: controlling.text,
            verbatim: true,
          })],
          scenarios,
          resources,
          answerState: 'full',
        });
      }
    }

    const sufficiency = contextualRefs.length
      ? { sufficient:true, reason:'VERIFIED_CONTEXT_PACKET', coverage:1 }
      : retrievalSufficiency(question, ranked);
    if (!sufficiency.sufficient) {
      console.info('[navigator-retrieval]', {
        sufficient: false,
        reason: sufficiency.reason,
        coverage: sufficiency.coverage,
        matched: matched.map(p => p.num),
      });
      const fallback = guideFallback(question, matched, scenarios, sufficiency.reason);
      navigatorMetric({
        route:'guided-fallback',
        aiCalls:0,
        answerState:fallback.answerState,
        gateStatus:gate.status,
        gateReason:gate.reason,
        retrievalReason:sufficiency.reason,
        matchedCount:matched.length,
        resourceCount:fallback.resources.length,
      });
      return res.status(200).json(fallback);
    }

    const contextPacket = buildNavigatorContextPacket(question, ranked, provisions);
    const provisionContext = contextPacket.packet;

    const envTag = `env:${process.env.VERCEL_ENV || 'local'}`;
    const synthesisStartedAt = Date.now();
    const primaryPromise = anthropicMessage({
      model: MODEL,
      max_tokens: 600,
      temperature: 0,
      system: `You are a plain language guide to the Federated Republic constitution. The application has already performed retrieval and assembled a verified SOURCE PACKET. Answer the user's question in the first sentence. Use only the supplied packet. Answer fully where the supplied text establishes the answer. If it establishes only part of the answer, answer that part and state clearly what the Constitution does not establish. If the user asks why a structure exists or asks for design rationale, distinguish what the constitutional text establishes from any motive or rationale it does not state; do not invent an authorial purpose. Do not add any unstated power, procedure, deadline, remedy, exception, historical fact, reconciliation, or mechanism for changing or avoiding a constitutional rule. Do not infer that a rule can be altered only by amendment, repeal, reassignment, statute, or any other mechanism unless the supplied provisions expressly state that. Preserve material qualifiers, thresholds, conditions, and distinctions. After answering directly, include every material consequence, exception, continuation rule, and fallback from the supplied provisions that is necessary to answer the question; do not omit a directly relevant downstream consequence merely for brevity. Where multiple supplied provisions govern different stages or mechanisms, distinguish them clearly. Treat PRIMARY provisions as the retrieval layer's best evidence; RELATED provisions expose structural siblings or explicit dependencies but are not automatically controlling. Do not create a general rule or remedy by stitching together separate provisions merely because they appear in the same packet. Only state a cross-provision consequence when the text itself establishes the connection or the connection follows directly without adding a new rule. Never transfer a trigger, deadline, fallback, override, funding rule, or consequence from one provision to another just because the mechanisms look similar or appear in the same Article. Never collapse different stages or different failure outcomes into one rule; preserve each stage's own consequence and any cooldown or reinitiation condition. Treat terms such as failed, rejected, void, lapsed, withdrawn, and not acted on as distinct outcomes unless the text expressly equates them. Do not assume process symmetry: a restriction stated for one actor or mechanism does not automatically bind another actor or mechanism. Do not invent a more specific factual scenario than the user supplied merely because another provision in the packet could apply to that hypothetical; answer the stated question and only introduce a specific scenario when the user names it or the constitutional text directly makes it part of the rule. If the user's wording is broader than the text's trigger — for example 'block,' 'delay,' or 'fail' — qualify the answer to the exact supported scenario rather than answering the broader category. Before saying the packet provides no rule, no limit, or only one outcome, check every supplied provision for a narrower explicit rule that directly bears on the question. If the packet does not establish a requested fact or reconciliation, say so. Write 3-4 concise sentences as needed, and always complete the final sentence. Plain text only — no headings, bullets, or formatting.`,
      messages: [{ role: 'user', content: provisionContext }],
      tags: ['feature:navigator', 'role:primary', envTag],
    });

    const shadowPromise = SHADOW_ENABLED && gatewayToken()
      ? gatewayMessage({
          model: SHADOW_MODEL,
          max_tokens: 260,
          system: `You are a bounded constitutional QA evaluator. Use only the supplied provisions. Return ONLY valid JSON with keys: status, answer, sources. status must be ANSWER, ESCALATE, or NOT_ESTABLISHED. Use ANSWER only if the question can be answered directly from the supplied text without adding any unstated procedure, deadline, remedy, authority, or factual assumption. Use ESCALATE if multiple provisions must be reconciled, the text is ambiguous, or interpretation beyond explicit text is required. Use NOT_ESTABLISHED if the supplied text does not establish the requested fact. sources must contain only section numbers present in the supplied packet.`,
          messages: [{ role: 'user', content: `Deterministic gate: ${gate.status} / ${gate.reason}\n\n${provisionContext}` }],
          tags: ['feature:navigator', 'role:shadow', envTag],
        }).catch(error => ({ error }))
      : Promise.resolve(null);

    const [{ response: upstream, route, model }, shadowResult] = await Promise.all([
      primaryPromise,
      shadowPromise,
    ]);

    if (!upstream.ok) {
      const detail = await upstream.text().catch(() => '');
      return res.status(502).json({ error: 'Upstream error', detail: detail.slice(0, 200) });
    }

    console.info('[navigator-ai]', { route, model, gateStatus: gate.status, gateReason: gate.reason, retrievalReason: sufficiency.reason, retrievalCoverage: sufficiency.coverage, matched: matched.map(p => p.num) });

    if (shadowResult?.response) {
      try {
        if (shadowResult.response.ok) {
          const shadowData = await shadowResult.response.json();
          const raw = (shadowData.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
          const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
          const validStatus = ['ANSWER','ESCALATE','NOT_ESTABLISHED'].includes(parsed.status) ? parsed.status : 'INVALID';
          const available = new Set(matched.map(p => p.num));
          const sources = Array.isArray(parsed.sources) ? parsed.sources.filter(s => available.has(s)) : [];
          console.info('[navigator-shadow]', {
            shadowModel: shadowResult.model,
            deterministicGate: gate.status,
            deterministicReason: gate.reason,
            shadowStatus: validStatus,
            shadowSources: sources,
            invalidSourceCount: Array.isArray(parsed.sources) ? parsed.sources.length - sources.length : 0,
          });
        } else {
          console.warn('[navigator-shadow]', { shadowModel: shadowResult.model, status: shadowResult.response.status, error: 'upstream-non-ok' });
        }
      } catch {
        console.warn('[navigator-shadow]', { shadowModel: shadowResult.model, error: 'parse-or-request-failure' });
      }
    } else if (shadowResult?.error) {
      console.warn('[navigator-shadow]', { shadowModel: SHADOW_MODEL, error: 'request-failure' });
    }

    let data = await upstream.json();
    let summary = data.content?.[0]?.text?.trim() || '';
    let completionRetried = false;
    const usageTotals = {
      inputTokens: Number(data.usage?.input_tokens || 0),
      outputTokens: Number(data.usage?.output_tokens || 0),
    };

    if (data.stop_reason === 'max_tokens') {
      completionRetried = true;
      const retry = await anthropicMessage({
        model: MODEL,
        max_tokens: 900,
        temperature: 0,
        system: `You are a plain language guide to the Federated Republic constitution. The application has already performed retrieval and assembled a verified SOURCE PACKET. Use only the supplied packet. Do not invent or synthesize a rule that the text does not establish. Preserve material qualifiers, thresholds, exceptions, continuation rules, and fallbacks. Do not create a general rule or remedy by stitching together separate provisions merely because they appear in the packet. Never transfer a trigger, deadline, fallback, override, or consequence from one provision to another just because the mechanisms look similar. Before saying the packet provides no rule, no limit, or only one outcome, check every supplied provision for a narrower explicit rule that directly bears on the question. If the packet does not establish the requested fact or reconciliation, say so. Rewrite the full answer from the beginning in 3-4 concise sentences and complete the final sentence. Plain text only.`,
        messages: [{ role:'user', content: provisionContext }],
        tags: ['feature:navigator', 'role:completion-retry', envTag],
      });
      if (retry.response.ok) {
        data = await retry.response.json();
        usageTotals.inputTokens += Number(data.usage?.input_tokens || 0);
        usageTotals.outputTokens += Number(data.usage?.output_tokens || 0);
        summary = data.content?.[0]?.text?.trim() || summary;
        console.info('[navigator-ai-retry]', { route:retry.route, model:retry.model, reason:'max_tokens' });
      }
    }

    const resources = resourceBundle(matched, scenarios);
    navigatorMetric({
      route:'sonnet-synthesis',
      aiCalls:(SHADOW_ENABLED && gatewayToken() ? 2 : 1) + (completionRetried ? 1 : 0),
      answerState:'full',
      gateStatus:gate.status,
      gateReason:gate.reason,
      retrievalReason:sufficiency.reason,
      matchedCount:matched.length,
      resourceCount:resources.length,
      packetChars:provisionContext.length,
      packetPrimaryCount:contextPacket.primary.length,
      packetRelatedCount:contextPacket.related.length,
      shadowEnabled:SHADOW_ENABLED && Boolean(gatewayToken()),
      durationMs:Date.now() - synthesisStartedAt,
      inputTokens:usageTotals.inputTokens,
      outputTokens:usageTotals.outputTokens,
      completionRetried,
    });

    return res.status(200).json({
      summary,
      provisions: matched.map(p => provisionView(p)),
      scenarios,
      resources,
      answerState: 'full',
    });

  } catch (err) {
    return res.status(502).json({ error: 'Error', detail: String(err) });
  }
};
