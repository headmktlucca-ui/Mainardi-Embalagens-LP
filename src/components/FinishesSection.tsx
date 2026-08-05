import React, { useState } from 'react';
import { FINISHES, COMPANY_INFO } from '../data/content';
import { FinishItem } from '../types';
import { Sparkles, Check, ArrowRight } from 'lucide-react';

interface FinishesSectionProps {
  onRequestSample: (finishName: string) => void;
}

export const FinishesSection: React.FC<FinishesSectionProps> = ({
  onRequestSample,
}) => {
  const [selectedFinish, setSelectedFinish] = useState<FinishItem | null>(null);

  return (
    <section id="acabamentos" className="py-20 bg-white text-gray-900 relative border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-gray-900">
            Modelos de Embalagens que Valorizam a Sua{' '}
            <span className="text-mainardi-gradient">Gastronomia no Delivery</span>.
          </h2>
          <p className="text-base text-gray-600">
            Desenvolvemos caixas com engenharia de papelão e cartão alimentício projetadas para manter o sabor, a temperatura e a apresentação intactos.
          </p>
        </div>

        {/* 2x3 or 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FINISHES.map((finish) => (
            <div
              key={finish.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-[#E52E35]/60 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl flex flex-col group"
            >
              {/* Image Preview */}
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={finish.image}
                  alt={finish.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />


              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-serif font-bold text-gray-900 group-hover:text-[#E52E35] transition-colors mb-2">
                    {finish.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {finish.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-gray-100">
                  {finish.details.slice(0, 2).map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[11px] text-gray-600">
                      <Check className="w-3.5 h-3.5 text-[#E52E35] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                      `Olá! Gostaria de solicitar uma cotação para o produto/modelo: ${finish.title}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#E52E35] font-bold hover:underline flex items-center gap-1"
                  >
                    <span>Solicitar Cotação</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for Technical Finish Details */}
      {selectedFinish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white border border-gray-300 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl animate-in fade-in zoom-in duration-200 text-gray-900">
            <button
              onClick={() => setSelectedFinish(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black p-2 rounded-full hover:bg-gray-100"
            >
              ✕
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-[#E52E35]/10 text-[#E52E35]">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase font-extrabold text-[#E52E35]">
                  {selectedFinish.tag}
                </span>
                <h3 className="text-xl font-serif font-bold text-gray-900">
                  {selectedFinish.title}
                </h3>
              </div>
            </div>

            <div className="relative h-48 rounded-xl overflow-hidden border border-gray-200 shadow-inner">
              <img
                src={selectedFinish.image}
                alt={selectedFinish.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white bg-black/70 px-3 py-1 rounded-md border border-white/20">
                  📍 {selectedFinish.hotspotText}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                Especificações Técnicas da Mainardi Embalagens:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedFinish.details.map((detail, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 flex items-start gap-2"
                  >
                    <Check className="w-4 h-4 text-[#E52E35] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-gray-600">
                Quer testar a sensibilidade deste acabamento no seu protótipo?
              </p>

              <button
                onClick={() => {
                  const name = selectedFinish.title;
                  setSelectedFinish(null);
                  onRequestSample(name);
                }}
                className="w-full sm:w-auto bg-[#E52E35] hover:bg-[#c01b22] text-white font-bold text-xs px-5 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <span>Solicitar Amostra Física</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
