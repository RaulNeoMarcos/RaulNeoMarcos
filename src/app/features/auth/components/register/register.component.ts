import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  userData = {
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: '',
    role: 'visitante' // visitante, corretor, admin
  };
  
  loading = false;
  errorMessage = '';
  successMessage = '';
  showPassword = false;
  showConfirmPassword = false;

  roles = [
    { value: 'visitante', label: 'Visitante (apenas consultar imóveis)' },
    { value: 'corretor', label: 'Corretor (gerenciar meus imóveis)' },
    { value: 'admin', label: 'Administrador (gerenciar tudo)' }
  ];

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
    this.successMessage = '';

    const { confirmarSenha, ...dadosRegistro } = this.userData;

    this.authService.register(dadosRegistro).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Cadastro realizado com sucesso! Redirecionando para o login...';
        
        // Limpar formulário
        this.userData = {
          nome: '',
          email: '',
          senha: '',
          confirmarSenha: '',
          role: 'visitante'
        };
        
        // Redirecionar para login após 2 segundos
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (error) => {
        this.loading = false;
        if (error.status === 400 && error.error === 'Email já cadastrado.') {
          this.errorMessage = 'Este e-mail já está cadastrado. Use outro e-mail ou faça login.';
        } else {
          this.errorMessage = 'Erro ao cadastrar. Tente novamente mais tarde.';
        }
        console.error('Erro no registro:', error);
      }
    });
  }

  validarFormulario(): boolean {
    // Validar nome
    if (!this.userData.nome.trim()) {
      this.errorMessage = 'Por favor, informe seu nome completo.';
      return false;
    }
    
    if (this.userData.nome.trim().length < 3) {
      this.errorMessage = 'O nome deve ter pelo menos 3 caracteres.';
      return false;
    }
    
    // Validar email
    if (!this.userData.email.trim()) {
      this.errorMessage = 'Por favor, informe seu email.';
      return false;
    }
    
    if (!this.validarEmail(this.userData.email)) {
      this.errorMessage = 'Por favor, informe um email válido.';
      return false;
    }
    
    // Validar senha
    if (!this.userData.senha) {
      this.errorMessage = 'Por favor, informe sua senha.';
      return false;
    }
    
    if (this.userData.senha.length < 6) {
      this.errorMessage = 'A senha deve ter pelo menos 6 caracteres.';
      return false;
    }
    
    // Validar confirmação de senha
    if (this.userData.senha !== this.userData.confirmarSenha) {
      this.errorMessage = 'As senhas não conferem.';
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

  toggleShowConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
}