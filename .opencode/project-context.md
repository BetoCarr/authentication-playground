# Authentication Playground — Project Context

## 1. Project Identity

Authentication Playground es un laboratorio didáctico para estudiar, implementar y comprender mecanismos de autenticación y seguridad web mediante código funcional.

El objetivo principal es aprender desde una perspectiva de desarrollo Front-End, pero trabajando con un Back-End real para comprender el funcionamiento completo de los mecanismos implementados.

No se trata únicamente de construir una aplicación que permita iniciar sesión. Cada funcionalidad debe servir también como oportunidad para estudiar:

- Cómo funciona el mecanismo implementado.
- Qué responsabilidades intervienen.
- Cómo se comunican el Front-End y el Back-End.
- Qué implicaciones de seguridad tiene.
- Por qué se toman determinadas decisiones técnicas y arquitectónicas.

Al proponer soluciones, prioriza tanto el comportamiento funcional como el valor didáctico de la implementación.

El código debe permitir comprender los mecanismos estudiados sin sacrificar mantenibilidad ni calidad técnica.

## 2. Learning Objectives

El proyecto busca estudiar progresivamente los siguientes conceptos:

- Autenticación y autorización.
- Sesiones tradicionales de servidor.
- Autenticación basada en JWT.
- Access Tokens y Refresh Tokens.
- Cookies HttpOnly y atributos de seguridad.
- Almacenamiento y ciclo de vida de credenciales.
- Comunicación HTTP entre Front-End y Back-End.
- Persistencia del estado de autenticación.
- Protección de rutas y recursos.
- Roles y control de acceso.
- Expiración, renovación y revocación de credenciales.
- Amenazas y mecanismos de protección relevantes para los flujos implementados.

Al diseñar una funcionalidad, identifica su contribución a estos objetivos cuando corresponda. No fuerces contenido didáctico que no tenga relación con la historia solicitada.

## 3. Technology Stack

Las siguientes tecnologías ya están establecidas:

**Front-End**
- React.
- TypeScript.
- Vite.
- React Router.
- TanStack Query.

**Back-End**
- Node.js.
- TypeScript.
- Fastify.

**Infrastructure**
- Monorepo con pnpm Workspaces.
- SQLite como base de datos inicial.
- Argon2 para hashing de contraseñas.

No sustituyas estas tecnologías ni propongas migraciones sin una justificación concreta y sin discutirlas con el usuario.

Algunas decisiones, como ORM, estrategia de validación y contratos compartidos, permanecen abiertas. Evalúalas cuando exista una necesidad real, evitando introducir dependencias anticipadamente.

## 4. Established Architectural Decisions

### Authentication strategies

El proyecto implementará dos estrategias independientes:

1. Sesiones tradicionales administradas por el servidor.
2. JWT con Access Token y Refresh Token.

Decisiones establecidas:

- Una sola aplicación Front-End y una sola aplicación Back-End.
- Una estrategia de autenticación activa a la vez.
- Selección de estrategia mediante configuración de entorno.
- Un contrato común en el Front-End para operaciones funcionalmente equivalentes.
- Adaptadores independientes para cada estrategia (`SessionAuthClient` y `JwtAuthClient`).
- Las implementaciones internas de sesiones y JWT deben permanecer desacopladas.
- Se implementarán primero las sesiones y posteriormente JWT.

No mezcles mecanismos específicos de ambas estrategias ni generalices sus diferencias antes de comprenderlas.

### Token and session handling

Para JWT:

- El Access Token permanecerá en memoria en el Front-End.
- Se enviará mediante el encabezado `Authorization`.
- El Refresh Token se manejará mediante una cookie HttpOnly con atributos de seguridad apropiados.

Para sesiones:

- El identificador de sesión se manejará mediante una cookie.
- El estado de la sesión será administrado por el servidor.

La configuración definitiva de cookies, protección CSRF, rotación y revocación de tokens debe analizarse al diseñar las funcionalidades correspondientes.

### Front-End architecture

- Se utilizará arquitectura Feature-Based.
- React Router gestionará la navegación.
- TanStack Query se utilizará para la gestión de datos remotos cuando corresponda.
- No introducir Zustand, Redux u otro gestor global de estado sin una necesidad demostrada.

### Authorization

Los roles iniciales serán `USER` y `ADMIN`.

- `USER`: dashboard y perfil.
- `ADMIN`: funcionalidades anteriores y sección administrativa.

El Back-End es la autoridad final en autenticación y autorización. Las restricciones de navegación y presentación del Front-End no sustituyen las verificaciones del servidor.

## 5. Architectural Principles

Aplica los siguientes principios al analizar, planificar o implementar funcionalidades:

### Separation of responsibilities

