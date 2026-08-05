import {
  FinishItem,
  SegmentSolution,
  Testimonial,
  FAQItem,
  ProcessStep,
  InstagramProfile,
} from '../types';

import mainardiLogoImg from '../assets/images/regenerated_image_1785374013506.png';
import pizzaBoxImg from '../assets/images/regenerated_image_1785374318603.png';
import burgerBoxImg from '../assets/images/burger_lanche_box_1785363891135.jpg';
import salgadosBoxImg from '../assets/images/salgados_box_showcase_1785363906315.jpg';
import regeneratedLancheImg from '../assets/images/regenerated_image_1785369019754.png';
import xisHamburgueriaImg from '../assets/images/Xis - Hamburgueria - Hot Dog.png';
import xisHamburgueria2Img from '../assets/images/Xis - Hamburgueria - Hot Dog2.png';
import regeneratedLancheriaSolucaoImg from '../assets/images/regenerated_image_1785370026315.png';
import regeneratedHeroImg from '../assets/images/regenerated_image_1785369351452.png';
import regeneratedPizzaAcabamentoImg from '../assets/images/regenerated_image_1785369438996.png';
import regeneratedAssadosImg from '../assets/images/regenerated_image_1785369536111.png';
import regeneratedSalgadosSolucaoImg from '../assets/images/regenerated_image_1785376983686.png';
import regeneratedSalgadosAcabamentoImg from '../assets/images/regenerated_image_1785377459270.png';
import confeitariasImg from '../assets/images/Confeitarias.png';
import sacolasPapelImg from '../assets/images/sacolas_papel_showcase_1785897112292.jpg';

export const HERO_IMAGE = regeneratedHeroImg;
export const BURGER_IMAGE = burgerBoxImg;
export const SALGADOS_IMAGE = salgadosBoxImg;

export const COMPANY_INFO = {
  name: 'Mainardi Embalagens',
  subtitle: 'Embalagens Personalizadas para Pizzarias, Lancherias e Restaurantes',
  phone: '+55 51 9522-7818',
  whatsappNumber: '555195227818',
  whatsappMessage: 'Olá! Vim pelo site da Mainardi Embalagens e gostaria de solicitar um orçamento para embalagens personalizadas de delivery (pizzas, lanches, assados e refeições).',
  email: 'atendimento@graficamainardi.com.br',
  address: 'Rua dos Pioneiros, 225 - Bairro Industrial - Sobradinho - RS - CEP 96900-000',
  cnpj: '03.373.579/0001-26',
  year: new Date().getFullYear(),
};

export const INSTAGRAM_PROFILE: InstagramProfile = {
  username: 'mainardiembalagens',
  name: 'Mainardi Embalagens',
  url: 'https://www.instagram.com/mainardiembalagens/',
  avatar: mainardiLogoImg,
  postsCount: '480',
  followersCount: '12,5 mil',
  followingCount: '380',
  bio: '📦 Embalagens Personalizadas para Delivery\n🍕 Pizzas, Lanches, Sacolas de Papel & Gastronomia\n🚚 Sobradinho - RS • Atendemos todo o Brasil',
  category: 'Indústria de Embalagens',
};

export const BRANDS = [
  { name: 'T Chalé Pizzaria', category: 'Pizzaria Artesanal', logo: '🍕 T CHALÉ PIZZARIA' },
  { name: 'Dom Papito', category: 'Pizzaria Delivery', logo: '🍕 DOM PAPITO' },
  { name: 'Sagrado Lanche', category: 'Hamburgueria & Xis', logo: '🍔 SAGRADO LANCHE' },
  { name: 'Primo\'s Canto', category: 'Assados & Bebidas', logo: '🍗 PRIMO\'S CANTO' },
  { name: 'Salgaderia Fabi', category: 'Confeitaria & Salgados', logo: '🥐 SALGADERIA FABI' },
  { name: 'Platto da Neve', category: 'Restaurante & Gastronomia', logo: '🍽️ PLATTO DA NEVE' },
];

