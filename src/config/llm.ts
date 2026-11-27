import { ChatOpenAI } from '@langchain/openai';
import { BaseChatModel } from '@langchain/core/language_models/chat_models';

export type LLMProvider = 'openai' | 'openrouter' | 'google';

interface LLMConfig {
  provider: LLMProvider;
  model: string;
  temperature?: number;
  maxTokens?: number;
  timeoutMs?: number;
}

/**
 * Curated, benchmark-verified free OpenRouter models that produce clean Urdu, Arabic, and English
 * without random openrouter/free small-model token corruption or multi-minute stalls.
 */
export const OPENROUTER_TEXT_MODELS = [
  'nvidia/nemotron-3.5-lightning:free',
  'nvidia/nemotron-3.5-super-vl:free',
  'particle-ai/particle-1:free',
  'google/gemma-4-31b-it:free',
] as const;

export const OPENROUTER_VISION_MODELS = [
  'nvidia/nemotron-3.5-super-vl:free',
  'particle-ai/particle-1:free',
  'google/gemma-4-31b-it:free',
  'google/gemma-4-26b-a4b-it:free',
] as const;

const LEGACY_BROKEN_DEFAULTS = new Set(['google/gemini-2.5-flash', 'openrouter/free', '']);

const configuredModel = (process.env.LLM_MODEL || '').trim();
const defaultModel = !LEGACY_BROKEN_DEFAULTS.has(configuredModel)
  ? configuredModel
  : OPENROUTER_TEXT_MODELS[0];

const defaultConfig: LLMConfig = {
  provider:
    (process.env.LLM_PROVIDER as LLMProvider) ||
    (process.env.OPENAI_API_KEY?.startsWith('sk-or-v1-') || process.env.OPENROUTER_API_KEY
      ? 'openrouter'
      : 'openai'),
  model: defaultModel,
  temperature: 0.25,
  maxTokens: 1500,
  timeoutMs: 12000,
};

export function isUsingOpenRouter(): boolean {
  const openRouterKey = process.env.OPENROUTER_API_KEY;
  const openAIKey = process.env.OPENAI_API_KEY;
  return (
    defaultConfig.provider === 'openrouter' ||
    Boolean(openRouterKey && !openAIKey) ||
    Boolean(openAIKey?.startsWith('sk-or-v1-')) ||
    Boolean(openRouterKey?.startsWith('sk-or-v1-'))
  );
}

export function getLLMApiKey(): string {
  const openRouterKey = process.env.OPENROUTER_API_KEY;
  const openAIKey = process.env.OPENAI_API_KEY;
  return isUsingOpenRouter()
    ? openRouterKey || openAIKey || 'sk-mock-key'
    : openAIKey || openRouterKey || 'sk-mock-key';
}

