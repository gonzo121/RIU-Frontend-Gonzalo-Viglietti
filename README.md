# RIU-Frontend-Gonzalo-Viglietti

# Super Heroes Challenge

Aplicación SPA desarrollada en **Angular** para la gestión de superhéroes.

El proyecto permite listar, buscar, crear, editar, visualizar y eliminar héroes. Los datos se gestionan en memoria mediante servicios de Angular, sin necesidad de un backend externo.

## Funcionalidades

* Listado de superhéroes.
* Búsqueda de héroes por nombre.
* Alta de nuevos héroes.
* Edición de héroes existentes.
* Visualización del detalle de un héroe.
* Eliminación con diálogo de confirmación.
* Formularios reactivos con validaciones.
* Carga opcional de icono para cada héroe.
* Visualización de poderes y franquicia.
* Paginación en la vista desktop.
* Vista responsive adaptada a dispositivos móviles.
* Infinite scroll en dispositivos móviles.
* Indicador global de carga para las operaciones.
* Navegación mediante Angular Router.

## Tecnologías utilizadas

El proyecto fue desarrollado utilizando las siguientes tecnologías principales:

| Tecnología          |                                                Versión |
| ------------------- | -----------------------------------------------------: |
| Node.js             |                                                22.23.1 |
| pnpm                |                                                11.21.0 |
| Angular             |                                                 21.2.x |
| Angular CLI         |                                                21.2.20 |
| Angular Material    |                                                21.2.14 |
| Angular CDK         |                                                21.2.14 |
| TypeScript          |                                                  5.9.2 |
| RxJS                |                                                  7.8.x |
| Jest                |                                                 30.4.2 |
| jest-preset-angular |                                                 17.0.0 |
| ESLint              |                                                 10.3.0 |
| Prettier            |                                                  3.9.6 |
| Docker              |           Utilizado para la ejecución de la aplicación |
| Docker Compose      |         Utilizado para construir y levantar el entorno |
| Nginx               |               Servidor web para la build de producción |


Para las versiones exactas de las dependencias consultar `package.json` y `pnpm-lock.yaml`.

## Ejecución con Docker

El proyecto incluye configuraciones Docker separadas para **desarrollo** y **producción**.

### Requisitos

Es necesario tener instalados:

* Docker
* Docker Compose

### Entorno de desarrollo

El entorno de desarrollo utiliza Node.js y el servidor de desarrollo de Angular (`ng serve`).

Desde la raíz del proyecto ejecutar:

```bash
docker compose -f docker-compose.dev.yml up --build
```

La aplicación estará disponible en:

```text
http://localhost:4200
```

Este entorno está orientado al desarrollo local y permite trabajar utilizando el servidor de desarrollo de Angular.

Para detener los contenedores:

```bash
docker compose -f docker-compose.dev.yml down
```

### Entorno de producción

El entorno de producción utiliza un **Docker multi-stage build**.

La construcción se divide en dos etapas:

1. Una imagen de Node.js instala las dependencias y genera la build optimizada de Angular mediante `pnpm build`.
2. Los archivos estáticos generados en `dist/` se copian a una imagen liviana de **Nginx**, que se encarga de servir la aplicación.

De esta forma, la imagen final de producción no contiene Node.js, Angular CLI ni las dependencias utilizadas únicamente durante la compilación.

Para construir y levantar la aplicación en modo producción:

```bash
docker compose -f docker-compose.prod.yml up --build
```

La aplicación estará disponible en:

```text
http://localhost:4200
```

Nginx está configurado para soportar correctamente el routing de la SPA, redirigiendo las rutas que no corresponden a archivos estáticos hacia `index.html`, permitiendo que Angular Router resuelva la navegación.

Para detener los contenedores:

```bash
docker compose -f docker-compose.prod.yml down
```

### Estructura Docker

```text
docker/
├── Dockerfile.dev
├── Dockerfile.prod
└── nginx.conf

docker-compose.dev.yml
docker-compose.prod.yml
```

`Dockerfile.dev` está orientado al desarrollo local mediante `ng serve`.

`Dockerfile.prod` utiliza una construcción multi-stage y sirve la build final utilizando Nginx.


## Ejecución local para desarrollo

También es posible ejecutar la aplicación directamente con Node.js y pnpm.

### Requisitos de desarrollo

* Node.js `22.23.1`
* pnpm `11.21.0`

Instalar dependencias:

```bash
pnpm install
```

Ejecutar el servidor de desarrollo:

```bash
pnpm start
```

La aplicación estará disponible por defecto en:

```text
http://localhost:4200
```

## Testing

El proyecto utiliza **Jest** como framework de testing.

Ejecutar todos los tests:

```bash
pnpm test
```

Ejecutar los tests en modo watch:

```bash
pnpm test:watch
```

Generar el reporte de cobertura:

```bash
pnpm test:coverage
```

## Calidad de código

Ejecutar ESLint:

```bash
pnpm lint
```

Aplicar formato con Prettier:

```bash
pnpm format
```

Verificar el formato sin modificar archivos:

```bash
pnpm format:check
```



## Autor

**Gonzalo Viglietti**