export const FINISHES: FinishItem[] = [
  {
    id: 'caixas-pizza',
    title: 'Caixas Octogonais e Quadradas para Pizzarias',
    description:
      'Papelão microondulado e kraft reforçado que mantêm a pizza aquecida, crocante e sem deformar a tampa no transporte.',
    tag: 'Alta Retenção Térmica',
    image: regeneratedPizzaAcabamentoImg,
    details: [
      'Tamanhos padrão 25cm, 30cm, 35cm, 40cm e sob medida',
      'Furos de respiro estratégicos para evitar umidade excessiva',
      'Papelão certificado de alta gramatura que suporta empilhamento',
      'Impressão flexográfica e de altíssima definição',
    ],
    sampleAvailable: true,
    hotspotText: 'Papelão Microondulado Reforçado',
  },
  {
    id: 'caixas-lanches',
    title: 'Embalagens para Lancherias, Xis e Hamburguerias',
    description:
      'Caixas kraft e cartão duplex com barreira de engorduramento, travas de segurança e encaixes práticos para delivery de lanches.',
    tag: 'Barreira Anti-Engorduramento',
    image: xisHamburgueriaImg,
    details: [
      'Tratamento interno impermeável resistente a molhos e gordura',
      'Montagem ultra rápida para otimizar o fluxo da sua cozinha',
      'Impressão personalizada com logomarca, redes sociais e QR Code',
      'Design ergonômico ideal para consumo direto na embalagem',
    ],
    sampleAvailable: true,
    hotspotText: 'Verniz e Barreira Antivazamento',
  },
  {
    id: 'caixas-salgados',
    title: 'Caixas para Salgaderias, Padarias e Confeitarias',
    description:
      'Caixas estruturadas com acabamento premium para transporte seguro de coxinhas, empadas, salgados de festa, doces e bolos.',
    tag: 'Cores Vibrantes & Brilho',
    image: confeitariasImg,
    details: [
      'Impressão colorida que destaca a apresentação do produto',
      'Base firme que não cede com o peso dos salgados fresquinhos',
      'Gramaturas ajustadas para lotes de 25, 50, 100 unidades ou quilo',
      'Matéria-prima 100% própria para contato com alimentos',
    ],
    sampleAvailable: true,
    hotspotText: 'Papel Cartão Alimentício Certificado',
  },
  {
    id: 'sacolas-papel',
    title: 'Sacolas em Papel Personalizadas para Lojas e Comércio',
    description:
      'Sacolas kraft e papel duplex personalizadas com alça torcida, alça cordão ou alça fita para boutiques, vestuário, calçados e comércio em geral.',
    tag: 'Diversos Tamanhos & Alças',
    image: sacolasPapelImg,
    details: [
      'Alça torcida, alça cordão de algodão e alça fita de cetim',
      'Papel Kraft pardo/branco ecológico e papel Duplex de alta gramatura',
      '12 opções de tamanhos padronizados (Ref. 400 ao 411) e sob medida',
      'Impressão personalizada de alta definição com sua marca e dados',
    ],
    sampleAvailable: true,
    hotspotText: 'Papel Kraft / Duplex com Alças Reforçadas',
  },
];

export interface BagSize {
  ref: string;
  largura: string;
  altura: string;
  sanfona: string;
}

export const SACOLAS_TAMANHOS: BagSize[] = [
  { ref: '400', largura: '9,50 cm', altura: '36,50 cm', sanfona: '9,50 cm' },
  { ref: '401', largura: '12,00 cm', altura: '15,00 cm', sanfona: '8,00 cm' },
  { ref: '402', largura: '15,00 cm', altura: '24,00 cm', sanfona: '7,70 cm' },
  { ref: '403', largura: '20,00 cm', altura: '35,00 cm', sanfona: '10,00 cm' },
  { ref: '404', largura: '21,00 cm', altura: '23,00 cm', sanfona: '10,00 cm' },
  { ref: '405', largura: '23,00 cm', altura: '32,00 cm', sanfona: '9,00 cm' },
  { ref: '406', largura: '32,00 cm', altura: '24,00 cm', sanfona: '12,00 cm' },
  { ref: '407', largura: '33,00 cm', altura: '42,00 cm', sanfona: '12,00 cm' },
  { ref: '408', largura: '40,00 cm', altura: '38,00 cm', sanfona: '12,00 cm' },
  { ref: '409', largura: '45,00 cm', altura: '36,00 cm', sanfona: '13,50 cm' },
  { ref: '410', largura: '48,00 cm', altura: '38,00 cm', sanfona: '13,00 cm' },
  { ref: '411', largura: '58,00 cm', altura: '39,00 cm', sanfona: '12,00 cm' },
];

