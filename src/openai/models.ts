import { CatalogModel } from '../types';

// Sources: individual OpenAI model pages https://developers.openai.com/api/docs/models
// and https://developers.openai.com/api/docs/guides/reasoning.

export const OPENAI_MODELS: CatalogModel[] = [
  {
    id: 'gpt-6-astra',
    label: 'GPT-6 Astra',
    capability: {
      thinking: {
        effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'],
        alwaysOn: true,
      },
      contextWindowTokens: 1_050_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gpt-6.1-sol',
    label: 'GPT-6.1 Sol',
    capability: {
      thinking: {
        effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'],
        alwaysOn: true,
      },
      contextWindowTokens: 1_050_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gpt-6.1-terra',
    label: 'GPT-6.1 Terra',
    capability: {
      thinking: {
        effortLevels: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
      },
      contextWindowTokens: 1_050_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gpt-6-luna',
    label: 'GPT-6 Luna',
    capability: {
      thinking: {
        effortLevels: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
      },
      contextWindowTokens: 1_050_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gpt-6-sol',
    label: 'GPT-6 Sol',
    capability: {
      thinking: {
        effortLevels: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
      },
      contextWindowTokens: 1_050_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gpt-5.6-sol',
    label: 'GPT-5.6 Sol',
    capability: {
      thinking: {
        effortLevels: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
      },
      contextWindowTokens: 1_050_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gpt-5.6-terra',
    label: 'GPT-5.6 Terra',
    capability: {
      thinking: {
        effortLevels: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
      },
      contextWindowTokens: 1_050_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gpt-5.6-luna',
    label: 'GPT-5.6 Luna',
    capability: {
      thinking: {
        effortLevels: ['none', 'low', 'medium', 'high', 'xhigh', 'max'],
      },
      contextWindowTokens: 1_050_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gpt-5.5',
    label: 'GPT-5.5',
    capability: {
      thinking: { effortLevels: ['none', 'low', 'medium', 'high', 'xhigh'] },
      contextWindowTokens: 1_050_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gpt-5.4',
    label: 'GPT-5.4',
    capability: {
      thinking: { effortLevels: ['none', 'low', 'medium', 'high', 'xhigh'] },
      contextWindowTokens: 1_050_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gpt-5.4-mini',
    label: 'GPT-5.4 Mini',
    capability: {
      thinking: { effortLevels: ['none', 'low', 'medium', 'high', 'xhigh'] },
      contextWindowTokens: 400_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gpt-5.4-nano',
    label: 'GPT-5.4 Nano',
    capability: {
      thinking: { effortLevels: ['none', 'low', 'medium', 'high', 'xhigh'] },
      contextWindowTokens: 400_000,
      maxOutputTokens: 128_000,
      tokenizer: 'openai',
      modalities: { input: ['text', 'image'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
];
