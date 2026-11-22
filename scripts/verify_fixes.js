const fs = require('fs');
const path = require('path');

// 1. Language Detector Logic
function detectLanguage(text, preferredLanguage) {
  if (!text || text.trim().length === 0) {
    return preferredLanguage || 'english';
  }
  const trimmed = text.trim();
  const arabicScriptRegex = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g;
  const arabicMatches = trimmed.match(arabicScriptRegex);
  if (arabicMatches && arabicMatches.length > 0) {
    return 'urdu';
  }

  const lower = trimmed.toLowerCase();

  const explicitUrduRequests = [
    /\b(in\s+urdu|with\s+urdu|urdu\s+mein|urdu\s+me|urdu\s+tarjuma|urdu\s+translation|to\s+urdu|for\s+urdu)\b/i,
    /\b(pura\s+khutba|poora\s+khutba|mukammal\s+khutba|khutba\s+share|share\s+kro|share\s+karo|batao|bataiye|batayein|sunao|dikhao|bhejo|parhao|parhein)\b/i
  ];
  if (explicitUrduRequests.some((p) => p.test(lower))) {
    return 'urdu';
  }

  const explicitEnglishRequests = [
    /\b(in\s+english|with\s+english|english\s+translation|to\s+english)\b/i
  ];
  if (explicitEnglishRequests.some((p) => p.test(lower))) {
    return 'english';
  }

  const englishPatterns = [
    /\bwhat\b/, /\bhow\b/, /\bwhy\b/, /\bexplain\b/, /\bwho\b/, /\bwhich\b/,
    /\bdescribe\b/, /\btell\b/, /\bwhere\b/, /\bwhen\b/, /\bprinciples\b/,
    /\bgovernance\b/, /\bjustice\b/, /\bcharacter\b/, /\bwisdom\b/
  ];
  if (englishPatterns.some((pattern) => pattern.test(lower))) {
    return 'english';
  }

  const distinctUrduPhrases = [
    /\bke bare mein\b/, /\bki fazilat\b/, /\bka matlab\b/, /\bkya hai\b/, /\bkya hain\b/,
    /\bkaise hai\b/, /\bkyun hai\b/, /\bbatao\b/, /\bbataiye\b/, /\bbatayein\b/,
    /\bfarmaya\b/, /\bfarmate\b/, /\bhai\b/, /\bhain\b/, /\bkaro\b/, /\bkro\b/
  ];
  if (distinctUrduPhrases.some((pattern) => pattern.test(lower))) {
    return 'urdu';
  }

  if (preferredLanguage) {
    return preferredLanguage;
  }

  return 'english';
}

// 2. Intent Detection Logic
function detectUserIntent(query) {
  const q = query.toLowerCase().trim();

  const isAffirmative =
    /^(yes|yeah|sure|yep|yup|ok|okay|please|yes please|read|show|read completely|show full|show full text|full text|read full|complete)$/i.test(q) ||
    /^(جی ہاں|ہاں|جی|مکمل پڑھائیں|مکمل متن|پورا پڑھائیں|دکھائیں|جی ضرور|ہاں جی)$/.test(q);

  if (isAffirmative) {
    return 'full_text';
  }

  if (
    /\b(full|complete|entire|unabridged|whole text|read full|read completely|content|text of|what was the content|show me the content|what is the content|what was written|read the letter|read the sermon)\b/i.test(q) ||
    /\b(pura|poora|mukammal|share\s*kro|share\s*karo|dikhao|sunao|translation|tarjuma|urdu\s*translation|with\s*urdu|show\s*me\s*with)\b/i.test(q) ||
    /مکمل|پورا|تمام متن|متن|کیا لکھا ہے|ترجمہ/i.test(q)
  ) {
    return 'full_text';
  }

  if (
    /\b(name of|what is the name|tell me only name|only name|just name|only the name|just the title|give me the name|name the|which sermon is|which letter is|what is it called)\b/i.test(q) ||
    /^name\b/i.test(q) ||
    /نام کیا ہے|صرف نام|نام بتائیں|کونسا خطبہ|خطبے کا نام/i.test(q)
  ) {
    return 'name_only';
  }

  if (
    /\b(tell me about|what is|what was|overview of|summarize|summary of|explain|meaning of)\b/i.test(q) ||
    /کے بارے میں بتائیں|خلاصہ|کیا ہے|وضاحت فرمائیں/i.test(q)
  ) {
    return 'summary';
  }

  return 'general';
}

