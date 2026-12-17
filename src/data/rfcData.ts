export interface TherapyCase {
  id: string;
  name: string;
  avatar: string;
  modality: string;
  approach: string;
  sessionNumber: number;
  duration: string;
  date: string;
  transcript: {
    speaker: 'TERAPEUTA' | 'PACIENTE';
    time: string;
    text: string;
  }[];
  soap: {
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
  };
  privateNotes: string;
}

export const THERAPY_CASES: TherapyCase[] = [
  {
    id: 'case-1',
    name: 'Mariana S. (32 anos)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    modality: 'Teleconsulta (sala própria, sem gravação)',
    approach: 'Terapia Cognitivo-Comportamental (TCC)',
    sessionNumber: 8,
    duration: '50 min',
    date: 'Hoje, 14:00',
    transcript: [
      {
        speaker: 'TERAPEUTA',
        time: '00:02',
        text: 'Boa tarde, Mariana. Como você passou a semana desde o nosso último encontro onde combinamos as técnicas de respiração diafragmática para momentos de pico no trabalho?'
      },
      {
        speaker: 'PACIENTE',
        time: '00:24',
        text: 'Olá, doutor(a). Foi uma semana desafiadora, mas senti uma diferença real. Na quarta-feira tive uma reunião muito tensa de fechamento de metas e meu coração começou a disparar. Consegui parar por 3 minutos antes de entrar na sala, apliquei a respiração 4-7-8 e a sensação de desmaio não veio. Ainda fiquei com aperto no peito, mas não tive a crise de pânico que costumava ter.'
      },
      {
        speaker: 'TERAPEUTA',
        time: '01:05',
        text: 'Isso é um avanço crucial na autorregulação fisiológica. E quais pensamentos automáticos surgiram naquele momento de pré-reunião?'
      },
      {
        speaker: 'PACIENTE',
        time: '01:28',
        text: 'Veio aquele clássico: "Eles vão perceber que não dou conta e serei demitida". Mas me lembrei da nossa tabela de distorções cognitivas de catastrofização e tentei pensar: "Eu me preparei para essa apresentação e estou nervosa porque me importo, não porque sou incapaz". Consegui concluir a apresentação sem travar.'
      },
      {
        speaker: 'TERAPEUTA',
        time: '02:10',
        text: 'Excelente reestruturação cognitiva in vivo. Como ficou o seu padrão de sono após esses episódios?'
      },
      {
        speaker: 'PACIENTE',
        time: '02:30',
        text: 'Dormi em média 6 horas por noite. Acordo ainda cansada na sexta-feira, mas a insônia inicial diminuiu cerca de 40%.'
      }
    ],
    soap: {
      subjective: 'Paciente relata melhora na modulação de crises de ansiedade após uso da respiração diafragmática durante situação ansiogênica corporativa. Identificou pensamentos automáticos disfuncionais ("vão perceber que não dou conta") e aplicou com êxito o questionamento socrático e reestruturação de catastrofização. Insônia inicial apresentou redução estimada de 40%.',
      objective: 'Apresenta-se orientada globalmente, afeto congruente com o relato, discurso fluente e com boa capacidade reflexiva e insight. Postura corporal relaxada ao longo da videoconferência, com bom engajamento nas intervenções propostas.',
      assessment: 'Evolução favorável do quadro de Transtorno de Ansiedade Generalizada (TAG) com aumento consistente da autoeficácia e adesão às técnicas de manejo comportamental e cognitivo da TCC. Boa resposta na redução da resposta fisiológica simpática em contexto ocupacional.',
      plan: '1. Manter registro no diário de pensamentos disfuncionais (RPD) com foco em situações de avaliação de desempenho. 2. Implementar higiene do sono estruturada para atenuar o cansaço residual. 3. Próxima sessão focará na flexibilização de crenças intermediárias sobre perfeccionismo.'
    },
    privateNotes: 'A paciente demonstra forte dependência de validação de figuras de autoridade na empresa. Explorar na próxima sessão as experiências infantis com exigências paternas sobre notas escolares.'
  },
  {
    id: 'case-2',
    name: 'Carlos E. (45 anos)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    modality: 'Teleconsulta (sala própria, sem gravação)',
    approach: 'Psicologia Humanista / Fenomenológica',
    sessionNumber: 14,
    duration: '50 min',
    date: 'Ontem, 16:00',
    transcript: [
      {
        speaker: 'TERAPEUTA',
        time: '00:03',
        text: 'Carlos, na sessão passada tocamos no silêncio que você sentiu após o falecimento do seu irmão. O que ecoou em você nesses dias?'
      },
      {
        speaker: 'PACIENTE',
        time: '00:25',
        text: 'Eu passei a semana tentando evitar mexer nas coisas dele no quarto de visitas. Mas ontem abri a porta e vi uma jaqueta dele. Chorei muito, coisa que não fazia há quase quatro meses. Parecia que uma represa havia se rompido. Foi doloroso, mas depois tive uma sensação de alívio que não sentia há muito tempo.'
      },
      {
        speaker: 'TERAPEUTA',
        time: '01:10',
        text: 'Permitir-se entrar em contato com a dor sem julgar o choro como fraqueza é parte fundamental desse processo de luto.'
      },
      {
        speaker: 'PACIENTE',
        time: '01:32',
        text: 'Sim. Antes eu achava que chorar significava que eu estava regredindo ou sendo fraco diante da minha família. Agora começo a entender que estou apenas sentindo a falta de alguém que foi insubstituível.'
      }
    ],
    soap: {
      subjective: 'Paciente relata episódio significativo de catarse e elaboração do luto vicário após meses de contenção afetiva. Rompeu o padrão de evitação experiencial ao confrontar pertences do irmão falecido, vivenciando alívio e menor culpa pelo sofrimento expresso.',
      objective: 'Expressão facial compungida nos primeiros 20 minutos, evoluindo para semblante mais sereno e receptivo. Contato ocular mantido, sem sinais de desorganização psicomotora ou ideação de autoextermínio.',
      assessment: 'Transição da fase de entorpecimento/negação emocional para fase de elaboração e acolhimento da perda. Redução do mecanismo de defesa rígido (intelectualização do luto). Prognóstico favorável.',
      plan: '1. Manter escuta fenomenológica acolhedora. 2. Estimular expressão de rituais de despedida simbólica sem pressões de prazo. 3. Monitorar rede de apoio familiar.'
    },
    privateNotes: 'Acompanhar a relação conjugal, pois Carlos mencionou que a esposa se incomoda quando ele demonstra vulnerabilidade.'
  }
];

