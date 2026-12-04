# Última Fila (The Back Row)

Sistema web del **Cine Comunitario Luz de Barrio**: cartelera pública, compra de boletas en línea y en taquilla, validación del ingreso a la sala y administración del cine. Proyecto de Programación en Java (UTS).

Spring Boot 4.2.0, Java 21, Thymeleaf, Spring Data JPA, Bootstrap 5. Base de datos **H2** por defecto y **MySQL** por perfil. Puerto **8093**.

## Capturas de la aplicación

### Inicio

![Página de inicio de The Back Row con el emblema del cine, el lema «Tu cine, tu última fila» y la película destacada Blade Runner 2049 con los botones Comprar boletas, Ver cartelera, Iniciar sesión y Registrarme](docs/capturas/captura-2026-12-04-152740.png "Inicio de The Back Row")

Página pública con la marca, el lema del cine y la película destacada, con accesos a comprar boletas, ver la cartelera, iniciar sesión y registrarse.

### Iniciar sesión

![Formulario de inicio de sesión con los campos Correo y Clave (con botón Mostrar), el botón Entrar y el enlace para registrarse](docs/capturas/captura-2026-12-04-152802.png "Iniciar sesión")

Formulario con correo y clave (la clave se puede mostrar u ocultar) y un enlace para quien aún no tiene cuenta.

### Administración: películas

![Pantalla de administración de películas con el buscador por título, el botón Nueva película y una tabla con título, género, duración, clasificación, estado y las acciones Editar y Eliminar](docs/capturas/captura-2026-12-04-152832.png "Administración de películas")

Listado de las 12 películas con búsqueda por título, clasificación por colores y las acciones para crear, editar y eliminar.

### Mis boletas

![Pantalla Mis boletas con las compras pagadas del cliente, cada una con su código, fecha, total, el botón Cancelar compra y la lista de sillas con película, sala, función y código de boleta](docs/capturas/captura-2026-12-04-152957.png "Mis boletas")

Compras del cliente con su estado, total y opción de cancelar, y el detalle de cada boleta: silla, película, sala, función y código.

## Requisitos previos

- **JDK 21** (`java -version` debe mostrar 21).
- **Git**.
- Para el perfil MySQL: un servidor **MySQL 8** o Docker.
- No hace falta instalar Maven: el proyecto trae Maven Wrapper (`mvnw` y `mvnw.cmd`).

## Arrancar con H2 (por defecto)

No necesita instalar ni configurar nada más.

```bash
git clone https://github.com/erikagualdron-uts/ultima-fila.git
cd ultima-fila
./mvnw spring-boot:run
```

En Windows (PowerShell o CMD): `.\mvnw.cmd spring-boot:run`. Cuando aparezca `Started UltimaFilaApplication`, abre **http://localhost:8093**.

- Los datos de ejemplo se **recrean en cada arranque** (8 géneros, 12 películas, 3 salas, funciones de dos semanas, 5 usuarios y 11 compras con 26 boletas). Lo que se haga en una sesión no se conserva al reiniciar.
- **Las compras y boletas (códigos `C-DEMO…` y `B-DEMO…`) son datos de ejemplo ficticios**, no uso real de la aplicación. Están fechadas del 4 al 6 de diciembre de 2026 para que el dashboard y la ocupación muestren movimiento esos días; no son resultados de pruebas. Las pruebas reales están en `especificaciones/pruebas-mysql.md`.
- La base es un archivo en `./data/` (fuera de Git). Solo puede haber **una instancia** a la vez: si arrancas dos, la segunda falla con «The file is locked: ultimafila.mv.db».
- Si el puerto 8093 está ocupado, usa otro: `./mvnw spring-boot:run "-Dspring-boot.run.arguments=--server.port=8094"`.
- En macOS o Linux, si `./mvnw` responde «Permission denied», ejecuta `chmod +x mvnw` (o usa `sh mvnw spring-boot:run`).

### Cuentas de prueba

Todas usan la clave **`Clave1234`** (datos ficticios de `src/main/resources/data.sql`).

| Rol | Correo | Al iniciar sesión va a |
|---|---|---|
| Administrador | `admin@luzdebarrio.test` | `/admin` (dashboard) |
| Taquillero | `taquilla@luzdebarrio.test` | `/taquilla` |
| Acomodador | `acomodador@luzdebarrio.test` | `/acomodador` (control de ingreso) |
| Cliente | `camila@correo.test` y `carlos@correo.test` | `/cartelera` |

Sin iniciar sesión se puede ver la página de inicio, la cartelera, el detalle de cada película y el mapa de sillas, y registrarse como cliente.

### Consola de H2

