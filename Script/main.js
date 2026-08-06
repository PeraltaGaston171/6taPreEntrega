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
const producto1 = new Producto("Periféricos", "TK-001", "Teclado Mecánico", 45000, 10);
const producto2 = new Producto("Monitores", "MN-001", "Monitor 24 Pulgadas", 120000, 5);
const producto3 = new Producto("Perifericos", "MS-002", "Mouse Inalámbrico", 25000, 15);

// Se muestran en consola
console.log("SE VENDEN LOS SIGUIENTES PRODUCTOS:");
console.log(producto1);
console.log(producto2);
console.log(producto3);
console.log("\n HAY DESCUENTOS DISPONIBLES EN LOS PRODUCTOS:");

//Se aplica un descuento al producto1. Si solo 1, todo es marketing.
producto1.aplicarDescuento(10);

// Simulamos una venta en el producto2
producto2.vender(2);

// Se muestra el precio con IVA de los productos
const precioConIvaP1 = producto1.sumarIva();
const precioConIvaP2 = producto2.sumarIva();
const precioConIvaP3 = producto3.sumarIva();

// Se muestran los precios con IVA en consola
console.log(`El precio de ${producto1.nombre} con IVA es: $${precioConIvaP1}`);
console.log(`El precio de ${producto2.nombre} con IVA es: $${precioConIvaP2}`);
console.log(`El precio de ${producto3.nombre} con IVA es: $${precioConIvaP3}`);

console.log("\n PRECIO FINAL DE LOS PRODUCTOS:");
console.log(producto1);
console.log(producto2);
console.log(producto3);