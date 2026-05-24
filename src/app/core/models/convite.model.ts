export interface ConviteImobiliariaDTO {
    id: string;
    email: string;
    nome?: string;
    roleTexto: string;
    permissoesTexto: string;
    convidadoPorNome: string;
    statusTexto: string;
    statusCssClass: string;
    dataConviteFormatada: string;
    dataExpiracaoFormatada: string;
    isPendente: boolean;
    podeCancelar: boolean;
    diasRestantes: number;
}