import { RetrievedDocument, PassageType } from '../../types/passage.types';
import canonicalPassagesJson from '../../ingestion/canonical-passages.json';

export interface EntityMatch {
  passageType?: PassageType;
  passageNumbers?: number[];
  candidatePassages?: Array<{ type: PassageType; number: number }>;
  canonicalTerms: string[];
  entityName: string;
}

export const HISTORICAL_ENTITIES: EntityMatch[] = [
  {
    entityName: 'Hazrat Fatima al-Zahra (s.a.) / Sayyidatu Nisa al-Alamin',
    passageType: 'sermon',
    passageNumbers: [202, 28, 24],
    candidatePassages: [
      { type: 'sermon', number: 202 },
      { type: 'letter', number: 28 },
      { type: 'letter', number: 24 },
    ],
    canonicalTerms: [
      'fatima', 'fatimah', 'hazrat fatima', 'hazrat fatimah', 'zahra', 'al-zahra',
      'sayyidatun nisa', 'sayyidatu nisa', 'sayyida fatima', 'bibi fatima',
      'lady fatima', 'daughter of the prophet', 'burial of fatima', 'funeral of fatima',
      'things mentioned about hazrat fatima', 'fatima in nahj al balagha', 'fatima in nahj',
      // Extended aliases and metaphorical names
      'lady of heaven', 'lady of paradise', 'lady of light', 'mistress of women',
      'mistress of paradise', 'mistress of the worlds', 'chief of women',
      'daughter of prophet', 'daughter of messenger', 'sayyidatu nisa al-alamin',
      'mother of the imams', 'mother of hasan and husayn', 'mother of hassan',
      'Ø¨Ø¶Ø¹Ûƒ Ø§Ù„Ø±Ø³ÙˆÙ„', 'Ø®Ø§ØªÙˆÙ† Ø¬Ù†Øª', 'Ø³ÛŒØ¯Û Ú©Ø§Ø¦Ù†Ø§Øª', 'Ù…Ø§Ø¯Ø± Ø­Ø³Ù†ÛŒÙ†', 'Ø³ÛŒØ¯Ûƒ Ø§Ù„Ù†Ø³Ø§Ø¡ Ø§Ù„Ø¹Ø§Ù„Ù…ÛŒÙ†',
      'ÙØ§Ø·Ù…Ø©', 'ÙØ§Ø·Ù…Û', 'Ø­Ø¶Ø±Øª ÙØ§Ø·Ù…Û', 'Ø³ÙŠØ¯Ø© Ø§Ù„Ù†Ø³Ø§Ø¡', 'Ø§Ù„Ø²Ù‡Ø±Ø§Ø¡', 'Ø²ÛØ±Ø§Ø¡', 'Ø¨ØªÙˆÙ„', 'Ø¯ÙÙ† ÙØ§Ø·Ù…Û',
      'ÙØ§Ø·Ù…Ûƒ Ø§Ù„Ø²ÛØ±Ø§Ø¡', 'Ø³ÛŒØ¯Û ÙØ§Ø·Ù…Û', 'Ø¯Ø®ØªØ± Ø±Ø³ÙˆÙ„', 'Ø¨Ù†Øª Ø±Ø³ÙˆÙ„', 'ÙØ§Ø·Ù…Û Ø²ÛØ±Ø§Ø¡'
    ],
  },
  {
    entityName: 'Imam al-Husayn ibn Ali (a.s.) / Sayyid al-Shuhada',
    passageType: 'letter',
    passageNumbers: [47, 207, 24, 31],
    candidatePassages: [
      { type: 'letter', number: 47 },
      { type: 'sermon', number: 207 },
      { type: 'letter', number: 24 },
      { type: 'letter', number: 31 },
    ],
    canonicalTerms: [
      'imam hussain', 'imam husayn', 'hussain', 'husayn', 'imam husein',
      'al-husayn', 'al-hussain', 'sayyid al-shuhada', 'grandson of the prophet',
      'things mentioned about imam hussain', 'things mentioned about imam husayn',
      'imam hussain in nahj al balagha', 'imam husayn in nahj al balagha',
      'about imam hussain', 'about imam husayn',
      // Extended aliases
      'karbala', 'battle of karbala', 'master of martyrs', 'chief of martyrs',
      'prince of martyrs', 'grandson of prophet', 'grandson of messenger',
      'son of fatima', 'son of ali and fatima', 'third imam',
      'Ø´ÛÛŒØ¯ Ú©Ø±Ø¨Ù„Ø§', 'Ú©Ø±Ø¨Ù„Ø§', 'Ø³ÛŒØ¯ Ø§Ù„Ø´ÛØ¯Ø§Ø¡ Ø­Ø³ÛŒÙ†',
      'Ø­Ø³ÛŒÙ†', 'Ø§Ù…Ø§Ù… Ø­Ø³ÛŒÙ†', 'Ø³ÛŒØ¯ Ø§Ù„Ø´ÛØ¯Ø§Ø¡', 'Ø­Ø³ÛŒÙ† Ø¨Ù† Ø¹Ù„ÛŒ', 'Ø§Ù…Ø§Ù… Ø­Ø³ÛŒÙ†Ø‘'
    ],
  },
  {
    entityName: 'Imam al-Hasan ibn Ali (a.s.) / al-Mujtaba',
    passageType: 'letter',
    passageNumbers: [31, 47, 207, 24],
    candidatePassages: [
      { type: 'letter', number: 31 },
      { type: 'letter', number: 47 },
      { type: 'sermon', number: 207 },
      { type: 'letter', number: 24 },
    ],
    canonicalTerms: [
      'imam hasan', 'imam hassan', 'al-hasan', 'al-hassan', 'hasan ibn ali',
      'things mentioned about imam hasan', 'things mentioned about imam hassan',
      'about imam hasan', 'about imam hassan',
      // Extended aliases
      'al-mujtaba', 'mujtaba', 'Ø§Ù„Ù…Ø¬ØªØ¨ÛŒ', 'second imam', 'elder son of ali',
      'Ø§Ù…Ø§Ù… Ø­Ø³Ù†', 'Ø­Ø³Ù† Ø¨Ù† Ø¹Ù„ÛŒ', 'Ø§Ù…Ø§Ù… Ø­Ø³Ù† Ù…Ø¬ØªØ¨ÛŒÙ°', 'Ø§Ù…Ø§Ù… Ø­Ø³Ù†Ø‘', 'Ø§Ù…Ø§Ù… Ù…Ø¬ØªØ¨ÛŒÙ°'
    ],
  },
  {
    entityName: 'Imam al-Mahdi (a.t.f.s.) / Imam-e-Zamana / al-Qa\'im / Hujjah of Allah',
    passageType: 'sermon',
    passageNumbers: [138, 150, 187],
    candidatePassages: [
      { type: 'sermon', number: 138 },
      { type: 'saying', number: 147 },
      { type: 'sermon', number: 150 },
      { type: 'saying', number: 209 },
      { type: 'sermon', number: 187 },
      { type: 'sermon', number: 100 },
    ],
    canonicalTerms: [
      'imam e zamana', 'imam zamana', 'imam-e-zamana', 'imam uz zaman', 'imam al-zaman', 'imam az-zaman',
      'imam mehdi', 'imam mahdi', 'mahdi', 'al-mahdi', 'al-qa\'im', 'al qaim', 'qaim', 'qa\'im',
      'sahib az-zaman', 'sahib al-zaman', 'sahib-e-zaman', 'hujjat ibn al-hasan', 'hujjat', 'hujjah',
      'twelfth imam', '12th imam', 'last imam', 'hidden imam', 'awaited saviour', 'awaited savior',
      'occultation', 'ghaybah', 'ghaybat', 'end times', 'malahim', 'qaim al muhammad', 'qa\'im aal muhammad',
      'imam e zaman', 'imam-e-zaman', 'imam zaman', 'prophecy of mahdi', 'promised mahdi',
      'things mentioned about imam mahdi', 'things mentioned about imam e zamana',
      'about imam mahdi', 'about imam e zamana', 'about imam zamana',
      'Ø§Ù…Ø§Ù… Ø²Ù…Ø§Ù†Û', 'Ø§Ù…Ø§Ù… Ù…ÛØ¯ÛŒ', 'Ù…ÛØ¯ÛŒ', 'Ù‚Ø§Ø¦Ù…', 'Ø§Ù„Ù‚Ø§Ø¦Ù…', 'Ø­Ø¬Øª', 'Ø­Ø¬Ûƒ Ø§Ù„Ù„Û', 'Ø§Ù…Ø§Ù… ÙˆÙ‚Øª', 'ØµØ§Ø­Ø¨ Ø§Ù„Ø²Ù…Ø§Ù†', 'ØºÛŒØ¨Øª', 'Ø¨Ø§Ø±ÛÙˆÛŒÚº Ø§Ù…Ø§Ù…', 'Ø¨Ø§Ø±Ú¾ÙˆÛŒÚº Ø§Ù…Ø§Ù…', 'Ø§Ù…Ø§Ù… Ø²Ù…Ø§Ù†Û Ø¹Ø¬', 'Ø­Ø¶Ø±Øª Ù…ÛØ¯ÛŒ', 'Ù‚Ø§Ø¦Ù… Ø¢Ù„ Ù…Ø­Ù…Ø¯'
    ],
  },
  {
    entityName: 'The Holy Prophet Muhammad (s.a.w.)',
    passageType: 'sermon',
    passageNumbers: [1, 2, 26, 94, 95, 105, 116, 161, 190, 235],
    canonicalTerms: [
      'prophet muhammad', 'holy prophet', 'messenger of allah', 'rasool allah', 'rasulullah',
      'rasoolullah', 'burial of the prophet', 'washing of the prophet', 'prophet of islam',
      'about prophet muhammad', 'things mentioned about prophet muhammad',
      // Extended aliases
      'seal of prophets', 'seal of prophethood', 'khatam ul anbiya', 'khatam al anbiya',
      'last prophet', 'final prophet', 'prophet of mercy', 'mercy to worlds',
      'Ø®Ø§ØªÙ… Ø§Ù„Ø§Ù†Ø¨ÛŒØ§Ø¡', 'Ù†Ø¨ÛŒ Ø¢Ø®Ø± Ø§Ù„Ø²Ù…Ø§Ù†', 'Ø³Ø±ÙˆØ± Ú©Ø§Ø¦Ù†Ø§Øª', 'Ø±Ø­Ù…Ûƒ Ù„Ù„Ø¹Ø§Ù„Ù…ÛŒÙ†', 'Ø®ØªÙ… Ù†Ø¨ÙˆØª',
      'Ø±Ø³ÙˆÙ„ Ø§Ù„Ù„Û', 'Ù¾ÛŒØºÙ…Ø¨Ø± Ø§Ú©Ø±Ù…', 'Ø®Ø§ØªÙ… Ø§Ù„Ù†Ø¨ÛŒÛŒÙ†', 'Ù†Ø¨ÛŒ Ú©Ø±ÛŒÙ…', 'Ø±Ø³ÙˆÙ„ Ø®Ø¯Ø§'
    ],
  },
  {
    entityName: 'Hamzah ibn Abd al-Muttalib (Chief of Martyrs / Asadullah)',
    passageType: 'letter',
    passageNumbers: [28],
    canonicalTerms: [
      'hamzah', 'hamza', 'sayyid al-shuhada hamzah', 'asadullah', 'uncle hamzah',
      'Ø­Ù…Ø²Û', 'Ø­Ù…Ø²Û Ø¨Ù† Ø¹Ø¨Ø¯ Ø§Ù„Ù…Ø·Ù„Ø¨', 'Ø³ÛŒØ¯ Ø§Ù„Ø´ÛØ¯Ø§Ø¡ Ø­Ù…Ø²Û'
    ],
  },
  {
    entityName: 'Ja\'far al-Tayyar (Ja\'far ibn Abi Talib / Dhu al-Janahayn)',
    passageType: 'letter',
    passageNumbers: [28, 23],
    canonicalTerms: [
      'jafar al-tayyar', 'ja\'far al-tayyar', 'jafar', 'dhu al-janahayn',
      'two wings in paradise', 'Ø¬Ø¹ÙØ± Ø·ÛŒØ§Ø±', 'Ø¬Ø¹ÙØ± Ø¨Ù† Ø§Ø¨ÛŒ Ø·Ø§Ù„Ø¨'
    ],
  },
  {
    entityName: 'Muhammad ibn al-Hanafiyyah (Banner of Jamal)',
    passageType: 'sermon',
    passageNumbers: [11],
    canonicalTerms: [
      'muhammad ibn al-hanafiyyah', 'ibn al-hanafiyyah', 'hanafiyyah', 'banner of jamal',
      'Ù…Ø­Ù…Ø¯ Ø¨Ù† Ø§Ù„Ø­Ù†ÙÛŒÛ', 'Ø§Ø¨Ù† Ø­Ù†ÙÛŒÛ'
    ],
  },
  {
    entityName: 'Muhammad ibn Abi Bakr (Governor of Egypt)',
    passageType: 'letter',
    passageNumbers: [27, 34, 68],
    canonicalTerms: [
      'muhammad ibn abi bakr', 'muhammad bin abi bakr', 'martyrdom of muhammad ibn abi bakr',
      'Ù…Ø­Ù…Ø¯ Ø¨Ù† Ø§Ø¨ÛŒ Ø¨Ú©Ø±'
    ],
  },
  {
    entityName: 'Abdullah ibn Abbas (Ibn Abbas)',
    passageType: 'letter',
    passageNumbers: [18, 22, 35, 72, 240],
    canonicalTerms: [
      'ibn abbas', 'abdullah ibn abbas', 'abdullah bin abbas', 'Ø§Ø¨Ù† Ø¹Ø¨Ø§Ø³', 'Ø¹Ø¨Ø¯ Ø§Ù„Ù„Û Ø¨Ù† Ø¹Ø¨Ø§Ø³'
    ],
  },
  {
    entityName: 'Aisha (Umm al-Mu\'minin / Battle of Jamal)',
    passageType: 'sermon',
    passageNumbers: [13, 80, 156],
    canonicalTerms: [
      'aisha', 'ayesha', 'a\'ishah', 'mother of believers aisha', 'Ø¹Ø§Ø¦Ø´Û'
    ],
  },
  {
    entityName: 'Amr ibn al-Aas',
    passageType: 'sermon',
    passageNumbers: [84, 39],
    canonicalTerms: [
      'amr ibn al-aas', 'amr ibn al-as', 'amr bin aas', 'Ø¹Ù…Ø±Ùˆ Ø¨Ù† Ø§Ù„Ø¹Ø§Øµ'
    ],
  },
  {
    entityName: 'Uthman ibn Affan (Third Caliph)',
    passageType: 'sermon',
    passageNumbers: [3, 30, 164, 240],
    canonicalTerms: [
      'uthman', 'uthman ibn affan', 'killing of uthman', 'murder of uthman', 'third caliph',
      'Ø¹Ø«Ù…Ø§Ù†', 'Ø¹Ø«Ù…Ø§Ù† Ø¨Ù† Ø¹ÙØ§Ù†', 'Ù‚ØªÙ„ Ø¹Ø«Ù…Ø§Ù†'
    ],
  },
  {
    entityName: 'Prophet Moses (Musa a.s.) & Pharaoh',
    passageType: 'sermon',
    passageNumbers: [160, 181, 192],
    canonicalTerms: [
      'prophet musa', 'prophet moses', 'musa', 'moses', 'pharaoh', 'firawn', 'Ù…ÙˆØ³ÛŒÙ°', 'ÙØ±Ø¹ÙˆÙ†'
    ],
  },
  {
    entityName: 'Prophet Jesus (Isa ibn Maryam a.s.)',
    passageType: 'sermon',
    passageNumbers: [160],
    canonicalTerms: [
      'prophet isa', 'prophet jesus', 'isa ibn maryam', 'jesus', 'christ', 'Ø¹ÛŒØ³ÛŒÙ°', 'Ø¹ÛŒØ³ÛŒÙ° Ø¨Ù† Ù…Ø±ÛŒÙ…'
    ],
  },
  {
    entityName: 'Prophet Adam (a.s.)',
    passageType: 'sermon',
    passageNumbers: [1, 91, 192],
    canonicalTerms: [
      'prophet adam', 'adam', 'creation of adam', 'Ø­Ø¶Ø±Øª Ø¢Ø¯Ù…', 'Ø¢Ø¯Ù…'
    ],
  },
  {
    entityName: 'Prophet Solomon (Sulayman a.s.)',
    passageType: 'sermon',
    passageNumbers: [182],
    canonicalTerms: [
      'prophet sulayman', 'prophet solomon', 'solomon', 'sulaiman', 'Ø³Ù„ÛŒÙ…Ø§Ù†', 'Ø­Ø¶Ø±Øª Ø³Ù„ÛŒÙ…Ø§Ù†'
    ],
  },
  {
    entityName: 'Dhi\'lib al-Yamani (Seeing Allah)',
    passageType: 'sermon',
    passageNumbers: [179],
    canonicalTerms: [
      'dhi\'lib', 'dhi\'lib al-yamani', 'did you see your lord', 'Ø°Ø¹Ù„Ø¨ Ø§Ù„ÛŒÙ…Ø§Ù†ÛŒ', 'Ø°Ø¹Ù„Ø¨'
    ],
  },
  {
    entityName: 'Abu Dharr al-Ghifari (Exile to al-Rabadhah)',
    passageType: 'sermon',
    passageNumbers: [130],
    canonicalTerms: [
      'abu dharr', 'abu dhar', 'abu zarr', 'al-ghifari', 'rabadhah', 'exile of abu dharr',
      'Ø§Ø¨ÙˆØ°Ø±', 'Ø§Ø¨ÙˆØ°Ø± ØºÙØ§Ø±ÛŒ', 'Ø±Ø¨Ø°Û'
    ],
  },
  {
    entityName: 'Salman al-Farsi (Admonition on the World like a Snake)',
    passageType: 'letter',
    passageNumbers: [68],
    canonicalTerms: [
      'salman al-farsi', 'salman farsi', 'salman', 'snake', 'letter to salman',
      'Ø³Ù„Ù…Ø§Ù† ÙØ§Ø±Ø³ÛŒ', 'Ø³Ù„Ù…Ø§Ù†'
    ],
  },
  {
    entityName: 'Ammar ibn Yasir (Lamenting the Righteous Companions)',
    passageType: 'sermon',
    passageNumbers: [182, 92],
    canonicalTerms: [
      'ammar', 'ammar ibn yasir', 'ammar bin yasir', 'ayna ammar', 'where is ammar',
      'Ø¹Ù…Ø§Ø±', 'Ø¹Ù…Ø§Ø± Ø¨Ù† ÛŒØ§Ø³Ø±', 'Ø§ÛŒÙ† Ø¹Ù…Ø§Ø±'
    ],
  },
  {
    entityName: 'Aqil ibn Abi Talib (The Red-Hot Iron & Public Treasury)',
    passageType: 'sermon',
    passageNumbers: [224, 36],
    canonicalTerms: [
      'aqil', 'aqeel', 'aqil ibn abi talib', 'red-hot iron', 'bayt al-mal',
      'Ø¹Ù‚ÛŒÙ„', 'Ø¹Ù‚ÛŒÙ„ Ø¨Ù† Ø§Ø¨ÛŒ Ø·Ø§Ù„Ø¨', 'Ù„ÙˆÛØ§'
    ],
  },
  {
    entityName: 'Moral Testament to Imam al-Hasan (a.s.)',
    passageType: 'letter',
    passageNumbers: [31],
    canonicalTerms: [
      'wasiiyat to imam hassan', 'wasiyat to imam hasan', 'wasiiyat to imam hasan',
      'wasiyat to imam hassan', 'wasiyat to son', 'wasiiyat to son', 'advice to son',
      'advice to his son', 'advice to hasan', 'testament to hasan', 'moral testament to hasan',
      'letter to son', 'al-hadirayn', 'hadirayn', 'letter 31', 'letter #31',
      'Ø§Ù…Ø§Ù… Ø­Ø³Ù† Ú©Ùˆ ÙˆØµÛŒØª', 'ÙØ±Ø²Ù†Ø¯ Ú©Ùˆ ÙˆØµÛŒØª', 'ÙˆØµÛŒØª Ù†Ø§Ù…Û', 'ÙˆØµÛŒØª Ù†Ø§Ù…Û Ø§Ù…Ø§Ù… Ø­Ø³Ù†'
    ],
  },
  {
    entityName: 'Final Will and Testament on Deathbed (to Hasan and Husayn)',
    passageType: 'letter',
    passageNumbers: [47],
    canonicalTerms: [
      'struck by ibn muljam', 'ibn muljam', 'deathbed', 'final will', 'dying will',
      'dying testament', 'testament to hasan and husayn', 'testament to his sons',
      'will to hasan and husayn', 'testament after being struck', 'letter 47', 'letter #47',
      'Ø§Ø¨Ù† Ù…Ù„Ø¬Ù…', 'Ø¶Ø±Ø¨Øª Ú©Û’ Ø¨Ø¹Ø¯ ÙˆØµÛŒØª', 'Ø¢Ø®Ø±ÛŒ ÙˆØµÛŒØª', 'Ø­Ø³Ù† Ø§ÙˆØ± Ø­Ø³ÛŒÙ† Ú©Ùˆ ÙˆØµÛŒØª'
    ],
  },
  {
    entityName: 'Uthman ibn Hunayf (Governor of Basra / Feast of the Wealthy)',
    passageType: 'letter',
    passageNumbers: [45],
    canonicalTerms: [
      'uthman ibn hunayf', 'uthman bin hunayf', 'uthman bin hunaif', 'ibn hunayf',
      'banquet in basra', 'wealthy banquet', 'feast of the wealthy', 'two loaves of bread',
      'two loaves', 'simple food and garments', 'food of the servants', 'letter 45', 'letter #45',
      'Ø¹Ø«Ù…Ø§Ù† Ø¨Ù† Ø­Ù†ÛŒÙ', 'ÙˆØ§Ù„ÛŒ Ø¨ØµØ±Û', 'Ø¯Ø¹ÙˆØª Ø¨ØµØ±Û', 'Ø§Ù…ÛŒØ±ÙˆÚº Ú©ÛŒ Ø¯Ø¹ÙˆØª', 'Ø¯Ùˆ Ø±ÙˆÙ¹ÛŒØ§Úº', 'Ø¯Ø³ØªØ±Ø®ÙˆØ§Ù†'
    ],
  },
  {
    entityName: 'Qadi Shurayh (Purchase of House for 80 Dinars)',
    passageType: 'letter',
    passageNumbers: [3],
    canonicalTerms: [
      'shurayh', 'qadi shurayh', 'judge shurayh', 'house for 80 dinars', '80 dinars',
      'eighty dinars', 'purchased a house for 80 dinars', 'letter 3', 'letter #3',
      'Ø´Ø±ÛŒØ­', 'Ù‚Ø§Ø¶ÛŒ Ø´Ø±ÛŒØ­', 'Ø§Ø³ÛŒ Ø¯ÛŒÙ†Ø§Ø±', 'Û¸Û° Ø¯ÛŒÙ†Ø§Ø±', 'Ù…Ú©Ø§Ù† Ø®Ø±ÛŒØ¯Ø§'
    ],
  },
  {
    entityName: 'Letter 50 (Circular to Commanders and Marshals of the Army)',
    passageType: 'letter',
    passageNumbers: [50],
    canonicalTerms: [
      'chiefs of army', 'army commanders', 'generals of army', 'commanders of army',
      'border guards', 'circular to the chiefs', 'chiefs of his army', 'letter 50', 'letter #50',
      'Ù„Ø´Ú©Ø± Ú©Û’ Ø³Ø±Ø¯Ø§Ø±ÙˆÚº', 'Ø³Ø§Ù„Ø§Ø± Ù„Ø´Ú©Ø±', 'Ú©Ù…Ø§Ù†ÚˆØ±ÙˆÚº', 'Ø§Ù…Ø±Ø§Ø¦Ù‡ Ø¹Ù„Ù‰ Ø§Ù„Ø¬ÙŠÙˆØ´', 'Ø§ØµØ­Ø§Ø¨ Ø§Ù„Ù…Ø³Ø§Ù„Ø­'
    ],
  },
  {
    entityName: 'Malik al-Ashtar (Governor of Egypt / Charter of Governance)',
    passageType: 'letter',
    passageNumbers: [53],
    canonicalTerms: [
      'malik ashtar', 'malik al-ashtar', 'malik-e-ashtar', 'malik al ashtar',
      'charter of governance', 'covenant of governance', 'governor of egypt',
      'letter 53', 'letter #53', 'Ù…Ø§Ù„Ú© Ø§Ø´ØªØ±', 'Ù…Ø§Ù„Ú© Ø§Ù„Ø§Ø´ØªØ±', 'Ù…ØµØ±', 'ÙˆØ§Ù„ÛŒ Ù…ØµØ±', 'Ø¹ÛØ¯ Ù†Ø§Ù…Û Ù…Ø§Ù„Ú© Ø§Ø´ØªØ±'
    ],
  },
  {
    entityName: 'Letter to Jarir ibn Abdillah al-Bajali (Envoy to Muawiyah)',
    passageType: 'letter',
    passageNumbers: [8],
    canonicalTerms: [
      'jarir', 'jarir ibn abdullah', 'jarir al-bajali', 'bajali', 'envoy to muawiyah',
      'letter 8', 'letter #8', 'Ø¬Ø±ÙŠØ±', 'Ø¬Ø±ÙŠØ± Ø¨Ù† Ø¹Ø¨Ø¯ Ø§Ù„Ù„Ù‡'
    ],
  },
  {
    entityName: 'Sermon 27 (Jihad is one of the Doors of Paradise)',
    passageType: 'sermon',
    passageNumbers: [27],
    canonicalTerms: [
      'jihad is one of the doors of paradise', 'jihad is a door of paradise',
      'doors of paradise', 'protective armour of allah', 'sermon on jihad',
      'sermon 27', 'sermon #27', 'Ø¨Ø§Ø¨ Ù…Ù† Ø§Ø¨ÙˆØ§Ø¨ Ø§Ù„Ø¬Ù†Ø©', 'Ø¬ÛØ§Ø¯ Ø¬Ù†Øª Ú©Û’ Ø¯Ø±ÙˆØ§Ø²ÙˆÚº', 'Ø¬ÛØ§Ø¯ Ú©Ø§ Ø®Ø·Ø¨Û'
    ],
  },
  {
    entityName: 'Sermon 185 (Creation of the Ant, Locust, and Natural World)',
    passageType: 'sermon',
    passageNumbers: [185],
    canonicalTerms: [
      'creation of the ant', 'creation of ant', 'tiny limbs', 'gathers food',
      'creation of locust', 'creation of peacock', 'sermon 185', 'sermon #185',
      'Ø®Ù„Ù‚ Ø§Ù„Ù†Ù…Ù„Ø©', 'Ø§Ù„Ù†Ù…Ù„Ø©', 'Ú†ÛŒÙˆÙ†Ù¹ÛŒ Ú©ÛŒ Ø®Ù„Ù‚Øª', 'Ú†ÛŒÙˆÙ†Ù¹ÛŒ Ú©Û’ Ù¾Ø§Ø¤Úº', 'Ú†Ú¾ÙˆÙ¹Û’ Ø¬Ø§Ù†ÙˆØ±'
    ],
  },
  {
    entityName: 'Sermon 224 (Absolute Integrity / Snatching Barley Husk from an Ant)',
    passageType: 'sermon',
    passageNumbers: [224],
    canonicalTerms: [
      'husk of barley', 'seed of barley', 'disobey allah regarding an ant',
      'bit of honey', 'refusal of bribery', 'seven heavens', 'sermon 224', 'sermon #224',
      'Ø³Ø¨Ø¹ Ø³Ù…ÙˆØ§Øª', 'Ø¬Ù„Ø¨ Ø´Ø¹ÙŠØ±Ø©', 'Ø­Ù„ÙˆÙ‰', 'Ø¹Ù‚ÛŒÙ„', 'Ú†Ú¾Ù„Ú©Ø§'
    ],
  },
  {
    entityName: 'Saying 150 (Warning: Do Not Hope for Afterlife Without Deeds)',
    passageType: 'saying',
    passageNumbers: [150],
    canonicalTerms: [
      'hopes for the afterlife without work', 'hopes for the next life without work',
      'hopes for afterlife without work', 'delays repentance by lengthening hopes',
      'delays repentance', 'speaks like the ascetics', 'saying 150', 'saying #150',
      'Ù„Ø§ ØªÙƒÙ† Ù…Ù…Ù† ÙŠØ±Ø¬Ùˆ Ø§Ù„Ø¢Ø®Ø±Ø© Ø¨ØºÙŠØ± Ø¹Ù…Ù„', 'Ø¹Ù…Ù„ Ú©Û’ Ø¨ØºÛŒØ± Ø¢Ø®Ø±Øª Ú©ÛŒ Ø§Ù…ÛŒØ¯', 'Ø·ÙˆÙ„Ø§Ù†ÛŒ Ø§Ù…ÛŒØ¯ÙˆÚº'
    ],
  },
  {
    entityName: 'Saying 289 (Qualities of a True Brother in Allah)',
    passageType: 'saying',
    passageNumbers: [289],
    canonicalTerms: [
      'brother in allah', 'brother in faith', 'elevated in my eyes',
      'world was small in his eyes', 'world was humble in his eyes', 'past companion',
      'saying 289', 'saying #289', 'ÙƒØ§Ù† Ù„ÙŠ ÙÙŠÙ…Ø§ Ù…Ø¶Ù‰ Ø£Ø® ÙÙŠ Ø§Ù„Ù„Ù‡', 'Ú©Ø§Ù† Ù„ÛŒ ÙÛŒÙ…Ø§ Ù…Ø¶ÛŒ Ø§Ø® ÙÛŒ Ø§Ù„Ù„Û',
      'Ù…ÛŒØ±Ø§ Ø§ÛŒÚ© Ø¨Ú¾Ø§Ø¦ÛŒ ØªÚ¾Ø§', 'Ø¯Ù†ÛŒØ§ Ø§Ø³ Ú©ÛŒ Ù†Ú¯Ø§ÛÙˆÚº Ù…ÛŒÚº Ø­Ù‚ÛŒØ± ØªÚ¾ÛŒ'
    ],
  },
  {
    entityName: 'Shaqshaqiyya (Sermon on Caliphate and Patience)',
    passageType: 'sermon',
    passageNumbers: [3],
    canonicalTerms: [
      'shaqshaqiyya', 'shaqshaqia', 'shaqshaqiya', 'shiqshiqiyya', 'shiqshiqiyyah',
      'caliphate', 'first caliph', 'abu bakr', 'ibn abi quhafah',
      'most famous sermon', 'famous sermon', 'sermon 3', 'sermon #3', 'Ø´Ù‚Ø´Ù‚ÛŒÛ', 'Ø®Ø·Ø¨Û Ø´Ù‚Ø´Ù‚ÛŒÛ'
    ],
  },
  {
    entityName: 'Sermon of the Pious (Khutba al-Muttaqeen / Hammam)',
    passageType: 'sermon',
    passageNumbers: [193],
    canonicalTerms: [
      'muttaqeen', 'muttaqin', 'pious', 'qualities of pious', 'hammam',
      'sermon 193', 'sermon #193', 'Ù…ØªÙ‚ÛŒÙ†', 'ÛÙ…Ø§Ù…', 'Ø®Ø·Ø¨Û Ù…ØªÙ‚ÛŒÙ†', 'Ù¾Ø±ÛÛŒØ²Ú¯Ø§Ø±'
    ],
  },
  {
    entityName: 'Saying 147 (Discourse to Kumayl on Knowledge vs Wealth)',
    passageType: 'saying',
    passageNumbers: [147],
    canonicalTerms: [
      'saying 147', 'knowledge vs wealth', 'three types of people', 'bearers of knowledge',
      'Ù‚Ù„ÙˆØ¨ Ø§ÙˆØ¹ÛŒÛ', 'Ø­Ú©Ù…Øª 147'
    ],
  },
  {
    entityName: 'Saying 81 (The Worth of Every Person)',
    passageType: 'saying',
    passageNumbers: [81],
    canonicalTerms: [
      'saying 81', 'worth of a person', 'value of every person', 'value of human',
      'Ù‚ÙŠÙ…Ûƒ ÙƒÙ„ Ø§Ù…Ø±Ø¦', 'Ù‚ÛŒÙ…Ûƒ Ú©Ù„ Ø§Ù…Ø±Ø¦', 'Ù‚Ø¯Ø± Ùˆ Ù‚ÛŒÙ…Øª', 'Ø­Ú©Ù…Øª 81'
    ],
  },
  {
    entityName: 'Al-Qasi\'ah (The Sermon of Disparagement on Pride and Iblis)',
    passageType: 'sermon',
    passageNumbers: [192],
    canonicalTerms: [
      'qasiah', 'qasi\'ah', 'disparagement', 'pride', 'iblis', 'satan',
      'Ù‚Ø§ØµØ¹Û', 'Ø®Ø·Ø¨Û Ù‚Ø§ØµØ¹Û', 'ØªÚ©Ø¨Ø±', 'Ø§Ø¨Ù„ÛŒØ³'
    ],
  },
  {
    entityName: 'Al-Ashbah (The Sermon of Skeletons / Angels and Creation)',
    passageType: 'sermon',
    passageNumbers: [91],
    canonicalTerms: [
      'ashbah', 'skeletons', 'ghosts', 'creation of angels',
      'Ø§Ø´Ø¨Ø§Ø­', 'Ø®Ø·Ø¨Û Ø§Ø´Ø¨Ø§Ø­', 'ÙØ±Ø´ØªÛ’'
    ],
  },
  {
    entityName: 'Muawiyah / Ameer-e-Sham (Governor of Syria)',
    passageType: 'letter',
    passageNumbers: [6, 10, 17, 28, 32, 55, 64, 75],
    canonicalTerms: [
      'muawiya', 'muawiyah', 'moawiya', 'ameer e sham', 'ameer-e-sham', 'ameer sham',
      'ammere sham', 'amir e sham', 'amir sham', 'governor of syria',
      'amir of shaam', 'ruler of syria', 'muawiya ibn abi sufyan', 'muawiyah ibn abi sufyan',
      'Ù…Ø¹Ø§ÙˆÛŒÛ', 'Ù…Ø¹Ø§ÙˆÙŠØ©', 'Ø§Ù…ÛŒØ± Ø´Ø§Ù…', 'Ø§Ù…ÛŒØ±Ù Ø´Ø§Ù…', 'Ø´Ø§Ù… Ú©Û’ ÙˆØ§Ù„ÛŒ', 'Ø§ÛÙ„ Ø´Ø§Ù…',
      'Ù…Ø¹Ø§ÙˆÛŒÛ Ø¨Ù† Ø§Ø¨ÛŒ Ø³ÙÛŒØ§Ù†'
    ],
  },
  {
    entityName: 'Kumayl ibn Ziyad (Nature of Knowledge & Dua Kumayl)',
    passageType: 'dua',
    passageNumbers: [1],
    canonicalTerms: [
      'kumayl', 'kumail', 'dua kumayl', 'dua kumail',
      'Ú©Ù…ÛŒÙ„', 'Ú©Ù…ÛŒÙ„ Ø¨Ù† Ø²ÛŒØ§Ø¯', 'Ø¯Ø¹Ø§Ø¦Û’ Ú©Ù…ÛŒÙ„', 'Ø¯Ø¹Ø§Ø¡ Ú©Ù…ÛŒÙ„'
    ],
  },
  {
    entityName: 'Dua al-Sabah (Morning Supplication)',
    passageType: 'dua',
    passageNumbers: [2],
    canonicalTerms: [
      'sabah', 'dua sabah', 'morning prayer', 'morning supplication',
      'Ø¯Ø¹Ø§Ø¦Û’ ØµØ¨Ø§Ø­', 'Ø¯Ø¹Ø§Ø¡ Ø§Ù„ØµØ¨Ø§Ø­', 'ØµØ¨Ø­ Ú©ÛŒ Ø¯Ø¹Ø§'
    ],
  },
  {
    entityName: 'Munajat of Imam Ali in Masjid Kufa',
    passageType: 'dua',
    passageNumbers: [3],
    canonicalTerms: [
      'munajat', 'munajat kufa', 'masjid kufa', 'kufa prayer',
      'Ù…Ù†Ø§Ø¬Ø§Øª', 'Ù…Ù†Ø§Ø¬Ø§Øª Ù…Ø³Ø¬Ø¯ Ú©ÙˆÙÛ', 'Ù…Ø³Ø¬Ø¯ Ú©ÙˆÙÛ'
    ],
  },
  {
    entityName: 'Dua al-Istisqa (Supplication for Rain)',
    passageType: 'sermon',
    passageNumbers: [115, 143],
    canonicalTerms: [
      'istisqa', 'dua istisqa', 'prayer for rain', 'drought',
      'Ø¨Ø§Ø±Ø´ Ú©ÛŒ Ø¯Ø¹Ø§', 'Ø§Ø³ØªØ³Ù‚Ø§Ø¡', 'Ù‚Ø­Ø·', 'Ø·Ù„Ø¨ Ø¨Ø§Ø±Ø§Ù†'
    ],
  },
  {
    entityName: 'Ziyad ibn Abihi (Accountability and Strict Governance)',
    passageType: 'letter',
    passageNumbers: [20, 21, 44],
    canonicalTerms: [
      'ziyad', 'ziyad ibn abihi', 'Ø²ÛŒØ§Ø¯ Ø¨Ù† Ø§Ø¨ÛŒÛ'
    ],
  },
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
      'Ø¬Ù…Ù„', 'Ø¬Ù†Ú¯ Ø¬Ù…Ù„', 'Ø·Ù„Ø­Û', 'Ø²Ø¨ÛŒØ±', 'Ø¹Ø§Ø¦Ø´Û', 'Ø¨ØµØ±Û'
    ],
  },
  {
    entityName: 'Battle of Siffin (Arbitration and Syrians)',
    passageType: 'sermon',
    passageNumbers: [35, 51, 56, 122, 124, 125],
    canonicalTerms: [
      'siffin', 'arbitration', 'tahkeem', 'quran on spears',
      'ØµÙÛŒÙ†', 'ØªØ­Ú©ÛŒÙ…', 'Ù†ÛŒØ²ÙˆÚº Ù¾Ø± Ù‚Ø±Ø¢Ù†'
    ],
  },
  {
    entityName: 'Kharijites / Battle of Nahrawan',
    passageType: 'sermon',
    passageNumbers: [36, 40, 58, 59, 60, 92, 122],
    canonicalTerms: [
      'khawarij', 'kharijites', 'nahrawan', 'no judgment but god',
      'Ø®ÙˆØ§Ø±Ø¬', 'Ù†ÛØ±ÙˆØ§Ù†', 'Ù„Ø§ Ø­Ú©Ù… Ø§Ù„Ø§ Ù„Ù„Û'
    ],
  },
  {
    entityName: 'Bukhl / Miserliness / Stinginess â€” Imam Ali\'s condemnation of misers',
    passageType: 'saying',
    passageNumbers: [378, 126, 3, 33, 2],
    candidatePassages: [
      { type: 'sermon' as PassageType, number: 117 },
      { type: 'saying' as PassageType, number: 378 },
      { type: 'saying' as PassageType, number: 126 },
      { type: 'saying' as PassageType, number: 3 },
      { type: 'saying' as PassageType, number: 33 },
      { type: 'saying' as PassageType, number: 2 },
    ],
    canonicalTerms: [
      'miser', 'miserly', 'miserliness', 'stingy', 'stinginess', 'niggardly', 'niggardliness',
      'avarice', 'avaricious', 'rebuking misers', 'rebuking stingy',
      'bukheel', 'bakheel', 'bukhil', 'bakhil', 'bukhl', 'kanjoos', 'kanjosi',
      'bukheel insan', 'bakheel insan', 'bukheel shakhs',
      'about bukheel', 'about bukhl', 'about miser', 'about miserliness', 'about stingy',
      'Ø¨Ø®Ù„', 'Ø¨Ø®ÛŒÙ„', 'Ø¨Ø®ÛŒÙ„ÛŒ', 'Ú©Ù†Ø¬ÙˆØ³', 'Ú©Ù†Ø¬ÙˆØ³ÛŒ', 'Ø¨Ø®ÛŒÙ„ Ø´Ø®Øµ', 'Ø¨Ø®ÛŒÙ„ Ø§Ù†Ø³Ø§Ù†',
      'Ø¨Ø®ÛŒÙ„ÙˆÚº Ú©ÛŒ Ù…Ø°Ù…Øª', 'Ù…Ø§Ù„ Ù…ÛŒÚº Ø¨Ø®Ù„', 'Ù†ÙØ³ Ù…ÛŒÚº Ø¨Ø®Ù„',
    ],
  },
  {
    entityName: 'Kibr / Arrogance / Pride â€” Imam Ali\'s condemnation of arrogance',
    passageType: 'saying',
    passageNumbers: [46, 160, 349, 379],
    candidatePassages: [
      { type: 'saying' as PassageType, number: 46 },
      { type: 'saying' as PassageType, number: 160 },
      { type: 'saying' as PassageType, number: 349 },
      { type: 'sermon' as PassageType, number: 192 },
    ],
    canonicalTerms: [
      'arrogance', 'arrogant', 'pride', 'proud', 'haughtiness', 'haughty', 'vanity', 'vain',
      'kibr', 'takabbur', 'mutakabbir', 'kibra',
      'ØªÚ©Ø¨Ø±', 'Ù…ØªÚ©Ø¨Ø±', 'ØºØ±ÙˆØ±', 'Ú¯Ú¾Ù…Ù†Úˆ',
    ],
  },
  {
    entityName: 'Hasad / Envy / Jealousy â€” Imam Ali\'s guidance on envy',
    passageType: 'saying',
    passageNumbers: [219, 256],
    candidatePassages: [
      { type: 'saying' as PassageType, number: 219 },
      { type: 'saying' as PassageType, number: 256 },
    ],
    canonicalTerms: [
      'envy', 'envious', 'jealousy', 'jealous',
      'hasad', 'jealousy of others',
      'Ø­Ø³Ø¯', 'Ø­Ø§Ø³Ø¯', 'Ø±Ø´Ú©',
    ],
  },
  {
    entityName: 'Tawadu / Humility â€” Imam Ali on humbleness',
    passageType: 'saying',
    passageNumbers: [113, 207],
    candidatePassages: [
      { type: 'saying' as PassageType, number: 113 },
      { type: 'saying' as PassageType, number: 207 },
    ],
    canonicalTerms: [
      'humility', 'humble', 'humbleness', 'modesty', 'modest',
      'tawadu', 'tawadhu', 'khaksar', 'khaksari',
      'ØªÙˆØ§Ø¶Ø¹', 'Ø¹Ø§Ø¬Ø²ÛŒ', 'Ø®Ø§Ú©Ø³Ø§Ø±ÛŒ',
    ],
  },
];