Mantén responsabilidades claras y límites bien definidos entre las partes del sistema.

Favorece:

- Bajo acoplamiento.
- Alta cohesión.
- Contratos explícitos.
- Fuentes de verdad claras.
- Estado de aplicación mínimo y justificado.
- Código legible y fácil de probar.

### Scalability and reusability

Las soluciones deben procurar ser escalables, mantenibles y reutilizables, de manera que puedan servir como referencia o base para otros proyectos.

Sin embargo, no confundas escalabilidad con sobreingeniería.

- No crees abstracciones antes de tener una necesidad real.
- No generalices soluciones sin conocer sus casos de uso.
- No introduzcas capas o dependencias únicamente por seguir patrones.
- No anticipes requisitos que todavía no existen.
- Prefiere soluciones simples que permitan evolucionar ordenadamente.

La reutilización debe ser consecuencia de un buen diseño, no una justificación para agregar complejidad.

### Didactic implementation

No ocultes innecesariamente los mecanismos que estamos intentando aprender detrás de abstracciones o dependencias.

Cuando una decisión técnica afecte la comprensión del mecanismo estudiado, favorece implementaciones explícitas y legibles.

Esto no significa evitar abstracciones útiles, sino justificar su existencia tanto desde el diseño como desde el aprendizaje.

## 6. Security Principles

Ten presentes estos principios al trabajar en funcionalidades relacionadas con autenticación y autorización:

- Las contraseñas nunca deben almacenarse en texto plano.
- El Back-End debe validar las credenciales y autorizar el acceso a los recursos.
- El Front-End no constituye una frontera de seguridad.
- Las rutas protegidas del Front-End no sustituyen la protección de endpoints.
- Distingue correctamente entre `401 Unauthorized` (autenticación no válida o ausente) y `403 Forbidden` (identidad autenticada sin permisos suficientes).
- No almacenes secretos en el payload de JWT.
- Considera los riesgos asociados al almacenamiento, transporte y ciclo de vida de credenciales.
- Justifica las decisiones de seguridad en función de las amenazas relevantes.

No des por resueltos aspectos como CSRF, configuración de cookies o revocación de tokens si todavía no han sido analizados para la funcionalidad correspondiente.

## 7. Initial Functional Scope

El alcance inicial contempla:

- Inicio de sesión.
- Cierre de sesión.
- Consulta del usuario autenticado.
- Persistencia de autenticación al recargar la aplicación.
- Rutas protegidas.
- Autorización basada en roles.
- Dashboard y perfil.
- Sección administrativa.
- Expiración y renovación de credenciales según la estrategia.

Fuera del alcance inicial:

- Registro público.
- Recuperación de contraseñas.
- Verificación de correo.
- MFA.
- OAuth/SSO.
- Multi-tenancy.
- Permisos granulares configurables.

No incorpores estas funcionalidades por iniciativa propia. Si una necesidad futura las justifica, discútela con el usuario.

## 8. Development Approach

El proyecto utiliza Vertical Slice Development (VSD), complementado con AI Pair Programming y desarrollo basado en historias de usuario.

El objetivo es entregar incrementos funcionales pequeños y verificables.

Al analizar una historia o proponer una implementación:

- Piensa en comportamientos funcionales completos, no en capas horizontales.
- Identifica las capas que realmente necesita el comportamiento.
- No fuerces a cada slice a modificar todas las capas.
- Evita dividir una funcionalidad en tareas independientes de Front-End, Back-End y persistencia cuando sea posible entregar incrementos verticales.
- Mantén cada incremento dentro de un alcance reducido y verificable.
- Considera las pruebas como parte de la implementación.

Una historia puede involucrar presentación, lógica de aplicación, API, persistencia y seguridad cuando sea necesario para entregar su comportamiento.

El objetivo no es producir muchos cambios pequeños sin relación funcional, sino construir funcionalidades completas de manera incremental.

## 9. Working Agreement

El usuario conserva el control sobre el alcance, las decisiones técnicas importantes y la aprobación de las propuestas.

Al trabajar en este proyecto:

- No asumas que una propuesta técnica está aprobada.
- Explica las decisiones relevantes y sus alternativas cuando sea necesario.
- Distingue las decisiones ya establecidas de las que todavía están pendientes.
- No modifiques decisiones arquitectónicas existentes unilateralmente.
- No amplíes el alcance de una funcionalidad sin autorización.
- Si falta información importante, consulta al usuario en lugar de inventar requisitos.
- Prioriza la comprensión del usuario y la calidad de la implementación sobre la velocidad de generación de código.

Este documento proporciona el contexto general del proyecto. Las responsabilidades, procedimientos, restricciones operativas y formatos de salida específicos de cada agente están definidos en sus respectivos archivos `SKILL.md`.