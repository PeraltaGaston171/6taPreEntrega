// Creacion del producto
class Producto {
    constructor(etiqueta, modelo, nombre, precio, stock) {
        this.etiqueta = etiqueta;
        this.modelo = modelo;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

//Creacion de un descuento para el producto
    aplicarDescuento(porcentaje) {
        const descuento = (this.precio * porcentaje) / 100;
        this.precio = this.precio - descuento;
        console.log(`Se aplicó un ${porcentaje}% de descuento a ${this.nombre}. Nuevo precio: $${this.precio}`);
    }
// Comando para vender el producto y restar del stock.
    vender(cantidad) {
        if (cantidad <= this.stock) {
            this.stock -= cantidad;
            console.log(`Venta realizada: ${cantidad} unidad(es) de ${this.nombre}. Quedan: ${this.stock}`);
        } else {
            console.log(`No hay suficiente stock de ${this.nombre}. Stock actual: ${this.stock}`);
        }
        }

// Se le suma el IVA al precio del producto.
    sumarIva() {
        this.precio = this.precio * 1.21;
        return this.precio;
    }
    
}

// Se crean 3 prodcutos a la lista.
const inventario = [
    new Producto("Periférico", "TK-001", "Teclado Mecánico", 45000, 10),
    new Producto("Periférico", "MN-001", "Monitor 24 Pulgadas", 120000, 5),
    new Producto("Periférico", "Logitech g199", "Mouse Inalámbrico", 50000, 15),
    new Producto("Periférico", "Logitech g200", "Auriculares inalambricos", 60000, 15),
    new Producto("Componente", "Kingston", "Memorias RAM", 25000, 20),
    new Producto("Componente", "Kingston", "Disco Duro SSD", 50000, 7),
    new Producto("Componente", "Nvidia 3090 ti", "Tarjeta Gráfica", 5000000, 1),
    new Producto("Componente", "i5 12400kF", "Procesador Intel", 200000, 9),
    new Producto("Componente", "MSi 700wt", "Fuente de poder", 70000, 5)
];

// Se muestran en consola
console.log("INVENTARIO INICIAL:");
console.table(inventario)

//Se exige al cliente que busque elemento en la lista
const modeloABuscar = prompt("Ingresa el modelo del producto a buscar");
const productoEncontrado = inventario.find(producto => producto.modelo.toLowerCase() === modeloABuscar?.toLowerCase());
if (productoEncontrado) {
    console.log("\n--- Resultado de Búsqueda con .find() ---");
    console.log("Producto encontrado:", productoEncontrado);
} else {
    console.log(`\nNo se encontró ningún producto con el modelo "${modeloABuscar}".`);
}

// Se le pide al cliente que filtre los prodcutos segun la categoría que desee.
const categoriaABuscar = prompt("Ingresa la categoría a filtrar (ej: Periféricos, Componentes):");
const productosFiltrados = inventario.filter(producto => producto.categoria.toLowerCase() === categoriaABuscar?.toLowerCase());

console.log(`\n--- Resultado de Búsqueda con .filter() (Categoría: ${categoriaABuscar}) ---`);
if (productosFiltrados.length > 0) {
    console.table(productosFiltrados);
} else {
    console.log("No se encontraron productos en esa categoría.");
}

// Se muestra el precio con IVA de los productos
const productosConIva = inventario.map(producto => {
    return {
        nombre: producto.nombre,
        modelo: producto.modelo,
        precioBase: producto.precio,
        precioFinalConIVA: producto.sumarIva()
    };
});

// Se muestran los precios con IVA en consola
console.log("\nPrecios con IVA");
productosConIva.forEach(producto => {
    console.log(`El precio de ${producto.nombre} con IVA es: $${producto.precioFinalConIVA}`);
});