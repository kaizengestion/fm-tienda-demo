/* Datos de la tienda demo (FM). Todo se guarda en el navegador (localStorage). */
(function () {
  "use strict";

  const PRODUCTOS_INICIALES = [
    { id: "p01", nombre: "Auriculares inalámbricos Over-Ear", cat: "tecnologia", precio: 58900, antes: 69900, stock: 12, ilus: "auriculares", desc: "Bluetooth 5.3, cancelación de ruido, 40 horas de batería y almohadillas acolchadas. Plegables, con estuche." },
    { id: "p02", nombre: "Auriculares In-Ear con estuche de carga", cat: "tecnologia", precio: 32900, stock: 25, ilus: "inear", desc: "True wireless, control táctil, resistentes al sudor (IPX5). Hasta 24 horas con el estuche." },
    { id: "p03", nombre: "Parlante portátil Bluetooth", cat: "tecnologia", precio: 44900, stock: 9, ilus: "parlante", desc: "Sonido 360°, resistente al agua (IPX7), 12 horas de batería y correa para llevarlo." },
    { id: "p04", nombre: "Smartwatch deportivo", cat: "tecnologia", precio: 52900, antes: 61900, stock: 7, ilus: "reloj", desc: "Pantalla AMOLED, ritmo cardíaco, pasos, sueño y notificaciones del celular. Malla de silicona." },
    { id: "p05", nombre: "Teclado mecánico compacto", cat: "tecnologia", precio: 64900, stock: 5, ilus: "teclado", desc: "Formato 75 %, switches intercambiables, luz RGB y conexión por cable o Bluetooth." },
    { id: "p06", nombre: "Mouse inalámbrico ergonómico", cat: "tecnologia", precio: 21900, stock: 18, ilus: "mouse", desc: "Silencioso, 6 botones, DPI ajustable y batería recargable por USB-C." },
    { id: "p07", nombre: "Power bank 20.000 mAh carga rápida", cat: "tecnologia", precio: 36900, stock: 14, ilus: "powerbank", desc: "Carga rápida 22,5 W, dos salidas USB y una USB-C. Carga un celular hasta 4 veces." },
    { id: "p08", nombre: "Joystick inalámbrico para PC y celular", cat: "tecnologia", precio: 39900, stock: 6, ilus: "joystick", desc: "Compatible con PC, Android y consolas. Vibración, gatillos analógicos y batería de 20 horas." },
    { id: "p10", nombre: "Perfume Noir Intense 100 ml", cat: "perfumes", precio: 74900, stock: 8, ilus: "perfume1", desc: "Eau de parfum masculino. Notas de salida: bergamota y pimienta. Fondo: ámbar y vetiver." },
    { id: "p11", nombre: "Perfume Rose Velours 80 ml", cat: "perfumes", precio: 69900, antes: 79900, stock: 6, ilus: "perfume2", desc: "Eau de parfum femenino. Rosa, pera y almizcle blanco. Duración de 8 a 10 horas." },
    { id: "p12", nombre: "Perfume Bois d'Or 100 ml", cat: "perfumes", precio: 78900, stock: 4, ilus: "perfume3", desc: "Unisex. Madera de cedro, vainilla y cuero suave. Ideal para la noche." },
    { id: "p13", nombre: "Perfume Citrus Bleu 60 ml", cat: "perfumes", precio: 54900, stock: 11, ilus: "perfume4", desc: "Eau de toilette fresco para el día: limón, menta y notas marinas." }
  ];

  const CLAVES = { productos: "fm_productos_v1", carrito: "fm_carrito_v1", pedidos: "fm_pedidos_v1" };

  function leer(clave, porDefecto) {
    try {
      const v = localStorage.getItem(clave);
      return v ? JSON.parse(v) : porDefecto;
    } catch (e) { return porDefecto; }
  }
  function guardar(clave, valor) { localStorage.setItem(clave, JSON.stringify(valor)); }

  const pedidosEjemplo = [
    { nro: 1001, fecha: Date.now() - 1000 * 60 * 60 * 26, cliente: { nombre: "Lucía Fernández", email: "lucia@ejemplo.com", tel: "341 555-0101" }, entrega: "envio", direccion: "Bv. Oroño 1234, Rosario", pago: "mercadopago", items: [{ id: "p11", nombre: "Perfume Rose Velours 80 ml", precio: 69900, cant: 1 }], total: 69900, estado: "enviado" },
    { nro: 1002, fecha: Date.now() - 1000 * 60 * 60 * 3, cliente: { nombre: "Martín Gómez", email: "martin@ejemplo.com", tel: "341 555-0102" }, entrega: "retiro", direccion: "", pago: "transferencia", items: [{ id: "p01", nombre: "Auriculares inalámbricos Over-Ear", precio: 58900, cant: 1 }, { id: "p06", nombre: "Mouse inalámbrico ergonómico", precio: 21900, cant: 2 }], total: 102700, estado: "nuevo" }
  ];

  window.FM = {
    CLAVES,
    productos() { return leer(CLAVES.productos, null) || PRODUCTOS_INICIALES.slice(); },
    guardarProductos(lista) { guardar(CLAVES.productos, lista); },
    carrito() { return leer(CLAVES.carrito, []); },
    guardarCarrito(c) { guardar(CLAVES.carrito, c); },
    pedidos() { return leer(CLAVES.pedidos, null) || pedidosEjemplo.slice(); },
    guardarPedidos(p) { guardar(CLAVES.pedidos, p); },
    reiniciar() { Object.values(CLAVES).forEach(k => localStorage.removeItem(k)); },
    plata(n) { return "$" + Number(n || 0).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); },
    cuotas(n) { return "3 cuotas sin interés de " + this.plata(n / 3); },
    CATEGORIAS: { tecnologia: "Tecnología", perfumes: "Perfumes" }
  };
})();
