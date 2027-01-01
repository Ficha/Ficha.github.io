---
slug: medir
nivel: 5
titulo: Medir el gasto
actualizado: 2027-01-01
bajada: Un script que lee mis transcripciones, escribe una fila por semana y me deja comparar sin acordarme de nada.
---

Después de [quedarme sin cuota](sin-cuota.html) entendí algo incómodo: el gasto se puede medir, y yo no lo estaba midiendo. Tenía una sensación (“esta semana gasté mucho”) y ninguna regla para decidir si esa sensación era cierta. Una sensación no se compara con la de la semana pasada, y un número sí.

## De dónde salen los datos

Claude Code guarda en mi computadora una transcripción de cada sesión. Es un archivo de texto con cada turno, el modelo que se usó, cuánto leyó y cuánto escribió. No hace falta ninguna herramienta externa ni pedirle nada a Claude: los datos ya están ahí, esperando que alguien los sume.

El script se llama `gasto_tokens.py`. Es Python simple, sin IA, sin tokens. Recorre las transcripciones de una semana, suma y escribe una fila.

## Las columnas

Una fila por semana, en un archivo CSV, con estas nueve columnas:

- `desde` y `hasta`: el rango de fechas de la semana.
- `peso`: el gasto total, estimado con la proporción de precios de cada modelo. Sirve para comparar semanas, no es el porcentaje real del límite.
- `turnos` y `sesiones`: cuánto se trabajó.
- `pct_opus`: qué porcentaje del peso fue Opus.
- `ctx_promedio`: el contexto promedio por turno.
- `pct_releer`: cuánto del gasto fue releer la conversación.
- `pct_subagentes`: cuánto se llevaron los subagentes.

Son pocas a propósito. Con más columnas el archivo se vuelve un tablero, y los tableros se miran una vez y se abandonan. Con nueve alcanza para ver una semana de un vistazo.

## La comparación

Mi [newsletter](newsletter.html) de los miércoles corría el script, agregaba la fila nueva al CSV y comparaba con la semana anterior. No necesitaba acordarme ni abrir nada: aparecía en la misma edición que ya leía, como una [tarea programada](tareas.html) más. Si algo se iba de la meta, aparecía ahí, sin que yo lo buscara.

Las metas eran tres, escritas antes de mirar los datos para no acomodarlas después:

- Opus por debajo del 40 %.
- Contexto promedio por debajo de 90 k.
- Ninguna sesión por encima del 8 % del gasto semanal.

## Lo que dicen las filas

Cinco semanas medidas, y ninguna cumplió las tres metas. Opus fue el 20, el 15, el 23, el 57 y el 57 %: tres semanas bien y dos que no. El contexto promedio quedó entre 150 y 166 k todas las semanas, casi el doble de lo que me había propuesto. Releer la conversación se llevó, cada semana, entre el 47 y el 59 % del gasto.

¿Sirvió, entonces? Sí, para lo que decía arriba: ahora sé cuánto, y no es una sensación. Las dos semanas de Opus alto fueron de sesiones larguísimas (una tanda de “me voy, avanzá” en una app y un plan de 487 turnos en otra), y en la última el 60 % del gasto cayó en el fin de semana. Con eso cambié una configuración (ver [Qué modelo y cuánto esfuerzo](modelos.html)) en lugar de escribir otra regla.

## Dejé de medir

La última fila es del 16 de noviembre. El script lo corría el [newsletter](newsletter.html) y, cuando archivé el newsletter, se fue con él. Nadie lo decidió: era una pieza colgada de otra.

Así que no puedo decir si en diciembre gasté más o menos. En un mes con seis sesiones a la vez, me gustaría saberlo. Si vas a medir, que el script corra solo, sin depender de nada que puedas apagar.

## Lo que mide y lo que no

Mide cuánto gasté, no si lo gasté bien. Una semana cara puede ser una semana en la que terminé algo importante. Los números no entienden de eso, y por eso mi conclusión semanal la escribo yo y no el script.

Tampoco es una cuenta exacta del plan: solo ve lo que corre en Claude Code en mi computadora, no la web ni el celular. Es una aproximación que alcanza para ver tendencias, que es lo que necesitaba.

En el [kit](kit.html) dejé una plantilla del CSV con las nueve columnas, vacía, para que empieces desde cero.

```text
Escribí un script de Python, sin usar IA, que lea las transcripciones locales de Claude Code de la última semana y agregue una fila a un archivo CSV con estas columnas: desde, hasta, peso, turnos, sesiones, pct_opus, ctx_promedio, pct_releer, pct_subagentes. Antes de escribirlo, mostrame dónde están las transcripciones en mi computadora y cómo está armado un turno. Que el script imprima la comparación con la fila anterior y marque en qué columnas me paso de estas metas: Opus menos del 40 %, contexto menos de 90 k, ninguna sesión sobre el 8 % del total. Usá rutas absolutas. No guardes nada sin que lo apruebe.
```
