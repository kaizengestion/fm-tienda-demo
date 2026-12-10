(function () {
  "use strict";
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ESTADOS = { nuevo: "Nuevo", preparando: "Preparando", enviado: "Enviado", entregado: "Entregado" };
  const PAGOS = { mercadopago: "Mercado Pago", transferencia: "Transferencia" };

  let productos = FM.productos();
  let pedidos = FM.pedidos();
  let filtroEstado = "todos";
  let editando = null;
  let fotoNueva = null;

  // ingreso
  function entrar() { $("#ingreso").hidden = true; $("#panel").hidden = false; pintarTodo(); }
  if (sessionStorage.getItem("fm_admin") === "1") entrar();
  $("#form-ingreso").addEventListener("submit", e => {
    e.preventDefault();
    if ($("#clave").value === "1234") { sessionStorage.setItem("fm_admin", "1"); entrar(); }
    else { $("#error-clave").hidden = false; $("#clave").select(); }
  });

  function pintarTodo() { pintarResumen(); pintarPedidos(); pintarProductos(); }

  function pintarResumen() {
    const nuevos = pedidos.filter(p => p.estado === "nuevo").length;
    const ventas = pedidos.reduce((a, p) => a + p.total, 0);
    const bajo = productos.filter(p => p.stock <= 3).length;
    $("#resumen").innerHTML = `
      <div class="dato"><span>Pedidos nuevos</span><strong>${nuevos}</strong></div>
      <div class="dato"><span>Pedidos totales</span><strong>${pedidos.length}</strong></div>
      <div class="dato"><span>Ventas</span><strong>${FM.plata(ventas).replace(/,00$/, "")}</strong></div>
      <div class="dato"><span>Productos con poco stock</span><strong>${bajo}</strong></div>`;
  }

  function fecha(ts) {
    return new Date(ts).toLocaleString("es-AR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  }

  function pintarPedidos() {
    const lista = pedidos.slice().sort((a, b) => b.fecha - a.fecha).filter(p => filtroEstado === "todos" || p.estado === filtroEstado);
    $("#lista-pedidos").innerHTML = lista.length ? lista.map(p => `
      <article class="pedido">
        <div>
          <div class="pedido__cab"><span class="pedido__nro">Pedido #${p.nro}</span><span class="chip chip--${p.estado}">${ESTADOS[p.estado]}</span><span class="pedido__fecha">${fecha(p.fecha)}</span></div>
          <p class="pedido__cliente"><strong>${esc(p.cliente.nombre)}</strong> · ${esc(p.cliente.email)} · ${esc(p.cliente.tel)}</p>
          <p class="pedido__items">${p.items.map(i => `${i.cant} × ${esc(i.nombre)}`).join(" · ")}</p>
          <p class="pedido__items">${p.entrega === "envio" ? "Envío a: " + esc(p.direccion) : "Retira en Rosario"} · Pago: ${PAGOS[p.pago] || esc(p.pago)}</p>
        </div>
        <div class="pedido__der">
          <span class="pedido__total">${FM.plata(p.total)}</span>
          <select class="estado" data-pedido="${p.nro}" aria-label="Estado del pedido ${p.nro}">
            ${Object.entries(ESTADOS).map(([k, v]) => `<option value="${k}" ${k === p.estado ? "selected" : ""}>${v}</option>`).join("")}
          </select>
        </div>
      </article>`).join("") : '<p class="vacio-admin">No hay pedidos en este estado.</p>';
  }

  function imagen(p) { return p.foto ? `<img src="${esc(p.foto)}" alt="">` : FMIlus(p.ilus); }

  function pintarProductos() {
    const t = ($("#buscar-prod").value || "").toLowerCase();
    $("#tabla-prod").innerHTML = productos.filter(p => p.nombre.toLowerCase().includes(t)).map(p => `
      <tr>
        <td><div class="mini tarjeta__img ${p.cat === "perfumes" ? "tarjeta__img--perfume" : ""}">${imagen(p)}</div></td>
        <td>${esc(p.nombre)}</td>
        <td>${FM.CATEGORIAS[p.cat] || ""}</td>
        <td>${FM.plata(p.precio)}</td>
        <td class="${p.stock <= 3 ? "stock-bajo" : ""}">${p.stock}</td>
        <td class="acc"><button data-editar="${p.id}">Editar</button><button data-borrar="${p.id}">Borrar</button></td>
      </tr>`).join("");
  }

  function abrirProducto(p) {
    editando = p || null; fotoNueva = null;
    const f = $("#form-prod"); f.reset();
    $("#mprod-tit").textContent = p ? "Editar producto" : "Cargar producto";
    if (p) { f.nombre.value = p.nombre; f.cat.value = p.cat; f.precio.value = p.precio; f.antes.value = p.antes || ""; f.stock.value = p.stock; f.desc.value = p.desc || ""; }
    $("#previa").className = "previa tarjeta__img" + ((p && p.cat === "perfumes") ? " tarjeta__img--perfume" : "");
    $("#previa").innerHTML = p ? imagen(p) : FMIlus("cargador");
    $("#modal-prod").showModal();
  }

  $("#form-prod").foto.addEventListener("change", e => {
    const file = e.target.files[0]; if (!file) return;
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      const c = document.createElement("canvas"); const w = 600; const h = Math.round(w * 4 / 3);
      c.width = w; c.height = h; const x = c.getContext("2d");
      const s = Math.max(w / img.width, h / img.height);
      x.drawImage(img, (w - img.width * s) / 2, (h - img.height * s) / 2, img.width * s, img.height * s);
      fotoNueva = c.toDataURL("image/jpeg", 0.8); URL.revokeObjectURL(url);
      $("#previa").innerHTML = `<img src="${fotoNueva}" alt="">`;
    };
    img.src = url;
  });

  $("#form-prod").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target;
    const datos = { nombre: f.nombre.value.trim(), cat: f.cat.value, precio: +f.precio.value, antes: f.antes.value ? +f.antes.value : undefined, stock: +f.stock.value, desc: f.desc.value.trim() };
    if (editando) Object.assign(editando, datos, fotoNueva ? { foto: fotoNueva } : {});
    else productos.push(Object.assign({ id: "p" + Date.now(), ilus: datos.cat === "perfumes" ? "perfume2" : "cargador" }, datos, fotoNueva ? { foto: fotoNueva } : {}));
    try { FM.guardarProductos(productos); } catch (err) { aviso("La foto es muy pesada para la demo. Probá con otra."); return; }
    $("#modal-prod").close(); pintarTodo(); aviso(editando ? "Producto actualizado" : "Producto cargado: ya aparece en la tienda");
  });

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-tab],[data-estado],[data-editar],[data-borrar],[data-cerrar]");
    if (!t) return;
    if (t.dataset.tab) {
      $$(".pestana").forEach(b => { const on = b === t; b.classList.toggle("activa", on); b.setAttribute("aria-selected", on); });
      $("#tab-pedidos").hidden = t.dataset.tab !== "pedidos"; $("#tab-productos").hidden = t.dataset.tab !== "productos";
    } else if (t.dataset.estado) {
      filtroEstado = t.dataset.estado; $$("[data-estado]").forEach(b => b.classList.toggle("activo", b === t)); pintarPedidos();
    } else if (t.dataset.editar) abrirProducto(productos.find(p => p.id === t.dataset.editar));
    else if (t.dataset.borrar) {
      const p = productos.find(x => x.id === t.dataset.borrar);
      if (p && confirm(`¿Borrar "${p.nombre}" de la tienda?`)) { productos = productos.filter(x => x !== p); FM.guardarProductos(productos); pintarTodo(); aviso("Producto borrado"); }
    } else if (t.hasAttribute("data-cerrar")) t.closest("dialog").close();
  });

  document.addEventListener("change", e => {
    if (!e.target.dataset.pedido) return;
    const p = pedidos.find(x => x.nro === +e.target.dataset.pedido); if (!p) return;
    p.estado = e.target.value; FM.guardarPedidos(pedidos); pintarResumen(); pintarPedidos(); aviso(`Pedido #${p.nro}: ${ESTADOS[p.estado]}`);
  });

  $("#nuevo-prod").onclick = () => abrirProducto(null);
  $("#buscar-prod").addEventListener("input", pintarProductos);
  $("#reiniciar").onclick = () => { if (confirm("¿Volver a los productos y pedidos de ejemplo?")) { FM.reiniciar(); productos = FM.productos(); pedidos = FM.pedidos(); pintarTodo(); aviso("Listo: datos de ejemplo"); } };
  $$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

  // pedidos que entran desde la tienda abierta en otra pestaña
  window.addEventListener("storage", () => { productos = FM.productos(); pedidos = FM.pedidos(); if (!$("#panel").hidden) pintarTodo(); });

  let tA;
  function aviso(t) { const el = $("#toast"); el.textContent = t; el.classList.add("visible"); clearTimeout(tA); tA = setTimeout(() => el.classList.remove("visible"), 2400); }
})();
