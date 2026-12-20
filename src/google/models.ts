import { CatalogModel } from '../types';

// Sources: https://ai.google.dev/gemini-api/docs/openai#thinking
// https://docs.cloud.google.com/gemini/platform/models/capabilities/thinking

export const GOOGLE_MODELS: CatalogModel[] = [
  {
    id: 'gemini-4-argon',
    label: 'Gemini 4 Argon',
    capability: {
      thinking: { effortLevels: ['low', 'medium', 'high'], alwaysOn: true },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video', 'file'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gemini-3.8-flash',
    label: 'Gemini 3.8 Flash',
    capability: {
      thinking: { effortLevels: ['low', 'medium', 'high'], alwaysOn: true },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video', 'file'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gemini-3.7-flash',
    label: 'Gemini 3.7 Flash',
    capability: {
      thinking: { effortLevels: ['low', 'medium', 'high'], alwaysOn: true },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video', 'file'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gemini-3.6-flash',
    label: 'Gemini 3.6 Flash',
    capability: {
      thinking: {
        effortLevels: ['minimal', 'low', 'medium', 'high'],
        alwaysOn: true,
      },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video', 'file'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gemini-3.5-flash',
    label: 'Gemini 3.5 Flash',
    capability: {
      thinking: {
        effortLevels: ['minimal', 'low', 'medium', 'high'],
        alwaysOn: true,
      },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video', 'file'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gemini-3.1-pro-preview',
    label: 'Gemini 3.1 Pro Preview',
    capability: {
      thinking: { effortLevels: ['low', 'medium', 'high'], alwaysOn: true },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video', 'file'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gemini-3-flash-preview',
    label: 'Gemini 3 Flash Preview',
    capability: {
      thinking: {
        effortLevels: ['minimal', 'low', 'medium', 'high'],
        alwaysOn: true,
      },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video', 'file'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gemini-3.5-flash-lite',
    label: 'Gemini 3.5 Flash-Lite',
    capability: {
      thinking: {
        effortLevels: ['minimal', 'low', 'medium', 'high'],
        alwaysOn: true,
      },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video', 'file'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gemini-3.1-flash-lite',
    label: 'Gemini 3.1 Flash-Lite',
    capability: {
      thinking: {
        effortLevels: ['minimal', 'low', 'medium', 'high'],
        alwaysOn: true,
      },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video', 'file'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gemini-2.5-pro',
    label: 'Gemini 2.5 Pro',
    capability: {
      thinking: {
        effortLevels: ['minimal', 'low', 'medium', 'high'],
        budgetTokens: { min: 128, max: 32768 },
        alwaysOn: true,
        allowCombined: false,
      },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video', 'file'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gemini-2.5-flash',
    label: 'Gemini 2.5 Flash',
    capability: {
      thinking: {
        effortLevels: ['none', 'minimal', 'low', 'medium', 'high'],
        budgetTokens: { min: 1, max: 24576 },
        allowCombined: false,
      },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
  {
    id: 'gemini-2.5-flash-lite',
    label: 'Gemini 2.5 Flash-Lite',
    capability: {
      thinking: {
        effortLevels: ['none', 'minimal', 'low', 'medium', 'high'],
        budgetTokens: { min: 512, max: 24576 },
        allowCombined: false,
      },
      contextWindowTokens: 1_048_576,
      maxOutputTokens: 65_536,
      modalities: {
        input: ['text', 'image', 'audio', 'video', 'file'],
        output: ['text'],
      },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
        webSearch: true,
      },
    },
  },
];
