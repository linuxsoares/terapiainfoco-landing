import React, { useState } from 'react';
import {
  Calendar,
  Video,
  Sparkles,
  FileSpreadsheet,
  FileText,
  CheckCircle2,
  ShieldCheck,
  BellRing,
  QrCode,
  Lock,
  Layers,
  History,
  Wallet,
  BookHeart,
  Receipt,
  LifeBuoy,
  HeartHandshake,
  UserRoundSearch,
  BadgeCheck,
  Globe,
  Share2
} from 'lucide-react';
import { RFC_MODULES } from '../data/rfcData';

export const FeatureModules: React.FC = () => {
  const [selectedModule, setSelectedModule] = useState(0);

  const moduleIcons = [
    <Calendar className="w-5 h-5" />,
    <History className="w-5 h-5" />,
    <Video className="w-5 h-5" />,
    <Sparkles className="w-5 h-5" />,
    <FileSpreadsheet className="w-5 h-5" />,
    <FileText className="w-5 h-5" />,
    <Wallet className="w-5 h-5" />,
    <BookHeart className="w-5 h-5" />,
    <HeartHandshake className="w-5 h-5" />,
    <UserRoundSearch className="w-5 h-5" />
  ];

  return (
    <section id="modulos" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold">
            <Layers className="w-3.5 h-3.5 text-teal-600" />
            <span>Agendar • Atender • Documentar</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Do Agendamento ao Documento, em um Só Lugar
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Projetado de ponta a ponta para a realidade do psicólogo clínico brasileiro: do lembrete da sessão por e-mail até a emissão de documentos com validação pública.
          </p>
        </div>

        {/* Module Navigation Tabs */}
        {/* Celular: rola para o lado (w-max mx-auto centraliza sem cortar o começo); tablet em diante: quebra em linhas */}
        <div className="mt-12 overflow-x-auto pb-4 scrollbar-none">
          <div className="flex items-center gap-2 w-max mx-auto p-1 md:w-auto md:flex-wrap md:justify-center">
          {RFC_MODULES.map((mod, idx) => (
            <button
              key={mod.id}
              onClick={() => setSelectedModule(idx)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedModule === idx
                  ? 'bg-teal-700 text-white shadow-lg shadow-teal-600/25 ring-2 ring-teal-500'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/80'
              }`}
            >
              <span className={selectedModule === idx ? 'text-white' : 'text-teal-700'}>
                {moduleIcons[idx]}
              </span>
              <span>{mod.title.split('&')[0].trim()}</span>
            </button>
          ))}
          </div>
        </div>

        {/* Selected Module Showcase Card */}
        <div className="mt-8 bg-slate-50 border border-slate-200/90 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Details */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-100 text-teal-800 border border-teal-200">
                  {RFC_MODULES[selectedModule].badge}
                </span>
                <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-slate-200 text-slate-700">
                  {RFC_MODULES[selectedModule].tag}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {RFC_MODULES[selectedModule].title}
              </h3>

              <p className="text-slate-600 text-base leading-relaxed">
                {RFC_MODULES[selectedModule].description}
              </p>

              {/* Highlights List */}
              <div className="space-y-3 pt-2">
                {RFC_MODULES[selectedModule].highlights.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-medium text-slate-700 leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Totalmente auditado</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-teal-600" />
                  <span>Dados criptografados</span>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Component for each module */}
            <div className="lg:col-span-6">
              
              {/* Module 1 Visual: Agenda & Notification Flow */}
              {selectedModule === 0 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-teal-600" />
                      <span className="text-sm font-bold text-slate-900">Grade Semanal • Terça-feira</span>
                    </div>
                    <span className="text-xs text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full font-semibold">
                      Buffer de 15m Ativo
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-900">14:00 - 14:50 • Mariana S.</p>
                        <p className="text-slate-500 text-xs">Teleconsulta • Confirmada</p>
                      </div>
                      <span className="px-2 py-1 rounded bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                        Presença confirmada
                      </span>
                    </div>

                    <div className="p-2 rounded-lg bg-teal-50/50 border border-dashed border-teal-200 text-center text-teal-800 text-[11px] font-medium">
                      ☕ 14:50 - 15:05 • Intervalo de Respiro / Finalização de Notas
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-900">15:05 - 15:55 • Carlos E.</p>
                        <p className="text-slate-500 text-xs">Teleconsulta • Recorrente</p>
                      </div>
                      <span className="px-2 py-1 rounded bg-teal-100 text-teal-800 text-[11px] font-bold">
                        Lembrete enviado
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                    <BellRing className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Lembrete por e-mail 48h antes: o paciente confirma presença ou cancela pelo link, e você é avisado.</span>
                  </div>
                </div>
              )}

              {/* Module 2 Visual: painel da sessão anterior na sala */}
              {selectedModule === 1 && (
                <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <History className="w-4 h-4 text-teal-400" />
                      <span className="text-sm font-bold text-white">Sessão Anterior</span>
                    </div>
                    <span className="text-xs text-slate-400">Sessão 7 · 20/11</span>
                  </div>

                  <div className="bg-slate-800/90 rounded-xl p-4 border border-slate-700 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300">O paciente quer trazer</p>
                    <p className="text-sm text-slate-200">"Quero falar da conversa difícil com minha mãe no domingo."</p>
                    <p className="text-xs text-slate-400">Check-in do paciente · ontem, 21:40</p>
                  </div>

                  <div className="bg-slate-800/90 rounded-xl p-4 border border-slate-700 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300">Plano</p>
                    <p className="text-sm text-slate-200">Manter o diário de pensamentos. Higiene do sono. Próxima sessão: crenças sobre perfeccionismo.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300">Meta em aberto</p>
                      <p className="text-slate-200 mt-1">Dormir 7h por noite <span className="text-slate-400">· 60%</span></p>
                    </div>
                    <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300">GAD-7</p>
                      <p className="text-slate-200 mt-1">8 (leve) <span className="text-slate-400">· antes 14</span></p>
                    </div>
                  </div>

                  <div className="bg-teal-950/50 border border-teal-800/60 rounded-xl p-3.5 text-xs space-y-1.5">
                    <p className="font-bold flex items-center gap-1.5 text-teal-200">
                      <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                      Pontos para retomar
                    </p>
                    <p className="text-slate-200">• Conversa com a mãe no domingo <span className="text-slate-400">(Check-in do paciente)</span></p>
                    <p className="text-slate-200">• Como foi o diário de pensamentos na semana <span className="text-slate-400">(Plano da sessão 7)</span></p>
                    <p className="text-slate-200">• Ansiedade caiu de 14 para 8 no GAD-7 <span className="text-slate-400">(Escalas)</span></p>
                    <p className="text-xs text-teal-300/80 pt-1">Sugestão da IA a partir do seu registro. A condução é sua.</p>
                  </div>
                </div>
              )}

              {/* Module 3 Visual: Sala de teleconsulta própria & sala de espera */}
              {selectedModule === 2 && (
                <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <Video className="w-4 h-4 text-teal-400" />
                      <span className="text-sm font-bold text-white">Sala de Teleconsulta Própria</span>
                    </div>
                    <span className="text-xs text-teal-400 bg-teal-950 px-2 py-0.5 rounded border border-teal-800 font-mono">
                      Knocking Protection
                    </span>
                  </div>

                  <div className="bg-slate-800/90 rounded-xl p-4 border border-slate-700 space-y-2">
                    <p className="text-xs text-slate-300 font-medium">
                      Link exclusivo da sessão (acesso só para psicólogo e paciente):
                    </p>
                    <div className="flex items-center justify-between bg-slate-950 px-3 py-2 rounded-lg font-mono text-xs text-teal-300 border border-slate-800">
                      <span>terapiainfoco.com.br/?sala=7f3c…</span>
                      <Lock className="w-3.5 h-3.5 text-teal-500" />
                    </div>
                  </div>

                  <div className="bg-amber-950/40 border border-amber-800/60 rounded-xl p-3.5 text-xs text-amber-200 space-y-1">
                    <p className="font-bold flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                      Proteção Anti-Invasão de Horário (Knocking)
                    </p>
                    <p className="text-amber-300/80 text-xs">
                      Mesmo que o paciente do horário seguinte clique no link mais cedo, ele fica retido na sala de espera externa. Apenas você autoriza a entrada quando a consulta anterior terminar.
                    </p>
                  </div>
                </div>
              )}

              {/* Module 4 Visual: AI Diarization */}
              {selectedModule === 3 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-teal-600" />
                      <span className="text-sm font-bold text-slate-900">Transcrição por Participante</span>
                    </div>
                    <span className="text-xs text-teal-700 bg-teal-50 px-2 py-0.5 rounded font-bold">
                      Sem treino de IA
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-teal-50 border border-teal-100">
                      <span className="font-bold text-teal-900 text-xs block">[TERAPEUTA]</span>
                      <p className="text-slate-700">"Quais foram os gatilhos identificados na crise de ansiedade?"</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                      <span className="font-bold text-indigo-900 text-xs block">[PACIENTE]</span>
                      <p className="text-slate-700">"A reunião com a diretoria gerou a sensação de falta de ar imediata..."</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 text-white text-xs space-y-1">
                    <div className="flex items-center justify-between text-teal-400 font-bold text-xs">
                      <span>Rascunho da evolução em 3,2s</span>
                      <span>100% Auditável</span>
                    </div>
                    <p className="text-slate-300 text-xs">
                      O modelo extrai os sentimentos para (S), a conduta observável para (O), o raciocínio clínico para (A) e as tarefas para (P).
                    </p>
                  </div>
                </div>
              )}

              {/* Module 5 Visual: Immutability & Audit Trail */}
              {selectedModule === 4 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-teal-600" />
                      <span className="text-sm font-bold text-slate-900">Prontuário Imutável (Append-Only)</span>
                    </div>
                    <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold">
                      Res. CFP 001/2009
                    </span>
                  </div>

                  <div className="space-y-2 text-xs font-mono">
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700">
                      <span className="text-teal-700 font-bold">● Sessão #01</span> — 12/03/2026 [SELADO & ASSINADO]
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700">
                      <span className="text-teal-700 font-bold">● Sessão #02</span> — 19/03/2026 [SELADO & ASSINADO]
                    </div>
                    <div className="p-2.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 font-bold">
                      <span>● Sessão #03</span> — Termo de Retificação Averbado (#TR-04)
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
                    <p className="font-semibold text-slate-900">Garantia Ética:</p>
                    <p className="text-xs">
                      Nenhum registro clínico pode ser deletado ou sobrescrito. Retificações geram um novo nó criptográfico averbado ao original, assegurando fé pública perante o Conselho.
                    </p>
                  </div>
                </div>
              )}

              {/* Module 6 Visual: Official Documents with QR Code */}
              {selectedModule === 5 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-teal-600" />
                      <span className="text-sm font-bold text-slate-900">Emissão Conforme Res. CFP 006/2019</span>
                    </div>
                    <span className="text-xs text-teal-700 bg-teal-50 px-2 py-0.5 rounded font-bold">
                      PDF + QR Code
                    </span>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">ATESTADO PSICOLÓGICO</span>
                      <span className="text-xs text-slate-500 font-mono">Código: 8b22-c0a1</span>
                    </div>

                    <div className="h-2 bg-slate-200 rounded w-full"></div>
                    <div className="h-2 bg-slate-200 rounded w-4/5"></div>
                    <div className="h-2 bg-slate-200 rounded w-2/3"></div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <QrCode className="w-6 h-6 text-slate-900" />
                        <span>Validação Pública Sem Expor Prontuário</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                        Assinatura válida
                      </span>
                    </div>
                  </div>
                </div>
              )}


              {/* Module 7 Visual: Financeiro e Receita Saúde */}
              {selectedModule === 6 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-teal-600" />
                      <span className="text-sm font-bold text-slate-900">Contas a receber</span>
                    </div>
                    <span className="text-xs text-slate-500">Total em aberto: <strong className="text-slate-900">R$ 540,00</strong></span>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-slate-900">Carlos E.</p>
                        <p className="text-slate-500">2 sessões em aberto · R$ 360,00</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-teal-700 text-white text-[11px] font-bold shrink-0">Quitar tudo</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-slate-900">Mariana S.</p>
                        <p className="text-slate-500">1 sessão em aberto · R$ 180,00</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg border border-teal-600/40 text-teal-800 text-[11px] font-bold shrink-0">Recibo</span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-100 text-xs text-teal-900 space-y-1.5">
                    <p className="font-bold flex items-center gap-1.5"><Receipt className="w-4 h-4 text-teal-600" /> Receita Saúde · dezembro</p>
                    <p>12 pagamentos prontos para lançar no gov.br, com CPF de quem pagou e de quem foi atendido.</p>
                    <p className="text-teal-700 font-semibold">Copiar campo a campo · Baixar planilha · Marcar como lançado</p>
                  </div>
                </div>
              )}

              {/* Module 8 Visual: Diário Guiado do paciente (IA) */}
              {selectedModule === 7 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <BookHeart className="w-4 h-4 text-teal-600" />
                      <span className="text-sm font-bold text-slate-900">Diário Guiado · paciente</span>
                    </div>
                    <span className="text-xs text-slate-500">Quarta, 21:10</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
                    Este diário não tem acompanhamento em tempo real. Em crise, ligue 188 (CVV) ou 192 (SAMU).
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="ml-8 p-3 rounded-xl bg-teal-700 text-white">
                      Fiquei ansiosa de novo antes da reunião, mas lembrei de respirar devagar.
                    </div>
                    <div className="mr-8 p-3 rounded-xl bg-purple-50 border border-purple-200 text-slate-800">
                      <p className="flex items-center gap-1.5 text-[11px] font-bold text-purple-800 mb-1"><Sparkles className="w-3.5 h-3.5" /> Diário Guiado</p>
                      Que bom que você percebeu e usou a respiração. O que você notou no corpo depois de alguns minutos?
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 text-white text-xs space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-300">Para o psicólogo · desde a última sessão</p>
                    <p className="text-slate-200">Relata ansiedade antes de reuniões e uso da respiração diafragmática com alívio parcial.</p>
                    <p className="text-slate-400 flex items-center gap-1"><LifeBuoy className="w-3.5 h-3.5" /> Sem sinais de crise no período</p>
                  </div>
                </div>
              )}

              {/* Module 9 Visual: Combinados da sessão e registro de humor */}
              {selectedModule === 8 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <HeartHandshake className="w-4 h-4 text-teal-600" />
                      <span className="text-sm font-bold text-slate-900">Meu Espaço · paciente</span>
                    </div>
                    <span className="text-xs text-emerald-700 font-semibold">Lido em 18/12, 08:12</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">Combinados da sessão · 17/12</p>
                    <p className="text-slate-800">• Anotar no diário de pensamentos as situações de reunião</p>
                    <p className="text-slate-800">• Respiração diafragmática antes de dormir, 5 minutos</p>
                    <p className="text-slate-800">• Na próxima sessão: crenças sobre perfeccionismo</p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 text-xs space-y-2.5">
                    <p className="font-bold text-slate-900">Como você está hoje?</p>
                    {[['Humor', 4], ['Ansiedade', 2]].map(([label, value]) => (
                      <div key={label as string} className="flex items-center gap-2 sm:gap-3">
                        <span className="w-[4.5rem] shrink-0 text-slate-500">{label}</span>
                        <div className="flex gap-1 sm:gap-1.5">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <span key={n} className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${n === value ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-500'}`}>{n}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="flex flex-wrap gap-1.5">
                      {['Esperança', 'Cansaço'].map((e) => (
                        <span key={e} className="px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-semibold">{e}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Module 10 Visual: página pública do psicólogo */}
              {selectedModule === 9 && (
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4">
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                    <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold shrink-0">AR</div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900">Ana R. · Psicóloga</p>
                      <p className="text-xs text-emerald-700 font-semibold flex items-center gap-1"><BadgeCheck className="w-3.5 h-3.5" /> CRP verificado</p>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1"><Globe className="w-3 h-3" /> site · Instagram · LinkedIn</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                    {['TCC', 'Ansiedade', 'Adultos', 'LGBTQIA+'].map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">{t}</span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-slate-500">Sessão de 50 min</p>
                      <p className="font-bold text-slate-900">R$ 180,00</p>
                      <p className="text-teal-700 font-semibold">Valor social R$ 90,00</p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-slate-500">Pagamento</p>
                      <p className="font-semibold text-slate-800">Pix · Cartão</p>
                      <p className="text-slate-600">Recibo para reembolso</p>
                    </div>
                  </div>

                  <div className="text-xs space-y-2">
                    <p className="font-bold text-slate-900">Próximos horários</p>
                    <div className="flex flex-wrap gap-1.5">
                      {['Ter 14:00', 'Ter 16:00', 'Qua 09:00', 'Qui 18:00'].map((h, i) => (
                        <span key={h} className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold ${i === 0 ? 'bg-teal-700 border-teal-700 text-white' : 'border-teal-200 text-teal-800'}`}>{h}</span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-teal-50 border border-teal-100 text-xs text-teal-900 flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>Divulgue: link, QR Code e texto para a bio. Sem comissão por sessão.</span>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
