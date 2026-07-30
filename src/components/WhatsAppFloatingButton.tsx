import React from 'react';
import { MessageSquare } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

export const WhatsAppFloatingButton: React.FC = () => {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    COMPANY_INFO.whatsappMessage
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 group">
      {/* Online Consultant Indicator Tooltip */}
      <div className="bg-white border border-gray-200 text-gray-900 text-[11px] px-3.5 py-1.5 rounded-xl shadow-lg hidden group-hover:flex items-center gap-2 animate-in fade-in duration-200">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        <span className="font-bold text-gray-800">Consultor Online no WhatsApp</span>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center border-2 border-emerald-300"
        aria-label="Atendimento via WhatsApp"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white" />
        <MessageSquare className="w-6 h-6 fill-white" />
      </a>
    </div>
  );
};
