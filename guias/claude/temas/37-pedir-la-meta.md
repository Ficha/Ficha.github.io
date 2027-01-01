---
slug: pedir-la-meta
nivel: 4
nuevo: si
titulo: Pedir la meta, no el paso
actualizado: 2027-01-01
bajada: Decir de entrada qué significa “terminado” y qué tiene que mostrarme Claude si no llega.
---

En noviembre, Claude me preguntó si diagnosticaba un problema y le contesté “Sí, diagnosticá”. La sesión siguió 356 turnos. El diagnóstico se fue convirtiendo en arreglo dentro del mismo hilo y se llevó el 7,5 % del gasto de esa semana. ¿Quién había dicho dónde terminaba? Nadie, empezando por mí.

## La frase de cierre

La saqué de [un texto de Ruben Hassid](https://ruben.substack.com/p/delusional), que escribe un newsletter sobre usar Claude sin programar. Según él, pedimos pasos cuando tendríamos que pedir metas. Me quedé con el final de sus pedidos:

> Terminado significa: […]. Si no llegás, mostrame hasta dónde llegaste y qué te frenó.

La primera mitad le pone un final al trabajo. Tiene que ser algo que se pueda mirar: “que quede lindo” no sirve; “el sitio se arma sin errores, hay una vista previa con un link que abre y en una tabla quedan solo los problemas que necesitan una decisión mía”, sí.

La segunda mitad me parece más útil todavía. Le da a Claude una salida honesta cuando no puede. A mí, un punto desde donde seguir.

En Claude Code hay un comando para esto, [`/goal`](https://code.claude.com/docs/en/goal): le escribís la condición y, después de cada turno, un modelo revisa si se cumplió. Si falta algo, Claude sigue. Con una condición vaga, también sigue. Eso se paga.

## Más hondo, no más grande

Cuando le pido que mejore algo, Claude suma. Más secciones, más opciones, más texto. Para frenar eso tengo otra frase, también prestada: “Quiero una versión más honda, no más grande”. Y cuatro preguntas que tiene que contestar antes de reescribir: qué haría el mejor del oficio que yo no estoy pidiendo, de qué material partiría, con qué método y qué cosa, fuera de él y de mí, probaría que está bien.

## Que pregunte con opciones

Si el pedido es ambiguo, le pido que pregunte antes, con cuatro opciones por pregunta: una prudente, una neutra, una ambiciosa y una salvaje, con la que él elegiría en primer lugar. La salvaje sirve para correr el límite de lo que estaba pensando. Es la versión corta de [grill me](grill-me.html).

## Cuándo no hace falta

Para corregir un párrafo o renombrar un archivo, pedí el paso y listo. Y una meta bien escrita tampoco dice si valía la pena: esa pregunta va antes, en [Construir menos](construir-menos.html) y en [Dos frentes y uno de mantenimiento](frentes.html).

```text
Quiero llegar a esto: [la meta, no el primer paso]. Terminado significa: [dos o tres cosas que se puedan comprobar mirando]. Antes de empezar, decime si esa definición se puede verificar y proponé una mejor si no. Si te falta una decisión mía, preguntame con cuatro opciones (prudente, neutra, ambiciosa, salvaje), tu elección primero y marcada. No sumes nada que no haga falta para llegar: lo que aparezca en el camino va a una lista aparte. Si no llegás, mostrame hasta dónde llegaste y qué te frenó. No publiques, mandes ni borres nada sin que lo apruebe.
```
