# Entrega Final BKIII - Adoption Router

Proyecto backend en Node.js + Express con:

- Tests funcionales exhaustivos del router `adoption.router.js`
- Documentacion OpenAPI con Swagger
- Dockerizacion optimizada y segura para despliegue

## 1) Estructura del proyecto

```bash
.
|-- Dockerfile
|-- README.md
|-- jest.config.cjs
|-- package.json
|-- src
|   |-- app.js
|   |-- docs
|   |   `-- swagger.js
|   |-- routes
|   |   `-- adoption.router.js
|   |-- server.js
|   `-- services
|       `-- adoption.service.js
`-- tests
    `-- adoption.router.test.js
```

### Archivos principales

- `src/routes/adoption.router.js`: endpoints funcionales de adopciones.
- `src/services/adoption.service.js`: fake service en memoria para aislar DB externa.
- `tests/adoption.router.test.js`: suite funcional completa con casos positivos/negativos/borde.
- `src/docs/swagger.js`: configuracion OpenAPI.
- `Dockerfile`: imagen de produccion optimizada.

## 2) Endpoints cubiertos

- `GET /api/adoptions`
- `GET /api/adoptions/:id`
- `POST /api/adoptions`
- `DELETE /api/adoptions/:id`
- `GET /health`
- `GET /api/docs` (Swagger UI)

## 3) Como correr el proyecto local

```bash
npm install
npm run dev
```

Servidor local: `http://localhost:3000`  
Swagger local: `http://localhost:3000/api/docs`

## 4) Ejecucion de tests funcionales

```bash

t
```

Que validan los tests:

- Creacion exitosa de adopciones.
- Validaciones de campos obligatorios.
- Validacion de valores invalidos (caso de borde).
- Error controlado de servidor (mock/fake forzado).
- Obtencion por ID existente/no existente.
- Eliminacion por ID existente/no existente.

## 5) Docker

### Construir imagen

```bash
docker build -t juliosiverio/adoption-api:1.0.0 .
```

### Ejecutar contenedor

```bash
docker run --rm -p 3002:3000 juliosiverio/adoption-api:1.0.0
```

### Probar contenedor

Abrir:

- `http://localhost:3002/health`
- `http://localhost:3002/api/docs`

## 6) Subida a DockerHub

```bash
docker login
docker push juliosiverio/adoption-api:1.0.0
```

URL publica de imagen:

- `https://hub.docker.com/r/juliosiverio/adoption-api`

## 7) Evidencia sugerida para Google Docs

Incluir capturas o logs de:

1. `npm test` (suite pasando y coverage)
2. `docker build` exitoso
3. `docker run` exitoso
4. Endpoint `/health` respondiendo OK
5. Swagger UI en `/api/docs`

## 8) Comandos utiles para entregar

```bash
# Tests
npm test

# Build Docker
docker build -t juliosiverio/adoption-api:1.0.0 .

# Run Docker
docker run --rm -p 3002:3000 juliosiverio/adoption-api:1.0.0
```
