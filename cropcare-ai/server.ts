import express from 'express';
import { createServer as createViteServer } from 'vite';
import { setupDb } from './src/server/db.js';
import authRoutes from './src/server/routes/auth.js';
import diseaseRoutes from './src/server/routes/diseases.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Setup Database
  setupDb();

  // API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/diseases', diseaseRoutes);

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
