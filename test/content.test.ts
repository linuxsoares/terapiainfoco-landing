import { describe, it, expect } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { FAQS, PRICING_INCLUDED, PRICING_PLANS, RFC_MODULES } from '../src/data/rfcData';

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

describe('Diário Guiado e Financeiro na landing', () => {
  const src = readFileSync(join(SRC, 'components/FeatureModules.tsx'), 'utf8');

  it('Financeiro: contas a receber, recibos para reembolso e Receita Saúde (o psicólogo emite no gov.br)', () => {
    const m = RFC_MODULES.find((x) => x.id === 'modulo-financeiro');
    expect(m).toBeDefined();
    const all = `${m!.description} ${m!.highlights.join(' ')}`;
    expect(all).toMatch(/[Cc]ontas a receber/);
    expect(all).toMatch(/reembolso/);
    expect(all).toMatch(/Receita Saúde/);
    expect(all).toMatch(/gov\.br/);
    expect(PRICING_INCLUDED.join(' ')).toMatch(/Financeiro/);
    expect(FAQS.some((f) => /Receita Saúde|Imposto de Renda/i.test(f.question))).toBe(true);
  });

  it('Diário Guiado: opcional, com aceite do paciente, sem acompanhamento em tempo real, triagem de crise e resumo para o psicólogo', () => {
    const m = RFC_MODULES.find((x) => x.id === 'modulo-diario');
    expect(m).toBeDefined();
    const all = `${m!.description} ${m!.highlights.join(' ')}`;
    for (const fact of [/opcional/i, /consentimento|aceite/i, /tempo real/i, /188/, /resumo/i, /[Nn]ome, CPF/]) expect(all).toMatch(fact);
    expect(FAQS.some((f) => /Diário Guiado/.test(f.question))).toBe(true);
  });

  it('cada módulo tem ícone e visual próprios', () => {
    const icons = src.slice(src.indexOf('const moduleIcons'), src.indexOf('];', src.indexOf('const moduleIcons')));
    expect((icons.match(/<\w+ /g) ?? []).length).toBe(RFC_MODULES.length);
    for (let i = 0; i < RFC_MODULES.length; i++) expect(src).toContain(`selectedModule === ${i} &&`);
  });
});

describe('Resumo para o paciente e registro de humor na landing', () => {
  const m = () => RFC_MODULES.find((x) => x.id === 'modulo-paciente');

  it('resumo: IA sugere só a partir do Subjetivo e do Plano, você revisa e compartilha, o paciente lê', () => {
    expect(m()).toBeDefined();
    const all = `${m()!.description} ${m()!.highlights.join(' ')}`;
    for (const fact of [/Combinados da sessão/, /Subjetivo e (o |do )?Plano/, /revis/, /lido/i]) expect(all).toMatch(fact);
    expect(FAQS.some((f) => /paciente vê|paciente lê/i.test(f.question))).toBe(true);
  });

  it('registro de humor: sem IA, humor e ansiedade de 1 a 5, gráficos na ficha', () => {
    const all = `${m()!.description} ${m()!.highlights.join(' ')}`;
    for (const fact of [/Como você está hoje\?/, /1 a 5/, /sem IA/i, /gráfico/i, /PHQ-9|GAD-7/]) expect(all).toMatch(fact);
  });
});

describe('Página pública do psicólogo na landing', () => {
  const src = readFileSync(join(SRC, 'components/FeatureModules.tsx'), 'utf8');
  const m = () => RFC_MODULES.find((x) => x.id === 'modulo-pagina');
  const find = readFileSync(join(SRC, 'components/FindTherapistSection.tsx'), 'utf8');

  it('módulo com o que a página tem no app, sem prometer métricas que o psicólogo não vê', () => {
    expect(m()).toBeDefined();
    const all = `${m()!.description} ${m()!.highlights.join(' ')}`;
    for (const fact of [/CRP verificado/, /valor social/i, /formas de pagamento/i, /Instagram/, /sem comissão/i, /QR [Cc]ode/, /prévia/i])
      expect(all).toMatch(fact);
    expect(all).not.toMatch(/aberturas|visualizações|métricas/i);
  });

  it('depoimentos só de forma neutra: autorizados, com iniciais, sem exemplo no visual', () => {
    expect(m()!.highlights.join(' ')).toMatch(/[Dd]epoimentos.*autoriza.*iniciais/);
    const visual = src.slice(src.indexOf('selectedModule === 9 &&'));
    expect(visual).not.toMatch(/[Dd]epoimento/);
  });

  it('busca cita os filtros novos', () => {
    for (const f of [/público/, /reembolso/, /valor social/, /afirmativo/]) expect(find).toMatch(f);
  });

  it('FAQ: como os pacientes me encontram', () => {
    expect(FAQS.some((f) => /pacientes me encontram/i.test(f.question))).toBe(true);
  });
});
