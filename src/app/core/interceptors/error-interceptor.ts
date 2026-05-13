import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { SnackbarService } from '../services/snackbar.service';


export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  debugger;
  const router = inject(Router);
  const snackbar = inject(SnackbarService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      debugger;
      if (error.status === 400) {
        // Erro de rede ou servidor indisponível
        if (error.error?.errors) {
          const modalStateErrors = [];
          for (const key in error.error.errors) {
            if (error.error.errors[key]) {
              modalStateErrors.push(error.error.errors[key]);
            }
          }
          throw modalStateErrors.flat();
        } else if (typeof (error.error) === 'object') {
          snackbar.error(error.error?.title || 'Ocorreu um erro desconhecido');
        } else {
          snackbar.error(error.error || 'Ocorreu um erro desconhecido');
        }
        //snackbar.error(error.error?.title || error.error);
      }
      if (error.status === 401) {
        // Redirecionar para a página de login
        snackbar.error(error.error?.title || error.error);
        router.navigate(['/conta/login']);
      }
      if (error.status === 403) {
        // Redirecionar para a página de acesso negado
        router.navigate(['/access-denied']);
      }
      if (error.status === 404) {
        // Página não encontrada
        router.navigate(['/not-found']);
      }
      if (error.status === 500) {
        // Erro interno do servidor
        const navigationExtras = { state: { error: error.error } };
        router.navigate(['/server-error'], navigationExtras);
      }

      return throwError(() => error);
    })
  );
};
