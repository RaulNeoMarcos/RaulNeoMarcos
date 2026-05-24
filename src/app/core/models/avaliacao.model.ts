export interface AvaliacaoImovelDTO {
  id: string;
  imovelId: string;
  imovelTitulo: string;
  usuarioNome: string;
  nota: number;
  notaEstrelas: string;
  comentario?: string;
  dataAvaliacaoFormatada: string;
  dataAvaliacaoRelativa: string;
  aprovado: boolean;
  statusAprovacaoCssClass: string;
}