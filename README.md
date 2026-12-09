# 📚 Biblioteca Digital – API REST

## Universidad Cristiana Evangélica Nuevo Milenio (UCENM)

**Carrera:** Ingeniería en Sistemas Computacionales

## Descripción del proyecto

Biblioteca Digital es un sistema desarrollado para facilitar
la gestión de libros, autores, categorías, socios y préstamos
mediante una API REST conectada a una base de datos PostgreSQL
administrada en Supabase.

El proyecto cuenta con una interfaz web que permite consultar
el catálogo de libros y una documentación interactiva mediante
Swagger, desde la cual se pueden probar los diferentes
endpoints de la API.

## 🌐 Enlaces del proyecto

- Página web:
  https://biblioteca-programacion.netlify.app/

- Documentación Swagger:
  https://biblioteca-programacion.netlify.app/docs/

- API REST:
  https://biblioteca-programacion.netlify.app/api

- Repositorio GitHub:
  https://github.com/karykrisssalgutier-lab/Biblioteca

## 🎯 Objetivo

Desarrollar e implementar una API REST que permita gestionar
los recursos de una biblioteca, aplicando operaciones CRUD,
validaciones de datos, control de disponibilidad de libros
y documentación de servicios web.

## 🛠️ Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| Node.js | Entorno de ejecución |
| Express.js | Desarrollo de la API REST |
| PostgreSQL | Motor de base de datos |
| Supabase | Administración de la base de datos |
| Netlify | Alojamiento y publicación |
| Netlify Functions | Ejecución de funciones serverless |
| Swagger / OpenAPI | Documentación y pruebas |
| Git | Control de versiones |
| GitHub | Repositorio y trabajo colaborativo |
| HTML, CSS y JavaScript | Interfaz web |

## ⚙️ Funcionalidades principales

- Consulta de categorías.
- Consulta de autores.
- Consulta de socios.
- Consulta del catálogo de libros.
- Búsqueda de libros por identificador.
- Filtrado de libros por categoría.
- Registro de nuevos libros.
- Modificación de libros existentes.
- Eliminación de libros.
- Consulta de préstamos.
- Registro de préstamos.
- Devolución de libros.
- Control de ejemplares disponibles.
- Validación de datos.
- Manejo de errores HTTP.
- Documentación interactiva mediante Swagger.

## 🏗️ Arquitectura del sistema

El sistema utiliza una arquitectura cliente-servidor
mediante servicios REST.

```text
Usuario / Swagger
        |
        v
Interfaz web / Solicitudes HTTP
        |
        v
API REST - Node.js y Express
        |
        v
Netlify Functions
        |
        v
Supabase - PostgreSQL
```

La API recibe las solicitudes HTTP, procesa las operaciones
correspondientes y establece comunicación con Supabase para
consultar o modificar la información.

## 🗄️ Base de datos

La base de datos está compuesta por cinco tablas principales:

| Tabla | Descripción |
|---|---|
| categorias | Clasificación de los libros |
| autores | Información de los autores |
| libros | Información y disponibilidad de libros |
| socios | Información de los usuarios de la biblioteca |
| prestamos | Registro de préstamos y devoluciones |

También se utilizan funciones de PostgreSQL para gestionar
el registro y la devolución de préstamos, manteniendo
actualizada la disponibilidad de los ejemplares.

## 📡 Endpoints de la API

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/health | Verificar el estado de la API |
| GET | /api/categorias | Consultar categorías |
| GET | /api/autores | Consultar autores |
| GET | /api/socios | Consultar socios |
| GET | /api/libros | Consultar todos los libros |
| GET | /api/libros?categoria_id=1 | Filtrar por categoría |
| GET | /api/libros/{id} | Consultar un libro |
| POST | /api/libros | Registrar un libro |
| PUT | /api/libros/{id} | Modificar un libro |
| DELETE | /api/libros/{id} | Eliminar un libro |
| GET | /api/prestamos | Consultar préstamos |
| POST | /api/prestamos | Registrar un préstamo |
| PUT | /api/prestamos/{id}/devolver | Devolver un libro |

## 🔎 Ejemplos de consultas

### Consultar todos los libros

GET /api/libros

### Consultar libros de Programación

GET /api/libros?categoria_id=1

### Consultar libros de Redes

GET /api/libros?categoria_id=2

### Registrar un libro

POST /api/libros

```json
{
  "titulo": "Introducción a JavaScript",
  "isbn": "9781234567897",
  "anio_publicacion": 2025,
  "ejemplares_disponibles": 5,
  "categoria_id": 1,
  "autor_id": 1
}
```

### Registrar un préstamo

