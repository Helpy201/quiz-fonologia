const preguntas = [
  { a: "come", ipaA: "/kʌm/", b: "calm", ipaB: "/kɑːm/", correcta: "a", inicio: 0, fin: 4 },
  { a: "cut", ipaA: "/kʌt/", b: "cart", ipaB: "/kɑːt/", correcta: "a", inicio: 5, fin: 9 },
  { a: "duck", ipaA: "/dʌk/", b: "dark", ipaB: "/dɑːk/", correcta: "a", inicio: 10, fin: 14 },
  { a: "hum", ipaA: "/hʌm/", b: "harm", ipaB: "/hɑːm/", correcta: "b", inicio: 14, fin: 18 },
  { a: "hut", ipaA: "/hʌt/", b: "heart", ipaB: "/hɑːt/", correcta: "b", inicio: 19, fin: 23 },
  { a: "luck", ipaA: "/lʌk/", b: "lark", ipaB: "/lɑːk/", correcta: "a", inicio: 24, fin: 28 },
  { a: "much", ipaA: "/mʌtʃ/", b: "march", ipaB: "/mɑːtʃ/", correcta: "b", inicio: 29, fin: 33 },
  { a: "putt", ipaA: "/pʌt/", b: "part", ipaB: "/pɑːt/", correcta: "b", inicio: 34, fin: 39 },
  { a: "but", ipaA: "/bʌt/", b: "bar", ipaB: "/bɑː(r)/", correcta: "b", inicio: 39, fin: 43 },
  { a: "buck", ipaA: "/bʌk/", b: "bark", ipaB: "/bɑː(r)k/", correcta: "b", inicio: 43, fin: 48 },
  { a: "cup", ipaA: "/kʌp/", b: "carp", ipaB: "/kɑː(r)p/", correcta: "a", inicio: 49, fin: 53 },
  { a: "fun", ipaA: "/fʌn/", b: "far", ipaB: "/fɑː(r)/", correcta: "b", inicio: 54, fin: 58 },
  { a: "hug", ipaA: "/hʌg/", b: "hard", ipaB: "/hɑː(r)d/", correcta: "a", inicio: 59, fin: 63 },
  { a: "puck", ipaA: "/pʌk/", b: "park", ipaB: "/pɑː(r)k/", correcta: "b", inicio: 64, fin: 68 },
  { a: "stun", ipaA: "/stʌn/", b: "star", ipaB: "/stɑː(r)/", correcta: "b", inicio: 69, fin: 73.5 }
];

let indice = 0;
let aciertos = 0;
let respondido = false;
let historial = [];
let limiteFinActual = null;

