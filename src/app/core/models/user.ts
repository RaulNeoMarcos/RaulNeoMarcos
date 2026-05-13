export type User = {
    id: string;
    nome: string;
    email: string;
    token: string;
    refreshToken: string;
    expiresIn: number;
    roles: string[];
    claims: any[];
    endereco?: Endereco;
}

export type Endereco = {
    logradouro: string;
    numero: string;
    complemento: string;
    bairro: string;
    cidade: string;
    estado: string;
    cep: string;
    pais: string;
    latitude: number;
    longitude: number;
    tipoEndereco: string;
}