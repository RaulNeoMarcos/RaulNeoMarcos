import { FormGroup, AbstractControl } from '@angular/forms';

export class GenericValidator {
    constructor(private validationMessages: ValidationMessages) { }

    processarMensagens(container: FormGroup): DisplayMessage {
        let messages: DisplayMessage = {};
        
        for (let controlKey in container.controls) {
            if (container.controls.hasOwnProperty(controlKey)) {
                let c = container.controls[controlKey];

                if (c instanceof FormGroup) {
                    let childMessages = this.processarMensagens(c);
                    Object.assign(messages, childMessages);
                } else {
                    if (this.validationMessages[controlKey]) {
                        messages[controlKey] = '';
                        if ((c.dirty || c.touched) && c.errors) {
                            Object.keys(c.errors).forEach(messageKey => {
                                if (this.validationMessages[controlKey] && 
                                    this.validationMessages[controlKey][messageKey]) {
                                    const currentMessage = messages[controlKey] || '';
                                    messages[controlKey] = currentMessage + 
                                        this.validationMessages[controlKey][messageKey] + '<br />';
                                }
                            });
                            
                            // Remove o <br /> final se existir
                            if (messages[controlKey]?.endsWith('<br />')) {
                                messages[controlKey] = messages[controlKey].slice(0, -6);
                            }
                        }
                    }
                }
            }
        }
        return messages;
    }

    // Método alternativo mais eficiente usando Object.keys
    processarMensagensModerno(container: FormGroup): DisplayMessage {
        let messages: DisplayMessage = {};
        
        Object.keys(container.controls).forEach(controlKey => {
            const control = container.controls[controlKey];
            
            if (control instanceof FormGroup) {
                const childMessages = this.processarMensagensModerno(control);
                Object.assign(messages, childMessages);
            } else {
                const controlMessages = this.getControlMessages(controlKey, control);
                if (controlMessages) {
                    messages[controlKey] = controlMessages;
                }
            }
        });
        
        return messages;
    }

    private getControlMessages(controlKey: string, control: AbstractControl): string | null {
        const validationConfig = this.validationMessages[controlKey];
        
        if (!validationConfig) {
            return null;
        }
        
        if ((control.dirty || control.touched) && control.errors) {
            const errorMessages: string[] = [];
            
            Object.keys(control.errors).forEach(errorKey => {
                const message = validationConfig[errorKey];
                if (message) {
                    errorMessages.push(message);
                }
            });
            
            return errorMessages.length > 0 ? errorMessages.join('<br />') : null;
        }
        
        return null;
    }

    // Método para limpar mensagens de um campo específico
    limparMensagem(campo: string, messages: DisplayMessage): void {
        if (messages[campo]) {
            delete messages[campo];
        }
    }

    // Método para verificar se um campo tem erro específico
    hasError(container: FormGroup, campo: string, erro: string): boolean {
        const control = container.get(campo);
        return !!(control && control.errors && control.errors[erro] && (control.dirty || control.touched));
    }

    // Método para obter mensagem de erro específica
    getErrorMessage(container: FormGroup, campo: string): string {
        const control = container.get(campo);
        const validationConfig = this.validationMessages[campo];
        
        if (control && control.errors && validationConfig && (control.dirty || control.touched)) {
            const firstError = Object.keys(control.errors)[0];
            return validationConfig[firstError] || '';
        }
        
        return '';
    }
}

export interface DisplayMessage {
    [key: string]: string;
}

export interface ValidationMessages {
    [key: string]: {
        [key: string]: string;
    };
}

// Tipos específicos para validações comuns
export interface RequiredValidationMessage {
    required: string;
}

export interface MinLengthValidationMessage {
    minlength: string;
}

export interface MaxLengthValidationMessage {
    maxlength: string;
}

export interface EmailValidationMessage {
    email: string;
}

export interface PatternValidationMessage {
    pattern: string;
}

export interface MinValidationMessage {
    min: string;
}

export interface MaxValidationMessage {
    max: string;
}

// Tipo utilitário para combinar mensagens de validação
export type ValidationMessageSet = 
    | RequiredValidationMessage
    | MinLengthValidationMessage
    | MaxLengthValidationMessage
    | EmailValidationMessage
    | PatternValidationMessage
    | MinValidationMessage
    | MaxValidationMessage
    | { [key: string]: string };

// Exemplo de uso com tipagem forte
export class ImovelValidationMessages {
    static getValidationMessages(): ValidationMessages {
        return {
            titulo: {
                required: 'O título é obrigatório',
                minlength: 'O título deve ter no mínimo 3 caracteres',
                maxlength: 'O título deve ter no máximo 100 caracteres'
            },
            descricao: {
                required: 'A descrição é obrigatória',
                minlength: 'A descrição deve ter no mínimo 10 caracteres'
            },
            preco: {
                required: 'O preço é obrigatório',
                min: 'O preço deve ser maior que zero',
                pattern: 'Digite um valor válido'
            },
            email: {
                required: 'O e-mail é obrigatório',
                email: 'Digite um e-mail válido'
            }
        };
    }
}