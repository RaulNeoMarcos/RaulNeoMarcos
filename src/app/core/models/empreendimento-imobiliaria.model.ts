export interface EmpreendimentoImobiliariaDTO {
  id: string;
  empreendimentoId: string;
  empreendimentoNome: string;
  empreendimentoLocalizacao: string;
  imobiliariaId: string;
  imobiliariaNome: string;
  imobiliariaLogoUrl?: string;
  ehPrincipal: boolean;
  percentualComissaoFormatado: string;
  statusParceria: string;
  statusParceriaCssClass: string;
  dataInicioFormatada: string;
  isAtivo: boolean;
  isPrincipal: boolean;
  ordemExibicao: number;
}