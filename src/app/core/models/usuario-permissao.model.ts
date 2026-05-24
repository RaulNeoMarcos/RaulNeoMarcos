export interface UsuarioImobiliariaPermissaoDTO {
  id: string;
  usuarioId: string;
  imobiliariaId: string;
  usuarioNome: string;
  usuarioEmail: string;
  usuarioFotoPerfilUrlCompleta: string;
  imobiliariaNome: string;
  permissoesTexto: string;
  permissoesResumo: string;
  isAdmin: boolean;
  temPermissaoGerenciarImoveis: boolean;
  temPermissaoGerenciarUsuarios: boolean;
  dataAtribuicaoFormatada: string;
  atribuidoPorNome?: string;
}
