import { describe, it, expect } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Mesmo código visual do app: Sparkles e roxo marcam só recursos de IA (simulador, rascunho da
 * evolução, transcrição, pontos para retomar). Índigo só aparece como série de dados (fala do
 * paciente, eixo O do SOAP), nunca como enfeite.
 */
const DIR = join(import.meta.dir, '../src/components');
const read = (file: string) => readFileSync(join(DIR, file), 'utf8');
/** Telas que falam de IA */
const AI = new Set(['AiSoapSimulator.tsx', 'Hero.tsx', 'FeatureModules.tsx', 'AudiencePaths.tsx', 'Navbar.tsx']);

describe('Sparkles e roxo só em recursos de IA (landing)', () => {
  it('Sparkles só nas seções que falam de IA', () => {
    const offenders = readdirSync(DIR).filter((f) => f.endsWith('.tsx') && !AI.has(f) && /<Sparkles\b/.test(read(f)));
    expect(offenders).toEqual([]);
  });

  it('documentos (CFP 006/2019, PDF + QR Code) em teal, sem roxo', () => {
    expect(read('DocumentSection.tsx')).not.toMatch(/purple-/);
    const docs = read('FeatureModules.tsx');
    const badge = docs.slice(docs.indexOf('Emissão Conforme Res. CFP 006/2019'), docs.indexOf('PDF + QR Code'));
    expect(badge).not.toMatch(/purple-/);
  });

  it('índigo não é enfeite: só nas falas do paciente e no eixo O do SOAP', () => {
    const offenders: string[] = [];
    for (const file of readdirSync(DIR).filter((f) => f.endsWith('.tsx'))) {
      read(file).split('\n').forEach((line, i) => {
        // Séries de dados: chip/rótulo do PACIENTE e o eixo O do SOAP (título e foco do campo)
        const series = /PACIENTE|'bg-indigo-900 text-indigo-200'|bg-indigo-100 text-indigo-800 font-bold text-\[11px\]|text-indigo-400 uppercase|focus:ring-indigo-500/;
        if (/-indigo-\d/.test(line) && !series.test(line)) {
          offenders.push(`${file}:${i + 1}`);
        }
      });
    }
    expect(offenders).toEqual([]);
  });

  it('sem ✨ em texto que não é de IA', () => {
    expect(read('SecurityArchitecture.tsx')).not.toContain('✨');
  });
});
