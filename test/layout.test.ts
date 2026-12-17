import { describe, it, expect } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = join(import.meta.dir, '../src/components');
const read = (file: string) => readFileSync(join(DIR, file), 'utf8');

describe('Faixas com rolagem horizontal', () => {
  it('não centralizam com justify-center no próprio contêiner que rola (o começo some à esquerda)', () => {
    const offenders: string[] = [];
    for (const file of readdirSync(DIR).filter((f) => f.endsWith('.tsx'))) {
      read(file).split('\n').forEach((line, i) => {
        if (/\boverflow-x-auto\b/.test(line) && /(^|[\s"'`])justify-center\b/.test(line)) offenders.push(`${file}:${i + 1}`);
      });
    }
    expect(offenders).toEqual([]);
  });

  it('abas dos módulos: rolam no celular e quebram em linhas a partir do tablet, sem cortar nenhuma', () => {
    const src = read('FeatureModules.tsx');
    const tabs = src.slice(src.indexOf('{/* Module Navigation Tabs */}'), src.indexOf('{RFC_MODULES.map'));
    expect(tabs).toContain('overflow-x-auto');
    expect(tabs).toMatch(/w-max mx-auto/);
    expect(tabs).toMatch(/md:flex-wrap md:justify-center/);
  });
});

describe('Cabeçalho no celular de 320 px', () => {
  it('logo, tema e menu cabem: espaços menores abaixo de sm', () => {
    const nav = read('Navbar.tsx');
    expect(nav).toContain('flex items-center justify-between gap-2 sm:gap-6');
    expect(nav).toContain('flex items-center gap-2 sm:gap-3 group shrink-0');
  });
});
