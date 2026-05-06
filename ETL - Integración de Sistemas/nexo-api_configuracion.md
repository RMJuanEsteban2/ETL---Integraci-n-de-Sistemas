# Documentacion Tecnica de `nexo-api`

Este documento describe la version renovada de `nexo-api`, su arquitectura, configuracion y forma de trabajo.

## Vision general

`nexo-api` es una API REST construida con Node.js, Express, TypeScript y MongoDB. Su objetivo es exponer operaciones CRUD para tres dominios:

- `users`
- `countries`
- `cities`

La estructura fue simplificada para que cada capa tenga una responsabilidad clara:

- `models`: definen la estructura de la base de datos.
- `services`: encapsulan operaciones sobre los modelos.
- `controllers`: exponen endpoints HTTP y construyen las respuestas.
- `config`: concentra entorno y conexion.

## Arquitectura actual

```text
nexo-api/
|-- src/
|   |-- app.ts
|   |-- config/
|   |   |-- database.ts
|   |   `-- env.ts
|   |-- controllers/
|   |   |-- users.controller.ts
|   |   |-- countries.controller.ts
|   |   `-- cities.controller.ts
|   |-- models/
|   |   |-- user.model.ts
|   |   |-- country.model.ts
|   |   `-- city.model.ts
|   `-- services/
|       |-- users.service.ts
|       |-- countries.service.ts
|       `-- cities.service.ts
|-- package.json
`-- tsconfig.json
```

## Responsabilidad por capa

### `src/app.ts`

Punto de entrada principal.

Hace cuatro cosas:

1. Crea la aplicacion Express.
2. Configura middlewares globales como `cors` y `express.json()`.
3. Registra endpoints desde los controllers.
4. Conecta MongoDB y levanta el servidor.

### `src/config/env.ts`

Centraliza lectura y validacion de variables de entorno.

Actualmente:

- valida variables obligatorias;
- construye la URI final de MongoDB;
- convierte `PORT` a numero;
- define `corsOrigin`.

Esta capa evita regar `process.env` por toda la aplicacion.

### `src/config/database.ts`

Encapsula la conexion con MongoDB usando `mongoose.connect(...)`.

Eso hace que `app.ts` no tenga que conocer detalles de la conexion.

### `src/models`

Representa la base de datos mediante esquemas de Mongoose.

Modelos actuales:

- `user.model.ts`
- `country.model.ts`
- `city.model.ts`

Algunas decisiones importantes:

- `Country` guarda `name` y `code`.
- `City` referencia a `Country` con `countryId`.
- `User` representa al estudiante ya limpio y normalizado.

### `src/services`

Contiene la logica de acceso a datos.

Ejemplos:

- crear un documento;
- listar documentos;
- actualizar por `id`;
- eliminar por `id`;
- en ciudades, poblar `countryId` con `populate`.

Los services no responden HTTP ni conocen `req` o `res`.

### `src/controllers`

Cada controller define sus endpoints dentro de `registerRoutes(app)`.

Ejemplo de estilo actual:

```ts
app.post('/api/cities', async (req, res) => {
  // logica del endpoint aqui mismo
});
```

Este enfoque se eligio porque hace la lectura mas directa: ruta y comportamiento quedan juntos en el mismo bloque.

## Dependencias del proyecto

### Produccion

- `express`
- `cors`
- `mongoose`
- `dotenv`

### Desarrollo

- `typescript`
- `ts-node`
- `nodemon`
- `@types/node`
- `@types/express`
- `@types/cors`

## Scripts disponibles

Definidos en `package.json`:

```json
{
  "dev": "nodemon --watch src --exec ts-node src/app.ts",
  "build": "tsc",
  "start": "node dist/app.js"
}
```

### Uso

Desarrollo:

```bash
npm run dev
```

Compilacion:

```bash
npm run build
```

Produccion local:

```bash
npm start
```

## Variables de entorno

Ejemplo esperado:

```env
API_USER=ejemplo_de_user
API_PASSWORD=miPasswordSuperSegura123
MONGODB_URI=mongodb+srv://admin:<password>@cluster0.plmnkmf.mongodb.net/?appName=Cluster0
JWT_SECRET=dev_secret
PORT=4000
```

### Reglas actuales

- `JWT_SECRET` es obligatorio aunque todavia no se use en autenticacion.
- `PORT` se valida como numero.
- `MONGODB_URI` puede venir con `<password>` o con `<user>` y `<password>`.
- `CORS_ORIGIN` es opcional.

## Endpoints

### Healthcheck

- `GET /api/health`

### Users

- `POST /api/users`
- `GET /api/users`
- `GET /api/users/:id`
- `PUT /api/users/:id`
- `PATCH /api/users/:id`
- `DELETE /api/users/:id`

### Countries

- `POST /api/countries`
- `GET /api/countries`
- `PUT /api/countries/:id`
- `PATCH /api/countries/:id`
- `DELETE /api/countries/:id`

### Cities

- `POST /api/cities`
- `GET /api/cities`
- `PUT /api/cities/:id`
- `PATCH /api/cities/:id`
- `DELETE /api/cities/:id`

## Convenciones adoptadas

- No se usa carpeta `routes`.
- Los endpoints se registran en cada controller.
- Los services manejan consultas y persistencia.
- Los models representan MongoDB.
- La configuracion sensible vive en `.env`.
- `dist/` es salida generada y no se trabaja manualmente.

## Recomendaciones de siguiente mejora

Si el proyecto sigue creciendo, estas serian las mejoras mas naturales:

1. Agregar validacion de entrada para `req.body`.
2. Extraer tipos DTO para create y update.
3. Agregar manejo global de errores.
4. Incorporar autenticacion real usando `JWT_SECRET`.
5. Añadir pruebas para services y controllers.

## Resumen

La version actual de `nexo-api` ya no es la configuracion inicial improvisada. Ahora es una base mas ordenada, con responsabilidades separadas y un flujo claro:

`controller -> service -> model -> MongoDB`

Eso la hace mas facil de mantener, extender y documentar.
