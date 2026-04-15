import express from 'express';
import * as ctrl from '../controller/libros.controller.js';

const router = express.Router();

// Búsquedas especiales (deben ir ANTES que /:id)
router.get('/anio/:anio', ctrl.porAnio);
router.get('/autor/:id_autor', ctrl.porAutor);
router.get('/categoria/:id_categoria', ctrl.porCategoria);
router.get('/clasificacion/:clasificacion', ctrl.porClasificacion);

// CRUD
router.post('/', ctrl.crear);
router.get('/', ctrl.obtener);
router.get('/:id', ctrl.obtenerPorId);
router.put('/:id', ctrl.actualizar);
router.delete('/:id', ctrl.eliminar);

export default router;
