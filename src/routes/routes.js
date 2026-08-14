import { Router } from "express";
const routes = Router();
import materialPecaRoutes from "./materialPecaRoutes.js";
import pecaBrutaRoutes from "./pecaBrutaRoutes.js";
import parametroCorteRoutes from "./parametroCorteRoutes.js";
import processoUsinagemRoutes from "./processoUsinagemRoutes.js";

routes.use('/materiais', materialPecaRoutes);
routes.use('/peca-bruta', pecaBrutaRoutes);
routes.use('/parametro-corte', parametroCorteRoutes);
routes.use('/processo-usinagem', processoUsinagemRoutes);

export default routes;