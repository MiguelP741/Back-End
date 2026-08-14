import { connection } from "../configs/Database.js";

const pecaBrutaRepositories = {
    criar: async (peca) => {
        const sql = 'INSERT INTO PecaBruta (idMaterial, forma, comprimento, diametro, largura, altura, peso) VALUES (?, ?, ?, ?, ?, ?, ?)';
        const values = [peca.idMaterial, peca.forma, peca.comprimento, peca.diametro, peca.largura, peca.altura, peca.peso];
        const [result] = await connection.execute(sql, values);
        return result;
    },

    editar: async (peca) => {
        const sql = 'UPDATE PecaBruta SET idMaterial = ?, forma = ?, comprimento = ?, diametro = ?, largura = ?, altura = ?, peso = ? WHERE idPeca = ?';
        const values = [peca.idMaterial, peca.forma, peca.comprimento, peca.diametro, peca.largura, peca.altura, peca.peso, peca.idPeca];
        const [result] = await connection.execute(sql, values);
        return result;
    },

    deletar: async (id) => {
        const sql = 'DELETE FROM PecaBruta WHERE idPeca = ?';
        const [result] = await connection.execute(sql, [id]);
        return result;
    },

    selecionar: async () => {
        const sql = 'SELECT * FROM PecaBruta';
        const [result] = await connection.execute(sql);
        return result;
    },

    selecionarUm: async (id) => {
        const sql = 'SELECT * FROM PecaBruta WHERE idPeca = ?';
        const [result] = await connection.execute(sql, [id]);
        return result;
    }
};

export default pecaBrutaRepositories;