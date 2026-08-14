export class PecaFinal {
    #idPecaFinal
    #idPeca
    #alturaFinal
    #diametroFinal
    #larguraFinal
    #profundidadeFinal

    constructor(pIdPecaFinal, pIdPeca, pAlturaFinal, pDiametroFinal, pLarguraFinal, pProfundidadeFinal) {
        this.idPeca = pIdPeca
        this.alturaFinal = pAlturaFinal
        this.diametroFinal = pDiametroFinal
        this.larguraFInal = pLarguraFinal
        this.profundidadeFInal = pProfundidadeFinal
        this.idPecaFinal = pIdPecaFinal
    }

    get idPecaFinal() {
        return this.#idPecaFinal;
    }
    
}