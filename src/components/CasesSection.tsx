import React, { useState } from 'react';
import { Star, ShieldCheck, MapPin, ArrowRight, MessageSquare, CheckCircle2, Sparkles, Eye, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

import caseSagradoImg from '../assets/images/Case01.png';
import caseChaleImg from '../assets/images/Case02.png';
import caseDomPapitoImg from '../assets/images/Case03.png';
import caseSalgaderiaFabiImg from '../assets/images/Case04.png';

export interface CaseStudy {
  id: string;
  clientName: string;
  segment: string;
  location: string;
  image: string;
  tagline: string;
  highlights: string[];
  description: string;
  contactInfo?: string;
  badge: string;
}

const CASES_DATA: CaseStudy[] = [
  {
    id: 'sagrado-lanche',
    clientName: 'Sagrado Lanche Delivery',
    segment: 'Pizzas & Xis Delivery',
    location: 'Santa Catarina (48)',
    image: caseSagradoImg,
    tagline: 'Embalagem Estruturada para Tele-Entrega com QR Codes Interativos',
    badge: 'Delivery de Alta Performance',
    description:
      'Caixa oitavada kraft reforçada para suportar o calor do forno e o transporte exigente. Impressão em preto e dourado com QR Codes estratégicos para pedidos via WhatsApp e engajamento no Instagram.',
    highlights: [
      'QR Codes estratégicos integrados na tampa',
      'Estrutura kraft com retenção térmica superior',
      'Impressão rica em detalhes de altíssima definição',
    ],
    contactInfo: '(48) 99906-5451 • @sagrado_lanche_delivery',
  },
  {
    id: 'chale-pizzaria',
    clientName: 'Chalé Pizzaria - Forno à Lenha',
    segment: 'Pizzaria Tradicional',
    location: 'Canela - RS (Serra Gaúcha)',
    image: caseChaleImg,
    tagline: 'Design Limpo & Identidade Acolhedora da Serra Gaúcha',
    badge: 'Tradição Desde 2014',
    description:
      'Desenvolvimento de caixa oitavada branca com arte em verde e vermelho destacando o selo de Forno à Lenha e a tradição da pizzaria em Canela/RS.',
    highlights: [
      'Papelão branco de alta gramatura e higiene',
      'Impressão offset com cores vivas e traços nítidos',
      'Design que reforça a experiência gastronômica premium',
    ],
    contactInfo: '(54) 3282-3344 • Canela - RS',
  },
  {
    id: 'dom-papito',
    clientName: 'Dom Papito Delivery',
    segment: 'Pizzaria & Restaurante',
    location: 'Fronteira - RS (55)',
    image: caseDomPapitoImg,
    tagline: 'Comemoração de 10 Anos com Mascote e Autoridade no Kraft',
    badge: 'Selo Comemorativo 10 Anos',
    description:
      'Caixa personalizada em papel kraft nobre com ilustração do chef mascote e selo especial "10 Anos - A melhor pizza da fronteira", conectando tradição e carinho ao cliente.',
    highlights: [
      'Ilustração e vetorização personalizada de mascote',
      'Selo dourado de comemoração de 10 anos',
      'Resistência reforçada no fechamento e abas',
    ],
    contactInfo: '(55) 99935-0573 • @dompapito_delivery',
  },
  {
    id: 'salgaderia-fabi',
    clientName: 'Salgaderia Fabi Confeitaria',
    segment: 'Salgados, Confeitaria & Eventos',
    location: 'Santa Catarina (48)',
    image: caseSalgaderiaFabiImg,
    tagline: 'Linha Completa de Embalagens Personalizadas e Sacolas',
    badge: 'Empresa Familiar • 17+ Anos',
    description:
      'Desenvolvimento de um ecossistema completo de embalagens bordô e sacolas kraft para salgados fritos na hora, bandejas de consumo e mini copos para molho.',
    highlights: [
      'Padronização de caixas combo, bandejas e sacolas',
      'Impressão total bordô com selos de qualidade',
      'Abertura prática e montagem ultra rápida',
    ],
    contactInfo: '(48) 99645-4647 • Há 17+ Anos Levando Qualidade',
  },
];

interface CasesSectionProps {
  onOpenConfigurator: () => void;
}

export const CasesSection: React.FC<CasesSectionProps> = ({ onOpenConfigurator }) => {
  const [selectedCaseModal, setSelectedCaseModal] = useState<CaseStudy | null>(null);

  const handleConsultantRequest = (clientName: string) => {
    const text = `Olá! Vi o case de sucesso da empresa "${clientName}" no site da Mainardi e gostaria de um projeto de embalagem personalizado similar para a minha empresa.`;
    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="cases" className="py-20 bg-white border-b border-gray-100 relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-[#E52E35]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Cases de Sucesso <span className="text-[#E52E35]">Mainardi Embalagens</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-medium">
            Marcas consagradas no segmento de pizzarias, salgaderias e gastronomia confiam na Mainardi para criar embalagens resistentes, bonitas e que valorizam cada entrega.
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {CASES_DATA.map((item) => (
            <div
              key={item.id}
              className="group bg-[#FAF8F5] rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Showcase Container */}
                <div className="relative aspect-square sm:aspect-[4/3] overflow-hidden bg-gray-900">
                  <img
                    src={item.image}
                    alt={`Embalagem personalizada ${item.clientName}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                  {/* Client Info Overlay */}
                  <div className="absolute bottom-4 left-4 z-10 text-white">
                    <h3 className="text-xl font-bold tracking-tight text-white drop-shadow-sm">
                      {item.clientName}
                    </h3>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#E52E35] uppercase tracking-wide">
                      {item.segment}
                    </span>
                    <h4 className="text-lg font-bold text-gray-900 leading-snug">
                      {item.tagline}
                    </h4>
                  </div>

                  {/* Highlights Bullet List */}
                  <ul className="space-y-2 pt-2 border-t border-gray-200/80">
                    {item.highlights.map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs font-medium text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 pt-0 sm:p-7 sm:pt-0 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => handleConsultantRequest(item.clientName)}
                  className="w-full sm:flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-3 rounded-xl transition-all shadow-sm hover:shadow flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Projeto Igual no WhatsApp</span>
                </button>

                <button
                  onClick={onOpenConfigurator}
                  className="w-full sm:w-auto bg-white border border-gray-300 hover:border-[#E52E35] text-gray-800 hover:text-[#E52E35] font-semibold text-xs px-4 py-3 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Simular Caixa</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner callout */}
        <div className="mt-16 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl p-8 sm:p-12 text-white text-center sm:text-left flex flex-col lg:flex-row items-center justify-between gap-8 border border-gray-800 shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-[#E52E35]/20 to-transparent pointer-events-none" />

          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-md border border-amber-400/30">
              <ShieldCheck className="w-4 h-4" />
              <span>Sua Marca com Qualidade de Grande Franquia</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Pronto para transformar a embalagem do seu restaurante?
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Fale diretamente com nossa engenharia gráfica. Desenvolvemos o projeto gráfico, protótipo físico de encaixe e amostras para a sua aprovação.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0 relative z-10">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Olá! Gostaria de criar uma embalagem personalizada para minha marca baseada nos cases de sucesso do site.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Case Detail Lightbox Modal */}
      {selectedCaseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden border border-gray-100">
            <div className="relative aspect-video sm:aspect-[16/10] bg-gray-900">
              <img
                src={selectedCaseModal.image}
                alt={selectedCaseModal.clientName}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedCaseModal(null)}
                className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white rounded-full w-9 h-9 flex items-center justify-center font-bold text-lg backdrop-blur-sm transition-colors"
                aria-label="Fechar"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-4 z-10">
                <span className="bg-[#E52E35] text-white font-bold text-xs px-3 py-1 rounded-md">
                  {selectedCaseModal.badge}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <span className="text-xs font-bold text-[#E52E35] uppercase tracking-wider">
                  {selectedCaseModal.segment}
                </span>
                <h3 className="text-2xl font-extrabold text-gray-900 mt-1">
                  {selectedCaseModal.clientName}
                </h3>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  {selectedCaseModal.location}
                </p>
              </div>

              <p className="text-sm text-gray-700 leading-relaxed font-medium bg-gray-50 p-4 rounded-xl border border-gray-200">
                {selectedCaseModal.description}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase text-gray-900 tracking-wider mb-3">
                  Destaques da Produção Mainardi:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCaseModal.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-gray-800 bg-emerald-50 text-emerald-950 p-2.5 rounded-lg border border-emerald-200/60">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedCaseModal.contactInfo && (
                <div className="text-xs text-gray-600 bg-amber-50 border border-amber-200 p-3 rounded-lg flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-700 shrink-0" />
                  <span><strong>Contato na Embalagem:</strong> {selectedCaseModal.contactInfo}</span>
                </div>
              )}

              <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => {
                    handleConsultantRequest(selectedCaseModal.clientName);
                    setSelectedCaseModal(null);
                  }}
                  className="w-full sm:flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Solicitar Orçamento para Minha Marca</span>
                </button>
                <button
                  onClick={() => setSelectedCaseModal(null)}
                  className="w-full sm:w-auto px-5 py-3 border border-gray-300 text-gray-700 font-semibold text-sm rounded-xl hover:bg-gray-100 transition-colors"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
