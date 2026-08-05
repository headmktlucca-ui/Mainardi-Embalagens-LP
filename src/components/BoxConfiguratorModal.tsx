import React, { useState } from 'react';
import {
  X,
  Check,
  Send,
  MessageSquare,
  Calculator,
  Box,
} from 'lucide-react';
import { ConfiguratorState, ProjectTypeOption } from '../types';
import { COMPANY_INFO } from '../data/content';

interface BoxConfiguratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitQuote: (data: ConfiguratorState & { nome: string; email: string; whatsapp: string; empresa: string }) => void;
}

export const BoxConfiguratorModal: React.FC<BoxConfiguratorModalProps> = ({
  isOpen,
  onClose,
  onSubmitQuote,
}) => {
  const [config, setConfig] = useState<ConfiguratorState>({
    boxType: 'Caixas para Pizzarias',
    quantity: 1000,
    finishes: ['Furos de Respiro de Vapor', 'Barreira Antigordura Food-Grade', 'Personalização com WhatsApp/Redes'],
    paperType: 'Papelão Microondulado Onda B (Pizzas)',
    cradleType: 'Divisórias Internas para Molhos e Porções',
    urgency: 'Normal (10-20 dias)',
  });

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [empresa, setEmpresa] = useState('');

  if (!isOpen) return null;

  const boxOptions: ProjectTypeOption[] = [
    'Caixas para Pizzarias',
    'Embalagens para Lancherias e Hamburguerias',
    'Caixas para Salgaderias e Confeitaria',
    'Embalagens para Restaurantes e Assados',
    'Sacolas em Papel Personalizadas (Lojas e Comércio)',
  ];

  const finishOptions = [
    'Furos de Respiro de Vapor',
    'Barreira Antigordura Food-Grade',
    'Impressão Colorida High-Res',
    'Personalização com WhatsApp e Redes',
    'Resistência ao Empilhamento no Delivery',
    'Travas de Segurança Antivazamento',
  ];

  const paperOptions = [
    'Papelão Microondulado Onda B (Pizzas)',
    'Papel Kraft Alimentício 100% Ecológico',
    'Cartão Duplex / Triplex Alimentício (300g)',
  ];

  const cradleOptions = [
    'Divisórias Internas para Molhos e Porções',
    'Encaixe de Segurança Antideslizante',
    'Fundo Reforçado para Assados e Pesados',
    'Sem Divisórias (Espaço Livre)',
  ];

  const toggleFinish = (finish: string) => {
    setConfig((prev) => {
      const exists = prev.finishes.includes(finish);
      if (exists) {
        return { ...prev, finishes: prev.finishes.filter((f) => f !== finish) };
      } else {
        return { ...prev, finishes: [...prev.finishes, finish] };
      }
    });
  };

  const generateWhatsAppMessage = () => {
    const text = `Olá! Montei um projeto de caixa no simulador do site Mainardi Embalagens:
• *Cliente:* ${nome || 'Não informado'} (${empresa || 'Empresa'})
• *WhatsApp:* ${whatsapp || 'Não informado'}
• *Tipo de Caixa:* ${config.boxType}
• *Quantidade:* ${config.quantity} unidades
• *Acabamentos:* ${config.finishes.join(', ')}
• *Revestimento:* ${config.paperType}
• *Berço Interno:* ${config.cradleType}
• *Prazo Desejado:* ${config.urgency}

Gostaria de receber a cotação formal em PDF deste projeto!`;

    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitQuote({
      ...config,
      nome,
      email,
      whatsapp,
      empresa,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-gray-300 rounded-2xl max-w-3xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl my-8 text-gray-900">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black p-2 rounded-full hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-gray-200 pb-4">
          <div className="p-3 rounded-xl bg-[#E52E35]/10 text-[#E52E35]">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-[#E52E35] tracking-widest">
              Simulador Gráfico B2B
            </span>
            <h3 className="text-xl font-serif font-bold text-gray-900">
              Simule suas Embalagens para Delivery
            </h3>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Tipo de Caixa */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
              1. Selecione a Linha de Embalagem:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {boxOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setConfig({ ...config, boxType: option })}
                  className={`p-3 rounded-xl border text-left text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                    config.boxType === option
                      ? 'bg-[#E52E35]/10 border-[#E52E35] text-[#E52E35] font-bold shadow-sm'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-gray-400'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Box className="w-4 h-4 text-[#E52E35]" />
                    {option}
                  </span>
                  {config.boxType === option && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Quantidade */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-700">
                2. Tiragem Desejada (Unidades):
              </label>
              <span className="text-sm font-bold text-[#E52E35]">
                {config.quantity} unidades
              </span>
            </div>
            <div className="flex items-center gap-2">
              {[500, 1000, 2500, 5000, 10000].map((qty) => (
                <button
                  key={qty}
                  type="button"
                  onClick={() => setConfig({ ...config, quantity: qty })}
                  className={`flex-1 py-2 text-xs rounded-lg border font-semibold transition-all cursor-pointer ${
                    config.quantity === qty
                      ? 'bg-[#E52E35] text-white border-[#E52E35]'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {qty}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Acabamentos Nobres */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
              3. Escolha os Acabamentos Nobres Desejados:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {finishOptions.map((finish) => {
                const isSelected = config.finishes.includes(finish);
                return (
                  <button
                    key={finish}
                    type="button"
                    onClick={() => toggleFinish(finish)}
                    className={`p-2.5 rounded-lg border text-[11px] text-left transition-all flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-[#E52E35]/10 border-[#E52E35] text-[#E52E35] font-bold'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>{finish}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 shrink-0 ml-1" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Berço e Revestimento */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                4. Revestimento de Papel:
              </label>
              <select
                value={config.paperType}
                onChange={(e) => setConfig({ ...config, paperType: e.target.value })}
                className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3 py-2 text-xs text-gray-900 outline-none"
              >
                {paperOptions.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                5. Berço Interno (Acomodação):
              </label>
              <select
                value={config.cradleType}
                onChange={(e) => setConfig({ ...config, cradleType: e.target.value })}
                className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3 py-2 text-xs text-gray-900 outline-none"
              >
                {cradleOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Contact Details for Quote Payload */}
          <div className="pt-4 border-t border-gray-200 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">
              Informações para Envio da Cotação:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Seu nome completo"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3 py-2 text-xs text-gray-900 outline-none"
              />
              <input
                type="email"
                required
                placeholder="E-mail corporativo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3 py-2 text-xs text-gray-900 outline-none"
              />
              <input
                type="text"
                required
                placeholder="Nome da empresa"
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                className="bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3 py-2 text-xs text-gray-900 outline-none"
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp com DDD"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3 py-2 text-xs text-gray-900 outline-none"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <a
              href={generateWhatsAppMessage()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-1/2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Enviar via WhatsApp Agora</span>
            </a>

            <button
              type="submit"
              className="w-full sm:w-1/2 bg-[#E52E35] hover:bg-[#c01b22] text-white font-extrabold text-xs py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4" />
              <span>Solicitar Orçamento Formal</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
