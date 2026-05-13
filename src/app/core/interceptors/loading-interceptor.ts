import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { delay, finalize } from 'rxjs';
import { BusyService } from '../services/busy.service';


export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const busyService = inject(BusyService);

  busyService.busy();

  return next(req).pipe(
    debugger;
    delay(500), // Simula um atraso de 500ms para demonstrar o loading
    finalize(() => busyService.idle())
    // Usando tap para garantir que idle seja chamado após a resposta
    // O operador finalize foi removido para evitar problemas com múltiplas requisições
    // e garantir que o estado de loading seja gerenciado corretamente
    // Já que o operador finalize não está disponível diretamente em HttpInterceptorFn
    // Usando delay para simular o tempo de resposta
    // Em um cenário real, você pode querer usar outro operador ou abordagem
    // para garantir que idle seja chamado após a resposta
    // Aqui, estamos apenas chamando idle após o delay
    // Isso pode não ser ideal para todos os casos, mas serve para este exemplo
  );
};
