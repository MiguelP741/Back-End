import { ProcessoUsinagem } from "../models/processoUsinagem.js";
import processoUsinagemRepositories from "../repositories/processoUsinagemRepositories.js";
import { calcularTempoCorte } from "../utils/CalcularTempoCorte.js";

const processoUsinagemController = {
    criar: async (req, res) => {
        try {
            const { idPecaFinal, idMaquina, idParametro, comprimentoUsinado, numeroPasses, velocidadeCorte, avanco, diametro } = req.body;

            // 1. Executar o cálculo matemático
            const calculo = calcularTempoCorte(velocidadeCorte, avanco, diametro, comprimentoUsinado);

            // 2. Calcular o tempo total
            const passes = numeroPasses || 1; 
            const tempoTotal = calculo.tempoCorteMinutos * passes;

            // 3. Montar o Objeto Processo (Usando o padrão de Objeto para evitar erro de ordem de parâmetros)
            const processo = ProcessoUsinagem.criar({idPecaFinal, idMaquina, idParametro, rpm: calculo.rpm,velocidadeAvanco: calculo.velocidadeAvanco, comprimentoUsinado, numeroPasses: passes, tempoTotal: parseFloat(tempoTotal.toFixed(2))});

            // 4. Salvar no Banco
            const result = await processoUsinagemRepositories.criar(processo);

            // 5. Retornar os dados
            res.status(201).json({ 
                result,
                detalhesDoCalculo: {
                    rpm: calculo.rpm,
                    velocidadeAvancoMmPorMin: calculo.velocidadeAvanco,
                    tempoPorPasseMinutos: calculo.tempoCorteMinutos,
                    tempoTotalUsinagemMinutos: parseFloat(tempoTotal.toFixed(2))
                }
            });
        } catch (error) {
            console.log(error);
            const status = error.message.includes("Verifique") || error.message.includes("deve ser") ? 400 : 500;
            res.status(status).json({ message: 'Erro ao processar requisição', errorMessage: error.message });
        }
    },

    editar: async (req, res) => {
        try {
            const id = req.params.idProcesso;
            const { idPecaFinal, idMaquina, idParametro, comprimentoUsinado, numeroPasses, velocidadeCorte, avanco, diametro } = req.body;

            // Recalcula tudo com os novos dados
            const calculo = calcularTempoCorte(velocidadeCorte, avanco, diametro, comprimentoUsinado);
            const passes = numeroPasses || 1;
            const tempoTotal = calculo.tempoCorteMinutos * passes;

            // Monta o objeto para edição
            const processo = ProcessoUsinagem.editar({
                idProcesso: id, 
                idPecaFinal, 
                idMaquina, 
                idParametro, 
                rpm: calculo.rpm, 
                velocidadeAvanco: calculo.velocidadeAvanco, 
                comprimentoUsinado, 
                numeroPasses: passes, 
                tempoTotal: parseFloat(tempoTotal.toFixed(2))
            });

            const result = await processoUsinagemRepositories.editar(processo);

            res.status(200).json({ 
                result,
                novosCalculos: {
                    rpm: calculo.rpm,
                    tempoTotalUsinagemMinutos: parseFloat(tempoTotal.toFixed(2))
                }
            });
        } catch (error) {
            console.log(error);
            const status = error.message.includes("Verifique") || error.message.includes("deve ser") ? 400 : 500;
            res.status(status).json({ message: 'Erro ao processar requisição', errorMessage: error.message });
        }
    },

    deletar: async (req, res) => {
        try {
            const id = req.params.idProcesso;
            const result = await processoUsinagemRepositories.deletar(id);
            res.status(200).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },

    selecionar: async (req, res) => {
        try {
            const result = await processoUsinagemRepositories.selecionar();
            res.status(200).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },
    
    // Adicionei o selecionarUm que costuma ser padrão em rotas CRUD
    selecionarUm: async (req, res) => {
        try {
            const id = req.params.idProcesso;
            const result = await processoUsinagemRepositories.selecionarUm(id);
            res.status(200).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    }
}

export default processoUsinagemController;