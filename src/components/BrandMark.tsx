/**
 * Marca do TerapiaInFoco ("Encontro"): dois círculos, psicólogo e paciente, que se sobrepõem;
 * a área em comum é o foco da sessão. Mesmo símbolo do app.
 * `onDark`: sobre fundo sempre escuro (rodapé), em tons claros.
 */
export function BrandMark({ className = 'w-10 h-10', onDark = false }: { className?: string; onDark?: boolean }) {
  const outer = onDark ? 'stroke-teal-400' : 'stroke-teal-700 dark:stroke-teal-400';
  const inner = onDark ? 'stroke-teal-200' : 'stroke-teal-500 dark:stroke-teal-200';
  const lens = onDark ? 'fill-teal-400' : 'fill-teal-700 dark:fill-teal-400';
  return (
    <svg viewBox="0 0 48 48" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle cx="18.5" cy="24" r="13" fill="none" strokeWidth="3.5" className={outer} />
      <circle cx="29.5" cy="24" r="13" fill="none" strokeWidth="3.5" className={inner} />
      <path d="M24 12.22 A13 13 0 0 1 24 35.78 A13 13 0 0 1 24 12.22 Z" className={lens} />
    </svg>
  );
}
