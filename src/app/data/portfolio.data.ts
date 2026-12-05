export interface TeacherProfile {
  name: string;
  shortName: string;
  headline: string;
  location: string;
  postalCode: string;
  availability: string;
  email: string;
  phoneDisplay: string;
  whatsappUrl: string;
  objective: string;
  bioParagraphs: string[];
  differentials: DifferentialItem[];
}

export interface DifferentialItem {
  title: string;
  description: string;
  icon: 'degrees' | 'bncc' | 'equity' | 'tech';
}

export interface CompetencyArea {
  id: string;
  title: string;
  summary: string;
  topics: string[];
  icon: 'dna' | 'compass' | 'leaf' | 'music';
}

export interface ExperienceItem {
  id: string;
  institution: string;
  role: string;
  subjectAndLevel: string;
  period: string;
  isCurrent?: boolean;
  type: 'regencia' | 'estagio' | 'autonomo';
}

export const TEACHER_PROFILE: TeacherProfile = {
  name: 'Wyckcianelly Santana dos Santos',
  shortName: 'Wyckcianelly Santana',
  headline: 'Professora de Biologia | Ciências da Natureza | Educação Ambiental e Musical',
  location: 'Ribeira do Pombal - BA',
  postalCode: 'CEP 48400-000',
  availability: 'Disponibilidade integral de horários (matutino, vespertino e noturno)',
  email: 'wyckcianelly1996@gmail.com',
  phoneDisplay: '(75) 9 9800-5019',
  whatsappUrl:
    'https://wa.me/5575998005019?text=Ol%C3%A1%2C%20professora%20Wyckcianelly!%20Vi%20seu%20portf%C3%B3lio%20docente%20e%20gostaria%20de%20conversar.',
  objective:
    'Professora Titular de Biologia (Ensino Médio) e Ciências da Natureza (Ensino Fundamental II), com foco na elevação dos indicadores de aprendizagem, rigor científico na preparação para o ENEM e vestibulares, e práticas pedagógicas investigativas alinhadas à BNCC, além de liderança de projetos interdisciplinares em Educação Ambiental, Sustentabilidade e Educação Musical alinhados ao PPP escolar.',
  bioParagraphs: [
    'Educadora de perfil multidisciplinar e visão estratégica, com dupla licenciatura (Ciências Biológicas e Música) e dupla especialização lato sensu (Políticas Públicas na Educação Básica e Educação e Desenvolvimento Sustentável). Possuo domínio sólido no planejamento curricular, na transposição didática de conteúdos complexos e na aplicação de metodologias ativas orientadas pelas competências e habilidades da Base Nacional Comum Curricular (BNCC).',
    'Destaco-me pela capacidade de conectar o rigor técnico-científico das Ciências Biológicas à realidade socioambiental dos estudantes — transformando aulas teóricas em experiências investigativas, experimentais e de alto engajamento. Minha formação complementar em Políticas Públicas Educacionais garante leitura crítica da gestão escolar, inclusão e equidade na aprendizagem, enquanto a Licenciatura em Música amplia o repertório didático para abordagens interdisciplinares e humanizadas.',
  ],
  differentials: [
    {
      title: 'Dupla Licenciatura e Pós-Graduações',
      description:
        'Formação superior em Ciências Biológicas e Música somada a especializações em Políticas Públicas Educacionais e Desenvolvimento Sustentável.',
      icon: 'degrees',
    },
    {
      title: 'Planejamento Curricular e BNCC',
      description:
        'Transposição didática rigorosa com metodologias ativas, sequências investigativas e preparação direcionada ao ENEM e vestibulares.',
      icon: 'bncc',
    },
    {
      title: 'Inclusão, Equidade e Gestão Escolar',
      description:
        'Leitura crítica da gestão democrática escolar, promovendo participação, acolhimento e aprendizagem significativa para todos os estudantes.',
      icon: 'equity',
    },
    {
      title: 'Tecnologia Educacional',
      description:
        'Domínio de Google Workspace, apresentações interativas, planilhas de notas e ambientes virtuais de aprendizagem (AVAs).',
      icon: 'tech',
    },
  ],
};

