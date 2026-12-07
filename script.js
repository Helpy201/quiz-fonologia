const preguntasSec1 = [
  { a: "come", ipaA: "/kʌm/", b: "calm", ipaB: "/kɑːm/", correcta: "a", inicio: 0, fin: 4 },
  { a: "cut", ipaA: "/kʌt/", b: "cart", ipaB: "/kɑːt/", correcta: "a", inicio: 5, fin: 9 },
  { a: "duck", ipaA: "/dʌk/", b: "dark", ipaB: "/dɑːk/", correcta: "a", inicio: 10, fin: 14 },
  { a: "hum", ipaA: "/hʌm/", b: "harm", ipaB: "/hɑːm/", correcta: "b", inicio: 14, fin: 18 },
  { a: "hut", ipaA: "/hʌt/", b: "heart", ipaB: "/hɑːt/", correcta: "b", inicio: 19, fin: 23 },
  { a: "luck", ipaA: "/lʌk/", b: "lark", ipaB: "/lɑːk/", correcta: "a", inicio: 24, fin: 28 },
  { a: "much", ipaA: "/mʌtʃ/", b: "march", ipaB: "/mɑːtʃ/", correcta: "b", inicio: 29, fin: 33 },
  { a: "putt", ipaA: "/pʌt/", b: "part", ipaB: "/pɑːt/", correcta: "b", inicio: 34, fin: 39 },
  { a: "but", ipaA: "/bʌt/", b: "bar", ipaB: "/bɑː(r)/", correcta: "a", inicio: 39, fin: 43 },
  { a: "buck", ipaA: "/bʌk/", b: "bark", ipaB: "/bɑː(r)k/", correcta: "b", inicio: 43, fin: 48 },
  { a: "cup", ipaA: "/kʌp/", b: "carp", ipaB: "/kɑː(r)p/", correcta: "a", inicio: 49, fin: 53 },
  { a: "fun", ipaA: "/fʌn/", b: "far", ipaB: "/fɑː(r)/", correcta: "b", inicio: 54, fin: 58 },
  { a: "hug", ipaA: "/hʌg/", b: "hard", ipaB: "/hɑː(r)d/", correcta: "a", inicio: 59, fin: 63 },
  { a: "puck", ipaA: "/pʌk/", b: "park", ipaB: "/pɑː(r)k/", correcta: "b", inicio: 64, fin: 68 },
  { a: "stun", ipaA: "/stʌn/", b: "star", ipaB: "/stɑː(r)/", correcta: "b", inicio: 69, fin: 73.5 }
];

const preguntasSec2 = [
  { a: "sheep", ipaA: "/ʃiːp/", b: "ship", ipaB: "/ʃɪp/", correcta: "b", inicio: 0.0, fin: 4.0 },
  { a: "seat", ipaA: "/siːt/", b: "sit", ipaB: "/sɪt/", correcta: "a", inicio: 4.0, fin: 7.2 },
  { a: "leave", ipaA: "/liːv/", b: "live", ipaB: "/lɪv/", correcta: "a", inicio: 8.0, fin: 11.1 },
  { a: "feel", ipaA: "/fiːl/", b: "fill", ipaB: "/fɪl/", correcta: "b", inicio: 11.5, fin: 14.3 },
  { a: "beat", ipaA: "/biːt/", b: "bit", ipaB: "/bɪt/", correcta: "b", inicio: 15.0, fin: 17.3 },
  { a: "reach", ipaA: "/riːtʃ/", b: "rich", ipaB: "/rɪtʃ/", correcta: "a", inicio: 18.0, fin: 21.2 },
  { a: "cheap", ipaA: "/tʃiːp/", b: "chip", ipaB: "/tʃɪp/", correcta: "a", inicio: 22.0, fin: 26.2 },
  { a: "sleep", ipaA: "/sliːp/", b: "slip", ipaB: "/slɪp/", correcta: "a", inicio: 26.6, fin: 30.2 },
  { a: "peel", ipaA: "/piːl/", b: "pill", ipaB: "/pɪl/", correcta: "b", inicio: 31.0, fin: 33.3 },
  { a: "leak", ipaA: "/liːk/", b: "lick", ipaB: "/lɪk/", correcta: "b", inicio: 34.0, fin: 40.2 },
  { a: "meal", ipaA: "/miːl/", b: "mill", ipaB: "/mɪl/", correcta: "b", inicio: 40.6, fin: 43.8 },
  { a: "heel", ipaA: "/hiːl/", b: "hill", ipaB: "/hɪl/", correcta: "a", inicio: 44.2, fin: 47.5 },
  { a: "heat", ipaA: "/hiːt/", b: "hit", ipaB: "/hɪt/", correcta: "b", inicio: 49.0, fin: 52.2 },
  { a: "green", ipaA: "/ɡriːn/", b: "grin", ipaB: "/ɡrɪn/", correcta: "a", inicio: 53.0, fin: 56.2 },
  { a: "seen", ipaA: "/siːn/", b: "sin", ipaB: "/sɪn/", correcta: "b", inicio: 57.0, fin: 61.5 }
];

