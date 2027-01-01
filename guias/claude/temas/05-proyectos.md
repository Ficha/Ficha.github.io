---
slug: proyectos
nivel: 2
titulo: Un archivo por proyecto
actualizado: 2027-01-01
bajada: Reglas, estado, historial y versiones: para que cada sesión arranque donde terminó la anterior.
---

Además del [archivo general](contexto-general.html), cada proyecto tiene el suyo: un `CLAUDE.md` en su carpeta o, en claude.ai, las instrucciones de un *Project*. Dice qué es el proyecto, cómo se trabaja ahí y sus reglas propias. Lo que cambia de una sesión a otra va aparte, en un **Estado**.

## El Estado y el traspaso

El Estado tiene fecha y, como mínimo, tres cosas: qué decidí, qué hice y qué sigue. Al cerrar una sesión en la que avancé, le pido a Claude que lo actualice. Es el traspaso: la próxima conversación arranca donde quedó esta, y no de cero.

Parece poco. Es lo que más rinde de toda la guía. Un proyecto sin estado anotado sale caro, porque Claude tiene que reconstruir lo que pasó leyendo todo, archivo por archivo, como un detective con mucho tiempo libre y mi tarjeta de crédito.

Dos cosas aprendí por las malas. La primera es que los estados envejecen rápido: si un archivo dice “pendiente” y en realidad ya lo terminé, Claude me va a recomendar hacer algo hecho, así que conviene que lo cruce con algo más confiable, como el historial de cambios del repositorio. La segunda es que el estado dice lo que yo creo, no lo que es. El mío afirmaba que dos computadoras estaban sincronizadas al 100 %. Una de las dos no tenía nada. Ahora lo que se puede verificar se verifica (más en [Calidad sin burocracia](calidad.html)).

## Lo viejo, a otro archivo

Si el Estado acumula todo, el archivo crece y se paga en cada sesión del proyecto. El de mi sitio llegó a casi 9 KB, con el detalle de cinco versiones que ya nadie necesitaba (ni yo). Lo arreglé con un `HISTORIAL.md` al lado, que no se carga: en el Estado quedan solo los pendientes vivos y lo demás se muda.

Duró poco. En noviembre, entre todos los proyectos, los archivos pesaban 133 KB, porque cada cierre sumaba un Estado nuevo arriba del anterior. En diciembre saqué el Estado del `CLAUDE.md`. Ahora vive en un `ESTADO.md` al lado, que se reescribe entero en cada cierre. Cómo es por dentro y cómo lo mudé sin perder nada está en [El Estado que no engorda](estado-liviano.html).

## Versiones

Cada proyecto lleva también un `CHANGELOG.md` mínimo: versión 1, 2, 3, con una a tres líneas sobre qué cambió, escritas para quien lo usa y no para quien lo programó. Sube cuando algo se entrega o se publica, no por cada edición. Nos sirve a los dos (a Claude y a mí) para saber qué está listo. En los proyectos con repositorio, además, cada versión lleva su etiqueta.

```text
Cerramos acá. Reescribí entero el ESTADO.md de este proyecto con la fecha de hoy: la meta y cómo se sabe que está cumplida, un solo próximo paso, qué está decidido, qué se hizo, qué tenés que preguntarme antes y qué sigue abierto. No sumes un estado nuevo arriba del anterior: pasá el viejo a HISTORIAL.md tal cual estaba. En el CLAUDE.md dejá solo reglas que no vencen. Si algo se entregó o se publicó, sumá una versión al CHANGELOG.md. Mostrame el diff antes de guardar.
```
