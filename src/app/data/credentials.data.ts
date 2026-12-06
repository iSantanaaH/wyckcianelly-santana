export type CredentialCategory = 'graduacao' | 'pos' | 'complementar';

export interface Credential {
  id: string;
  title: string;
  category: CredentialCategory;
  categoryLabel: string;
  institution: string;
  location: string;
  completionInfo: string;
  workloadOrRegistry: string;
  highlights: string[];
  pdfPath?: string;
  downloadFilename?: string;
  documentLabel?: string;
}

export interface DocumentAsset {
  title: string;
  subtitle: string;
  pdfPath: string;
  downloadFilename: string;
}

export const CURRICULUM_DOCUMENT: DocumentAsset = {
  title: 'Currículo Completo (PDF)',
  subtitle: 'Versão atualizada para processos seletivos e coordenação pedagógica',
  pdfPath: '/documents/curriculo-wyckcianelly-santana.pdf',
  downloadFilename: 'curriculo-wyckcianelly-santana.pdf',
};

export const CREDENTIALS: Credential[] = [
  {
    id: 'uniages-biologia',
    title: 'Licenciatura em Ciências Biológicas',
    category: 'graduacao',
    categoryLabel: 'Graduação • Licenciatura',
    institution: 'Centro Universitário AGES (UniAGES)',
    location: 'Paripiranga - BA',
    completionInfo: 'Concluído em 29/09/2018',
    workloadOrRegistry: 'Diploma registrado • Livro 11, fls. 154 (Registro nº 154)',
    highlights: [
      'Curso reconhecido pela Portaria MEC nº 16 de 27/01/2016',
      'Formação plena para Biologia (Ensino Médio) e Ciências (Ensino Fundamental II)',
    ],
    pdfPath: '/documents/diploma-licenciatura-ciencias-biologicas-uniages.pdf',
    downloadFilename: 'diploma-licenciatura-ciencias-biologicas-uniages.pdf',
    documentLabel: 'Baixar Diploma (PDF)',
  },
  {
    id: 'etep-musica',
    title: 'Licenciatura em Música',
    category: 'graduacao',
    categoryLabel: 'Graduação • Licenciatura',
    institution: 'Centro Universitário ETEP',
    location: 'São José dos Campos - SP (EAD)',
    completionInfo: 'Concluído em 12/06/2025 • Colação em 16/06/2025',
    workloadOrRegistry: 'Certificado emitido em 07/07/2025 • Assinatura eletrônica',
    highlights: [
      'Habilitação docente para Educação Musical e projetos artísticos interdisciplinares',
      'Integração entre Ciências, Arte, ludicidade e inclusão no ambiente escolar',
    ],
    pdfPath: '/documents/certificado-licenciatura-musica-etep.pdf',
    downloadFilename: 'certificado-licenciatura-musica-etep.pdf',
    documentLabel: 'Baixar Certificado (PDF)',
  },
  {
    id: 'fbb-politicas-publicas',
    title: 'Pós-Graduação Lato Sensu em Políticas Públicas na Educação Básica',
    category: 'pos',
    categoryLabel: 'Especialização Lato Sensu',
    institution: 'Faculdade Batista Brasileira (FBB)',
    location: 'Salvador - BA',
    completionInfo: 'Concluído em 2017',
    workloadOrRegistry: 'Carga horária: 400 horas • Certificado emitido em 20/04/2017',
    highlights: [
      'Monografia: Gestão Educacional Democrática na administração escoPós-Graduação Lato Sensu em Ecologia e Desenvolvimento Sustentávellar',
      'Ênfase em políticas educacionais, inclusão, equidade e gestão democrática',
    ],
    pdfPath: '/documents/certificado-pos-politicas-publicas-fbb.pdf',
    downloadFilename: 'certificado-pos-politicas-publicas-fbb.pdf',
    documentLabel: 'Baixar Certificado (PDF)',
  },
  {
    id: 'faveni-sustentabilidade',
    title: 'Pós-Graduação Lato Sensu em Ecologia e Desenvolvimento Sustentável',
    category: 'pos',
    categoryLabel: 'Especialização Lato Sensu',
    institution: 'Faculdade Venda Nova do Imigrante (FAVENI)',
    location: 'Educação Ambiental e Sustentabilidade',
    completionInfo: 'Concluído em 2020',
    workloadOrRegistry: 'Especialização Lato Sensu • Consta no currículo oficial',
    highlights: [
      'Concepção de projetos socioambientais, hortas pedagógicas e feiras de ciências',
      'Articulação curricular entre ecologia, cidadania e sustentabilidade escolar',
    ],
    pdfPath: '/documents/diploma-ecologia-sustentavel.pdf',
    downloadFilename: 'diploma-ecologia-sustentavel.pdf',
    documentLabel: 'Baixar Certificado (PDF)',
  },
  {
    id: 'ebt-instrutor-transito',
    title: 'Curso de Formação de Instrutor de Trânsito (Resolução CONTRAN nº 789/2020)',
    category: 'complementar',
    categoryLabel: 'Qualificação Complementar',
    institution: 'EBT — Escola Baiana de Tecnologia, Transporte e Trânsito',
    location: 'Salvador - BA',
    completionInfo: 'Concluído em 06/07/2021',
    workloadOrRegistry: 'Carga horária: 180 horas/aula • Emitido em 12/07/2021',
    highlights: [
      'Didática, fundamentos da educação e educação para o trânsito',
      'Noções de proteção ao meio ambiente, cidadania e primeiros socorros',
    ],
    pdfPath: '/documents/certificado-instrutor-transito-ebt.pdf',
    downloadFilename: 'certificado-instrutor-transito-ebt.pdf',
    documentLabel: 'Baixar Certificado (PDF)',
  },
];
