import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterModule, Router } from '@angular/router'; // Adicione Router
import { ImovelService } from '../../services/imovel.service';
import { Imovel, ImovelParams, CaracteristicaImovel } from '../../../../core/models/imovel.model';
import { BusyService } from '../../../../core/services/busy.service';
import { SnackbarService } from '../../../../core/services/snackbar.service';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCard, MatCardActions, MatCardContent, MatCardFooter, MatCardHeader, MatCardModule, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuTrigger, MatMenuModule } from '@angular/material/menu';
import { MatSelectionList, MatListOption } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ImovelFiltersDialogComponent } from '../imovel-filters-dialog/imovel-filters-dialog.component';
import { ImovelDeleteDialogComponent } from '../imovel-delete-dialog/imovel-delete-dialog.component';
import { AcoesApi } from '../../../../core/models/acoes-api';
import { ImovelEditDialogComponent } from '../imovel-edit-dialog/imovel-edit-dialog.component';
import { EmptyStateComponent } from '../../../../components/empty-state/empty-state.component';
import { SelectionModel } from '@angular/cdk/collections';
import { ImovelCaracteristicaComponent } from '../imovel-caracteristica/imovel-caracteristica.component';
import { PhonePipe } from '../../../../core/pipes/phone.pipe';
import { ImageFallbackPipe } from '../../../../core/pipes/image-fallback.pipe';


@Component({
  selector: 'app-imovel-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    EmptyStateComponent,
    ImovelCaracteristicaComponent,
    PhonePipe, 
    ImageFallbackPipe,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    MatCardFooter,
    MatChipsModule,
    MatButton,
    MatIcon,
    MatMenu,
    MatSelectionList,
    MatListOption,
    MatMenuTrigger,
    MatTableModule,
    MatCheckboxModule,
    MatSortModule,
    MatPaginator,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatButtonToggleModule,
    DatePipe,
    RouterLink
  ],
  templateUrl: './imovel-list.component.html',
  styleUrls: ['./imovel-list.component.scss']
})
export class ImovelListComponent implements OnInit {
  private imovelService = inject(ImovelService);
  private router = inject(Router);
  busyService = inject(BusyService);
  private snackbar = inject(SnackbarService);
  private diologService = inject(MatDialog);

  imoveis: Imovel[] = [];
  imovelParams = new ImovelParams();
  filteredImoveis: Imovel[] = [];

  displayedColumns: string[] = ['select', 'id', 'titulo', 'acoes'];
  displayedColumnsTableView: string[] = [
    'select', 
    'imagem', 
    'titulo', 
    // 'endereco', 
    'tipo', 
    'preco', 
    'detalhes', 
    'status', 
    // 'dataCriacao', 
    //'imobiliaria', 
    'acoes'
  ];
  
  dataSource = new MatTableDataSource<Imovel>();
  selection = new SelectionModel<Imovel>(true, []);
  
  resultsLength = 0;
  isLoadingResults = true;
  isRateLimitReached = false;
  imoveisCount: number = 0;

  sortOptions = [
    { value: 'titulo', viewValue: 'Título' },
    { value: 'preco', viewValue: 'Preço (menor para maior)' },
    { value: '-preco', viewValue: 'Preço (maior para menor)' },
    { value: 'dataCriacao', viewValue: 'Data de cadastro (mais recente)' },
    { value: '-dataCriacao', viewValue: 'Data de cadastro (mais antigo)' },
    { value: 'area', viewValue: 'Área construída' },
    { value: 'cidade', viewValue: 'Cidade' },
    { value: 'quartos', viewValue: 'Número de quartos' }
  ]

  pageSizeOptions = [5, 10, 15, 20, 25, 50];
  modoVisualizacao: string = 'cards';

  constructor() { }

  ngOnInit(): void {
    this.initializeImoveis();
  }

  initializeImoveis(): void {
    this.loadImoveis();
  }

  loadImoveis(): void {
    this.imovelService.getImoveis(this.imovelParams).subscribe({
      next: (data) => {
        console.log('Imóveis carregados:', data.result.length);
        this.imoveis = data.result;
        this.filteredImoveis = data.result;
        this.imoveisCount = data.count || data.result.length;
        this.dataSource.data = this.imoveis;
      },
      error: (error) => {
        console.error('Erro ao carregar imóveis', error);
        this.snackbar.error('Erro ao carregar imóveis');
      },
      complete: () => {
        console.log('Requisição de imóveis concluída');
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  openFilterDialog(): void {
    const dialogRef = this.diologService.open(ImovelFiltersDialogComponent, {
      width: '800px',
      height: '400px',
      data: {
        selectedCaracteristicas: this.imovelParams.caracteristicas || [],
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.imovelParams.caracteristicas = result || [];
        this.imovelParams.pageIndex = 1;
        this.loadImoveis();
      }
    });
  }

  openEditDialog(imovelId: string, nomeImovel: string): void {
    const dialogRef = this.diologService.open(ImovelEditDialogComponent, {
      width: '90vw',
      maxWidth: '600px',
      height: 'auto',
      maxHeight: '90vh',
      data: {
        imovelId: imovelId,
        nomeImovel: nomeImovel,
        operacao: AcoesApi.Atualizar
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.snackbar.success('Imóvel atualizado com sucesso!');
        this.imovelParams.pageIndex = 1;
        this.loadImoveis();
      }
    });
  }

  openDeleteDialog(imovelId: string, nomeImovel: string): void {
    const dialogRef = this.diologService.open(ImovelDeleteDialogComponent, {
      width: '800px',
      height: '300px',
      data: {
        imovelId: imovelId,
        nomeImovel: nomeImovel
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.snackbar.success('Imóvel excluído com sucesso!');
        this.imovelParams.pageIndex = 1;
        this.loadImoveis();
      }
    });
  }

  onPageChanged(event: any): void {
    this.imovelParams.pageIndex = event.pageIndex + 1;
    this.imovelParams.pageSize = event.pageSize;
    this.loadImoveis();
  }

  // Método corrigido para ordenação
  onSortChange(event: any): void {
    // O event para mat-selection-list com multiple=false
    const selectedOption = event.options[0];
    if (selectedOption && selectedOption.value) {
      this.imovelParams.sort = selectedOption.value;
      this.imovelParams.pageIndex = 1;
      this.loadImoveis();
    }
  }

  // Método alternativo para usar com o menu original
  orSortChange(event: any): void {
    // Para compatibilidade com o código existente
    const selectedOption = event?.options?.[0];
    if (selectedOption && selectedOption.value) {
      this.imovelParams.sort = selectedOption.value;
      this.imovelParams.pageIndex = 1;
      this.loadImoveis();
    }
  }

  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  toggleAllRows(): void {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }
    this.selection.select(...this.dataSource.data);
  }

  checkboxLabel(row?: Imovel): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id}`;
  }

  hasActiveFilters(): boolean | undefined {
    return this.imovelParams.caracteristicas && this.imovelParams.caracteristicas.length > 0;
  }

  refreshImoveis(): void {
    this.loadImoveis();
  }

  viewImovel(id: string): void {
    this.router.navigate(['/imovel', id]);
  }

  onImageError(event: any): void {
    event.target.src = 'https://thumbs.dreamstime.com/b/constru%C3%A7%C3%A3o-abstrata-da-casa-3488694.jpg';
  }

  formatarPreco(preco: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(preco);
  }

  aplicarFiltros(): void {
    this.filteredImoveis = this.imoveis.filter(imovel => {
      let match = true;
      // Implemente seus filtros aqui
      return match;
    });
  }

  limparFiltros(): void {
    this.filteredImoveis = this.imoveis;
  }
}