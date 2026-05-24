// imovel.model.ts

import { TipoImovelEnum, TipoNegocioEnum, StatusImovelEnum } from './categoria-imovel.model';
import { FotoImovelDTO } from './foto-imovel.model';

// ==================== DTOs PRINCIPAIS ====================

/**
 * DTO principal para Imóvel
 */
export interface ImovelDTO {
  id: string;
  
  // Informações básicas
  titulo: string;
  descricao: string;
  referencia?: string;
  
  // Preços
  precoVenda: number;
  precoAluguel?: number;
  precoCondominio?: number;
  iptu?: number;
  precoSobConsulta: boolean;
  
  // Enums
  tipoImovel: TipoImovelEnum;
  tipoNegocio: TipoNegocioEnum;
  status: StatusImovelEnum;
  
  // Cômodos
  quartos: number;
  suites: number;
  banheiros: number;
  salas: number;
  cozinhas: number;
  vagasGaragem: number;
  
  // Dimensões
  areaTotal: number;
  areaConstruida?: number;
  areaTerreno?: number;
  areaPrivativa?: number;
  
  // Localização
  endereco: string;
  numero?: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep?: string;
  latitude?: number;
  longitude?: number;
  
  // Características adicionais
  andar?: number;
  ultimoAndar: boolean;
  possuiElevador: boolean;
  aceitaPet: boolean;
  mobiliado: boolean;
  paraObras: boolean;
  comodidades?: string;
  
  // Controle de visibilidade
  destaque: boolean;
  destaqueHome: boolean;
  ordemDestaque?: number;
  emNegociacao: boolean;
  dataUltimaProposta?: Date;
  ativo: boolean;
  publicado: boolean;
  dataPublicacao?: Date;
  dataExpiracao?: Date;
  
  // Métricas
  visualizacoes: number;
  contatos: number;
  compartilhamentos: number;
  
  // Datas
  dataCriacao: Date;
  dataAtualizacao?: Date;
  dataVenda?: Date;
  
  // Relacionamentos
  imobiliariaId: string;
  empreendimentoId?: string;
  corretorResponsavelId?: string;
  
  // Dados das entidades relacionadas
  imobiliariaNome?: string;
  imobiliariaLogoUrl?: string;
  empreendimentoNome?: string;
  corretorResponsavelNome?: string;
  corretorResponsavelTelefone?: string;
  corretorResponsavelFotoUrl?: string;
  
  // Estatísticas agregadas
  totalFotos: number;
  totalFavoritos: number;
  totalAvaliacoes: number;
  notaMediaAvaliacoes: number;
  totalVisitasAgendadas: number;
  totalPropostas: number;
  
  // Dados das fotos
  fotos: FotoImovelDTO[];
  categorias: string[];
  
  // Propriedades computadas
  precoVendaFormatado: string;
  precoAluguelFormatado: string;
  precoCondominioFormatado: string;
  iptuFormatado: string;
  precoExibicao: string;
  precoDetalhado: string;
  enderecoCompleto: string;
  enderecoCurto: string;
  cepFormatado: string;
  tipoImovelTexto: string;
  tipoImovelCssClass: string;
  tipoNegocioTexto: string;
  tipoNegocioCssClass: string;
  statusTexto: string;
  statusCssClass: string;
  areaTotalFormatada: string;
  areaConstruidaFormatada: string;
  areaTerrenoFormatada: string;
  totalAreaFormatada: string;
  comodidadesLista: string[];
  temComodidades: boolean;
  dataCriacaoFormatada: string;
  dataPublicacaoFormatada: string;
  dataVendaFormatada: string;
  notaMediaFormatada: string;
  notaMediaEstrelas: string;
  estaDisponivel: boolean;
  podeSerVisitado: boolean;
  temFotoCapa: boolean;
  fotoCapaUrl?: string;
  fotoCapaUrlCompleta: string;
}

/**
 * DTO para criar um novo imóvel
 */
export interface CreateImovelDTO {
  titulo: string;
  descricao: string;
  referencia?: string;
  
  precoVenda: number;
  precoAluguel?: number;
  precoCondominio?: number;
  iptu?: number;
  precoSobConsulta: boolean;
  
  tipoImovel: TipoImovelEnum;
  tipoNegocio: TipoNegocioEnum;
  
