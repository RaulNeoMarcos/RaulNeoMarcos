// lead.model.ts

import { InteracaoLeadDTO } from './interacao-lead.model';

// ==================== DTO PRINCIPAL ====================

/**
 * DTO principal para Lead
 */
export interface LeadDTO {
  id: string;
  
  // Mensagem do lead
  mensagem?: string;
  
  // Tipo de interesse
  tipoInteresse: TipoInteresseLeadEnum;
  
  // Orçamento
  orcamentoMinimo?: number;
  orcamentoMaximo?: number;
  
  // Status
  status: StatusLeadEnum;
  
  // Datas
  dataContato: Date;
  dataUltimoContato?: Date;
  
  // Relacionamentos
  imovelId?: string;
  corretorResponsavelId?: string;
  usuarioId: string;
  
  // Dados do usuário (para exibição)
  usuarioNome?: string;
  usuarioEmail?: string;
  usuarioTelefone?: string;
  usuarioFotoPerfilUrl?: string;
  
  // Dados do imóvel (para exibição)
  imovelTitulo?: string;
  imovelReferencia?: string;
  imovelCidade?: string;
  imovelEstado?: string;
  imovelPrecoVenda?: number;
  imovelPrecoAluguel?: number;
  
  // Dados do corretor responsável (para exibição)
  corretorResponsavelNome?: string;
  corretorResponsavelEmail?: string;
  corretorResponsavelTelefone?: string;
  corretorResponsavelFotoUrl?: string;
  
  // Estatísticas
  totalInteracoes: number;
  ultimaInteracao?: Date;
  
  // Propriedades computadas
  orcamentoMinimoFormatado: string;
  orcamentoMaximoFormatado: string;
  faixaOrcamento: string;
  dataContatoFormatada: string;
  dataContatoRelativa: string;
  dataUltimoContatoFormatada: string;
  dataUltimoContatoRelativa: string;
  tipoInteresseTexto: string;
  tipoInteresseCssClass: string;
  statusTexto: string;
  statusCssClass: string;
  statusIcone: string;
  isNovo: boolean;
  isEmAndamento: boolean;
  isQualificado: boolean;
  isConvertido: boolean;
  isPerdido: boolean;
  isInativo: boolean;
  temOrcamento: boolean;
  temImovelAssociado: boolean;
  temCorretorResponsavel: boolean;
  temMensagem: boolean;
  teveInteracoes: boolean;
  resumoLead: string;
}

// ==================== DTOs PARA CRIAÇÃO E ATUALIZAÇÃO ====================

/**
 * DTO para criar um novo lead
 */
export interface CreateLeadDTO {
  mensagem?: string;
  tipoInteresse: TipoInteresseLeadEnum;
  orcamentoMinimo?: number;
  orcamentoMaximo?: number;
  imovelId?: string;
  usuarioId: string;
}

/**
 * DTO para atualizar um lead existente
 */
export interface UpdateLeadDTO {
  id: string;
  mensagem?: string;
  tipoInteresse?: TipoInteresseLeadEnum;
  orcamentoMinimo?: number;
  orcamentoMaximo?: number;
  status?: StatusLeadEnum;
  imovelId?: string;
  corretorResponsavelId?: string;
}

/**
 * DTO para atualizar o status do lead
 */
export interface UpdateLeadStatusDTO {
  leadId: string;
  status: StatusLeadEnum;
  observacao?: string;
}

/**
 * DTO para atribuir um corretor responsável ao lead
 */
export interface AtribuirCorretorLeadDTO {
  leadId: string;
  corretorId: string;
  observacao?: string;
}

// ==================== DTOs PARA LISTAGEM ====================

/**
 * DTO para listagem resumida de leads (cards, tabelas)
 */
export interface LeadResumoDTO {
  id: string;
  usuarioNome?: string;
  usuarioEmail?: string;
  usuarioTelefone?: string;
  tipoInteresse: TipoInteresseLeadEnum;
  status: StatusLeadEnum;
  dataContato: Date;
  dataUltimoContato?: Date;
  imovelTitulo?: string;
  corretorResponsavelNome?: string;
  totalInteracoes: number;
  
  // Propriedades computadas
  dataContatoFormatada: string;
  dataContatoRelativa: string;
  statusCssClass: string;
  statusTexto: string;
  tipoInteresseTexto: string;
}

// ==================== DTOs PARA DASHBOARD ====================

/**
 * DTO para dashboard de leads
 */