export const RFC_MODULES = [
  {
    id: 'modulo-1',
    badge: 'Etapa 1 • Agendar',
    title: 'Agenda Inteligente & Redução de Faltas',
    description: 'Controle completo da sua grade clínica com intervalo entre sessões, agendamento recorrente e lembretes por e-mail com confirmação de presença.',
    highlights: [
      'Lembrete automático por e-mail 48h antes, com confirmar ou cancelar pelo link',
      'Paciente cancela online até 24h antes; depois disso, só falando com você',
      'Intervalo entre sessões (10 a 15 min) para você respirar entre um atendimento e outro',
      'Fluxo de estados da sessão: Solicitada, Confirmada, Em Andamento e Concluída'
    ],
    tag: 'Redução de No-show'
  },
  {
    id: 'modulo-preparar',
    badge: 'Etapa 2 • Preparar',
    title: 'Sessão Anterior à Mão & Pontos para Retomar',
    description: 'Ao entrar na sala, você já vê o que o paciente quer trazer hoje e o que vocês combinaram na última sessão: o plano em destaque, as metas em aberto e a evolução das escalas, sem abrir o prontuário.',
    highlights: [
      'Check-in do paciente na véspera: ele conta o que quer trazer e como foi a semana, com alerta se houver sinal de risco',
      'O plano da última evolução em destaque; subjetivo, objetivo e avaliação a um clique',
      'Alertas de crise da sessão anterior, metas em aberto e PHQ-9/GAD-7 com a pontuação anterior',
      'Pontos para retomar sugeridos pela IA, cada um com a origem para você conferir (só com autorização do paciente)',
      'Só você vê: o paciente nunca vê o painel, que também some quando você compartilha a tela'
    ],
    tag: 'Contexto em segundos'
  },
  {
    id: 'modulo-2',
    badge: 'Etapa 3 • Atender',
    title: 'Teleconsulta Própria, sem Gravação',
    description: 'Sala de vídeo da própria plataforma, criada para cada consulta: só o psicólogo e o paciente da sessão entram, nada é gravado e a transcrição alimenta o prontuário.',
    highlights: [
      'Link exclusivo da sala gerado automaticamente para cada consulta',
      'Sala de espera (Knocking) mandatória: nenhum paciente entra na sessão anterior',
      'Sem gravação de áudio ou vídeo: só a transcrição da fala segue para o prontuário',
      'Acesso seguro e sem necessidade de instalação de aplicativos pesados pelo paciente'
    ],
    tag: 'Vídeo criptografado'
  },
  {
    id: 'modulo-3',
    badge: 'Etapa 4 • Transcrever',
    title: 'Transcrição & Rascunho da Evolução com IA',
    description: 'Na teleconsulta, capture as falas com consentimento verificado e separe quem é psicólogo e quem é paciente. Na sessão presencial, dite o resumo logo depois. Nos dois casos, receba um rascunho da evolução clínica em segundos.',
    highlights: [
      'Separa automaticamente a fala do psicólogo e a do paciente',
      'Atendeu presencialmente? Dite o resumo da sessão (até 10 min): o áudio vira texto e é apagado, você corrige e gera o rascunho',
      'Estruturação automática nos 4 eixos clínicos: Subjetivo, Objetivo, Avaliação e Plano',
      'Você sempre revisa, edita e assina: a IA não registra nada sozinha',
      'Nome, CPF e contatos saem do texto antes da IA, e os dados nunca são usados para treinar modelos'
    ],
    tag: 'Revisado por você'
  },
  {
    id: 'modulo-4',
    badge: 'Etapa 5 • Registrar',
    title: 'Prontuário Imutável & Notas Confidenciais',
    description: 'Registro cronológico inviolável com separação legal entre o prontuário oficial (direito do paciente) e as impressões reflexivas privadas do terapeuta.',
    highlights: [
      'Nada é apagado nem sobrescrito: correções entram como termos de retificação',
      'Segregação lógica entre notas de trabalho reflexivas e prontuário documental',
      'Anamnese biopsicossocial completa: a IA sugere os campos vazios a partir de uma sessão e você revisa antes de salvar',
      'Histórico de quem abriu ou alterou cada registro, protegido contra adulteração'
    ],
    tag: 'Conforme o CFP'
  },
  {
    id: 'modulo-5',
    badge: 'Etapa 6 • Emitir documentos',
    title: 'Emissão de Laudos & Validação Pública QR Code',
    description: 'Crie documentos oficiais conforme a Resolução CFP nº 006/2019 com assinatura eletrônica e um código público para terceiros conferirem a autenticidade.',
    highlights: [
      'Modelos prontos: Declaração, Atestado, Relatório e Laudo Psicológico',
      'Assinatura eletrônica (certificado ICP-Brasil em breve)',
      'PDF pronto para imprimir ou enviar, com o QR Code de validação no rodapé',
      'QR Code com verificação pública de integridade sem expor o prontuário sigiloso'
    ],
    tag: 'Resolução CFP 006/2019'
  },
  {
    id: 'modulo-financeiro',
    badge: 'Etapa 7 • Receber',
    title: 'Financeiro do Consultório & Receita Saúde',
    description: 'Saiba quem está devendo, emita o recibo que o paciente usa no reembolso do plano e feche o mês com os pagamentos prontos para lançar no Receita Saúde.',
    highlights: [
      'Contas a receber por paciente, com o maior saldo primeiro e quitação de todas as sessões em aberto de uma vez',
      'Recibo de honorários para reembolso do convênio, com validação pública, que o paciente também encontra no portal',
      'Receita Saúde: pagamentos do mês com CPF de quem pagou e de quem foi atendido, prontos para copiar ou baixar em planilha; a emissão continua no gov.br',
      'Termo de honorários e prestação de serviços gerado para cada paciente'
    ],
    tag: 'Sem planilha paralela'
  },
  {
    id: 'modulo-diario',
    badge: 'Entre as sessões',
    title: 'Diário Guiado com IA para o Paciente',
    description: 'Um espaço opcional para o paciente registrar como está entre as sessões, com psicoeducação da IA. Você recebe um resumo do que ele escreveu desde a última sessão, para conferir com ele.',
    highlights: [
      'Opcional e só com o consentimento específico do próprio paciente, que pode revogar quando quiser',
      'Aviso sempre visível de que não há acompanhamento em tempo real; em sinal de crise, mostra o CVV (188) e o SAMU (192) e alerta você',
      'Resumo para o psicólogo desde a última sessão, que também entra nos pontos para retomar; você valida com o paciente antes do prontuário',
      'Nome, CPF, telefones e e-mails saem do texto antes da IA; você recebe no máximo um aviso por dia, sem o conteúdo'
    ],
    tag: 'Opcional para o paciente'
  },
  {
    id: 'modulo-paciente',
    badge: 'Depois da sessão',
    title: 'Combinados da Sessão & Registro de Humor',
    description: 'O paciente sai da sessão com os combinados por escrito e conta como está nos dias seguintes. Você chega à próxima sessão sabendo como foi a semana.',
    highlights: [
      'Combinados da sessão: a IA sugere até 6 pontos a partir só do Subjetivo e do Plano da evolução assinada (ou você escreve à mão); você revisa e compartilha',
      'O paciente lê no portal e você vê quando foi lido; avaliação, notas privadas e diagnóstico nunca entram',
      '"Como você está hoje?": humor e ansiedade de 1 a 5, até 3 emoções e uma nota curta, sem IA, em segundos',
      'Na ficha, gráficos de humor e ansiedade de 14, 30 ou 90 dias ao lado das aplicações de PHQ-9 e GAD-7'
    ],
    tag: 'Portal do paciente'
  },
  {
    id: 'modulo-pagina',
    badge: 'Ser encontrado',
    title: 'Sua Página Pública & Agendamento Direto',
    description: 'Uma página sua na busca de psicólogos, com o que o paciente precisa saber para decidir, e os horários livres da sua grade para ele marcar a primeira sessão, sem comissão por sessão.',
    highlights: [
      'CRP verificado, formação, abordagens, especialidades, público atendido e atendimento afirmativo',
      'Valor da sessão, valor social, recibo para reembolso, formas de pagamento (Pix, cartão, transferência), site, Instagram e LinkedIn',
      'Próximos horários livres da sua grade: o paciente pede a primeira sessão pela página e você aceita ou recusa',
      'Divulgue com link, QR Code e texto pronto para a bio; veja a prévia antes de publicar; depoimentos só com autorização do paciente e iniciais'
    ],
    tag: 'Sem comissão'
  }
];

