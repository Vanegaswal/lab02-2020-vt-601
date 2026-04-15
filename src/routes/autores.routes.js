import express from 'express';
import * as ctrl from '../controller/autores.controller.js';

const router = express.Router();

// CRUD
router.post('/', ctrl.crear);
router.get('/', ctrl.obtener);
router.get('/:id', ctrl.obtenerPorId);
router.put('/:id', ctrl.actualizar);
router.delete('/:id', ctrl.eliminar);

export default router;
