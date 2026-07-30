import React from 'react';
import { PROCESS_STEPS } from '../data/content';
import { CheckCircle } from 'lucide-react';
import { ProductionVideoSection } from './ProductionVideoSection';

interface ProcessSectionProps {
  onOpenConfigurator?: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenConfigurator }) => {
  return (
    <section id="processo" className="py-20 bg-white text-gray-900 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-gray-900">
            Do Conceito à Entrega: Um Processo{' '}
            <span className="text-mainardi-gradient">Consultivo e Sem Erros</span>.
          </h2>
          <p className="text-base text-gray-600">
            Transparência técnica, agilidade e acompanhamento em cada etapa da produção da sua embalagem.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 hover:border-[#E52E35]/60 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg flex flex-col justify-between relative group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-serif font-black text-[#E52E35]">
                    {step.number}
                  </span>
                  <div className="p-2 rounded-lg bg-[#E52E35]/10 text-[#E52E35]">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-lg font-serif font-bold text-gray-900 group-hover:text-[#E52E35] transition-colors">
                  {step.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100">
                <span className="text-[11px] font-bold text-[#E52E35] block">
                  ✓ {step.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Production Video Showcase Section */}
        <ProductionVideoSection onOpenConfigurator={onOpenConfigurator} />
      </div>
    </section>
  );
};
