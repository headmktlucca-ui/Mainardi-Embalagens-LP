import React from 'react';
import { CheckCircle2, X, MessageSquare, Sparkles } from 'lucide-react';

interface SuccessToastProps {
  message: string;
  onClose: () => void;
  whatsappUrl?: string;
}

export const SuccessToast: React.FC<SuccessToastProps> = ({
  message,
  onClose,
  whatsappUrl,
}) => {
  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-md bg-white border-2 border-[#E52E35] rounded-2xl p-5 shadow-2xl text-gray-900 animate-in slide-in-from-bottom-5 duration-300">
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-gray-400 hover:text-black"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex items-start gap-3.5">
        <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-600 shrink-0">
          <CheckCircle2 className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-serif font-bold text-gray-900 flex items-center gap-1.5">
            <span>Solicitação Recebida com Sucesso!</span>
            <Sparkles className="w-3.5 h-3.5 text-[#E52E35]" />
          </h4>
          <p className="text-xs text-gray-600 leading-relaxed">{message}</p>

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 hover:underline pt-1"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Acelerar Atendimento pelo WhatsApp →</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
