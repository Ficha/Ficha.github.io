---
slug: newsletter
nivel: 3
titulo: El newsletter de mejora continua
actualizado: 2027-01-01
bajada: Un mail semanal que me dice qué mejorar con la cuota que me sobra.
---

Escribo un newsletter desde hace más de seis años, así que era cuestión de tiempo que me armara uno para mí (de mí, para mí, sobre mí: el formato ideal). Cada semana, una [tarea programada](tareas.html) junta lo que pasó en mis proyectos, lo cruza con las novedades de IA y me manda un mail que se lee en cinco minutos.

## Qué trae

- **Para vos**: una línea por proyecto con su estado y una sola acción concreta para esta semana (una sola, porque si me pone cinco no hago ninguna). La saca de las [secciones Estado](proyectos.html), sin abrir nada pesado.
- **Construyendo infraestructura**, que es la razón de ser del newsletter: qué funcionó en la semana, qué se trabó, qué tuve que explicar dos veces, y hasta tres mejoras ordenadas según cuánto rinden, cada una con el pedido listo para pegar y una etiqueta de peso (liviana, media, pesada) y de modelo.
- **Un plan para la cuota que sobra** antes del reinicio.
- **Noticias de IA** (cinco como máximo, con fuente), tres tips de Claude que no se repitan con las últimas cuatro ediciones y dos de IA en general.

## Cuándo sale

Sale la mañana del día anterior al reinicio. Así, las mejoras que propone las hago con la cuota que de todos modos iba a perder, y cada semana el sistema queda un poco más barato que la anterior.

Las propuestas me las deja escritas y las ejecuto yo, si me convencen. La tarea no toca mis proyectos, no publica nada y el único mail que manda es a mí.

## La memoria del newsletter

Al principio, cada edición arrancaba de cero y me volvía a proponer lo mismo, como yo con los propósitos de año nuevo. Ahora la tarea lleva un registro aparte (`_aprendizajes.md`): una entrada por semana con los aprendizajes, las propuestas y el estado de las anteriores (hecha, pendiente, arrastrada). Así ve qué sigue trabado tres semanas seguidas, que suele ser lo que más conviene atacar.

El registro deja ver lo que se arrastra, y no siempre es lindo. Recortar el archivo de contexto de mi app de la carrera se propuso en cuatro ediciones seguidas, mientras el archivo pasaba de 12 a 46 KB. Cuando por fin lo hice, quedó en 4,5 KB. Ahora, cuando una propuesta se arrastra, el newsletter me pregunta si la descarto, en vez de proponérmela otra vez.

Para que no gaste de más, los datos los junta un script: los Estados de cada proyecto y cuánto pesan, los commits de la semana de cada repositorio y los PR abiertos o mergeados. La tarea recibe eso masticado y escribe.

## Lo que aprendí armándolo

Los estados envejecen y el newsletter me recomendaba cosas ya hechas; ahora cruza cada Estado con el historial de los repositorios. Un proyecto sin estado anotado sale caro. Y la memoria de Claude Code vive en una carpeta por proyecto, pero la tarea miraba la de la raíz, que estaba vacía, y concluía con toda tranquilidad que no había nada que recordar.

## Por qué lo apagué

Salieron ocho ediciones. La última es del 16 de noviembre y diez días después lo archivé. Me preguntó dos veces qué propuestas descartar y no le contesté ninguna. Había siete arrastradas, la más vieja desde hacía siete semanas.

El newsletter hacía bien su trabajo, que era encontrarme tareas. Yo necesitaba lo contrario. En su lugar quedó [una página de decisiones](decisiones.html), que no propone nada nuevo y solo junta lo que ya me está esperando.

¿Lo recomiendo igual? Si recién empezás, sí: con las primeras ediciones bajé Opus del 78 al 15 % del gasto. Ponele fecha de vencimiento. Cuando las propuestas se empiecen a repetir, ya te dijo lo que tenía para decirte.

```text
Creá una tarea programada que corra [el día anterior a mi reinicio semanal] a las ocho con la plantilla newsletter-semanal.md que te adjunto. Adaptá las rutas y las fuentes a mis proyectos. Que lleve un registro _aprendizajes.md con lo que propone cada semana y el estado de lo anterior. La tarea lee, arma la edición y la guarda (o me la deja como borrador en mi mail); no le escribe a nadie más, no publica y no ejecuta sus propias propuestas. Antes de activarla, corré una edición de prueba y mostrámela.
```
