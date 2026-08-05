import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/content';
import {
  MessageSquare,
  FileText,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  Shield,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { MainardiLogo } from './MainardiLogo';
import iconInstImg from '../assets/images/icon_inst.png';

interface FooterProps {
  onOpenLeadForm: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLeadForm }) => {
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    COMPANY_INFO.whatsappMessage
  )}`;

  return (
    <footer className="bg-[#FAF8F5] border-t border-gray-200 text-gray-900 pt-16 pb-12 relative overflow-hidden">
      {/* Final Call to Action Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-white border border-gray-200/90 rounded-3xl p-8 sm:p-12 text-center space-y-8 shadow-xl relative">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-gray-900">
              Pronto para destacar o seu delivery com{' '}
              <span className="text-mainardi-gradient">embalagens de alta qualidade</span>?
            </h2>
            <p className="text-base text-gray-600">
              Fale agora com nossa equipe de especialistas e receba um orçamento sob medida para a sua pizzaria, lancheria ou restaurante.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 hover:scale-105 active:scale-95"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Fale Conosco</span>
            </a>
            <a
              href="https://www.instagram.com/mainardiembalagens/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 hover:opacity-95 text-white font-extrabold text-sm px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 hover:scale-105 active:scale-95"
            >
              <Instagram className="w-5 h-5" />
              <span>Siga no Instagram</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Company Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-200">
          {/* Col 1: Brand & Instagram Card */}
          <div className="space-y-4">
            <MainardiLogo size="md" variant="light" />
            <p className="text-xs text-gray-600 leading-relaxed pt-1">
              Mainardi Embalagens - Especialista em embalagens personalizadas de alta qualidade para pizzarias, lancherias, salgaderias e restaurantes.
            </p>
            <a
              href="https://www.instagram.com/mainardiembalagens/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 w-[60%] rounded-xl overflow-hidden transition-all duration-200 group"
            >
              <img
                src={iconInstImg}
                alt="Instagram Mainardi Embalagens"
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </a>
          </div>

          {/* Col 2: Endereço & Contato */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#E52E35]">
              Atendimento Comercial
            </h4>
            <div className="space-y-2.5 text-xs text-gray-700">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E52E35] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E52E35] shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E52E35] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </div>
            </div>
          </div>

          {/* Col 3: Soluções */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#E52E35]">
              Linhas de Embalagens
            </h4>
            <ul className="space-y-2 text-xs text-gray-600">
              <li>
                <a href="#acabamentos" className="hover:text-[#E52E35] transition-colors">
                  Caixas Octogonais para Pizzarias
                </a>
              </li>
              <li>
                <a href="#solucoes" className="hover:text-[#E52E35] transition-colors">
                  Embalagens para Lanches & Xis
                </a>
              </li>
              <li>
                <a href="#acabamentos" className="hover:text-[#E52E35] transition-colors">
                  Caixas para Salgaderias & Doces
                </a>
              </li>
              <li>
                <a href="#solucoes" className="hover:text-[#E52E35] transition-colors">
                  Sacolas em Papel (Lojas e Comércio)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Informações Legais */}
          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#E52E35]">
              Informações Legais
            </h4>
            <p className="text-xs text-gray-600">
              CNPJ: {COMPANY_INFO.cnpj}
            </p>
            <p className="text-xs text-gray-600">
              Todos os direitos reservados • {COMPANY_INFO.year}
            </p>
            <button
              onClick={() => setPrivacyModalOpen(true)}
              className="text-xs text-[#E52E35] hover:underline font-bold block pt-2"
            >
              Políticas de Privacidade & Termos
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 text-center text-xs text-gray-500 flex flex-col items-center justify-center gap-2">
          <p>
            Mainardi Embalagens - Soluções Gráficas e Embalagens de Alta Performance.
          </p>
          <p className="text-[11px] text-gray-400">
            Todas as imagens são ilustrativas. Consulte a disponibilidade.
          </p>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      {privacyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white border border-gray-300 rounded-2xl max-w-xl w-full p-6 space-y-4 relative shadow-2xl text-gray-900">
            <button
              onClick={() => setPrivacyModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black"
            >
              ✕
            </button>
            <h3 className="text-lg font-serif font-bold text-gray-900 flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#E52E35]" />
              Política de Privacidade e Proteção de Dados (LGPD)
            </h3>
            <div className="text-xs text-gray-600 leading-relaxed space-y-2 max-h-60 overflow-y-auto pr-2">
              <p>
                A Mainardi Embalagens preza pela segurança total dos dados corporativos fornecidos em nossos formulários de orçamento.
              </p>
              <p>
                1. <strong>Coleta restrita:</strong> Solicitamos apenas os dados essenciais (Nome, E-mail, Empresa e WhatsApp) para envio de propostas comerciais personalizadas.
              </p>
              <p>
                2. <strong>Sigilo Comercial:</strong> Projetos industriais e embalagens sob segredo de lançamento são resguardados sob compromisso técnico.
              </p>
              <p>
                3. <strong>Não enviamos Spam:</strong> Seus contatos não são compartilhados com terceiros sob nenhuma hipótese.
              </p>
            </div>
            <button
              onClick={() => setPrivacyModalOpen(false)}
              className="w-full bg-[#E52E35] text-white font-bold text-xs py-2.5 rounded-lg hover:bg-[#c01b22] transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
