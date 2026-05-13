import moment from 'moment';

export class GeneralUtils {

    public static StringParaDecimal(input: string | null): any {
        if (input === null) return 0;

        input = input.replace(/\./g, '');
        input = input.replace(/,/g, '.');
        return parseFloat(input);
    }

    public static DecimalParaString(input: { toString: () => string; }): any {
        var ret = (input) ? input.toString().replace(".", ",") : null;
        if (ret) {
            var decArr = ret.split(",");
            if (decArr.length > 1) {
                var dec = decArr[1].length;
                if (dec === 1) { ret += "0"; }
            }
        }
        return ret;
    }



    public static formatData(dataISO: string, comTraco: boolean = true): string {
        if (dataISO == null)
            return "";

        const formatosAceitos = [
            moment.ISO_8601,
            'DD/MM/YY',
            'DD/MM/YYYY',
            'DDMMYY',
            'DDMMYYYY',
            'DD-MM-YY',
            'DD-MM-YYYY'
        ];

        const data = moment(dataISO, formatosAceitos, true); // 'true' ativa parsing estrito

        if (data.isValid() === false)
            return dataISO;

        return comTraco ? data.format('YYYY-MM-DD') : data.format('DD/MM/YYYY');
    }

    public static formatDataHora(dataISO: string): string {
        if (dataISO == null)
            return "";

        const format = "DD/MM/YYYY HH:mm:ss"
        var dateTime = moment(dataISO).format(format);

        return dateTime;
    }

    public static formatDataHoraX(dataISO: string): string {
        if (dataISO == null)
            return "";

        const format = "HH:mm"
        var dateTime = moment(dataISO).format(format);

        return dateTime;
    }

    public static DataValid(dataValue: string): boolean {
        if (dataValue == null)
            false;

        let data: moment.Moment;
        data = moment(dataValue, ["DD/MM/YYYY"], true);

        return data.isValid();
    }

    public static jsonEscapeUTF(s: any) {
        return s.replace(/[^\x20-\x7F]/g, (x: { codePointAt: (arg0: number) => { (): any; new(): any; toString: { (arg0: number): string; new(): any; }; }; }) => "\\u" + ("000" + x.codePointAt(0).toString(16)).toUpperCase().slice(-4))
    }

    /* Transforma em base 64. Problema de caracter especial */
    public static u_btoa(buffer: any) {
        var binary = [];
        var bytes = new Uint8Array(buffer);
        for (var i = 0, il = bytes.byteLength; i < il; i++) {
            binary.push(String.fromCharCode(bytes[i]));
        }
        return btoa(binary.join(''));
    }

    /* Forca a recodificacao para utf8 - problema de caracter especial */
    public static encodeUtf8(text: string) {
        var _utf8 = new TextEncoder();

        return _utf8.encode(text);
    }

    public static montarEnderecoCompleto(tipoEndereco: string, endereco: string, numero: string, complemento: string) {
        var enderecoCompleto = '';

        if (typeof (tipoEndereco) != 'undefined' && tipoEndereco && tipoEndereco != '')
            enderecoCompleto += tipoEndereco;

        if (typeof (endereco) != 'undefined' && endereco && endereco != '')
            enderecoCompleto += enderecoCompleto.length > 0 ? ' ' + endereco : endereco;

        if (typeof (numero) != 'undefined' && numero && numero != '')
            enderecoCompleto += enderecoCompleto.length > 0 ? ', ' + numero : numero;

        if (typeof (complemento) != 'undefined' && complemento && complemento != '')
            enderecoCompleto += enderecoCompleto.length > 0 ? ' ' + complemento : complemento;

        return enderecoCompleto;
    }

