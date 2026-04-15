import pool from '../datos/db.js';

export const crear = async (data) => {
  const { titulo, anio_publicacion, autor_id, categoria_id, resumen } = data;

  const result = await pool.query(
    `INSERT INTO libros(titulo, anio_publicacion, autor_id, categoria_id, resumen)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [titulo, anio_publicacion, autor_id, categoria_id, resumen]
  );

  return result.rows[0];
};

export const obtener = async () => {
  const result = await pool.query(`
    SELECT l.*, a.nombre AS autor, c.nombre_categoria
    FROM libros l
    JOIN autores a ON l.autor_id = a.id_autor
    JOIN categorias c ON l.categoria_id = c.id_categoria
  `);

  return result.rows;
};

export const obtenerPorId = async (id) => {
  const result = await pool.query(
    'SELECT * FROM libros WHERE id_libro=$1',
    [id]
  );

  return result.rows[0];
};

export const actualizar = async (id, data) => {
  const { titulo, anio_publicacion, autor_id, categoria_id, resumen } = data;

  const result = await pool.query(
    `UPDATE libros SET titulo=$1, anio_publicacion=$2, autor_id=$3, categoria_id=$4, resumen=$5
     WHERE id_libro=$6 RETURNING *`,
    [titulo, anio_publicacion, autor_id, categoria_id, resumen, id]
  );

  return result.rows[0];
};

export const eliminar = async (id) => {
  await pool.query('DELETE FROM libros WHERE id_libro=$1', [id]);
};

// BUSQUEDAS
export const porAnio = async (anio) => {
  const result = await pool.query('SELECT * FROM libros WHERE anio_publicacion=$1', [anio]);
  return result.rows;
};

export const porAutor = async (id) => {
  const result = await pool.query('SELECT * FROM libros WHERE autor_id=$1', [id]);
  return result.rows;
};

export const porCategoria = async (id) => {
  const result = await pool.query('SELECT * FROM libros WHERE categoria_id=$1', [id]);
  return result.rows;
};

export const porClasificacion = async (clasificacion) => {
  const result = await pool.query(`
    SELECT l.* FROM libros l
    JOIN categorias c ON l.categoria_id = c.id_categoria
    WHERE c.clasificacion=$1
  `, [clasificacion]);

  return result.rows;
};
