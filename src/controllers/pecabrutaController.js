import { PecaBruta } from "../models/pecaBruta.js";
import pecaBrutaRepositories from "../repositories/pecaBrutaRepositories.js";
import { calcularVolumePeso } from "../utils/calculoVolumePeso.js";

const pecaBrutaController = {
    criar: async (req, res) => {
        try {
            console.log("BODY RECEBIDO:", req.body);
            const { idMaterial, forma, comprimento, diametro, largura, altura, densidade } = req.body;

            const dimensoes = {
                diametro: diametro || 0,
                comprimento: comprimento || 0,
                largura: largura || 0,
                altura: altura || 0
            };

            const densidadeCalculo = densidade || 7.85;
            const resultadoMatematico = calcularVolumePeso(forma, dimensoes, densidadeCalculo);

            const peca = PecaBruta.criar({ idMaterial, forma, comprimento, diametro, largura, altura, peso: resultadoMatematico.peso });

            const result = await pecaBrutaRepositories.criar(peca);

            res.status(201).json({
                result,
                calculos: resultadoMatematico
            });
        } catch (error) {
            console.log(error);
            const status = error.message.includes("Verifique") || error.message.includes("deve ser") || error.message.includes("obrigatór") ? 400 : 500;
            res.status(status).json({ message: 'Erro ao processar requisição', errorMessage: error.message });
        }
    },

    editar: async (req, res) => {
        try {
            const id = req.params.idPeca;
            const { idMaterial, forma, comprimento, diametro, largura, altura, densidade } = req.body;

            const dimensoes = {
                diametro: diametro || 0,
                comprimento: comprimento || 0,
                largura: largura || 0,
                altura: altura || 0
            };

            const densidadeCalculo = densidade || 7.85;
            const resultadoMatematico = calcularVolumePeso(forma, dimensoes, densidadeCalculo);

            const peca = PecaBruta.editar({ idPeca: id, idMaterial, forma, comprimento, diametro, largura, altura, peso: resultadoMatematico.peso });

            const result = await pecaBrutaRepositories.editar(peca);

            res.status(200).json({
                result,
                novosCalculos: resultadoMatematico
            });
        } catch (error) {
            console.log(error);
            const status = error.message.includes("Verifique") || error.message.includes("deve ser") || error.message.includes("obrigatór") ? 400 : 500;
            res.status(status).json({ message: 'Erro ao processar requisição', errorMessage: error.message });
        }
    },

    deletar: async (req, res) => {
        try {
            const id = req.params.idPeca;
            const result = await pecaBrutaRepositories.deletar(id);

            res.status(200).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },

    selecionar: async (req, res) => {
        try {
            const result = await pecaBrutaRepositories.selecionar();
            res.status(200).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },

    selecionarUm: async (req, res) => {
        try {
            const id = req.params.idPeca;
            const result = await pecaBrutaRepositories.selecionarUm(id);
            res.status(200).json({ result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    }
};

export default pecaBrutaController;