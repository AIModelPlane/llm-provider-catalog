import { CatalogModel } from '../types';

// Sources: https://platform.claude.com/docs/en/build-with-claude/effort
// https://platform.claude.com/docs/en/build-with-claude/extended-thinking
// https://platform.claude.com/docs/en/build-with-claude/thinking-troubleshooting

export const ANTHROPIC_MODELS: CatalogModel[] = [
  {
    id: 'claude-fable-5-1',
    label: 'Claude Fable 5.1',
    capability: {
      thinking: {
        effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'],
        alwaysOn: true,
      },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 128_000,
      tokenizer: 'anthropic',
      supportsCountTokens: true,
      modalities: { input: ['text', 'image', 'file'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
      },
    },
  },
  {
    id: 'claude-opus-5-5',
    label: 'Claude Opus 5.5',
    capability: {
      thinking: {
        effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'],
        alwaysOn: true,
      },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 128_000,
      tokenizer: 'anthropic',
      supportsCountTokens: true,
      modalities: { input: ['text', 'image', 'file'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
      },
    },
  },
  {
    id: 'claude-sonnet-5-5',
    label: 'Claude Sonnet 5.5',
    capability: {
      thinking: { effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'] },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 128_000,
      tokenizer: 'anthropic',
      supportsCountTokens: true,
      modalities: { input: ['text', 'image', 'file'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
      },
    },
  },
  {
    id: 'claude-haiku-5-5',
    label: 'Claude Haiku 5.5',
    capability: {
      thinking: { effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'] },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 128_000,
      tokenizer: 'anthropic',
      supportsCountTokens: true,
      modalities: { input: ['text', 'image', 'file'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
      },
    },
  },
  {
    id: 'claude-fable-5',
    label: 'Claude Fable 5',
    capability: {
      thinking: {
        effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'],
        alwaysOn: true,
      },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 128_000,
      tokenizer: 'anthropic',
      supportsCountTokens: true,
      modalities: { input: ['text', 'image', 'file'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
      },
    },
  },
  {
    id: 'claude-opus-5',
    label: 'Claude Opus 5',
    capability: {
      thinking: { effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'] },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 128_000,
      tokenizer: 'anthropic',
      supportsCountTokens: true,
      modalities: { input: ['text', 'image', 'file'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
      },
    },
  },
  {
    id: 'claude-sonnet-5',
    label: 'Claude Sonnet 5',
    capability: {
      thinking: { effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'] },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 128_000,
      tokenizer: 'anthropic',
      supportsCountTokens: true,
      modalities: { input: ['text', 'image', 'file'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
      },
    },
  },
  {
    id: 'claude-haiku-4-5-20251001',
    label: 'Claude Haiku 4.5',
    capability: {
      thinking: { budgetTokens: { min: 1024 } },
      contextWindowTokens: 200_000,
      maxOutputTokens: 64_000,
      tokenizer: 'anthropic',
      supportsCountTokens: true,
      modalities: { input: ['text', 'image', 'file'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
      },
    },
  },
  {
    id: 'claude-opus-4-8',
    label: 'Claude Opus 4.8',
    capability: {
      thinking: { effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'] },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 128_000,
      tokenizer: 'anthropic',
      supportsCountTokens: true,
      modalities: { input: ['text', 'image', 'file'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
      },
    },
  },
  {
    id: 'claude-sonnet-4-6',
    label: 'Claude Sonnet 4.6',
    capability: {
      thinking: {
        effortLevels: ['low', 'medium', 'high', 'max'],
        budgetTokens: { min: 1024 },
        allowCombined: true,
      },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 128_000,
      tokenizer: 'anthropic',
      supportsCountTokens: true,
      modalities: { input: ['text', 'image', 'file'], output: ['text'] },
      features: {
        toolUse: true,
        structuredOutputs: true,
        codeExecution: true,
      },
    },
  },
];