Con el perfil `h2` hay una consola web para consultar la base: **http://localhost:8093/h2-console**.

| Campo | Valor |
|---|---|
| JDBC URL | `jdbc:h2:file:./data/ultimafila;MODE=MySQL;DATABASE_TO_LOWER=TRUE` |
| Usuario | `sa` |
| Clave | (vacía) |

La consola está activada en el perfil `h2`. Al arrancar con `spring-boot:run` (modo desarrollo, con DevTools) Spring Boot la deja disponible también con el perfil `mysql`; en el jar empaquetado (`java -jar`) con `mysql` no existe y responde 404.

## Arrancar con MySQL

El perfil `mysql` usa las mismas entidades y repositorios: cambiar de base solo cambia el perfil. Las credenciales **nunca** van en el repositorio: se pasan como variables de entorno.

### Variables de entorno

| Variable | Obligatoria | Por defecto | Para qué sirve |
|---|---|---|---|
| `SPRING_PROFILES_ACTIVE` | Sí | `h2` | Debe valer `mysql` |
| `DB_USER` | Sí | — | Usuario de MySQL |
| `DB_PASSWORD` | Sí | — | Clave de MySQL |
| `DB_HOST` | No | `localhost` | Servidor |
| `DB_PORT` | No | `3306` | Puerto |
| `DB_NAME` | No | `ultimafila` | Base de datos; se crea sola si no existe |
| `DB_SSL_MODE` | No | `DISABLED` | Modo SSL del conector (`REQUIRED` en un MySQL administrado como Aiven) |
| `DDL_AUTO` | No | `validate` | Qué hace Hibernate con las tablas: `validate` solo comprueba que existan y no modifica nada; `create` las recrea; `update` las ajusta |
| `DB_INIT` | No | `never` | `always` carga `data.sql` (datos de ejemplo); `never` no la ejecuta |

### MySQL local con Docker (opcional)

```bash
docker run -d --name ultimafila-mysql -e MYSQL_ROOT_PASSWORD=<tu-clave> -p 3306:3306 mysql:8.0
```

Usa una clave propia en lugar de `<tu-clave>` y, con este contenedor, `DB_USER=root`. Para detenerlo y reanudarlo: `docker stop ultimafila-mysql` y `docker start ultimafila-mysql`.

### Primer arranque (crea las tablas y carga los datos de ejemplo)

Bash:

```bash
export SPRING_PROFILES_ACTIVE=mysql DB_USER=root DB_PASSWORD='<tu-clave>' DDL_AUTO=create DB_INIT=always
./mvnw spring-boot:run
```

PowerShell:

```powershell
$env:SPRING_PROFILES_ACTIVE='mysql'; $env:DB_USER='root'; $env:DB_PASSWORD='<tu-clave>'; $env:DDL_AUTO='create'; $env:DB_INIT='always'
.\mvnw.cmd spring-boot:run
```

En el primer arranque con `create` salen unos avisos `WARN` de `alter table … drop foreign key`: son normales, porque las tablas todavía no existen.

### Arranques siguientes (conservan los datos)

Quita `DDL_AUTO` y `DB_INIT` (los valores por defecto son `validate` y `never`, que nunca modifican la base):

```bash
unset DDL_AUTO DB_INIT
./mvnw spring-boot:run
```

En PowerShell: `Remove-Item Env:DDL_AUTO, Env:DB_INIT`. **No dejes `DB_INIT=always` ni `DDL_AUTO=create`** después del primer arranque: recargarían los datos de ejemplo o borrarían las tablas. Con una base vacía y los valores por defecto la aplicación **no arranca** (error `Schema validation: missing table`), porque no crea nada: usa `DDL_AUTO=create` y `DB_INIT=always` solo la primera vez.

### Spring Tools for Eclipse

Run Configurations → pestaña **Environment**: agrega `SPRING_PROFILES_ACTIVE`, `DB_USER`, `DB_PASSWORD` y las demás variables de la tabla.

## Despliegue con Docker, Render y Aiven

El `Dockerfile` compila el jar y lo ejecuta con un usuario sin privilegios. La aplicación escucha el puerto de la variable `PORT` (en Render la define la plataforma; en local sigue siendo 8093). Ninguna credencial va en el repositorio ni en la imagen: todo entra por variables de entorno.

Probar la imagen en local contra un MySQL de Docker:

```bash
docker build -t ultimafila .
docker network create ultimafila-red
docker run -d --name ultimafila-mysql-prueba --network ultimafila-red -e MYSQL_ROOT_PASSWORD=<tu-clave> -e MYSQL_DATABASE=defaultdb mysql:8.0
docker run -d --name ultimafila-app --network ultimafila-red -p 8096:8096 -e PORT=8096 -e SPRING_PROFILES_ACTIVE=mysql -e DB_HOST=ultimafila-mysql-prueba -e DB_NAME=defaultdb -e DB_USER=root -e DB_PASSWORD=<tu-clave> -e DDL_AUTO=create -e DB_INIT=always ultimafila
```

