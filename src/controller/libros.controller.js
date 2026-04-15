import * as service from '../services/libros.service.js';

// CREATE
export const crear = async (req, res, next) => {
  try {
    const { titulo, anio_publicacion } = req.body;

    if (!titulo || titulo.length < 10) {
      return res.status(400).json({ mensaje: 'Título mínimo 10 caracteres' });
    }

    if (anio_publicacion <= 1900) {
      return res.status(400).json({ mensaje: 'Año inválido' });
    }

    const data = await service.crear(req.body);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

// READ
export const obtener = async (req, res, next) => {
  try {
    const data = await service.obtener();
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const obtenerPorId = async (req, res, next) => {
  try {
    const data = await service.obtenerPorId(req.params.id);

    if (!data) return res.status(404).json({ mensaje: 'No encontrado' });

    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const actualizar = async (req, res, next) => {
  try {
    const data = await service.actualizar(req.params.id, req.body);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

export const eliminar = async (req, res, next) => {
  try {
    await service.eliminar(req.params.id);
    res.json({ mensaje: 'Eliminado' });
  } catch (error) {
    next(error);
  }
};

// BUSQUEDAS
export const porAnio = async (req, res, next) => {
  try {
    res.json(await service.porAnio(req.params.anio));
  } catch (error) {
    next(error);
  }
};

export const porAutor = async (req, res, next) => {
  try {
    res.json(await service.porAutor(req.params.id_autor));
  } catch (error) {
    next(error);
  }
};

export const porCategoria = async (req, res, next) => {
  try {
    res.json(await service.porCategoria(req.params.id_categoria));
  } catch (error) {
    next(error);
  }
};

export const porClasificacion = async (req, res, next) => {
  try {
    res.json(await service.porClasificacion(req.params.clasificacion));
  } catch (error) {
    next(error);
  }
};
