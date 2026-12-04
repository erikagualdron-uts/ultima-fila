// Calendario propio, sin librerías (ver DISENO.md). Dos usos con el mismo panel:
// - Cartelera (#calendario): los días con funciones llevan a /cartelera?fecha=
// - Campo de formulario ([data-campo-calendario]): guarda el día elegido en un input oculto
(function () {
  var MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  var DIAS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sa", "Do"];

  function iso(a, m, d) {
    return a + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
  }

  function numeroDeMes(fecha) {
    var partes = fecha.split("-");
    return Number(partes[0]) * 12 + Number(partes[1]) - 1;
  }

  function fechaLarga(fecha) {
    var partes = fecha.split("-");
    return Number(partes[2]) + " de " + MESES[Number(partes[1]) - 1].toLowerCase() + " de " + partes[0];
  }

  function el(etiqueta, clase, texto) {
    var nodo = document.createElement(etiqueta);
    if (clase) nodo.className = clase;
    if (texto) nodo.textContent = texto;
    return nodo;
  }

  // op: raiz, hoy, elegida, minimo (primer día elegible, "" si no hay), dias (días elegibles, null = todos),
  //     limpiable, etiquetaDia(fecha, elegible), alElegir(fecha)
  function montar(op) {
    var boton = op.raiz.querySelector("button[aria-haspopup]");
    var panel = op.raiz.querySelector(".panel-calendario");
    var anio;
    var mes;

    function elegible(fecha) {
      return (!op.minimo || fecha >= op.minimo) && (!op.dias || op.dias.indexOf(fecha) >= 0);
    }

    function irAlMes(fecha) {
      var partes = fecha.split("-");
      anio = Number(partes[0]);
      mes = Number(partes[1]) - 1;
    }

    function elegir(fecha) {
      op.alElegir(fecha);
      cerrar(true);
    }

    function pintar(enfocar) {
      panel.replaceChildren();

      var cabecera = el("div", "cal-cabecera");
      var anterior = el("button", "cal-flecha", "‹");
      anterior.type = "button";
      anterior.setAttribute("aria-label", "Mes anterior");
      anterior.disabled = !!op.minimo && anio * 12 + mes <= numeroDeMes(op.minimo);
      anterior.addEventListener("click", function () { cambiarMes(-1, ".cal-flecha:first-child"); });
      var titulo = el("div", "cal-mes", MESES[mes] + " " + anio);
      titulo.setAttribute("aria-live", "polite");
      var siguiente = el("button", "cal-flecha", "›");
      siguiente.type = "button";
      siguiente.setAttribute("aria-label", "Mes siguiente");
      siguiente.addEventListener("click", function () { cambiarMes(1, ".cal-flecha:last-child"); });
      cabecera.append(anterior, titulo, siguiente);

      var rejilla = el("div", "cal-rejilla");
      DIAS.forEach(function (d) { rejilla.appendChild(el("span", "cal-semana", d)); });

      var primero = (new Date(anio, mes, 1).getDay() + 6) % 7;
      var total = new Date(anio, mes + 1, 0).getDate();
      for (var i = 0; i < primero; i++) rejilla.appendChild(el("span", "cal-vacio"));
      for (var d = 1; d <= total; d++) {
        var valor = iso(anio, mes, d);
        var puede = elegible(valor);
        var dia = el("button", "cal-dia", String(d));
        dia.type = "button";
        dia.dataset.fecha = valor;
        dia.tabIndex = -1;
        if (valor === op.hoy) dia.classList.add("es-hoy");
        if (valor === op.elegida) dia.classList.add("elegido");
        if (puede) {
          dia.classList.add("elegible");
          if (op.dias) dia.classList.add("con-funciones");
          dia.addEventListener("click", function (evento) { elegir(evento.currentTarget.dataset.fecha); });
        } else {
          dia.setAttribute("aria-disabled", "true");
        }
        dia.setAttribute("aria-label", op.etiquetaDia(valor, puede));
        rejilla.appendChild(dia);
      }

      var pie = el("div", "cal-pie");
      if (op.limpiable) {
        var bLimpiar = el("button", "btn btn-sm btn-outline-uf", "Limpiar");
        bLimpiar.type = "button";
        bLimpiar.addEventListener("click", function () { elegir(""); });
        pie.appendChild(bLimpiar);
      }
      var bHoy = el("button", "btn btn-sm btn-outline-uf", "Hoy");
      bHoy.type = "button";
      bHoy.disabled = op.hoy < op.minimo;
      bHoy.addEventListener("click", function () { elegir(op.hoy); });
      pie.appendChild(bHoy);

      panel.append(cabecera, rejilla, pie);

      var inicial = panel.querySelector(".cal-dia.elegido") || panel.querySelector(".cal-dia.es-hoy") || panel.querySelector(".cal-dia");
      if (inicial) inicial.tabIndex = 0;
      if (enfocar && inicial) inicial.focus();
    }

    function cambiarMes(delta, flecha) {
      mes += delta;
      if (mes < 0) { mes = 11; anio--; }
      if (mes > 11) { mes = 0; anio++; }
      pintar(false);
      var foco = flecha && panel.querySelector(flecha);
      if (foco && !foco.disabled) foco.focus();
    }

    function abrir() {
      irAlMes(op.elegida || op.minimo || op.hoy);
      panel.hidden = false;
      boton.setAttribute("aria-expanded", "true");
      pintar(true);
    }

    function cerrar(devolverFoco) {
      panel.hidden = true;
      boton.setAttribute("aria-expanded", "false");
      if (devolverFoco) boton.focus();
    }

    boton.addEventListener("click", function () {
      if (panel.hidden) abrir(); else cerrar(false);
    });

    panel.addEventListener("keydown", function (evento) {
      var dias = Array.prototype.slice.call(panel.querySelectorAll(".cal-dia"));
      var actual = dias.indexOf(document.activeElement);
      if (actual < 0) return;
      var paso = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[evento.key];
      if (paso) {
        evento.preventDefault();
        var destino = dias[actual + paso];
        if (destino) { dias[actual].tabIndex = -1; destino.tabIndex = 0; destino.focus(); }
      } else if (evento.key === "PageUp" || evento.key === "PageDown") {
        evento.preventDefault();
        if (evento.key === "PageUp" && op.minimo && anio * 12 + mes <= numeroDeMes(op.minimo)) return;
        cambiarMes(evento.key === "PageUp" ? -1 : 1);
        var primero = panel.querySelector(".cal-dia");
        if (primero) { primero.tabIndex = 0; primero.focus(); }
      }
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape" && !panel.hidden) cerrar(true);
    });

    // composedPath se calcula al hacer el clic: sigue valiendo aunque el panel se repinte y el nodo clicado ya no esté
    document.addEventListener("click", function (evento) {
      if (!panel.hidden && evento.composedPath().indexOf(op.raiz) < 0) cerrar(false);
    });
  }

  // Cartelera: los días con funciones llevan a /cartelera?fecha=
  var raizCartelera = document.getElementById("calendario");
  var buscador = document.querySelector('form[role="search"]');
  if (raizCartelera && buscador) {
    var hoyCartelera = raizCartelera.dataset.hoy;
    montar({
      raiz: raizCartelera,
      hoy: hoyCartelera,
      elegida: raizCartelera.dataset.fecha || "",
      minimo: hoyCartelera,
      dias: raizCartelera.dataset.dias ? raizCartelera.dataset.dias.split(",") : [],
      limpiable: true,
      etiquetaDia: function (fecha, puede) {
        var numero = Number(fecha.slice(8));
        var nombre = MESES[Number(fecha.slice(5, 7)) - 1];
        return numero + " de " + nombre + (puede ? ", hay funciones" : ", sin funciones");
      },
      alElegir: function (fecha) {
        var url = new URL(buscador.action, window.location.href);
        ["q", "genero"].forEach(function (nombre) {
          var campo = buscador.elements[nombre];
          if (campo && campo.value) url.searchParams.set(nombre, campo.value);
        });
        if (fecha) url.searchParams.set("fecha", fecha);
        window.location.href = url.toString();
      }
    });
  }

  // Campos de fecha de los formularios: el botón muestra el día y el input oculto lo envía
  document.querySelectorAll("[data-campo-calendario]").forEach(function (raiz) {
    var campo = raiz.querySelector("input[data-campo-fecha]");
    var texto = raiz.querySelector(".campo-fecha-texto");
    var op = {
      raiz: raiz,
      hoy: raiz.dataset.hoy,
      elegida: campo.value,
      minimo: raiz.dataset.min || "",
      dias: null,
      limpiable: raiz.hasAttribute("data-limpiable"),
      etiquetaDia: function (fecha, puede) {
        return fechaLarga(fecha) + (puede ? "" : ", no disponible");
      }
    };
    function pintarTexto() {
      texto.textContent = campo.value ? fechaLarga(campo.value) : raiz.dataset.vacio;
    }
    op.alElegir = function (fecha) {
      campo.value = fecha;
      op.elegida = fecha;
      pintarTexto();
      campo.dispatchEvent(new Event("change", { bubbles: true }));
    };
    pintarTexto();
    montar(op);
  });
})();