// 3. Entity Resolution & Follow-up Context Resolution
const canonicalPassages = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../src/ingestion/canonical-passages.json'), 'utf8')
);

const HISTORICAL_ENTITIES = [
  {
    entityName: 'Battle of the Camel (Jamal / Talha, Zubayr, Aisha)',
    passageType: 'sermon',
    passageNumbers: [13, 8, 31, 54, 137],
    candidatePassages: [
      { type: 'sermon', number: 13 },
      { type: 'sermon', number: 8 },
      { type: 'sermon', number: 31 },
      { type: 'sermon', number: 54 },
      { type: 'sermon', number: 137 },
    ],
    canonicalTerms: [
      'jamal', 'camel', 'battle of camel', 'battle of the camel', 'jang e jamal', 'jange jamal',
      'talha', 'zubayr', 'aisha', 'basrah',
      'جمل', 'جنگ جمل', 'طلحہ', 'زبیر', 'عائشہ', 'بصرہ'
    ],
  }
];

function extractExplicitPassage(query) {
  const q = query.toLowerCase().trim();
  const enMatch = q.match(/\b(letter|sermon|khutbah?|saying|maxim|aphorism|dua|supplication)\s*(?:no\.?|#|number)?\s*(\d+)\b/i);
  if (enMatch) {
    const rawType = enMatch[1].toLowerCase();
    const type =
      rawType.startsWith('letter') ? 'letter' :
      rawType.startsWith('sermon') || rawType.startsWith('khutba') ? 'sermon' :
      rawType.startsWith('dua') || rawType.startsWith('supplication') ? 'dua' : 'saying';
    return { type, number: parseInt(enMatch[2], 10) };
  }
  const urduMatch = q.match(/(خطبہ|خطبے|مکتوب|خط|حکمت|قول|دعا)\s*(?:نمبر|نمبر؟)?\s*(\d+)/i) ||
                    q.match(/(\d+)\s*(?:واں|ویں)?\s*(خطبہ|مکتوب|خط|حکمت|قول|دعا)/i);
  if (urduMatch) {
    const term = urduMatch[1] || urduMatch[2];
    const num = urduMatch[2] && !isNaN(parseInt(urduMatch[2])) ? urduMatch[2] : urduMatch[1];
    const type =
      (term === 'مکتوب' || term === 'خط') ? 'letter' :
      (term === 'خطبہ' || term === 'خطبے') ? 'sermon' :
      (term === 'دعا') ? 'dua' : 'saying';
    return { type, number: parseInt(num, 10) };
  }
  return null;
}

function resolveEntityPassage(query) {
  if (!query) return null;
  const q = query.toLowerCase().trim();
  let bestEntityMatch = null;

  for (const entity of HISTORICAL_ENTITIES) {
    for (const term of entity.canonicalTerms) {
      const tLower = term.toLowerCase();
      if (q.includes(tLower)) {
        if (!bestEntityMatch || tLower.length > bestEntityMatch.termLength) {
          bestEntityMatch = { entity, termLength: tLower.length };
        }
      }
    }
  }

  if (!bestEntityMatch) return null;
  const { entity } = bestEntityMatch;
  const defaultType = entity.passageType || 'sermon';
  const candidates = entity.candidatePassages || entity.passageNumbers.map(n => ({ type: defaultType, number: n }));

  const queryTokens = q.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'«»]/g, ' ').split(/\s+/).filter(t => t.length > 1);
  let bestScore = -1;
  let bestPassage = candidates[0];

  for (const cand of candidates) {
    const passage = canonicalPassages.find(p => {
      const pt = (p.chapter || 'saying').toLowerCase();
      const pn = typeof p.number === 'number' ? p.number : parseInt(p.number, 10);
      return pt === cand.type && pn === cand.number;
    });
    if (!passage) continue;

    const pTitle = (passage.title || '').toLowerCase();
    const pEng = (passage.translationText || '').toLowerCase();
    const pUrdu = (passage.urduTranslation || '').toLowerCase();
    const pTopics = ((passage.topics || [])).join(' ').toLowerCase();

    let score = 0;
    for (const token of queryTokens) {
      if (pTitle.includes(token)) score += 10;
      if (pEng.includes(token)) score += 3;
      if (pUrdu.includes(token)) score += 3;
      if (pTopics.includes(token)) score += 2;
    }

    if (score > bestScore) {
      bestScore = score;
      bestPassage = { type: cand.type, number: cand.number };
    }
  }

  return bestPassage;
}

function resolveContextualPassage(query, historySummary) {
  const direct = extractExplicitPassage(query) || resolveEntityPassage(query);
  if (direct) return direct;

  if (!historySummary) return null;
  const trimmed = query.trim().toLowerCase();

  const isAffirmative =
    /^(yes|yeah|sure|yep|yup|ok|okay|please|read|show|read completely|show full|show full text|full text|read full|complete)$/i.test(trimmed) ||
    /^(جی ہاں|ہاں|جی|مکمل پڑھائیں|مکمل متن|پورا پڑھائیں|دکھائیں|جی ضرور|ہاں جی)$/.test(trimmed);

  const isDemonstrativeFollowUp =
    /\b(this|that|it|above|previous|earlier)\b/i.test(trimmed) &&
    /\b(sermon|letter|saying|khutbah|maktub|hikmah|passage|discourse|text|one|above|meaning|translation|summary|explain|detail|content)\b/i.test(trimmed);

  const isUrduFollowUp =
    /(اس کا|اس کے|اس کی|اوپر والے|پچھلے|پہلے والے)\s*(مطلب|ترجمہ|تفصیل|خلاصہ|متن|خطبہ|مکتوب|خط|کلام)/.test(trimmed) ||
    /^(اس کی وضاحت|اس کا مطلب|اس کا ترجمہ|اس کا خلاصہ|اوپر والا جواب|اوپر والا)/.test(trimmed);

  const isContinuationFollowUp =
    /\b(pura|poora|mukammal|full|complete|entire|unabridged)\s*(khutba|khutbah|sermon|letter|maktub|saying|hikmah|text|kalam)?\b/i.test(trimmed) ||
    /\b(share|read|show|give|tell)\s*(me\s*)?(with\s*)?(urdu|english)?\s*(translation|tarjuma|text|full|complete)?\b/i.test(trimmed) ||
    /\b(share\s*kro|share\s*karo|sunao|batao|dikhao|bhejo|parhao|parhein)\b/i.test(trimmed) ||
    /\b(with\s*urdu\s*translation|in\s*urdu|urdu\s*tarjuma|with\s*english\s*translation|in\s*english)\b/i.test(trimmed);

  const isFollowUp = isAffirmative || isDemonstrativeFollowUp || isUrduFollowUp || isContinuationFollowUp;
  if (!isFollowUp) return null;

  const lines = historySummary.split('\n').reverse();
  for (const line of lines) {
    const refMatch = line.match(/\[REFERENCED:\s*(SERMON|LETTER|SAYING|DUA)\s*#(\d+)\]/i);
    if (refMatch) {
      return { type: refMatch[1].toLowerCase(), number: parseInt(refMatch[2], 10) };
    }

    const found = extractExplicitPassage(line) || resolveEntityPassage(line);
    if (found) {
      const wantsLetter = /\bletter\b|خط\b|مکتوب\b|maktub\b/i.test(query);
      const wantsSermon = /\bsermon\b|خطبہ\b|khutba\b|khutbah\b/i.test(query);
      const wantsDua = /\bdua\b|دعا\b/i.test(query);
      const wantsSaying = /\bsaying\b|حکمت\b|hikmah\b/i.test(query);

      if (wantsLetter && found.type !== 'letter') continue;
      if (wantsSermon && found.type !== 'sermon') continue;
      if (wantsDua && found.type !== 'dua') continue;
      if (wantsSaying && found.type !== 'saying') continue;

      return found;
    }
  }

  return null;
}

// ======================== RUN VERIFICATION ========================
console.log('====================================================');
console.log('TEST SUITE: BATTLE OF JAMAL, ROMAN URDU & CONTINUITY');
console.log('====================================================\n');

// 1. Language Detection Tests
const langCases = [
  { q: 'jang e jamal', expected: 'english' },
  { q: 'pura khutba share kro', expected: 'urdu' },
  { q: 'share complete sermon of jange jamal in urdu', expected: 'urdu' },
  { q: 'show me with urdu translation', expected: 'urdu' },
  { q: 'tell me in urdu about letter 53', expected: 'urdu' },
  { q: 'what does imam ali say about patience', expected: 'english' },
  { q: 'explain this in english', expected: 'english' }
];

console.log('--- 1. LANGUAGE DETECTION TESTS ---');
let langPassed = 0;
for (const tc of langCases) {
  const actual = detectLanguage(tc.q);
  const ok = actual === tc.expected;
  if (ok) langPassed++;
  console.log(`[${ok ? 'PASS' : 'FAIL'}] "${tc.q}" => ${actual} (expected: ${tc.expected})`);
}
console.log(`Language Detection: ${langPassed}/${langCases.length} passed.\n`);

// 2. Intent Detection Tests
const intentCases = [
  { q: 'pura khutba share kro', expected: 'full_text' },
  { q: 'share complete sermon of jange jamal in urdu', expected: 'full_text' },
  { q: 'show me with urdu translation', expected: 'full_text' },
  { q: 'jang e jamal', expected: 'general' },
  { q: 'what is the name of sermon on jamal', expected: 'name_only' }
];

console.log('--- 2. INTENT DETECTION TESTS ---');
let intentPassed = 0;
for (const tc of intentCases) {
  const actual = detectUserIntent(tc.q);
  const ok = actual === tc.expected;
  if (ok) intentPassed++;
  console.log(`[${ok ? 'PASS' : 'FAIL'}] "${tc.q}" => ${actual} (expected: ${tc.expected})`);
}
console.log(`Intent Detection: ${intentPassed}/${intentCases.length} passed.\n`);

// 3. Entity Resolution Tests (Jamal MUST resolve to Sermon 13, NEVER Sermon 1)
console.log('--- 3. ENTITY RESOLUTION TESTS ---');
const entity1 = resolveEntityPassage('jang e jamal');
console.log(`"jang e jamal" => ${JSON.stringify(entity1)} (Expected: {"type":"sermon","number":13})`);
const entity2 = resolveEntityPassage('share complete sermon of jange jamal in urdu');
console.log(`"share complete sermon of jange jamal in urdu" => ${JSON.stringify(entity2)} (Expected: {"type":"sermon","number":13})`);
const entityPassed = entity1 && entity1.type === 'sermon' && entity1.number === 13 &&
                     entity2 && entity2.type === 'sermon' && entity2.number === 13;
console.log(`Entity Resolution for Jamal: ${entityPassed ? 'ALL PASS (NO SERMON 1 LEAK!)' : 'FAIL'}\n`);

// 4. Multi-Turn Contextual Follow-Up Flow
console.log('--- 4. MULTI-TURN CONTEXT CONTINUITY SIMULATION ---');
// Turn 1: User asks "jang e jamal" -> Bot delivers Sermon 13
const historyAfterTurn1 = `USER: jang e jamal
ASSISTANT: In SERMON #13 ("Sermon 13: من كلام له عليه السلام في ذم أهل البصرة بعد وقعة الجمل"), Imam Ali (a.s.) addresses the Battle of Jamal. [REFERENCED: SERMON #13]`;

// Turn 2: User asks "pura khutba share kro" (Roman Urdu)
const resolvedTurn2 = resolveContextualPassage('pura khutba share kro', historyAfterTurn1);
console.log(`Turn 2: "pura khutba share kro" => ${JSON.stringify(resolvedTurn2)} (Expected: {"type":"sermon","number":13})`);

// Turn 3: User asks "show me with urdu translation"
const historyAfterTurn2 = `${historyAfterTurn1}
USER: pura khutba share kro
ASSISTANT: ### نہج البلاغہ — خطبہ نمبر 13 کا مکمل متن... [REFERENCED: SERMON #13]`;

const resolvedTurn3 = resolveContextualPassage('show me with urdu translation', historyAfterTurn2);
console.log(`Turn 3: "show me with urdu translation" => ${JSON.stringify(resolvedTurn3)} (Expected: {"type":"sermon","number":13})`);

const continuityPassed = resolvedTurn2 && resolvedTurn2.number === 13 &&
                         resolvedTurn3 && resolvedTurn3.number === 13;
console.log(`Context Continuity: ${continuityPassed ? 'ALL PASS' : 'FAIL'}\n`);

if (langPassed === langCases.length && intentPassed === intentCases.length && entityPassed && continuityPassed) {
  console.log('>>> ALL VERIFICATION TESTS PASSED WITH 100% SUCCESS! <<<');
  process.exit(0);
} else {
  console.error('>>> SOME TESTS FAILED! <<<');
  process.exit(1);
}