const homofonosSec3 = [
  { numero: 1, palabra: "Bored", respuestas: ["board"] },
  { numero: 2, palabra: "Four", respuestas: ["for", "fore"] },
  { numero: 3, palabra: "Or", respuestas: ["ore", "oar"] },
  { numero: 4, palabra: "Saw", respuestas: ["soar", "sore"] },
  { numero: 5, palabra: "Horse", respuestas: ["hoarse"] },
  { numero: 6, palabra: "Taught", respuestas: ["taut", "tort"] },
  { numero: 7, palabra: "Ball", respuestas: ["bawl"] },
  { numero: 8, palabra: "Morning", respuestas: ["mourning"] },
  { numero: 9, palabra: "Caught", respuestas: ["court", "cot"] },
  { numero: 10, palabra: "Law", respuestas: ["lore"] },
  { numero: 11, palabra: "Pause", respuestas: ["paws"] },
  { numero: 12, palabra: "Your", respuestas: ["you're", "youre", "yore"] },
  { numero: 13, palabra: "Raw", respuestas: ["roar"] },
  { numero: 14, palabra: "Shaw", respuestas: ["shore"] },
  { numero: 15, palabra: "Floor", respuestas: ["flaw"] },
  { numero: 16, palabra: "Pour", respuestas: ["pore", "poor"] }
];

const preguntasSec4 = [
  { a: "fool", ipaA: "/fuːl/", b: "full", ipaB: "/fʊl/", correcta: "a", audio: "1.ogg" },
  { a: "pool", ipaA: "/puːl/", b: "pull", ipaB: "/pʊl/", correcta: "b", audio: "2.ogg" },
  { a: "Luke", ipaA: "/luːk/", b: "look", ipaB: "/lʊk/", correcta: "b", audio: "3.ogg" },
  { a: "cooed", ipaA: "/kuːd/", b: "could", ipaB: "/kʊd/", correcta: "a", audio: "4.ogg" },
  { a: "kook", ipaA: "/kuːk/", b: "cook", ipaB: "/kʊk/", correcta: "b", audio: "5.ogg" },
  { a: "who'd", ipaA: "/huːd/", b: "hood", ipaB: "/hʊd/", correcta: "a", audio: "6.ogg" },
  { a: "shoed", ipaA: "/ʃuːd/", b: "should", ipaB: "/ʃʊd/", correcta: "b", audio: "7.ogg" },
  { a: "stewed", ipaA: "/stuːd/", b: "stood", ipaB: "/stʊd/", correcta: "a", audio: "8.ogg" },
  { a: "wooed", ipaA: "/wuːd/", b: "wood", ipaB: "/wʊd/", correcta: "b", audio: "9.ogg" },
  { a: "suit", ipaA: "/suːt/", b: "soot", ipaB: "/sʊt/", correcta: "a", audio: "10.ogg" }
];

