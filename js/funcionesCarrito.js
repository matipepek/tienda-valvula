import {
  guardarCarrito,
  obtenerCarrito,
  vaciarCarritoStorage,
} from "./storage.js";

import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  // Usamos la función que pide el carrito al localStorage
  const carrito = obtenerCarrito();
  carrito.push(producto);

  // Actualizamos el carrito en el localStorage
  guardarCarrito(carrito);

  // Actualizamos el contador de productos en el carrito
  actualizarContador(carrito);
  mostrarMensaje("Producto agregado al carrito.");
};

export const eliminarProducto = (indice) => {
  // Elimina un elemento del array
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);

  // Actualizamos el carrito en el localStorage
  guardarCarrito(carrito);

  // Actualizamos el contador de productos en el carrito
  actualizarContador(carrito);
  mostrarMensaje("Producto eliminado del carrito.");
};

export const vaciarCarrito = () => {
  const confirmacion = confirm("¿Desea vaciar el carrito?");

  // Cláusula de guarda: validamos los errores o casos borde al principio para salir rápido
  if (!confirmacion) return;

  vaciarCarritoStorage();

  // Reiniciamos el contador de productos en el carrito
  actualizarContador([]);
  mostrarMensaje("Carrito vaciado exitosamente.");
};
