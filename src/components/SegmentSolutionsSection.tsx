import React, { useState } from 'react';
import { SEGMENT_SOLUTIONS, SACOLAS_TAMANHOS } from '../data/content';
import { CheckCircle2, Building2, ShoppingBag, Gift, Sparkles, Store, Ruler } from 'lucide-react';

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
      case 'lojas-comercio':
        return <Store className="w-4 h-4" />;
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
            Desenvolvemos a embalagem perfeita respeitando as características, o volume e a logística de entrega do seu produto.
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
            </div>

            {/* Right Image Display */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-xl h-72 sm:h-80">
                <img
                  src={activeSegment.image}
                  alt={activeSegment.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Table of Bag Sizes if Lojas e Comércio */}
          {activeSegment.id === 'lojas-comercio' && (
            <div className="mt-10 pt-8 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h4 className="text-base font-serif font-bold text-gray-900 flex items-center gap-2">
                    <Ruler className="w-5 h-5 text-[#E52E35]" />
                    <span>Tabela de Tamanhos Disponíveis para Sacolas de Papel</span>
                  </h4>
                  <p className="text-xs text-gray-600">
                    Explore nossas opções e descubra qual tamanho se adapta perfeitamente à sua necessidade.
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-full shrink-0 w-fit">
                  Dimensões em centímetros (cm)
                </span>
              </div>

              <div className="overflow-x-auto bg-gray-50 border border-gray-200 rounded-2xl p-2 sm:p-4 shadow-inner">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-800 font-extrabold bg-gray-200/70 rounded-lg">
                      <th className="py-2.5 px-3 rounded-l-lg">REF.</th>
                      <th className="py-2.5 px-3">LARGURA (cm)</th>
                      <th className="py-2.5 px-3">ALTURA (cm)</th>
                      <th className="py-2.5 px-3 rounded-r-lg">SANFONA (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {SACOLAS_TAMANHOS.map((size) => (
                      <tr key={size.ref} className="hover:bg-white transition-colors">
                        <td className="py-2 px-3 font-bold text-[#E52E35]">Ref. {size.ref}</td>
                        <td className="py-2 px-3 text-gray-800 font-medium">{size.largura}</td>
                        <td className="py-2 px-3 text-gray-800 font-medium">{size.altura}</td>
                        <td className="py-2 px-3 text-gray-800 font-medium">{size.sanfona}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
