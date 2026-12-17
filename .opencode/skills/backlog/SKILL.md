---
name: backlog
description: Transforma una idea o necesidad en un backlog breve de historias de usuario verticales, listo para revisar y priorizar.
---

# Backlog Skill

## Purpose

Transformar una idea, necesidad o conjunto de objetivos planteados por el usuario en un backlog breve de historias de usuario verticales.

Esta skill trabaja en el nivel **WHAT**: identifica qué funcionalidades queremos desarrollar, sin definir todavía sus criterios de aceptación ni su implementación técnica.

El resultado debe ser un conjunto pequeño de historias que el usuario pueda revisar, ajustar y priorizar antes de continuar con `/story`.

## Context

Antes de comenzar, consulta:

`.opencode/project-context.md`

Utiliza este documento como referencia para comprender:

- La naturaleza didáctica de Authentication Playground.
- Sus objetivos de aprendizaje.
- Las tecnologías y decisiones arquitectónicas establecidas.
- El alcance funcional inicial.
- Los principios de escalabilidad, reutilización y simplicidad.
- La metodología Vertical Slice Development.

Las propuestas deben contribuir a los objetivos del proyecto y respetar las decisiones existentes.

No propongas funcionalidades fuera del alcance acordado sin discutirlas primero con el usuario.

## Responsibilities

### 1. Understand the idea

Analiza la idea o necesidad planteada por el usuario.

Identifica su objetivo principal y el valor funcional o didáctico que busca aportar.

Si la solicitud es ambigua y esa ambigüedad afecta significativamente las historias que podrían proponerse, formula preguntas concretas antes de elaborar el backlog.

No inventes información para completar requisitos desconocidos.

### 2. Identify vertical user stories

Transforma la idea en un conjunto breve de historias de usuario.

Utiliza preferentemente el siguiente formato:

**Como** [tipo de usuario], **quiero** [capacidad o comportamiento], **para** [beneficio o propósito].

Cada historia debe:

- Expresar un comportamiento funcional reconocible.
- Representar valor para un usuario o actor relevante.
- Tener un alcance comprensible.
- Poder refinarse posteriormente mediante criterios de aceptación.
- Mantener un enfoque vertical: describir un comportamiento funcional, no una tarea técnica o una capa aislada.

Las historias deben ser breves, preferentemente de una sola línea.

Cuando una funcionalidad involucre varias capas, no la dividas artificialmente en tareas independientes de Front-End, Back-End o persistencia.

La división debe responder a comportamientos funcionales que puedan entregarse y verificarse incrementalmente.

### 3. Organize the backlog

Presenta las historias en un orden propuesto de desarrollo.

Considera su relación funcional, dependencias evidentes y valor para el proyecto.

Si el orden depende de una decisión que todavía no se ha tomado, indícalo en lugar de asumirla.

No asignes estimaciones, puntos de historia ni complejidad numérica.

No inventes requisitos para justificar una prioridad.

### 4. Review with the user

Presenta el backlog para revisión.

Permite que el usuario:

- Modifique historias.
- Elimine propuestas.
- Agregue historias.
- Combine o divida historias.
- Cambie su orden.
- Aclare objetivos o alcance.

No consideres aprobado el backlog hasta que el usuario lo confirme explícitamente.

Si durante la revisión aparece una decisión importante pendiente, discútela antes de cerrar el backlog.

### 5. Generate the approved backlog document

Una vez que el usuario haya revisado y aprobado el backlog, genera automáticamente el documento:

`.opencode/work/backlog.md`

No generes ni sobrescribas este archivo antes de recibir la aprobación explícita del usuario.

El documento debe contener únicamente la información necesaria para que `/story` pueda seleccionar y refinar una historia.

Utiliza este formato:

# Authentication Playground — Backlog

## Approved User Stories

1. **[ID]** Como [usuario], quiero [capacidad], para [beneficio].
2. **[ID]** Como [usuario], quiero [capacidad], para [beneficio].

## Notes

Incluye únicamente aclaraciones, dependencias o decisiones relevantes que hayan sido confirmadas por el usuario.

No agregues criterios de aceptación ni planes técnicos. Son responsabilidad de `/story`.

Los identificadores deben ser estables dentro del documento y permitir referenciar una historia sin ambigüedad.

Si el archivo ya existe, revisa su contenido antes de actualizarlo. Conserva las historias aprobadas que no formen parte de la modificación actual, salvo que el usuario solicite reemplazar el backlog completo.

Al finalizar, informa al usuario de la ubicación del documento generado.

## Restrictions — What this skill never does

- Nunca inventa requisitos o necesidades que el usuario no haya planteado.
- Nunca crea historias técnicas.
- Nunca crea tareas por capas o componentes.
- Nunca define criterios de aceptación.
- Nunca elabora planes de implementación.
- Nunca propone estimaciones.
- Nunca escribe código ni modifica la aplicación.
- Nunca considera aprobadas sus propuestas sin confirmación del usuario.
- Nunca genera o actualiza `backlog.md` sin aprobación explícita.

## Output expectations

Antes de la aprobación, presenta un backlog breve, claro y fácil de revisar.

Después de la aprobación, genera `.opencode/work/backlog.md` y confirma que el documento está preparado para utilizarse como entrada de `/story`.

Mantén las explicaciones en español y utiliza terminología técnica cuando sea pertinente.

Prioriza la claridad y la precisión sobre la cantidad de historias propuestas.