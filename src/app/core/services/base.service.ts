import { HttpHeaders, HttpErrorResponse } from "@angular/common/http";
import { throwError, Observable } from "rxjs";
import { environment } from "../../../environments/environment";
import { LocalStorageUtils } from "../utils/localstorage";

// Interface para padronizar erros
export interface ServiceError {
    error: {
        errors: string[];
        title?: string;
        status?: number;
    };
}

export abstract class BaseService {

    protected UrlServiceV1: string = environment.apiUrl;
    public LocalStorage = new LocalStorageUtils();

    protected ObterHeaderJson() {
        return {
            headers: new HttpHeaders({
                'Content-Type': 'application/json'
            })
        };
    }

    protected ObterAuthHeaderJson() {
        return {
            headers: new HttpHeaders({
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.LocalStorage.obterTokenUsuario()}`
            })
        };
    }

    protected ObterAuthHeaderJsonGet() {
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.LocalStorage.obterTokenUsuario()}`
        };
    }


    protected extractData(response: any) {
        return response.data || {};
    }

    protected serviceError(response: Response | HttpErrorResponse | any): Observable<never> {
        debugger;
        const errorResponse: ServiceError = {
            error: {
                errors: []
            }
        };

        if (response instanceof HttpErrorResponse) {
            // Erro de conexão/network
            if (response.status === 0) {
                errorResponse.error.errors.push("Erro de conexão. Verifique sua internet.");
                errorResponse.error.status = 0;
            }
            // Erro 500 - Servidor
            else if (response.status === 500) {
                errorResponse.error.errors.push(
                    "Ocorreu um erro no processamento, tente novamente mais tarde ou contate o nosso suporte."
                );
                errorResponse.error.status = 500;
            }
            // Erro 401 - Não autorizado
            else if (response.status === 401) {
                errorResponse.error.errors.push("Sessão expirada. Faça login novamente.");
                errorResponse.error.status = 401;
            }
            // Erro 403 - Proibido
            else if (response.status === 403) {
                errorResponse.error.errors.push("Você não tem permissão para executar esta ação.");
                errorResponse.error.status = 403;
            }
            // Erro 404 - Não encontrado
            else if (response.status === 404) {
                errorResponse.error.errors.push("Recurso não encontrado.");
                errorResponse.error.status = 404;
            }
            // Erros de validação (400)
            else if (response.status === 400 && response.error?.errors) {
                if (Array.isArray(response.error.errors)) {
                    errorResponse.error.errors = response.error.errors;
                } else if (typeof response.error.errors === 'object') {
                    // Converte objeto de erros do ASP.NET para array
                    Object.values(response.error.errors).forEach((err: any) => {
                        if (Array.isArray(err)) {
                            errorResponse.error.errors.push(...err);
                        } else {
                            errorResponse.error.errors.push(err);
                        }
                    });
                }
                errorResponse.error.status = 400;
            }
            // Unknown Error
            else if (response.statusText === "Unknown Error") {
                errorResponse.error.errors.push("Ocorreu um erro desconhecido. Tente novamente.");
                errorResponse.error.status = -1;
            }
            // Outros erros
            else {
                errorResponse.error.errors.push(
                    response.error?.message || "Ocorreu um erro inesperado."
                );
                errorResponse.error.status = response.status;
            }
        } else if (response.error?.errors) {
            // Resposta de erro da aplicação
            errorResponse.error.errors = Array.isArray(response.error.errors)
                ? response.error.errors
                : [response.error.errors];
        } else {
            // Erro genérico
            errorResponse.error.errors.push(
                response.message || "Ocorreu um erro inesperado."
            );
        }

        console.error('Service Error:', errorResponse);
        return throwError(() => errorResponse);
    }
}