---
slug: una-ficha
nivel: 4
nuevo: si
titulo: Una ficha por vez
actualizado: 2027-01-01
bajada: Cómo trabajan tres IA en el mismo videojuego sin pisarse, con una prueba que falla si hay dos cosas empezadas.
---

Estoy haciendo un videojuego. No soy programador, así que lo hacemos entre varios: un Claude con Opus, en el chat, diseña; otro con Sonnet, en Claude Code, programa; Gemini dibuja; y yo decido, juego y me entusiasmo de más.

El entusiasmo era el problema. En una sola rama llegamos a tener un portal mágico, menos carteles, un monte nuevo, retratos redibujados y cambios de interfaz, todo mezclado y nada terminado.

## La ficha

Ahora cada cosa nueva tiene una ficha, un archivo corto con cuatro partes:

- **Qué es:** qué puede hacer el jugador que antes no podía.
- **Por qué:** qué problema resuelve, con el link a donde se habló.
- **Terminada cuando:** algo que se compruebe jugando y algo que revise una prueba automática.
- **Queda afuera:** lo que se parece, pero va en otra ficha.

La última es la que más trabaja. Lo que aparece en el camino va a una lista de ideas y la ficha sigue igual. Si no entra en una o dos sesiones, se parte en dos.

## La regla que se cumple sola

Puede haber una sola ficha en curso. Esa regla no depende de que alguien se acuerde: la hoja de ruta es un archivo de datos y hay una prueba que falla si encuentra dos. La misma prueba revisa que el número de versión coincida en los tres lugares donde está escrito.

Con los papeles pasa algo parecido. El que programa no resuelve dudas de diseño. Si la ficha no alcanza, escribe la pregunta ahí mismo y sigue con lo demás, o para.

## El arte, con freno de mano

Primero que se juegue, después que sea lindo. Una ficha sale con los dibujos que haya o con algo provisorio. Los nuevos se hacen todos juntos en una pasada aparte, solo para lo que ya se probó. Le pedí a Claude que me lo recuerde cuando yo proponga redibujar algo que nadie jugó todavía. Es una regla escrita para frenarme a mí.

## Lo que pasó

Del 19 al 22 de diciembre, el juego pasó de la versión 0.6.7 a la 0.46.2. Cada versión hace una cosa y se sabe cuál.

El 20, en el medio de esa carrera, le dije a Claude que el juego todavía no se sentía divertido. Arrancaba sin decir qué hacer y el valle parecía vacío. El método sirve para terminar cosas y no tiene idea de cuáles valen la pena. Eso hubo que preguntarlo aparte. Con la respuesta se armó otro orden de fichas, según cuánto más divertido hacen el juego.

```text
Quiero trabajar este proyecto de a una cosa por vez. Armá una plantilla de ficha con: qué es, por qué, terminada cuando (algo que se vea usándolo y algo que revise una prueba) y qué queda afuera. Armá también una hoja de ruta en un archivo de datos, con los estados idea, próxima, en curso y hecha, y una prueba que falle si hay más de una en curso o si una en curso no tiene ficha. Lo que aparezca en el camino va a ideas, no a la ficha. Si una ficha deja una decisión abierta, escribí la pregunta y no la resuelvas vos. Empezá por listar lo que ya está a medio hacer y preguntame cuál termino primero. No cambies nada del proyecto hasta que apruebe la primera ficha.
```
