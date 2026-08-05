import React, { useState } from 'react';
import { X, Gift, Send, ShieldCheck } from 'lucide-react';

interface PrototypeRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    nome: string;
    email: string;
    whatsapp: string;
    empresa: string;
    tipoProjeto: string;
    finishInterests: string;
  }) => void;
}

export const PrototypeRequestModal: React.FC<PrototypeRequestModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    whatsapp: '',
    empresa: '',
    tipoProjeto: 'Caixas de Pizza Octogonais',
    finishInterests: 'Impressão de Alta Definição + Respiros + Barreira Antigordura',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white border border-gray-300 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl text-gray-900">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black p-2 rounded-full hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#E52E35]/10 text-[#E52E35]">
            <Gift className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-[#E52E35] tracking-widest">
              Amostra Física & Análise Técnica
            </span>
            <h3 className="text-xl font-serif font-bold text-gray-900">
              Solicitar Protótipo de Projeto
            </h3>
          </div>
        </div>

        <p className="text-xs text-gray-600 leading-relaxed">
          Preencha os dados abaixo para que nossa engenharia de embalagens entre em contato, receba as dimensões do seu produto e envie a proposta de prototipagem física.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Seu nome completo *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Amanda Rocha"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3.5 py-2.5 text-xs text-gray-900 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                E-mail corporativo *
              </label>
              <input
                type="email"
                required
                placeholder="amanda@empresa.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3.5 py-2.5 text-xs text-gray-900 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                WhatsApp com DDD *
              </label>
              <input
                type="tel"
                required
                placeholder="(11) 99999-8888"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3.5 py-2.5 text-xs text-gray-900 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Empresa / Marca *
            </label>
            <input
              type="text"
              required
              placeholder="Sua marca ou empresa"
              value={formData.empresa}
              onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
              className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3.5 py-2.5 text-xs text-gray-900 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Acabamentos de Maior Interesse *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Hot Stamping Dourado + Fecho Magnético + Veludo"
              value={formData.finishInterests}
              onChange={(e) => setFormData({ ...formData, finishInterests: e.target.value })}
              className="w-full bg-gray-50 border border-gray-300 focus:border-[#E52E35] focus:bg-white rounded-lg px-3.5 py-2.5 text-xs text-gray-900 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#E52E35] hover:bg-[#c01b22] text-white font-extrabold text-xs py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <span>Confirmar Solicitação de Protótipo</span>
            <Send className="w-4 h-4" />
          </button>

          <p className="text-[10px] text-gray-500 text-center flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Retorno consultivo em até 2 horas úteis via WhatsApp.</span>
          </p>
        </form>
      </div>
    </div>
  );
};