En Render, en el servicio web (entorno Docker), las variables son las de la tabla de MySQL más estas:

| Variable | Valor |
|---|---|
| `SPRING_PROFILES_ACTIVE` | `mysql` |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` | los de Aiven (el puerto no es 3306) |
| `DB_NAME` | `defaultdb` (o el nombre de la base creada en Aiven) |
| `DB_SSL_MODE` | `REQUIRED` |
| `SPRING_THYMELEAF_CACHE` | `true` |
| `SPRING_JPA_SHOW_SQL` | `false` |
| `SERVER_FORWARD_HEADERS_STRATEGY` | `framework` |
| `DDL_AUTO` y `DB_INIT` | `create` y `always` **solo en el primer despliegue**; bórralas cuando la cartelera cargue |

Con `DDL_AUTO` y `DB_INIT` sin definir, un reinicio o un nuevo despliegue nunca borra ni recarga la base.

## Pruebas

```bash
./mvnw test
```

La prueba `UltimaFilaApplicationTests` abre la misma base H2 en archivo que la aplicación, así que **cierra la aplicación antes**. Si no puedes cerrarla, usa una base en memoria: `./mvnw test "-Dspring.datasource.url=jdbc:h2:mem:pruebas;MODE=MySQL;DATABASE_TO_LOWER=TRUE"`.

Los resultados de las pruebas de extremo a extremo sobre MySQL están en [`especificaciones/pruebas-mysql.md`](especificaciones/pruebas-mysql.md) y los de la revisión a 375 px en [`especificaciones/revision-375px.md`](especificaciones/revision-375px.md).

## Estructura del proyecto

```
src/main/java/com/utsproyecto/ultimafila
├── controller   controladores que devuelven vistas Thymeleaf (patrón PRG)
├── repository   repositorios JPA y consultas JPQL
├── model        entidades y enums
└── config       interceptor de sesión por rol, configuración web y manejo de errores
src/main/resources
├── templates    vistas Thymeleaf (layout común, administración, compra, taquilla, ingreso)
├── static       Bootstrap, CSS y JavaScript propios, fuentes e imágenes (funciona sin internet)
├── data.sql     datos de ejemplo, compatibles con H2 y MySQL
└── application*.properties   configuración base y perfiles h2 y mysql
especificaciones   constitución, requisitos, MER, pantallas, tareas y resultados de pruebas
```

Documentación del proyecto: [`especificaciones/requisitos.md`](especificaciones/requisitos.md) (25 requisitos con criterios Given/When/Then), [`especificaciones/mer.md`](especificaciones/mer.md), [`especificaciones/pantallas.md`](especificaciones/pantallas.md), [`especificaciones/tasks.md`](especificaciones/tasks.md), [`DISENO.md`](DISENO.md) e [`INSTRUCCIONES.md`](INSTRUCCIONES.md).

## Afiches de las películas

Las 12 películas de ejemplo son títulos reales y sus afiches están en `src/main/resources/static/img/posters/`, para que la cartelera se vea completa sin internet. **Los afiches son material de terceros** (sus titulares son los estudios y distribuidores de cada película) y se usan **solo con fines académicos**, dentro de este proyecto de la UTS; no se ofrecen con licencia de reutilización ni se usan comercialmente.

Se descargaron de estos sitios: acsta.net (Sensacine: John Wick, Mad Max, Coco, IT, Spider-Man, Mi pobre angelito y Free Solo), media-amazon.com (Titanic, La La Land, Interestelar y Blade Runner 2049) y numax.org (El resplandor). Si un titular pide retirar un afiche, se borra el archivo y su fila queda con el degradado de respaldo.

## Decisiones

- **Consola de H2 con un módulo aparte.** Spring Boot 4 separó la consola web de H2 en el módulo `spring-boot-h2console`. Se agregó como complemento de la dependencia H2 (es la herramienta de consulta del perfil `h2`, no una función nueva del sistema) y se activa en el perfil `h2`. Está registrado en la nota de [`especificaciones/constitucion.md`](especificaciones/constitucion.md).
- **Tablas de administración con desplazamiento interno en pantallas pequeñas.** A 375 px ninguna pantalla se desplaza horizontalmente, pero las cinco tablas de administración (géneros, películas, salas, funciones y usuarios) se desplazan **dentro de su propio contenedor** para no recortar columnas. Se acepta como cumplimiento de NFR-CIN-003.
