import React from 'react';
import { ArrowRight, Calculator, HeartHandshake, QrCode, Search, Sparkles, Stethoscope } from 'lucide-react';
import { PANEL_LINKS } from '../config';

interface AudiencePathsProps {
  onOpenDemo: () => void;
  onExploreSimulator: () => void;
}

/**
 * Entrada da landing com um caminho para cada público: quem atende (psicólogo ou clínica)
 * e quem procura atendimento. Abaixo, o atalho para quem recebeu um documento e quer conferi-lo.
 */
export const AudiencePaths: React.FC<AudiencePathsProps> = ({ onOpenDemo, onExploreSimulator }) => {
  // Sem painel configurado, o teste vira pedido de acesso pelo formulário
  const trialHref = PANEL_LINKS.registerTherapist;

  return (
    <div className="pt-4 space-y-3 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Psicólogo ou clínica */}
        <div className="p-5 rounded-2xl bg-white border border-teal-200 shadow-md shadow-teal-600/5 flex flex-col">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700">
            <Stethoscope className="w-4 h-4" />
            Sou psicólogo(a) ou clínica
          </div>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
            Agenda, teleconsulta, prontuário e documentos em um só lugar.
          </p>
          {trialHref ? (
            <a
              href={trialHref}
              className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm shadow-lg shadow-teal-600/25 transition-colors group"
            >
              Testar grátis por 14 dias
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          ) : (
            <button
              onClick={onOpenDemo}
              className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm shadow-lg shadow-teal-600/25 transition-colors cursor-pointer group"
            >
              Solicitar acesso gratuito
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          )}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold">
            <a href="#calculadora" className="inline-flex items-center gap-1 text-teal-700 hover:text-teal-900">
              <Calculator className="w-3.5 h-3.5" />
              Calcular economia de tempo
            </a>
            <button
              onClick={onExploreSimulator}
              className="inline-flex items-center gap-1 text-teal-700 hover:text-teal-900 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Testar o simulador de IA
            </button>
          </div>
        </div>

        {/* Paciente */}
        <div className="p-5 rounded-2xl bg-white border border-indigo-200 shadow-md shadow-indigo-600/5 flex flex-col">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
            <HeartHandshake className="w-4 h-4" />
            Busco atendimento
          </div>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
            Encontre um psicólogo com CRP conferido pela nossa equipe e agende a sessão on-line.
          </p>
          <a
            href="#agendamento-online"
            className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 font-semibold text-sm border border-indigo-200 transition-colors"
          >
            <Search className="w-4 h-4" />
            Encontrar psicólogo
          </a>
          <p className="mt-3 text-xs text-slate-500">Na busca só aparecem perfis com CRP verificado.</p>
        </div>
      </div>

      {/* Quem recebeu um documento */}
      <a
        href="#validar"
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs text-slate-700 transition-colors"
      >
        <QrCode className="w-4 h-4 text-teal-600 shrink-0" />
        <span>
          <strong className="text-slate-900">Recebeu uma declaração, atestado ou laudo?</strong> Confira se é autêntico pelo QR Code ou pelo código.
        </span>
        <ArrowRight className="w-3.5 h-3.5 ml-auto shrink-0 text-slate-400" />
      </a>
    </div>
  );
};
