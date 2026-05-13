export interface Imobiliaria {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  logoUrl?: string;
  ativo?: boolean;
  dataCriacao?: Date;
}

export interface FotoImovel {
  id: string;
  url: string;
  ordem: number;
  imovelId?: string;
}

export interface LerImovel {
  id: string;
  titulo: string;
}

export class ImovelParams {
    caracteristicas?: CaracteristicaImovel[] = [];
    sort?: string = 'titulo';
    pageIndex: number = 1;
    pageSize: number = 10;
    search?: string = '';
}

export type CaracteristicaImovel = {
  id: string;
  nome: string;
};

export interface Imovel {
  id: string;
  titulo: string;
  descricao: string;
  preco: number;
  tipo: string;
  quartos: number;
  banheiros: number;
  area: number;
  endereco: string;
  cidade: string;
  estado: string;
  cep?: string;
  destaque: boolean;
  status: string;
  dataCriacao: Date;
  imobiliariaId: string;
  imobiliaria?: Imobiliaria;
  fotos?: FotoImovel[];
  caracteristicas?: CaracteristicaImovel[];
}

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  role: string;
  imobiliariaId?: string;
  imobiliaria?: Imobiliaria;
}

export interface LoginResponse {
  token: string;
  usuario: Usuario;
}