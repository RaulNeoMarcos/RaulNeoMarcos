import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  credentials = {
    email: '',
    senha: ''
  };
  
  loading = false;
  errorMessage = '';
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.validarFormulario()) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        this.loading = false;
        // Redireciona para a página de imóveis após login
        this.router.navigate(['/imoveis']);
      },
      error: (error) => {
        this.loading = false;
        if (error.status === 401) {
          this.errorMessage = 'Email ou senha inválidos.';
        } else {
          this.errorMessage = 'Erro ao fazer login. Tente novamente mais tarde.';
        }
        console.error('Erro no login:', error);
      }
    });
  }

  validarFormulario(): boolean {
    if (!this.credentials.email.trim()) {
      this.errorMessage = 'Por favor, informe seu email.';
      return false;
    }
    
    if (!this.validarEmail(this.credentials.email)) {
      this.errorMessage = 'Por favor, informe um email válido.';
      return false;
    }
    
    if (!this.credentials.senha) {
      this.errorMessage = 'Por favor, informe sua senha.';
      return false;
    }
    
    if (this.credentials.senha.length < 6) {
      this.errorMessage = 'A senha deve ter pelo menos 6 caracteres.';
      return false;
    }
    
    return true;
  }

  validarEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  toggleShowPassword(): void {
    this.showPassword = !this.showPassword;
  }
}