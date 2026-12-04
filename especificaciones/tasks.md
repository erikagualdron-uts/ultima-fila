# Tareas por sprint (Puerta 3)

Marca `[x]` al terminar. Cada requisito va en su rama `feature/REQ-CIN-XXX` con PR revisado por el compañero. Tablero: Por hacer · En curso (máx. 2 por persona) · En revisión · Bloqueado · Hecho. Cada desarrollador: unas 20 h por sprint.

## Preparación (13 al 15 de noviembre)

- [x] Proyecto Spring Boot en Spring Tools for Eclipse (Maven, Java 21, 7 dependencias)
- [x] `feature/config-base`: properties (puerto 8093, perfiles h2 y mysql), paquetes, `.gitignore`
- [x] Bootstrap 5 y fuentes en `static/`, layout Thymeleaf, CSS base de `DISENO.md`
- [ ] Repositorio en GitHub con ambos como colaboradores, `main` protegida, tablero Scrum

## Sprint 1 (16 al 20 de noviembre) · Facilita Erika

**Meta:** especificación v1.0 y MER aprobados, H2 con datos semilla, cartelera pública con búsqueda, filtros y detalle, los cuatro roles inician sesión viendo solo sus opciones, y el Administrador gestiona géneros, películas, salas, sillas y funciones sin cruces.

### Erika (EVGP)
- [x] Constitución SDD (`constitucion.md`)
- [x] Layout Thymeleaf con Bootstrap: navbar según rol, footer, alertas
- [x] REQ-CIN-001 Cartelera paginada (P-01)
- [x] REQ-CIN-002 Búsqueda y filtros por género y fecha (P-01)
- [x] REQ-CIN-003 Detalle de película con funciones futuras (P-02)
- [x] REQ-CIN-004 Registro de cliente con Bean Validation y hash con sal (P-03)
- [x] REQ-CIN-005 Inicio y cierre de sesión con HttpSession (P-04)
- [x] REQ-CIN-006 Interceptor por rol y acceso denegado (P-21)
- [x] REQ-CIN-025 Landing en `/` con destacadas, funciones de hoy, 3 pasos, salas y footer (P-22)
- [ ] Revisión cruzada de los PR de Yeziel

### Yeziel (YARC)
- [x] MER y 8 entidades JPA con enums y repositorios
- [x] Configuración H2 y `data.sql` (5 géneros, 10 películas, 3 salas, funciones de 2 semanas, 5 usuarios)
- [x] REQ-CIN-007 CRUD de géneros (P-10)
- [x] REQ-CIN-008 CRUD de películas (P-11, P-12)
- [x] REQ-CIN-009 Salas con generación de sillas (P-13)
- [x] REQ-CIN-010 Sillas fuera de servicio (P-14)
- [x] REQ-CIN-011 Programar funciones con cálculo de fin (P-15, P-16)
- [x] REQ-CIN-012 Regla de no solapamiento (P-16)
- [ ] Revisión cruzada de los PR de Erika

### Cierre
- [ ] Sprint Review con el PO y Sprint Retrospective

## Sprint 2 (23 al 27 de noviembre) · Facilita Yeziel

**Meta:** la app funciona sobre MySQL, el Cliente compra y cancela en línea, el Taquillero vende con las mismas reglas, el Acomodador valida el ingreso, el Administrador consulta el dashboard y gestiona al personal, y la interfaz es responsiva y maneja errores.

### Erika (EVGP), primero 013 a 015 porque REQ-CIN-018 depende de ellos
- [x] REQ-CIN-013 Mapa de sillas con JavaScript: contador, límite y total (P-05)
- [x] REQ-CIN-014 Compra en línea en una transacción con pago simulado (P-05, P-06, P-08)
- [x] REQ-CIN-015 Reglas de compra con bloqueo pesimista (P-06)
- [x] REQ-CIN-016 Mis boletas y comprobante (P-07, P-08)
- [x] REQ-CIN-017 Cancelación dentro del plazo (P-07)
- [x] REQ-CIN-023 Usuarios del personal (P-17)
- [ ] Revisión cruzada de los PR de Yeziel

### Yeziel (YARC)
- [x] Migración de H2 a MySQL con perfiles
- [x] REQ-CIN-018 Venta en taquilla (P-18, P-05, P-06, P-08)
- [x] REQ-CIN-019 Validación de boleta (P-19)
- [x] REQ-CIN-020 Rechazo de boletas inválidas (P-19)
- [x] REQ-CIN-021 Ocupación de función (P-20)
- [x] REQ-CIN-022 Dashboard (P-09)
- [x] REQ-CIN-024 Páginas de error con @ControllerAdvice (P-21)
- [ ] Revisión cruzada de los PR de Erika

### Ambos
- [x] Pruebas de extremo a extremo sobre MySQL (incluida AC-015.1 con dos navegadores) · resultados en `pruebas-mysql.md`
- [x] Revisión responsiva desde 375 px en todas las pantallas · resultados y hallazgos en `revision-375px.md`
- [x] README con pasos para H2 y MySQL (NFR-CIN-007)
- [x] Matriz de trazabilidad (REQ → responsable → tarea → código → prueba → pantalla → entidad) · `matriz-trazabilidad.md`
- [ ] Sprint Review, Retrospective y release v1.0.0

### Pendientes reales (a 4 de diciembre de 2026)

- [ ] Decidir si el desplazamiento interno de las cinco tablas de administración a 375 px cumple NFR-CIN-003 (`revision-375px.md`, hallazgo 2)
- [ ] Despliegue: `Dockerfile`, MySQL en Aiven (confirmar certificado y `DB_SSL_MODE`) y app en Render con el perfil `mysql`
- [ ] Pruebas sin hacer: rendimiento (NFR-CIN-001), macOS y Linux, un teléfono físico y los criterios sin prueba registrada (`matriz-trazabilidad.md`, sección 4)

**Demostración y entrega final:** lunes 30 de noviembre de 2026.

## Horas estimadas

| Actividad | Erika S1 | Erika S2 | Yeziel S1 | Yeziel S2 | Total |
|---|---|---|---|---|---|
| Especificación SDD y tablero | 4 | 1 | 2 | 1 | 8 |
| MER y entidades JPA | 2 | 1 | 4 | 1 | 8 |
| Base de datos (H2 y MySQL) | 0 | 1 | 1 | 3 | 5 |
| Controladores y repositorios | 5 | 6 | 6 | 6 | 23 |
| Pantallas | 7 | 8 | 5 | 6 | 26 |
| Revisión cruzada, pruebas y documentación | 2 | 3 | 2 | 3 | 10 |
| **Total** | **20** | **20** | **20** | **20** | **80** |
