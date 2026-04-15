import express from 'express';
import * as ctrl from '../controller/categorias.controller.js';

const router = express.Router();

router.post('/', ctrl.crear);
router.get('/', ctrl.obtener);
router.get('/:id', ctrl.obtenerPorId);
router.put('/:id', ctrl.actualizar);
router.delete('/:id', ctrl.eliminar);

export default router;
