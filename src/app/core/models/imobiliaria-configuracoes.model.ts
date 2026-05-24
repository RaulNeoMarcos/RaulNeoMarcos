export interface ImobiliariaConfiguracoesDTO {
    exibirTelefoneWhatsApp: boolean;
    exibirMapa: boolean;
    exibirRedesSociais: boolean;
    exibirFormularioContato: boolean;
    horarioFuncionamento?: string;
    diasVisita?: string;
    agendamentoOnline: boolean;
    notificarNovoLead: boolean;
    notificarNovaProposta: boolean;
    notificarNovaVisita: boolean;
    notificarEmailCopia: boolean;
    emailCopia?: string;
    googleAnalyticsId?: string;
    facebookPixelId?: string;
    apiKeyWhatsApp?: string;
    integracaoCrmAtiva: boolean;
    crmUrl?: string;
    bannerPersonalizado?: string;
    temaCustomizado?: string;
    mostrarAssinatura: boolean;
    assinaturaRodape?: string;
    doisFatoresAtivo: boolean;
    ipRestricaoAtiva: boolean;
    ipsPermitidos?: string[];
    moduloFinanceiroAtivo: boolean;
    moduloRelatoriosAtivo: boolean;
    moduloBlogAtivo: boolean;
    moduloApiAtivo: boolean;

    // Propriedades computadas
    temHorarioFuncionamento: boolean;
    temGoogleAnalytics: boolean;
    totalModulosAtivos: number;
    statusSegurancaTexto: string;
    statusSegurancaCssClass: string;
}