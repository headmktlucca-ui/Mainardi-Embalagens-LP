import React, { useState } from 'react';
import { SEGMENT_SOLUTIONS } from '../data/content';
import { CheckCircle2, ArrowRight, Building2, ShoppingBag, Gift, Sparkles } from 'lucide-react';

interface SegmentSolutionsSectionProps {
  onSelectSegmentQuote: (segmentTitle: string) => void;
}

export const SegmentSolutionsSection: React.FC<SegmentSolutionsSectionProps> = ({
  onSelectSegmentQuote,
}) => {
  const [activeTabId, setActiveTabId] = useState(SEGMENT_SOLUTIONS[0].id);

  const activeSegment =
    SEGMENT_SOLUTIONS.find((s) => s.id === activeTabId) || SEGMENT_SOLUTIONS[0];

  const getTabIcon = (id: string) => {
    switch (id) {
      case 'pizzarias':
        return <Building2 className="w-4 h-4" />;
      case 'lancherias':
        return <ShoppingBag className="w-4 h-4" />;
      case 'salgaderias':
        return <Gift className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <section id="solucoes" className="py-20 bg-[#FAF8F5] border-t border-b border-gray-200 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-gray-900">
            Soluções Especiais para Cada Tipo de{' '}
            <span className="text-mainardi-gradient">Negócio Gastronômico</span>.
          </h2>
          <p className="text-base text-gray-600">
            Desenvolvemos a embalagem perfeita respeitando as características térmicas, o volume e a logística de entrega do seu produto.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {SEGMENT_SOLUTIONS.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTabId(tab.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#E52E35] text-white shadow-md scale-105'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-[#E52E35]/50 hover:text-black shadow-sm'
                }`}
              >
                {getTabIcon(tab.id)}
                <span>{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Showcase */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#E52E35] mb-2 block">
                  Solução Especializada
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 mb-2">
                  {activeSegment.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {activeSegment.subtitle}
                </p>
              </div>

              {/* Usos Recomendados */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800">
                  Onde e quando utilizar:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeSegment.usage.map((use, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-gray-50 border border-gray-200 flex items-start gap-2.5 text-xs text-gray-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E52E35] shrink-0 mt-0.5" />
                      <span>{use}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exemplos Práticos */}
              <div className="space-y-2 pt-2 border-t border-gray-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">
                  Exemplos de Projetos Executados:
                </h4>
                <ul className="space-y-2">
                  {activeSegment.cases.map((c, idx) => (
                    <li key={idx} className="text-xs text-gray-700 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E52E35]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Finishes Tags */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="text-xs text-gray-500 font-medium">Acabamentos Chave:</span>
                {activeSegment.recommendedFinishes.map((f, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-gray-100 text-[#E52E35] border border-[#E52E35]/20"
                  >
                    {f}
                  </span>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onSelectSegmentQuote(activeSegment.title)}
                  className="bg-[#E52E35] hover:bg-[#c01b22] text-white font-bold text-xs px-6 py-3.5 rounded-lg transition-all shadow-md flex items-center gap-2"
                >
                  <span>Solicitar Orçamento para {activeSegment.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Image Display */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-xl h-80 sm:h-96">
                <img
                  src={activeSegment.image}
                  alt={activeSegment.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-gray-200 shadow-sm">
                  <p className="text-xs font-bold text-gray-900 mb-1">
                    Atendimento Consultivo Mainardi Embalagens
                  </p>
                  <p className="text-[11px] text-gray-600">
                    Prototipagem em tempo recorde com engenharia de embalagem focada no seu produto.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