  quartos: number;
  suites: number;
  banheiros: number;
  salas: number;
  cozinhas: number;
  vagasGaragem: number;
  
  areaTotal: number;
  areaConstruida?: number;
  areaTerreno?: number;
  areaPrivativa?: number;
  
  endereco: string;
  numero?: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep?: string;
  latitude?: number;
  longitude?: number;
  
  andar?: number;
  ultimoAndar: boolean;
  possuiElevador: boolean;
  aceitaPet: boolean;
  mobiliado: boolean;
  paraObras: boolean;
  comodidades?: string;
  
  destaque: boolean;
  destaqueHome: boolean;
  ordemDestaque?: number;
  
  publicado: boolean;
  dataPublicacao?: Date;
  dataExpiracao?: Date;
  
  imobiliariaId: string;
  empreendimentoId?: string;
  corretorResponsavelId?: string;
  
  categoriasIds?: string[];
}

/**
 * DTO para atualizar um imóvel existente
 */
export interface UpdateImovelDTO {
  id: string;
  titulo?: string;
  descricao?: string;
  referencia?: string;
  precoVenda?: number;
  precoAluguel?: number;
  precoCondominio?: number;
  iptu?: number;
  precoSobConsulta?: boolean;
  tipoImovel?: TipoImovelEnum;
  tipoNegocio?: TipoNegocioEnum;
  status?: StatusImovelEnum;
  quartos?: number;
  suites?: number;
  banheiros?: number;
  salas?: number;
  cozinhas?: number;
  vagasGaragem?: number;
  areaTotal?: number;
  areaConstruida?: number;
  areaTerreno?: number;
  areaPrivativa?: number;
  endereco?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
  latitude?: number;
  longitude?: number;
  andar?: number;
  ultimoAndar?: boolean;
  possuiElevador?: boolean;
  aceitaPet?: boolean;
  mobiliado?: boolean;
  paraObras?: boolean;
  comodidades?: string;
  destaque?: boolean;
  destaqueHome?: boolean;
  ordemDestaque?: number;
  emNegociacao?: boolean;
  ativo?: boolean;
  publicado?: boolean;
  dataPublicacao?: Date;
  dataExpiracao?: Date;
  dataVenda?: Date;
  imobiliariaId?: string;
  empreendimentoId?: string;
  corretorResponsavelId?: string;
}

/**
 * DTO para listagem resumida de imóveis (cards, busca)
 */
export interface ImovelResumoDTO {
  id: string;
  titulo: string;
  referencia?: string;
  
  precoVenda: number;
  precoAluguel?: number;
  precoSobConsulta: boolean;
  
  tipoImovel: TipoImovelEnum;
  tipoNegocio: TipoNegocioEnum;
  status: StatusImovelEnum;
  
  cidade: string;
  estado: string;
  bairro: string;
  
  quartos: number;
  vagasGaragem: number;
  areaTotal: number;
  
  fotoCapaUrl?: string;
  
  visualizacoes: number;
  dataCriacao: Date;
  
  // Propriedades computadas
  precoExibicao: string;
  localizacao: string;
  enderecoCurto: string;
  tipoImovelTexto: string;
  statusCssClass: string;
  statusTexto: string;
  fotoCapaUrlCompleta: string;
  areaTotalFormatada: string;
  estaDisponivel: boolean;
  temQuartos: boolean;
  temVagasGaragem: boolean;
}

/**
 * DTO para atualizar o status do imóvel
 */
export interface UpdateImovelStatusDTO {
  imovelId: string;
  status: StatusImovelEnum;
  dataVenda?: Date;
  observacao?: string;
}

/**
 * DTO para incrementar visualização do imóvel
 */
export interface IncrementarVisualizacaoDTO {
  imovelId: string;
  ip?: string;
  userAgent?: string;
}

/**
 * DTO para filtros de busca de imóveis
 */
