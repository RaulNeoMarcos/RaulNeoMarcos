// proposta.model.ts

import { ContrapropostaDTO } from './contraproposta.model';

// ==================== DTO PRINCIPAL ====================

/**
 * DTO principal para Proposta
 */
export interface PropostaDTO {
  id: string;
  
  // Relacionamentos
  imovelId: string;
  usuarioId: string;
  corretorResponsavelId?: string;
  
  // Dados do imóvel (para exibição)
  imovelTitulo?: string;
  imovelReferencia?: string;
  imovelCidade?: string;
  imovelEstado?: string;
  imovelPrecoVenda?: number;
  imovelPrecoAluguel?: number;
  imovelTipo?: TipoImovelEnum;
  
  // Dados do usuário (para exibição)
  usuarioNome?: string;
  usuarioEmail?: string;
  usuarioTelefone?: string;
  
  // Dados do corretor responsável (para exibição)
  corretorResponsavelNome?: string;
  corretorResponsavelEmail?: string;
  corretorResponsavelTelefone?: string;
  
  // Dados da proposta
  valorOferta: number;
  tipoProposta: TipoPropostaEnum;
  status: StatusPropostaEnum;
  mensagem?: string;
  dataProposta: Date;
  dataResposta?: Date;
  
  // Estatísticas
  totalContrapropostas: number;
  ultimaContraproposta?: ContrapropostaDTO;
  
  // Propriedades computadas
  valorOfertaFormatado: string;
  dataPropostaFormatada: string;
  dataPropostaRelativa: string;
  dataRespostaFormatada: string;
  tipoPropostaTexto: string;
  tipoPropostaCssClass: string;
  statusTexto: string;
  statusCssClass: string;
  statusIcone: string;
  isPendente: boolean;
  isAceita: boolean;
  isRecusada: boolean;
  isContraproposta: boolean;
  isExpirada: boolean;
  isCancelada: boolean;
  isCompra: boolean;
  isAluguel: boolean;
  temMensagem: boolean;
  temContrapropostas: boolean;
  podeResponder: boolean;
  diferencaValorFormatada?: string;
  diferencaPercentual?: string;
}

// ==================== DTOs PARA CRIAÇÃO E ATUALIZAÇÃO ====================

/**
 * DTO para criar uma nova proposta
 */
export interface CreatePropostaDTO {
  imovelId: string;
  usuarioId: string;
  valorOferta: number;
  tipoProposta: TipoPropostaEnum;
  mensagem?: string;
}

/**
 * DTO para atualizar uma proposta existente
 */
export interface UpdatePropostaDTO {
  id: string;
  valorOferta?: number;
  mensagem?: string;
}

/**
 * DTO para responder uma proposta (aceitar/recusar)
 */
export interface ResponderPropostaDTO {
  propostaId: string;
  status: StatusPropostaEnum; // Aceita ou Recusada
  observacao?: string;
}

/**
 * DTO para cancelar uma proposta
 */
export interface CancelarPropostaDTO {
  propostaId: string;
  motivoCancelamento?: string;
}

// ==================== DTOs PARA LISTAGEM ====================

/**
 * DTO para listagem resumida de propostas (cards, tabelas)
 */
export interface PropostaResumoDTO {
  id: string;
  imovelId: string;
  imovelTitulo?: string;
  imovelCidade?: string;
  imovelEstado?: string;
  usuarioNome?: string;
  valorOferta: number;
  tipoProposta: TipoPropostaEnum;
  status: StatusPropostaEnum;
  dataProposta: Date;
  totalContrapropostas: number;
  
  // Propriedades computadas
  valorOfertaFormatado: string;
  dataPropostaFormatada: string;
  dataPropostaRelativa: string;
  statusTexto: string;
  statusCssClass: string;
  tipoPropostaTexto: string;
}

// ==================== DTOs PARA DASHBOARD ====================

/**
 * DTO para dashboard de propostas
 */
