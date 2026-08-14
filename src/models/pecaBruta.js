export class PecaBruta {
    #idPeca;
    #idMaterial;
    #forma;
    #comprimento;
    #diametro;
    #largura;
    #altura;
    #peso;

    constructor(pIdMaterial, pForma, pComprimento, pDiametro, pLargura, pAltura, pPeso, pIdPeca) {
        this.idMaterial = pIdMaterial;
        this.forma = pForma;
        this.comprimento = pComprimento;
        this.diametro = pDiametro;
        this.largura = pLargura;
        this.altura = pAltura;
        this.peso = pPeso;
        this.idPeca = pIdPeca;
    }

    get idPeca() {
        return this.#idPeca;
    }
    set idPeca(value) {
        this.#validarIdPeca(value);
        this.#idPeca = value;
    }

    get idMaterial() {
        return this.#idMaterial;
    }
    set idMaterial(value) {
        this.#validarIdMaterial(value);
        this.#idMaterial = value;
    }

    get forma() {
        return this.#forma;
    }
    set forma(value) {
        this.#validarForma(value);
        this.#forma = value;
    }

    get comprimento() {
        return this.#comprimento;
    }
    set comprimento(value) {
        this.#validarComprimento(value);
        this.#comprimento = value;
    }

    get diametro() {
        return this.#diametro;
    }
    set diametro(value) {
        if (this.#forma === 'prisma' || value === undefined || value === null || value === '') {
            this.#diametro = null;
            return;
        }
        this.#validarDiametro(value);
        this.#diametro = value;
    }

    get largura() {
        return this.#largura;
    }
    set largura(value) {
        if (this.#forma === 'cilindro' || value === undefined || value === null || value === '') {
            this.#largura = null;
            return;
        }
        this.#validarLargura(value);
        this.#largura = value;
    }

    get altura() {
        return this.#altura;
    }
    set altura(value) {
        if (this.#forma === 'cilindro' || value === undefined || value === null || value === '') {
            this.#altura = null;
            return;
        }
        this.#validarAltura(value);
        this.#altura = value;
    }

    get peso() {
        return this.#peso;
    }
    set peso(value) {
        this.#validarPeso(value);
        this.#peso = value;
    }

    #validarIdPeca(value) {
        if (value && value <= 0) throw new Error("Verifique o Id da Peça informada.");
    }

    #validarIdMaterial(value) {
        if (value && value <= 0) throw new Error("Verifique o Id do Material associado.");
    }

    #validarForma(value) {
        if (value && typeof value === 'string' && value.trim() === '') {
            throw new Error("A forma geométrica da peça não pode ser vazia.");
        }
    }

    #validarComprimento(value) {
        if (value && (isNaN(Number(value)) || Number(value) <= 0)) {
            throw new Error("O comprimento deve ser um número maior que zero.");
        }
    }

    #validarDiametro(value) {
        if (this.#forma === 'cilindro') {
            if (!value || isNaN(Number(value)) || Number(value) <= 0) {
                throw new Error("Para peças com forma de 'cilindro', o diâmetro é obrigatório e deve ser maior que zero.");
            }
        }
    }

    #validarLargura(value) {
        if (this.#forma === 'prisma') {
            if (!value || isNaN(Number(value)) || Number(value) <= 0) {
                throw new Error("Para peças com forma de 'prisma', a largura é obrigatória e deve ser maior que zero.");
            }
        }
    }

    #validarAltura(value) {
        if (this.#forma === 'prisma') {
            if (!value || isNaN(Number(value)) || Number(value) <= 0) {
                throw new Error("Para peças com forma de 'prisma', a altura é obrigatória e deve ser maior que zero.");
            }
        }
    }

    #validarPeso(value) {
        if (value && (isNaN(Number(value)) || Number(value) < 0)) {
            throw new Error("O peso deve ser um valor numérico válido.");
        }
    }

    static criar(dados) { return new PecaBruta(dados.idMaterial, dados.forma, dados.comprimento, dados.diametro, dados.largura, dados.altura, dados.peso, null); }

    static editar(dados) { return new PecaBruta(dados.idMaterial, dados.forma, dados.comprimento, dados.diametro, dados.largura, dados.altura, dados.peso, dados.idPeca); }
}