export const SECURITY_ARCHITECTURE_STEPS = [
  {
    step: '1. Ingestão Segura',
    title: 'Canal Criptografado TLS 1.3',
    desc: 'O tráfego de dados entre terapeuta, paciente e servidores viaja sob criptografia TLS 1.3 com Perfect Forward Secrecy.',
    sub: 'Camada de Trânsito'
  },
  {
    step: '2. Chaves separadas',
    title: 'Chave Mestra + Chave por Paciente',
    desc: 'A chave mestra fica fora do banco de dados. Cada paciente tem a própria chave de dados, protegida por ela.',
    sub: 'Camada Criptográfica'
  },
  {
    step: '3. Campo a campo',
    title: 'Dados Pessoais e Prontuários Criptografados',
    desc: 'Quem tiver acesso direto ao banco de dados não consegue ler nomes, CPFs ou evoluções clínicas.',
    sub: 'Camada de Banco'
  },
  {
    step: '4. Busca protegida',
    title: 'Busca por CPF sem Expor o CPF',
    desc: 'Pesquise pacientes por CPF ou e-mail sem que esses dados fiquem legíveis ou indexados em texto claro.',
    sub: 'Privacidade na Busca'
  },
  {
    step: '5. Trilha de Acessos',
    title: 'Histórico à Prova de Alteração',
    desc: 'Cada leitura, decifragem ou exportação entra num histórico encadeado: qualquer alteração ou exclusão posterior fica evidente.',
    sub: 'Conformidade & Auditoria'
  }
];