document.addEventListener("DOMContentLoaded", function () {
  function armarSeccion(cfg) {
    const banco = cfg.preguntas;
    const audioEl = document.getElementById(cfg.ids.reproductor);
    const progEl = document.getElementById(cfg.ids.textoProgreso);
    const btnPlay = document.getElementById(cfg.ids.btnReproducir);
    const btnA = document.getElementById(cfg.ids.btnOpcionA);
    const btnB = document.getElementById(cfg.ids.btnOpcionB);
    const txtA = document.getElementById(cfg.ids.palabraA);
    const ipaAEl = document.getElementById(cfg.ids.ipaA);
    const txtB = document.getElementById(cfg.ids.palabraB);
    const ipaBEl = document.getElementById(cfg.ids.ipaB);
    const msgEl = document.getElementById(cfg.ids.mensajeResultado);
    const btnNext = document.getElementById(cfg.ids.btnSiguiente);
    const quizBox = document.getElementById(cfg.ids.zonaQuiz);
    const endBox = document.getElementById(cfg.ids.zonaFinal);
    const scoreEl = document.getElementById(cfg.ids.puntajeFinal);
    const tableBody = document.getElementById(cfg.ids.tablaResultados);
    const btnReset = document.getElementById(cfg.ids.btnReiniciar);

    if (!audioEl || !btnPlay || !btnA || !btnB) return null;

    let pos = 0;
    let puntos = 0;
    let listo = false;
    let registro = [];
    let topeSeg = null;

    audioEl.addEventListener("timeupdate", function () {
      if (topeSeg !== null && audioEl.currentTime >= topeSeg) {
        audioEl.pause();
        topeSeg = null;
      }
    });

    function parar() {
      topeSeg = null;
      audioEl.pause();
    }

    function mostrarItem() {
      const item = banco[pos];
      listo = false;
      topeSeg = null;

      if (progEl) progEl.textContent = "Pregunta " + (pos + 1) + " de " + banco.length;
      if (txtA) txtA.textContent = item.a;
      if (ipaAEl) ipaAEl.textContent = item.ipaA;
      if (txtB) txtB.textContent = item.b;
      if (ipaBEl) ipaBEl.textContent = item.ipaB;

      btnA.className = "btn-opcion";
      btnB.className = "btn-opcion";
      btnA.disabled = false;
      btnB.disabled = false;

      if (msgEl) msgEl.textContent = "";
      if (btnNext) btnNext.classList.add("oculto");
    }

    function tocarTramo() {
      if (cfg.antesDeTocar) cfg.antesDeTocar();
      const item = banco[pos];
      topeSeg = null;

      const arrancar = function () {
        try {
          audioEl.currentTime = item.inicio;
        } catch (e) {}
        topeSeg = item.fin;
        audioEl.play().catch(function () {
          alert("No se pudo abrir " + cfg.archivo);
        });
      };

      if (audioEl.readyState >= 1) {
        arrancar();
      } else {
        audioEl.addEventListener("loadedmetadata", arrancar, { once: true });
        audioEl.load();
      }
    }

    function elegir(opc) {
      if (listo) return;
      listo = true;

      const item = banco[pos];
      btnA.disabled = true;
      btnB.disabled = true;

      const ok = opc === item.correcta;
      if (ok) {
        puntos++;
        if (msgEl) msgEl.textContent = "Correcto.";
      } else {
        const buena = item.correcta === "a" ? item.a : item.b;
        if (msgEl) msgEl.textContent = "Incorrecto. La respuesta correcta es: " + buena;
      }

      if (item.correcta === "a") {
        btnA.classList.add("correcta");
        if (!ok) btnB.classList.add("incorrecta");
      } else {
        btnB.classList.add("correcta");
        if (!ok) btnA.classList.add("incorrecta");
      }

      registro.push({
        num: pos + 1,
        par: item.a + " / " + item.b,
        correcta: item.correcta === "a" ? item.a : item.b,
        elegida: opc === "a" ? item.a : item.b,
        ok: ok
      });

      if (btnNext) btnNext.classList.remove("oculto");
    }

    function verCierre() {
      if (quizBox) quizBox.classList.add("oculto");
      if (endBox) endBox.classList.remove("oculto");
      if (scoreEl) scoreEl.textContent = "Obtuviste " + puntos + " de " + banco.length + " aciertos.";

      if (tableBody) {
        tableBody.innerHTML = "";
        for (let i = 0; i < registro.length; i++) {
          const tr = document.createElement("tr");
          tr.innerHTML =
            "<td>" + registro[i].num + "</td>" +
            "<td>" + registro[i].par + "</td>" +
            "<td>" + registro[i].correcta + "</td>" +
            "<td>" + registro[i].elegida + (registro[i].ok ? " (Bien)" : " (Mal)") + "</td>";
          tableBody.appendChild(tr);
        }
      }
    }

    btnPlay.addEventListener("click", tocarTramo);
    btnA.addEventListener("click", function () { elegir("a"); });
    btnB.addEventListener("click", function () { elegir("b"); });

    if (btnNext) {
      btnNext.addEventListener("click", function () {
        parar();
        pos++;
        if (pos < banco.length) {
          mostrarItem();
        } else {
          verCierre();
        }
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", function () {
        parar();
        pos = 0;
        puntos = 0;
        registro = [];
        if (endBox) endBox.classList.add("oculto");
        if (quizBox) quizBox.classList.remove("oculto");
        mostrarItem();
      });
    }

    mostrarItem();
    return { parar: parar };
  }

  let ctrl1 = null;
  let ctrl2 = null;

  const prog4 = document.getElementById("textoProgreso4");
  const play4 = document.getElementById("btnReproducir4");
  const optA4 = document.getElementById("btnOpcionA4");
  const optB4 = document.getElementById("btnOpcionB4");
  const wordA4 = document.getElementById("palabraA4");
  const phonA4 = document.getElementById("ipaA4");
  const wordB4 = document.getElementById("palabraB4");
  const phonB4 = document.getElementById("ipaB4");
  const resMsg4 = document.getElementById("mensajeResultado4");
  const next4 = document.getElementById("btnSiguiente4");
  const box4 = document.getElementById("zonaQuiz4");
  const final4 = document.getElementById("zonaFinal4");
  const score4 = document.getElementById("puntajeFinal4");
  const rows4 = document.getElementById("tablaResultados4");
  const reset4 = document.getElementById("btnReiniciar4");

  const snd4 = new Audio();
  let idx4 = 0;
  let hits4 = 0;
  let answered4 = false;
  let hist4 = [];

  function parar4() {
    snd4.pause();
    snd4.currentTime = 0;
  }

  function cargar4() {
    const actual = preguntasSec4[idx4];
    answered4 = false;

    if (prog4) prog4.textContent = "Pregunta " + (idx4 + 1) + " de " + preguntasSec4.length;
    if (wordA4) wordA4.textContent = actual.a;
    if (phonA4) phonA4.textContent = actual.ipaA;
    if (wordB4) wordB4.textContent = actual.b;
    if (phonB4) phonB4.textContent = actual.ipaB;

    if (optA4) {
      optA4.className = "btn-opcion";
      optA4.disabled = false;
    }
    if (optB4) {
      optB4.className = "btn-opcion";
      optB4.disabled = false;
    }
    if (resMsg4) resMsg4.textContent = "";
    if (next4) next4.classList.add("oculto");

    snd4.src = actual.audio;
    snd4.load();
  }

  function tocar4() {
    if (ctrl1) ctrl1.parar();
    if (ctrl2) ctrl2.parar();
    const actual = preguntasSec4[idx4];
    snd4.src = actual.audio;
    snd4.currentTime = 0;
    snd4.play().catch(function () {
      alert("No se pudo abrir " + actual.audio);
    });
  }

  function marcar4(sel) {
    if (answered4) return;
    answered4 = true;

    const actual = preguntasSec4[idx4];
    if (optA4) optA4.disabled = true;
    if (optB4) optB4.disabled = true;

    const bien = sel === actual.correcta;
    if (bien) {
      hits4++;
      if (resMsg4) resMsg4.textContent = "Correcto.";
    } else {
      const correctaPal = actual.correcta === "a" ? actual.a : actual.b;
      if (resMsg4) resMsg4.textContent = "Incorrecto. La respuesta correcta es: " + correctaPal;
    }

    if (actual.correcta === "a") {
      if (optA4) optA4.classList.add("correcta");
      if (!bien && optB4) optB4.classList.add("incorrecta");
    } else {
      if (optB4) optB4.classList.add("correcta");
      if (!bien && optA4) optA4.classList.add("incorrecta");
    }

    hist4.push({
      n: idx4 + 1,
      par: actual.a + " / " + actual.b,
      correcta: actual.correcta === "a" ? actual.a : actual.b,
      elegida: sel === "a" ? actual.a : actual.b,
      bien: bien
    });

    if (next4) next4.classList.remove("oculto");
  }

  function cerrar4() {
    if (box4) box4.classList.add("oculto");
    if (final4) final4.classList.remove("oculto");
    if (score4) score4.textContent = "Obtuviste " + hits4 + " de " + preguntasSec4.length + " aciertos.";

    if (rows4) {
      rows4.innerHTML = "";
      for (let i = 0; i < hist4.length; i++) {
        const tr = document.createElement("tr");
        tr.innerHTML =
          "<td>" + hist4[i].n + "</td>" +
          "<td>" + hist4[i].par + "</td>" +
          "<td>" + hist4[i].correcta + "</td>" +
          "<td>" + hist4[i].elegida + (hist4[i].bien ? " (Bien)" : " (Mal)") + "</td>";
        rows4.appendChild(tr);
      }
    }
  }

  if (play4 && optA4 && optB4) {
    play4.addEventListener("click", tocar4);
    optA4.addEventListener("click", function () { marcar4("a"); });
    optB4.addEventListener("click", function () { marcar4("b"); });

    if (next4) {
      next4.addEventListener("click", function () {
        parar4();
        idx4++;
        if (idx4 < preguntasSec4.length) {
          cargar4();
        } else {
          cerrar4();
        }
      });
    }

    if (reset4) {
      reset4.addEventListener("click", function () {
        parar4();
        idx4 = 0;
        hits4 = 0;
        hist4 = [];
        if (final4) final4.classList.add("oculto");
        if (box4) box4.classList.remove("oculto");
        cargar4();
      });
    }

    cargar4();
  }

  ctrl1 = armarSeccion({
    preguntas: preguntasSec1,
    archivo: "audioesme.mp3",
    antesDeTocar: function () {
      if (ctrl2) ctrl2.parar();
      parar4();
    },
    ids: {
      reproductor: "reproductor",
      textoProgreso: "textoProgreso",
      btnReproducir: "btnReproducir",
      btnOpcionA: "btnOpcionA",
      btnOpcionB: "btnOpcionB",
      palabraA: "palabraA",
      ipaA: "ipaA",
      palabraB: "palabraB",
      ipaB: "ipaB",
      mensajeResultado: "mensajeResultado",
      btnSiguiente: "btnSiguiente",
      zonaQuiz: "zonaQuiz",
      zonaFinal: "zonaFinal",
      puntajeFinal: "puntajeFinal",
      tablaResultados: "tablaResultados",
      btnReiniciar: "btnReiniciar"
    }
  });

  ctrl2 = armarSeccion({
    preguntas: preguntasSec2,
    archivo: "joanaaudio.mp3",
    antesDeTocar: function () {
      if (ctrl1) ctrl1.parar();
      parar4();
    },
    ids: {
      reproductor: "reproductor2",
      textoProgreso: "textoProgreso2",
      btnReproducir: "btnReproducir2",
      btnOpcionA: "btnOpcionA2",
      btnOpcionB: "btnOpcionB2",
      palabraA: "palabraA2",
      ipaA: "ipaA2",
      palabraB: "palabraB2",
      ipaB: "ipaB2",
      mensajeResultado: "mensajeResultado2",
      btnSiguiente: "btnSiguiente2",
      zonaQuiz: "zonaQuiz2",
      zonaFinal: "zonaFinal2",
      puntajeFinal: "puntajeFinal2",
      tablaResultados: "tablaResultados2",
      btnReiniciar: "btnReiniciar2"
    }
  });

  const lista3 = document.getElementById("listaHomofonos");
  const btnCal3 = document.getElementById("btnCalificarSec3");
  const btnLim3 = document.getElementById("btnReiniciarSec3");
  const msg3 = document.getElementById("mensajeSec3");

  function limpiarCad(str) {
    return str.toLowerCase().trim().replace(/\s+/g, " ");
  }

  function pintar3() {
    if (!lista3) return;
    lista3.innerHTML = "";

    for (let i = 0; i < homofonosSec3.length; i++) {
      const fila = document.createElement("div");
      fila.className = "fila-homofono";

      const lbl = document.createElement("label");
      lbl.htmlFor = "inputHomofono" + i;
      lbl.className = "etiqueta-homofono";
      lbl.textContent = homofonosSec3[i].numero + "- " + homofonosSec3[i].palabra;

      const inp = document.createElement("input");
      inp.type = "text";
      inp.id = "inputHomofono" + i;
      inp.className = "input-homofono";
      inp.placeholder = "Escribe aquí...";
      inp.autocomplete = "off";

      const span = document.createElement("span");
      span.id = "retroHomofono" + i;
      span.className = "retro-homofono";

      fila.appendChild(lbl);
      fila.appendChild(inp);
      fila.appendChild(span);
      lista3.appendChild(fila);
    }
  }

  function revisar3() {
    let bien3 = 0;

    for (let i = 0; i < homofonosSec3.length; i++) {
      const inp = document.getElementById("inputHomofono" + i);
      const span = document.getElementById("retroHomofono" + i);
      if (!inp || !span) continue;

      const val = limpiarCad(inp.value);
      const valido = homofonosSec3[i].respuestas.includes(val);

      inp.classList.remove("input-correcto", "input-incorrecto");
      if (valido) {
        bien3++;
        inp.classList.add("input-correcto");
        span.textContent = "Correcto (" + homofonosSec3[i].respuestas[0] + ")";
      } else {
        inp.classList.add("input-incorrecto");
        span.textContent = "Sugerido: " + homofonosSec3[i].respuestas.join(" / ");
      }
    }

    if (msg3) {
      msg3.textContent = "Obtuviste " + bien3 + " de " + homofonosSec3.length + " homófonos correctos.";
    }
  }

  function borrar3() {
    for (let i = 0; i < homofonosSec3.length; i++) {
      const inp = document.getElementById("inputHomofono" + i);
      const span = document.getElementById("retroHomofono" + i);
      if (inp) {
        inp.value = "";
        inp.classList.remove("input-correcto", "input-incorrecto");
      }
      if (span) span.textContent = "";
    }
    if (msg3) msg3.textContent = "";
  }

  pintar3();

  if (btnCal3) btnCal3.addEventListener("click", revisar3);
  if (btnLim3) btnLim3.addEventListener("click", borrar3);

  const s1 = document.getElementById("seccion1");
  const s2 = document.getElementById("seccion2");
  const s3 = document.getElementById("seccion3");
  const s4 = document.getElementById("seccion4");
  const b1 = document.getElementById("btnIrSeccion1");
  const b2 = document.getElementById("btnIrSeccion2");
  const b3 = document.getElementById("btnIrSeccion3");
  const b4 = document.getElementById("btnIrSeccion4");

  function irA(secMostrar) {
    if (ctrl1) ctrl1.parar();
    if (ctrl2) ctrl2.parar();
    parar4();
    if (s1) s1.classList.add("oculto");
    if (s2) s2.classList.add("oculto");
    if (s3) s3.classList.add("oculto");
    if (s4) s4.classList.add("oculto");
    if (secMostrar) secMostrar.classList.remove("oculto");
  }

  if (b1 && s1) b1.addEventListener("click", function () { irA(s1); });
  if (b2 && s2) b2.addEventListener("click", function () { irA(s2); });
  if (b3 && s3) b3.addEventListener("click", function () { irA(s3); });
  if (b4 && s4) b4.addEventListener("click", function () { irA(s4); });
});