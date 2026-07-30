import React, { useState } from 'react';
import { FAQ_ITEMS, COMPANY_INFO } from '../data/content';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-[#FAF8F5] text-gray-900 border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-gray-900">
            Perguntas Frequentes <span className="text-mainardi-gradient">(FAQ)</span>
          </h2>
          <p className="text-sm text-gray-600">
            Tire suas dúvidas técnicas sobre tiragem, prototipagem, berços e prazos de produção.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm transition-all duration-200"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif font-bold text-base sm:text-lg text-gray-900 hover:text-[#E52E35] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#E52E35] shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#E52E35] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm text-gray-600 leading-relaxed border-t border-gray-100 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct WhatsApp Callout */}
        <div className="mt-12 text-center p-6 bg-white border border-gray-200 rounded-2xl shadow-sm space-y-3">
          <p className="text-sm text-gray-700 font-medium">
            Tem alguma dúvida específica sobre o arquivo gráfico ou faca especial do seu produto?
          </p>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Olá! Tenho uma dúvida técnica sobre o meu projeto de caixas.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg transition-colors shadow-sm"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Fale com Nosso Time</span>
          </a>
        </div>
      </div>
    </section>
  );
};
