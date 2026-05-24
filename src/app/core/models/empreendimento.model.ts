export interface EmpreendimentoDTO {
    id: string;
    nome: string;
    tipoTexto: string;
    tipoCssClass: string;
    enderecoCompleto: string;
    cidade: string;
    estado: string;
    totalUnidades: number;
    totalImoveisDisponiveis: number;
    percentualOcupacaoFormatado: string;
    capaUrlCompleta: string;
    construtoraNome?: string;
}