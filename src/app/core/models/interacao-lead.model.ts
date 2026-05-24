export interface InteracaoLeadDTO {
    id: string;
    leadId: string;
    leadNome?: string;
    tipo: TipoInteracaoLeadEnum;
    tipoTexto: string;
    tipoCssClass: string;
    tipoIcone: string;
    descricao?: string;
    corretorId?: string;
    corretorNome?: string;
    dataInteracaoFormatada: string;
    dataInteracaoRelativa: string;
    agendamentoVisita: boolean;
    dataVisitaAgendadaFormatada?: string;
    resultado?: string;
    proximoContatoFormatado?: string;
    temAgendamentoVisita: boolean;
    temProximoContato: boolean;
}

// tipo-interacao-lead.enum.ts

/**
 * Tipos de interação com o lead
 */
export enum TipoInteracaoLeadEnum {
  /** Ligação telefônica */
  Ligacao = 0,
  /** Envio/recebimento de e-mail */
  Email = 1,
  /** Mensagem via WhatsApp */
  WhatsApp = 2,
  /** Visita agendada ou realizada ao imóvel */
  Visita = 3,
  /** Observação/anotação interna */
  Observacao = 4
}

/**
 * Interface para configuração do tipo de interação
 */
export interface TipoInteracaoConfig {
  value: TipoInteracaoLeadEnum;
  label: string;
  icon: string;
  cssClass: string;
  color: string;
  isDirectContact: boolean;
  allowVisitScheduling: boolean;
}

/**
 * Mapeamento das configurações por tipo de interação
 */
export const TIPO_INTERACAO_CONFIG: Record<TipoInteracaoLeadEnum, TipoInteracaoConfig> = {
  [TipoInteracaoLeadEnum.Ligacao]: {
    value: TipoInteracaoLeadEnum.Ligacao,
    label: 'Ligação',
    icon: 'fas fa-phone',
    cssClass: 'badge-primary',
    color: '#007bff',
    isDirectContact: true,
    allowVisitScheduling: false
  },
  [TipoInteracaoLeadEnum.Email]: {
    value: TipoInteracaoLeadEnum.Email,
    label: 'E-mail',
    icon: 'fas fa-envelope',
    cssClass: 'badge-info',
    color: '#17a2b8',
    isDirectContact: true,
    allowVisitScheduling: true
  },
  [TipoInteracaoLeadEnum.WhatsApp]: {
    value: TipoInteracaoLeadEnum.WhatsApp,
    label: 'WhatsApp',
    icon: 'fab fa-whatsapp',
    cssClass: 'badge-success',
    color: '#28a745',
    isDirectContact: true,
    allowVisitScheduling: true
  },
  [TipoInteracaoLeadEnum.Visita]: {
    value: TipoInteracaoLeadEnum.Visita,
    label: 'Visita',
    icon: 'fas fa-calendar-check',
    cssClass: 'badge-warning',
    color: '#ffc107',
    isDirectContact: true,
    allowVisitScheduling: true
  },
  [TipoInteracaoLeadEnum.Observacao]: {
    value: TipoInteracaoLeadEnum.Observacao,
    label: 'Observação',
    icon: 'fas fa-sticky-note',
    cssClass: 'badge-secondary',
    color: '#6c757d',
    isDirectContact: false,
    allowVisitScheduling: false
  }
};

/**
 * Obtém as configurações de um tipo de interação
 */
export function getTipoInteracaoConfig(tipo: TipoInteracaoLeadEnum): TipoInteracaoConfig {
  return TIPO_INTERACAO_CONFIG[tipo] || TIPO_INTERACAO_CONFIG[TipoInteracaoLeadEnum.Observacao];
}

/**
 * Obtém a lista de opções para selects/dropdowns
 */
export function getTipoInteracaoOptions(): { value: number; label: string }[] {
  return Object.values(TIPO_INTERACAO_CONFIG).map(config => ({
    value: config.value,
    label: config.label
  }));
}

/**
 * Obtém apenas os tipos de interação que são contato direto
 */
export function getDirectContactOptions(): { value: number; label: string }[] {
  return Object.values(TIPO_INTERACAO_CONFIG)
    .filter(config => config.isDirectContact)
    .map(config => ({ value: config.value, label: config.label }));
}

/**
 * Obtém apenas os tipos de interação que permitem agendamento de visita
 */
export function getVisitSchedulingOptions(): { value: number; label: string }[] {
  return Object.values(TIPO_INTERACAO_CONFIG)
    .filter(config => config.allowVisitScheduling)
    .map(config => ({ value: config.value, label: config.label }));
}