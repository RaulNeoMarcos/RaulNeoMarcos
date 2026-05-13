import { Component, ElementRef, inject, OnInit, ViewChildren } from '@angular/core';
import { FormBuilder, FormControlName, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BusyService } from '../../../../core/services/busy.service';
import { ImovelService } from '../../services/imovel.service';
import { SnackbarService } from '../../../../core/services/snackbar.service';
import { ImovelBaseComponent } from '../../imovel-form.base.component';
import { AcoesApi } from '../../../../core/models/acoes-api';
import { Imovel, LerImovel } from '../../../../core/models/imovel.model';

@Component({
  selector: 'app-imovel-edit-dialog',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDivider,
    //MatCheckbox,
    MatButton,
    MatIcon,
  ],
  templateUrl: './imovel-edit-dialog.component.html',
  styleUrl: './imovel-edit-dialog.component.scss'
})
export class ImovelEditDialogComponent extends ImovelBaseComponent implements OnInit {
  @ViewChildren(FormControlName, { read: ElementRef })
  formInputElements!: ElementRef[];

  private dialogRef = inject(MatDialogRef<ImovelEditDialogComponent>);
  data = inject(MAT_DIALOG_DATA);
  private readonly busyService = inject(BusyService);
  private readonly imovelService = inject(ImovelService);
  private readonly snackbar = inject(SnackbarService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  operacao: AcoesApi = this.route.snapshot.data['claim']?.['valor'];
  generos = ['Masculino', 'Feminino', 'Outro'];

  constructor(private fb: FormBuilder) {
    super();
  }

  ngOnInit(): void {
    this.imovelForm = this.fb.group({
      id: [''],
      titulo: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(30)]],
      // email: ['', [Validators.required, Validators.email]],
      // telefone: [''],
      // dataNascimento: ['', Validators.required],
      // endereco: [''],
      // cpf: ['', Validators.required],
      // genero: ['', Validators.required],
      // numeroPlanoSaude: [''],
      // alergias: [''],
      // medicamentos: [''],
      // historicoMedico: [''],
      // pictureUrl: ['']
    });

    debugger;
    this.operacao = this.data.operacao;

    if (this.operacao !== AcoesApi.Adicionar) {
      this.lerImovel = this.route.snapshot.data['imovel'] as LerImovel;
      this.preencherForm();
    }

    if (this.operacao === AcoesApi.ObterPorId) {
      setTimeout(() => this.imovelForm.disable(), 0);
    }
  }

  ngAfterViewInit(): void {
    super.configurarValidacaoFormularioBase(this.formInputElements, this.imovelForm);
  }

  preencherForm(): void {
    this.imovelForm.patchValue(this.lerImovel);
  }

  salvar(): void {
    this.imovelForm.markAllAsTouched();
    super.validarFormulario(this.imovelForm);

    if (this.imovelForm.dirty && this.imovelForm.valid) {
      const formValue = this.imovelForm.value;

      const formData = new FormData();

      // for (const field of this.formFields) {
      //   const value = this.imovelForm.get(field.controlName)?.value;
      //   if (field.type === 'file') {
      //     formData.append(field.controlName, value); // File
      //   } else if (Array.isArray(value)) {
      //     formData.append(field.controlName, JSON.stringify(value)); // Chips
      //   } else {
      //     formData.append(field.controlName, value);
      //   }
      // }


      const imovel: Imovel = {
        ...formValue,

        cpf: formValue.cpf.replace(/[.\-\/]/g, ''),
        alergias: formValue.alergias?.split(',').map((a: string) => a.trim()),
        medicamentos: formValue.medicamentos?.split(',').map((m: string) => m.trim()),
        id: this.operacao === AcoesApi.Atualizar ? this.lerImovel.id : undefined
      };
      
      const request$ = this.operacao === AcoesApi.Adicionar
        ? this.imovelService.createImovel(imovel)
        : this.imovelService.updateImovel(imovel.id, imovel);

      request$.subscribe({
        next: (res: any) => this.processarSucesso(res),
        error: (err: any) => this.processarFalha(err),
      });

      this.mudancasNaoSalvas = false;
    }
  }

  processarSucesso(response: any): void {
    this.errors = [];

    const mensagem =
      this.operacao === AcoesApi.Adicionar
        ? 'Imovel cadastrado com sucesso!'
        : 'Imovel atualizado com sucesso!';

    this.snackbar.success(mensagem);

    this.router.navigateByUrl('/imovels/listar-todos', {
      state: this.operacao === AcoesApi.Adicionar
        ? { close_tab: '/imovels/adicionar-novo' }
        : undefined
    });
  }

  processarFalha(fail: any): void {
    this.errors = fail.error?.errors ?? ['Erro inesperado'];
    document.querySelector('.main-content')?.scrollIntoView();
  }

  apresentarBotaoSubmit(): boolean {
    return this.operacao !== AcoesApi.ObterPorId;
  }

  close(): void {
    this.dialogRef.close([]);
  }
}
