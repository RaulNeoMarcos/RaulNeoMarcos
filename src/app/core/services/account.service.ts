import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Subject, tap } from 'rxjs';
import { BaseService } from './base.service';
import { environment } from '../../../environments/environment';
import { Endereco, User } from '../models/user';
import { RefreshTokenModel } from '../models/refreshTokenModel';

@Injectable({
  providedIn: 'root'
})
export class AccountService extends BaseService {
  baseUrl = environment.apiUrl + 'account/';
  private http = inject(HttpClient);
  currentUser = signal<User | null>(null);

  public $refreshToken = new Subject<boolean>();

  constructor() {
    super();

    // this.$refreshToken.subscribe(res => {
    //   var dados = JSON.parse(localStorage.getItem('devio.refreshToken'));

    //   var model = <RefreshTokenModel>{
    //     oldToken: localStorage.getItem('devio.token'),
    //     refreshToken: dados.refreshToken
    //   }

    //   this.refreshToken(model);
    // });

  }


  // login(email: string, password: string) {
  //   return this.http.post<User>(this.baseUrl + 'account/login', { email, password }).pipe(
  //     tap(user => this.currentUser.set(user))
  //   );
  // }

  login(values: any) {
    // let params = new HttpParams();
    // params = params.append('useCookies', true);
    // return this.http.post<User>(this.baseUrl + 'login', values, { params }).pipe(
    //   tap(user => this.currentUser.set(user))
    // );
    return this.http.post<User>(this.baseUrl + 'login', values, super.ObterHeaderJson())
      .pipe(
        map(this.extractData),
        catchError(this.serviceError)
      );

    //tap(user => this.currentUser.set(user))

  }

  register(values: any) {
    return this.http.post<User>(this.baseUrl + 'cadastro', values).pipe(
      tap(user => this.currentUser.set(user))
    );
  }

  refreshToken(refreshToken: RefreshTokenModel) {
    return this.http.post<any>(this.baseUrl + 'login/refresh-token', refreshToken, this.ObterHeaderJson())
      .pipe(map((user) => {

        var dadosUsuario = this.LocalStorage.obterUsuario();

        if (dadosUsuario)
          user.data.userToken = dadosUsuario;

        this.LocalStorage.salvarDadosLocaisUsuario(user.data);

        return user;
      }));
  }

  getUserInfo() {
    return this.http.get<User>(this.baseUrl + 'user-info')
      .pipe(
        map(user => {
          this.currentUser.set(user);
          console.log(this.currentUser);
          return user;
        }),
        //tap(user => this.currentUser.set(user))
      );
  }

  logout() {
    this.currentUser.set(null);
    return this.http.post(this.baseUrl + 'account/logout', {});
  }

  updateAddress(address: Endereco) {
    return this.http.put<User>(this.baseUrl + 'account/address', address);
    // .pipe(
    //   tap(user => this.currentUser.set(user))
    // );
  }

  getAuthState() {
    return this.http.get<{ isAuthenticated: boolean }>(this.baseUrl + 'auth-status');
  }
}