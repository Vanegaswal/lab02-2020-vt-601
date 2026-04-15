import pool from '../datos/db.js';

// Crear autor
export const crearAutor = async (data) => {
  const { nombre, nacionalidad, biografia, correo } = data;

  const result = await pool.query(
    'INSERT INTO autores(nombre, nacionalidad, biografia, correo) VALUES ($1,$2,$3,$4) RETURNING *',
    [nombre, nacionalidad, biografia, correo]
  );

  return result.rows[0];
};

// Obtener todos
export const obtenerAutores = async () => {
  const result = await pool.query('SELECT * FROM autores');
  return result.rows;
};

// Obtener por ID
export const obtenerAutorPorId = async (id) => {
  const result = await pool.query(
    'SELECT * FROM autores WHERE id_autor = $1',
    [id]
  );

  return result.rows[0];
};

// Actualizar
export const actualizarAutor = async (id, data) => {
  const { nombre, nacionalidad, biografia, correo } = data;

  const result = await pool.query(
    `UPDATE autores 
     SET nombre=$1, nacionalidad=$2, biografia=$3, correo=$4
     WHERE id_autor=$5
     RETURNING *`,
    [nombre, nacionalidad, biografia, correo, id]
  );

  return result.rows[0];
};

// Eliminar
export const eliminarAutor = async (id) => {
  await pool.query('DELETE FROM autores WHERE id_autor=$1', [id]);
};
