// categoria-imovel.model.ts

/**
 * DTO principal para associação entre Imóvel e Categoria (N:N)
 */
export interface ImovelCategoriaDTO {
  id: string;
  imovelId: string;
  categoriaId: string;
  
  // Dados do imóvel (para exibição)
  imovelTitulo?: string;
  imovelReferencia?: string;
  imovelCidade?: string;
  imovelEstado?: string;
  imovelTipo?: TipoImovelEnum;
  imovelStatus?: StatusImovelEnum;
  
  // Dados da categoria (para exibição)
  categoriaNome?: string;
  categoriaDescricao?: string;
  categoriaIconeUrl?: string;
  
  // Propriedades computadas
  imovelLocalizacao: string;
  imovelTipoTexto: string;
  imovelStatusTexto: string;
  imovelStatusCssClass: string;
  categoriaIconeUrlCompleta: string;
  temIconeCategoria: boolean;
}

/**
 * DTO para associar uma categoria a um imóvel
 */
export interface AssociarCategoriaImovelDTO {
  imovelId: string;
  categoriaId: string;
}

/**
 * DTO para associar múltiplas categorias a um imóvel
 */
export interface AssociarMultiplasCategoriasDTO {
  imovelId: string;
  categoriasIds: string[];
}

/**
 * DTO para remover uma categoria de um imóvel
 */
export interface RemoverCategoriaImovelDTO {
  imovelId: string;
  categoriaId: string;
}

/**
 * DTO para listar categorias de um imóvel
 */
export interface CategoriasDoImovelDTO {
  imovelId: string;
  imovelTitulo?: string;
  imovelReferencia?: string;
  categorias: CategoriaInfoDTO[];
  totalCategorias: number;
}

/**
 * DTO para listar imóveis de uma categoria
 */
export interface ImoveisDaCategoriaDTO {
  categoriaId: string;
  categoriaNome?: string;
  categoriaDescricao?: string;
  categoriaIconeUrl?: string;
  imoveis: ImovelCategoriaResumoDTO[];
  totalImoveis: number;
  imoveisDisponiveis: number;
  categoriaIconeUrlCompleta: string;
}

/**
 * DTO resumo da categoria (para listagens)
 */
export interface CategoriaInfoDTO {
  id: string;
  nome: string;
  descricao?: string;
  iconeUrl?: string;
  totalImoveisAssociados?: number;
  
  // Propriedades computadas
  iconeUrlCompleta: string;
  temIcone: boolean;
  temDescricao: boolean;
}

/**
 * DTO resumo do imóvel para listagem em categoria
 */
export interface ImovelCategoriaResumoDTO {
  id: string;
  titulo: string;
  referencia?: string;
  
  // Preços
  precoVenda: number;
  precoAluguel?: number;
  precoSobConsulta: boolean;
  
  // Enums
  tipoImovel: TipoImovelEnum;
  tipoNegocio: TipoNegocioEnum;
  status: StatusImovelEnum;
  
  // Localização
  cidade: string;
  estado: string;
  bairro: string;
  
  // Características
  quartos: number;
  vagasGaragem: number;
  areaTotal: number;
  
  // Mídia
  fotoCapaUrl?: string;
  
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
}

/**
 * DTO para estatísticas de categorias por imóvel
 */
export interface CategoriaImovelEstatisticasDTO {
  totalAssociacoes: number;
  totalImoveisComCategorias: number;
  totalCategoriasUtilizadas: number;
  mediaCategoriasPorImovel: number;
  categoriasMaisUsadas: Record<string, number>;
  imoveisPorCategoria: Record<string, number>;
  categoriaMaisUsada?: CategoriaInfoDTO;
}

/**
 * DTO para operação em massa em categorias de imóvel
 */
export interface BulkCategoriaImovelDTO {
  imovelId: string;
  categoriasParaAdicionar: string[];
  categoriasParaRemover: string[];
}

/**
 * Resultado de operação em massa
 */
export interface BulkCategoriaImovelResultDTO {
  imovelId: string;
  categoriasAdicionadas: number;
  categoriasRemovidas: number;
  totalCategoriasAtuais: number;
  erros: string[];
  sucesso: boolean;
  mensagem: string;
}

// ==================== ENUMS ====================

/**
 * Tipo de Imóvel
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

/**
 * Tipo de Negócio
 */
export enum TipoNegocioEnum {
  Venda = 0,
  Aluguel = 1,
  Ambos = 2
}

/**
 * Status do Imóvel
 */
export enum StatusImovelEnum {
  Disponivel = 0,
  Vendido = 1,
  Alugado = 2,
  Reservado = 3,
  EmNegociacao = 4,
  Indisponivel = 5
}

// ==================== FUNÇÕES AUXILIARES PARA MAPEAMENTO ====================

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
 * Converte o enum StatusImovelEnum para texto
 */
export function getStatusImovelTexto(status: StatusImovelEnum): string {
  const statuses: Record<StatusImovelEnum, string> = {
    [StatusImovelEnum.Disponivel]: 'Disponível',
    [StatusImovelEnum.Vendido]: 'Vendido',
    [StatusImovelEnum.Alugado]: 'Alugado',
    [StatusImovelEnum.Reservado]: 'Reservado',
    [StatusImovelEnum.EmNegociacao]: 'Em Negociação',
    [StatusImovelEnum.Indisponivel]: 'Indisponível'
  };
  return statuses[status] || 'Não especificado';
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
  return `${area.toFixed(0)}m²`;
}