export const DOCUMENT_TEMPLATES = [
  {
    id: 'atestado',
    name: 'Atestado Psicológico',
    regulation: 'Resolução CFP nº 006/2019 (Art. 10)',
    purpose: 'Atestar condições psicológicas para finalidades específicas (afastamento, aptidão, etc.).',
    structure: 'Identificação • Descrição Justificada • Conclusão Fundamentada',
    previewContent: {
      title: 'ATESTADO PSICOLÓGICO',
      lawReference: 'Emitido nos termos da Resolução CFP nº 006/2019',
      therapist: 'Dra. Vanessa Andrade — CRP 06/142980',
      patient: 'Mariana Silva de Oliveira — CPF ***.482.918-**',
      body: 'Atesto, para os devidos fins de saúde ocupacional, que a paciente supra-identificada encontra-se em acompanhamento psicológico clínico sob meus cuidados profissionais desde 12/03/2026. A paciente apresenta sintomatologia compatível com sobrecarga adaptativa ocupacional, sendo recomendada a redução temporária de viagens a trabalho e concessão de 3 (três) dias de repouso para restauração psicossomática e continuidade das intervenções de manejo do estresse.',
      date: 'São Paulo, 26 de Setembro de 2026',
      signature: 'Documento assinado eletronicamente • Código de Autenticidade: 8b22-c0a1-94d9'
    }
  },
  {
    id: 'declaracao',
    name: 'Declaração de Comparecimento',
    regulation: 'Resolução CFP nº 006/2019 (Art. 9)',
    purpose: 'Comprovar presença, dia e horário do paciente ou responsável em sessão.',
    structure: 'Identificação • Texto Declaratório com Horários • Encerramento',
    previewContent: {
      title: 'DECLARAÇÃO DE COMPARECIMENTO',
      lawReference: 'Emitido nos termos da Resolução CFP nº 006/2019',
      therapist: 'Dra. Vanessa Andrade — CRP 06/142980',
      patient: 'Mariana Silva de Oliveira — CPF ***.482.918-**',
      body: 'Declaro, a pedido da parte interessada, que a sra. Mariana Silva de Oliveira compareceu à sessão de telepsicologia no dia 26/09/2026, no intervalo compreendido entre 14:00 e 14:50 horas, para atendimento clínico individualizado.',
      date: 'São Paulo, 26 de Setembro de 2026',
      signature: 'Documento assinado eletronicamente • Código de Autenticidade: 4df1-e89a-77bc'
    }
  },
  {
    id: 'relatorio',
    name: 'Relatório Psicológico',
    regulation: 'Resolução CFP nº 006/2019 (Art. 11)',
    purpose: 'Exposição técnica e fundamentada da evolução do processo terapêutico.',
    structure: 'Identificação • Demanda • Procedimento • Análise • Conclusão',
    previewContent: {
      title: 'RELATÓRIO PSICOLÓGICO',
      lawReference: 'Emitido nos termos da Resolução CFP nº 006/2019',
      therapist: 'Dra. Vanessa Andrade — CRP 06/142980',
      patient: 'Mariana Silva de Oliveira — CPF ***.482.918-**',
      body: '1. IDENTIFICAÇÃO DO PROCESSO: Avaliação de acompanhamento em psicoterapia breve. 2. DESCRIÇÃO DA DEMANDA: Queixa de episódios de taquicardia situacional e pensamentos intrusivos em reuniões corporativas. 3. PROCEDIMENTO: Realizadas 8 sessões estruturadas baseadas na TCC, com treino de respiração e diário de pensamentos. 4. ANÁLISE: Observou-se recuperação significativa da estabilidade emocional e remissão dos sintomas de despersonalização. 5. CONCLUSÃO: Encaminhamento satisfatório com alta parcial prevista para mais 4 sessões.',
      date: 'São Paulo, 26 de Setembro de 2026',
      signature: 'Documento assinado eletronicamente • Código de Autenticidade: 91fa-22bb-65de'
    }
  }
];

