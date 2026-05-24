export interface ImobiliariaDTO {
    id: string;
    nome: string;
    logoUrlCompleta: string;
    cnpjFormatado: string;
    telefoneFormatado: string;
    enderecoCompleto: string;
    email: string;
    website?: string;
    planoNome: string;
    planoCssClass: string;
    statusTexto: string;
    statusCssClass: string;
    verificada: boolean;
    totalImoveisAtivos: number;
    totalCorretoresAtivos: number;
    notaMediaFormatada: string;
    notaMediaEstrelas: string;
    podeAdicionarImovel: boolean;
}