import * as service from '../services/categorias.service.js';

// CREATE
export const crear = async (req, res, next) => {
  try {
    const { nombre_categoria, descripcion } = req.body;

    if (!nombre_categoria) {
      return res.status(400).json({ mensaje: 'Nombre de categoría es obligatorio' });
    }

    const data = await service.crear(req.body);
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
};

// READ
export const obtener = async (req, res, next) => {
  try {
    console.log('Obteniendo todas las categorías');
    const data = await service.obtener();
    res.json(data);
  } catch (error) {
    next(error);
  }
};

// READ BY ID
export const obtenerPorId = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = await service.obtenerPorId(id);

    if (!data) {
      return res.status(404).json({ mensaje: 'Categoría no encontrada' });
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
};

// UPDATE
export const actualizar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre_categoria } = req.body;

    if (!nombre_categoria) {
      return res.status(400).json({ mensaje: 'Nombre de categoría es obligatorio' });
    }

    const data = await service.actualizar(id, req.body);

    if (!data) {
      return res.status(404).json({ mensaje: 'Categoría no encontrada' });
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
};

// DELETE
export const eliminar = async (req, res, next) => {
  try {
    const { id } = req.params;
    await service.eliminar(id);
    res.json({ mensaje: 'Categoría eliminada exitosamente' });
  } catch (error) {
    next(error);
  }
};
