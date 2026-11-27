import { Language } from '../../types/user.types';

export class LanguageDetector {
  /**
   * Accurately detects whether a user's question is in Urdu or English.
   * If the question contains Perso-Arabic script or common Urdu phrasing, it routes to Urdu.
   * If a preference is explicitly passed, it is respected.
   */
  public static detect(text: string, preferredLanguage?: 'english' | 'urdu'): 'english' | 'urdu' {
    if (!text || text.trim().length === 0) {
      return preferredLanguage || 'english';
    }

    const trimmed = text.trim();

    // 1. Check for Arabic / Perso-Arabic script characters (Urdu, Arabic, Persian alphabet)
    const arabicScriptRegex = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g;
    const arabicMatches = trimmed.match(arabicScriptRegex);
    if (arabicMatches && arabicMatches.length > 0) {
      return 'urdu';
    }

    const lower = trimmed.toLowerCase();

    // 2. Explicit request for Urdu takes top priority (even if English query words like "share", "tell", "show" are present)
    const explicitUrduRequests = [
      /\b(in\s+urdu|with\s+urdu|urdu\s+mein|urdu\s+me|urdu\s+tarjuma|urdu\s+translation|to\s+urdu|for\s+urdu)\b/i,
      /\b(pura\s+khutba|poora\s+khutba|mukammal\s+khutba|khutba\s+share|share\s+kro|share\s+karo|batao|bataiye|batayein|sunao|dikhao|bhejo|parhao|parhein)\b/i
    ];
    if (explicitUrduRequests.some((p) => p.test(lower))) {
      return 'urdu';
    }

    // 2.5 Explicit request for English
    const explicitEnglishRequests = [
      /\b(in\s+english|with\s+english|english\s+translation|to\s+english)\b/i
    ];
    if (explicitEnglishRequests.some((p) => p.test(lower))) {
      return 'english';
    }

    // 3. Strong English indicators take priority for Latin text
    const englishPatterns = [
      /\bwhat\b/, /\bhow\b/, /\bwhy\b/, /\bexplain\b/, /\bwho\b/, /\bwhich\b/,
      /\bdescribe\b/, /\btell\b/, /\bwhere\b/, /\bwhen\b/, /\bprinciples\b/,
      /\bgovernance\b/, /\bjustice\b/, /\bcharacter\b/, /\bwisdom\b/
    ];
    if (englishPatterns.some((pattern) => pattern.test(lower))) {
      return 'english';
    }

    // 4. Check for distinct Roman Urdu grammatical constructs
    const distinctUrduPhrases = [
      /\b(ke|key|ki|ka)\s+(bare|barey|baare|baarey|brey|bary)\s+(me|mein)\b/,
      /\b(ki\s+fazilat|ka\s+matlab|kya\s+hai|kya\s+hain|kya\s+kaha|kya\s+farmaya|kya\s+farmaaya)\b/,
      /\b(kaise\s+hai|kyun\s+hai|kesa|kaisa|kaisay|kin\s+logon)\b/,
      /\b(batao|bataiye|batayein|farmaya|farmaaya|farmate|tarjuma|mukammal|poora|pura)\b/,
      /\b(hai|hain|karo|kro|mein|nahi|nahin|hota|hoti|karte|karta)\b/,
    ];
    if (distinctUrduPhrases.some((pattern) => pattern.test(lower))) {
      return 'urdu';
    }

    // 5. Fallback to user explicit preference if provided
    if (preferredLanguage) {
      return preferredLanguage;
    }

    // 5. Default to English for general Latin queries
    return 'english';
  }
}
