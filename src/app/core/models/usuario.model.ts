// usuario.model.ts

import { CorretorImobiliariaDTO } from './corretor-imobiliaria.model';
import { ImobiliariaDTO } from './imobiliaria.model';
import { LeadResumoDTO } from './lead.model';
import { PropostaResumoDTO } from './proposta.model';
import { VisitaDTO } from './visita.model';

// ==================== DTO PRINCIPAL ====================

/**
 * DTO principal para Usuário
 */
export interface UsuarioDTO {
  id: string;
  
  // Informações básicas
  nome: string;
  email: string;
  role: RoleEnum;
  
  // Dados do corretor
  telefone?: string;
  creci?: string;
  bio?: string;
  fotoPerfilUrl?: string;
  
  // Datas
  dataUltimoAcesso?: Date;
  dataCriacao: Date;
  dataAtualizacao?: Date;
  
  // Relacionamentos
  corretorImobiliarias: CorretorImobiliariaDTO[];
  
  // Estatísticas agregadas
  totalImobiliariasVinculadas: number;
  totalImoveisGerenciados: number;
  totalLeadsAtribuidos: number;
  totalVisitasRealizadas: number;
  totalPropostasEnviadas: number;
  totalPropostasAceitas: number;
  totalFavoritos: number;
  totalAvaliacoes: number;
  notaMediaAvaliacoes: number;
  
  // Propriedades computadas
  roleTexto: string;
  roleCssClass: string;
  roleIcone: string;
  telefoneFormatado: string;
  fotoPerfilUrlCompleta: string;
  dataUltimoAcessoFormatada: string;
  dataUltimoAcessoRelativa: string;
  dataCriacaoFormatada: string;
  isAdmin: boolean;
  isCorretor: boolean;
  isVisitante: boolean;
  temTelefone: boolean;
  temCreci: boolean;
  temBio: boolean;
  temFoto: boolean;
  temImobiliariasVinculadas: boolean;
  nomeIniciais: string;
  resumoCorretor: string;
  taxaConversaoFormatada: string;
  notaMediaFormatada: string;
  notaMediaEstrelas: string;
}

// ==================== DTOs PARA CRIAÇÃO E ATUALIZAÇÃO ====================

/**
 * DTO para criar um novo usuário
 */
export interface CreateUsuarioDTO {
  nome: string;
  email: string;
  senha: string;
  role: RoleEnum;
  telefone?: string;
  creci?: string;
  bio?: string;
  fotoPerfilUrl?: string;
}

/**
 * DTO para atualizar um usuário existente
 */
export interface UpdateUsuarioDTO {
  id: string;
  nome?: string;
  email?: string;
  role?: RoleEnum;
  telefone?: string;
  creci?: string;
  bio?: string;
  fotoPerfilUrl?: string;
}

/**
 * DTO para alterar a senha do usuário
 */
export interface AlterarSenhaUsuarioDTO {
  usuarioId: string;
  senhaAtual: string;
  novaSenha: string;
  confirmarNovaSenha: string;
}

/**
 * DTO para resetar a senha (esqueci minha senha)
 */
export interface ResetarSenhaUsuarioDTO {
  email: string;
  token: string;
  novaSenha: string;
  confirmarNovaSenha: string;
}

/**
 * DTO para solicitar reset de senha
 */
export interface SolicitarResetSenhaDTO {
  email: string;
}

// ==================== DTOs PARA LOGIN ====================

/**
 * DTO para login do usuário
 */
export interface LoginUsuarioDTO {
  email: string;
  senha: string;
  lembrarMe: boolean;
}

/**
 * DTO para resposta de login (token JWT)
 */
export interface LoginResponseDTO {
  token: string;
  expiracao: Date;
  usuario: UsuarioDTO;
  permissoes: string[];
  imobiliariasVinculadas: ImobiliariaDTO[];
}

// ==================== DTOs PARA LISTAGEM ====================

/**
 * DTO para listagem resumida de usuários (cards, selects)
 */
export interface UsuarioResumoDTO {
  id: string;
  nome: string;
  email: string;
  role: RoleEnum;
  telefone?: string;
  creci?: string;
  fotoPerfilUrl?: string;
  dataUltimoAcesso?: Date;
  
