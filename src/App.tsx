/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FinishesSection } from './components/FinishesSection';
import { SegmentSolutionsSection } from './components/SegmentSolutionsSection';
import { CasesSection } from './components/CasesSection';
import { ProcessSection } from './components/ProcessSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { BoxConfiguratorModal } from './components/BoxConfiguratorModal';
import { PrototypeRequestModal } from './components/PrototypeRequestModal';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { SuccessToast } from './components/SuccessToast';
import { LeadFormData, ConfiguratorState } from './types';
import { COMPANY_INFO } from './data/content';
import { sendEmailForm } from './services/emailService';

export default function App() {
  const [configuratorOpen, setConfiguratorOpen] = useState(false);
  const [prototypeModalOpen, setPrototypeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastWhatsappUrl, setToastWhatsappUrl] = useState<string | undefined>(undefined);

  const handleLeadSubmit = (data: LeadFormData) => {
    // Send email to avante@neuroads.com.br
    sendEmailForm({
      tipoFormulario: 'Orçamento Rápido (Hero)',
      nome: data.nome,
      email: data.email,
      whatsapp: data.whatsapp,
      empresa: data.empresa,
      projeto: data.projeto,
      quantidade: data.quantidade,
      observacoes: data.observacoes,
    });

    const msg = `Obrigado, ${data.nome}! Recebemos a solicitação da ${data.empresa} para o projeto "${data.projeto}" (${data.quantidade}). Nossa equipe comercial enviará a proposta para seu e-mail (${data.email}) e WhatsApp em até 24h.`;
    setToastMessage(msg);

    const waText = `Olá! Sou ${data.nome} da empresa ${data.empresa}. Acabei de enviar o formulário para o projeto: ${data.projeto} (${data.quantidade}). Gostaria de antecipar a proposta!`;
    setToastWhatsappUrl(
      `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(waText)}`
    );
  };

  const handleSampleRequestFromFinish = () => {
    setPrototypeModalOpen(true);
  };

  const handleSegmentQuoteRequest = () => {
    setConfiguratorOpen(true);
  };

  const handleConfiguratorQuoteSubmit = (
    data: ConfiguratorState & { nome: string; email: string; whatsapp: string; empresa: string }
  ) => {
    // Send email to avante@neuroads.com.br
    sendEmailForm({
      tipoFormulario: 'Simulador / Configurador de Caixas',
      nome: data.nome,
      email: data.email,
      whatsapp: data.whatsapp,
      empresa: data.empresa,
      boxType: data.boxType,
      quantidade: `${data.quantity} unidades`,
      finishings: data.finishes.join(', '),
      paperType: data.paperType,
      cradleType: data.cradleType,
      urgency: data.urgency,
    });

    const msg = `Projeto configurado com sucesso para ${data.empresa || 'sua empresa'}! Lote de ${data.quantity} unidades de ${data.boxType}. Enviamos os detalhes para o e-mail registrado.`;
    setToastMessage(msg);

    const waText = `Olá! Configurei um projeto de ${data.boxType} (${data.quantity} un) para a ${data.empresa || 'minha empresa'}. Gostaria do orçamento formal!`;
    setToastWhatsappUrl(
      `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(waText)}`
    );
  };

  const handlePrototypeSubmit = (data: {
    nome: string;
    email: string;
    whatsapp: string;
    empresa: string;
    tipoProjeto: string;
    finishInterests: string;
  }) => {
    // Send email to avante@neuroads.com.br
    sendEmailForm({
      tipoFormulario: 'Solicitação de Protótipo / Amostra Física',
      nome: data.nome,
      email: data.email,
      whatsapp: data.whatsapp,
      empresa: data.empresa,
      tipoProjeto: data.tipoProjeto,
      finishInterests: data.finishInterests,
    });

    const msg = `Excelente, ${data.nome}! Sua solicitação de protótipo para a ${data.empresa} foi registrada. Nossa engenharia gráfica entrará em contato para alinhar os detalhes do teste de encaixe.`;
    setToastMessage(msg);

    const waText = `Olá! Solicitei uma amostra/protótipo de projeto para a ${data.empresa}. Podemos alinhar o envio do meu produto?`;
    setToastWhatsappUrl(
      `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(waText)}`
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-gray-900 font-sans selection:bg-[#E52E35] selection:text-white">
      {/* Header Navigation */}
      <Header onOpenConfigurator={() => setConfiguratorOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* SEÇÃO 2: Hero Section */}
        <HeroSection
          onSubmitLead={handleLeadSubmit}
          onOpenConfigurator={() => setConfiguratorOpen(true)}
        />

        {/* SEÇÃO 4: Acabamentos Nobres */}
        <FinishesSection onRequestSample={handleSampleRequestFromFinish} />

        {/* SEÇÃO 5: Soluções Especiais por Segmento */}
        <SegmentSolutionsSection onSelectSegmentQuote={handleSegmentQuoteRequest} />

        {/* SEÇÃO 5.5: Cases de Sucesso */}
        <CasesSection onOpenConfigurator={() => setConfiguratorOpen(true)} />

        {/* SEÇÃO 6: Como Trabalhamos (Processo) */}
        <ProcessSection onOpenConfigurator={() => setConfiguratorOpen(true)} />

        {/* SEÇÃO 7: Perguntas Frequentes (FAQ) */}
        <FAQSection />
      </main>

      {/* SEÇÃO 10: Rodapé e Fechamento */}
      <Footer onOpenLeadForm={() => setConfiguratorOpen(true)} />

      {/* Modals & Floating Widgets */}
      <BoxConfiguratorModal
        isOpen={configuratorOpen}
        onClose={() => setConfiguratorOpen(false)}
        onSubmitQuote={handleConfiguratorQuoteSubmit}
      />

      <PrototypeRequestModal
        isOpen={prototypeModalOpen}
        onClose={() => setPrototypeModalOpen(false)}
        onSubmit={handlePrototypeSubmit}
      />

      <WhatsAppFloatingButton />

      {/* Toast Notification Feedback */}
      {toastMessage && (
        <SuccessToast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
          whatsappUrl={toastWhatsappUrl}
        />
      )}
    </div>
  );
}
