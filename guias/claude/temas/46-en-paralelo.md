---
slug: en-paralelo
nivel: 5
nuevo: si
titulo: Seis sesiones a la vez
actualizado: 2027-01-01
bajada: Siete herramientas nuevas en dos días, cada una en su copia del proyecto. Lo que se puede repartir y lo que después hace fila.
---

La tarjeta [Una ficha por vez](una-ficha.html) dice que no empieces dos cosas juntas. Esta cuenta el día que empecé seis.

El 9 de diciembre había una lista de herramientas chicas para [Galera](https://galera.com.ar), mi app para estudiantes de Edición: separar en sílabas, validar un ISBN, armar una cita en APA, cortar palabras al final del renglón, revisar ortotipografía, saber si una obra está en dominio público, medir versos. La leí y le contesté a Claude que las construyera todas.

## Por qué se podía

Eran siete piezas iguales por afuera y separadas por adentro. Ninguna necesitaba que otra estuviera lista. Eso es lo que hay que mirar antes de repartir: si dos tareas van a discutir por el mismo archivo, van en fila.

Además había un molde. La app ya tenía otras herramientas así, con la forma decidida: dónde va cada archivo, qué pruebas lleva y cómo se carga. Las siete copiaron esa forma.

## Cómo se repartió

- **Una sesión por herramienta**, seis en paralelo, cada una en su *worktree*: una copia de trabajo del mismo repositorio, con su propia rama. Ninguna ve los cambios a medio hacer de la otra. Claude Code las crea con [`claude --worktree`](https://code.claude.com/docs/en/worktrees).
- **Un pedido de cambio por herramienta**, con sus pruebas y una revisión de otro Claude, con Opus.
- **Una sesión que integra**, que además hizo la séptima. Mergea de a una, resuelve los choques en los pocos archivos que tocan todas y prueba el conjunto.
- **Publicar lo apruebo yo**, con un botón, al final.

Se publicaron las siete entre el 9 y el 10 de diciembre.

## Lo que hace fila

Lo que no se pudo repartir fui yo. Las novedades que anuncian cada herramienta salieron en borrador y esperan que las escriba con mi voz. Las revisiones dejaron una lista de detalles menores sin arreglar. Las copias de trabajo quedaron ahí, sin limpiar. Y Galera estaba [en mantenimiento](frentes.html), así que todo esto fue una excepción a una regla que tenía dos días.

Seis sesiones gastan como seis, además. Yo lo haría de nuevo para piezas chicas, parecidas y con pruebas. Para una sola cosa grande, no: ahí lo que falta es pensar. [Eso no se acelera con más manos](wayfinder.html).

```text
Tengo esta lista de piezas: [lista]. Antes de construir, decime cuáles son independientes de verdad: qué archivos tocaría cada una y cuáles tocarían dos o más. Hacé primero una sola, completa y con pruebas, que sirva de molde, y mostrámela. Cuando la apruebe, proponé cómo repartir el resto en sesiones paralelas, cada una en su worktree y su rama, con un pedido cerrado que diga qué copiar del molde, qué archivos no tocar y cuándo está terminada. Al final, integrá de a una, corriendo todas las pruebas cada vez. No publiques nada: eso lo apruebo yo. Cerrá con una lista de lo que quedó pendiente y de lo que necesita que lo lea o lo escriba yo.
```
