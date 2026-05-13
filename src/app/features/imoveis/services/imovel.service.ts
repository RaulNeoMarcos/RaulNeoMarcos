import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { BaseService } from '../../../core/services/base.service';
import { CaracteristicaImovel, Imovel, ImovelParams } from '../../../core/models/imovel.model';
import { Pagination } from '../../../core/models/pagination';

@Injectable({
  providedIn: 'root'
})
export class ImovelService extends BaseService {

  private apiUrl = `${environment.apiUrl}/imoveis`;
  //private http = inject(HttpClient);
  imovel = signal<Imovel | null>(null);

  isCaracteristicaImovelSelected = signal<boolean>(false);

  imovelCaracteristicas: CaracteristicaImovel[] = [
    { id: '1', nome: 'Piscina' },
    { id: '2', nome: 'Churrasqueira' },
    { id: '3', nome: 'Garagem' },
    { id: '4', nome: 'Jardim' },
    { id: '5', nome: 'Academia' },
    { id: '6', nome: 'Salão de Festas' },
    { id: '7', nome: 'Playground' },
    { id: '8', nome: 'Portaria 24h' },
    { id: '9', nome: 'Elevador' },
    { id: '10', nome: 'Área de Serviço' },
    { id: '11', nome: 'Ar Condicionado' },
    { id: '12', nome: 'Mobiliado' },
    { id: '13', nome: 'Vista para o Mar' },
    { id: '14', nome: 'Aceita Animais' },
    { id: '15', nome: 'Pé Direito Alto' },
    { id: '16', nome: 'Iluminação Natural' },
    { id: '17', nome: 'Acabamento de Luxo' },
    { id: '18', nome: 'Sistema de Segurança' },
    { id: '19', nome: 'Área Gourmet' },
    { id: '20', nome: 'Home Office' },
    { id: '21', nome: 'Varanda' },
    { id: '22', nome: 'Depósito' },
    { id: '23', nome: 'Vista Panorâmica' },
    { id: '24', nome: 'Piso de Madeira' },
    { id: '25', nome: 'Piso de Porcelanato' },
    { id: '26', nome: 'Piso Laminado' },
  ];

  constructor(private http: HttpClient) {
    super();
  }

  // getImoveis(): Observable<Imovel[]> {
  //   return this.http.get<Imovel[]>(this.apiUrl, super.ObterHeaderJson())
  //     .pipe(
  //       //map(super.extractData),
  //       catchError(super.serviceError.bind(this)));
  // }

  getImoveis(imovelParams: ImovelParams): Observable<Pagination<Imovel>> {
    let params = new HttpParams();

    if (imovelParams.caracteristicas && imovelParams.caracteristicas.length > 0) {
      params = params.append('caracteristicas', imovelParams.caracteristicas.join(','));
      this.isCaracteristicaImovelSelected.set(true);
    } else {
      this.isCaracteristicaImovelSelected.set(false);
    }

    if (imovelParams.sort) {
      params = params.append('sort', imovelParams.sort);
    }

    params = params.append('pageIndex', imovelParams.pageIndex);
    params = params.append('pageSize', imovelParams.pageSize);

    return this.http.get<Pagination<Imovel>>(this.apiUrl, { params: params, headers: super.ObterAuthHeaderJsonGet() })
      .pipe(
        map(super.extractData),
        catchError(super.serviceError)
      );
  }

  getImovel(id: string): Observable<Imovel> {
    return this.http.get<Imovel>(`${this.apiUrl}/${id}`, super.ObterHeaderJson())
      .pipe(
        //map(super.extractData),
        catchError(super.serviceError.bind(this)));
  }

  createImovel(imovel: Imovel): Observable<Imovel> {
    return this.http.post<Imovel>(this.apiUrl, imovel, super.ObterAuthHeaderJson())
      .pipe(
        map(super.extractData),
        catchError(super.serviceError.bind(this)));
  }

  updateImovel(id: string, imovel: Imovel): Observable<Imovel> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, imovel, super.ObterAuthHeaderJson())
      .pipe(
        map(super.extractData),
        catchError(super.serviceError.bind(this)));
  }

  deleteImovel(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, super.ObterAuthHeaderJson())
      .pipe(
        map(super.extractData),
        catchError(super.serviceError.bind(this)));
  }

  getImoveisDestaque(): Observable<Imovel[]> {
    return this.http.get<Imovel[]>(`${this.apiUrl}?destaque=true`, super.ObterHeaderJson())
      .pipe(
        map(super.extractData),
        catchError(super.serviceError.bind(this)));
  }
}