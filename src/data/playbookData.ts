import { FalseFriendItem, AgileTerm, CicdStep, PhraseItem } from '../types';

export const PLAYBOOK_PAGES = [
  { id: 1, title: 'Terminal Cover', subtitle: 'The Tech English Playbook', tag: 'START' },
  { id: 2, title: 'The Core Gap', subtitle: 'Code is Universal. Spoken English is your bridge.', tag: 'INSIGHT' },
  { id: 3, title: 'Interview Introduction', subtitle: 'Quick-Start Guide: The Dynamic JS Template', tag: 'SYNTAX' },
  { id: 4, title: 'Error Handling', subtitle: 'When You Don\'t Understand (Retry Feature)', tag: 'STRATEGY' },
  { id: 5, title: 'Agile Vocabulary (Build)', subtitle: 'Standup, Blocker, ETA, On Hold', tag: 'VOCAB' },
  { id: 6, title: 'Agile Vocabulary (Deploy)', subtitle: 'Code Review, Heads Up, Ship, Edge Case, Rollback', tag: 'VOCAB' },
  { id: 7, title: 'Slack: The Async API', subtitle: 'Clarifying, Buying Time, Aligning', tag: 'COMMUNICATION' },
  { id: 8, title: 'Meeting Navigation', subtitle: 'Managing Expectations (Tied up & Deadlines)', tag: 'MEETINGS' },
  { id: 9, title: 'Debugging False Friends', subtitle: 'Refactoring 5 Common Brazilian Dev Traps', tag: 'LINTER' },
  { id: 10, title: 'CI/CD of Fluency', subtitle: '5 Pipeline Habits to Level Up Faster', tag: 'WORKFLOW' },
  { id: 11, title: 'Push to Production', subtitle: 'Book Your Trial on Preply with Allan', tag: 'DEPLOY' },
];

export const ESSENTIAL_PHRASES: PhraseItem[] = [
  {
    id: 'intro',
    phrase: "I'm a backend developer with 4 years of experience, mostly working with Python and cloud infrastructure.",
    translationPt: "Sou desenvolvedor backend com 4 anos de experiência, principalmente com Python e infraestrutura em nuvem.",
    category: 'interview',
    tag: 'Intro Syntax',
    context: 'Use as your 15-second opening pitch in technical screenings and interviews.',
    proTip: 'Practice this out loud 3 times before any interview. The goal isn\'t to memorize—it\'s to automate the syntax so your brain can focus on the content.',
  },
  {
    id: 'repeat',
    phrase: "Could you repeat that, please?",
    translationPt: "Você poderia repetir isso, por favor?",
    category: 'error-handling',
    tag: 'Error Handling',
    context: 'When audio cuts out or the interviewer talks too fast.',
    proTip: 'Asking for a retry is a standard communication feature, not a failure.',
  },
  {
    id: 'other-words',
    phrase: "Sorry, could you say that in other words?",
    translationPt: "Desculpe, você poderia explicar isso de outra forma?",
    category: 'error-handling',
    tag: 'Error Handling',
    context: 'When you heard the words but the business logic or accent was unclear.',
    proTip: 'Natives use this daily. It shows you care about accuracy before coding.',
  },
  {
    id: 'improving',
    phrase: "Right now I'm focused on improving my English so I can work more comfortably with international teams.",
    translationPt: "No momento estou focado em aprimorar meu inglês para trabalhar mais confortavelmente com equipes internacionais.",
    category: 'error-handling',
    tag: 'Self-Awareness',
    context: 'Disarming honesty in interviews that turns language humility into growth mindset.',
  },
  {
    id: 'clarifying',
    phrase: "Just to make sure I understood — you want X, not Y, correct?",
    translationPt: "Só para ter certeza de que entendi — você quer X, e não Y, correto?",
    category: 'slack',
    tag: 'Clarifying',
    context: 'Async Slack / Jira message to prevent building the wrong feature.',
  },
  {
    id: 'buying-time',
    phrase: "I'll take a look and get back to you by end of day.",
    translationPt: "Vou dar uma olhada e te dou um retorno até o fim do dia.",
    category: 'slack',
    tag: 'Buying Time',
    context: 'When an urgent DM arrives and you need time to investigate without ghosting.',
  },
  {
    id: 'aligning',
    phrase: "Let's sync up later today.",
    translationPt: "Vamos nos alinhar mais tarde hoje.",
    category: 'slack',
    tag: 'Aligning',
    context: 'Inviting a colleague for a short 5-minute huddle/call.',
  },
  {
    id: 'deadline',
    phrase: "Quick question — do we have a deadline for this?",
    translationPt: "Pergunta rápida — nós temos um prazo para isso?",
    category: 'meeting',
    tag: 'Expectations',
    context: 'Clarifying task priority in sprint planning or ad-hoc requests.',
  },
  {
    id: 'tied-up',
    phrase: "Sorry for the delay, I was tied up with another task.",
    translationPt: "Desculpe pelo atraso, eu estava enrolado/ocupado com outra tarefa.",
    category: 'meeting',
    tag: 'Professional Excuse',
    context: 'Joining a meeting late or responding to a delayed thread gracefully.',
    proTip: "Notice how 'tied up' sounds much more natural and professional than clumsy excuses like 'I had many problems'.",
  },
  {
    id: 'heads-up',
    phrase: "Quick heads up: I found an edge case that might delay our ship date.",
    translationPt: "Um aviso rápido: encontrei um caso extremo que pode atrasar nosso lançamento.",
    category: 'agile-deploy',
    tag: 'Proactive Alert',
    context: 'Flagging potential blockers in standup or Slack before they explode in prod.',
  },
];

