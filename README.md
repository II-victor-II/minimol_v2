# Minimol

Página web mínima y responsive para mostrar un pequeño catálogo de abarrotes y permitir compras locales (sin servidor).

Qué hace

- Presenta varios items (abarrotes) con cantidad disponible y precio.
- Permite al usuario comprar una cantidad; la cantidad disponible se reduce.
- El inventario se guarda en localStorage para persistir entre recargas.
- Carrito de compra visual que muestra lo agregado (no hay proceso de pago).

Cómo abrir

1. Abrir `c:\Users\robom\OneDrive\Escritorio\Mish\minimol\index.html` en tu navegador (doble clic). 
2. Comprar usando el input y el botón "Comprar". 

Notas

- Si deseas reiniciar el inventario, abre la consola del navegador y ejecuta:

```js
localStorage.removeItem('minimol_inventory_v1');
location.reload();
```

- La interfaz está pensada para ser minimalista y usable en móviles y escritorio.

Interacción del carrito

- El carrito ahora está accesible desde un botón flotante en la esquina superior derecha. Haz click para abrir el panel y ver/editar el carrito.

UI y mejoras añadidas

- Toasters (snackbars) para feedback no intrusivo en vez de alertas nativas.
 - Toasters (snackbars) para feedback no intrusivo en vez de alertas nativas.
 - Confirmaciones usan el diálogo nativo del navegador (confirm()).
 - Miniaturas con imágenes reales para cada producto (se usan imágenes de ejemplo desde picsum.photos).
 - Miniaturas con emojis para cada producto (se eliminaron las imágenes externas). Esto evita depender de conexión externa.
- Edición directa de la cantidad dentro del carrito (campo numérico por línea).
- Panel del carrito con backdrop y animación slide.

Productos añadidos

Se expandió el catálogo con más abarrotes de ejemplo como galletas, huevos, queso, pasta y sal para probar distintos casos de stock.

Comportamiento del carrito

- Al pulsar "Añadir" se reserva la cantidad en el carrito. Esto evita que dos usuarios (en la misma máquina) sobre-reserven el mismo stock.
- Las reservas no consumen el stock hasta que el usuario pulsa "Finalizar compra".
- Si el usuario pulsa "Vaciar", las reservas se liberan (el stock vuelve a estar disponible).
- "Finalizar compra" descuenta definitivamente el stock y vacía el carrito.

Reiniciar inventario y carrito

```js
localStorage.removeItem('minimol_inventory_v1');
localStorage.removeItem('minimol_cart_v1');
location.reload();
```
