/**
 * Fonte única dos dados do currículo.
 * Para atualizar o site, edite apenas este arquivo.
 */

export interface Projeto {
  nome: string;
  descricao: string;
  tecnologias: string[];
  link?: string;
}

export interface Experiencia {
  cargo: string;
  empresa: string;
  periodo: string;
  atividades: string[];
}

export const CURRICULUM = {
  nome: 'João Vitor Rangel de Godoy',
  apelido: 'Rangel',
  titulo: 'Assistente de Informática I · Estudante de Ciência da Computação',
  localizacao: 'Americana, SP — Brasil',
  // Foto hospedada externamente; trocar por arquivo local quando possível.
  foto: 'https://i.ibb.co/LJL2vNr/20240824-082752-2.jpg',
  sobre: [
    'Estudante de Ciência da Computação na Faculdade de Americana (FAM) e Assistente de Informática no Supermercados Crema, onde atuo com suporte técnico, infraestrutura de rede, Windows Server, VMware, rotinas de backup e CFTV.',
    'No dia a dia também trabalho com o ERP Consinco/TOTVS, escrevendo e otimizando consultas Oracle SQL para classificação fiscal, relatórios e conferência de dados de fornecedores.',
    'Fora do trabalho, construo projetos pessoais que juntam software e eletrônica automotiva: telemetria veicular via OBD-II, assistente de voz e o desenvolvimento do meu Ford Ka 2009.',
  ],
  experiencia: [
    {
      cargo: 'Assistente de Informática I',
      empresa: 'Supermercados Crema',
      periodo: 'jan/2025 — atual',
      atividades: [
        'Suporte técnico e manutenção de hardware',
        'Infraestrutura de rede, Windows Server e VMware',
        'Rotinas de backup e sistema de CFTV',
        'ERP Consinco/TOTVS: consultas e otimização em Oracle SQL (classificação fiscal, relatórios e dados de fornecedores)',
        'Diagnóstico de problemas de rede Windows (SMB, proxy e credenciais)',
      ],
    },
  ] as Experiencia[],
  formacao: [
    {
      curso: 'Ciência da Computação',
      instituicao: 'Faculdade de Americana (FAM)',
      periodo: 'jun/2024 — previsão de conclusão: meio de 2028',
      detalhes:
        'Projetos acadêmicos em Interação Humano-Computador e Sistemas Distribuídos.',
    },
  ],
  projetos: [
    {
      nome: 'RanTech',
      descricao:
        'Aplicativo mobile de telemetria veicular em React Native (Expo): leitura OBD-II via Bluetooth/USB, mapa em tempo real e sistema de grupos, desenvolvido em torno do meu Ford Ka 2009.',
      tecnologias: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'BLE', 'OBD-II'],
      link: 'https://github.com/Rangel-G/RanTech',
    },
    {
      nome: 'Jarvis',
      descricao:
        'Assistente de voz pessoal em Python com Gemini, Edge TTS, controle do Spotify, detecção local de wake word e gerenciamento de arquivos por voz com confirmação.',
      tecnologias: ['Python', 'Gemini', 'Edge TTS', 'Spotipy', 'openWakeWord'],
    },
    {
      nome: 'FuelTechno',
      descricao:
        'Projeto predecessor do RanTech: telemetria automotiva OBD-II em aplicação desktop Python, com port mobile.',
      tecnologias: ['Python', 'asyncio', 'OBD-II'],
    },
    {
      nome: 'MyCurriculum-',
      descricao: 'Este site de currículo, construído com Angular e Angular Material.',
      tecnologias: ['Angular', 'TypeScript', 'Angular Material'],
      link: 'https://github.com/Rangel-G/MyCurriculum-',
    },
  ] as Projeto[],
  habilidades: [
    'TypeScript',
    'Python',
    'Angular',
    'React Native / Expo',
    'Vue.js',
    'Java',
    'Kotlin',
    'Oracle SQL',
    'Firebase',
    'Git / GitHub',
    'Windows Server',
    'VMware',
    'Redes',
    'Linux',
    'BLE / OBD-II',
    'Eletrônica automotiva',
  ],
  idiomas: ['Português (nativo)', 'Inglês (avançado)'],
  contato: [
    { rotulo: 'GitHub', valor: '@Rangel-G', link: 'https://github.com/Rangel-G' },
    {
      rotulo: 'Instagram',
      valor: '@joaorangelgodoy',
      link: 'https://www.instagram.com/joaorangelgodoy',
    },
  ],
  secoes: [
    { id: 'sobre', rotulo: 'Sobre mim', icone: 'person' },
    { id: 'experiencia', rotulo: 'Experiência', icone: 'work' },
    { id: 'formacao', rotulo: 'Formação', icone: 'school' },
    { id: 'projetos', rotulo: 'Projetos', icone: 'code' },
    { id: 'habilidades', rotulo: 'Habilidades', icone: 'build' },
    { id: 'contato', rotulo: 'Contato', icone: 'mail' },
  ],
};
