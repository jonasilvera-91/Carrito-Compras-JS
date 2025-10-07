// =============================
// 1) Declaración de datos base
// =============================

const IVA = 22;
const productos = [
  { id: 1, nombre: "Mouse inalámbrico", precio: 450 },
  { id: 2, nombre: "Teclado mecánico", precio: 1200 },
  { id: 3, nombre: "Auriculares Bluetooth", precio: 980 },
  { id: 4, nombre: 'Monitor LED 24"', precio: 5600 },
  { id: 5, nombre: "Pendrive 64GB", precio: 400 },
];

let carrito = [];

// =============================
// 2) Funciones principales
// =============================

/**
 * Genera un texto con el listado de productos
 */
function obtenerTextoCatalogo() {
  let texto = "Seleccioná un producto:\n";
  productos.forEach(p => {
    texto += `${p.id}. ${p.nombre} - $${p.precio}\n`;
  });
  return texto;
}

/**
 * Solicita un producto y su cantidad al usuario
 */
function seleccionarProducto() {
  const listaTexto = obtenerTextoCatalogo();
  const idStr = prompt(listaTexto + "\nIngresá el número del producto que querés agregar (1 a 5):");
  const id = parseInt(idStr, 10);
  const producto = productos.find(p => p.id === id);

  if (!producto) {
    alert("Número inválido. No existe ese producto.");
    return null;
  }

  const cantidadStr = prompt(`Ingresá la cantidad de "${producto.nombre}":`);
  const cantidad = parseInt(cantidadStr, 10);

  if (isNaN(cantidad) || cantidad <= 0) {
    alert("Cantidad inválida. Se cancela la selección.");
    return null;
  }

  return { ...producto, cantidad };
}

/**
 * Calcula los totales: subtotal, iva y total final
 */
function calcularTotales(lista) {
  let subtotal = 0;
  for (let i = 0; i < lista.length; i++) {
    subtotal += lista[i].precio * lista[i].cantidad;
  }

  const iva = subtotal * (IVA / 100);
  const total = subtotal + iva;

  return { subtotal, iva, total };
}

/**
 * Muestra el resumen del carrito por consola y alert
 */
function mostrarResumen(lista, totales) {
  if (lista.length === 0) {
    alert("No agregaste ningún producto.");
    return;
  }

  console.clear();
  console.log("====== RESUMEN DE COMPRA ======");
  console.table(lista.map((item, i) => ({
    "#": i + 1,
    Producto: item.nombre,
    Precio: item.precio,
    Cantidad: item.cantidad,
    Subtotal: (item.precio * item.cantidad).toFixed(2)
  })));

  console.log("-------------------------------");
  console.log(`Subtotal: $${totales.subtotal.toFixed(2)}`);
  console.log(`IVA (22%): $${totales.iva.toFixed(2)}`);
  console.log(`TOTAL: $${totales.total.toFixed(2)}`);

  let resumenTexto = "🧾 RESUMEN DE COMPRA\n";
  resumenTexto += "==============================\n";
  resumenTexto += `🛒 Productos: ${lista.length}\n`;
  resumenTexto += `💰 Subtotal: $${totales.subtotal.toFixed(2)}\n`;
  resumenTexto += `💵 IVA (22%): $${totales.iva.toFixed(2)}\n`;
  resumenTexto += "------------------------------\n";
  resumenTexto += `🧮 TOTAL: $${totales.total.toFixed(2)}\n`;
  resumenTexto += "==============================";

  alert(resumenTexto);
}

// =============================
// 3) Flujo principal
// =============================

alert("Bienvenido al simulador de carrito de compras (Tecnología).\nAbrí la consola (F12 o Ctrl+Shift+I) para ver el detalle.");

let continuar = true;

while (continuar) {
  const seleccion = seleccionarProducto();
  if (seleccion) {
    carrito.push(seleccion);
    console.log(`Agregado: ${seleccion.nombre} x${seleccion.cantidad}`);
  }
  continuar = confirm("¿Querés agregar otro producto?");
}

const totales = calcularTotales(carrito);
mostrarResumen(carrito, totales);

