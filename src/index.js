import express from 'express';
import dotenv from 'dotenv';
import autoresRoutes from './routes/autores.routes.js';
import librosRoutes from './routes/libros.routes.js';
import categoriasRoutes from './routes/categorias.routes.js';

dotenv.config();


const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.use('/api/autores', autoresRoutes);
app.use('/api/libros', librosRoutes);

app.use('/api/categorias', categoriasRoutes);

// Middleware de manejo de errores
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(err.status || 500).json({
    error: err.message,
    details: process.env.NODE_ENV === 'development' ? err.detail : null
  });
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
