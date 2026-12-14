# Plan de Tareas Atómicas (tasks.md) - Agenda Política Oficial

## Fase 1: Definición SDD Inicial (Completado - 100%)
- [x] Crear estructura raíz del proyecto `agenda-politica-app`.
- [x] Redactar constitución y reglas en `project-rules.md`.
- [x] Especificar requisitos funcionales, roles y pantallas en `spec.md`.
- [x] Definir arquitectura Cloud Firestore y estructura de carpetas en `plan.md`.
- [x] Desglosar plan de ejecución en `tasks.md`.

## Fase 2: Migración UI Mobile-First (Completado - 100%)
- [x] Reorganizar recursos estáticos dentro de la carpeta desplegable `public/`.
- [x] Migrar y optimizar `style.css` corrigiendo selector universal y adaptando navegación móvil.
- [x] Actualizar `index.html` con filtros de categoría dinámicos, modal de detalle de noticia y reproductor en vivo.
- [x] Crear `admin.html` reemplazando el antiguo `crud.php` con interfaz de Login y panel CRUD.

## Fase 3: Integración con Firebase (En Ejecución)
- [ ] Crear proyecto en consola de Firebase y habilitar Authentication (Email/Password) y Cloud Firestore.
- [ ] Configurar `public/js/firebase-config.js` con credenciales reales del proyecto.
- [x] Implementar lectura en tiempo real de noticias y envío de mensajes de contacto en `public/js/app.js`.
- [x] Implementar autenticación y operaciones CRUD (Crear, Editar, Eliminar) en `public/js/admin.js`.

## Fase 4: Pruebas y Despliegue en Firebase Hosting (Pendiente)
- [ ] Aplicar reglas de seguridad en Cloud Firestore (`firestore.rules`).
- [ ] Desplegar aplicación mediante Firebase CLI (`firebase deploy`) hacia `*.web.app`.
- [ ] Realizar pruebas funcionales en dispositivo móvil y documentar evidencias en `walkthrough.md`.