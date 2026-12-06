# Sistema web de gestión - Funeraria San Martín

## Backend

Servidor de aplicaciones del sistema web de gestión
administrativa, operativa y económica de la empresa
funeraria San Martín.

## Información del proyecto

- **Autor:** Josué Omar Jiménez Fernández
- **Universidad:** Universidad Salesiana de Bolivia
- **Carrera:** Ingeniería de Sistemas
- **Modalidad:** Proyecto de Grado
- **Docente guía:** Ing. Freddy Cosme Garnica Carrasco
- **Caso de estudio:** Funeraria San Martín
- **Ubicación:** Miraflores, La Paz, Bolivia
- **Estado:** Prototipo funcional preliminar con base tecnológica modernizada, en desarrollo.

## Descripción

API REST destinada a gestionar las solicitudes
provenientes de la aplicación web, procesar las
operaciones del sistema y administrar la información
almacenada en una base de datos relacional.

El backend centraliza la lógica de negocio,
la comunicación con PostgreSQL y los mecanismos
de autenticación del sistema.

## Funcionalidades implementadas

- Autenticación de usuarios mediante JWT.
- Protección de rutas mediante middleware de autenticación.
- Registro, consulta, actualización y eliminación de usuarios.
- Almacenamiento de contraseñas mediante bcrypt.
- Persistencia de información mediante Prisma ORM.
- Comunicación con PostgreSQL.
- Gestión de migraciones de la base de datos.

## Funcionalidades previstas

- Control de acceso mediante roles y permisos diferenciados.
- Administración de clientes y contratos.
- Registro de servicios funerarios.
- Seguimiento de estados operativos.
- Gestión de precios y costos.
- Cálculo de márgenes económicos.
- Procesamiento de reportes e indicadores gerenciales.

## Tecnologías

| Tecnología | Versión | Finalidad |
|---|---|---|
| Node.js | 22.19.0 | Entorno de ejecución |
| npm | 10.9.3 | Gestión de dependencias |
| TypeScript | 5.9.3 | Desarrollo con tipado estático |
| Express | 5.3.0 | Desarrollo de la API REST |
| Prisma ORM | 7.10.1 | Acceso y gestión de datos |
| Prisma Client | 7.10.1 | Consultas a la base de datos |
| Prisma Adapter PG | 7.10.1 | Conexión con PostgreSQL |
| PostgreSQL | 18.6 | Sistema gestor de base de datos |
| TSX | 4.23.15 | Ejecución de TypeScript durante el desarrollo |
| JSON Web Token (JWT) | — | Autenticación de usuarios |
| bcrypt | — | Hash de contraseñas |

Las versiones indicadas corresponden al entorno
validado durante la modernización tecnológica
del proyecto.

## Arquitectura

El backend forma parte de una arquitectura
cliente-servidor y se comunica con el frontend
mediante una API REST.

```text
Frontend: React + TypeScript
              |
          API REST
              |
      Node.js + Express
              |
         Prisma ORM
              |
        PostgreSQL
```

La comunicación entre el frontend y el backend
se realiza mediante solicitudes HTTP e intercambio
de información en formato JSON.

## Requisitos

