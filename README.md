<p align="center">
  <a href="https://mariohcl.github.io/nodo/"><img src="og.png" alt="Nodo repara el computador: aprende a programar jugando" width="800"></a>
</p>

# Nodo repara el computador

Juego web para aprender a programar desde cero, en español. Le das instrucciones a Nodo, un programita que vive dentro de un computador que falla, y él lo va reparando.

**[▶ Jugar ahora](https://mariohcl.github.io/nodo/)** · Gratis, sin avisos y sin crear cuenta.

## De dónde nace la idea

De **Lightbot**, un juego en que guías a un robot con instrucciones y, casi sin darte cuenta, aprendes a pensar como programador. Quise hacer algo con esa misma base, pero con un mundo propio.

Llegar a Nodo tomó tres intentos. El primero fue un telar, que resultó difícil de entender. El segundo, un pudú que comía frutillas: más simple, pero muy parecido a Lightbot. El tercero se quedó en el mundo de la tecnología: un personaje que vive dentro del computador y lo repara por partes.

## Por qué lo hice

Quería que cualquier persona, sobre todo quien nunca ha programado, pudiera aprender jugando. Y que no se quedara solo en mover flechas, sino que viera que lo que acaba de armar ya es código.

## Qué viene a solucionar

| Lo que complica al empezar | Cómo lo aborda Nodo |
| :--- | :--- |
| Hay que aprender a escribir código antes de entender la lógica | Se parte con teclas grandes y dibujos. La lógica va primero |
| Los conceptos suenan abstractos | Cada uno resuelve un problema visible: separar virus de correos, completar un dibujo, cambiar un número |
| Cuesta pasar de los bloques al código real | Cada solución se puede ver en JavaScript, explicada línea por línea |
| Hay que instalar algo, registrarse o saber inglés | Se abre en el navegador, sin cuenta y en español |

## Objetivo

Que quien termine el juego entienda las ideas que usa cualquier lenguaje de programación: **secuencias, bucles, condicionales, variables, funciones y recursión**.

## Los cuatro mundos

Cada mundo es una parte del computador, y cada parte enseña algo distinto.

| Pantalla · 12 niveles | Red · 10 niveles |
| :---: | :---: |
| ![Nivel de Pantalla: Nodo pinta pixeles siguiendo flechas y repeticiones](capturas/pantalla.png) | ![Nivel de Red: Nodo separa correos y virus con una regla](capturas/red.png) |
| Pasos en orden, bucles y bucles anidados | Condicionales: si pasa esto, haz esto otro |
| **Memoria · 10 niveles** | **Procesador · 8 niveles** |
| ![Nivel de Memoria: dos cajas con números, A y B](capturas/memoria.png) | ![Nivel de Procesador: una pieza reutilizable dibuja una escalera](capturas/procesador.png) |
| Variables, copiar, acumular y repetir mientras | Funciones y recursión |

## De los bloques al código

En cada nivel puedes ver tu solución escrita en JavaScript, con cada línea explicada en palabras simples.

![Visor de código: la solución del nivel 4 de Red en JavaScript, explicada línea por línea](capturas/codigo.png)

## Qué trae

- **40 niveles** que se van desbloqueando.
- **40 desafíos** sin ayuda, uno por nivel: la misma idea con otra solución.
- **Explicaciones** al aparecer una idea nueva y pistas en cada nivel.
- **Glosario de conceptos**, con ejemplos de la vida real.
- **Avance guardado** en el propio navegador, sin enviar datos a ninguna parte.
- **Funciona en celular y computador**, y respeta la opción de reducir animaciones.

## Cómo está hecho

HTML, CSS y JavaScript, sin frameworks, librerías ni paso de build. Los dibujos son SVG escritos en el código y los sonidos se generan con la Web Audio API.

| Archivo | Qué es |
| :--- | :--- |
| `index.html` | La estructura de la página |
| `juego.js` | El juego: niveles, dibujos, motor y visor de código |
| `juego.css` | Los estilos del juego |
| `base.css` | Tipografías y estilos de las páginas de información |
| `acerca.html`, `privacidad.html`, `terminos.html` | Páginas de información |
| `fonts/` | Tipografías alojadas en el mismo sitio, con sus licencias |
| `capturas/` | Imágenes de este README |

### Probarlo en tu equipo

```bash
git clone https://github.com/mariohcl/nodo.git
cd nodo
python3 -m http.server 8000
```

Luego abre `http://localhost:8000`.

## Créditos

- **Inspiración:** [Lightbot](https://lightbot.com), de Danny Yaroslavski. Este juego no tiene relación con Lightbot ni con sus autores. El personaje, los dibujos, los niveles y los textos se crearon para Nodo.
- **Tipografías:** Baloo 2, de Ek Type, y JetBrains Mono, de JetBrains, ambas con licencia SIL Open Font License.

¿Encontraste un error o tienes una idea? Escribe a [info@nodopixel.cl](mailto:info@nodopixel.cl).

Hecho por Mario Hernández en [NodoPixel](https://nodopixel.cl), Chile.
