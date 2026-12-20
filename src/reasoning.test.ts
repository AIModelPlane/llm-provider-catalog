import { PROVIDER_CATALOG, getCatalogProvider } from './index';
import { openrouterReasoningMapping } from './openrouter/reasoning';

describe('CatalogProvider.reasoning coverage', () => {
  it('every catalog entry declares a reasoning mapping', () => {
    for (const p of PROVIDER_CATALOG) {
      expect(p.reasoning).toBeDefined();
    }
  });

  it.each([
    ['openai', 'openai', { kind: 'effort-scalar', param: 'reasoning_effort' }],
    [
      'anthropic',
      'anthropic',
      { kind: 'thinking-object', param: 'thinking', includeBudget: true },
    ],
    ['google', 'openai', { kind: 'effort-scalar', param: 'reasoning_effort' }],
    ['zai', 'openai', { kind: 'thinking-object', param: 'thinking' }],
    ['zhipu', 'openai', { kind: 'thinking-object', param: 'thinking' }],
    ['zai-coding', 'openai', { kind: 'thinking-object', param: 'thinking' }],
    ['zhipu-coding', 'openai', { kind: 'thinking-object', param: 'thinking' }],
    [
      'minimax-global',
      'openai',
      { kind: 'thinking-object', param: 'thinking', enabledValue: 'adaptive' },
    ],
    [
      'minimax-china',
      'openai',
      { kind: 'thinking-object', param: 'thinking', enabledValue: 'adaptive' },
    ],
    [
      'minimax-coding-global',
      'openai',
      { kind: 'thinking-object', param: 'thinking', enabledValue: 'adaptive' },
    ],
    [
      'minimax-coding-china',
      'openai',
      { kind: 'thinking-object', param: 'thinking', enabledValue: 'adaptive' },
    ],
    ['novita-ai', 'openai', { kind: 'passthrough-object', param: 'reasoning' }],
  ])(
    '%s declares the expected %s reasoning mapping',
    (id, protocol, expected) => {
      const entry = getCatalogProvider(id)!;
      expect(entry.reasoning?.[protocol as 'openai' | 'anthropic']).toEqual(
        expected,
      );
    },
  );

  it('deepseek declares both effort-scalar and thinking-object for openai protocol', () => {
    const entry = getCatalogProvider('deepseek')!;
    expect(entry.reasoning?.openai).toEqual([
      { kind: 'effort-scalar', param: 'reasoning_effort' },
      { kind: 'thinking-object', param: 'thinking' },
    ]);
  });

  it('openrouter declares a custom mapping function', () => {
    const entry = getCatalogProvider('openrouter')!;
    const mapping = entry.reasoning?.openai;
    expect(mapping && 'kind' in mapping && mapping.kind).toBe('custom');
  });
});

describe('openrouterReasoningMapping', () => {
  it('passes through a normal effort request unchanged', () => {
    expect(
      openrouterReasoningMapping({ effort: 'high' }, { model: 'openai/gpt-5' }),
    ).toEqual({ effort: 'high' });
  });

  it('returns undefined for an empty/absent reasoning object', () => {
    expect(openrouterReasoningMapping(undefined, {})).toBeUndefined();
    expect(openrouterReasoningMapping({}, {})).toBeUndefined();
  });

  it('rewrites disabled reasoning to effort:none for non-Gemini models', () => {
    expect(
      openrouterReasoningMapping(
        { enabled: false },
        { model: 'anthropic/claude-5' },
      ),
    ).toEqual({ effort: 'none' });
  });

  it('rewrites disabled reasoning to effort:minimal for Gemini 3 models', () => {
    expect(
      openrouterReasoningMapping(
        { effort: 'none' },
        { model: 'google/gemini-3-pro' },
      ),
    ).toEqual({ effort: 'minimal' });
  });

  it('drops effort/enabled and keeps only exclude for Gemini 3.1/2.5 Pro', () => {
    expect(
      openrouterReasoningMapping(
        { enabled: false, exclude: true },
        { model: 'google/gemini-3.1-pro' },
      ),
    ).toEqual({ exclude: true });
    expect(
      openrouterReasoningMapping(
        { enabled: false },
        { model: 'google/gemini-2.5-pro' },
      ),
    ).toBeUndefined();
  });
});

describe('model-level thinking capability', () => {
  function thinking(provider: string, model: string) {
    return getCatalogProvider(provider)!.models.find((m) => m.id === model)!
      .capability.thinking;
  }

  it('distinguishes models that do and do not accept none', () => {
    expect(thinking('openai', 'gpt-6-astra')).toEqual({
      effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'],
      alwaysOn: true,
    });
    expect(thinking('openai', 'gpt-5.5')?.effortLevels).toContain('none');
  });

  it('distinguishes manual and adaptive Anthropic thinking', () => {
    expect(thinking('anthropic', 'claude-haiku-4-5-20251001')).toEqual({
      budgetTokens: { min: 1024 },
    });
    expect(thinking('anthropic', 'claude-sonnet-4-6')).toEqual({
      effortLevels: ['low', 'medium', 'high', 'max'],
      budgetTokens: { min: 1024 },
      allowCombined: true,
    });
    expect(thinking('anthropic', 'claude-opus-5-5')).toEqual({
      effortLevels: ['low', 'medium', 'high', 'xhigh', 'max'],
      alwaysOn: true,
    });
  });

  it('defines Gemini budget ranges and mutually exclusive controls', () => {
    expect(thinking('google', 'gemini-2.5-flash-lite')).toEqual({
      effortLevels: ['none', 'minimal', 'low', 'medium', 'high'],
      budgetTokens: { min: 512, max: 24576 },
      allowCombined: false,
    });
    expect(thinking('google', 'gemini-2.5-pro')?.effortLevels).not.toContain(
      'none',
    );
    expect(thinking('google', 'gemini-3.8-flash')).toEqual({
      effortLevels: ['low', 'medium', 'high'],
      alwaysOn: true,
    });
  });

  it('provides per-model MiniMax, Kimi and DeepSeek capability', () => {
    expect(
      thinking('minimax-global', 'MiniMax-M3.1-Flash')?.effortLevels,
    ).toContain('max');
    expect(thinking('minimax-global', 'MiniMax-M2.7')).toEqual({
      alwaysOn: true,
    });
    expect(thinking('kimi', 'kimi-k3')).toEqual({
      effortLevels: ['low', 'high', 'max'],
      alwaysOn: true,
    });
    expect(thinking('deepseek', 'deepseek-flash')?.effortLevels).toEqual([
      'low',
      'high',
      'max',
    ]);
  });

  it('keeps unknown capabilities unverified', () => {
    expect(thinking('kimi-coding', 'k3')).toBeUndefined();
    expect(
      thinking('deepseek', 'deepseek-v4-flash-vision-exp'),
    ).toBeUndefined();
  });
});
