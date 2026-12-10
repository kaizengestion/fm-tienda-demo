(function () {
  "use strict";
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let productos = FM.productos();
  let carrito = FM.carrito();
  let cat = "todos";
  let texto = "";
  let actual = null;

  function imagen(p) {
    return p.foto ? `<img src="${esc(p.foto)}" alt="${esc(p.nombre)}" loading="lazy">` : FMIlus(p.ilus);
  }
  const sinAcentos = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  function pintar() {
    const t = sinAcentos(texto.trim());
    const lista = productos.filter(p => (cat === "todos" || p.cat === cat) && (!t || sinAcentos(p.nombre + " " + p.desc).includes(t)));
    $("#grilla").innerHTML = lista.map(p => `
      <article class="tarjeta">
        <button class="tarjeta__img ${p.cat === "perfumes" ? "tarjeta__img--perfume" : ""}" data-ver="${p.id}" aria-label="Ver ${esc(p.nombre)}">
          ${imagen(p)}${p.antes ? '<span class="oferta">Oferta</span>' : ""}${p.stock <= 0 ? '<span class="oferta oferta--gris">Sin stock</span>' : ""}
        </button>
        <h3 class="tarjeta__nombre"><button data-ver="${p.id}">${esc(p.nombre)}</button></h3>
        <p class="precio">${FM.plata(p.precio)} ${p.antes ? `<s>${FM.plata(p.antes)}</s>` : ""}</p>
        <p class="tarjeta__sub">Producto importado</p>
        <button class="btn btn--comprar" data-comprar="${p.id}" ${p.stock <= 0 ? "disabled" : ""}>${p.stock <= 0 ? "Sin stock" : "Comprar"}</button>
      </article>`).join("");
    $("#vacio").hidden = lista.length > 0;
    $("#titulo-cat").textContent = cat === "todos" ? "Todos los productos" : FM.CATEGORIAS[cat];
    $$(".filtro").forEach(b => { const on = b.dataset.cat === cat; b.classList.toggle("activo", on); b.setAttribute("aria-selected", on); });
  }

  function elegirCat(c) { cat = c; pintar(); }

  // Carrito
  function contar() {
    const n = carrito.reduce((a, i) => a + i.cant, 0);
    $("#cant-carrito").textContent = n;
    $("#cant-carrito").classList.toggle("vacia", n === 0);
  }
  function total() { return carrito.reduce((a, i) => a + i.precio * i.cant, 0); }
  function agregar(id, cant) {
    const p = productos.find(x => x.id === id);
    if (!p) return;
    const ya = carrito.find(i => i.id === id);
    const nueva = Math.min((ya ? ya.cant : 0) + cant, p.stock);
    if (ya) ya.cant = nueva; else carrito.push({ id, nombre: p.nombre, precio: p.precio, cant: nueva });
    FM.guardarCarrito(carrito); contar(); aviso("Agregado al carrito: " + p.nombre);
  }
  function pintarCarrito() {
    const cont = $("#carrito-items");
    if (!carrito.length) { cont.innerHTML = '<p class="carrito__vacio">Tu carrito está vacío.</p>'; }
    else cont.innerHTML = carrito.map(i => {
      const p = productos.find(x => x.id === i.id) || {};
      return `<div class="item">
        <div class="item__img tarjeta__img ${p.cat === "perfumes" ? "tarjeta__img--perfume" : ""}">${p.id ? imagen(p) : ""}</div>
        <div><p class="item__nombre">${esc(i.nombre)}</p><p class="item__precio">${FM.plata(i.precio)}</p>
          <div class="cantidad cantidad--chica"><button data-menos="${i.id}" aria-label="Menos">−</button><span>${i.cant}</span><button data-mas="${i.id}" aria-label="Más">+</button></div></div>
        <button class="item__sacar" data-sacar="${i.id}" aria-label="Quitar ${esc(i.nombre)}">×</button>
      </div>`;
    }).join("");
    $("#carrito-total").textContent = FM.plata(total());
    $("#ir-pagar").disabled = !carrito.length;
  }
  function abrirCarrito() { pintarCarrito(); $("#carrito").hidden = false; $("#velo").hidden = false; requestAnimationFrame(() => $("#carrito").classList.add("abierto")); }
  function cerrarCarrito() { $("#carrito").classList.remove("abierto"); $("#velo").hidden = true; setTimeout(() => $("#carrito").hidden = true, 250); }

  // Detalle
  function verProducto(id) {
    const p = productos.find(x => x.id === id); if (!p) return;
    actual = p;
    const img = $("#mp-img");
    img.className = "detalle__img tarjeta__img" + (p.cat === "perfumes" ? " tarjeta__img--perfume" : "");
    img.innerHTML = imagen(p);
    $("#mp-cat").textContent = FM.CATEGORIAS[p.cat] || "";
    $("#mp-nombre").textContent = p.nombre;
    $("#mp-precio").textContent = FM.plata(p.precio);
    $("#mp-antes").textContent = p.antes ? FM.plata(p.antes) : "";
    $("#mp-cuotas").textContent = FM.cuotas(p.precio);
    $("#mp-desc").textContent = p.desc;
    $("#mp-stock").textContent = p.stock > 0 ? (p.stock <= 5 ? `¡Quedan ${p.stock}!` : "En stock") : "Sin stock";
    $("#mp-cant").value = 1; $("#mp-cant").max = p.stock;
    $("#mp-agregar").disabled = p.stock <= 0;
    $("#modal-producto").showModal();
  }

  // Checkout
  function abrirCheckout() {
    cerrarCarrito();
    $("#form-checkout").hidden = false; $("#ck-gracias").hidden = true;
    $("#ck-total").textContent = FM.plata(total());
    $("#modal-checkout").showModal();
  }
  function confirmar(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    if (f.get("entrega") === "envio" && !String(f.get("direccion") || "").trim()) { e.target.direccion.focus(); aviso("Falta la dirección de envío"); return; }
    const pedidos = FM.pedidos();
    const nro = pedidos.reduce((a, p) => Math.max(a, p.nro), 1000) + 1;
    pedidos.push({ nro, fecha: Date.now(), cliente: { nombre: f.get("nombre"), email: f.get("email"), tel: f.get("tel") },
      entrega: f.get("entrega"), direccion: f.get("direccion") || "", pago: f.get("pago"), items: carrito.slice(), total: total(), estado: "nuevo" });
    FM.guardarPedidos(pedidos);
    // descontar stock
    carrito.forEach(i => { const p = productos.find(x => x.id === i.id); if (p) p.stock = Math.max(0, p.stock - i.cant); });
    FM.guardarProductos(productos);
    carrito = []; FM.guardarCarrito(carrito); contar(); pintar();
    e.target.reset(); $("#form-checkout").hidden = true;
    $("#ck-nro").textContent = "#" + nro; $("#ck-gracias").hidden = false;
  }

  let tAviso;
  function aviso(t) { const el = $("#toast"); el.textContent = t; el.classList.add("visible"); clearTimeout(tAviso); tAviso = setTimeout(() => el.classList.remove("visible"), 2200); }

  // Eventos
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-ver],[data-comprar],[data-cat],[data-mas],[data-menos],[data-sacar],[data-cerrar]");
    if (!t) return;
    if (t.dataset.ver) verProducto(t.dataset.ver);
    else if (t.dataset.comprar) agregar(t.dataset.comprar, 1);
    else if (t.dataset.cat) { elegirCat(t.dataset.cat); cerrarMenu(); }
    else if (t.dataset.mas || t.dataset.menos) {
      const id = t.dataset.mas || t.dataset.menos; const i = carrito.find(x => x.id === id); const p = productos.find(x => x.id === id);
      if (i) { i.cant += t.dataset.mas ? 1 : -1; if (p) i.cant = Math.min(i.cant, p.stock); if (i.cant <= 0) carrito = carrito.filter(x => x !== i); }
      FM.guardarCarrito(carrito); contar(); pintarCarrito();
    } else if (t.dataset.sacar) { carrito = carrito.filter(x => x.id !== t.dataset.sacar); FM.guardarCarrito(carrito); contar(); pintarCarrito(); }
    else if (t.hasAttribute("data-cerrar")) t.closest("dialog").close();
  });
  $$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));
  $("#mp-menos").onclick = () => { $("#mp-cant").value = Math.max(1, +$("#mp-cant").value - 1); };
  $("#mp-mas").onclick = () => { $("#mp-cant").value = Math.min(actual.stock, +$("#mp-cant").value + 1); };
  $("#mp-agregar").onclick = () => { agregar(actual.id, Math.max(1, +$("#mp-cant").value || 1)); $("#modal-producto").close(); };
  $("#btn-carrito").onclick = abrirCarrito;
  $("#cerrar-carrito").onclick = cerrarCarrito;
  $("#velo").onclick = cerrarCarrito;
  $("#ir-pagar").onclick = abrirCheckout;
  $("#form-checkout").addEventListener("submit", confirmar);
  $$('input[name="entrega"]').forEach(r => r.addEventListener("change", () => { $("#ck-dir").hidden = r.value === "retiro" && r.checked; }));
  $("#btn-buscar").onclick = () => { const b = $("#buscador"); b.hidden = !b.hidden; if (!b.hidden) $("#buscar").focus(); };
  $("#buscar").addEventListener("input", e => { texto = e.target.value; pintar(); if (texto) $("#productos").scrollIntoView({ behavior: "smooth" }); });
  $("#form-contacto").addEventListener("submit", e => { e.preventDefault(); e.target.reset(); $("#contacto-ok").hidden = false; });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#carrito").hidden) cerrarCarrito(); });

  const btnMenu = $(".menu__abrir");
  function cerrarMenu() { $("#menu-lista").classList.remove("abierto"); btnMenu.setAttribute("aria-expanded", "false"); }
  btnMenu.onclick = () => { const a = $("#menu-lista").classList.toggle("abierto"); btnMenu.setAttribute("aria-expanded", a); };

  // Si el panel cambió los productos en otra pestaña
  window.addEventListener("storage", e => { if (e.key === FM.CLAVES.productos) { productos = FM.productos(); pintar(); } });

  pintar(); contar();
})();
