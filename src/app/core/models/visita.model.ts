// visita.model.ts

import { EnderecoDTO } from './endereco.model';

// ==================== DTO PRINCIPAL ====================

/**
 * DTO principal para Visita
 */
export interface VisitaDTO {
  id: string;
  
  // Relacionamentos
  imovelId: string;
  leadId: string;
  corretorId: string;
  demonstradorId?: string;
  
  // Dados do imóvel (para exibição)
  imovelTitulo?: string;
  imovelEndereco?: string;
  imovelCidade?: string;
  imovelEstado?: string;
  imovelFotoCapaUrl?: string;
  
  // Dados do lead (para exibição)
  leadNome?: string;
  leadEmail?: string;
  leadTelefone?: string;
  
  // Dados do corretor (para exibição)
  corretorNome?: string;
  corretorEmail?: string;
  corretorTelefone?: string;
  corretorFotoUrl?: string;
  
  // Dados do demonstrador (para exibição)
  demonstradorNome?: string;
  demonstradorEmail?: string;
  demonstradorTelefone?: string;
  
  // Datas
  dataHoraInicio: Date;
  dataHoraFim: Date;
  dataAgendamento: Date;
  confirmadaEm?: Date;
  canceladaEm?: Date;
  
  // Status e resultados
  status: StatusVisitaEnum;
  motivoCancelamento?: MotivoCancelamentoEnum;
  resultadoVisita?: ResultadoVisitaEnum;
  compareceu?: boolean;
  
  // Observações
  observacoes?: string;
  pontoEncontro?: string;
  observacoesAgendamento?: string;
  observacoesResultado?: string;
  
  // Endereço
  endereco: EnderecoDTO;
  
  // Estatísticas
  totalReagendamentos?: number;
  
  // Propriedades computadas
  dataHoraInicioFormatada: string;
  dataHoraFimFormatada: string;
  dataAgendamentoFormatada: string;
  dataConfirmacaoFormatada: string;
  dataCancelamentoFormatada: string;
  dataHoraInicioRelativa: string;
  duracaoMinutos: number;
  duracaoTexto: string;
  statusTexto: string;
  statusCssClass: string;
  statusIcone: string;
  motivoCancelamentoTexto: string;
  resultadoVisitaTexto: string;
  resultadoVisitaCssClass: string;
  isAgendado: boolean;
  isConfirmado: boolean;
  isCancelado: boolean;
  isRealizado: boolean;
  isPendenteConfirmacao: boolean;
  podeConfirmar: boolean;
  podeCancelar: boolean;
  podeReagendar: boolean;
  podeRegistrarResultado: boolean;
  estaNoPassado: boolean;
  estaNoFuturo: boolean;
  enderecoCompleto: string;
}

// ==================== DTOs PARA CRIAÇÃO E ATUALIZAÇÃO ====================

/**
 * DTO para criar uma nova visita
 */
export interface CreateVisitaDTO {
  imovelId: string;
  leadId: string;
  corretorId: string;
  demonstradorId?: string;
  dataHoraInicio: Date;
  dataHoraFim: Date;
  pontoEncontro?: string;
  observacoesAgendamento?: string;
  observacoes?: string;
  endereco: EnderecoDTO;
}

/**
 * DTO para atualizar uma visita existente
 */
export interface UpdateVisitaDTO {
  id: string;
  dataHoraInicio?: Date;
  dataHoraFim?: Date;
  pontoEncontro?: string;
  observacoesAgendamento?: string;
  observacoes?: string;
  endereco?: EnderecoDTO;
}

/**
 * DTO para atualizar o status da visita
 */
export interface UpdateVisitaStatusDTO {
  visitaId: string;
  status: StatusVisitaEnum;
  motivoCancelamento?: MotivoCancelamentoEnum;
  observacoes?: string;
}

/**
 * DTO para confirmar uma visita
 */
export interface ConfirmarVisitaDTO {
  visitaId: string;
  observacoes?: string;
}

/**
 * DTO para cancelar uma visita
 */
export interface CancelarVisitaDTO {
  visitaId: string;
  motivoCancelamento: MotivoCancelamentoEnum;
  observacoes?: string;
}

/**
 * DTO para reagendar uma visita
 */
