export interface FavoritoDTO {
    id: string;
    imovelId: string;
    imovelTitulo: string;
    imovelPrecoFormatado: string;
    imovelEnderecoCompleto: string;
    imovelFotoCapaUrlCompleta: string;
    imovelStatusTexto: string;
    imovelStatusCssClass: string;
    imovelEstaDisponivel: boolean;
    dataAdicionadoRelativa: string;
}