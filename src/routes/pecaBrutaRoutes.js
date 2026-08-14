import express from 'express';
import pecaBrutaController from '../controllers/pecabrutaController.js';

const pecaBrutaRoutes = express.Router();

pecaBrutaRoutes.get('/', pecaBrutaController.selecionar);
pecaBrutaRoutes.get('/:idPeca', pecaBrutaController.selecionarUm);
pecaBrutaRoutes.post('/', pecaBrutaController.criar);
pecaBrutaRoutes.put('/:idPeca', pecaBrutaController.editar);
pecaBrutaRoutes.delete('/:idPeca', pecaBrutaController.deletar);

export default pecaBrutaRoutes;