import { CatalogProvider, CatalogModel, ProviderUsageResult } from '../types';
import { fetchOpenAiCompatModelIds } from '../shared/fetchModelIds';

// Source: https://api-docs.deepseek.com/guides/thinking_mode/
// Both Chat and Messages use low/high/max for thinking depth. The Chat API
// also accepts none as a mode toggle, but the separate thinking object takes
// precedence and the native Messages effort field does not accept none.
const DEEPSEEK_MODELS: CatalogModel[] = [
  {
    id: 'deepseek-v4-pro',
    label: 'DeepSeek V4 Pro',
    capability: {
      thinking: { effortLevels: ['low', 'high', 'max'] },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 384_000,
      features: { toolUse: true, structuredOutputs: true },
    },
  },
  {
    id: 'deepseek-flash',
    label: 'DeepSeek V4.1 Flash',
    capability: {
      thinking: { effortLevels: ['low', 'high', 'max'] },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 384_000,
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: { toolUse: true, structuredOutputs: true },
    },
  },
  {
    id: 'deepseek-v4-flash',
    label: 'DeepSeek V4 Flash',
    capability: {
      thinking: { effortLevels: ['low', 'high', 'max'] },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 384_000,
      features: { toolUse: true, structuredOutputs: true },
    },
  },
  {
    id: 'deepseek-v4-flash-vision-exp',
    label: 'DeepSeek V4 Flash Vision (Experimental)',
    capability: {
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 384_000,
      modalities: { input: ['text', 'image'], output: ['text'] },
    },
  },
];

const entry: CatalogProvider = {
  id: 'deepseek',
  label: 'DeepSeek',
  provider: 'deepseek',
  protocols: ['openai', 'anthropic'],
  baseURLs: {
    openai: 'https://api.deepseek.com',
    anthropic: 'https://api.deepseek.com/anthropic',
  },
  models: DEEPSEEK_MODELS,
  reasoning: {
    openai: [
      { kind: 'effort-scalar', param: 'reasoning_effort' },
      { kind: 'thinking-object', param: 'thinking' },
    ],
  },
  async fetchUsage(apiKey: string): Promise<ProviderUsageResult> {
    const res = await fetch('https://api.deepseek.com/user/balance', {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: 'application/json',
      },
    });
    if (!res.ok) {
      return { ok: false, provider: entry.label, error: `HTTP ${res.status}` };
    }
    const json = (await res.json()) as {
      is_available: boolean;
      balance_infos: Array<{
        currency: string;
        total_balance: string;
        granted_balance: string;
        topped_up_balance: string;
      }>;
    };
    const info = json.balance_infos?.[0];
    if (!info) {
      return {
        ok: false,
        provider: entry.label,
        error: 'Empty balance response',
      };
    }
    const total = parseFloat(info.total_balance);
    return {
      ok: true,
      provider: entry.label,
      balance: {
        remaining: total,
        currency: info.currency,
      },
    };
  },
  fetchModels(apiKey?: string) {
    return fetchOpenAiCompatModelIds(
      entry.baseURLs.openai!,
      'DeepSeek',
      apiKey,
    );
  },
};

export default entry;
