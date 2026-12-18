# Authentication Playground

Authentication Playground es un proyecto de aprendizaje enfocado en comprender los mecanismos de autenticación y autorización en aplicaciones web desde la perspectiva del desarrollo Front-End.

El proyecto proporciona un entorno práctico para explorar distintos mecanismos de autenticación, comprender sus implicaciones de seguridad y estudiar cómo interactúan las aplicaciones Front-End y Back-End para proteger recursos.

## Objetivos de aprendizaje

- Comprender el funcionamiento de la autenticación tradicional basada en sesiones.
- Explorar la autenticación mediante JWT utilizando Access Tokens y Refresh Tokens.
- Comprender el manejo seguro de cookies, incluyendo las cookies HttpOnly.
- Estudiar los flujos de autenticación y autorización.
- Explorar la expiración, renovación y revocación de credenciales.
- Comprender cómo funcionan las rutas protegidas y el control de acceso basado en roles.
- Identificar las responsabilidades de autenticación y autorización entre Front-End y Back-End.

## Stack tecnológico

| Área | Tecnologías |
|---|---|
| Front-End | React, TypeScript, Vite |
| Back-End | Node.js, TypeScript, Fastify |
| Gestión de paquetes | pnpm Workspaces |
| Base de datos | SQLite |

## Estructura del proyecto

```text
authentication-playground/
├── frontend/   # Aplicación Front-End
├── backend/    # API Back-End
└── .opencode/  # Flujo de desarrollo asistido por IA
```

## Primeros pasos

### Requisitos

- Node.js
- pnpm

### Instalación

Clona el repositorio e instala las dependencias:

```bash
pnpm install
```

### Desarrollo

Inicia las aplicaciones Front-End y Back-End simultáneamente:

```bash
pnpm dev
```

### Compilación

Compila ambas aplicaciones:

```bash
pnpm build
```

## Estrategias de autenticación

El proyecto contempla el estudio e implementación de dos estrategias de autenticación independientes:

- **Autenticación basada en sesiones:** el estado de autenticación es administrado por el Back-End mediante sesiones almacenadas en el servidor.
- **Autenticación basada en JWT:** utiliza Access Tokens de corta duración y Refresh Tokens para gestionar la autenticación.

Ambas estrategias se implementarán y estudiarán de manera independiente, permitiendo comprender sus diferencias, responsabilidades y características de seguridad.

## Estado del proyecto

El proyecto se encuentra en desarrollo. Las funcionalidades y los módulos de aprendizaje se incorporarán progresivamente.

## Licencia

Pendiente de definir.