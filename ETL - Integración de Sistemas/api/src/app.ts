import cors from 'cors';
import express from 'express';
import { citiesController } from './controllers/cities.controller';
import { countriesController } from './controllers/countries.controller';
import { usersController } from './controllers/users.controller';
import { connectDatabase } from './config/database';
import { env } from './config/env';

const app = express();

app.use(
  cors({
    origin: env.corsOrigin,
    credentials: true,
  })
);

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({ ok: true, message: 'API funcionando' });
});

usersController.registerRoutes(app);
countriesController.registerRoutes(app);
citiesController.registerRoutes(app);

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();
    console.log('MongoDB connected');

    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port}`);
    });
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

void startServer();