export interface PropostaDashboardDTO {
  totalPropostas: number;
  propostasPendentes: number;
  propostasAceitas: number;
  propostasRecusadas: number;
  propostasContraproposta: number;
  propostasExpiradas: number;
  propostasCanceladas: number;
  propostasCompra: number;
  propostasAluguel: number;
  valorTotalPropostas: number;
  valorMedioPropostas: number;
  valorTotalAceitas: number;
  taxaAceitacaoFormatada: string;
  propostasUltimos7Dias: number;
  propostasUltimos30Dias: number;
  propostasPorStatus: Record<string, number>;
  propostasPorMes: Record<string, number>;
  propostasPorImovel: Record<string, number>;
  propostasRecentes: PropostaResumoDTO[];
}

// ==================== DTOs PARA FILTROS ====================

/**
 * DTO para filtros de busca de propostas
 */
export interface PropostaFiltroDTO {
  imovelId?: string;
  usuarioId?: string;
  corretorResponsavelId?: string;
  tipoProposta?: TipoPropostaEnum;
  status?: StatusPropostaEnum;
  valorMinimo?: number;
  valorMaximo?: number;
  dataPropostaInicio?: Date;
  dataPropostaFim?: Date;
  dataRespostaInicio?: Date;
  dataRespostaFim?: Date;
  apenasPendentes?: boolean;
  apenasComContrapropostas?: boolean;
  buscaTexto?: string;
  orderBy?: string;
  orderDescending?: boolean;
  page?: number;
  pageSize?: number;
}

/**
 * DTO para resposta paginada de propostas
 */
export interface PropostaPaginadaDTO {
  items: PropostaResumoDTO[];
  totalItems: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  dashboard?: PropostaDashboardDTO;
}

// ==================== DTOs PARA HISTÓRICO ====================

/**
 * DTO para histórico de propostas de um imóvel
 */
export interface HistoricoPropostasImovelDTO {
  imovelId: string;
  imovelTitulo?: string;
  imovelPrecoVenda?: number;
  imovelPrecoAluguel?: number;
  propostas: PropostaDTO[];
  totalPropostas: number;
  propostasAceitas: number;
  propostasPendentes: number;
  melhorOferta?: number;
  menorOferta?: number;
}

// ==================== FUNÇÕES AUXILIARES ====================

/**
 * Formata o valor da oferta para moeda brasileira
 */