  // Propriedades computadas
  roleTexto: string;
  roleCssClass: string;
  fotoPerfilUrlCompleta: string;
  nomeIniciais: string;
  telefoneFormatado: string;
}

// ==================== DTOs PARA DASHBOARD ====================

/**
 * DTO para dashboard do corretor
 */
export interface CorretorDashboardDTO {
  corretorId: string;
  corretorNome?: string;
  corretorFoto?: string;
  
  totalLeadsAtribuidos: number;
  leadsNovos: number;
  leadsEmAndamento: number;
  leadsConvertidos: number;
  
  totalVisitasAgendadas: number;
  visitasRealizadas: number;
  visitasCanceladas: number;
  
  totalPropostasEnviadas: number;
  propostasAceitas: number;
  propostasPendentes: number;
  
  totalImoveisGerenciados: number;
  imoveisDisponiveis: number;
  imoveisVendidos: number;
  
  totalComissaoRecebida: number;
  comissaoPendente: number;
  
  taxaConversaoFormatada: string;
  totalComissaoFormatada: string;
  comissaoPendenteFormatada: string;
  
  leadsRecentes: LeadResumoDTO[];
  propostasRecentes: PropostaResumoDTO[];
  visitasProximas: VisitaDTO[];
}

// ==================== DTOs PARA FILTROS ====================

/**
 * DTO para filtros de busca de usuários
 */
export interface UsuarioFiltroDTO {
  buscaTexto?: string;
  role?: RoleEnum;
  imobiliariaId?: string;
  apenasAtivos?: boolean;
  apenasComCreci?: boolean;
  dataCriacaoInicio?: Date;
  dataCriacaoFim?: Date;
  dataUltimoAcessoInicio?: Date;
  dataUltimoAcessoFim?: Date;
  orderBy?: string;
  orderDescending?: boolean;
  page?: number;
  pageSize?: number;
}

/**
 * DTO para resposta paginada de usuários
 */
export interface UsuarioPaginadaDTO {
  items: UsuarioResumoDTO[];
  totalItems: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  distribuicaoPorRole: Record<number, number>;
}

// ==================== FUNÇÕES AUXILIARES ====================

/**
 * Formata o telefone para exibição
 */
export function formatarTelefone(telefone?: string): string {
  if (!telefone) return '';
  const numeros = telefone.replace(/\D/g, '');
  if (numeros.length === 10) {
    return numeros.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  }
  if (numeros.length === 11) {
    return numeros.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  }
  return telefone;
}

/**
 * Obtém as iniciais do nome
 */
export function obterIniciais(nome: string): string {
  if (!nome) return '?';
  
  const partes = nome.trim().split(' ');
  if (partes.length === 1) return partes[0].substring(0, 1).toUpperCase();
  
  return (partes[0].substring(0, 1) + partes[partes.length - 1].substring(0, 1)).toUpperCase();
}

/**
 * Obtém a URL completa da foto de perfil
 */
export function obterFotoPerfilUrlCompleta(fotoUrl?: string): string {
  return fotoUrl || '/assets/images/default-avatar.png';
}

/**
 * Obtém o texto do role
 */
export function getRoleTexto(role: RoleEnum): string {
  const roleMap: Record<RoleEnum, string> = {
    [RoleEnum.Visitante]: 'Visitante',
    [RoleEnum.Corretor]: 'Corretor',
    [RoleEnum.Admin]: 'Administrador',
    [RoleEnum.Master]: 'Master'
  };
  return roleMap[role] || 'Desconhecido';
}

/**
 * Obtém a classe CSS para o role
 */
export function getRoleCssClass(role: RoleEnum): string {
  const classMap: Record<RoleEnum, string> = {
    [RoleEnum.Visitante]: 'badge-secondary',
    [RoleEnum.Corretor]: 'badge-info',
    [RoleEnum.Admin]: 'badge-primary',
    [RoleEnum.Master]: 'badge-warning'
  };
  return classMap[role] || 'badge-secondary';
}

/**
 * Obtém o ícone para o role
 */
