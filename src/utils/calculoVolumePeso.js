export function calcularVolumePeso(forma, dimensoes, densidade) {
    // Inicializamos a variável de volume com zero.
    let volume = 0;

    // Como as validações (se é maior que zero, se está vazio, etc.) 
    // já acontecem lá na classe PecaBruta (Model), podemos ir direto para a matemática pura.

    if (forma === 'cilindro') {
        // 1. CILINDRO: Precisamos do Raio e do Comprimento.
        // Pegamos o diâmetro, dividimos por 2 para achar o Raio.
        // Em seguida, dividimos por 10 para converter a medida de Milímetros (mm) para Centímetros (cm).
        const raioEmCm = (dimensoes.diametro / 2) / 10;
        
        // Convertendo o comprimento de mm para cm.
        const comprimentoEmCm = dimensoes.comprimento / 10;

        // Fórmula do Volume do Cilindro: Pi * (Raio ao quadrado) * Altura (comprimento)
        // O resultado dessa conta será o volume em Centímetros Cúbicos (cm³).
        volume = Math.PI * Math.pow(raioEmCm, 2) * comprimentoEmCm;

    } else if (forma === 'prisma') {
        // 2. PRISMA: Precisamos da Largura, Altura e Comprimento.
        // Convertendo todas as três medidas de Milímetros (mm) para Centímetros (cm).
        const larguraEmCm = dimensoes.largura / 10;
        const alturaEmCm = dimensoes.altura / 10;
        const comprimentoEmCm = dimensoes.comprimento / 10;

        // Fórmula do Volume do Prisma: Área da base (largura * altura) * comprimento.
        // O resultado também será o volume em Centímetros Cúbicos (cm³).
        volume = larguraEmCm * alturaEmCm * comprimentoEmCm;
    }

    // 3. CÁLCULO FINAL DO PESO
    // Multiplicando o volume (cm³) pela densidade (g/cm³), o resultado sai em Gramas (g).
    // Por isso, dividimos tudo por 1000, para converter de Gramas para Quilogramas (Kg).
    const pesoKg = (volume * densidade) / 1000;

    // Retornamos um objeto com os números "arredondados"
    // .toFixed(2) deixa o volume com 2 casas decimais.
    // .toFixed(3) deixa o peso com 3 casas decimais.
    // parseFloat converte a string gerada pelo toFixed de volta para número.
    return {
        volume: parseFloat(volume.toFixed(2)), 
        peso: parseFloat(pesoKg.toFixed(3))    
    };
}