# Plan Arquitectónico y Técnico (plan.md) - Agenda Política Oficial

## 1. Arquitectura General del Sistema
La aplicación migra de un modelo monolítico local (PHP + MySQL) hacia una arquitectura **Serverless Mobile-First** alojada en **Firebase Hosting**, consumiendo directamente servicios gestionados en la nube mediante el **Firebase JavaScript SDK v10 (Modular)** desde el navegador del cliente.

```text
[Dispositivo Móvil / Web]
       │
       ├──► Firebase Hosting (Archivos estáticos en /public)
       ├──► Firebase Authentication (Login Email/Password para Admin)
       └──► Cloud Firestore (Base de datos NoSQL en tiempo real)
                 ├── Colección: noticias (Lectura pública / Escritura admin)
                 └── Colección: mensajes (Creación pública / Lectura admin)