export interface ImovelFiltroDTO {
  buscaTexto?: string;
  cidade?: string;
  estado?: string;
  bairro?: string;
  tipoImovel?: TipoImovelEnum;
  tipoNegocio?: TipoNegocioEnum;
  status?: StatusImovelEnum;
  precoMinimo?: number;
  precoMaximo?: number;
  quartosMinimo?: number;
  suitesMinimo?: number;
  banheirosMinimo?: number;
  vagasGaragemMinimo?: number;
  areaMinima?: number;
  areaMaxima?: number;
  empreendimentoId?: string;
  imobiliariaId?: string;
  corretorResponsavelId?: string;
  apenasDestaques?: boolean;
  apenasComFotos?: boolean;
  comodidades?: string;
  aceitaPet?: boolean;
  mobiliado?: boolean;
  dataCriacaoInicio?: Date;
  dataCriacaoFim?: Date;
  orderBy?: string;
  orderDescending?: boolean;
  page?: number;
  pageSize?: number;
}

/**
 * DTO para resposta paginada de imóveis
 */
export interface ImovelPaginadaDTO {
  items: ImovelResumoDTO[];
  totalItems: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  filtrosDisponiveis?: Record<string, number>;
}

/**
 * DTO para estatísticas de imóveis
 */
export interface ImovelEstatisticasDTO {
  totalImoveis: number;
  imoveisDisponiveis: number;
  imoveisVendidos: number;
  imoveisAlugados: number;
  imoveisReservados: number;
  imoveisEmNegociacao: number;
  totalVisualizacoes: number;
  totalContatos: number;
  totalCompartilhamentos: number;
  totalFavoritos: number;
  precoMedioVenda: number;
  precoMedioAluguel: number;
  areaMedia: number;
  totalCidadesAtendidas: number;
  imoveisPorCidade: Record<string, number>;
  imoveisPorTipo: Record<string, number>;
  imoveisPorQuartos: Record<number, number>;
  imovelMaisVisto?: ImovelMaisVistoDTO;
  imovelMaisFavoritado?: ImovelMaisFavoritadoDTO;
}

/**
 * Imóvel mais visto
 */
export interface ImovelMaisVistoDTO {
  id: string;
  titulo: string;
  visualizacoes: number;
}

/**
 * Imóvel mais favoritado
 */
export interface ImovelMaisFavoritadoDTO {
  id: string;
  titulo: string;
  totalFavoritos: number;
}

// ==================== FUNÇÕES AUXILIARES ====================

/**
 * Formata o preço para exibição
 */
export function formatarPrecoImovel(
  precoVenda: number,
  precoAluguel: number | undefined,
  tipoNegocio: TipoNegocioEnum,
  precoSobConsulta: boolean
): string {
  if (precoSobConsulta) return 'Sob consulta';
  
  switch (tipoNegocio) {
    case TipoNegocioEnum.Venda:
      return formatarMoeda(precoVenda);
    case TipoNegocioEnum.Aluguel:
      return precoAluguel ? formatarMoeda(precoAluguel) : 'Sob consulta';
    case TipoNegocioEnum.Ambos:
      return `${formatarMoeda(precoVenda)} | ${precoAluguel ? formatarMoeda(precoAluguel) : 'Sob consulta'}`;
    default:
      return formatarMoeda(precoVenda);
  }
}

/**
 * Formata valor para moeda brasileira
 */
