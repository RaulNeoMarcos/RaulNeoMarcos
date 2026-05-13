import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface ContatoRequest {
  nome: string;
  email: string;
  telefone: string;
  mensagem: string;
  imovelId: string;
  imobiliariaId: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContatoService {
  constructor() { }

  enviarContato(data: ContatoRequest): Observable<{ success: boolean; message: string }> {
    // Aqui você implementaria a chamada real para sua API
    // Por enquanto, vamos simular o envio
    
    console.log('Enviando contato:', data);
    
    // Simula um delay de rede
    return new Observable(observer => {
      setTimeout(() => {
        observer.next({ 
          success: true, 
          message: 'Mensagem enviada com sucesso! A imobiliária entrará em contato em breve.' 
        });
        observer.complete();
      }, 1500);
    });
    
    // Implementação real seria algo como:
    // return this.http.post(`${this.apiUrl}/contato`, data);
  }
}