export const SEGMENT_SOLUTIONS: SegmentSolution[] = [
  {
    id: 'pizzarias',
    title: 'Pizzarias & Delivery',
    subtitle:
      'Apresentação impecável e preservação do sabor, textura e crocância da pizza da sua cozinha até a mesa do cliente.',
    usage: [
      'Pizzas broto, médias, grandes, gigantes e quadradas',
      'Pizzas doces e bordas recheadas (com proteção especial na tampa)',
      'Ações promocionais com cupom ou QR Code impresso no verso da tampa',
      'Delivery próprio e integração com plataformas iFood e Rappi',
    ],
    cases: [
      'Caixa de pizza octogonal branca/kraft com arte em alta resolução',
      'Respiros de vapor ajustados para manter a massa crocante no trajeto',
      'Personalização com endereço, telefone e identidade visual da sua marca',
    ],
    recommendedFinishes: [
      'Papelão Microondulado Onda B',
      'Furos de Respiro Antiumidade',
      'Impressão Flexográfica / Digital',
    ],
    image: pizzaBoxImg,
    accentColor: '#E52E35',
  },
  {
    id: 'lancherias',
    title: 'Lancherias, Hamburguerias & Xis Delivery',
    subtitle:
      'Embalagens funcionais que protegem o lanche, retêm o calor e criam uma experiência marcante no unboxing do delivery.',
    usage: [
      'Hambúrgueres artesanais, smash burgers e Xis gaúcho/catarinense',
      'Combos completos com espaço para batata frita e molho',
      'Cachorro-quente, porções e petiscos para viagem',
      'Lanches especiais com frases personalizadas no interior da caixa',
    ],
    cases: [
      'Caixa Kraft personalizada para Xis com travas laterais reforçadas',
      'Barreira interna que impede o pão de ficar úmido ou minar gordura',
      'Divisórias internas sob medida para acompanhamentos',
    ],
    recommendedFinishes: [
      'Barreira Antigordura Food-Grade',
      'Papel Kraft 100% Ecológico',
      'Travas de Segurança Duplas',
    ],
    image: xisHamburgueria2Img,
    accentColor: '#D97706',
  },
  {
    id: 'salgaderias',
    title: 'Padarias, Confeitarias e Docerias',
    subtitle:
      'Valorize seus salgados, canteiros de assados e quitutes com caixas bonitas, higiênicas e resistentes ao transporte.',
    usage: [
      'Kits de coxinhas, empadas, risólis e mini salgados de festa',
      'Doces, brigadeiros gourmet, fatias de bolo e tortas',
      'Assados de fim de semana, frangos recheados e carnes',
      'Cafés da manhã, salgados assados e itens de confeitaria',
    ],
    cases: [
      'Caixa colorida para salgaderia com foto apetitosa de coxinhas e café',
      'Rótulos e frases de fidelização como "Feito na Hora & Crocante"',
      'Abertura frontal prática para servimento direto em festas',
    ],
    recommendedFinishes: [
      'Verniz Brilho / Fosco Apropriado',
      'Abertura Prática Fácil Encaixe',
      'Base Reforçada para Peso',
    ],
    image: confeitariasImg,
    accentColor: '#B45309',
  },
  {
    id: 'lojas-comercio',
    title: 'Lojas e Comércio Geral',
    subtitle:
      'Sacolas em papel personalizadas que valorizam a sua marca, oferecendo excelente resistência, sofisticação e uma experiência de compra marcante.',
    usage: [
      'Boutiques de roupas, calçados, moda e acessórios',
      'Lojas de presentes, perfumaria, cosméticos e joalherias',
      'Livrarias, papelarias, farmácias e comércio varejista',
      'Eventos corporativos, feiras, brindes e kits promocionais',
    ],
    cases: [
      'Sacolas Kraft pardo ou branco com estampa em alta definição da sua marca',
      'Alças resistentes: torcida, cordão de algodão ou fita de cetim',
      '12 opções de tamanhos com sanfona lateral ajustada ao volume do seu produto',
    ],
    recommendedFinishes: [
      'Alça Torcida / Cordão / Fita',
      'Papel Kraft 100% Ecológico / Duplex',
      'Fundo Reforçado com Alta Capacidade',
      'Impressão em Alta Definição & Hot Stamping',
    ],
    image: sacolasPapelImg,
    accentColor: '#1D4ED8',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Diagnóstico do Produto & Dimensões',
    description:
      'Avaliamos o tipo de alimento (pizza, lanche, salgados ou assados), temperatura de saída, gordura e dimensões para indicar o material exato.',
    highlight: 'Escolha ideal do papelão ou cartão alimentício',
  },
  {
    number: '02',
    title: 'Impressão Digital',
    description:
      'Tecnologia de impressão digital de alta resolução que garante cores vivas, traços nítidos e máxima fidelidade à sua identidade visual.',
    highlight: 'Definição de imagem superior e personalização flexível',
  },
  {
    number: '03',
    title: 'Produção Rápida & Entrega no Seu Estabelecimento',
    description:
      'Produzimos sob medida — Pedido Mínimo: 50 Unidades. Fabricação com rigor de prazo para que o seu restaurante, pizzaria ou lancheria nunca fique sem embalagens.',
    highlight: 'Pedido Mínimo: 50 Unidades e pontualidade total',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote:
      'As caixas de pizza da Mainardi Embalagens mudaram a percepção do nosso delivery. A pizza chega quentinha, a tampa não encosta no queijo e a impressão personalizada valorizou demais a nossa marca em toda a região.',
    author: 'Chef Marcelo T.',
    role: 'Proprietário',
    company: 'Pizzaria & Delivery Artesanal',
    metric: '100%',
    metricLabel: 'Retenção de Sabor e Calor',
    avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=200&auto=format&fit=crop',
    tags: ['Caixas Octogonais', 'Preservação do Calor', 'Pizza Delivery'],
  },
  {
    id: '2',
    quote:
      'A barreira antigordura das caixas de lanche acabou com as reclamações de sacolas rasgadas e sacos murchos. Além disso, a impressão da nossa logomarca ficou perfeita!',
    author: 'Eduardo S.',
    role: 'Gestor de Operações',
    company: 'Lancheria & Hamburgueria Delivery',
    metric: '-95%',
    metricLabel: 'Zero Reclamação no Delivery',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop',
    tags: ['Embalagens para Xis', 'Barreira Antigordura', 'Impressão Personalizada'],
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Quais são os tamanhos de caixas de pizza, embalagens e sacolas disponíveis?',
    answer:
      'Trabalhamos com uma linha completa de tamanhos para caixas de pizza, caixas para lanches e sacolas de papel personalizadas:',
    pizzaSizes: [
      '20 cm',
      '25 cm',
      '30 cm',
      '35 cm',
      '40 cm',
      '45 cm',
      '50 cm',
      'Caixa Metro',
    ],
    boxSizeCategories: [
      {
        category: 'Caixas Quadradas',
        sizes: ['20 x 20 x 4 cm', '25 x 25 x 4 cm', '30 x 30 x 4 cm', '35 x 35 x 4 cm'],
      },
      {
        category: 'Caixas Retangulares',
        sizes: ['16 x 12 x 5 cm', '20 x 13 x 5 cm', '23 x 19 x 5 cm'],
      },
      {
        category: 'Caixas para Lanches & Fast Food',
        sizes: [
          'Xis: 16 x 16 x 5,5 cm',
          'Xis Grande: 18 x 18 x 8 cm',
          'Hot Dog: 23 x 11,5 x 5 cm',
          'Fritas: 8,5 x 4,5 x 9 cm',
          'Hambúrguer: 13,5 x 11 x 12,5 cm',
        ],
      },
    ],
    bagSizesTable: [
      { ref: '400', larg: '9,50 cm', alt: '36,50 cm', sanf: '9,50 cm' },
      { ref: '401', larg: '12,00 cm', alt: '15,00 cm', sanf: '8,00 cm' },
      { ref: '402', larg: '15,00 cm', alt: '24,00 cm', sanf: '7,70 cm' },
      { ref: '403', larg: '20,00 cm', alt: '35,00 cm', sanf: '10,00 cm' },
      { ref: '404', larg: '21,00 cm', alt: '23,00 cm', sanf: '10,00 cm' },
      { ref: '405', larg: '23,00 cm', alt: '32,00 cm', sanf: '9,00 cm' },
      { ref: '406', larg: '32,00 cm', alt: '24,00 cm', sanf: '12,00 cm' },
      { ref: '407', larg: '33,00 cm', alt: '42,00 cm', sanf: '13,00 cm' },
      { ref: '408', larg: '40,00 cm', alt: '38,00 cm', sanf: '12,00 cm' },
      { ref: '409', larg: '45,00 cm', alt: '36,00 cm', sanf: '13,50 cm' },
      { ref: '410', larg: '47,00 cm', alt: '39,00 cm', sanf: '13,00 cm' },
    ],
  },
  {
    id: 'faq-2',
    question: 'As embalagens são seguras para contato direto com alimentos quentes?',
    answer:
      'Com certeza! Utilizamos papéis e cartões alimentícios (Kraft, Duplex, Triplex e Microondulado) próprios para gastronomia, garantindo estrutura reforçada, proteção térmica e total higiene para o seu produto.',
  },
  {
    id: 'faq-4',
    question: 'Qual é a quantidade mínima de pedido para personalização com a minha marca?',
    answer:
      'Nosso pedido mínimo é de 50 Unidades! Atendemos desde pequenos negócios e novos estabelecimentos até grandes redes, garantindo alta qualidade gráfica e entregas pontuais.',
  },
];