export interface LeadDashboardDTO {
  totalLeads: number;
  leadsNovos: number;
  leadsEmAndamento: number;
  leadsQualificados: number;
  leadsConvertidos: number;
  leadsPerdidos: number;
  leadsInativos: number;
  leadsCompra: number;
  leadsAluguel: number;
  leadsAmbos: number;
  taxaConversaoFormatada: string;
  leadsUltimos7Dias: number;
  leadsUltimos30Dias: number;
  leadsSemInteracao: number;
  leadsPorStatus: Record<string, number>;
  leadsPorTipoInteresse: Record<string, number>;
  leadsPorCorretor: Record<string, number>;
  leadsPorMes: Record<string, number>;
  leadsRecentes: LeadResumoDTO[];
  leadsPrioritarios: LeadResumoDTO[];
}

// ==================== DTOs PARA FILTROS ====================

/**
 * DTO para filtros de busca de leads
 */
export interface LeadFiltroDTO {
  buscaTexto?: string;
  tipoInteresse?: TipoInteresseLeadEnum;
  status?: StatusLeadEnum;
  imovelId?: string;
  corretorResponsavelId?: string;
  orcamentoMinimo?: number;
  orcamentoMaximo?: number;
  dataContatoInicio?: Date;
  dataContatoFim?: Date;
  dataUltimoContatoInicio?: Date;
  dataUltimoContatoFim?: Date;
  apenasSemInteracao?: boolean;
  apenasSemCorretor?: boolean;
  minimoInteracoes?: number;
  orderBy?: string;
  orderDescending?: boolean;
  page?: number;
  pageSize?: number;
}

/**
 * DTO para resposta paginada de leads
 */
export interface LeadPaginadaDTO {
  items: LeadResumoDTO[];
  totalItems: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  dashboard?: LeadDashboardDTO;
}

// ==================== DTOs PARA DETALHES ====================

/**
 * DTO para detalhes completos do lead (com interações)
 */
export interface LeadDetalheDTO extends LeadDTO {
  interacoes: InteracaoLeadDTO[];
}

// ==================== FUNÇÕES AUXILIARES ====================

/**
 * Formata o valor do orçamento para moeda brasileira
 */
