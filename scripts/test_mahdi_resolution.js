const fs = require('fs');
const path = require('path');

const canonicalPassages = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../src/ingestion/canonical-passages.json'), 'utf8')
);

// Extract HISTORICAL_ENTITIES from hybrid-search.ts
const hsContent = fs.readFileSync(path.join(__dirname, '../src/rag/retrieval/hybrid-search.ts'), 'utf8');

// Simple tester for entity resolution
const mahdiQueries = [
  'is there any thing in nehjul balagah about imam e zamana',
  'what does nahj al balagha say about imam mehdi',
  'tell me about imam mahdi in nahj al balagha',
  'is there anything about 12th imam',
  'امام زمانہ کے بارے میں نہج البلاغہ میں کیا ہے؟',
  'امام مہدی کے بارے میں بتائیں'
];

// Let's test the canonical terms matching directly
const mahdiTerms = [
  'imam e zamana', 'imam zamana', 'imam-e-zamana', 'imam uz zaman', 'imam al-zaman', 'imam az-zaman',
  'imam mehdi', 'imam mahdi', 'mahdi', 'al-mahdi', 'al-qa\'im', 'al qaim', 'qaim', 'qa\'im',
  'sahib az-zaman', 'sahib al-zaman', 'sahib-e-zaman', 'hujjat ibn al-hasan', 'hujjat', 'hujjah',
  'twelfth imam', '12th imam', 'last imam', 'hidden imam', 'awaited saviour', 'awaited savior',
  'occultation', 'ghaybah', 'ghaybat', 'end times', 'malahim', 'qaim al muhammad', 'qa\'im aal muhammad',
  'imam e zaman', 'imam-e-zaman', 'imam zaman', 'prophecy of mahdi', 'promised mahdi',
  'things mentioned about imam mahdi', 'things mentioned about imam e zamana',
  'about imam mahdi', 'about imam e zamana', 'about imam zamana',
  'امام زمانہ', 'امام مہدی', 'مہدی', 'قائم', 'القائم', 'حجت', 'حجۃ اللہ', 'امام وقت', 'صاحب الزمان', 'غیبت', 'بارہویں امام', 'بارھویں امام', 'امام زمانہ عج', 'حضرت مہدی', 'قائم آل محمد'
];

console.log('Testing Mahdi queries matching against canonical terms:\n');
for (const q of mahdiQueries) {
  const lower = q.toLowerCase();
  const matchedTerm = mahdiTerms.find(t => lower.includes(t.toLowerCase()));
  console.log(`Query: "${q}"`);
  console.log(`Matched Term: ${matchedTerm ? `"${matchedTerm}"` : 'NONE'} -> ${matchedTerm ? 'PASS' : 'FAIL'}\n`);
}
