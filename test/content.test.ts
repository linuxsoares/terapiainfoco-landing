import { describe, it, expect } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { FAQS, PRICING_PLANS, RFC_MODULES } from '../src/data/rfcData';

/** A landing só promete o que o produto faz (conferido no app em 17/12/2026) */
const SRC = join(import.meta.dir, '../src');
const all = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? all(join(dir, e.name)) : /\.(tsx?|ts)$/.test(e.name) ? [readFileSync(join(dir, e.name), 'utf8')] : []);
const text = all(SRC).join('\n');
const module = (id: string) => RFC_MODULES.find((m) => m.id === id)!;

describe('Landing promete só o que o produto tem', () => {
  it('documentos saem em PDF comum: sem prometer PDF/A', () => {
    expect(text).not.toMatch(/PDF\/A/);
  });

  it('cancelamento online tem regra fixa de 24h: sem "políticas configuráveis"', () => {
    expect(text).not.toMatch(/configur[aá]ve(l|is) de cancelamento/i);
    expect(module('modulo-1').highlights.join(' ')).toMatch(/até 24h antes/);
  });
});

describe('Recursos novos na landing', () => {
  it('ditado do resumo para a sessão presencial', () => {
    const m = module('modulo-3');
    expect(`${m.description} ${m.highlights.join(' ')}`).toMatch(/presencial/i);
    expect(m.highlights.join(' ')).toMatch(/[Dd]ite o resumo/);
    expect(FAQS.some((f) => /presencial/i.test(f.question))).toBe(true);
    for (const plan of PRICING_PLANS) expect(plan.features.join(' ')).toMatch(/ditado/i);
  });

  it('anamnese assistida pela IA, revisada pelo psicólogo', () => {
    expect(module('modulo-4').highlights.join(' ')).toMatch(/[Aa]namnese.*IA.*revis/);
  });
});
