import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms'; // Adicione ReactiveFormsModule
import { AuthService } from '../../features/auth/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule], // Use ReactiveFormsModule
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  showSubNav = true;
  termoBusca = new FormControl(''); // Reactive Form Control

  constructor(
    public authService: AuthService,
    private router: Router
  ) { }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/imoveis']);
  }

  buscarImoveis(): void {
    debugger;
    const termo = this.termoBusca.value?.trim();
    if (termo) {
      this.router.navigate(['/imoveis'], { 
        queryParams: { search: termo } 
      });
    }
  }
}