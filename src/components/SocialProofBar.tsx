import React from 'react';
import { BRANDS } from '../data/content';
import { Award, CheckCircle2 } from 'lucide-react';

export const SocialProofBar: React.FC = () => {
  return (
    <section className="bg-white border-b border-gray-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs uppercase font-extrabold tracking-widest text-gray-600 mb-6 flex items-center justify-center gap-2">
          <Award className="w-4 h-4 text-[#E52E35]" />
          <span>Soluções Gráficas de Confiança para Pizzarias, Lancherias e Restaurantes:</span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-600 font-medium">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E52E35]" />
            <span>+2.500.000 Embalagens Gastronômicas Produzidas</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E52E35]" />
            <span>Papelão e Cartão Alimentício Certificado</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E52E35]" />
            <span>Pontualidade Rígida para o Seu Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
};
