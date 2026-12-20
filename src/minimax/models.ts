import { CatalogModel } from '../types';

// Source for M3.1 effort levels and M3 switching: https://platform.minimax.io/docs/api-reference/text-openai-api

// Shared by minimax-global, minimax-china, minimax-coding-global, minimax-coding-china.
//
// Thinking: M3 supports `thinking: { type: 'adaptive' | 'disabled' }` (omitted
// = adaptive). The M2.x family cannot actually be made to skip thinking —
// they accept `type: 'disabled'` without erroring but keep thinking on, so
// callers must not assume it took effect for these models.
export const MINIMAX_MODELS: CatalogModel[] = [
  {
    id: 'MiniMax-M3.1-Flash',
    label: 'MiniMax M3.1 Flash',
    capability: {
      thinking: {
        effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'],
        alwaysOn: true,
      },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 524_288,
      modalities: { input: ['text', 'image', 'video'], output: ['text'] },
      features: { toolUse: true },
    },
  },
  {
    id: 'MiniMax-M3',
    label: 'MiniMax M3',
    capability: {
      thinking: { alwaysOn: false },
      contextWindowTokens: 1_000_000,
      maxOutputTokens: 524_288,
      modalities: { input: ['text', 'image', 'video'], output: ['text'] },
      features: { toolUse: true },
    },
  },
  {
    id: 'MiniMax-M2.7',
    label: 'MiniMax M2.7',
    capability: {
      thinking: { alwaysOn: true },
      contextWindowTokens: 204_800,
      maxOutputTokens: 204_800,
      features: { toolUse: true },
    },
  },
  {
    id: 'MiniMax-M2.7-highspeed',
    label: 'MiniMax M2.7 Highspeed',
    capability: {
      thinking: { alwaysOn: true },
      contextWindowTokens: 204_800,
      maxOutputTokens: 204_800,
      features: { toolUse: true },
    },
  },
  {
    id: 'MiniMax-M2.5',
    label: 'MiniMax M2.5',
    capability: {
      thinking: { alwaysOn: true },
      contextWindowTokens: 204_800,
      maxOutputTokens: 204_800,
      features: { toolUse: true },
    },
  },
  {
    id: 'MiniMax-M2.5-highspeed',
    label: 'MiniMax M2.5 Highspeed',
    capability: {
      thinking: { alwaysOn: true },
      contextWindowTokens: 204_800,
      maxOutputTokens: 204_800,
      features: { toolUse: true },
    },
  },
];
