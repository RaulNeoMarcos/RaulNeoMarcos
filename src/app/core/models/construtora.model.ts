export interface ConstrutoraDTO {
  id: string;
  nome: string;
  documentoFormatado: string;
  email?: string;
  telefoneFormatado?: string;
  website?: string;
  logoUrlCompleta: string;
  descricao?: string;
  enderecoCompleto: string;
  totalEmpreendimentos: number;
  totalImoveis: number;
}