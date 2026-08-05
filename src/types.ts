export type ProjectTypeOption =
  | 'Caixas para Pizzarias'
  | 'Embalagens para Lancherias e Hamburguerias'
  | 'Caixas para Salgaderias e Confeitaria'
  | 'Embalagens para Restaurantes e Assados'
  | 'Sacolas em Papel Personalizadas (Lojas e Comércio)';

export interface LeadFormData {
  nome: string;
  email: string;
  whatsapp: string;
  empresa: string;
  projeto: ProjectTypeOption;
  quantidade: string;
  observacoes?: string;
}

export interface FinishItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  image: string;
  details: string[];
  sampleAvailable: boolean;
  hotspotText: string;
}

export interface SegmentSolution {
  id: string;
  title: string;
  subtitle: string;
  usage: string[];
  cases: string[];
  recommendedFinishes: string[];
  image: string;
  accentColor: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  metricLabel: string;
  avatar: string;
  tags: string[];
}

export interface BagSizeRow {
  ref: string;
  larg: string;
  alt: string;
  sanf: string;
}

export interface BoxSizeCategory {
  category: string;
  sizes: string[];
}

export interface InstagramProfile {
  username: string;
  name: string;
  url: string;
  avatar: string;
  postsCount: string;
  followersCount: string;
  followingCount: string;
  bio: string;
  category?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  pizzaSizes?: string[];
  boxSizeCategories?: BoxSizeCategory[];
  bagSizesTable?: BagSizeRow[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export interface ConfiguratorState {
  boxType: ProjectTypeOption;
  quantity: number;
  finishes: string[];
  paperType: string;
  cradleType: string;
  urgency: 'Normal (10-20 dias)' | 'Expressa (Sob Consulta)';
}
