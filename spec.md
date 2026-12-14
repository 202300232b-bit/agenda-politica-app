# Especificación Funcional del Sistema (spec.md) - Agenda Política Oficial

## 1. Descripción General
Aplicación web móvil progresiva (**Mobile-First**) para el medio radial y periodístico **Agenda Política Oficial (Anta)**. Permite a los ciudadanos leer noticias actualizadas en tiempo real, filtrar por categorías, escuchar la transmisión radial en vivo y enviar denuncias o consultas, mientras brinda a los periodistas un panel privado para gestionar publicaciones mediante un CRUD conectado a Cloud Firestore.

## 2. Roles de Usuario
- **Ciudadano / Oyente (Público General):**
  - Visualiza noticias en tiempo real sin necesidad de iniciar sesión.
  - Filtra noticias por categoría (`Todas`, `Política`, `Economía`, `Comunidades`, `Entrevista`, `Legislación`, `Cultura`, `Salud`).
  - Abre el detalle completo de cualquier noticia mediante una ventana modal.
  - Escucha la señal radial en vivo desde el reproductor integrado.
  - Explora la galería fotográfica interactiva y artículos de opinión.
  - Envía mensajes o denuncias ciudadanas mediante el formulario de contacto.
- **Periodista / Administrador (Autenticado):**
  - Inicia sesión con correo y contraseña mediante **Firebase Authentication**.
  - Crea, edita y elimina noticias en tiempo real en la colección `noticias` de Cloud Firestore.

## 3. Requisitos Funcionales (RF)
- **RF-01 (Feed de Noticias en Tiempo Real):** Cargar y mostrar automáticamente las noticias ordenadas de más reciente a más antigua mediante `onSnapshot` de Firestore.
- **RF-02 (Filtrado Dinámico):** Permitir filtrar tarjetas de noticias por categoría sin recargar la página.
- **RF-03 (Lectura Completa en Modal):** Mostrar imagen, etiqueta de categoría, título y texto completo al pulsar *Ver más*.
- **RF-04 (Transmisión Radial en Vivo):** Desplegar el reproductor de audio streaming al pulsar *Escuchar en Vivo*.
- **RF-05 (Contacto Ciudadano):** Validar y registrar mensajes de los oyentes en la colección `mensajes` de Firestore.
- **RF-06 (Autenticación Segura):** Restringir el acceso a `admin.html` únicamente a usuarios registrados en Firebase Auth.
- **RF-07 (Gestión CRUD de Noticias):** Permitir publicar nuevas noticias, cargar datos existentes para editarlos y eliminar publicaciones con confirmación previa.

## 4. Requisitos No Funcionales (RNF)
- **RNF-01 (Responsividad Móvil):** Adaptación fluida a pantallas desde 360px de ancho (menú colapsable, tarjetas en 1 columna y controles táctiles).
- **RNF-02 (Disponibilidad en la Nube):** Alojamiento serverless en **Firebase Hosting** con certificado HTTPS activo.
- **RNF-03 (Seguridad de Datos):** Reglas de Firestore que permitan lectura pública de `noticias` y creación pública de `mensajes`, restringiendo escritura/edición/borrado de noticias solo a usuarios autenticados.