// Comportamiento del sitio I&M: tema claro/oscuro, menú móvil, guía virtual y carrusel de noticias.
(function () {
  "use strict";
  var im = document.querySelector(".im");
  if (!im) return;

  // ---------- tema ----------
  function leerTema() {
    try { return localStorage.getItem("im-tema"); } catch (e) { return null; }
  }
  function guardarTema(t) {
    try { localStorage.setItem("im-tema", t); } catch (e) { /* sin almacenamiento */ }
  }
  var temaGuardado = leerTema();
  if (temaGuardado === "claro" || temaGuardado === "oscuro") im.dataset.tema = temaGuardado;

  // ---------- guía virtual ----------
  var panel = document.querySelector(".chat-panel");
  var caras = { saludo: "feliz", persona: "piensa" };
  function decir(guia) {
    if (!panel) return;
    panel.dataset.guia = guia;
    panel.dataset.cara = caras[guia] || "celebra";
  }
  function chat(abrir) {
    im.dataset.chat = abrir ? "si" : "no";
    decir("saludo");
  }

  // ---------- carrusel de noticias ----------
  var carr = document.querySelector(".carr");
  var notas = carr ? carr.querySelectorAll(".nota") : [];
  var puntos = document.querySelectorAll(".pto");
  var actual = 0;
  function irA(n) {
    if (!carr || !notas.length) return;
    actual = (n + notas.length) % notas.length;
    carr.dataset.nota = String(actual);
    for (var i = 0; i < notas.length; i++) {
      var activa = i === actual;
      notas[i].setAttribute("aria-hidden", activa ? "false" : "true");
      notas[i].setAttribute("tabindex", activa ? "0" : "-1");
      if (puntos[i]) puntos[i].dataset.on = activa ? "si" : "no";
    }
  }
  if (carr) {
    var x0 = null;
    carr.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
    carr.addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) irA(actual + (dx < 0 ? 1 : -1));
    });
    carr.addEventListener("pointercancel", function () { x0 = null; });
  }

  // ---------- acciones de los botones ----------
  var acciones = {
    cambiarTema: function () {
      var t = im.dataset.tema === "oscuro" ? "claro" : "oscuro";
      im.dataset.tema = t;
      guardarTema(t);
    },
    alternarMenu: function () { im.dataset.menu = im.dataset.menu === "si" ? "no" : "si"; },
    alternarChat: function () { chat(im.dataset.chat !== "si"); },
    abrirChat: function () { chat(true); },
    gServicios: function () { decir("servicios"); },
    gCursos: function () { decir("cursos"); },
    gBlog: function () { decir("blog"); },
    gPersona: function () { decir("persona"); },
    notaAnt: function () { irA(actual - 1); },
    notaSig: function () { irA(actual + 1); },
    ir0: function () { irA(0); },
    ir1: function () { irA(1); },
    ir2: function () { irA(2); }
  };
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-accion]");
    if (el && acciones[el.dataset.accion]) acciones[el.dataset.accion]();
    // al elegir una opción del menú móvil, se cierra
    if (e.target.closest(".mobile-menu a")) im.dataset.menu = "no";
  });
})();