export const AGILE_BUILD_TERMS: AgileTerm[] = [
  {
    id: 'standup',
    term: 'standup',
    meaningPt: 'Reunião rápida diária para alinhar o time (o que fiz, o que vou fazer, impedimentos).',
    stage: 'build',
    iconName: 'Users',
    exampleDialog: [
      { speaker: 'Scrum Master', text: 'Who wants to start today\'s standup?' },
      { speaker: 'Dev (You)', text: 'I can go. Yesterday I finished the auth API. Today I\'m writing unit tests.' }
    ]
  },
  {
    id: 'blocker',
    term: 'blocker',
    meaningPt: 'Algo que está te impedindo de avançar numa tarefa (falta de acesso, bug de terceiro).',
    stage: 'build',
    iconName: 'ShieldAlert',
    exampleDialog: [
      { speaker: 'Dev (You)', text: 'I have a blocker on ticket #402. I don\'t have AWS permissions yet.' },
      { speaker: 'Tech Lead', text: 'Thanks for flagging. I\'ll ping the DevOps squad to grant IAM access.' }
    ]
  },
  {
    id: 'eta',
    term: 'ETA',
    meaningPt: 'Estimated Time of Arrival — Estimativa de quando algo vai ficar pronto/entregue.',
    stage: 'build',
    iconName: 'Clock',
    exampleDialog: [
      { speaker: 'Product Manager', text: 'What\'s the ETA on the payment gateway integration?' },
      { speaker: 'Dev (You)', text: 'My ETA is tomorrow afternoon once QA signs off.' }
    ]
  },
  {
    id: 'on-hold',
    term: 'on hold',
    meaningPt: 'Pausado, em espera (aguardando aprovação do cliente ou design).',
    stage: 'build',
    iconName: 'PauseCircle',
    exampleDialog: [
      { speaker: 'Dev (You)', text: 'Is the new dashboard redesign still on hold?' },
      { speaker: 'PM', text: 'Yes, we\'re on hold until the UX team finishes user interviews.' }
    ]
  }
];

export const AGILE_DEPLOY_TERMS: AgileTerm[] = [
  {
    id: 'code-review',
    term: 'code review',
    meaningPt: 'Revisão de código feita por outro dev antes do merge.',
    stage: 'deploy',
    iconName: 'GitPullRequest',
    exampleDialog: [
      { speaker: 'Dev (You)', text: 'Just opened a PR for the cache layer. Can someone give it a quick code review?' },
      { speaker: 'Senior Dev', text: 'Left two minor comments on your query indexing, otherwise looks clean!' }
    ]
  },
  {
    id: 'heads-up',
    term: 'heads up / to flag something',
    meaningPt: 'Aviso rápido e informal / Sinalizar um problema antecipadamente.',
    stage: 'deploy',
    iconName: 'Bell',
    exampleDialog: [
      { speaker: 'Dev (You)', text: 'Just a heads up: third-party API rate limits might hit us during peak hours.' },
      { speaker: 'Squad Lead', text: 'Good catch. Let\'s implement exponential backoff.' }
    ]
  },
  {
    id: 'to-ship',
    term: 'to ship',
    meaningPt: 'Lançar / colocar em produção (deploy para os usuários finais).',
    stage: 'deploy',
    iconName: 'Rocket',
    exampleDialog: [
      { speaker: 'Squad Lead', text: 'All green on staging tests. Are we ready to ship this v2 release?' },
      { speaker: 'Dev (You)', text: 'Ready! Pushing the deployment pipeline now.' }
    ]
  },
  {
    id: 'edge-case',
    term: 'edge case',
    meaningPt: 'Caso extremo, situação fora do padrão ou limite não comum do sistema.',
    stage: 'deploy',
    iconName: 'Cpu',
    exampleDialog: [
      { speaker: 'QA Engineer', text: 'What happens if a user submits negative numbers in checkout?' },
      { speaker: 'Dev (You)', text: 'That\'s a rare edge case, but I added a guard clause to sanitize it.' }
    ]
  },
  {
    id: 'rollback',
    term: 'rollback',
    meaningPt: 'Reverter uma mudança ou deploy para a versão estável anterior.',
    stage: 'deploy',
    iconName: 'RotateCcw',
    exampleDialog: [
      { speaker: 'DevOps', text: 'High error rate spikes in production logs right after deploy!' },
      { speaker: 'Dev (You)', text: 'Let\'s trigger an immediate rollback to commit v1.4.2 while we investigate.' }
    ]
  }
];

