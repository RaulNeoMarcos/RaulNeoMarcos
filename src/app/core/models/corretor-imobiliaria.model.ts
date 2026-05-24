export interface CorretorImobiliariaDTO {
    id: string;
    corretorId: string;
    corretorNome: string;
    corretorEmail: string;
    corretorCreci: string;
    imobiliariaId: string;
    imobiliariaNome: string;
    ehPrincipal: boolean;
    percentualComissaoFormatado: string;
    dataInicioFormatada: string;
    statusParceria: string;
    statusParceriaCssClass: string;
    permissoesTexto: string;
    isAtivo: boolean;
}