    public static montarEnderecoCompletoTotal(tipoEndereco: string, endereco: string, numero: string, complemento: string, bairro: string, cidade: string, estado: string, cep: string) {
        var enderecoCompleto = '';

        if (typeof (tipoEndereco) != 'undefined' && tipoEndereco && tipoEndereco != '')
            enderecoCompleto += tipoEndereco;

        if (typeof (endereco) != 'undefined' && endereco && endereco != '')
            enderecoCompleto += enderecoCompleto.length > 0 ? ' ' + endereco : endereco;

        if (typeof (numero) != 'undefined' && numero && numero != '')
            enderecoCompleto += enderecoCompleto.length > 0 ? ', ' + numero : numero;

        if (typeof (complemento) != 'undefined' && complemento && complemento != '')
            enderecoCompleto += enderecoCompleto.length > 0 ? ' - ' + complemento : complemento;

        if (typeof (bairro) != 'undefined' && bairro && bairro != '')
            enderecoCompleto += enderecoCompleto.length > 0 ? ' - ' + bairro : bairro;

        if (typeof (cidade) != 'undefined' && cidade && cidade != '')
            enderecoCompleto += enderecoCompleto.length > 0 ? ' - ' + cidade : cidade;

        if (typeof (estado) != 'undefined' && estado && estado != '')
            enderecoCompleto += enderecoCompleto.length > 0 ? ' - ' + estado : estado;

        if (typeof (cep) != 'undefined' && cep && cep != '')
            enderecoCompleto += enderecoCompleto.length > 0 ? ', ' + cep : cep;

        return enderecoCompleto;
    }

    public static validarHorario(horaInicial: any, horaFinal: any): boolean {
        if (!horaInicial || !horaFinal) {
            return false; // Retorna falso se algum dos valores estiver ausente
        }

        // Divide os horários no formato "HH:mm"
        const [horaI, minutoI] = horaInicial.split(':').map(Number);
        const [horaF, minutoF] = horaFinal.split(':').map(Number);

        // Valida se os valores estão dentro do intervalo correto
        if (isNaN(horaI) || isNaN(minutoI) || isNaN(horaF) || isNaN(minutoF)) {
            return false;
        }

        if (horaI < 0 || horaI > 23 || minutoI < 0 || minutoI > 59 ||
            horaF < 0 || horaF > 23 || minutoF < 0 || minutoF > 59) {
            return false;
        }

        // Cria objetos Date para comparar horários
        const dataInicial = new Date();
        dataInicial.setHours(horaI, minutoI, 0);

        const dataFinal = new Date();
        dataFinal.setHours(horaF, minutoF, 0);

        return dataFinal > dataInicial; // Retorna true se a horaFinal for maior que horaInicial
    }

    public static validarDataHorario(dataInicial: any, horaInicial: any, dataFinal: any, horaFinal: any): boolean {
        if (!dataInicial || !horaInicial || !dataFinal || !horaFinal) {
            return false; // Retorna falso se algum dos valores estiver ausente
        }

        // Extrai apenas a parte da data (antes do "T" no formato ISO)
        const dataInicialFormatada = dataInicial.split("T")[0];
        const dataFinalFormatada = dataFinal.split("T")[0];

        // Divide as datas no formato "YYYY-MM-DD"
        const [anoI, mesI, diaI] = dataInicialFormatada.split('-').map(Number);
        const [anoF, mesF, diaF] = dataFinalFormatada.split('-').map(Number);

        // Divide os horários no formato "HH:mm"
        const [horaInit, minutoI] = horaInicial.split(':').map(Number);
        const [horaFin, minutoF] = horaFinal.split(':').map(Number);

        // Valida se os valores são números válidos
        if (isNaN(anoI) || isNaN(mesI) || isNaN(diaI) || isNaN(horaInit) || isNaN(minutoI) ||
            isNaN(anoF) || isNaN(mesF) || isNaN(diaF) || isNaN(horaFin) || isNaN(minutoF)) {
            return false;
        }

        // Cria objetos Date para comparação
        const dataHoraInicial = new Date(anoI, mesI - 1, diaI, horaInit, minutoI, 0);
        const dataHoraFinal = new Date(anoF, mesF - 1, diaF, horaFin, minutoF, 0);

        return dataHoraFinal > dataHoraInicial; // Retorna true se a data/hora final for maior que a inicial
    }