export const COMPARISON_DATA = [
  {
    feature: 'Conformidade com Resolução CFP 011/2018 (e-Psi)',
    terapiaInFoco: true,
    whatsappZoom: false,
    prontuarioGenerico: 'Parcial',
    iaGenerica: false
  },
  {
    feature: 'Prontuário e dados do paciente cifrados',
    terapiaInFoco: true,
    whatsappZoom: false,
    prontuarioGenerico: false,
    iaGenerica: false
  },
  {
    feature: 'Transcrição que separa psicólogo e paciente',
    terapiaInFoco: true,
    whatsappZoom: false,
    prontuarioGenerico: false,
    iaGenerica: 'Genérica'
  },
  {
    feature: 'Rascunho da evolução revisado e assinado por você',
    terapiaInFoco: true,
    whatsappZoom: false,
    prontuarioGenerico: false,
    iaGenerica: false
  },
  {
    feature: 'Teleconsulta própria com Sala de Espera, sem gravação',
    terapiaInFoco: true,
    whatsappZoom: false,
    prontuarioGenerico: false,
    iaGenerica: false
  },
  {
    feature: 'Guarda legal de 20 anos com pedido de exclusão LGPD',
    terapiaInFoco: true,
    whatsappZoom: false,
    prontuarioGenerico: false,
    iaGenerica: false
  },
  {
    feature: 'Emissão de Laudos com QR Code e Validação Pública',
    terapiaInFoco: true,
    whatsappZoom: false,
    prontuarioGenerico: 'Manual',
    iaGenerica: false
  },
  {
    feature: 'Garantia de Não-Treinamento de IA com Dados Clínicos',
    terapiaInFoco: true,
    whatsappZoom: false,
    prontuarioGenerico: false,
    iaGenerica: 'Risco Alto'
  }
];

