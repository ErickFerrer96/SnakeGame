# Snake Game

Juego clásico de Snake creado para practicar desarrollo frontend con HTML, CSS
y JavaScript vanilla.

## Características

- Menú principal.
- Menú de niveles con progreso bloqueado/desbloqueado.
- Selector de color para personalizar la serpiente.
- Tablero de 400 × 400 píxeles.
- Movimiento con las flechas del teclado.
- Comida generada aleatoriamente.
- Crecimiento de la serpiente al comer.
- Puntaje visible.
- Detección de colisiones con paredes y con la propia serpiente.
- Pausa durante la partida.
- Pausa breve de preparación al iniciar o reiniciar.
- Cuenta regresiva de 3 segundos al volver de pausa.
- Pantalla de Game Over.
- Botón para reiniciar la partida.
- Opción para volver al menú después de perder.
- Opción para salir al menú desde la pausa.
- Desbloqueo de niveles al lograr 50 puntos en el nivel anterior.
- En Nivel 1, la comida cambia de lugar si no se come en 5 segundos.

## Tecnologías

- HTML5
- CSS3
- JavaScript vanilla
- Canvas API

## Cómo ejecutar el juego

No requiere instalación ni dependencias. Como el JavaScript está dividido en
módulos, ejecútalo con un servidor local:

```bash
python3 -m http.server 8000
```

Después visita:

```text
http://localhost:8000
```

## Controles

| Control | Acción |
| --- | --- |
| ↑ | Mover hacia arriba |
| ↓ | Mover hacia abajo |
| ← | Mover hacia la izquierda |
| → | Mover hacia la derecha |
| Botón Pausa | Pausar o continuar la partida |
| P | Pausar o continuar la partida |

## Estructura del proyecto

```text
SnakeGame/
├── index.html      # Estructura de pantallas y controles
├── css/
│   └── style.css   # Diseño y estilos visuales
├── js/
│   ├── config.js   # Lectura y guardado de configuración
│   ├── game.js     # Lógica, estado y renderizado del juego
│   ├── main.js     # Eventos principales de la app
│   └── ui.js       # Referencias del DOM y cambios de pantalla
└── README.md       # Documentación del proyecto
```

## Configuración

Desde el menú principal puedes abrir `Configuración`, elegir un color con la
paleta del navegador y guardar el cambio. La selección se conserva al recargar
la página.