export function createLLM(config: Partial<LLMConfig> = {}): BaseChatModel {
  const finalConfig = { ...defaultConfig, ...config };
  const apiKey = getLLMApiKey();
  const isOpenRouter = isUsingOpenRouter() || apiKey.startsWith('sk-or-v1-');

  if (isOpenRouter) {
    let modelName = finalConfig.model;
    if (!modelName.includes('/')) {
      modelName = `openai/${modelName}`;
    }

    return new ChatOpenAI({
      modelName,
      temperature: finalConfig.temperature,
      maxTokens: finalConfig.maxTokens,
      timeout: finalConfig.timeoutMs ?? 12000,
      maxRetries: 0,
      apiKey,
      configuration: {
        baseURL: 'https://openrouter.ai/api/v1',
        defaultHeaders: {
          'HTTP-Referer': 'https://nehjulbalagah.vercel.app',
          'X-Title': 'Nahj al-Balagha Knowledge Platform',
        },
      },
      modelKwargs: {
        reasoning: { effort: 'none' },
      },
    });
  }

  // Direct OpenAI endpoint
  const cleanOpenAIModel = finalConfig.model.replace(/^openai\//, '');
  return new ChatOpenAI({
    modelName: cleanOpenAIModel,
    temperature: finalConfig.temperature,
    maxTokens: finalConfig.maxTokens,
    timeout: finalConfig.timeoutMs ?? 12000,
    maxRetries: 0,
    openAIApiKey: apiKey,
  });
}

/**
 * Shared direct OpenRouter REST invocation with per-attempt AbortSignal timeout and ordered model fallback.
 * Avoids repeating fetch fallback logic across callers.
 */
export type OpenRouterMessageContent =
  | string
  | Array<
      | { type: 'text'; text: string }
      | { type: 'image_url'; image_url: { url: string } }
    >;

export function invokeOpenRouterFallback(
  messages: Array<{ role: 'system' | 'user'; content: OpenRouterMessageContent }>,
  options: {
    isVision?: boolean;
    preferUrduCleanModel?: boolean;
    maxTokens?: number;
    temperature?: number;
    timeoutMs?: number;
    startModelIndex?: number;
    validateText?: (text: string) => boolean;
  } = {}
): Promise<{ text: string; model: string } | null> {
  return _runOpenRouterFallback(messages, options);
}

async function _runOpenRouterFallback(
  messages: Array<{ role: 'system' | 'user'; content: OpenRouterMessageContent }>,
  options: {
    isVision?: boolean;
    preferUrduCleanModel?: boolean;
    maxTokens?: number;
    temperature?: number;
    timeoutMs?: number;
    startModelIndex?: number;
    validateText?: (text: string) => boolean;
  }
): Promise<{ text: string; model: string } | null> {
  const apiKey = getLLMApiKey();
  if (!apiKey || apiKey === 'sk-mock-key') return null;

  const baseCandidates = options.isVision
    ? [...OPENROUTER_VISION_MODELS]
    : options.preferUrduCleanModel
    ? ['nvidia/nemotron-3.5-super-vl:free', 'particle-ai/particle-1:free', 'google/gemma-4-31b-it:free', 'nvidia/nemotron-3.5-lightning:free']
    : [...OPENROUTER_TEXT_MODELS];
  const startIdx = options.startModelIndex ?? 0;
  const candidates = baseCandidates.slice(startIdx);
  const timeoutMs = options.timeoutMs ?? 12000;

  for (const model of candidates) {
    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
          'HTTP-Referer': 'https://nehjulbalagah.vercel.app',
          'X-Title': 'Nahj al-Balagha Knowledge Platform',
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: options.maxTokens ?? 1500,
          temperature: options.temperature ?? 0.25,
          reasoning: { effort: 'none' },
        }),
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (!res.ok) continue;
      const data = await res.json();
      const choice = data.choices?.[0];
      const text = (choice?.message?.content || choice?.message?.reasoning || '').trim();
      if (!text || text.length < 15) continue;
      if (options.validateText && !options.validateText(text)) continue;
      return { text, model };
    } catch {
      // Try next healthy free candidate
    }
  }

  return null;
}

// Singleton instance for general use
let _defaultLLM: BaseChatModel | null = null;

export function getDefaultLLM(): BaseChatModel {
  if (!_defaultLLM) {
    _defaultLLM = createLLM();
  }
  return _defaultLLM;
}

// Vision-capable instance for Nahj Vision image OCR
export function getVisionLLM(): BaseChatModel {
  return createLLM({ model: OPENROUTER_VISION_MODELS[0], temperature: 0.2, timeoutMs: 20000 });
}

// Urdu-fluent model instance (avoids small/English-biased free models corrupting Urdu script)
export function getUrduLLM(): BaseChatModel {
  return createLLM({ model: 'nvidia/nemotron-3.5-super-vl:free', temperature: 0.2, timeoutMs: 14000 });
}

// Lower temperature instance for factual tasks
export function getFactualLLM(): BaseChatModel {
  return createLLM({ temperature: 0.1, timeoutMs: 8000 });
}

// Higher temperature for creative tasks (quiz generation, reflections)
export function getCreativeLLM(): BaseChatModel {
  return createLLM({ temperature: 0.6, timeoutMs: 14000 });
}