export interface ReagendarVisitaDTO {
  visitaId: string;
  novaDataHoraInicio: Date;
  novaDataHoraFim: Date;
  motivo?: string;
}

/**
 * DTO para registrar o resultado de uma visita
 */
export interface RegistrarResultadoVisitaDTO {
  visitaId: string;
  resultadoVisita: ResultadoVisitaEnum;
  compareceu: boolean;
  observacoesResultado?: string;
}

// ==================== DTOs PARA LISTAGEM ====================

/**
 * DTO para listagem resumida de visitas (cards, agenda)
 */
export interface VisitaResumoDTO {
  id: string;
  imovelId: string;
  imovelTitulo?: string;
  imovelEnderecoCurto?: string;
  leadNome?: string;
  leadTelefone?: string;
  corretorNome?: string;
  dataHoraInicio: Date;
  dataHoraFim: Date;
  status: StatusVisitaEnum;
  compareceu?: boolean;
  
  // Propriedades computadas
  dataHoraInicioFormatada: string;
  dataHoraInicioRelativa: string;
  horarioInicio: string;
  statusTexto: string;
  statusCssClass: string;
  statusIcone: string;
  isAgendado: boolean;
  isConfirmado: boolean;
  isCancelado: boolean;
  isRealizado: boolean;
  duracaoMinutos: number;
}

// ==================== DTOs PARA AGENDA ====================

/**
 * DTO para visualização em agenda (calendário)
 */
export interface VisitaAgendaDTO {
  id: string;
  title: string;
  start: Date;
  end: Date;
  backgroundColor: string;
  borderColor: string;
  textColor: string;
  extendedProps: {
    imovelId: string;
    imovelTitulo: string;
    leadNome: string;
    leadTelefone: string;
    corretorNome: string;
    status: StatusVisitaEnum;
    statusTexto: string;
    endereco: string;
  };
}

/**
 * DTO para filtros de agenda
 */
export interface AgendaFiltroDTO {
  dataInicio: Date;
  dataFim: Date;
  imobiliariaId?: string;
  corretorId?: string;
  status?: StatusVisitaEnum[];
}

// ==================== DTOs PARA DASHBOARD ====================

/**
 * DTO para dashboard de visitas
 */
export interface VisitaDashboardDTO {
  totalVisitas: number;
  visitasAgendadas: number;
  visitasConfirmadas: number;
  visitasRealizadas: number;
  visitasCanceladas: number;
  
  visitasHoje: number;
  visitasSemana: number;
  visitasMes: number;
  
  taxaConfirmacao: number;
  taxaRealizacao: number;
  taxaCancelamento: number;
  
  visitasPorCorretor: Record<string, number>;
  visitasPorImovel: Record<string, number>;
  visitasPorStatus: Record<string, number>;
  visitasPorDia: Record<string, number>;
  
  proximasVisitas: VisitaResumoDTO[];
  visitasRecentes: VisitaResumoDTO[];
}

// ==================== DTOs PARA FILTROS ====================

/**
 * DTO para filtros de busca de visitas
 */
export interface VisitaFiltroDTO {
  imovelId?: string;
  leadId?: string;
  corretorId?: string;
  demonstradorId?: string;
  imobiliariaId?: string;
  status?: StatusVisitaEnum;
  dataInicio?: Date;
  dataFim?: Date;
  dataAgendamentoInicio?: Date;
  dataAgendamentoFim?: Date;
  apenasPendentes?: boolean;
  apenasConfirmadas?: boolean;
  apenasHoje?: boolean;
  apenasSemana?: boolean;
  buscaTexto?: string;
  orderBy?: string;
  orderDescending?: boolean;
  page?: number;
  pageSize?: number;
}

/**
 * DTO para resposta paginada de visitas
 */
export interface VisitaPaginadaDTO {
  items: VisitaResumoDTO[];
  totalItems: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  dashboard?: VisitaDashboardDTO;
}

// ==================== FUNÇÕES AUXILIARES ====================

/**
 * Formata a data e hora para exibição
 */
