// Productos agotados: no se pueden agregar al carrito ni comprar.
// Para volver a ponerlos a la venta, quita el id de esta lista.
export const SOLD_OUT_IDS = ["essentials-box-6", "classic-box-9", "tropical-box-9"];
export const isSoldOut = (id) => SOLD_OUT_IDS.includes(id);
