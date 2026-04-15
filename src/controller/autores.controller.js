import pool from '../datos/db.js';

// CREATE
export const crear = async (req, res, next) => {
  try {
    const { nombre, nacionalidad, biografia, correo } = req.body;

    if (!nombre || !correo) {
      return res.status(400).json({ mensaje: 'Nombre y correo son obligatorios' });
    }

    const result = await pool.query(
      'INSERT INTO autores(nombre, nacionalidad, biografia, correo) VALUES ($1,$2,$3,$4) RETURNING *',
      [nombre, nacionalidad, biografia, correo]
    );

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// READ
export const obtener = async (req, res, next) => {
  try {
    console.log('Iniciando GET /api/autores');
    const result = await pool.query('SELECT * FROM autores');
    console.log('Autores obtenidos:', result.rows);
    res.json(result.rows);
  } catch (error) {
    console.error('Error en obtener autores:', error);
    next(error);
  }
};

// READ BY ID
export const obtenerPorId = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM autores WHERE id_autor=$1', [id]);
    
    if (!result.rows[0]) {
      return res.status(404).json({ mensaje: 'Autor no encontrado' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// UPDATE
export const actualizar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, correo } = req.body;

    const result = await pool.query(
      'UPDATE autores SET nombre=$1, correo=$2 WHERE id_autor=$3 RETURNING *',
      [nombre, correo, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

// DELETE
export const eliminar = async (req, res, next) => {
  try {
    const { id } = req.params;

    await pool.query('DELETE FROM autores WHERE id_autor=$1', [id]);

    res.json({ mensaje: 'Autor eliminado' });
  } catch (error) {
    next(error);
  }
};