export function formatarMoeda(valor: number): string {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

/**
 * Formata área para exibição
 */
export function formatarArea(area: number): string {
  return `${area.toFixed(1)} m²`;
}

/**
 * Formata CEP para exibição
 */
export function formatarCep(cep?: string): string {
  if (!cep) return '';
  const numeros = cep.replace(/\D/g, '');
  if (numeros.length !== 8) return cep;
  return numeros.replace(/(\d{5})(\d{3})/, '$1-$2');
}

/**
 * Gera estrelas para avaliação
 */
export function gerarEstrelas(nota: number): string {
  const estrelasCheias = Math.floor(nota);
  const temMeiaEstrela = (nota - estrelasCheias) >= 0.5;
  
  let resultado = '★'.repeat(estrelasCheias);
  if (temMeiaEstrela) resultado += '½';
  resultado += '☆'.repeat(5 - estrelasCheias - (temMeiaEstrela ? 1 : 0));
  
  return resultado;
}

/**
 * Converte o enum TipoImovelEnum para texto
 */
export function getTipoImovelTexto(tipo: TipoImovelEnum): string {
  const tipos: Record<TipoImovelEnum, string> = {
    [TipoImovelEnum.Casa]: 'Casa',
    [TipoImovelEnum.Apartamento]: 'Apartamento',
    [TipoImovelEnum.Terreno]: 'Terreno',
    [TipoImovelEnum.SalaComercial]: 'Sala Comercial',
    [TipoImovelEnum.Kitnet]: 'Kitnet',
    [TipoImovelEnum.Cobertura]: 'Cobertura',
    [TipoImovelEnum.Loja]: 'Loja',
    [TipoImovelEnum.Galpao]: 'Galpão',
    [TipoImovelEnum.PredioComercial]: 'Prédio Comercial',
    [TipoImovelEnum.Chacara]: 'Chácara',
    [TipoImovelEnum.Sitio]: 'Sítio',
    [TipoImovelEnum.Flat]: 'Flat'
  };
  return tipos[tipo] || 'Não especificado';
}

/**
 * Retorna a classe CSS para o badge do tipo de imóvel
 */
export function getTipoImovelCssClass(tipo: TipoImovelEnum): string {
  const classes: Record<TipoImovelEnum, string> = {
    [TipoImovelEnum.Casa]: 'badge-primary',
    [TipoImovelEnum.Apartamento]: 'badge-info',
    [TipoImovelEnum.Terreno]: 'badge-warning',
    [TipoImovelEnum.SalaComercial]: 'badge-secondary',
    [TipoImovelEnum.Kitnet]: 'badge-secondary',
    [TipoImovelEnum.Cobertura]: 'badge-primary',
    [TipoImovelEnum.Loja]: 'badge-secondary',
    [TipoImovelEnum.Galpao]: 'badge-secondary',
    [TipoImovelEnum.PredioComercial]: 'badge-secondary',
    [TipoImovelEnum.Chacara]: 'badge-success',
    [TipoImovelEnum.Sitio]: 'badge-success',
    [TipoImovelEnum.Flat]: 'badge-info'
  };
  return classes[tipo] || 'badge-secondary';
}

/**
 * Retorna a classe CSS para o badge do tipo de negócio
 */
export function getTipoNegocioCssClass(tipoNegocio: TipoNegocioEnum): string {
  const classes: Record<TipoNegocioEnum, string> = {
    [TipoNegocioEnum.Venda]: 'badge-success',
    [TipoNegocioEnum.Aluguel]: 'badge-info',
    [TipoNegocioEnum.Ambos]: 'badge-primary'
  };
  return classes[tipoNegocio] || 'badge-secondary';
}

/**
 * Retorna o texto do tipo de negócio
 */
export function getTipoNegocioTexto(tipoNegocio: TipoNegocioEnum): string {
  const textos: Record<TipoNegocioEnum, string> = {
    [TipoNegocioEnum.Venda]: 'Venda',
    [TipoNegocioEnum.Aluguel]: 'Aluguel',
    [TipoNegocioEnum.Ambos]: 'Venda e Aluguel'
  };
  return textos[tipoNegocio] || 'Não especificado';
}

/**
 * Retorna a classe CSS para o badge de status
 */
export function getStatusImovelCssClass(status: StatusImovelEnum): string {
  const classes: Record<StatusImovelEnum, string> = {
    [StatusImovelEnum.Disponivel]: 'badge-success',
    [StatusImovelEnum.Vendido]: 'badge-secondary',
    [StatusImovelEnum.Alugado]: 'badge-secondary',
    [StatusImovelEnum.Reservado]: 'badge-warning',
    [StatusImovelEnum.EmNegociacao]: 'badge-info',
    [StatusImovelEnum.Indisponivel]: 'badge-danger'
  };
  return classes[status] || 'badge-secondary';
}

/**
 * Retorna o texto do status
 */
export function getStatusImovelTexto(status: StatusImovelEnum): string {
  const textos: Record<StatusImovelEnum, string> = {
    [StatusImovelEnum.Disponivel]: 'Disponível',
    [StatusImovelEnum.Vendido]: 'Vendido',
    [StatusImovelEnum.Alugado]: 'Alugado',
    [StatusImovelEnum.Reservado]: 'Reservado',
    [StatusImovelEnum.EmNegociacao]: 'Em Negociação',
    [StatusImovelEnum.Indisponivel]: 'Indisponível'
  };
  return textos[status] || 'Não especificado';
}

/**
 * Converte comodidades string para lista
 */
export function parseComodidades(comodidades?: string): string[] {
  if (!comodidades) return [];
  return comodidades.split(',').map(c => c.trim()).filter(c => c);
}