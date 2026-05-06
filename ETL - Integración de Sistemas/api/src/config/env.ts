import dotenv from 'dotenv';

dotenv.config();

const getRequiredEnv = (key: string): string => {
  const value = process.env[key]?.trim();

  if (!value) {
    throw new Error(`Falta la variable de entorno requerida: ${key}`);
  }

  return value;
};

const buildMongoUri = (): string => {
  const rawUri = getRequiredEnv('MONGODB_URI');
  const apiUser = process.env.API_USER?.trim();
  const apiPassword = process.env.API_PASSWORD?.trim();

  if (rawUri.includes('<user>')) {
    if (!apiUser) {
      throw new Error('MONGODB_URI requiere API_USER pero no esta definido');
    }

    return rawUri.replace('<user>', encodeURIComponent(apiUser)).replace(
      '<password>',
      encodeURIComponent(getRequiredEnv('API_PASSWORD'))
    );
  }

  if (rawUri.includes('<password>')) {
    return rawUri.replace('<password>', encodeURIComponent(getRequiredEnv('API_PASSWORD')));
  }

  return rawUri;
};

const portValue = process.env.PORT?.trim();
const parsedPort = portValue ? Number(portValue) : 4000;

if (Number.isNaN(parsedPort)) {
  throw new Error('PORT debe ser un numero valido');
}

export const env = {
  port: parsedPort,
  mongoUri: buildMongoUri(),
  jwtSecret: getRequiredEnv('JWT_SECRET'),
  corsOrigin: process.env.CORS_ORIGIN?.trim() || 'http://localhost:5173',
};
