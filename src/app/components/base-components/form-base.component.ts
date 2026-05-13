import { ElementRef } from "@angular/core";
import { AbstractControl, FormGroup } from "@angular/forms";
import { Observable, fromEvent, merge } from "rxjs";
import { DisplayMessage, GenericValidator, ValidationMessages } from "../../core/utils/generic-form-validation";
import { GeneralUtils } from "../../core/utils/general-utils";


export abstract class FormBaseComponent {
    displayMessage: DisplayMessage = {};
    validationMessages: ValidationMessages = {};
    genericValidator: GenericValidator = new GenericValidator(
        this.validationMessages,
    );
    mudancasNaoSalvas: boolean = false;

    protected configurarMensagensValidacaoBase(
        validationMessages: ValidationMessages
    ) {
        this.genericValidator = new GenericValidator(validationMessages);
    }

    protected configurarValidacaoFormularioBase(
        formInputElements: ElementRef[],
        formGroup: FormGroup
    ) {
        setTimeout(() => {
            let controlFocus: Observable<any>[] = formInputElements.map(
                (formControl: ElementRef) => {
                    if (formControl.nativeElement.localName == "app-select")
                        return fromEvent(formControl.nativeElement.querySelector("mat-select"), "focus");
                    else
                        return fromEvent(formControl.nativeElement, "focus");
                });

            merge(...controlFocus).subscribe(() => {
                this.mudancasNaoSalvas = true;
            });

        }, 200);

    }

    public clearValidationMessage() {
        var mensagens = document.querySelectorAll('mat-error');

        mensagens.forEach(f => {
            f.remove();
        });
    }

    public validarFormulario(formGroup: FormGroup) {

        this.ValidarData(formGroup);
        this.displayMessage = this.genericValidator.processarMensagens(formGroup);
        this.FocusCampoInvalido(formGroup);
    }

    public FocusCampoInvalido(formGroup: FormGroup) {

        for (const key of Object.keys(formGroup.controls)) {
            if (formGroup.controls[key].invalid) {
                if (document.querySelector('[formControlName="' + key + '"]'))
                    setTimeout(() => {
                        (document.querySelector('[formControlName="' + key + '"]') as HTMLInputElement).focus();
                    }, 200);
                break;
            }
        }
    }

    public ValidarData(formGroup: FormGroup) {
        for (const key of Object.keys(formGroup.controls)) {
            const element = document.querySelector('[formControlName="' + key + '"]');
            if (element) {
                if (element.classList.contains("mat-datepicker-input")) {

                    var value = (element as any).value;

                    const control = formGroup.get(key);
                    const validatorFn = control && control.validator ? control.validator({} as AbstractControl) : null;

                    if (validatorFn && validatorFn["required"] && (value == null || value == ''))
                        return;
                    else if (value == null || value == '')
                        formGroup.controls[key].setErrors(null);
                    else if (!GeneralUtils.DataValid(value))
                        formGroup.controls[key].setErrors({ 'invalidDate': true });
                    else
                        formGroup.controls[key].setErrors(null);
                }
            }
        }
    }

    public BlurMoneyLocale(event: any) {
        if (event.target.value == "")
            event.target.value = 'R$ ';

        if (event.target.value !== 'R$ ') {
            var noPrefix = String(event.target.value).replace('R$ ', '').replace(/\./g, '').replace(',', '.');

            event.target.value = 'R$ ' + parseFloat(noPrefix).toLocaleString('pt-br', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
    }

    public ClickMoneyLocale(event: any) {
        if (event.target.value !== 'R$ ') {
            if (String(event.target.value).length != event.target.selectionEnd)
                event.target.selectionStart = event.target.selectionStart + String(event.target.value).length;
        }
    }

    public LoadMoneyLocale(value: any) {
        if (typeof (value) == 'undefined')
            return 0;

        if (String(value)) {
            var noPrefix = String(value).replace('R$ ', '').replace(/\./g, '').replace(',', '.');

            return 'R$ ' + parseFloat(noPrefix).toLocaleString('pt-br', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }

        return 0;
    }

    

}