export function formatarValorOferta(valor: number): string {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

/**
 * Formata a data da proposta
 */
export function formatarDataProposta(data: Date): string {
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
export function obterDataRelativaProposta(data: Date): string {
  const hoje = new Date();
  const dataProposta = new Date(data);
  const diffDias = Math.floor((hoje.getTime() - dataProposta.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDias === 0) return 'Hoje';
  if (diffDias === 1) return 'Ontem';
  if (diffDias < 7) return `${diffDias} dias atrás`;
  if (diffDias < 30) return `${Math.floor(diffDias / 7)} semanas atrás`;
  if (diffDias < 365) return `${Math.floor(diffDias / 30)} meses atrás`;
  return `${Math.floor(diffDias / 365)} anos atrás`;
}

/**
 * Obtém o texto do tipo de proposta
 */
export function getTipoPropostaTexto(tipo: TipoPropostaEnum): string {
  return tipo === TipoPropostaEnum.Compra ? 'Compra' : 'Aluguel';
}

/**
 * Obtém a classe CSS para o tipo de proposta
 */
export function getTipoPropostaCssClass(tipo: TipoPropostaEnum): string {
  return tipo === TipoPropostaEnum.Compra ? 'badge-success' : 'badge-info';
}

/**
 * Obtém o texto do status da proposta
 */
export function getStatusPropostaTexto(status: StatusPropostaEnum): string {
  const statusMap: Record<StatusPropostaEnum, string> = {
    [StatusPropostaEnum.Pendente]: 'Pendente ⏳',
    [StatusPropostaEnum.Aceita]: 'Aceita ✓',
    [StatusPropostaEnum.Recusada]: 'Recusada ✗',
    [StatusPropostaEnum.Contraproposta]: 'Contraproposta Enviada 🔄',
    [StatusPropostaEnum.Expirada]: 'Expirada ⏰',
    [StatusPropostaEnum.Cancelada]: 'Cancelada'
  };
  return statusMap[status] || 'Desconhecido';
}

/**
 * Obtém a classe CSS para o status da proposta
 */
export function getStatusPropostaCssClass(status: StatusPropostaEnum): string {
  const classMap: Record<StatusPropostaEnum, string> = {
    [StatusPropostaEnum.Pendente]: 'badge-warning',
    [StatusPropostaEnum.Aceita]: 'badge-success',
    [StatusPropostaEnum.Recusada]: 'badge-danger',
    [StatusPropostaEnum.Contraproposta]: 'badge-info',
    [StatusPropostaEnum.Expirada]: 'badge-secondary',
    [StatusPropostaEnum.Cancelada]: 'badge-dark'
  };
  return classMap[status] || 'badge-secondary';
}

/**
 * Obtém o ícone para o status da proposta
 */
export function getStatusPropostaIcone(status: StatusPropostaEnum): string {
  const iconMap: Record<StatusPropostaEnum, string> = {
    [StatusPropostaEnum.Pendente]: 'fas fa-clock',
    [StatusPropostaEnum.Aceita]: 'fas fa-check-circle',
    [StatusPropostaEnum.Recusada]: 'fas fa-times-circle',
    [StatusPropostaEnum.Contraproposta]: 'fas fa-exchange-alt',
    [StatusPropostaEnum.Expirada]: 'fas fa-hourglass-end',
    [StatusPropostaEnum.Cancelada]: 'fas fa-ban'
  };
  return iconMap[status] || 'fas fa-question-circle';
}

/**
 * Calcula a diferença percentual entre a oferta e o valor do imóvel
 */
export function calcularDiferencaPercentual(
  valorOferta: number,
  valorImovel: number | undefined,
  tipoProposta: TipoPropostaEnum
): string | null {
  if (!valorImovel || valorImovel === 0) return null;
  
  const diferenca = valorOferta - valorImovel;
  const percentual = (diferenca / valorImovel) * 100;
  
  return percentual >= 0 ? `+${percentual.toFixed(1)}%` : `${percentual.toFixed(1)}%`;
}

/**
 * Formata a diferença de valor
 */
export function formatarDiferencaValor(
  valorOferta: number,
  valorImovel: number | undefined
): string | null {
  if (!valorImovel) return null;
  
  const diferenca = valorOferta - valorImovel;
  const sinal = diferenca >= 0 ? '+' : '';
  return `${sinal}${formatarValorOferta(Math.abs(diferenca))}`;
}

// ==================== ENUMS ====================

/**
 * Enum para Tipo de Proposta (backup - pode ser importado de outro arquivo)
 */
export enum TipoPropostaEnum {
  Compra = 0,
  Aluguel = 1
}

/**
 * Enum para Status da Proposta (backup - pode ser importado de outro arquivo)
 */
export enum StatusPropostaEnum {
  Pendente = 0,
  Aceita = 1,
  Recusada = 2,
  Contraproposta = 3,
  Expirada = 4,
  Cancelada = 5
}

/**
 * Enum para Tipo de Imóvel (backup - pode ser importado de outro arquivo)
 */
export enum TipoImovelEnum {
  Casa = 0,
  Apartamento = 1,
  Terreno = 2,
  SalaComercial = 3,
  Kitnet = 4,
  Cobertura = 5,
  Loja = 6,
  Galpao = 7,
  PredioComercial = 8,
  Chacara = 9,
  Sitio = 10,
  Flat = 11
}

// ==================== FUNÇÕES DE MAPEAMENTO ====================

/**
 * Converte CreatePropostaDTO para o formato esperado pela API
 */
export function toCreatePropostaRequest(dto: CreatePropostaDTO): any {
  return {
    imovelId: dto.imovelId,
    usuarioId: dto.usuarioId,
    valorOferta: dto.valorOferta,
    tipoProposta: dto.tipoProposta,
    mensagem: dto.mensagem
  };
}

/**
 * Converte ResponderPropostaDTO para o formato esperado pela API
 */
export function toResponderPropostaRequest(dto: ResponderPropostaDTO): any {
  return {
    propostaId: dto.propostaId,
    status: dto.status,
    observacao: dto.observacao
  };
}

/**
 * Converte CancelarPropostaDTO para o formato esperado pela API
 */
export function toCancelarPropostaRequest(dto: CancelarPropostaDTO): any {
  return {
    propostaId: dto.propostaId,
    motivoCancelamento: dto.motivoCancelamento
  };
}