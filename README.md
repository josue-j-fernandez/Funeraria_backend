\# Sistema web de gestión - Funeraria San Martín



\## Backend



Servidor de aplicaciones del sistema web de gestión

administrativa, operativa y económica de la empresa

funeraria San Martín.



\## Información del proyecto



\- \*\*Autor:\*\* Josué Omar Jiménez Fernández

\- \*\*Universidad:\*\* Universidad Salesiana de Bolivia

\- \*\*Carrera:\*\* Ingeniería de Sistemas

\- \*\*Modalidad:\*\* Proyecto de Grado

\- \*\*Estado:\*\* Prototipo preliminar en desarrollo



\## Descripción



API REST destinada a gestionar las solicitudes

provenientes de la aplicación web, procesar las

operaciones del sistema y administrar la información

almacenada en una base de datos relacional.



\## Funcionalidades previstas



\- Autenticación y autorización de usuarios.

\- Gestión de usuarios y roles.

\- Administración de clientes y contratos.

\- Registro de servicios funerarios.

\- Seguimiento de estados operativos.

\- Gestión de precios y costos.

\- Cálculo de márgenes económicos.

\- Procesamiento de reportes e indicadores.



\## Tecnologías



\- Node.js

\- TypeScript

\- Express

\- PostgreSQL

\- Prisma ORM

\- JSON Web Token (JWT)

\- bcrypt



\## Arquitectura



El backend forma parte de una arquitectura

cliente-servidor y se comunica con el frontend

mediante una API REST.



\## Requisitos



\- Node.js y npm.

\- PostgreSQL.

\- Git.



\## Instalación y ejecución



\### Clonar el repositorio



```bash

git clone https://github.com/josue-j-fernandez/Funeraria\_backend.git

cd Funeraria\_backend

```



\### Instalar dependencias



```bash

npm install

```



\### Configuración



Configurar una base de datos PostgreSQL local

y las variables de entorno requeridas por el proyecto.



Las credenciales y claves privadas no deben

publicarse en el repositorio.



\### Configuración de Prisma



```bash

npx prisma generate

npx prisma migrate deploy

```



\### Ejecutar el servidor



```bash

npm run dev

```



Dirección local prevista:



http://localhost:5000



\## Repositorio frontend



https://github.com/josue-j-fernandez/Funeraria\_frontend



En el repositorio frontend se encuentra la descripción

general del Proyecto de Grado, sus objetivos,

beneficiarios, componentes, resultados esperados,

limitaciones y escenario de uso previsto.



\## Consideraciones



El backend corresponde a una etapa preliminar

de desarrollo del Proyecto de Grado.



Para las pruebas y demostraciones se utilizarán

datos ficticios. No se publicará información

personal, económica o institucional confidencial.