export function formatarOrcamento(valor?: number): string {
  if (!valor) return 'Não informado';
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

/**
 * Obtém a faixa de orçamento formatada
 */
export function obterFaixaOrcamento(minimo?: number, maximo?: number): string {
  if (!minimo && !maximo) return 'Não informado';
  if (minimo && maximo) return `${formatarOrcamento(minimo)} - ${formatarOrcamento(maximo)}`;
  if (minimo) return `A partir de ${formatarOrcamento(minimo)}`;
  return `Até ${formatarOrcamento(maximo)}`;
}

/**
 * Formata a data de contato
 */
export function formatarDataContato(data: Date): string {
  return new Date(data).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Obtém data relativa (Hoje, Ontem, X dias atrás)
 */
export function obterDataRelativaLead(data: Date): string {
  const hoje = new Date();
  const dataLead = new Date(data);
  const diffDias = Math.floor((hoje.getTime() - dataLead.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDias === 0) return 'Hoje';
  if (diffDias === 1) return 'Ontem';
  if (diffDias < 7) return `${diffDias} dias atrás`;
  if (diffDias < 30) return `${Math.floor(diffDias / 7)} semanas atrás`;
  if (diffDias < 365) return `${Math.floor(diffDias / 30)} meses atrás`;
  return `${Math.floor(diffDias / 365)} anos atrás`;
}

/**
 * Obtém o texto do tipo de interesse
 */
export function getTipoInteresseTexto(tipo: TipoInteresseLeadEnum): string {
  const tipoMap: Record<TipoInteresseLeadEnum, string> = {
    [TipoInteresseLeadEnum.Compra]: 'Compra',
    [TipoInteresseLeadEnum.Aluguel]: 'Aluguel',
    [TipoInteresseLeadEnum.Ambos]: 'Compra e Aluguel'
  };
  return tipoMap[tipo] || 'Não especificado';
}

/**
 * Obtém a classe CSS para o tipo de interesse
 */
export function getTipoInteresseCssClass(tipo: TipoInteresseLeadEnum): string {
  const classMap: Record<TipoInteresseLeadEnum, string> = {
    [TipoInteresseLeadEnum.Compra]: 'badge-success',
    [TipoInteresseLeadEnum.Aluguel]: 'badge-info',
    [TipoInteresseLeadEnum.Ambos]: 'badge-primary'
  };
  return classMap[tipo] || 'badge-secondary';
}

/**
 * Obtém o texto do status do lead
 */
export function getStatusLeadTexto(status: StatusLeadEnum): string {
  const statusMap: Record<StatusLeadEnum, string> = {
    [StatusLeadEnum.Novo]: 'Novo',
    [StatusLeadEnum.EmAndamento]: 'Em Andamento',
    [StatusLeadEnum.Qualificado]: 'Qualificado',
    [StatusLeadEnum.Convertido]: 'Convertido ✓',
    [StatusLeadEnum.Perdido]: 'Perdido ✗',
    [StatusLeadEnum.Inativo]: 'Inativo'
  };
  return statusMap[status] || 'Desconhecido';
}

/**
 * Obtém a classe CSS para o status do lead
 */
export function getStatusLeadCssClass(status: StatusLeadEnum): string {
  const classMap: Record<StatusLeadEnum, string> = {
    [StatusLeadEnum.Novo]: 'badge-primary',
    [StatusLeadEnum.EmAndamento]: 'badge-info',
    [StatusLeadEnum.Qualificado]: 'badge-success',
    [StatusLeadEnum.Convertido]: 'badge-success',
    [StatusLeadEnum.Perdido]: 'badge-danger',
    [StatusLeadEnum.Inativo]: 'badge-secondary'
  };
  return classMap[status] || 'badge-secondary';
}

/**
 * Obtém o ícone para o status do lead
 */
export function getStatusLeadIcone(status: StatusLeadEnum): string {
  const iconMap: Record<StatusLeadEnum, string> = {
    [StatusLeadEnum.Novo]: 'fas fa-star',
    [StatusLeadEnum.EmAndamento]: 'fas fa-sync-alt',
    [StatusLeadEnum.Qualificado]: 'fas fa-check-circle',
    [StatusLeadEnum.Convertido]: 'fas fa-trophy',
    [StatusLeadEnum.Perdido]: 'fas fa-times-circle',
    [StatusLeadEnum.Inativo]: 'fas fa-ban'
  };
  return iconMap[status] || 'fas fa-question-circle';
}

// ==================== ENUMS ====================

/**
 * Enum para Tipo de Interesse do Lead (backup - pode ser importado de outro arquivo)
 */
export enum TipoInteresseLeadEnum {
  Compra = 0,
  Aluguel = 1,
  Ambos = 2
}

/**
 * Enum para Status do Lead (backup - pode ser importado de outro arquivo)
 */
export enum StatusLeadEnum {
  Novo = 0,
  EmAndamento = 1,
  Qualificado = 2,
  Convertido = 3,
  Perdido = 4,
  Inativo = 5
}

// ==================== FUNÇÕES DE MAPEAMENTO ====================

/**
 * Converte CreateLeadDTO para o formato esperado pela API
 */
export function toCreateLeadRequest(dto: CreateLeadDTO): any {
  return {
    mensagem: dto.mensagem,
    tipoInteresse: dto.tipoInteresse,
    orcamentoMinimo: dto.orcamentoMinimo,
    orcamentoMaximo: dto.orcamentoMaximo,
    imovelId: dto.imovelId,
    usuarioId: dto.usuarioId
  };
}

/**
 * Converte UpdateLeadDTO para o formato esperado pela API
 */
export function toUpdateLeadRequest(dto: UpdateLeadDTO): any {
  return {
    id: dto.id,
    mensagem: dto.mensagem,
    tipoInteresse: dto.tipoInteresse,
    orcamentoMinimo: dto.orcamentoMinimo,
    orcamentoMaximo: dto.orcamentoMaximo,
    status: dto.status,
    imovelId: dto.imovelId,
    corretorResponsavelId: dto.corretorResponsavelId
  };
}

/**
 * Converte UpdateLeadStatusDTO para o formato esperado pela API
 */
export function toUpdateLeadStatusRequest(dto: UpdateLeadStatusDTO): any {
  return {
    leadId: dto.leadId,
    status: dto.status,
    observacao: dto.observacao
  };
}

/**
 * Converte AtribuirCorretorLeadDTO para o formato esperado pela API
 */
export function toAtribuirCorretorRequest(dto: AtribuirCorretorLeadDTO): any {
  return {
    leadId: dto.leadId,
    corretorId: dto.corretorId,
    observacao: dto.observacao
  };
}