export class HybridSearchEngine {
  private static allPassages: any[] = canonicalPassagesJson as any[];

  /**
   * Normalizes Arabic text by removing tashkeel / harakat, normalizing alef, yaa, taa marbutah,
   * and standardizing Arabic and Western punctuation and whitespace.
   */
  public static normalizeArabic(text: string): string {
    if (!text) return '';
    return text
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // remove harakat / tashkeel & tatweel
      .replace(/[Ø¥Ø£Ø¢Ø§]/g, 'Ø§')
      .replace(/[ÙŠÙ‰]/g, 'ÙŠ')
      .replace(/[Ø©Ù‡]/g, 'Ù‡')
      .replace(/[\u060C\u061B\u061F\u06D4.,\/#!$%\^&\*;:{}=\-_`~()Â«Â»ØŸ?!\n\r\[\]]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  /**
   * Cached pre-normalized Arabic corpus of all 799 canonical discourses for ultra-fast substring matching.
   */
  private static cachedNormalizedPassages: {
    type: PassageType;
    number: number;
    title: string;
    normArabic: string;
  }[] = (canonicalPassagesJson as any[]).map((p) => {
    const pType = (p.chapter || 'saying').toLowerCase() as PassageType;
    const pNum = typeof p.number === 'number' ? p.number : parseInt(p.number, 10);
    return {
      type: pType,
      number: pNum,
      title: p.title || '',
      normArabic: HybridSearchEngine.normalizeArabic(p.arabicText || ''),
    };
  });

  /**
   * Resolves raw Arabic quotations (e.g. from sermons, letters, sayings) to their exact canonical discourse
   * by matching normalized multi-word n-gram sequences against the entire 799-discourse corpus.
   */
  public static resolveArabicQuotePassage(query: string): { type: PassageType; number: number } | null {
    if (!query || !/[\u0600-\u06FF]/.test(query)) return null;

    const normQ = this.normalizeArabic(query);
    const words = normQ.split(' ').filter((w) => w.length > 1);
    if (words.length < 3) return null;

    // For longer quotes (>= 6 words), require at least 5 words or substantial phrase length
    // to prevent common liturgical formulas (e.g. "Ù„Ø§ Ø§Ù„Ù‡ Ø§Ù„Ø§ Ù‡Ùˆ", "Ø§Ù„Ø­Ù…Ø¯ Ù„Ù„Ù‡ Ø§Ù„Ø°ÙŠ") from creating false matches
    const minSize = words.length >= 6 ? Math.min(5, words.length) : 3;

    let bestMatch: { type: PassageType; number: number; size: number } | null = null;
    let maxPhraseLen = 0;

    for (let size = Math.min(words.length, 12); size >= minSize; size--) {
      for (let i = 0; i <= words.length - size; i++) {
        const phrase = words.slice(i, i + size).join(' ');
        if (phrase.length < 12) continue;

        // Skip ubiquitous short liturgical formulas if they are the only match
        if (
          size <= 4 &&
          (phrase === 'Ù„Ø§ Ø§Ù„Ù‡ Ø§Ù„Ø§ Ù‡Ùˆ' ||
            phrase === 'Ø§Ù„Ø­Ù…Ø¯ Ù„Ù„Ù‡ Ø§Ù„Ø°ÙŠ' ||
            phrase === 'ØµÙ„ÙŠ Ø§Ù„Ù„Ù‡ Ø¹Ù„ÙŠÙ‡' ||
            phrase === 'Ø§Ù…Ø§ Ø¨Ø¹Ø¯ ÙØ§Ù†')
        ) {
          continue;
        }

        for (const p of this.cachedNormalizedPassages) {
          if (p.normArabic.includes(phrase)) {
            if (phrase.length > maxPhraseLen) {
              maxPhraseLen = phrase.length;
              bestMatch = { type: p.type, number: p.number, size };
            }
          }
        }
      }
      const current: { type: PassageType; number: number; size: number } | null = bestMatch;
      if (current && current.size >= 4) break;
    }

    const finalMatch: { type: PassageType; number: number; size: number } | null = bestMatch;
    return finalMatch ? { type: finalMatch.type, number: finalMatch.number } : null;
  }

  /**
   * Extracts an explicitly referenced passage type and number from any English or Urdu query.
   * e.g. "tell me about letter no 31" -> { type: 'letter', number: 31 }
   * e.g. "Ø®Ø·Ø¨Û Ù†Ù…Ø¨Ø± 193" -> { type: 'sermon', number: 193 }
   */
  public static extractExplicitPassage(query: string): { type: PassageType; number: number } | null {
    const q = query.toLowerCase().trim();

    // 1. English patterns: letter 31, letter no 31, sermon #3, saying 81, dua 1
    const enMatch = q.match(/\b(letter|sermon|khutbah?|saying|maxim|aphorism|dua|supplication)\s*(?:no\.?|#|number)?\s*(\d+)\b/i);
    if (enMatch) {
      const rawType = enMatch[1].toLowerCase();
      const type: PassageType =
        rawType.startsWith('letter') ? 'letter' :
        rawType.startsWith('sermon') || rawType.startsWith('khutba') ? 'sermon' :
        rawType.startsWith('dua') || rawType.startsWith('supplication') ? 'dua' : 'saying';
      return { type, number: parseInt(enMatch[2], 10) };
    }

    // 2. Urdu patterns: Ø®Ø·Ø¨Û Ù†Ù…Ø¨Ø± 3, Ù…Ú©ØªÙˆØ¨ 31, Ø®Ø· 53, Ø­Ú©Ù…Øª 81, Ø¯Ø¹Ø§ 1
    const urduMatch = q.match(/(Ø®Ø·Ø¨Û|Ø®Ø·Ø¨Û’|Ù…Ú©ØªÙˆØ¨|Ø®Ø·|Ø­Ú©Ù…Øª|Ù‚ÙˆÙ„|Ø¯Ø¹Ø§)\s*(?:Ù†Ù…Ø¨Ø±|Ù†Ù…Ø¨Ø±ØŸ)?\s*(\d+)/i) ||
                      q.match(/(\d+)\s*(?:ÙˆØ§Úº|ÙˆÛŒÚº)?\s*(Ø®Ø·Ø¨Û|Ù…Ú©ØªÙˆØ¨|Ø®Ø·|Ø­Ú©Ù…Øª|Ù‚ÙˆÙ„|Ø¯Ø¹Ø§)/i);
    if (urduMatch) {
      const term = urduMatch[1] || urduMatch[2];
      const num = urduMatch[2] && !isNaN(parseInt(urduMatch[2])) ? urduMatch[2] : urduMatch[1];
      const type: PassageType =
        (term === 'Ù…Ú©ØªÙˆØ¨' || term === 'Ø®Ø·') ? 'letter' :
        (term === 'Ø®Ø·Ø¨Û' || term === 'Ø®Ø·Ø¨Û’') ? 'sermon' :
        (term === 'Ø¯Ø¹Ø§') ? 'dua' : 'saying';
      return { type, number: parseInt(num, 10) };
    }

    return null;
  }

  /**
   * Resolves query to an exact canonical passage if it matches unique historical entities or canonical discourse titles.
   * When an entity has multiple candidate passages, scores each candidate against query content and returns the best match.
   * e.g. "wasiiyat to imam hassan" -> { type: 'letter', number: 31 }
   * e.g. "lady of heaven" -> { type: 'sermon', number: 202 }  (Fatima burial sermon, NOT sermon #1)
   * e.g. "uthman ibn hunayf" -> { type: 'letter', number: 45 }
   * e.g. "shurayh 80 dinars" -> { type: 'letter', number: 3 }
   * e.g. "ibn muljam deathbed" -> { type: 'letter', number: 47 }
   * e.g. "jihad is one of the doors of paradise" -> { type: 'sermon', number: 27 }
   */
  public static resolveEntityPassage(query: string): { type: PassageType; number: number } | null {
    if (!query) return null;

    // 1. Direct Arabic Quote Match (conclusive exact phrase match)
    const arabicQuote = this.resolveArabicQuotePassage(query);
    if (arabicQuote) {
      return arabicQuote;
    }

    const q = query.toLowerCase().trim();

    // Find the best matching entity (longest canonical term wins for specificity)
    let bestEntityMatch: { entity: EntityMatch; termLength: number } | null = null;

    for (const entity of HISTORICAL_ENTITIES) {
      if (!entity.passageNumbers || entity.passageNumbers.length < 1) continue;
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
    const defaultType: PassageType = entity.passageType || 'sermon';

    // If only 1 candidate, return it directly â€” no scoring needed
    if (entity.passageNumbers!.length === 1) {
      return { type: defaultType, number: entity.passageNumbers![0] };
    }

    // Multiple candidates â€” score each against the actual query content to pick the most relevant one
    const queryTokens = q
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'Â«Â»]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length > 1);

    // Expand transliteration variations (e.g. hussain <-> husayn, hasan <-> hassan)
    const expandedTokens = new Set<string>();
    for (const t of queryTokens) {
      expandedTokens.add(t);
      if (t.includes('ss')) expandedTokens.add(t.replace(/ss/g, 's'));
      if (t.includes('hus')) {
        expandedTokens.add('husayn');
        expandedTokens.add('hussain');
        expandedTokens.add('husain');
        expandedTokens.add('Ø­Ø³ÛŒÙ†');
      }
      if (t.includes('has')) {
        expandedTokens.add('hasan');
        expandedTokens.add('hassan');
        expandedTokens.add('Ø­Ø³Ù†');
      }
      if (t.includes('fatim')) {
        expandedTokens.add('fatima');
        expandedTokens.add('fatimah');
        expandedTokens.add('ÙØ§Ø·Ù…');
      }
      if (t.includes('mehdi') || t.includes('mahdi')) {
        expandedTokens.add('mahdi');
        expandedTokens.add('mehdi');
        expandedTokens.add('Ù…ÛØ¯ÛŒ');
        expandedTokens.add('Ù…Ù„Ø§Ø­Ù…');
        expandedTokens.add('future');
      }
      if (t.includes('zaman')) {
        expandedTokens.add('zaman');
        expandedTokens.add('zamana');
        expandedTokens.add('Ø²Ù…Ø§Ù†Û');
        expandedTokens.add('Ù‚Ø§Ø¦Ù…');
        expandedTokens.add('hujjah');
      }
    }

    // Build candidate list from candidatePassages or passageNumbers
    const candidates: Array<{ type: PassageType; number: number }> =
      entity.candidatePassages && entity.candidatePassages.length > 0
        ? entity.candidatePassages
        : (entity.passageNumbers || []).map((num) => ({ type: defaultType, number: num }));

    let bestScore = -1;
    let bestPassage: { type: PassageType; number: number } = candidates[0];

    for (const cand of candidates) {
      const passage = this.allPassages.find((p) => {
        const pt = (p.chapter || 'saying').toLowerCase() as PassageType;
        const pn = typeof p.number === 'number' ? p.number : parseInt(p.number, 10);
        return pt === cand.type && pn === cand.number;
      });

      if (!passage) continue;

      const pType = (passage.chapter || 'saying').toLowerCase() as PassageType;
      const pTitle = (passage.title || '').toLowerCase();
      const pEng = (passage.translationText || '').toLowerCase();
      const pUrdu = (passage.urduTranslation || '').toLowerCase();
      const pTopics = ((passage.topics || []) as string[]).join(' ').toLowerCase();

      let score = 0;
      for (const token of expandedTokens) {
        if (pTitle.includes(token)) score += 10;
        if (pEng.includes(token)) score += 3;
        if (pUrdu.includes(token)) score += 3;
        if (pTopics.includes(token)) score += 2;
      }

      if (score > bestScore) {
        bestScore = score;
        bestPassage = { type: pType, number: cand.number };
      }
    }

    return bestPassage;
  }

  /**
   * Resolves an explicitly requested passage or, if the user query is a follow-up or
   * pronoun inquiry (e.g. "yes", "read completely", "what was the content of letter", "explain it"),
   * resolves the active passage from sliding conversation history.
   */
  public static resolveContextualPassage(
    query: string,
    historySummary?: string | null
  ): { type: PassageType; number: number } | null {
    // 1. Direct explicit in current query
    const direct = this.extractExplicitPassage(query) || this.resolveEntityPassage(query);
    if (direct) return direct;

    if (!historySummary) return null;

    const trimmed = query.trim().toLowerCase();

    // 2. Follow-up intent detection (strictly conversational follow-ups and referential pronouns)
    const isAffirmative =
      /^(yes|yeah|sure|yep|yup|ok|okay|please|read|show|read completely|show full|show full text|full text|read full|complete)$/i.test(trimmed) ||
      /^(Ø¬ÛŒ ÛØ§Úº|ÛØ§Úº|Ø¬ÛŒ|Ù…Ú©Ù…Ù„ Ù¾Ú‘Ú¾Ø§Ø¦ÛŒÚº|Ù…Ú©Ù…Ù„ Ù…ØªÙ†|Ù¾ÙˆØ±Ø§ Ù¾Ú‘Ú¾Ø§Ø¦ÛŒÚº|Ø¯Ú©Ú¾Ø§Ø¦ÛŒÚº|Ø¬ÛŒ Ø¶Ø±ÙˆØ±|ÛØ§Úº Ø¬ÛŒ)$/.test(trimmed);

    const isDemonstrativeFollowUp =
      /\b(this|that|it|above|previous|earlier)\b/i.test(trimmed) &&
      /\b(sermon|letter|saying|khutbah|maktub|hikmah|passage|discourse|text|one|above|meaning|translation|summary|explain|detail|content)\b/i.test(trimmed);

    const isUrduFollowUp =
      /(Ø§Ø³ Ú©Ø§|Ø§Ø³ Ú©Û’|Ø§Ø³ Ú©ÛŒ|Ø§ÙˆÙ¾Ø± ÙˆØ§Ù„Û’|Ù¾Ú†Ú¾Ù„Û’|Ù¾ÛÙ„Û’ ÙˆØ§Ù„Û’)\s*(Ù…Ø·Ù„Ø¨|ØªØ±Ø¬Ù…Û|ØªÙØµÛŒÙ„|Ø®Ù„Ø§ØµÛ|Ù…ØªÙ†|Ø®Ø·Ø¨Û|Ù…Ú©ØªÙˆØ¨|Ø®Ø·|Ú©Ù„Ø§Ù…)/.test(trimmed) ||
      /^(Ø§Ø³ Ú©ÛŒ ÙˆØ¶Ø§Ø­Øª|Ø§Ø³ Ú©Ø§ Ù…Ø·Ù„Ø¨|Ø§Ø³ Ú©Ø§ ØªØ±Ø¬Ù…Û|Ø§Ø³ Ú©Ø§ Ø®Ù„Ø§ØµÛ|Ø§ÙˆÙ¾Ø± ÙˆØ§Ù„Ø§ Ø¬ÙˆØ§Ø¨|Ø§ÙˆÙ¾Ø± ÙˆØ§Ù„Ø§)/.test(trimmed);

    const isContinuationFollowUp =
      /\b(pura|poora|mukammal|full|complete|entire|unabridged)\s*(khutba|khutbah|sermon|letter|maktub|saying|hikmah|text|kalam)?\b/i.test(trimmed) ||
      /\b(share|read|show|give|tell)\s*(me\s*)?(with\s*)?(urdu|english)?\s*(translation|tarjuma|text|full|complete)?\b/i.test(trimmed) ||
      /\b(share\s*kro|share\s*karo|sunao|batao|dikhao|bhejo|parhao|parhein)\b/i.test(trimmed) ||
      /\b(with\s*urdu\s*translation|in\s*urdu|urdu\s*tarjuma|with\s*english\s*translation|in\s*english)\b/i.test(trimmed);

    const isFollowUp = isAffirmative || isDemonstrativeFollowUp || isUrduFollowUp || isContinuationFollowUp;

    if (!isFollowUp) return null;

    // 3. Scan sliding history backwards from most recent message
    const lines = historySummary.split('\n').reverse();
    for (const line of lines) {
      // First check for explicit [REFERENCED: CATEGORY #NUMBER] tag
      const refMatch = line.match(/\[REFERENCED:\s*(SERMON|LETTER|SAYING|DUA)\s*#(\d+)\]/i);
      if (refMatch) {
        const type = refMatch[1].toLowerCase() as PassageType;
        const number = parseInt(refMatch[2], 10);
        return { type, number };
      }

      const found = this.extractExplicitPassage(line) || this.resolveEntityPassage(line);
      if (found) {
        // Enforce category filter if current message narrowed it
        const wantsLetter = /\bletter\b|Ø®Ø·\b|Ù…Ú©ØªÙˆØ¨\b|maktub\b/i.test(query);
        const wantsSermon = /\bsermon\b|Ø®Ø·Ø¨Û\b|khutba\b|khutbah\b/i.test(query);
        const wantsDua = /\bdua\b|Ø¯Ø¹Ø§\b/i.test(query);
        const wantsSaying = /\bsaying\b|Ø­Ú©Ù…Øª\b|hikmah\b/i.test(query);

        if (wantsLetter && found.type !== 'letter') continue;
        if (wantsSermon && found.type !== 'sermon') continue;
        if (wantsDua && found.type !== 'dua') continue;
        if (wantsSaying && found.type !== 'saying') continue;

        return found;
      }
    }

    return null;
  }

  /**
   * Performs high-precision lexical and entity search across the entire 799 canonical corpus.
   */
  public static searchLexical(
    query: string,
    limit: number = 6,
    filters?: { passageType?: PassageType; passageNumber?: number }
  ): RetrievedDocument[] {
    const rawLower = query.toLowerCase().trim();
    if (!rawLower) return [];

    // Extract explicit passage or resolve from historical entity mapping
    const explicitPassage = this.extractExplicitPassage(query) || this.resolveEntityPassage(query);

    let requestedType: PassageType | undefined = filters?.passageType || explicitPassage?.type;
    let requestedNumber: number | undefined = filters?.passageNumber !== undefined ? filters.passageNumber : explicitPassage?.number;

    // 1. Detect Category Intent from query keywords if still undefined
    if (!requestedType) {
      if (/\bletter\b|\bletters\b|Ø®Ø·\b|Ù…Ú©ØªÙˆØ¨\b|Ù…Ú©ØªÙˆØ¨Ø§Øª\b/.test(rawLower)) {
        requestedType = 'letter';
      } else if (/\bsermon\b|\bsermons\b|Ø®Ø·Ø¨Û\b|Ø®Ø·Ø¨Ø§Øª\b/.test(rawLower)) {
        requestedType = 'sermon';
      } else if (/\bsaying\b|\bsayings\b|\bmaxim\b|\baphorism\b|Ø­Ú©Ù…Øª\b|Ù‚ÙˆÙ„\b|Ø§Ù‚ÙˆØ§Ù„\b/.test(rawLower)) {
        requestedType = 'saying';
      } else if (/\bdua\b|\bprayer\b|\bsupplication\b|Ø¯Ø¹Ø§\b|Ù…Ù†Ø§Ø¬Ø§Øª\b/.test(rawLower)) {
        requestedType = 'dua';
      }
    }

    // 2. Extract Specific Number if mentioned and not yet resolved
    if (requestedNumber === undefined) {
      const numMatch = rawLower.match(/(?:letter|sermon|saying|khutba|Ø®Ø·|Ù…Ú©ØªÙˆØ¨|Ø­Ú©Ù…Øª)\s*(?:#|no\.?|number)?\s*(\d+)/i) ||
                       rawLower.match(/(\d+)\s*(?:Ù†Ù…Ø¨Ø±|Ø®Ø·|Ø®Ø·Ø¨Û|Ø­Ú©Ù…Øª)/i);
      if (numMatch) {
        requestedNumber = parseInt(numMatch[1], 10);
      }
    }

    // 3. Resolve Historical Entities & Aliases
    const matchedEntities: EntityMatch[] = [];
    for (const entity of HISTORICAL_ENTITIES) {
      for (const term of entity.canonicalTerms) {
        if (rawLower.includes(term.toLowerCase())) {
          matchedEntities.push(entity);
          break;
        }
      }
    }

    // Tokenize terms (ignoring common grammatical noise)
    const normArabicQuery = /[\u0600-\u06FF]/.test(rawLower) ? HybridSearchEngine.normalizeArabic(rawLower) : '';
    const stopWords = new Set([
      'the', 'is', 'at', 'which', 'on', 'and', 'a', 'an', 'in', 'that', 'to', 'for',
      'show', 'me', 'what', 'imam', 'ali', 'write', 'wrote', 'says', 'said', 'tell',
      'things', 'thing', 'mentioned', 'mention', 'mentions', 'about', 'hazrat', 'say',
      'does', 'did', 'do', 'any', 'all', 'give', 'detail', 'details', 'us', 'are', 'was',
      'related', 'regarding', 'concerning', 'explain', 'explanation', 'view', 'views',
      'personality', 'personalities', 'person', 'quote', 'quotes', 'reference', 'references',
      // Common prepositions & pronouns causing false-positive BM25 ties
      'of', 'from', 'his', 'her', 'by', 'with', 'its', 'our', 'your', 'their', 'my',
      'he', 'she', 'they', 'we', 'it', 'this', 'these', 'those', 'be', 'been', 'has',
      'have', 'had', 'will', 'would', 'shall', 'should', 'may', 'might', 'can', 'could',
      'not', 'no', 'nor', 'but', 'or', 'so', 'yet', 'as', 'up', 'out', 'if', 'then',
      'than', 'when', 'where', 'who', 'whom', 'whose', 'how', 'why', 'each', 'every',
      'some', 'such', 'into', 'through', 'over', 'under', 'after', 'before', 'between'
    ]);
    const tokens = rawLower
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'Â«Â»]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length > 1 && !stopWords.has(t));

    // Roman Urdu moral/ethical topic expansion for BM25 matching
    const romanUrduTopicExpansion: Record<string, string[]> = {
      'bukheel': ['miser', 'miserly', 'stingy', 'niggardly', 'miserliness'],
      'bakheel': ['miser', 'miserly', 'stingy', 'niggardly', 'miserliness'],
      'bukhil':  ['miser', 'miserly', 'stingy', 'miserliness'],
      'bakhil':  ['miser', 'miserly', 'stingy', 'miserliness'],
      'bukhl':   ['miserliness', 'stinginess', 'avarice', 'miser'],
      'kanjoos': ['miser', 'stingy', 'niggardly'],
      'kanjosi': ['miserliness', 'stinginess'],
      'hasad':   ['envy', 'jealousy', 'envious', 'jealous'],
      'kibr':    ['pride', 'arrogance', 'haughtiness', 'arrogant'],
      'takabbur':['arrogance', 'pride', 'haughtiness', 'arrogant'],
      'tawadu':  ['humility', 'humbleness', 'modest', 'humble'],
      'tawadhu': ['humility', 'humbleness', 'modest', 'humble'],
      'khaksar': ['humble', 'humility', 'modest'],
      'sabr':    ['patience', 'patient', 'endurance', 'perseverance'],
      'tawakkul':['reliance', 'trust', 'allah', 'god'],
      'zulm':    ['oppression', 'injustice', 'tyrant', 'tyranny'],
      'adl':     ['justice', 'equity', 'fair', 'fairness'],
      'khiyanat':['betrayal', 'treachery', 'dishonest', 'dishonesty'],
      'wafa':    ['loyalty', 'faithful', 'fidelity'],
      'sakhawat':['generosity', 'generous', 'munificent'],
      'duniya':  ['world', 'worldly', 'material'],
      'akhirat': ['hereafter', 'afterlife', 'next world'],
      'ilm':     ['knowledge', 'scholar', 'learned', 'wisdom'],
      'jahil':   ['ignorant', 'ignorance', 'fool', 'foolish'],
      'taqwa':   ['piety', 'pious', 'righteousness'],
      'munafiq': ['hypocrite', 'hypocrisy', 'hypocritical'],
      'fitna':   ['mischief', 'strife', 'discord', 'sedition'],
      'insan':   ['man', 'human', 'creature', 'people'],
      'brey':    ['about', 'regarding', 'concerning'],
      'bary':    ['about', 'regarding', 'concerning'],
    };
    const expandedTokenSet = new Set(tokens);
    for (const token of tokens) {
      const expansions = romanUrduTopicExpansion[token];
      if (expansions) { for (const exp of expansions) expandedTokenSet.add(exp); }
    }
    const finalTokens = Array.from(expandedTokenSet);

    const scoredPassages: { passage: any; score: number }[] = [];

    for (const p of this.allPassages) {
      const pType = (p.chapter || 'saying').toLowerCase() as PassageType;
      const pNum = typeof p.number === 'number' ? p.number : parseInt(p.number, 10);

      // If user specified an exact number and type, guarantee absolute top score
      if (requestedNumber !== undefined && pNum === requestedNumber) {
        if (!requestedType || pType === requestedType) {
          scoredPassages.push({ passage: p, score: 2500.0 });
          continue;
        }
      }

      let score = 0;

      // Direct normalized Arabic phrase match bonus
      if (normArabicQuery && normArabicQuery.length >= 10) {
        const pNorm = HybridSearchEngine.normalizeArabic(p.arabicText || '');
        if (pNorm.includes(normArabicQuery)) {
          score += 2000.0;
        }
      }

      // Entity match bonus
      for (const entity of matchedEntities) {
        if (entity.passageNumbers?.includes(pNum)) {
          score += 150.0;
        }
      }

      // Category match
      if (requestedType && pType === requestedType) {
        score += 2.0;
      }

      const pTitle = (p.title || '').toLowerCase();
      const pArabic = (p.arabicText || '').toLowerCase();
      const pEnglish = (p.translationText || '').toLowerCase();
      const pUrdu = (p.urduTranslation || '').toLowerCase();
      const pTopics = (p.topics || []).join(' ').toLowerCase();

      // Token matching
      for (const token of finalTokens) {
        if (pTitle.includes(token)) score += 3.5;
        if (pArabic.includes(token)) score += 2.5;
        if (pUrdu.includes(token)) score += 2.5;
        if (pEnglish.includes(token)) score += 2.0;
        if (pTopics.includes(token)) score += 1.5;
      }

      if (score > 1.5) {
        scoredPassages.push({ passage: p, score });
      }
    }

    // Sort descending by relevance score
    scoredPassages.sort((a, b) => b.score - a.score);

    // Map to RetrievedDocument format
    return scoredPassages.slice(0, limit).map(({ passage: p, score }) => {
      const pType = (p.chapter || 'saying').toLowerCase() as PassageType;
      const pNum = typeof p.number === 'number' ? p.number : parseInt(p.number, 10);

      return {
        id: `lexical_${pType}_${pNum}`,
        content: p.translationText || p.urduTranslation || p.arabicText || '',
        metadata: {
          book: 'Nahj al-Balagha',
          sourceId: `src_${pType}_${pNum}`,
          passageType: pType,
          passageNumber: pNum,
          passageTitle: p.title || null,
          language: 'english',
          translator: p.translator || 'Syed Ali Reza / Allama Zeeshan Haider Jawadi',
          contentType: 'translation',
          commentaryAuthor: null,
          chapter: pType,
          section: p.section || pType,
          chunkIndex: 0,
          totalChunks: 1,
          arabicOriginal: p.arabicText || null,
          urduTranslation: p.urduTranslation || null,
          topics: p.topics || [],
          ingestedAt: new Date().toISOString(),
          chunkSize: (p.translationText || p.arabicText || '').length,
        },
        score: Math.min(1.0, score / 15.0),
      };
    });
  }

  /**
   * Retrieves a verified canonical document directly from the complete corpus
   */
  public static getExactPassage(type: PassageType, number: number): RetrievedDocument | null {
    const found = this.allPassages.find((p) => {
      const pType = (p.chapter || 'saying').toLowerCase() as PassageType;
      const pNum = typeof p.number === 'number' ? p.number : parseInt(p.number, 10);
      return pType === type && pNum === number;
    });

    if (!found) return null;

    const pType = (found.chapter || 'saying').toLowerCase() as PassageType;
    const pNum = typeof found.number === 'number' ? found.number : parseInt(found.number, 10);

    return {
      id: `doc_${pType}_${pNum}`,
      content: found.translationText || found.arabicText || '',
      metadata: {
        book: 'Nahj al-Balagha',
        sourceId: `src_${pType}_${pNum}`,
        passageType: pType,
        passageNumber: pNum,
        passageTitle: found.title || `${pType.toUpperCase()} #${pNum}`,
        language: 'english',
        translator: found.translator || 'Syed Ali Reza / Allama Zeeshan Haider Jawadi',
        contentType: 'translation',
        commentaryAuthor: null,
        chapter: pType,
        section: found.section || pType,
        chunkIndex: 0,
        totalChunks: 1,
        arabicOriginal: found.arabicText || null,
        urduTranslation: found.urduTranslation || null,
        topics: found.topics || [],
        ingestedAt: new Date().toISOString(),
        chunkSize: (found.translationText || found.arabicText || '').length,
      },
      score: 1.0,
    };
  }
}


