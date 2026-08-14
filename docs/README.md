# Sistema de Orçamento Metalúrgico - CCM

Este projeto é uma aplicação Full Stack desenvolvida para o cálculo técnico de orçamentos metalúrgicos (Volume, Peso e Usinagem), utilizando uma arquitetura robusta e persistência de dados em banco de dados relacional.

## Tecnologias Utilizadas

**Front-end:** HTML5, CSS, JavaScript (Fetch API)
**Back-end:** Node.js, Express.js
**Banco de Dados:** MySQL
**Segurança/Comunicação:** CORS, Dotenv

## Arquitetura e Padrões de Projeto

O projeto foi estruturado seguindo padrões de mercado para garantir escalabilidade e organização:

**Arquitetura MVC (Model-View-Controller):** Separamos a lógica de negócio (Model), a interface do usuário (View) e o controle de rotas (Controller) em camadas distintas para facilitar a manutenção e testes.
**Factory Method:** Implementamos o método static criar na classe Orcamento. Isso permite que os dados sejam validados rigorosamente antes da criação do objeto, garantindo a integridade da informação.
**Repository Pattern:** Criamos uma camada de repositório para isolar o acesso ao banco de dados, tornando o código do Controller mais limpo e focado na regra de negócio.
**Persistência de Dados:** Diferente de uma aplicação estática, os dados são enviados via JSON para uma API e salvos permanentemente no MySQL.
**CORS:** Implementamos o middleware CORS para permitir a comunicação segura entre o Front-end e a API em diferentes origens (localhost).
Design Pattern Singleton (Database): Implementamos a conexão com o banco de dados utilizando Singleton para garantir uma única instância do Pool de conexões, otimizando o consumo de memória e a performance do servidor.


## Estrutura de Pastas

text
/src
├── /configs       # Conexão com o banco de dados (Database.js)
├── /controllers   # Lógica de controle e resposta das requisições
├── /models        # Classes, regras de negócio e Factory Methods
├── /repositories  # Comandos SQL e acesso direto ao banco
├── /routes        # Definição das rotas da API
├── index.html     # Interface principal
├── script.js      # Lógica de interação e cálculos do front-end
├── styles.css     # Estilização da interface
└── server.js      # Ponto de entrada do servidor Back-end

import { PecaBruta } from "../models/pecaBruta.js";
import pecaBrutaRepositories from "../repositories/pecaBrutaRepositories.js";
import materialPecaRepositories from "../repositories/materialPecaRepositories.js";
import { calcularVolumeEPeso } from "../utils/calculoVolumePeso.js";

const pecaBrutaController = {
    criar: async (req, res) => {
        try {
            // Recebemos os dados gerais e os dados extras de dimensão (se for prisma) e densidade
            const { idMaterial, espessura, comprimento, forma, diametro, largura, altura, densidade } = req.body;

            // 1. Opcional: Validar se o material existe no banco
            const materialInfo = await materialPecaRepositories.selecionarUm(idMaterial);
            if (!materialInfo || materialInfo.length === 0) {
                return res.status(404).json({ message: "O ID do Material fornecido não existe." });
            }

            // 2. Preparar as dimensões para a fórmula matemática
            const dimensoes = {
                diametro: diametro || espessura, // Se for cilindro, usa espessura como diametro caso o diametro não venha explícito
                comprimento: comprimento,
                largura: largura,
                altura: altura || espessura // Se for prisma, usa espessura como altura caso a altura não venha explícita
            };

            // Se a densidade não vier no body (ex: banco ainda não tem a coluna), usamos o padrão do aço (7.85) para não quebrar a conta
            const densidadeCalculo = densidade || 7.85;

            // 3. Executar o cálculo mágico
            const resultadoMatematico = calcularVolumeEPeso(forma, dimensoes, densidadeCalculo);

            // 4. Montar o Objeto já com o peso calculado
            const peca = PecaBruta.criar({
                idMaterial,
                espessura,
                comprimento,
                peso: resultadoMatematico.peso, // Inserindo o resultado da sua função!
                forma
            });

            // 5. Salvar no Banco
            const result = await pecaBrutaRepositories.criar(peca);

            // Retornamos os dados criados e também mostramos o calculo final no Insomnia para verificação
            res.status(201).json({ 
                result, 
                calculos: resultadoMatematico 
            });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },
    
    editar: async (req, res) => {
        try {
            const id = req.params.idPeca;
            const { idMaterial, espessura, comprimento, forma, diametro, largura, altura, densidade } = req.body;

            // Recalculamos o peso caso as dimensões ou a forma tenham sido editadas
            const dimensoes = { diametro: diametro || espessura, comprimento, largura, altura: altura || espessura };
            const densidadeCalculo = densidade || 7.85;
            const resultadoMatematico = calcularVolumeEPeso(forma, dimensoes, densidadeCalculo);

            const peca = PecaBruta.editar({
                idPeca: id,
                idMaterial,
                espessura,
                comprimento,
                peso: resultadoMatematico.peso,
                forma
            });

            const result = await pecaBrutaRepositories.editar(peca);

            res.status(200).json({ 
                result, 
                novosCalculos: resultadoMatematico 
            });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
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