# Entrega Final - Backend Ecommerce (Mongo + Express + Handlebars)

Proyecto completo de la entrega final con persistencia en MongoDB, gestión de productos y carritos, paginación/filtros profesional y vistas renderizadas.

## Stack

- Node.js + Express
- MongoDB + Mongoose
- `mongoose-paginate-v2`
- Handlebars

## Estructura del proyecto

```text
src/
  app.js
  config/
    db.js
    env.js
  controllers/
    carts.controller.js
    products.controller.js
    views.controller.js
  models/
    cart.model.js
    product.model.js
  routes/
    api/
      carts.router.js
      products.router.js
    index.js
    views.router.js
  services/
    cart.service.js
    product.service.js
  public/
    css/styles.css
    js/products.js
  views/
    layouts/main.handlebars
    products/index.handlebars
    products/detail.handlebars
    carts/detail.handlebars
    error.handlebars
  utils/
    errorResponse.js
    handlebars.js
    httpError.js
    seedProducts.js
```

## Configuración

1. Instalar dependencias:

```bash
npm install
```

2. Crear `.env` en la raíz (podés copiar `.env.example`):

```env
PORT=8080
MONGO_URI=mongodb://127.0.0.1:27017/proyecto_final
DEFAULT_CART_ID=
```

3. (Opcional) Cargar productos iniciales:

```bash
npm run seed
```

4. Levantar servidor:

```bash
npm run dev
```

## Docker (Backend + Mongo)

El proyecto quedó dockerizado para levantar backend + Mongo juntos.

Flujo recomendado:

```bash
# levantar contenedores en segundo plano
npm run docker:up

# cargar productos seed (80 productos)
npm run docker:seed

# ver logs del backend
npm run docker:logs
```

Comandos Docker útiles:

```bash
# estado de contenedores
docker compose ps

# ver logs de MongoDB
docker compose logs -f mongo

# reiniciar solo backend
docker compose restart app

# rebuild solo backend
docker compose up -d --build app

# entrar al contenedor app
docker compose exec app sh

# apagar contenedores (sin borrar datos)
npm run docker:down

# apagar y borrar volumen de Mongo (borra productos)
docker compose down -v
```

Verificaciones rápidas:

```bash
# comprobar que API responde
curl "http://localhost:8080/api/products?limit=5"

# contar productos en Mongo
docker compose exec mongo mongosh --eval "db.getSiblingDB('proyecto_final').products.countDocuments()"
```

URLs:

- App y vistas: `http://localhost:8080`
- API productos: `http://localhost:8080/api/products`
- MongoDB expuesto localmente: `localhost:27017`

Si aparece error de permisos Docker (`/var/run/docker.sock`):

```bash
sudo usermod -aG docker $USER
newgrp docker
```

## Endpoints de productos

### `GET /api/products`

Query params soportados:

- `limit` (opcional, default: `10`)
- `page` (opcional, default: `1`)
- `sort` (opcional: `asc` | `desc`, ordena por `price`)
- `query` (opcional)
  - Por categoría: `query=category:tecnologia`, `query=category:cocina`, `query=category:limpieza`, `query=category:hogar`
  - Por disponibilidad: `query=available`, `query=unavailable`, `query=true`, `query=false`, `query=status:true`

Respuesta:

```json
{
  "status": "success",
  "payload": [],
  "totalPages": 1,
  "prevPage": null,
  "nextPage": null,
  "page": 1,
  "hasPrevPage": false,
  "hasNextPage": false,
  "prevLink": null,
  "nextLink": null
}
```

### CRUD adicional de productos

- `GET /api/products/:pid`
- `POST /api/products`
- `PUT /api/products/:pid`
- `DELETE /api/products/:pid`

## Endpoints de carritos

- `POST /api/carts` crea carrito
- `GET /api/carts/:cid` obtiene carrito con `populate` de productos
- `POST /api/carts/:cid/products/:pid` agrega producto al carrito

### Endpoints requeridos por consigna

- `DELETE /api/carts/:cid/products/:pid` elimina un producto del carrito
- `PUT /api/carts/:cid` reemplaza todos los productos del carrito por un arreglo
- `PUT /api/carts/:cid/products/:pid` actualiza solo la cantidad (`req.body.quantity`)
- `DELETE /api/carts/:cid` vacía el carrito completo

## Vistas requeridas

- `GET /products` listado paginado + filtros + botón agregar al carrito
- `GET /products/:pid` detalle del producto + botón agregar al carrito
- `GET /carts/:cid` visualización de un carrito específico con solo sus productos

## Entrega en GitHub

Subir el proyecto a un repo público/privado **sin `node_modules`** y compartir el link.

## Ideas para mejorar el sistema

- Agregar autenticación (JWT + roles `admin`/`user`) para proteger endpoints sensibles.
- Implementar capas DTO/Repository para desacoplar modelo de base de datos.
- Validar request payload con `zod` o `joi`.
- Documentar API con OpenAPI/Swagger.
- Incorporar tests unitarios e integración (`jest` + `supertest`).
- Agregar logger profesional (`winston`/`pino`) y manejo centralizado de errores.
- Añadir índices en Mongo para mejorar performance de búsquedas por `category`, `status` y `price`.
- Containerizar con Docker + `docker-compose` para entorno reproducible.
- Sumar pipeline CI (GitHub Actions) para correr tests/lint en cada push.
# Proyecto-final
