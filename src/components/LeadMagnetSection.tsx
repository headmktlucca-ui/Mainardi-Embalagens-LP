import React from 'react';
import { Gift, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LeadMagnetSectionProps {
  onRequestPrototype: () => void;
}

export const LeadMagnetSection: React.FC<LeadMagnetSectionProps> = ({
  onRequestPrototype,
}) => {
  return (
    <section className="py-16 bg-[#FAF8F5] relative border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-white border-2 border-[#E52E35]/30 p-8 sm:p-12 shadow-xl">
          {/* Subtle Decorative Background Effect */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#E52E35]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-extrabold text-gray-900">
                Quer testar o acabamento antes de fechar o pedido?
              </h2>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl">
                Oferecemos a produção de um{' '}
                <strong className="text-gray-900 font-bold underline decoration-[#E52E35]">
                  Protótipo Físico (Amostra)
                </strong>{' '}
                do seu projeto para que você analise as dimensões, o encaixe do produto e a qualidade do material antes de aprovar a produção em escala.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-gray-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E52E35]" />
                  <span>Teste de Encaixe Real</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E52E35]" />
                  <span>Aprovação Tátil de Material</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#E52E35]" />
                  <span>Sem Risco na Produção</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-stretch lg:items-end justify-center">
              <button
                onClick={onRequestPrototype}
                className="w-full bg-[#E52E35] hover:bg-[#c01b22] text-white font-extrabold text-sm px-6 py-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Solicitar Análise e Protótipo</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <span className="text-[11px] text-gray-500 mt-2 text-center lg:text-right block">
                ⚡ Resposta consultiva em até 2 horas úteis
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
