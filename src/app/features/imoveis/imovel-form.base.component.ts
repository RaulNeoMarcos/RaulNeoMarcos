import { FormGroup } from '@angular/forms';
import { ElementRef } from '@angular/core';
import { Imovel, LerImovel } from '../../core/models/imovel.model';
import { FormBaseComponent } from '../../components/base-components/form-base.component';
//import { utilsBr } from 'js-brasil';

export abstract class ImovelBaseComponent extends FormBaseComponent {

    imovel!: Imovel;
    lerImovel!: LerImovel;
    errors: any[] = [];
    imovelForm!: FormGroup;
    formResult = '';

    //MASKS = utilsBr.MASKS;

    constructor() {
        super();

        this.validationMessages = {
            titulo: {
                required: 'Informe o título do imovel.',
                minlength: 'O título deve ter no mínimo 3 caracteres.',
                maxlength: 'O título pode ter no máximo 30 caracteres.'
            },
            // email: {
            //     required: 'Informe o e-mail.',
            //     email: 'O e-mail informado não é válido.'
            // },
            // telefone: {
            //     pattern: 'O telefone deve estar no formato (99) 99999-9999.'
            // },
            // dataNascimento: {
            //     required: 'Informe a data de nascimento.'
            // },
            // endereco: {
            //     required: 'Informe o endereço.'
            // },
            // cpf: {
            //     required: 'Informe o CPF.',
            //     pattern: 'O CPF informado não é válido.'
            // },
            // genero: {
            //     required: 'Selecione o gênero.'
            // },
            // numeroPlanoSaude: {
            //     maxlength: 'O número do plano pode ter no máximo 20 caracteres.'
            // },
            // alergias: {
            //     maxlength: 'A lista de alergias pode ter no máximo 200 caracteres.'
            // },
            // medicamentos: {
            //     maxlength: 'A lista de medicamentos pode ter no máximo 200 caracteres.'
            // },
            // historicoMedico: {
            //     maxlength: 'O histórico médico pode ter no máximo 500 caracteres.'
            // },
            // pictureUrl: {
            //     pattern: 'A URL da imagem não é válida.'
            // }
        };

        super.configurarMensagensValidacaoBase(this.validationMessages);
    }

    protected configurarValidacaoFormulario(formInputElements: ElementRef[]) {
        super.configurarValidacaoFormularioBase(formInputElements, this.imovelForm);
    }
}


