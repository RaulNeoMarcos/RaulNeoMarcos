export interface ContrapropostaDTO {
  id: string;
  propostaId: string;
  valorFormatado: string;
  mensagem?: string;
  origemTexto: string;
  dataFormatada: string;
  statusTexto: string;
  statusCssClass: string;
  isPendente: boolean;
  isDoCorretor: boolean;
  diferencaFormatada?: string;
}