    public static validarDataHora24h(dataInicial: any, horaInicial: any, dataFinal: any, horaFinal: any): boolean {
        if (!dataInicial || !horaInicial || !dataFinal || !horaFinal) {
            return false; // Retorna falso se algum dos valores estiver ausente
        }

        // Extrai apenas a parte da data (antes do "T" no formato ISO)
        const dataInicialFormatada = dataInicial.split("T")[0];
        const dataFinalFormatada = dataFinal.split("T")[0];

        // Divide as datas no formato "YYYY-MM-DD"
        const [anoI, mesI, diaI] = dataInicialFormatada.split('-').map(Number);
        const [anoF, mesF, diaF] = dataFinalFormatada.split('-').map(Number);

        // Divide os horários no formato "HH:mm"
        const [horaInit, minutoI] = horaInicial.split(':').map(Number);
        const [horaFin, minutoF] = horaFinal.split(':').map(Number);

        // Valida se os valores são números válidos
        if (isNaN(anoI) || isNaN(mesI) || isNaN(diaI) || isNaN(horaInit) || isNaN(minutoI) ||
            isNaN(anoF) || isNaN(mesF) || isNaN(diaF) || isNaN(horaFin) || isNaN(minutoF)) {
            return false;
        }

        // Cria objetos Date para comparação
        const dataHoraInicial = new Date(anoI, mesI - 1, diaI, horaInit, minutoI, 0);
        const dataHoraFinal = new Date(anoF, mesF - 1, diaF, horaFin, minutoF, 0);

        // Calcula a diferença em milissegundos
        const diferencaMs = dataHoraFinal.getTime() - dataHoraInicial.getTime();

        // Converte para horas
        const diferencaHoras = diferencaMs / (1000 * 60 * 60);

        return diferencaHoras == 24; // Retorna true se a diferença for maior ou igual a 24 horas
    }

    public static validarDataHora48h(dataInicial: any, horaInicial: any, dataFinal: any, horaFinal: any): boolean {
        if (!dataInicial || !horaInicial || !dataFinal || !horaFinal) {
            return false; // Retorna falso se algum dos valores estiver ausente
        }

        // Extrai apenas a parte da data (antes do "T" no formato ISO)
        const dataInicialFormatada = dataInicial.split("T")[0];
        const dataFinalFormatada = dataFinal.split("T")[0];

        // Divide as datas no formato "YYYY-MM-DD"
        const [anoI, mesI, diaI] = dataInicialFormatada.split('-').map(Number);
        const [anoF, mesF, diaF] = dataFinalFormatada.split('-').map(Number);

        // Divide os horários no formato "HH:mm"
        const [horaInit, minutoI] = horaInicial.split(':').map(Number);
        const [horaFin, minutoF] = horaFinal.split(':').map(Number);

        // Valida se os valores são números válidos
        if (isNaN(anoI) || isNaN(mesI) || isNaN(diaI) || isNaN(horaInit) || isNaN(minutoI) ||
            isNaN(anoF) || isNaN(mesF) || isNaN(diaF) || isNaN(horaFin) || isNaN(minutoF)) {
            return false;
        }

        // Cria objetos Date para comparação
        const dataHoraInicial = new Date(anoI, mesI - 1, diaI, horaInit, minutoI, 0);
        const dataHoraFinal = new Date(anoF, mesF - 1, diaF, horaFin, minutoF, 0);

        // Calcula a diferença em milissegundos
        const diferencaMs = dataHoraFinal.getTime() - dataHoraInicial.getTime();

        // Converte para horas
        const diferencaHoras = diferencaMs / (1000 * 60 * 60);

        return diferencaHoras == 48; // Retorna true se a diferença for maior ou igual a 48 horas
    }
}