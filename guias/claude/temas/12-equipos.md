---
slug: equipos
nivel: 3
titulo: Claude en varias computadoras
actualizado: 2027-01-01
bajada: La notebook, la PC de casa y el celular, primero con carpetas sincronizadas y después con algo más simple.
---

Trabajo en una notebook, tengo una PC de escritorio en casa y vivo con el celular en la mano. Durante un tiempo, cada uno tenía su propia versión de mis proyectos, y yo era el cable que los unía (un cable bastante distraído). Probé dos maneras de arreglarlo. Cuento las dos, porque la primera también enseña.

## La primera: sincronizar las carpetas

Usé Syncthing, un programa libre que copia los cambios de una computadora a otra sin pasar por la nube. Anda bien para lo que es. El problema era lo que yo le pedía. Cuando dos equipos cambian el mismo archivo sin sincronizar, guarda las dos versiones y le pone “conflicto” a una. Un día encontré 43.

Además alrededor fue creciendo todo lo demás: un programa para los avisos, otro para las automatizaciones, un panel. Cada uno razonable. Juntos eran un segundo trabajo.

## La segunda: un repositorio por proyecto

A fines de noviembre lo simplifiqué. Cada proyecto es un repositorio privado. Al empezar se baja lo último y al terminar se sube. Lo pesado (videos, PDF grandes) no va al repositorio, va a una carpeta en la nube que copia la misma estructura. Nada más.

Con eso gané cosas que la sincronización no me daba. Si dos sesiones cambian lo mismo, Git me muestra el choque en vez de dejarme un archivo duplicado. Cada cambio tiene fecha y explicación. Y Claude puede trabajar desde una máquina en la nube sobre los mismos archivos, sin ninguna computadora prendida en casa.

El costo es un hábito: lo que no se sube no existe para los demás. Está contado en [Pasar la posta](pasar-la-posta.html).

## La configuración también viaja

El [archivo general](contexto-general.html), las [skills](skills.html) y la memoria de Claude Code vivían sueltos en cada computadora. Cada una sabía cosas distintas. Ahora están en un repositorio y un script los conecta en una computadora nueva. Las contraseñas no viajan ahí: se cargan a mano en cada equipo.

La memoria de Claude Code está atada a la ruta de la carpeta. Por eso conviene usar la misma ruta en todos lados.

## El celular

Hay dos caminos. Con *Remote Control* manejás desde el teléfono una sesión que corre en tu computadora, con todos tus archivos, pero la computadora tiene que estar prendida. Con una sesión en la nube no hace falta ninguna, pero solo ve lo que está en el repositorio. Para contestar algo rápido o revisar un cambio, el segundo me alcanza.

## Nada de esto es un backup

Si borro un archivo y sincronizo, se borra en todos lados. Prolijamente. Un backup de verdad sigue la regla 3-2-1: tres copias, en dos soportes distintos, una fuera de casa. Un repositorio ayuda, porque guarda la historia, pero cuenta como una sola copia.

Y comprobá que ande. Uno de mis archivos decía que dos computadoras estaban sincronizadas al 100 %. Una de las dos no tenía nada.

```text
Quiero que mis proyectos funcionen en [mis equipos] con la menor cantidad de programas posible. Listá primero qué uso hoy para mover archivos de un equipo a otro y qué se podría sacar. Después proponé un plan por etapas: un repositorio privado por proyecto, dónde va lo pesado, cómo viaja la configuración de Claude Code (archivo general, skills y memoria, con la misma ruta en todos los equipos), cómo trabajo desde el celular y cómo armo un backup 3-2-1 aparte. Antes de subir nada, buscá contraseñas y datos personales en los archivos. Nada automático borra archivos. Marcá con “(verificar)” lo que no sepas con certeza y no muevas nada sin que lo apruebe.
```
