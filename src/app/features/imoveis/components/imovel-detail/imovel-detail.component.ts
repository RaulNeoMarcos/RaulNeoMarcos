import { Component, OnInit, inject, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSnackBarModule } from '@angular/material/snack-bar';

import { ImovelService } from '../../services/imovel.service';
import { ContatoService, ContatoRequest } from '../../../../core/services/contato.service';
import { Imovel } from '../../../../core/models/imovel.model';
import { ImageGalleryComponent } from '../../../../shared/components/image-gallery/image-gallery.component';
import { BusyService } from '../../../../core/services/busy.service';
import { SnackbarService } from '../../../../core/services/snackbar.service';
import { PhonePipe } from '../../../../core/pipes/phone.pipe';

@Component({
  selector: 'app-imovel-detail',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ImageGalleryComponent,
    PhonePipe,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatToolbarModule,
    MatSnackBarModule
  ],
  templateUrl: './imovel-detail.component.html',
  styleUrls: ['./imovel-detail.component.scss']
})
export class ImovelDetailComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private imovelService = inject(ImovelService);
  private contatoService = inject(ContatoService);
  private busyService = inject(BusyService);
  private snackbar = inject(SnackbarService);

  private destroy$ = new Subject<void>();

  imovel: Imovel | null = null;
  error = false;
  errorMessage = '';

  contatoData: ContatoRequest = {
    nome: '',
    email: '',
    telefone: '',
    mensagem: '',
    imovelId: '',
    imobiliariaId: ''
  };

  enviandoContato = false;
  contatoEnviado = false;
  contatoErro = false;
  mensagemFeedback = '';

  get imagensGaleria(): string[] {
    if (!this.imovel?.fotos || this.imovel.fotos.length === 0) {
      return ['assets/default-property.svg'];
    }
    return this.imovel.fotos.map(foto => foto.url);
  }

  get isLoading(): boolean {
    return this.busyService.loading;
  }

  ngOnInit(): void {
    this.loadImovelFromRoute();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadImovelFromRoute(): void {
    const id = this.route.snapshot.paramMap.get('id');
    
    if (!id || id === 'undefined' || id === 'null') {
      this.error = true;
      this.errorMessage = 'ID do imóvel inválido';
      return;
    }

    this.loadImovel(id);
  }

  loadImovel(id: string): void {
    this.imovelService.getImovel(id).pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (response) => {
        // Verifica se a resposta tem a estrutura de paginação ou é direta
        const imovelData = this.extractImovelData(response);
        
        if (imovelData) {
          this.imovel = imovelData;
          this.contatoData.imovelId = imovelData.id;
          this.contatoData.imobiliariaId = imovelData.imobiliariaId;
        } else {
          this.error = true;
          this.errorMessage = 'Dados do imóvel não encontrados';
        }
      },
      error: (err) => {
        this.error = true;
        
        if (err.error?.errors && Array.isArray(err.error.errors)) {
          this.errorMessage = err.error.errors[0];
        } else if (err.status === 404) {
          this.errorMessage = 'Imóvel não encontrado.';
        } else if (err.status === 0) {
          this.errorMessage = 'Erro de conexão. Verifique sua internet.';
        } else {
          this.errorMessage = 'Erro ao carregar detalhes do imóvel. Tente novamente.';
        }
      }
    });
  }

  private extractImovelData(response: any): Imovel | null {
    // Se a resposta já é o imóvel
    if (response && response.id && response.titulo) {
      return response as Imovel;
    }
    // Se a resposta tem a estrutura { result: [...] }
    if (response?.result && Array.isArray(response.result) && response.result.length > 0) {
      return response.result[0];
    }
    // Se a resposta tem a estrutura { data: {...} }
    if (response?.data && response.data.id) {
      return response.data;
    }
    return null;
  }

  getStatusColor(status: string): string {
    switch (status?.toLowerCase()) {
      case 'disponível':
      case 'disponivel':
        return 'primary';
      case 'vendido':
        return 'warn';
      case 'alugado':
        return 'accent';
      default:
        return '';
    }
  }

  formatarPreco(preco: number): string {
    if (!preco && preco !== 0) return 'R$ 0,00';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(preco);
  }

  formatarArea(area: number): string {
    if (!area) return '0';
    return area.toLocaleString('pt-BR');
  }

  formatPhone(event: any): void {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length <= 10) {
      value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    } else {
      value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    this.contatoData.telefone = value;
  }

  voltar(): void {
    this.router.navigate(['/imoveis']);
  }

  resetForm(): void {
    this.contatoEnviado = false;
    this.contatoErro = false;
    this.mensagemFeedback = '';
    this.contatoData = {
      nome: '',
      email: '',
      telefone: '',
      mensagem: '',
      imovelId: this.imovel?.id || '',
      imobiliariaId: this.imovel?.imobiliariaId || ''
    };
  }

  enviarContato(): void {
    if (!this.validarFormulario()) {
      return;
    }

    this.enviandoContato = true;

    this.contatoService.enviarContato(this.contatoData).pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (response) => {
        this.enviandoContato = false;
        this.contatoEnviado = true;
        this.mensagemFeedback = response?.message || 'Mensagem enviada com sucesso!';
        this.snackbar.success(this.mensagemFeedback);
      },
      error: (err) => {
        console.error('Erro ao enviar contato', err);
        this.enviandoContato = false;
        this.contatoErro = true;
        
        if (err.error?.errors && Array.isArray(err.error.errors)) {
          this.mensagemFeedback = err.error.errors[0];
        } else {
          this.mensagemFeedback = 'Erro ao enviar mensagem. Tente novamente mais tarde.';
        }
        
        this.snackbar.error(this.mensagemFeedback);
        
        setTimeout(() => {
          this.contatoErro = false;
        }, 5000);
      }
    });
  }

  validarFormulario(): boolean {
    if (!this.contatoData.nome?.trim()) {
      this.mensagemFeedback = 'Por favor, informe seu nome.';
      this.contatoErro = true;
      this.snackbar.error(this.mensagemFeedback);
      setTimeout(() => this.contatoErro = false, 3000);
      return false;
    }

    if (!this.contatoData.email?.trim() || !this.validarEmail(this.contatoData.email)) {
      this.mensagemFeedback = 'Por favor, informe um e-mail válido.';
      this.contatoErro = true;
      this.snackbar.error(this.mensagemFeedback);
      setTimeout(() => this.contatoErro = false, 3000);
      return false;
    }

    if (!this.contatoData.telefone?.trim()) {
      this.mensagemFeedback = 'Por favor, informe seu telefone.';
      this.contatoErro = true;
      this.snackbar.error(this.mensagemFeedback);
      setTimeout(() => this.contatoErro = false, 3000);
      return false;
    }

    if (!this.contatoData.mensagem?.trim()) {
      this.mensagemFeedback = 'Por favor, escreva uma mensagem.';
      this.contatoErro = true;
      this.snackbar.error(this.mensagemFeedback);
      setTimeout(() => this.contatoErro = false, 3000);
      return false;
    }

    return true;
  }

  validarEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
}