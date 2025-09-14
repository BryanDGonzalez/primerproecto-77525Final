# Tienda de Mangas - Backend con MongoDB

Una aplicación web de tienda de mangas construida con Node.js, Express, Handlebars, Socket.io y MongoDB.

## Características

- **Persistencia con MongoDB**: Sistema de base de datos robusto
- **Gestión avanzada de productos**: Filtros, paginación y ordenamiento
- **Gestión profesional de carritos**: Con referencias a productos
- **Interfaz web moderna**: Con Handlebars y Bootstrap 5
- **Comunicación en tiempo real**: Con Socket.io
- **API REST completa**: Con todos los endpoints necesarios

## Instalación

### Prerrequisitos
- Node.js (versión 14 o superior)
- MongoDB (local o en la nube)

### Pasos de instalación

1. **Clona el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd primerproyecto-77525
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Configura MongoDB**
   - Instala MongoDB localmente o usa MongoDB Atlas
   - Crea un archivo `.env` en la raíz del proyecto:
   ```env
   MONGODB_URI=mongodb://localhost:27017/tienda-mangas
   PORT=8080
   ```

4. **Ejecuta la aplicación**
   ```bash
   npm start
   ```

5. **Abre tu navegador**
   - Vista principal: `http://localhost:8080/home`
   - Productos: `http://localhost:8080/products`
   - API: `http://localhost:8080/api/products`

## Estructura del proyecto

```
├── src/
│   ├── app.js                  # Aplicación principal
│   ├── config/
│   │   └── database.js         # Configuración de MongoDB
│   ├── models/                 # Modelos de Mongoose
│   │   ├── Product.js
│   │   └── Cart.js
│   ├── managers/               # Gestores de datos
│   │   ├── ProductManager.js
│   │   └── CartManager.js
│   └── routes/                 # Rutas de la API y vistas
│       ├── products.router.js
│       ├── carts.router.js
│       └── views.router.js
├── views/                      # Plantillas Handlebars
│   ├── layouts/
│   │   └── main.handlebars
│   ├── products.handlebars
│   ├── productDetail.handlebars
│   ├── cart.handlebars
│   └── error.handlebars
├── public/                     # Archivos estáticos
└── data/                       # Archivos de datos JSON (legacy)
```

## API Endpoints

### Productos
- `GET /api/products` - Obtener productos con filtros y paginación
  - Query params: `limit`, `page`, `query`, `sort`
  - Ejemplo: `/api/products?limit=5&page=1&query={"category":"manga"}&sort=asc`
- `GET /api/products/:pid` - Obtener producto por ID
- `POST /api/products` - Crear nuevo producto
- `PUT /api/products/:pid` - Actualizar producto
- `DELETE /api/products/:pid` - Eliminar producto

### Carritos
- `POST /api/carts` - Crear nuevo carrito
- `GET /api/carts/:cid` - Obtener carrito por ID (con productos completos)
- `POST /api/carts/:cid/product/:pid` - Agregar producto al carrito
- `DELETE /api/carts/:cid/products/:pid` - Eliminar producto específico del carrito
- `PUT /api/carts/:cid` - Actualizar todos los productos del carrito
- `PUT /api/carts/:cid/products/:pid` - Actualizar cantidad de un producto
- `DELETE /api/carts/:cid` - Eliminar todos los productos del carrito

### Vistas
- `GET /` - Redirige a productos
- `GET /products` - Lista de productos con paginación y filtros
- `GET /products/:pid` - Vista detallada de un producto
- `GET /carts/:cid` - Vista de un carrito específico
- `GET /home` - Página de inicio
- `GET /realtimeproducts` - Productos en tiempo real

## Características avanzadas

### Filtros de productos
- **Por categoría**: `?query={"category":"manga"}`
- **Por disponibilidad**: `?query={"status":true}`
- **Por stock**: `?query={"stock":"available"}`

### Paginación
- **Límite de productos**: `?limit=10`
- **Página específica**: `?page=2`
- **Respuesta incluye**: `totalPages`, `hasPrevPage`, `hasNextPage`, `prevLink`, `nextLink`

### Ordenamiento
- **Por precio ascendente**: `?sort=asc`
- **Por precio descendente**: `?sort=desc`

### Gestión de carritos
- **Referencias a productos**: Los carritos almacenan solo IDs de productos
- **Populate automático**: Los productos se cargan completos con `.populate()`
- **Validaciones**: Verificación de existencia de productos y carritos
- **Operaciones completas**: Agregar, eliminar, actualizar cantidades

## Tecnologías utilizadas

- **Backend**: Node.js, Express.js
- **Base de datos**: MongoDB, Mongoose
- **Frontend**: Handlebars, Bootstrap 5, Font Awesome
- **Tiempo real**: Socket.io
- **Variables de entorno**: dotenv

## Desarrollo

### Scripts disponibles
```bash
npm start          # Iniciar servidor
npm install        # Instalar dependencias
```

### Variables de entorno
- `MONGODB_URI`: URL de conexión a MongoDB
- `PORT`: Puerto del servidor (default: 8080)

