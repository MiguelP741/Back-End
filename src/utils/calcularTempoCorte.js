// Arquivo: utils/calculosUsinagem.js

export function calcularTempoCorte(velocidadeCorte, avanco, diametro, comprimentoUsinado) {
    // 1. Verificações de segurança (para a conta não dar NaN ou infinito)
    if (!velocidadeCorte || !diametro || !avanco || !comprimentoUsinado) {
        throw new Error("Velocidade de corte, avanço, diâmetro e comprimento são obrigatórios para o cálculo.");
    }

    // 2. CÁLCULO DO RPM: (Vc * 1000) / (PI * D)
    // Usamos o Math.round aqui para ele já sair um número INTEIRO e passar direto no seu Model!
    const rpm = Math.round((velocidadeCorte * 1000) / (Math.PI * diametro));

    // 3. Velocidade de Avanço da mesa (Vf = avanço por rotação * RPM)
    const velocidadeAvanco = parseFloat((avanco * rpm).toFixed(2));

    // 4. Tempo de Corte (Tc = Comprimento / Vf)
    const tempoCorteMinutos = parseFloat((comprimentoUsinado / velocidadeAvanco).toFixed(2));

    return {
        rpm: rpm, // Agora ele EXISTE, tem valor e é inteiro!
        velocidadeAvanco: velocidadeAvanco,
        tempoCorteMinutos: tempoCorteMinutos
    };
}