export function getRoleIcone(role: RoleEnum): string {
  const iconMap: Record<RoleEnum, string> = {
    [RoleEnum.Visitante]: 'fas fa-user',
    [RoleEnum.Corretor]: 'fas fa-user-tie',
    [RoleEnum.Admin]: 'fas fa-user-shield',
    [RoleEnum.Master]: 'fas fa-crown'
  };
  return iconMap[role] || 'fas fa-user';
}

/**
 * Formata a data para exibição
 */
export function formatarData(data?: Date): string {
  if (!data) return 'Nunca acessou';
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
export function obterDataRelativaUsuario(data?: Date): string {
  if (!data) return 'Nunca';
  
  const hoje = new Date();
  const dataObj = new Date(data);
  const diffDias = Math.floor((hoje.getTime() - dataObj.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDias === 0) return 'Hoje';
  if (diffDias === 1) return 'Ontem';
  if (diffDias < 7) return `${diffDias} dias atrás`;
  if (diffDias < 30) return `${Math.floor(diffDias / 7)} semanas atrás`;
  if (diffDias < 365) return `${Math.floor(diffDias / 30)} meses atrás`;
  return `${Math.floor(diffDias / 365)} anos atrás`;
}

/**
 * Gera estrelas para avaliação
 */
export function gerarEstrelasUsuario(nota: number): string {
  const estrelasCheias = Math.floor(nota);
  const temMeiaEstrela = (nota - estrelasCheias) >= 0.5;
  
  let resultado = '★'.repeat(estrelasCheias);
  if (temMeiaEstrela) resultado += '½';
  resultado += '☆'.repeat(5 - estrelasCheias - (temMeiaEstrela ? 1 : 0));
  
  return resultado;
}

/**
 * Calcula a taxa de conversão de propostas
 */
export function calcularTaxaConversao(totalPropostas: number, propostasAceitas: number): string {
  if (totalPropostas === 0) return '0%';
  const taxa = (propostasAceitas / totalPropostas) * 100;
  return `${taxa.toFixed(1)}%`;
}

/**
 * Verifica se o usuário é administrador
 */
export function isAdmin(role: RoleEnum): boolean {
  return role === RoleEnum.Admin || role === RoleEnum.Master;
}

/**
 * Verifica se o usuário é corretor
 */
export function isCorretor(role: RoleEnum): boolean {
  return role === RoleEnum.Corretor;
}

/**
 * Verifica se o usuário é visitante
 */
export function isVisitante(role: RoleEnum): boolean {
  return role === RoleEnum.Visitante;
}

// ==================== ENUMS ====================

/**
 * Enum para Role do Usuário (backup - pode ser importado de outro arquivo)
 */
export enum RoleEnum {
  Visitante = 0,
  Corretor = 1,
  Admin = 2,
  Master = 3
}

// ==================== FUNÇÕES DE MAPEAMENTO ====================

/**
 * Converte CreateUsuarioDTO para o formato esperado pela API
 */
export function toCreateUsuarioRequest(dto: CreateUsuarioDTO): any {
  return {
    nome: dto.nome,
    email: dto.email,
    senha: dto.senha,
    role: dto.role,
    telefone: dto.telefone,
    creci: dto.creci,
    bio: dto.bio,
    fotoPerfilUrl: dto.fotoPerfilUrl
  };
}

/**
 * Converte UpdateUsuarioDTO para o formato esperado pela API
 */
export function toUpdateUsuarioRequest(dto: UpdateUsuarioDTO): any {
  return {
    id: dto.id,
    nome: dto.nome,
    email: dto.email,
    role: dto.role,
    telefone: dto.telefone,
    creci: dto.creci,
    bio: dto.bio,
    fotoPerfilUrl: dto.fotoPerfilUrl
  };
}

/**
 * Converte AlterarSenhaUsuarioDTO para o formato esperado pela API
 */
export function toAlterarSenhaRequest(dto: AlterarSenhaUsuarioDTO): any {
  return {
    usuarioId: dto.usuarioId,
    senhaAtual: dto.senhaAtual,
    novaSenha: dto.novaSenha,
    confirmarNovaSenha: dto.confirmarNovaSenha
  };
}

/**
 * Converte LoginUsuarioDTO para o formato esperado pela API
 */
export function toLoginRequest(dto: LoginUsuarioDTO): any {
  return {
    email: dto.email,
    senha: dto.senha,
    lembrarMe: dto.lembrarMe
  };
}