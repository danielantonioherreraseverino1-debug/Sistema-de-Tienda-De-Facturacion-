// ===============================
// SISTEMA DE TIENDA / FACTURACIÓN
// ===============================
// Autor: Daniel Herrera
// Objetivo: Practicar Programación Orientada a Objetos (POO)
// con uso de clases, herencia, métodos y comentarios descriptivos.

// -------------------------------
// CLASE PADRE: Producto
// -------------------------------
// Representa un producto genérico con nombre, precio y stock.
class Producto {
  constructor(nombre, precio, stock) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  // Método para mostrar la información del producto
  mostrarInfo() {
    return `Producto: ${this.nombre} | Precio: $${this.precio} | Stock: ${this.stock}`;
  }

  // Método para verificar si hay stock disponible
  hayStock(cantidad) {
    return this.stock >= cantidad;
  }

  // Método para reducir el stock luego de una venta
  reducirStock(cantidad) {
    if (this.hayStock(cantidad)) {
      this.stock -= cantidad;
    } else {
      console.log(`⚠️ No hay suficiente stock de ${this.nombre}.`);
    }
  }
}

// -------------------------------
// CLASE HIJA: Electrodomestico
// -------------------------------
// Hereda de Producto y agrega atributos propios como marca y garantía.
class Electrodomestico extends Producto {
  constructor(nombre, precio, stock, marca, garantia) {
    super(nombre, precio, stock); // Llama al constructor de la clase padre
    this.marca = marca;
    this.garantia = garantia;
  }

  // Método propio para mostrar información más completa
  mostrarInfo() {
    return `${super.mostrarInfo()} | Marca: ${this.marca} | Garantía: ${this.garantia} años`;
  }

  // Método propio para calcular descuento
  aplicarDescuento(porcentaje) {
    const descuento = (this.precio * porcentaje) / 100;
    this.precio -= descuento;
    console.log(`💸 Se aplicó un ${porcentaje}% de descuento a ${this.nombre}. Nuevo precio: $${this.precio}`);
  }
}

// -------------------------------
// CLASE HIJA: Ropa
// -------------------------------
// Hereda de Producto y agrega atributos como talla y color.
class Ropa extends Producto {
  constructor(nombre, precio, stock, talla, color) {
    super(nombre, precio, stock);
    this.talla = talla;
    this.color = color;
  }

  // Método sobrescrito
  mostrarInfo() {
    return `${super.mostrarInfo()} | Talla: ${this.talla} | Color: ${this.color}`;
  }
}

// -------------------------------
// CLASE FACTURA
// -------------------------------
// Maneja las compras y el cálculo del total a pagar.
class Factura {
  constructor(cliente) {
    this.cliente = cliente;
    this.items = [];
  }

  // Agrega productos a la factura
  agregarProducto(producto, cantidad) {
    if (producto.hayStock(cantidad)) {
      this.items.push({ producto, cantidad });
      producto.reducirStock(cantidad);
      console.log(`✅ Se agregó ${cantidad} unidad(es) de ${producto.nombre} a la factura.`);
    } else {
      console.log(`❌ No se pudo agregar ${producto.nombre}. Stock insuficiente.`);
    }
  }

  // Calcula el total de la factura
  calcularTotal() {
    return this.items.reduce((total, item) => total + item.producto.precio * item.cantidad, 0);
  }

  // Muestra la factura completa
  mostrarFactura() {
    console.log(`\n FACTURA DE COMPRA`);
    console.log(`Cliente: ${this.cliente}`);
    console.log(`--------------------------------`);
    this.items.forEach((item, index) => {
      console.log(
        `${index + 1}. ${item.producto.nombre} (${item.cantidad} x $${item.producto.precio})`
      );
    });
    console.log(`--------------------------------`);
    console.log(`TOTAL A PAGAR: $${this.calcularTotal()}`);
    console.log(`Gracias por su compra, ${this.cliente}! 🛍️`);
  }
}

// -------------------------------
// FLUJO PRINCIPAL DEL PROGRAMA
// -------------------------------

// 1️ Se crean algunos productos
const televisor = new Electrodomestico("Televisor 50''", 15000, 10, "Samsung", 2);
const lavadora = new Electrodomestico("Lavadora 20kg", 18000, 5, "LG", 3);
const camisa = new Ropa("Camisa Formal", 1200, 20, "L", "Azul");
const pantalon = new Ropa("Pantalón Jeans", 2500, 15, "M", "Negro");

// 2️ Se muestran los productos disponibles
console.log("📦 Productos en tienda:");
console.log(televisor.mostrarInfo());
console.log(lavadora.mostrarInfo());
console.log(camisa.mostrarInfo());
console.log(pantalon.mostrarInfo());

// 3️ Se aplican descuentos a algunos productos
televisor.aplicarDescuento(10); // 10% de descuento

// 4️ Se crea una factura y se agregan productos
const factura1 = new Factura("Daniel Herrera");
factura1.agregarProducto(televisor, 1);
factura1.agregarProducto(camisa, 2);
factura1.agregarProducto(pantalon, 1);

// 5️ Se muestra la factura completa
factura1.mostrarFactura();
