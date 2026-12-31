import type { CatalogProvider } from '../types';
import { fetchOpenAiCompatModelIds } from '../shared/fetchModelIds';

const baseURL = 'https://www.freeai.com/api/v1';

const entry: CatalogProvider = {
  id: 'freeai',
  label: 'FreeAI',
  provider: 'freeai',
  protocols: ['openai'],
  baseURLs: { openai: baseURL },
  // https://www.freeai.com/docs — use fetchModels for the rotating list
  // of individual models. The output limit depends on the selected model.
  models: [
    {
      id: 'auto/coding:free',
      label: 'Auto Coding',
      capability: { contextWindowTokens: 128_000, features: { toolUse: true } },
    },
    {
      id: 'auto/chat:free',
      label: 'Auto Chat',
      capability: { contextWindowTokens: 128_000, features: { toolUse: true } },
    },
    {
      id: 'auto/reasoning:free',
      label: 'Auto Reasoning',
      capability: {
        contextWindowTokens: 128_000,
        features: { toolUse: true },
        thinking: { effortLevels: ['low', 'medium', 'high'] },
      },
    },
  ],
  reasoning: {
    openai: { kind: 'effort-scalar', param: 'reasoning_effort' },
  },
  async fetchModels(apiKey?: string) {
    const key = apiKey?.trim();
    if (!key) {
      return { ok: false, provider: entry.label, error: 'apiKey required' };
    }
    return fetchOpenAiCompatModelIds(baseURL, entry.label, key);
  },
};

export default entry;
