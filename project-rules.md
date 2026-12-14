# Reglas y Constitución del Proyecto (project-rules.md) - Agenda Política Oficial

## 1. Identidad del Proyecto
- **Nombre de la Aplicación:** Agenda Política Oficial (Anta)
- **Propósito:** Portal informativo móvil en tiempo real y radio en vivo para la difusión de noticias políticas, económicas, comunitarias y de opinión regional.
- **Lema Institucional:** *"Con la verdad para el pueblo"*

## 2. Arquitectura y Restricciones Técnicas (Obligatorio)
- **Metodología:** Spec-Driven Development (SDD) ejecutado en Google Antigravity IDE.
- **Stack Tecnológico:** HTML5 semántico, CSS3 moderno, JavaScript modular (ES6+) y Firebase SDK v10 (modular).
- **Prohibición Estricta:** Cero código PHP (`crud.php` eliminado) y cero bases de datos relacionales locales (MySQL/XAMPP), ya que el despliegue final se realiza en **Firebase Hosting** (estático + servicios en la nube).
- **Backend en la Nube:**
  - **Cloud Firestore:** Almacenamiento NoSQL en tiempo real para colecciones `noticias` y `mensajes`.
  - **Firebase Authentication:** Control de acceso exclusivo mediante correo y contraseña para administradores/periodistas.

## 3. Reglas de Diseño e Interfaz (UI/UX Mobile-First)
- **Paleta de Colores Oficial:**
  - Verde Institucional Principal: `#008f39`
  - Verde Acento / Hover: `#00b34a`
  - Fondo General: `#f4f4f4` con imagen institucional (`choquequirao.jpeg`)
  - Superficies / Tarjetas: `#ffffff`
  - Alertas / Eliminación: `#dc3545`
- **Diseño Mobile-First:** Navegación colapsable adaptada a pantallas táctiles, tarjetas apilables de una columna en móvil, botones accesibles (mínimo 44px de alto) y retroalimentación visual clara en cada acción.

## 4. Estructura y Calidad del Código
- Todos los recursos desplegables deben residir exclusivamente dentro de la carpeta `public/`.
- Los 5 artefactos SDD (`project-rules.md`, `spec.md`, `plan.md`, `tasks.md`, `walkthrough.md`) deben mantenerse actualizados en la raíz del repositorio.