export const FALSE_FRIENDS: FalseFriendItem[] = [
  {
    id: 'age',
    wrong: '[-] I have 30 years',
    correct: '[+] I am 30 years old',
    explanationPt: 'Em inglês não "temos" idade, nós "somos" a idade (verb To Be).',
    category: 'Grammar Trap',
    exampleWrong: 'I have 28 years and work at a fintech.',
    exampleCorrect: 'I am 28 years old and work at a fintech.',
  },
  {
    id: 'actually',
    wrong: '[-] Actually (achando que é "atualmente")',
    correct: '[+] Currently = atualmente | Actually = na verdade',
    explanationPt: '"Actually" significa "na verdade / de fato". Se quiser dizer "atualmente", use "Currently" ou "Right now".',
    category: 'False Cognate',
    exampleWrong: 'Actually I am studying Docker (querendo dizer atualmente).',
    exampleCorrect: 'Currently I am studying Docker / Actually, Docker is easy once you understand containers.',
  },
  {
    id: 'pretend',
    wrong: '[-] I pretend to finish today',
    correct: '[+] I intend to finish today / I plan to',
    explanationPt: '"Pretend" significa "fingir". Para "pretender", use "intend", "plan to" ou "aim to". Dizer "I pretend to work" soa como "eu finjo que trabalho"!',
    category: 'Dangerous False Friend',
    exampleWrong: 'I pretend to deploy the feature by 5 PM.',
    exampleCorrect: 'I intend / plan to deploy the feature by 5 PM.',
  },
  {
    id: 'push',
    wrong: '[-] Push (usado igual ao português "puxar")',
    correct: '[+] Push = empurrar (e Git push) | Pull = puxar (Git pull)',
    explanationPt: 'Na porta ou no dia a dia: "Push" é empurrar. "Pull" é puxar. No Git, você "dá push" para empurrar commits para o servidor remoto e "pull" para puxar.',
    category: 'Direction Trap',
    exampleWrong: 'Push the door to enter (quando a porta é de puxar).',
    exampleCorrect: 'Pull the handle to open the server rack door.',
  },
  {
    id: 'agree',
    wrong: '[-] I am agree',
    correct: '[+] I agree / I disagree',
    explanationPt: '"Agree" já é um verbo em inglês ("concordar"). Não precisa do "am". Diga apenas "I agree" ou "I totally agree".',
    category: 'Verbal Trap',
    exampleWrong: 'I am agree with your refactor proposal.',
    exampleCorrect: 'I agree with your refactor proposal.',
  },
];

export const CICD_STEPS: CicdStep[] = [
  {
    number: 1,
    title: 'Commit Daily',
    summary: 'Fale todos os dias',
    detailPt: '10 minutos diários valem mais que 2 horas semanais. O cérebro cria caminhos neurais na consistência, não no esforço acumulado em um só dia.',
    actionableExercise: 'Grave um áudio de 60 segundos explicando o que você codou hoje em inglês.',
  },
  {
    number: 2,
    title: 'Log Data',
    summary: 'Grave sua voz',
    detailPt: 'É desconfortável no início, mas é o jeito mais rápido de identificar o que ajustar na entonação e ritmo de fala.',
    actionableExercise: 'Use o gravador integrado neste playbook para comparar sua pronúncia com a nativa.',
  },
  {
    number: 3,
    title: 'Use Libraries',
    summary: 'Aprenda dentro do contexto',
    detailPt: 'Vocabulário de tech rende 10x mais que inglês genérico de aeroporto ou hotel. Foque em termos de squads, arquitetura e bugs.',
    actionableExercise: 'Substitua termos genéricos por vocabulário de squad: blocker, ETA, edge case, tradeoff.',
  },
  {
    number: 4,
    title: 'Test in Prod',
    summary: 'Erre em voz alta',
    detailPt: 'Fluência vem da prática real sob pressão, não da frase perfeita pensada na cabeça por 3 minutos antes de falar.',
    actionableExercise: 'Na próxima daily, seja o primeiro a se voluntariar para falar ou use a frase de "Error Handling".',
  },
  {
    number: 5,
    title: 'Code Review',
    summary: 'Tenha feedback de alguém da área',
    detailPt: 'Corrigir sozinho tem limite. Ter um mentor ou professor especializado no ecossistema de tech acelera seu salto para vagas globais.',
    actionableExercise: 'Agende uma aula experimental para mapear seus gaps específicos de entrevista técnica.',
  },
];
