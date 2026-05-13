import { inject, Injectable } from '@angular/core';
import { forkJoin } from 'rxjs';
import { AccountService } from './account.service';


@Injectable({
  providedIn: 'root'
})
export class InitService {
  private accountService = inject(AccountService);

  init() {
    // Initialization logic here
    return this.accountService.getUserInfo();

    // return forkJoin({ aula 146
    //   user: this.accountService.getUserInfo(),
    //   cart: this.cartService.getCart()
    // })
  }
}