export const COMPETENCIES: CompetencyArea[] = [
  {
    id: 'biologia-ciencias',
    title: 'Ensino de Biologia e Ciências',
    summary:
      'Domínio aprofundado dos eixos estruturantes das Ciências Biológicas e da Natureza, com foco em desempenho escolar, pensamento científico e ENEM.',
    topics: [
      'Citologia e Genética',
      'Ecologia e Evolução',
      'Botânica e Zoologia',
      'Fisiologia Humana',
      'Educação em Saúde',
    ],
    icon: 'dna',
  },
  {
    id: 'planejamento-bncc',
    title: 'Planejamento Curricular e BNCC',
    summary:
      'Estruturação de planos de curso alinhados às competências da BNCC e ao PPP escolar, conectando teoria, experimentação e avaliação contínua.',
    topics: [
      'Planos de Curso (BNCC)',
      'Sequências Investigativas',
      'Aulas Experimentais',
      'Avaliação Diagnóstica',
      'Avaliação Formativa',
    ],
    icon: 'compass',
  },
  {
    id: 'sustentabilidade-projetos',
    title: 'Sustentabilidade e Projetos Escolares',
    summary:
      'Concepção e liderança de iniciativas socioambientais que conectam o conhecimento científico à comunidade escolar e ao território.',
    topics: [
      'Feiras de Ciências',
      'Educação Ambiental',
      'Hortas Pedagógicas',
      'Reciclagem Escolar',
      'Conscientização Ecológica',
    ],
    icon: 'leaf',
  },
  {
    id: 'interdisciplinaridade-musica',
    title: 'Interdisciplinaridade e Educação Musical',
    summary:
      'Integração estratégica entre Ciências, Arte e Música no ambiente escolar, potencializando a ludicidade, a inclusão e o engajamento estudantil.',
    topics: [
      'Ciências, Arte e Música',
      'Musicalização Infantil',
      'Ensino de Teclado',
      'Ludicidade e Inclusão',
      'Projetos Culturais no PPP',
    ],
    icon: 'music',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'cetep-semiarido',
    institution: 'Centro Territorial de Educação Profissional Semiárido Nordeste II',
    role: 'Professora Regente',
    subjectAndLevel: 'Biologia • Ensino Médio e Técnico Profissionalizante',
    period: '2026 – Atual',
    isCurrent: true,
    type: 'regencia',
  },
  {
    id: 'flaviano-regente',
    institution: 'Colégio Estadual de Tempo Integral Flaviano Dantas do Nascimento',
    role: 'Professora Regente',
    subjectAndLevel: 'Biologia • Ensino Médio',
    period: '2019 a 2026',
    type: 'regencia',
  },
  {
    id: 'jose-benevides',
    institution: 'Escola Municipal José Benevides',
    role: 'Estagiária',
    subjectAndLevel: 'Musicalização Infantil • Ensino Fundamental I',
    period: '2025',
    type: 'estagio',
  },
  {
    id: 'aulas-particulares',
    institution: 'Atuação Independente / Aulas Particulares',
    role: 'Professora de Música',
    subjectAndLevel: 'Musicalização infantil e ensino de teclado',
    period: 'Desde 2023',
    type: 'autonomo',
  },
  {
    id: 'edval-calazans',
    institution: 'Centro Educacional Edval Calazans',
    role: 'Estagiária',
    subjectAndLevel: 'Biologia • Ensino Fundamental II',
    period: '2018',
    type: 'estagio',
  },
  {
    id: 'flaviano-estagio',
    institution: 'Colégio Estadual de Tempo Integral Flaviano Dantas do Nascimento',
    role: 'Estagiária',
    subjectAndLevel: 'Biologia e Química • Ensino Médio',
    period: '2016–2017',
    type: 'estagio',
  },
];
