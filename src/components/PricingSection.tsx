import React from 'react';
import { Check, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import { PRICING_EXTRA_SESSION, PRICING_INCLUDED, PRICING_PLANS } from '../data/rfcData';

interface PricingProps {
  onOpenDemo: () => void;
}

export const PricingSection: React.FC<PricingProps> = ({ onOpenDemo }) => {
  return (
    <section id="precos" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Investimento Transparente</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Pague pelo que usa de IA, o resto é ilimitado
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Todos os planos têm os mesmos recursos. O que muda é quantas sessões por mês usam transcrição e rascunho da evolução com IA. Teste grátis por 14 dias, sem cartão.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 ${
                  plan.popular
                    ? 'bg-white border-2 border-teal-500 shadow-2xl shadow-teal-500/15 md:-translate-y-2'
                    : 'bg-white/80 border border-slate-200 shadow-sm hover:border-slate-300'
                }`}
              >
                {/* Popular Ribbon */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-teal-600 to-emerald-500 text-white text-xs font-extrabold tracking-wide uppercase shadow-md shadow-teal-600/20">
                    {plan.badge}
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    <p className="text-xs text-slate-500 mt-1 min-h-[32px]">{plan.tagline}</p>
                  </div>

                  {/* Price Block */}
                  <div className="pt-2 pb-4 border-b border-slate-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm font-semibold text-slate-500">R$</span>
                      <span className="text-4xl font-black text-slate-950 tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">/ mês</span>
                    </div>
                    <p className="text-sm text-teal-700 font-bold mt-2">
                      {plan.aiSessions} sessões com IA por mês
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      O que está incluído:
                    </p>
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-600">
                        <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-8">
                  <button
                    onClick={onOpenDemo}
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      plan.popular
                        ? 'bg-teal-700 hover:bg-teal-800 text-white shadow-lg shadow-teal-600/25'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-slate-400 text-center mt-2.5">
                    Cancela quando quiser • Sem fidelidade oculta
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Included in every plan */}
        <div className="mt-12 max-w-4xl mx-auto rounded-3xl bg-white border border-slate-200 p-6 sm:p-8">
          <p className="text-xs font-bold text-slate-800 uppercase tracking-wider text-center">
            Incluído em todos os planos
          </p>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {PRICING_INCLUDED.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-xs text-slate-600">
                <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span className="leading-snug">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
            <p>
              <span className="font-bold text-slate-800">Acabou a cota?</span> A sessão segue normalmente, sem IA.
              Se quiser, use sessões avulsas com IA por R$ {PRICING_EXTRA_SESSION} cada.
            </p>
            <p>
              <span className="font-bold text-slate-800">Teste grátis:</span> 14 dias com até 5 sessões com IA,
              sem cartão de crédito.
            </p>
            <p>
              <span className="font-bold text-slate-800">Clínicas:</span> cada psicólogo escolhe o próprio plano.
              Fale com a gente para juntar a equipe em uma conta.
            </p>
          </div>
        </div>

        {/* Security and migration footer badge */}
        <div className="mt-14 max-w-2xl mx-auto p-4 rounded-2xl bg-white border border-slate-200 text-center text-xs text-slate-600 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-1.5 font-semibold text-slate-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Traga seus pacientes em minutos</span>
          </div>
          <span className="hidden sm:inline text-slate-300">|</span>
          <div className="text-slate-500">
            Importe a lista por planilha (CSV) do Excel, Google Planilhas ou do sistema anterior. Cada paciente recebe o convite por e-mail. Prontuários antigos: migração assistida gratuita.
          </div>
        </div>

      </div>
    </section>
  );
};
