---
slug: pasar-la-posta
nivel: 3
nuevo: si
titulo: Pasar la posta
actualizado: 2027-01-01
bajada: Seguir en otra sesión, en otra cuenta o desde el celular sin perder lo que se decidió en el camino.
---

El 18 de diciembre tuve una sesión larga con Claude Code sobre un videojuego que estoy haciendo. Me quedé sin tokens y seguí en el chat de claude.ai, con otro Claude. Los dos trabajaron bien. El problema es que nadie les avisó que eran dos.

Al día siguiente hubo que juntar todo. Encontramos siete choques entre lo que había decidido uno y lo que había escrito el otro, cinco ramas con trabajo sin publicar y dos versiones distintas con el mismo número. El último cambio de una de esas ramas estaba solo en mi computadora.

## Lo que no está en el repositorio no pasó

Cada sesión arranca sin saber nada de las demás. Lo único que comparten es lo que quedó escrito en un lugar que las dos leen. Para mis proyectos ese lugar es el repositorio. Al empezar, `git pull`. Al terminar, *commit* y `git push`. Si algo se decidió charlando, se anota antes de cerrar.

Con las sesiones en la nube se vuelve obligatorio. Son las que uso desde el celular: Claude clona el repositorio en una máquina prestada, trabaja y sube una rama. Un archivo que quedó en mi computadora, para esa sesión, no existe.

## El traspaso

Para pasar un trabajo de una sesión a otra armé dos skills: `/pasar` escribe un traspaso y `/recibir` lo lee y sigue. Tiene la misma forma que el [Estado de cada proyecto](estado-liviano.html): meta, próximo paso, decidido, hecho, preguntame antes y abierto. En “decidido” va también lo que se descartó y por qué, para que la sesión nueva no lo proponga de nuevo con entusiasmo.

Al final lleva siempre un bloque que le habla a quien recibe:

1. Abrí los archivos que importan antes de actuar.
2. Seguí el próximo paso y, después, lo abierto que no me espere a mí.
3. No reabras lo decidido. Si algo lo contradice, decilo.
4. Pará solo por lo que está en “preguntame antes”.
5. Terminá con qué hiciste y qué sigue.

Dos cuidados. Sin claves ni contraseñas, nunca. Y si la otra cuenta es de una organización, Claude revisa antes que no se vaya nada personal.

## Cuando ya se armó el lío

Lo que nos sirvió fue pedirle a la primera sesión que volcara en un archivo todo lo hablado, en tres partes: lo que yo había decidido, lo que era una idea suelta y los choques con lo que ya estaba escrito. Los choques no los resolvía ningún Claude. Los marcaban y decidía yo.

```text
Voy a seguir este trabajo en otra sesión que no sabe nada de esta. Escribí un traspaso en un archivo del repositorio con estas secciones: meta y cómo se sabe que está cumplida; próximo paso, uno solo; decidido, con lo que se descartó y por qué; hecho, con las rutas de los archivos; preguntame antes; abierto. Cerrá con instrucciones para quien recibe: que abra los archivos antes de actuar, que no reabra lo decidido y que pare solo por lo que está en “preguntame antes”. Si algo de lo que hablamos contradice lo que ya está escrito en el proyecto, no lo corrijas: anotalo aparte, en “choques”. Sin contraseñas ni datos personales. Decime también qué quedó sin subir. Mostrámelo antes de hacer el commit.
```
