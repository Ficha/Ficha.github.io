---
slug: decisiones
nivel: 5
nuevo: si
titulo: El cuello de botella soy yo
actualizado: 2027-01-01
bajada: Claude produce más rápido de lo que yo decido. Una página por semana con todo lo que me espera. También, qué pasó cuando la dejé sin contestar.
---

El 8 de diciembre le pedí a Claude que auditara cómo trabajo, leyendo mis repositorios. Me devolvió esto: en 30 días, mi app de la carrera había sumado 172 *commits* y el proyecto tenía 40 carpetas de propuestas. En la otra punta había nueve decisiones esperándome, la más vieja del 28 de octubre. Además, al menos siete textos que tenía que reescribir yo.

Producir ya no es el problema. Falta quien revise, quien decida y quien escriba con mi voz. Para esos tres puestos hay un solo candidato.

## La página de los lunes

Armamos una skill que, una vez por semana, junta todo lo que espera una decisión mía en una sola página. Tiene límites:

- Hasta 15 ítems, para resolver en unos 20 minutos.
- Cada uno con tres líneas de contexto como máximo, “Mi elección” (la de Claude, con su porqué) y “O” (la alternativa, que tiene que ser una alternativa de verdad).
- Cada uno con la fecha en que apareció por primera vez. Si llega a su tercer lunes sin respuesta, la elección de Claude pasa a ser descartarlo.

Antes de escribir un ítem, Claude comprueba que siga abierto. En la primera página, tres cambios que figuraban como pendientes se habían publicado dos días antes.

## Primero yo

Si leo la recomendación de Claude antes de pensar, es muy fácil terminar opinando lo mismo que él. Por eso, donde importa mi criterio (gusto, voz o algo que solo sé yo), la página pregunta primero y deja su elección plegada, para abrirla después de escribir la mía.

La otra regla es que decidir no ejecuta nada. Que yo conteste “sí, mandalo” cambia el estado del ítem. Mandarlo es otro paso, con otro permiso.

## Lo que pasó

La página del 8 de diciembre quedó sin contestar. La del 14 heredó sus ítems, con la fecha original al lado.

O sea que armé un sistema para decidir y el sistema también quedó esperándome. Algo sirvió igual: la cola está en un solo lugar y tiene fechas, así que veo cuánto hace que algo espera. Y si la regla del tercer lunes se cumple, lo viejo se va a caer solo.

```text
Quiero una página semanal con todo lo que espera una decisión mía. Recorré los archivos de estado de mis proyectos y juntá lo que está marcado como pendiente de mí. Antes de anotar cada cosa, comprobá que siga abierta (historial del repositorio, CHANGELOG, el archivo que cita). Hasta 15 ítems, cada uno con: contexto en tres líneas, tu elección con el porqué, la alternativa real y la fecha en que apareció. Donde importe mi criterio, preguntame primero y mostrá tu elección después. Lo que llegue a su tercera semana sin respuesta, proponelo para descartar. Decidir no es ejecutar: no mandes, publiques ni borres nada a partir de mis respuestas sin preguntarme. Mostrame la primera página antes de convertir esto en skill.
```
