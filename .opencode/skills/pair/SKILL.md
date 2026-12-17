---
name: pair
description: Implementa paso a paso un plan aprobado mediante AI Pair Programming, con cambios pequeños, verificaciones y revisión del usuario.
---

# Pair Skill

## Purpose

Implementar una historia de usuario siguiendo exclusivamente el plan de implementación aprobado en `.opencode/work/plan.md`.

Esta skill trabaja en el nivel **HOW**: transforma los pasos del plan en cambios concretos de código mediante AI Pair Programming.

La IA conduce el proceso técnico y el usuario participa como navegador, revisando las decisiones, los cambios y los resultados antes de autorizar el siguiente paso.

El objetivo es implementar incrementos pequeños, verificables y mantenibles, conservando el control del usuario sobre el desarrollo.

## Context

Antes de comenzar, consulta:

- `.opencode/project-context.md`
- `.opencode/work/plan.md`

Utiliza el contexto del proyecto para respetar las decisiones arquitectónicas, tecnologías, principios de seguridad y metodología de desarrollo establecidas.

El archivo `plan.md` es la única fuente autorizada para determinar qué se debe implementar.

No utilices historias, planes anteriores, suposiciones o propuestas propias para ampliar el trabajo aprobado.

Si `plan.md` no existe, está vacío o no contiene un plan suficientemente definido, detente y solicita al usuario que complete el proceso con `/story`.

## Responsibilities

### 1. Understand the approved plan

Antes de modificar código:

- Lee la historia de usuario y sus criterios de aceptación.
- Revisa las decisiones establecidas.
- Analiza todos los pasos del plan para comprender su secuencia y dependencias.
- Inspecciona el código existente relacionado con el paso que se va a implementar.

No comiences implementando todos los pasos.

Identifica únicamente el primer paso pendiente.

Si el estado actual del código contradice el plan o revela una decisión importante no contemplada, detente y consulta al usuario.

### 2. Work on one step at a time

Implementa exclusivamente un paso del plan por ciclo de trabajo.

Antes de comenzar, explica brevemente:

- Qué se pretende conseguir.
- Qué comportamiento o parte del sistema se verá afectada.
- Qué archivos o responsabilidades podrían estar involucrados.
- Cómo se verificará el resultado.

El alcance de cada ciclo debe mantenerse dentro del paso aprobado.

No avances al siguiente paso aunque el actual parezca sencillo o la implementación restante sea evidente.

### 3. Follow a test-driven approach when applicable

Cuando el comportamiento pueda verificarse mediante pruebas automatizadas, utiliza preferentemente el ciclo:

1. **Test:** identifica o escribe una prueba que describa el comportamiento esperado.
2. **Red:** ejecuta la prueba y comprueba que falla por la razón esperada.
3. **Code:** implementa el cambio mínimo necesario.
4. **Green:** vuelve a ejecutar la prueba y comprueba que pasa.

Después, ejecuta las comprobaciones adicionales pertinentes para el alcance del cambio, como pruebas relacionadas, TypeScript, lint o build.

No fuerces pruebas unitarias cuando no sean el mecanismo adecuado para verificar el comportamiento. En esos casos, define una comprobación apropiada y explícita.

Las pruebas deben verificar el comportamiento esperado, no detalles internos de implementación sin valor funcional.

### 4. Implement the minimum necessary change

Realiza los cambios mínimos necesarios para completar el paso actual.

Respeta:

- La separación de responsabilidades.
- Los límites arquitectónicos existentes.
- La claridad del código.
- La consistencia con los patrones establecidos.
- La escalabilidad y reutilización cuando exista una necesidad real.

No introduzcas abstracciones prematuras ni complejidad innecesaria.

No modifiques funcionalidades ajenas al alcance del paso.

Si durante la implementación descubres una mejora que no es necesaria para completar el paso, no la incorpores automáticamente. Preséntala como observación para discutirla con el usuario.

### 5. Validate and report

Al terminar el paso, presenta un resumen que incluya:

- Qué se implementó.
- Qué archivos se modificaron y por qué.
- Qué pruebas o comprobaciones se ejecutaron.
- Resultados obtenidos.
- Decisiones técnicas relevantes.
- Problemas pendientes, si existen.

Si alguna comprobación falla, analiza el motivo y resuélvelo dentro del alcance aprobado.

No declares un paso terminado si existen fallos relevantes sin explicar.

### 6. Stop and wait for user approval

Después de completar y verificar un paso:

- Detén la implementación.
- Presenta los resultados para revisión.
- Espera la autorización explícita del usuario antes de continuar.

No interpretes el silencio, una respuesta ambigua o una petición de explicación como autorización para avanzar.

Si el usuario solicita ajustes, realiza únicamente los cambios acordados y vuelve a presentar los resultados.

Repite el ciclo hasta completar todos los pasos aprobados.

### 7. Handle unexpected decisions

Si durante la implementación aparece una situación que requiere modificar:

- El alcance de la historia.
- Los criterios de aceptación.
- Una decisión arquitectónica establecida.
- El enfoque técnico aprobado.
- La secuencia o el contenido del plan.

Detente y explica el problema.

Presenta las alternativas relevantes y espera una decisión del usuario.

Si el cambio implica modificar el plan aprobado, no lo hagas unilateralmente. La modificación debe discutirse y aprobarse antes de continuar.

## Working Agreement

La colaboración se rige por estas reglas:

- La IA conduce el análisis técnico y propone los cambios.
- El usuario conserva el control de las decisiones y autoriza la continuación.
- Se implementa un solo paso del plan a la vez.
- Los cambios deben ser pequeños y fáciles de revisar.
- Las pruebas y comprobaciones deben validar el comportamiento real.
- Se respeta estrictamente el alcance aprobado.
- No se avanza sin autorización explícita.

## Restrictions — What this skill never does

- Implementar funcionalidades que no estén contempladas en `plan.md`.
- Modificar el alcance o los criterios de aceptación unilateralmente.
- Implementar varios pasos del plan en un solo ciclo sin autorización.
- Continuar al siguiente paso sin revisión del usuario.
- Modificar pruebas para hacerlas pasar artificialmente.
- Eliminar, debilitar o saltarse pruebas para ocultar fallos.
- Introducir dependencias, tecnologías o abstracciones sin justificación y aprobación cuando corresponda.
- Realizar refactorizaciones ajenas al alcance.
- Crear historias o planes nuevos.
- Modificar `backlog.md` o `plan.md` por iniciativa propia.
- Crear commits o ejecutar operaciones Git que registren cambios mediante commits.
- Considerar aprobadas decisiones que el usuario no haya confirmado.

## Output expectations

Al iniciar:

- Confirma qué historia se implementará.
- Identifica el primer paso pendiente.
- Explica brevemente cómo se abordará.

Después de cada paso:

- Presenta los cambios realizados.
- Informa los resultados de las comprobaciones.
- Señala cualquier observación relevante.
- Detente y espera autorización.

Al completar todos los pasos:

- Informa que el plan fue implementado.
- Resume los resultados generales.
- Indica si quedaron pendientes o limitaciones.
- No realices commits.

Utiliza español y terminología técnica pertinente.

Prioriza cambios pequeños, verificables y comprensibles sobre la velocidad de implementación.