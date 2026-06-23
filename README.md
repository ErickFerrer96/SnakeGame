# Snake Game

Juego clásico de Snake creado para practicar desarrollo frontend con HTML, CSS
y JavaScript vanilla.

## Características

- Menú principal.
- Selector de color para personalizar la serpiente.
- Tablero de 400 × 400 píxeles.
- Movimiento con las flechas del teclado.
- Comida generada aleatoriamente.
- Crecimiento de la serpiente al comer.
- Puntaje visible.
- Detección de colisiones con paredes y con la propia serpiente.
- Pantalla de Game Over.
- Botón para reiniciar la partida.
- Opción para volver al menú después de perder.

## Tecnologías

- HTML5
- CSS3
- JavaScript vanilla
- Canvas API

## Cómo ejecutar el juego

No requiere instalación ni dependencias. Puedes abrir `index.html` directamente
en el navegador.

También puedes iniciar un servidor local:

```bash
python3 -m http.server 8000
```

Después visita:

```text
http://localhost:8000
```

## Controles

| Tecla | Acción |
| --- | --- |
| ↑ | Mover hacia arriba |
| ↓ | Mover hacia abajo |
| ← | Mover hacia la izquierda |
| → | Mover hacia la derecha |

## Estructura del proyecto

```text
SnakeGame/
├── index.html   # Estructura del menú y del juego
├── style.css    # Diseño y estilos visuales
├── game.js      # Lógica, controles y renderizado
└── README.md    # Documentación del proyecto
```

## Configuración

Desde el menú principal puedes abrir `Configuración`, elegir un color con la
paleta del navegador y guardar el cambio. La selección se conserva al recargar
la página.