export function formatarDataHoraVisita(data: Date): string {
  return new Date(data).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Formata apenas o horário
 */
export function formatarHorario(data: Date): string {
  return new Date(data).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Obtém data relativa (Hoje, Amanhã, etc.)
 */
export function obterDataRelativaVisita(data: Date): string {
  const hoje = new Date();
  const dataVisita = new Date(data);
  
  // Resetar horas para comparar apenas datas
  hoje.setHours(0, 0, 0, 0);
  dataVisita.setHours(0, 0, 0, 0);
  
  const diffDias = Math.floor((dataVisita.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDias === 0) return 'Hoje';
  if (diffDias === 1) return 'Amanhã';
  if (diffDias === -1) return 'Ontem';
  if (diffDias < 0) return `${Math.abs(diffDias)} dias atrás`;
  return `Em ${diffDias} dias`;
}

/**
 * Calcula a duração em minutos
 */
export function calcularDuracaoMinutos(inicio: Date, fim: Date): number {
  return Math.round((new Date(fim).getTime() - new Date(inicio).getTime()) / (1000 * 60));
}

/**
 * Formata a duração para texto
 */
export function formatarDuracao(minutos: number): string {
  if (minutos < 60) return `${minutos} min`;
  const horas = Math.floor(minutos / 60);
  const mins = minutos % 60;
  return mins > 0 ? `${horas}h ${mins}min` : `${horas}h`;
}

/**
 * Obtém o texto do status da visita
 */
export function getStatusVisitaTexto(status: StatusVisitaEnum): string {
  const statusMap: Record<StatusVisitaEnum, string> = {
    [StatusVisitaEnum.Agendado]: 'Agendado ⏳',
    [StatusVisitaEnum.Confirmado]: 'Confirmado ✓',
    [StatusVisitaEnum.Cancelado]: 'Cancelado ✗',
    [StatusVisitaEnum.Realizado]: 'Realizado ✓'
  };
  return statusMap[status] || 'Desconhecido';
}

/**
 * Obtém a classe CSS para o status da visita
 */
export function getStatusVisitaCssClass(status: StatusVisitaEnum): string {
  const classMap: Record<StatusVisitaEnum, string> = {
    [StatusVisitaEnum.Agendado]: 'badge-warning',
    [StatusVisitaEnum.Confirmado]: 'badge-success',
    [StatusVisitaEnum.Cancelado]: 'badge-danger',
    [StatusVisitaEnum.Realizado]: 'badge-info'
  };
  return classMap[status] || 'badge-secondary';
}

/**
 * Obtém o ícone para o status da visita
 */
export function getStatusVisitaIcone(status: StatusVisitaEnum): string {
  const iconMap: Record<StatusVisitaEnum, string> = {
    [StatusVisitaEnum.Agendado]: 'fas fa-calendar',
    [StatusVisitaEnum.Confirmado]: 'fas fa-check-circle',
    [StatusVisitaEnum.Cancelado]: 'fas fa-times-circle',
    [StatusVisitaEnum.Realizado]: 'fas fa-home'
  };
  return iconMap[status] || 'fas fa-question-circle';
}

/**
 * Obtém o texto do motivo de cancelamento
 */
export function getMotivoCancelamentoTexto(motivo: MotivoCancelamentoEnum): string {
  const motivoMap: Record<MotivoCancelamentoEnum, string> = {
    [MotivoCancelamentoEnum.ClienteDesistiu]: 'Cliente desistiu',
    [MotivoCancelamentoEnum.ClienteNãoCompareceu]: 'Cliente não compareceu',
    [MotivoCancelamentoEnum.ImóvelIndisponível]: 'Imóvel indisponível',
    [MotivoCancelamentoEnum.ConflitoHorário]: 'Conflito de horário',
    [MotivoCancelamentoEnum.Outro]: 'Outro motivo'
  };
  return motivoMap[motivo] || 'Motivo não especificado';
}

/**
 * Obtém o texto do resultado da visita
 */
export function getResultadoVisitaTexto(resultado: ResultadoVisitaEnum): string {
  const resultadoMap: Record<ResultadoVisitaEnum, string> = {
    [ResultadoVisitaEnum.Interessado]: 'Interessado',
    [ResultadoVisitaEnum.PropostaRealizada]: 'Proposta realizada',
    [ResultadoVisitaEnum.NãoInteressado]: 'Não interessado',
    [ResultadoVisitaEnum.AguardandoRetorno]: 'Aguardando retorno',
    [ResultadoVisitaEnum.VisitaReagendada]: 'Visita reagendada'
  };
  return resultadoMap[resultado] || 'Não informado';
}

/**
 * Verifica se a visita pode ser confirmada
 */
export function podeConfirmarVisita(status: StatusVisitaEnum, dataInicio: Date): boolean {
  return status === StatusVisitaEnum.Agendado && new Date(dataInicio) > new Date();
}

/**
 * Verifica se a visita pode ser cancelada
 */
export function podeCancelarVisita(status: StatusVisitaEnum, dataInicio: Date): boolean {
  return (status === StatusVisitaEnum.Agendado || status === StatusVisitaEnum.Confirmado) 
    && new Date(dataInicio) > new Date();
}

/**
 * Verifica se a visita pode ser reagendada
 */
export function podeReagendarVisita(status: StatusVisitaEnum, dataInicio: Date): boolean {
  return (status === StatusVisitaEnum.Agendado || status === StatusVisitaEnum.Confirmado) 
    && new Date(dataInicio) > new Date();
}

/**
 * Verifica se pode registrar o resultado
 */
export function podeRegistrarResultado(status: StatusVisitaEnum, dataInicio: Date): boolean {
  return status === StatusVisitaEnum.Confirmado && new Date(dataInicio) <= new Date();
}

/**
 * Converte CreateVisitaDTO para o formato esperado pela API
 */
export function toCreateVisitaRequest(dto: CreateVisitaDTO): any {
  return {
    imovelId: dto.imovelId,
    leadId: dto.leadId,
    corretorId: dto.corretorId,
    demonstradorId: dto.demonstradorId,
    dataHoraInicio: dto.dataHoraInicio,
    dataHoraFim: dto.dataHoraFim,
    pontoEncontro: dto.pontoEncontro,
    observacoesAgendamento: dto.observacoesAgendamento,
    observacoes: dto.observacoes,
    endereco: dto.endereco
  };
}

/**
 * Converte VisitaDTO para formato de agenda (FullCalendar)
 */
export function toVisitaAgendaDTO(visita: VisitaDTO): VisitaAgendaDTO {
  const statusColors: Record<StatusVisitaEnum, { bg: string; border: string; text: string }> = {
    [StatusVisitaEnum.Agendado]: { bg: '#ffc107', border: '#ffc107', text: '#000' },
    [StatusVisitaEnum.Confirmado]: { bg: '#28a745', border: '#28a745', text: '#fff' },
    [StatusVisitaEnum.Cancelado]: { bg: '#dc3545', border: '#dc3545', text: '#fff' },
    [StatusVisitaEnum.Realizado]: { bg: '#17a2b8', border: '#17a2b8', text: '#fff' }
  };
  
  const colors = statusColors[visita.status];
  
  return {
    id: visita.id,
    title: `${visita.imovelTitulo} - ${visita.leadNome}`,
    start: visita.dataHoraInicio,
    end: visita.dataHoraFim,
    backgroundColor: colors.bg,
    borderColor: colors.border,
    textColor: colors.text,
    extendedProps: {
      imovelId: visita.imovelId,
      imovelTitulo: visita.imovelTitulo || '',
      leadNome: visita.leadNome || '',
      leadTelefone: visita.leadTelefone || '',
      corretorNome: visita.corretorNome || '',
      status: visita.status,
      statusTexto: visita.statusTexto,
      endereco: visita.enderecoCompleto
    }
  };
}

// ==================== ENUMS ====================

/**
 * Enum para Status da Visita (backup - pode ser importado de outro arquivo)
 */
export enum StatusVisitaEnum {
  Agendado = 0,
  Confirmado = 1,
  Cancelado = 2,
  Realizado = 3
}

/**
 * Enum para Motivo de Cancelamento (backup - pode ser importado de outro arquivo)
 */
export enum MotivoCancelamentoEnum {
  ClienteDesistiu = 1,
  ClienteNaoCompareceu = 2,
  ImovelIndisponivel = 3,
  ConflitoHorario = 4,
  Outro = 99
}

/**
 * Enum para Resultado da Visita (backup - pode ser importado de outro arquivo)
 */
export enum ResultadoVisitaEnum {
  Interessado = 1,
  PropostaRealizada = 2,
  NaoInteressado = 3,
  AguardandoRetorno = 4,
  VisitaReagendada = 5
}