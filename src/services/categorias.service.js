import pool from '../datos/db.js';

export const crear = async (data) => {
  const { nombre_categoria, descripcion } = data;

  const result = await pool.query(
    'INSERT INTO categorias(nombre_categoria, descripcion) VALUES ($1,$2) RETURNING *',
    [nombre_categoria, descripcion]
  );

  return result.rows[0];
};

export const obtener = async () => {
  const result = await pool.query('SELECT * FROM categorias');
  return result.rows;
};

export const obtenerPorId = async (id) => {
  const result = await pool.query(
    'SELECT * FROM categorias WHERE id_categoria=$1',
    [id]
  );

  return result.rows[0];
};

export const actualizar = async (id, data) => {
  const { nombre_categoria, descripcion } = data;

  const result = await pool.query(
    'UPDATE categorias SET nombre_categoria=$1, descripcion=$2 WHERE id_categoria=$3 RETURNING *',
    [nombre_categoria, descripcion, id]
  );

  return result.rows[0];
};

export const eliminar = async (id) => {
  await pool.query('DELETE FROM categorias WHERE id_categoria=$1', [id]);
};