document.addEventListener("DOMContentLoaded", function () {
  const reproductor = document.getElementById("reproductor");
  const textoProgreso = document.getElementById("textoProgreso");
  const btnReproducir = document.getElementById("btnReproducir");
  const btnOpcionA = document.getElementById("btnOpcionA");
  const btnOpcionB = document.getElementById("btnOpcionB");
  const palabraA = document.getElementById("palabraA");
  const ipaA = document.getElementById("ipaA");
  const palabraB = document.getElementById("palabraB");
  const ipaB = document.getElementById("ipaB");
  const mensajeResultado = document.getElementById("mensajeResultado");
  const btnSiguiente = document.getElementById("btnSiguiente");
  const zonaQuiz = document.getElementById("zonaQuiz");
  const zonaFinal = document.getElementById("zonaFinal");
  const puntajeFinal = document.getElementById("puntajeFinal");
  const tablaResultados = document.getElementById("tablaResultados");
  const btnReiniciar = document.getElementById("btnReiniciar");

  if (!reproductor || !btnReproducir || !btnOpcionA || !btnOpcionB) {
    console.error("Faltan elementos en proyecto.html. Revisa los IDs.");
    return;
  }

  reproductor.addEventListener("timeupdate", function () {
    if (limiteFinActual !== null && reproductor.currentTime >= limiteFinActual) {
      reproductor.pause();
      limiteFinActual = null;
    }
  });

  function cargarPregunta() {
    const actual = preguntas[indice];
    respondido = false;
    limiteFinActual = null;

    textoProgreso.textContent = "Pregunta " + (indice + 1) + " de " + preguntas.length;
    palabraA.textContent = actual.a;
    ipaA.textContent = actual.ipaA;
    palabraB.textContent = actual.b;
    ipaB.textContent = actual.ipaB;

    btnOpcionA.className = "btn-opcion";
    btnOpcionB.className = "btn-opcion";
    btnOpcionA.disabled = false;
    btnOpcionB.disabled = false;

    mensajeResultado.textContent = "";
    btnSiguiente.classList.add("oculto");
  }

  function reproducirSegmento() {
    const actual = preguntas[indice];
    limiteFinActual = null;

    const iniciarDesde = function () {
      try {
        reproductor.currentTime = actual.inicio;
      } catch (err) {}
      limiteFinActual = actual.fin;
      reproductor.play().catch(function () {
        alert("No se pudo reproducir 'audioesme.mp3'. Revisa que esté en la misma carpeta que proyecto.html.");
      });
    };

    if (reproductor.readyState >= 1) {
      iniciarDesde();
    } else {
      reproductor.addEventListener("loadedmetadata", iniciarDesde, { once: true });
      reproductor.load();
    }
  }

  function verificarRespuesta(eleccion) {
    if (respondido) return;
    respondido = true;

    const actual = preguntas[indice];
    btnOpcionA.disabled = true;
    btnOpcionB.disabled = true;

    const esCorrecta = (eleccion === actual.correcta);
    if (esCorrecta) {
      aciertos++;
      mensajeResultado.textContent = "Correcto.";
    } else {
      const palabraOk = actual.correcta === "a" ? actual.a : actual.b;
      mensajeResultado.textContent = "Incorrecto. La respuesta correcta es: " + palabraOk;
    }

    if (actual.correcta === "a") {
      btnOpcionA.classList.add("correcta");
      if (!esCorrecta) btnOpcionB.classList.add("incorrecta");
    } else {
      btnOpcionB.classList.add("correcta");
      if (!esCorrecta) btnOpcionA.classList.add("incorrecta");
    }

    historial.push({
      numero: indice + 1,
      par: actual.a + " / " + actual.b,
      correcta: actual.correcta === "a" ? actual.a : actual.b,
      elegida: eleccion === "a" ? actual.a : actual.b,
      bien: esCorrecta
    });

    btnSiguiente.classList.remove("oculto");
  }

  function mostrarResultados() {
    zonaQuiz.classList.add("oculto");
    zonaFinal.classList.remove("oculto");
    puntajeFinal.textContent = "Obtuviste " + aciertos + " de " + preguntas.length + " aciertos.";

    tablaResultados.innerHTML = "";
    for (let i = 0; i < historial.length; i++) {
      const fila = document.createElement("tr");
      fila.innerHTML =
        "<td>" + historial[i].numero + "</td>" +
        "<td>" + historial[i].par + "</td>" +
        "<td>" + historial[i].correcta + "</td>" +
        "<td>" + historial[i].elegida + (historial[i].bien ? " (Bien)" : " (Mal)") + "</td>";
      tablaResultados.appendChild(fila);
    }
  }

  btnReproducir.addEventListener("click", reproducirSegmento);
  btnOpcionA.addEventListener("click", function () { verificarRespuesta("a"); });
  btnOpcionB.addEventListener("click", function () { verificarRespuesta("b"); });

  btnSiguiente.addEventListener("click", function () {
    limiteFinActual = null;
    reproductor.pause();
    indice++;
    if (indice < preguntas.length) {
      cargarPregunta();
    } else {
      mostrarResultados();
    }
  });

  btnReiniciar.addEventListener("click", function () {
    indice = 0;
    aciertos = 0;
    historial = [];
    zonaFinal.classList.add("oculto");
    zonaQuiz.classList.remove("oculto");
    cargarPregunta();
  });

  cargarPregunta();
});