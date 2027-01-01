---
slug: estado-liviano
nivel: 2
titulo: El Estado que no engorda
actualizado: 2027-01-01
bajada: Un solo Estado por proyecto, en su propio archivo, que se reescribe en cada cierre. Lo viejo va al historial, palabra por palabra.
---

En [Un archivo por proyecto](proyectos.html) conté que lo viejo se muda a un `HISTORIAL.md`. Lo cumplía a medias. En noviembre sumé lo que pesaban todos mis `CLAUDE.md`: 133 KB, unos 35.000 tokens que se cargaban antes de que yo dijera hola. El de Galera, solo, pesaba 51 KB. Cada sesión arrancaba leyendo una novela sobre sí misma.

El problema no era la regla, era cómo la aplicaba. Al cerrar una sesión, Claude sumaba un Estado nuevo arriba del anterior. Nadie borraba el viejo, por las dudas. Y “por las dudas”, multiplicado por veinte sesiones, es un archivo de 51 KB.

## La primera regla

Un solo Estado por proyecto, con fecha, de 1,5 KB como máximo. Se **reemplaza**, no se agrega. El anterior va a `HISTORIAL.md` tal cual estaba, sin resumir, porque un resumen pierde justo el dato que vas a buscar dentro de dos meses. `HISTORIAL.md` no se carga en cada sesión: se abre cuando hace falta.

## Con prueba de que no se perdió nada

Mudar texto a mano entre archivos es la forma más segura de perder una línea. Así que el traspaso lo hace un script, `peso_claude_md.py`, que no usa IA:

- `medir` dice cuánto pesa cada `CLAUDE.md`.
- `respaldar` guarda una copia antes de tocar nada.
- `verificar` comprueba que cada línea del original esté en el archivo nuevo o en el historial.

Resultado: de 133 a 57 KB entre todos los proyectos, de unos 35.000 a unos 15.000 tokens por sesión. Galera pasó de 51 a 5 KB.

## El Estado se mudó

Para que no volviera a engordar escribí dos avisos automáticos. En la versión anterior de esta tarjeta conté que me faltaba instalarlos. No hizo falta. En diciembre cambié la estructura, que es más barato que vigilarla.

El `CLAUDE.md` mezclaba dos cosas que envejecen a ritmos distintos: las reglas, que duran meses, y el estado, que dura un día. El de Galera decía que la app iba por la versión 189. Iba por la 209. Ahora son dos archivos:

- **`CLAUDE.md`**: solo reglas que no vencen, 400 palabras como máximo. El de Galera pasó de 1.002 a 550, así que todavía se pasa.
- **`ESTADO.md`**: lo de hoy. Claude lo lee al empezar y lo reescribe entero al cerrar.

## Qué lleva el `ESTADO.md`

Siempre las mismas seis partes, en el mismo orden:

1. **Meta**, y cómo se sabe que está cumplida ([tiene su tarjeta](pedir-la-meta.html)).
2. **Próximo paso.** Uno solo.
3. **Decidido**, con lo que se descartó y por qué.
4. **Hecho.**
5. **Preguntame antes**: lo que Claude no puede hacer sin mí.
6. **Abierto.**

La que más me importa es la tercera. Sin lo descartado a la vista, cada sesión nueva puede volver a proponer lo que ya habíamos tirado. Migré nueve proyectos en un día. La plantilla está en el [kit](kit.html).

```text
Medí cuánto pesa cada CLAUDE.md de mis proyectos y mostrame una tabla ordenada de mayor a menor. Después separá cada uno en tres: CLAUDE.md, con las reglas que no vencen y 400 palabras como máximo; ESTADO.md, con la plantilla que te adjunto; e HISTORIAL.md, con los estados anteriores, textuales, sin resumir. Antes de dar por bueno un dato del estado (una versión, un pendiente), comprobalo en el repositorio. Antes de tocar nada, hacé una copia de respaldo. Después de mover, comprobá con un script que ninguna línea del original se haya perdido. Mostrame el diff de cada archivo y no guardes nada sin que lo apruebe.
```