export const FAQS = [
  {
    category: 'Ética & CFP',
    question: 'O Conselho Federal de Psicologia permite o uso de IA e transcrição em sessões?',
    answer: 'Sim, desde que observadas as Resoluções CFP nº 011/2018 (Telepsicologia) e o Código de Ética Profissional (Art. 9º sobre sigilo). O TerapiaInFoco foi concebido estritamente dentro da lei: 1) O paciente assina termo de consentimento livre e esclarecido explícito; 2) A IA atua unicamente como assistente de transcrição e formatação SOAP; 3) A revisão humana é obrigatória: nenhuma nota clínica é registrada ou assinada sem a conferência, edição e validação manual do psicólogo.'
  },
  {
    category: 'Segurança & LGPD',
    question: 'A transcrição grava a sessão? O que acontece com o áudio?',
    answer: 'Nada é gravado: nem áudio, nem vídeo. Com a autorização do paciente, o navegador envia a fala em trechos de 8 segundos, por conexão cifrada, para ser convertida em texto, e o áudio é apagado da memória assim que o texto fica pronto. O vídeo nunca é enviado para transcrição. Só o texto, cifrado, vai para o prontuário, e o paciente pode recusar ou revogar a transcrição a qualquer momento: a sessão continua normalmente, só sem o texto.'
  },
  {
    category: 'Segurança & LGPD',
    question: 'A inteligência artificial retém ou utiliza os dados dos meus pacientes para treinamento?',
    answer: 'Não. O rascunho da evolução é gerado com a OpenAI, que não usa os dados enviados pela API para treinar modelos. Antes do envio, nomes, CPF, telefones e e-mails são removidos do texto. A teleconsulta não é gravada: o áudio vira texto durante a sessão e é descartado, e a síntese só acontece com o consentimento específico do paciente para uso de IA, registrado na plataforma.'
  },
  {
    category: 'Teleconsulta & Prática',
    question: 'A IA decide o que vou tratar na sessão?',
    answer: 'Não. Ao entrar na consulta você vê o plano que registrou na sessão anterior, as metas em aberto e as escalas. Se quiser, o botão "Sugerir com IA" lista até 5 pontos que vale retomar, cada um com a origem (ex.: "Plano da sessão 7") para você conferir. São lembretes tirados do seu próprio registro, não uma pauta: a condução continua sendo sua. A IA não recebe o nome do paciente nem as suas notas privadas, nada disso vai para o prontuário, e o recurso só funciona com o consentimento do paciente para uso de IA.'
  },
  {
    category: 'Segurança & LGPD',
    question: 'O que ocorre se o paciente solicitar exclusão de dados com base na LGPD (Art. 18)?',
    answer: 'O direito à exclusão da LGPD tem limite no cumprimento de obrigação legal: o prontuário precisa ser guardado (Resolução CFP nº 001/2009 e Lei nº 13.787/2018, que prevê 20 anos após o último registro). Quando o paciente pede exclusão, o TerapiaInFoco remove os dados de contato ativos e mantém o prontuário cifrado e bloqueado até o fim do prazo de guarda, quando ele é eliminado com registro da destruição.'
  },
  {
    category: 'Teleconsulta & Prática',
    question: 'Por que a teleconsulta acontece em uma sala própria e não no Google Meet ou Zoom?',
    answer: 'A sessão acontece em uma sala própria, com vídeo criptografado de ponta a ponta, criada para cada consulta: só entram o psicólogo e o paciente daquela sessão, com sala de espera, e nenhuma gravação de áudio ou vídeo é feita. A fala é transcrita durante a sessão e o áudio é descartado logo em seguida, então os dados de saúde não passam por ferramentas de videoconferência de terceiros.'
  },
  {
    category: 'Teleconsulta & Prática',
    question: 'Também atendo presencialmente. Consigo usar a IA nessas sessões?',
    answer: 'Sim. Na sessão presencial não há um microfone por pessoa, então nada é captado durante o atendimento: logo depois, em Evoluções, você dita o resumo da sessão (até 10 minutos, com um roteiro do que comentar). O áudio vira texto em trechos de 8 segundos e é apagado, você corrige o texto e gera o rascunho da evolução nos 4 eixos, como na teleconsulta. Só a sua voz é usada, e o recurso exige o consentimento do paciente para uso de IA.'
  },
  {
    category: 'Teleconsulta & Prática',
    question: 'Já uso planilha ou outro sistema. Preciso cadastrar meus pacientes um a um?',
    answer: 'Não. Em Pacientes, o botão "Importar CSV" traz até 200 pacientes por vez de uma planilha salva como CSV (Excel, Google Planilhas ou exportação do sistema anterior), com nome, e-mail, telefone, data de nascimento e CPF. Antes de importar você vê uma prévia com os erros de cada linha, quem já está cadastrado é pulado, e cada paciente recebe por e-mail o convite para criar a conta. Os dados são cifrados ao entrar. O consentimento para transcrição com IA continua sendo pedido a cada paciente. Para trazer prontuários antigos, a migração assistida é gratuita.'
  },
  {
    category: 'Teleconsulta & Prática',
    question: 'O Diário Guiado conversa com meu paciente no meu lugar?',
    answer: 'Não. O Diário Guiado é um espaço opcional, que o próprio paciente ativa com um consentimento específico, para registrar como está entre as sessões; a IA responde com acolhimento e psicoeducação, sem diagnóstico nem conduta clínica, e o aviso de que não há acompanhamento em tempo real fica sempre visível. Em sinal de crise, o paciente vê o CVV (188) e o SAMU (192) e você recebe um alerta. Nome, CPF, telefones e e-mails saem do texto antes da IA. Você vê um resumo desde a última sessão, como insumo para conversar com o paciente, e decide o que vai para o prontuário.'
  },
  {
    category: 'Prontuário & Documentos',
    question: 'Como fica o recibo para o Imposto de Renda (Receita Saúde)?',
    answer: 'Desde 2025 o recibo de saúde para o IR é emitido no Receita Saúde, no gov.br. O TerapiaInFoco não emite esse recibo por você, mas deixa o trabalho pronto: no Financeiro, a aba Receita Saúde lista os pagamentos do mês com data, valor, CPF de quem pagou e de quem foi atendido, para copiar campo a campo ou baixar em planilha, e você marca o que já lançou. O recibo para reembolso do plano de saúde continua saindo pela plataforma, com validação pública.'
  },
  {
    category: 'Prontuário & Documentos',
    question: 'O paciente vê o que escrevo no prontuário?',
    answer: 'Não. O prontuário e as notas privadas ficam só com você. O paciente vê apenas o que você decide compartilhar: os combinados da sessão, que a IA pode sugerir a partir do Subjetivo e do Plano da evolução já assinada (sem a avaliação, sem diagnóstico, escalas ou medicação), e que você revisa, edita e envia. Ele lê no portal, e você vê quando foi lido.'
  },
  {
    category: 'Teleconsulta & Prática',
    question: 'Como os pacientes me encontram pela plataforma?',
    answer: 'Pela sua página pública. Depois que o seu CRP é verificado e você publica o perfil, ele aparece na busca de psicólogos, que filtra por abordagem, especialidade, valor, público atendido, atendimento afirmativo, valor social e recibo para reembolso. Na página, o paciente vê a sua formação, valores, formas de pagamento e redes, e pede a primeira sessão nos horários livres da sua grade; você aceita ou recusa. Não há comissão por sessão. Para divulgar fora da plataforma, você tem o link, um QR Code e um texto pronto para a bio do Instagram ou o WhatsApp.'
  },
  {
    category: 'Prontuário & Documentos',
    question: 'Os documentos emitidos (atestados, declarações e laudos) são aceitos legalmente?',
    answer: 'Sim. Todos os documentos seguem rigorosamente a estrutura prevista na Resolução CFP nº 006/2019 e saem com assinatura eletrônica da plataforma; quem precisar de assinatura com certificado digital pode baixar o PDF e assiná-lo com o próprio certificado ICP-Brasil ou no assinador do gov.br. Cada documento gerado acompanha um QR Code criptográfico que permite a empresas, escolas ou juízos validarem a autenticidade e integridade do atestado sem expor os dados sigilosos do prontuário.'
  }
];

