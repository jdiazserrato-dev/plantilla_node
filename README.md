# template-api-node

Plantilla base para APIs REST con Node.js, Express, TypeORM y MySQL.

## Tecnologías

- **Node.js 24.x** + TypeScript
- **Express 5.x** - Framework web
- **TypeORM 0.3.x** - ORM para MySQL
- **Winston** - Logging
- **Joi** - Validación
- **Jest + Supertest** - Testing
- **ESLint + Prettier** - Linting y formateo

## Estructura

```
src/
├── controllers/     → Manejo de peticiones HTTP
├── services/        → Lógica de negocio
├── repositories/    → Acceso a datos (TypeORM)
├── entities/        → Modelos de TypeORM
├── dto/             → Data Transfer Objects
├── middlewares/     → Error handling, logging
├── config/          → Configuración de base de datos
├── utils/           → Utilidades (logger)
├── types/           → Tipos compartidos
└── validators/      → Validaciones con Joi
```

## Instalación

```bash
npm install
```

## Desarrollo

```bash
# Iniciar en modo desarrollo
npm run dev

# Ejecutar tests
npm test

# Ejecutar tests con coverage
npm run test:coverage

# Linting
npm run lint

# Formatear código
npm run format

# Compilar
npm run build
```

## Base de Datos

```bash
# Iniciar MySQL con Docker
docker-compose up -d

# Detener MySQL
docker-compose down

# Ver logs de MySQL
docker-compose logs -f mysql
```

## Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/ping` | Health check básico |
| GET | `/api/v1/ping` | Health check API v1 |
| GET | `/api/v1/health` | Health check detallado con timestamp y uptime |

### Ejemplos de Response

**GET /ping**
```json
{
  "status": "ok",
  "message": "pong"
}
```

**GET /api/v1/health**
```json
{
  "status": "ok",
  "timestamp": "2026-07-24T08:00:00.000Z",
  "uptime": 123.456
}
```

## Variables de Entorno

Ver `.env.example` para todas las variables disponibles.

| Variable | Descripción | Default |
|----------|-------------|---------|
| `NODE_ENV` | Ambiente de ejecución | `local` |
| `PORT` | Puerto del servidor | `3000` |
| `DB_HOST` | Host de MySQL | `localhost` |
| `DB_PORT` | Puerto de MySQL | `3306` |
| `DB_USERNAME` | Usuario de MySQL | `root` |
| `DB_PASSWORD` | Contraseña de MySQL | `root` |
| `DB_DATABASE` | Base de datos | `test` |
| `LOG_LEVEL` | Nivel de logging | `info` |

## Configuración por Ambientes

- **local** - Desarrollo local con logging detallado
- **beta** - Staging/testing
- **production** - Producción con logging mínimo

## Graceful Degradation

La aplicación puede iniciar sin conexión a base de datos. El endpoint `/ping` seguirá funcionando incluso si MySQL no está disponible.

## Arquitectura

```
Request → Express → Middleware → Controller → Service → Repository → DB
```

### Capas

1. **Controllers** - Manejo de peticiones HTTP
2. **Services** - Lógica de negocio
3. **Repositories** - Acceso a datos (TypeORM)
4. **Entities** - Modelos de base de datos
5. **DTOs** - Data Transfer Objects
6. **Middlewares** - Error handling, logging, validación

## Licencia

MIT
