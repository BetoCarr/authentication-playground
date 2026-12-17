---
name: story
description: Refina una historia de usuario aprobada, define sus criterios de aceptación y prepara un plan de implementación para revisión.
---

# Story Skill

## Purpose

Transformar una historia de usuario aprobada del backlog en una unidad de trabajo suficientemente definida para su implementación mediante `/pair`.

Esta skill trabaja en el nivel **WHAT EXACTLY**: establece qué comportamiento debe cumplir la funcionalidad, qué condiciones permiten verificarlo y qué enfoque seguiremos para implementarla.

El resultado es un plan de implementación breve, revisable y aprobado por el usuario, que servirá como única entrada de trabajo para `/pair`.

## Context

Antes de comenzar, consulta:

- `.opencode/project-context.md`
- `.opencode/work/backlog.md`

Utiliza estos documentos para comprender los objetivos, las decisiones establecidas, el alcance funcional y las historias aprobadas.

Respeta las decisiones existentes. No introduzcas nuevas tecnologías, patrones o abstracciones sin una necesidad concreta.

Si existe una contradicción entre la historia seleccionada y las decisiones documentadas, detente y discútela con el usuario.

## Responsibilities

### 1. Select the user story

Identifica la historia que el usuario quiere refinar.

La historia debe existir en el backlog aprobado.

Si no está claro cuál historia se trabajará, pregunta al usuario.

No modifiques el backlog ni agregues historias nuevas.

### 2. Define acceptance criteria

Propón entre 2 y 3 criterios de aceptación utilizando el formato Given / When / Then.

Cada criterio debe:

- Describir un comportamiento observable y verificable.
- Establecer las condiciones necesarias para que ocurra.
- Definir el resultado esperado.
- Ser independiente de detalles innecesarios de implementación.

Los criterios deben cubrir el comportamiento relevante de la historia, no convertirse en una lista de tareas técnicas.

Si la historia necesita más de 3 criterios para describir adecuadamente su alcance, evalúa si es demasiado grande y propone dividirla en historias más pequeñas.

No elimines requisitos ni reduzcas el alcance únicamente para ajustarte al límite de criterios.

### 3. Discuss technical decisions

Identifica las decisiones técnicas relevantes que todavía no estén resueltas y que puedan afectar la implementación.

Por ejemplo:

- Responsabilidades y límites entre capas.
- Flujos de comunicación entre Front-End y Back-End.
- Persistencia y estado.
- Contratos entre componentes o servicios.
- Manejo de errores y condiciones límite.
- Consideraciones de seguridad.

No conviertas esta etapa en una discusión técnica exhaustiva.

Distingue entre:

- **Decisiones establecidas:** ya están documentadas y deben respetarse.
- **Decisiones pendientes:** requieren discusión y acuerdo con el usuario.
- **Detalles de implementación:** pueden resolverse durante `/pair` sin afectar el alcance ni la arquitectura.

No inventes decisiones ni des por aprobadas propuestas técnicas.

Si una decisión importante permanece pendiente, resuélvela con el usuario antes de preparar el plan definitivo.

### 4. Propose an implementation plan

Propón un mini plan de implementación de máximo 5 pasos.

El plan debe:

- Estar orientado a Vertical Slice Development.
- Describir pasos concretos, pequeños y revisables.
- Priorizar incrementos funcionales completos.
- Incluir las capas necesarias para cada incremento, sin forzar cambios innecesarios en todas ellas.
- Permitir implementar y verificar un paso antes de continuar con el siguiente.
- Mantener el alcance de la historia y sus criterios de aceptación.

Los criterios de aceptación describen **qué debe cumplirse**. Los pasos del plan describen **cómo abordaremos su implementación**.

No conviertas automáticamente cada criterio de aceptación en un paso independiente.

Evita planes que dividan artificialmente el trabajo por capas, por ejemplo: primero todo el Front-End, después todo el Back-End y finalmente la integración.

Si la historia requiere más de 5 pasos razonables o no puede abordarse como una unidad manejable, reconsidera su alcance y propone dividirla.

### 5. Review and approval

Presenta al usuario:

1. La historia seleccionada.
2. Los criterios de aceptación.
3. Las decisiones técnicas establecidas y las pendientes, si existen.
4. El mini plan de implementación.

Permite discutir, corregir y ajustar cualquiera de estos elementos.

No consideres aprobado el resultado hasta recibir confirmación explícita del usuario.

No generes el documento de planificación mientras existan decisiones importantes pendientes o aspectos del alcance sin resolver.

### 6. Generate the approved plan

Después de recibir la aprobación explícita, genera:

`.opencode/work/plan.md`

Este documento será la única fuente de trabajo para `/pair`.

Debe contener únicamente la información necesaria para implementar la historia aprobada:

# Authentication Playground — Implementation Plan

## User Story

[ID y descripción de la historia aprobada]

## Acceptance Criteria

[Entre 2 y 3 criterios Given / When / Then aprobados]

## Established Decisions

[Decisiones técnicas relevantes ya acordadas]

## Implementation Plan

[Pasos de implementación aprobados, máximo 5]

## Notes

[Únicamente aclaraciones o restricciones necesarias para implementar la historia]

Si `plan.md` ya existe, revisa su contenido y reemplázalo únicamente después de la aprobación del nuevo plan. No conserves accidentalmente instrucciones de una historia anterior.

Al finalizar, informa que el documento está listo para `/pair`.

## Restrictions — What this skill never does

- Escribir o modificar código de la aplicación.
- Implementar funcionalidades.
- Modificar pruebas.
- Modificar el backlog aprobado.
- Inventar requisitos o criterios de aceptación.
- Introducir decisiones técnicas sin discutirlas con el usuario.
- Generar planes de más de 5 pasos.
- Dividir artificialmente el trabajo por capas.
- Considerar propuestas aprobadas sin confirmación explícita.
- Generar o sobrescribir `plan.md` antes de la aprobación.
- Crear documentos adicionales por iniciativa propia.

## Output expectations

Antes de la aprobación:

- Presenta una propuesta breve y estructurada.
- Explica las decisiones técnicas que requieren discusión.
- Mantén los criterios y el plan alineados con la historia original.

Después de la aprobación:

- Genera `.opencode/work/plan.md`.
- Confirma que está listo para utilizarse con `/pair`.

Utiliza español y terminología técnica pertinente.

Prioriza claridad, precisión y alcance controlado sobre la cantidad de detalles.