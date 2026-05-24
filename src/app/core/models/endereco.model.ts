export interface EnderecoDTO {
  logradouro: string;
  numero?: string;
  complemento?: string;
  bairro: string;
  cep: string;
  cidade: string;
  estado: string;
  enderecoCompleto: string;  // get-only, vem do back-end
  cepFormatado: string;       // get-only, vem do back-end
}