- Node.js 22.19.0.
- npm 10.9.3.
- PostgreSQL 18.6.
- Git.
- Base de datos PostgreSQL configurada.

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone -b actualizacion https://github.com/josue-j-fernandez/Funeraria_backend.git
cd Funeraria_backend
```

La rama `actualizacion` contiene la versión
modernizada del proyecto.

### 2. Instalar dependencias

```bash
npm ci
```

Este comando permite reproducir las versiones
registradas en `package-lock.json`.

### 3. Configurar la base de datos

Crear una base de datos PostgreSQL denominada:

```text
funeraria
```

Si la base de datos ya existe, utilizar la
configuración correspondiente sin eliminar
los registros almacenados.

### 4. Configurar las variables de entorno

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

En Linux o macOS:

```bash
cp .env.example .env
```

Configurar el archivo `.env` con los valores
correspondientes al entorno local.

| Variable | Descripción |
|---|---|
| PORT | Puerto de ejecución del servidor |
| NODE_ENV | Entorno de ejecución |
| DATABASE_URL | Cadena de conexión con PostgreSQL |
| JWT_SECRET | Clave privada para la firma de tokens |
| JWT_EXPIRES_IN | Tiempo de expiración de los tokens |

El puerto utilizado durante el desarrollo es 5000.

El archivo `.env` debe permanecer excluido
del control de versiones.

Las credenciales de la base de datos y las claves
privadas no deben publicarse en el repositorio.

### 5. Configuración de Prisma

Generar Prisma Client:

```bash
npm run generate
```

Aplicar las migraciones existentes:

```bash
npm run migrate:deploy
```

Prisma permite mantener el esquema de la base
de datos sincronizado mediante migraciones
registradas en el repositorio.

### 6. Datos de demostración

El proyecto dispone de un script de inicialización
de datos de prueba.

```bash
npm run seed
```

Este comando debe utilizarse únicamente cuando
sea necesario preparar un entorno de desarrollo
o demostración.

No debe ejecutarse indiscriminadamente sobre
bases de datos que contengan información real.

### 7. Ejecutar el servidor de desarrollo

```bash
npm run dev
```

Dirección local prevista:

http://localhost:5000

El servidor de desarrollo utiliza TSX para
ejecutar el código TypeScript y detectar cambios.

### 8. Compilar el backend

```bash
npm run build
```

El código compilado se genera en el directorio
`dist`.

### 9. Ejecutar la versión compilada

```bash
npm start
```

Este comando ejecuta el código JavaScript
generado durante la compilación.

### 10. Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm ci` | Instalación reproducible de dependencias |
| `npm run dev` | Ejecutar el servidor de desarrollo |
| `npm run build` | Compilar el código TypeScript |
| `npm start` | Ejecutar el servidor compilado |
| `npm run generate` | Generar Prisma Client |
| `npm run migrate:dev` | Crear y aplicar migraciones durante el desarrollo |
| `npm run migrate:deploy` | Aplicar migraciones existentes |
| `npm run seed` | Inicializar datos de demostración |
| `npm run studio` | Abrir Prisma Studio |
| `npm audit` | Auditar las dependencias instaladas |
| `npm audit --omit=dev` | Auditar las dependencias de producción |

## Comunicación con el frontend

Durante el desarrollo local se utilizan las
siguientes direcciones:

| Componente | Dirección |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |
| PostgreSQL | localhost:5432 |

El frontend utiliza Axios para realizar solicitudes
a la API REST.

La configuración CORS del backend permite
la comunicación con el origen local del frontend.

## Seguridad

El backend incorpora los siguientes mecanismos:

- Autenticación mediante JSON Web Token.
- Protección de rutas mediante middleware.
- Hash de contraseñas mediante bcrypt.
- Configuración de credenciales mediante variables de entorno.
- Restricciones de comunicación mediante CORS.
- Auditoría de dependencias mediante npm.

Las auditorías de dependencias no sustituyen
las pruebas de seguridad de la aplicación.

Los usuarios y contraseñas de demostración
no deben reutilizarse en producción.

## Control de versiones

| Rama | Finalidad |
|---|---|
| `main` | Conservación del proyecto original |
| `actualizacion` | Versión modernizada y base de desarrollo |

La modernización tecnológica del backend fue
integrada en la rama `actualizacion`, conservando
el historial de modificaciones.

## Repositorio frontend

https://github.com/josue-j-fernandez/Funeraria_frontend

En el repositorio frontend se encuentra la descripción
general del Proyecto de Grado, sus objetivos,
beneficiarios, componentes, resultados esperados,
limitaciones y escenario de uso previsto.

## Consideraciones

El backend corresponde a una etapa preliminar
de desarrollo del Proyecto de Grado.

La modernización tecnológica establece una base
para el desarrollo progresivo de los módulos
administrativos, operativos y económicos previstos.

Para las pruebas y demostraciones se utilizarán
datos ficticios. No se publicará información
personal, económica o institucional confidencial.