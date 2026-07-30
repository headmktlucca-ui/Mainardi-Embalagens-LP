import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Send,
  Eye,
  Box,
  Layers,
  Clock,
  Award,
} from 'lucide-react';
import { HERO_IMAGE } from '../data/content';
import { LeadFormData, ProjectTypeOption } from '../types';

interface HeroSectionProps {
  onSubmitLead: (data: LeadFormData) => void;
  onOpenConfigurator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSubmitLead,
  onOpenConfigurator,
}) => {
  const [formData, setFormData] = useState<LeadFormData>({
    nome: '',
    email: '',
    whatsapp: '',
    empresa: '',
    projeto: 'Caixas para Pizzarias',
    quantidade: '1.000 a 5.000 un',
    observacoes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmitLead(formData);
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[#FAF8F5] overflow-hidden text-gray-900 border-b border-gray-200">
      {/* Background Decorative Subtle Lighting for Light Theme */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E52E35]/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & High-Res Food Packaging Showcase */}
          <div className="lg:col-span-7 space-y-7">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold leading-tight tracking-tight text-gray-900">
              Embalagens Personalizadas para Pizzarias, Lancherias e Restaurantes que{' '}
              <span className="text-mainardi-gradient">Destacam a Sua Marca no Delivery</span>.
            </h1>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-normal max-w-2xl">
              Caixas octogonais para pizza, embalagens para lanches, salgados, assados e marmitas com máxima preservação de temperatura, barreira antigordura e acabamento impecável.
            </p>

            {/* Food Packaging Display */}
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-xl group">
              <div className="relative h-64 sm:h-80 w-full overflow-hidden">
                <img
                  src={HERO_IMAGE}
                  alt="Embalagens Personalizadas para Pizzarias e Restaurantes Mainardi Embalagens"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xs uppercase font-extrabold tracking-wider text-amber-400">
                    Sua Marca em Evidência
                  </div>
                  <div className="text-base sm:text-lg font-serif font-bold">
                    Qualidade Gráfica Food-Grade para o Seu Delivery
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Benefits Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-2.5 text-center sm:text-left">
                <div className="p-2 rounded-lg bg-[#E52E35]/10 text-[#E52E35]">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Proteção Térmica</div>
                  <div className="text-[11px] text-gray-500">Mantém crocante e aquecido</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-2.5 text-center sm:text-left">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Barreira Antigordura</div>
                  <div className="text-[11px] text-gray-500">Zero vazamento no transporte</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-2.5 text-center sm:text-left">
                <div className="p-2 rounded-lg bg-emerald-600/10 text-emerald-600">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Impressão Food-Grade</div>
                  <div className="text-[11px] text-gray-500">Tintas e cartões atóxicos</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: High Conversion Capture Form */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 shadow-xl relative">
              <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2">
                <span className="bg-[#E52E35] text-white text-[10px] uppercase font-extrabold px-3 py-1 rounded-full shadow-md tracking-wider">
                  Orçamento Rápido
                </span>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-1">
                  Solicite Orçamento de Embalagens
                </h3>
                <p className="text-xs text-gray-500">
                  Receba uma proposta comercial com valores e prazos em até 24 horas.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Seu nome completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Roberto Silva"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="pizzaria@exemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      WhatsApp / Telefone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(54) 99999-8888"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Nome do Estabelecimento *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: T Chalé Pizzaria / Lancheria do Zé"
                    value={formData.empresa}
                    onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Linha de Embalagem *
                    </label>
                    <select
                      value={formData.projeto}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          projeto: e.target.value as ProjectTypeOption,
                        })
                      }
                      className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3 py-2.5 text-xs text-gray-900 outline-none transition-colors cursor-pointer"
                    >
                      <option value="Caixas para Pizzarias">Caixas para Pizzarias</option>
                      <option value="Embalagens para Lancherias e Hamburguerias">
                        Lancherias e Hamburguerias
                      </option>
                      <option value="Caixas para Salgaderias e Confeitaria">
                        Salgaderias e Confeitaria
                      </option>
                      <option value="Embalagens para Restaurantes e Assados">
                        Restaurantes e Assados
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Quantidade inicial *
                    </label>
                    <select
                      value={formData.quantidade}
                      onChange={(e) =>
                        setFormData({ ...formData, quantidade: e.target.value })
                      }
                      className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3 py-2.5 text-xs text-gray-900 outline-none transition-colors cursor-pointer"
                    >
                      <option value="500 a 1.000 un">500 a 1.000 unidades</option>
                      <option value="1.000 a 5.000 un">1.000 a 5.000 unidades</option>
                      <option value="5.000 a 10.000 un">5.000 a 10.000 unidades</option>
                      <option value="Acima de 10.000 un">Acima de 10.000 unidades</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 bg-gradient-to-r from-[#E52E35] to-[#C01B22] hover:opacity-95 text-white font-extrabold text-sm py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Gerando orçamento...</span>
                  ) : (
                    <>
                      <span>Solicitar via Email</span>
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>🔒 Atendimento rápido via WhatsApp e E-mail.</span>
                </div>
              </form>

              <div className="mt-4 pt-4 border-t border-gray-200 text-center">
                <button
                  onClick={onOpenConfigurator}
                  className="text-xs text-[#E52E35] hover:underline font-bold flex items-center justify-center gap-1 mx-auto"
                >
                  Deseja personalizar tamanhos e acabamentos? Abrir Simulador
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
