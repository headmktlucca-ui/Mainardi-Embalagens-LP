/**
 * Service to handle form submissions and send emails directly to avante@neuroads.com.br
 */

export const TARGET_EMAIL = 'avante@neuroads.com.br';

export interface EmailSubmissionPayload {
  tipoFormulario: string;
  nome: string;
  email: string;
  whatsapp: string;
  empresa?: string;
  projeto?: string;
  quantidade?: string;
  observacoes?: string;
  boxType?: string;
  dimensions?: string;
  finishings?: string;
  printColors?: string;
  paperType?: string;
  tipoProjeto?: string;
  finishInterests?: string;
  [key: string]: string | undefined;
}

/**
 * Sends form submission payload to avante@neuroads.com.br via FormSubmit service.
 */
export async function sendEmailForm(payload: EmailSubmissionPayload): Promise<{ success: boolean; message?: string }> {
  try {
    const subject = `[Formulário Site] ${payload.tipoFormulario} - ${payload.empresa || payload.nome || 'Cliente'}`;

    const bodyData = {
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      _replyto: payload.email,
      'Destinatário': TARGET_EMAIL,
      'Tipo de Formulário': payload.tipoFormulario,
      'Nome': payload.nome,
      'E-mail do Cliente': payload.email,
      'WhatsApp': payload.whatsapp,
      'Empresa': payload.empresa || 'Não informada',
      ...(payload.projeto && { 'Projeto': payload.projeto }),
      ...(payload.quantidade && { 'Quantidade': payload.quantidade }),
      ...(payload.boxType && { 'Tipo de Caixa': payload.boxType }),
      ...(payload.dimensions && { 'Dimensões': payload.dimensions }),
      ...(payload.finishings && { 'Acabamentos': payload.finishings }),
      ...(payload.printColors && { 'Cores de Impressão': payload.printColors }),
      ...(payload.paperType && { 'Tipo de Papelão': payload.paperType }),
      ...(payload.tipoProjeto && { 'Tipo de Projeto': payload.tipoProjeto }),
      ...(payload.finishInterests && { 'Interesse em Acabamentos': payload.finishInterests }),
      ...(payload.observacoes && { 'Observações / Detalhes': payload.observacoes }),
      'Data e Hora': new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
    };

    const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(bodyData),
    });

    const result = await response.json();
    return {
      success: response.ok,
      message: result.message || 'Formulário enviado com sucesso por e-mail!',
    };
  } catch (error) {
    console.error('Erro ao enviar e-mail:', error);
    return {
      success: false,
      message: 'Erro na conexão ao enviar o e-mail.',
    };
  }
}