POST /api/prestamos

```json
{
  "libro_id": 1,
  "socio_id": 1
}
```

### Devolver un libro

PUT /api/prestamos/{id}/devolver

## 📋 Códigos de respuesta HTTP

| Código | Significado |
|---|---|
| 200 | Operación realizada correctamente |
| 201 | Recurso registrado correctamente |
| 400 | Solicitud o datos incorrectos |
| 404 | Recurso no encontrado |
| 409 | Conflicto con los datos existentes |
| 500 | Error interno del servidor |

## 📁 Estructura del proyecto

```text
Biblioteca/
├── netlify/
│   └── functions/
│       └── api.js
├── public/
│   ├── docs/
│   │   └── index.html
│   ├── index.html
│   └── openapi.yaml
├── sql/
│   └── schema.sql
├── .env.example
├── .gitignore
├── netlify.toml
├── package.json
├── package-lock.json
└── README.md
```

## 💻 Instalación y ejecución local

### Requisitos

- Node.js 22.
- npm.
- Git.
- Cuenta y proyecto en Supabase.
- Visual Studio Code u otro editor de código.

### 1. Clonar el repositorio

```bash
git clone https://github.com/karykrisssalgutier-lab/Biblioteca.git
cd Biblioteca
```

### 2. Instalar las dependencias

```powershell
npm.cmd install
```

### 3. Configurar la base de datos

Crear un proyecto en Supabase y ejecutar el contenido del
archivo `sql/schema.sql` desde el editor SQL.

Verificar que el rol utilizado por el servidor tenga los
permisos necesarios sobre las tablas y secuencias.

### 4. Configurar las variables de entorno

Crear el archivo `.env` a partir de `.env.example`.

```powershell
Copy-Item .env.example .env
```

Configurar las siguientes variables con las credenciales
del proyecto de Supabase:

```env
SUPABASE_URL=URL_DE_SUPABASE
SUPABASE_SECRET_KEY=CLAVE_SECRETA_DE_SUPABASE
```

### 5. Ejecutar el proyecto

```powershell
node --env-file=.env .\node_modules\netlify-cli\bin\run.js dev
```

### 6. Acceder al sistema

- Página web: http://localhost:8888/
- Swagger: http://localhost:8888/docs/
- API REST: http://localhost:8888/api/health

## 🔐 Seguridad y validaciones

- Uso de variables de entorno para las credenciales.
- Exclusión del archivo `.env` mediante `.gitignore`.
- Validación de campos obligatorios.
- Validación de identificadores.
- Control de ISBN duplicados.
- Validación de disponibilidad de ejemplares.
- Control de préstamos y devoluciones.
- Manejo de errores mediante códigos HTTP.

El proyecto tiene fines académicos y utiliza datos de prueba.
La API pública permite realizar operaciones sin autenticación
para facilitar su evaluación y demostración.

Las claves secretas de Supabase no deben publicarse ni
compartirse en el repositorio.

## 🚀 Despliegue

El proyecto se encuentra publicado en Netlify y conectado
al repositorio de GitHub.

Las actualizaciones realizadas en la rama principal `main`
generan automáticamente una nueva publicación del sistema.

## 🧪 Pruebas y validación del sistema

Se realizaron pruebas funcionales mediante Swagger
para verificar el funcionamiento de la API REST
publicada en Netlify.

| Prueba realizada | Resultado | Estado HTTP |
|---|---|---|
| Estado de la API | Funcionamiento correcto | 200 OK |
| Consulta de categorías | 2 categorías | 200 OK |
| Consulta de libros | 7 libros | 200 OK |
| Filtro por Programación | 5 libros | 200 OK |
| Filtro por Redes | 2 libros | 200 OK |

Los resultados obtenidos permiten comprobar la correcta
comunicación entre la API REST y Supabase, así como
el funcionamiento de las consultas y los filtros
implementados.

## 👥 Integrantes

- Kritza Paoli Salazar Posadas.
- Kary Jassell Banegas Gutiérrez.

## 🎓 Finalidad académica

Proyecto desarrollado en el marco de la asignatura
**Programación para Dispositivos Móviles II**, de la carrera
de Ingeniería en Sistemas Computacionales de la Universidad
Cristiana Evangélica Nuevo Milenio (UCENM).

Su finalidad es aplicar los conocimientos adquiridos durante
la asignatura mediante el diseño, desarrollo, documentación
y publicación de una API REST, integrando bases de datos,
servicios web, control de versiones, trabajo colaborativo
y herramientas de despliegue en la nube.

---

**Biblioteca Digital | Programación para Dispositivos Móviles II | UCENM | 2026**
