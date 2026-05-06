# NOMBRE

Juan Esteban Risacos



# Taller - Limpieza de Datos y API REST

Este proyecto fue renovado para separar mejor sus responsabilidades. Ahora tiene dos partes claras:

1. Un proceso ETL para limpiar el archivo original de estudiantes.
2. Una API REST en TypeScript y MongoDB para consultar y administrar los datos.

## Estructura General

```text
proyecto/
|-- resource/
|   `-- estudiantes_calificaciones.csv
|-- estudiantes_limpios.csv
|-- etl.js
|-- LEEME.md
|-- nexo-api_configuracion.md
`-- nexo-api/
    |-- src/
    |   |-- config/
    |   |-- controllers/
    |   |-- models/
    |   `-- services/
    |-- package.json
    `-- tsconfig.json
```

## Parte 1: ETL

El archivo `etl.js` toma el CSV original y genera una version limpia.

### Archivo de entrada

`resource/estudiantes_calificaciones.csv`

### Archivo de salida

`estudiantes_limpios.csv`

### Que hace el ETL

- Limpia la cedula eliminando puntos y espacios.
- Estandariza nombres y apellidos en formato Title Case.
- Convierte notas con coma decimal a formato numerico.
- Recalcula el promedio con base en las 5 notas.
- Normaliza fechas al formato `YYYY-MM-DD`.
- Completa observaciones vacias con `Sin observaciones`.

### Como ejecutarlo

Desde la raiz del proyecto:

```bash
node etl.js
```

Si todo sale bien, se genera o actualiza `estudiantes_limpios.csv`.

## Parte 2: API REST

La carpeta `nexo-api` contiene la API renovada. Esta API usa:

- `Express` para el servidor HTTP.
- `TypeScript` para tipado y mantenibilidad.
- `Mongoose` para modelar MongoDB.
- `dotenv` para variables de entorno.

### Estructura interna de la API

- `config`: configuracion de entorno y base de datos.
- `models`: representacion de las colecciones MongoDB.
- `services`: logica de acceso a datos.
- `controllers`: definicion de endpoints y respuestas HTTP.

### Como ejecutar la API

Entra a la carpeta:

```bash
cd nexo-api
```

Instala dependencias:

```bash
npm install
```

Inicia en desarrollo:

```bash
npm run dev
```

Compila el proyecto:

```bash
npm run build
```

Ejecuta la version compilada:

```bash
npm start
```

## Variables de entorno

El archivo `.env` de `nexo-api` debe incluir, como minimo:

```env
API_USER=ejemplo_de_user
API_PASSWORD=miPasswordSuperSegura123
MONGODB_URI=mongodb+srv://admin:<password>@cluster0.plmnkmf.mongodb.net/?appName=Cluster0
JWT_SECRET=dev_secret
PORT=4000
```

Notas:

- Si `MONGODB_URI` usa `<password>`, la API reemplaza ese valor con `API_PASSWORD`.
- Si en algun momento usas `<user>` tambien, la API puede reemplazarlo con `API_USER`.
- Si no defines `CORS_ORIGIN`, la API usa `http://localhost:5173` por defecto.

## Endpoints disponibles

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

## Flujo recomendado de trabajo

1. Ejecutar el ETL y validar `estudiantes_limpios.csv`.
2. Levantar `nexo-api`.
3. Probar endpoints con Postman, Insomnia o Thunder Client.
4. Conectar luego el frontend si aplica.

## Estado actual del proyecto

Este proyecto ya no usa una carpeta `routes`.

La definicion de cada endpoint vive dentro de su controller, mientras que la logica de datos permanece en `services` y la estructura de MongoDB en `models`.