/** Recursos incluídos em todos os planos; os planos mudam só a cota de sessões com IA. */
export const PRICING_INCLUDED = [
  'Agenda, pacientes e prontuário ilimitados',
  'Importação de pacientes por planilha (CSV), com convite automático',
  'Sala de teleconsulta própria com sala de espera',
  'Prontuário eletrônico imutável (CFP nº 001/2009)',
  'Atestados, laudos e declarações (CFP nº 006/2019) com validação por QR Code',
  'Portal do paciente e lembretes automáticos por e-mail',
  'Financeiro: contas a receber, recibos para reembolso e relatório para o Receita Saúde',
  'Página pública na busca de psicólogos, sem comissão por sessão',
  'Prontuário e dados do paciente cifrados',
  'Sessões sem IA ilimitadas'
];

/** Preço da sessão com IA além da cota do plano. */
export const PRICING_EXTRA_SESSION = '2,50';

export const PRICING_PLANS = [
  {
    id: 'inicial',
    name: 'Inicial',
    tagline: 'Para quem está começando a prática clínica',
    price: '39,90',
    aiSessions: 15,
    popular: false,
    features: [
      'Transcrição ao vivo ou ditado presencial, com rascunho da evolução revisado por você',
      'Até ~4 pacientes por semana com IA'
    ],
    cta: 'Começar teste grátis'
  },
  {
    id: 'essencial',
    name: 'Essencial',
    tagline: 'Para quem atende em meio período',
    price: '69,90',
    aiSessions: 35,
    popular: false,
    features: [
      'Transcrição ao vivo ou ditado presencial, com rascunho da evolução revisado por você',
      'Sessão anterior à mão e pontos para retomar com IA',
      'Até ~8 pacientes por semana com IA'
    ],
    cta: 'Começar teste grátis'
  },
  {
    id: 'profissional',
    name: 'Profissional',
    tagline: 'Para psicólogos com agenda ativa',
    price: '99,90',
    aiSessions: 60,
    popular: true,
    badge: 'Mais escolhido',
    features: [
      'Transcrição ao vivo ou ditado presencial, com rascunho da evolução revisado por você',
      'Sessão anterior à mão, check-in do paciente e pontos para retomar com IA',
      'Até ~15 pacientes por semana com IA'
    ],
    cta: 'Começar teste grátis'
  },
  {
    id: 'agenda-cheia',
    name: 'Agenda Cheia',
    tagline: 'Para quem atende em tempo integral',
    price: '159,90',
    aiSessions: 100,
    popular: false,
    features: [
      'Transcrição ao vivo ou ditado presencial, com rascunho da evolução revisado por você',
      'Sessão anterior à mão, check-in do paciente e pontos para retomar com IA',
      'Até ~25 pacientes por semana com IA'
    ],
    cta: 'Começar teste grátis'
  }
];
