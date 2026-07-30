import {
  FinishItem,
  SegmentSolution,
  Testimonial,
  FAQItem,
  ProcessStep,
} from '../types';

import pizzaBoxImg from '../assets/images/regenerated_image_1785374318603.png';
import burgerBoxImg from '../assets/images/burger_lanche_box_1785363891135.jpg';
import salgadosBoxImg from '../assets/images/salgados_box_showcase_1785363906315.jpg';
import regeneratedLancheImg from '../assets/images/regenerated_image_1785369019754.png';
import regeneratedLancheriaSolucaoImg from '../assets/images/regenerated_image_1785370026315.png';
import regeneratedHeroImg from '../assets/images/regenerated_image_1785369351452.png';
import regeneratedPizzaAcabamentoImg from '../assets/images/regenerated_image_1785369438996.png';
import regeneratedAssadosImg from '../assets/images/regenerated_image_1785369536111.png';
import regeneratedSalgadosSolucaoImg from '../assets/images/regenerated_image_1785376983686.png';
import regeneratedSalgadosAcabamentoImg from '../assets/images/regenerated_image_1785377459270.png';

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
  address: 'Rua Herbert Wilke 95 Centro 96900-000 / Sobradinho - RS',
  cnpj: '30.646.902/0001-60',
  year: new Date().getFullYear(),
};

export const BRANDS = [
  { name: 'T Chalé Pizzaria', category: 'Forno à Lenha', logo: '🍕 T CHALÉ PIZZARIA' },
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
      'Impressão flexográfica e offset de altíssima definição',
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
    image: regeneratedLancheImg,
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
    image: regeneratedSalgadosAcabamentoImg,
    details: [
      'Impressão offset colorida que destaca a apresentação do produto',
      'Base firme que não cede com o peso dos salgados fresquinhos',
      'Gramaturas ajustadas para lotes de 25, 50, 100 unidades ou quilo',
      'Matéria-prima 100% própria para contato com alimentos',
    ],
    sampleAvailable: true,
    hotspotText: 'Papel Cartão Alimentício Certificado',
  },
];

export const SEGMENT_SOLUTIONS: SegmentSolution[] = [
  {
    id: 'pizzarias',
    title: 'Pizzarias & Delivery Forno à Lenha',
    subtitle:
      'Apresentação impecável e preservação do sabor, textura e crocância da pizza da sua cozinha até a mesa do cliente.',
    usage: [
      'Pizzas broto, médias, grandes, gigantes e quadradas',
      'Pizzas doces e bordas recheadas (com proteção especial na tampa)',
      'Ações promocionais com cupom ou QR Code impresso no verso da tampa',
      'Delivery próprio e integração com plataformas iFood e Rappi',
    ],
    cases: [
      'Caixa de pizza octogonal branca/kraft com arte em offset de alta resolução',
      'Respiros de vapor ajustados para manter a massa crocante no trajeto',
      'Personalização com endereço, telefone e selo "Forno à Lenha"',
    ],
    recommendedFinishes: [
      'Papelão Microondulado Onda B',
      'Furos de Respiro Antiumidade',
      'Impressão Flexográfica / Offset',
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
    image: regeneratedLancheriaSolucaoImg,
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
    image: regeneratedSalgadosSolucaoImg,
    accentColor: '#B45309',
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
    title: 'Impressão Food-Grade Atóxica',
    description:
      'Utilizamos tintas e vernizes alimentícios atóxicos sem odor, garantindo que o aroma e sabor do seu alimento permaneçam 100% puros.',
    highlight: 'Segurança alimentar rigorosa e cores vibrantes',
  },
  {
    number: '03',
    title: 'Produção Rápida & Entrega no Seu Estabelecimento',
    description:
      'Produzimos em qualquer escala — SEM PEDIDO MÍNIMO. Fabricação sob medida com rigor de prazo para que o seu restaurante, pizzaria ou lancheria nunca fique sem embalagens.',
    highlight: 'Produção em qualquer escala, sem pedido mínimo e pontualidade total',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote:
      'As caixas de pizza da Mainardi Embalagens mudaram a percepção do nosso delivery. A pizza chega quentinha, a tampa não encosta no queijo e o selo do forno à lenha valorizou demais a nossa marca em toda a região.',
    author: 'Chef Marcelo T.',
    role: 'Proprietário',
    company: 'Pizzaria Forno à Lenha',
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
    tags: ['Embalagens para Xis', 'Barreira Antigordura', 'Impressão Offset'],
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Quais são os tamanhos de caixas de pizza disponíveis?',
    answer:
      'Trabalhamos com todos os tamanhos padrão do mercado de pizzarias: 25cm (Broto), 30cm (Média), 35cm (Grande) e 40cm (Gigante), em formatos octogonais e quadrados, além de formatos personalizados para pizzas de metro e bordas vulcanicas.',
  },
  {
    id: 'faq-2',
    question: 'As embalagens são seguras para contato direto com alimentos quentes?',
    answer:
      'Com certeza! Utilizamos papéis e cartões alimentícios certificados (Kraft, Duplex, Triplex e Microondulado) com tintas atóxicas e vernizes específicos para gastronomia, garantindo que nenhum odor ou resíduo contamine o seu produto.',
  },
  {
    id: 'faq-3',
    question: 'Vocês fazem embalagens personalizadas para Xis, hambúrguer, salgados e assados?',
    answer:
      'Sim! Desenvolvemos embalagens sob medida com travas de segurança, barreiras contra engorduramento, divisórias para molhos e porções, e estampas vibrantes com o seu logotipo, telefones e redes sociais.',
  },
  {
    id: 'faq-4',
    question: 'Qual é a quantidade mínima de pedido para personalização com a minha marca?',
    answer:
      'Produzimos em qualquer escala, SEM PEDIDO MÍNIMO! Atendemos desde pequenos negócios e novos estabelecimentos até grandes redes, garantindo alta qualidade gráfica e entregas pontuais.',
  },
];

