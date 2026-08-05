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
                  <div className="px-6 pb-6 pt-3 text-sm text-gray-600 leading-relaxed border-t border-gray-100 animate-in fade-in duration-200 space-y-4">
                    <p>{faq.answer}</p>

                    {faq.pizzaSizes && (
                      <div className="bg-orange-50/70 border border-orange-100 rounded-xl p-4 space-y-2">
                        <h4 className="font-bold text-gray-900 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2">
                          <span>🍕</span> Caixas de Pizza (Tamanhos Disponíveis):
                        </h4>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {faq.pizzaSizes.map((size) => (
                            <span
                              key={size}
                              className="bg-white text-gray-800 text-xs font-bold px-3 py-1 rounded-lg border border-orange-200 shadow-2xs"
                            >
                              {size}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {faq.boxSizeCategories && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {faq.boxSizeCategories.map((cat) => (
                          <div
                            key={cat.category}
                            className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-3.5 space-y-2"
                          >
                            <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                              <span>📦</span> {cat.category}:
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {cat.sizes.map((s) => (
                                <span
                                  key={s}
                                  className="bg-white text-gray-800 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-amber-200/90 shadow-2xs"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {faq.bagSizesTable && (
                      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
                        <h4 className="font-bold text-gray-900 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2">
                          <span>🛍️</span> Tabela de Tamanhos das Sacolas de Papel:
                        </h4>
                        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-2xs">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="bg-red-600 text-white font-bold">
                                <th className="py-2.5 px-3">REF.</th>
                                <th className="py-2.5 px-3">LARGURA</th>
                                <th className="py-2.5 px-3">ALTURA</th>
                                <th className="py-2.5 px-3">SANFONA</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white text-gray-700 font-medium">
                              {faq.bagSizesTable.map((row) => (
                                <tr key={row.ref} className="hover:bg-orange-50/50 transition-colors">
                                  <td className="py-2 px-3 font-bold text-red-600">Ref. {row.ref}</td>
                                  <td className="py-2 px-3">{row.larg}</td>
                                  <td className="py-2 px-3">{row.alt}</td>
                                  <td className="py-2 px-3">{row.sanf}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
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
