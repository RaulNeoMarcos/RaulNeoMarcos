export interface FotoImovelDTO {
    id: string;
    urlDisplay: string;
    urlDisplayMedium: string;
    urlDisplayLarge: string;
    titulo?: string;
    descricao?: string;
    ehPrincipal: boolean;
    ordem: number;
    tipoTexto: string;
    statusTexto: string;
    statusCssClass: string;
    qualidadeTexto: string;
    qualidadeCssClass: string;
    isPendente: boolean;
    isPrincipal: boolean;
}