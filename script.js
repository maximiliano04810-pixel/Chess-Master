// =====================================
// ESTRUCTURA ÚNICA DE DATOS
// Todo el contenido variable de Chess Master está centralizado aquí.
// =====================================
const DATOS = {
  perfilInicial: {
  eloJuego: 1000,
  eloConocimiento: 1000,
  ganadas: 0,
  perdidas: 0,
  tablas: 0,
  retosCorrectos: 0,
  aperturasCompletadas: 0,
  retosRegistrados: [],
  aperturasRegistradas: []
},
  simbolos: {
  wk:"♔", wq:"♕", wr:"♖", wb:"♗", wn:"♘", wp:"♙",
  bk:"♚", bq:"♛", br:"♜", bb:"♝", bn:"♞", bp:"♟"
},
  valoresPiezas: { p:100, n:320, b:330, r:500, q:900, k:0 },
  eloComputadora: { facil:800, normal:1000, dificil:1300 },
  campeones: [
  ["Wilhelm Steinitz","Austríaco","1886–1894","Primer campeón mundial oficial."],
  ["Emanuel Lasker","Alemán","1894–1921","Mantuvo el título durante 27 años."],
  ["José Raúl Capablanca","Cubano","1921–1927","Famoso por su técnica de finales."],
  ["Alexander Alekhine","Ruso-francés","1927–1935 y 1937–1946","Gran atacante y analista."],
  ["Max Euwe","Neerlandés","1935–1937","Matemático y autor de libros de ajedrez."],
  ["Mikhail Botvinnik","Soviético","1948–1957, 1958–1960 y 1961–1963","Pionero de la preparación científica."],
  ["Vasily Smyslov","Soviético","1957–1958","Reconocido por su técnica de finales."],
  ["Mikhail Tal","Soviético","1960–1961","El Mago de Riga, famoso por sus sacrificios."],
  ["Tigran Petrosian","Soviético","1963–1969","Especialista en defensa."],
  ["Boris Spassky","Soviético","1969–1972","Jugador versátil y creativo."],
  ["Bobby Fischer","Estadounidense","1972–1975","Su victoria de 1972 marcó la historia del ajedrez."],
  ["Anatoly Karpov","Soviético / ruso","1975–1985","Destacó por su precisión posicional."],
  ["Garry Kasparov","Soviético / ruso","1985–2000","Famoso por su juego dinámico."],
  ["Vladimir Kramnik","Ruso","2000–2007","Derrotó a Kasparov en 2000."],
  ["Viswanathan Anand","Indio","2007–2013","Primer campeón mundial indio."],
  ["Magnus Carlsen","Noruego","2013–2023","Destacó por su versatilidad y técnica."],
  ["Ding Liren","Chino","2023–2024","Ganó el título mundial en 2023."],
  ["Gukesh Dommaraju","Indio","2024–actualidad","Campeón mundial clásico desde 2024."]
],
  aperturas: [
    {
      nombre: "Apertura Italiana",
      detalle: "1. e4 e5 2. Cf3 Cc6 3. Ac4. Desarrolla el alfil y apunta a f7.",
      movimientos: [{from:"e2",to:"e4"}, {from:"e7",to:"e5"}, {from:"g1",to:"f3"}, {from:"b8",to:"c6"}, {from:"f1",to:"c4"}]
    },
    {
      nombre: "Defensa Siciliana",
      detalle: "1. e4 c5. Las negras luchan por el centro desde un flanco.",
      movimientos: [{from:"e2",to:"e4"}, {from:"c7",to:"c5"}]
    },
    {
      nombre: "Apertura Española",
      detalle: "1. e4 e5 2. Cf3 Cc6 3. Ab5. Presiona al caballo que defiende e5.",
      movimientos: [{from:"e2",to:"e4"}, {from:"e7",to:"e5"}, {from:"g1",to:"f3"}, {from:"b8",to:"c6"}, {from:"f1",to:"b5"}]
    },
    {
      nombre: "Sistema Londres",
      detalle: "1. d4 d5 2. Af4. Desarrolla el alfil fuera de la cadena de peones.",
      movimientos: [{from:"d2",to:"d4"}, {from:"d7",to:"d5"}, {from:"c1",to:"f4"}]
    },
{
    nombre: "Defensa Francesa",
    detalle: "1. e4 e6 2. d4 d5. Las negras disputan el centro y preparan una estructura sólida.",
    movimientos: [
        {from:"e2",to:"e4"},
        {from:"e7",to:"e6"},
        {from:"d2",to:"d4"},
        {from:"d7",to:"d5"}
    ]
},
{
    nombre: "Defensa Caro-Kann",
    detalle: "1. e4 c6 2. d4 d5. Las negras preparan un centro sólido.",
    movimientos: [
        {from:"e2",to:"e4"},
        {from:"c7",to:"c6"},
        {from:"d2",to:"d4"},
        {from:"d7",to:"d5"}
    ]
},
{
    nombre: "Gambito de Dama",
    detalle: "1. d4 d5 2. c4. Las blancas ofrecen un peón para luchar por el centro.",
    movimientos: [
        {from:"d2",to:"d4"},
        {from:"d7",to:"d5"},
        {from:"c2",to:"c4"}
    ]
},
{
    nombre: "Apertura Escocesa",
    detalle: "1. e4 e5 2. Cf3 Cc6 3. d4. Las blancas buscan abrir el centro rápidamente.",
    movimientos: [
        {from:"e2",to:"e4"},
        {from:"e7",to:"e5"},
        {from:"g1",to:"f3"},
        {from:"b8",to:"c6"},
        {from:"d2",to:"d4"},
        {from:"e5",to:"d4"},
        {from:"f3",to:"d4"}
    ]
},
{
    nombre: "Apertura Inglesa",
    detalle: "1. c4 e5. Las blancas controlan el centro desde un flanco.",
    movimientos: [
        {from:"c2",to:"c4"},
        {from:"e7",to:"e5"}
    ]
},
{
    nombre: "Defensa India de Rey",
    detalle: "1. d4 Cf6 2. c4 g6 3. Cc3 Ag7 4. e4 d6. Las negras preparan un contraataque.",
    movimientos: [
        {from:"d2",to:"d4"},
        {from:"g8",to:"f6"},
        {from:"c2",to:"c4"},
        {from:"g7",to:"g6"},
        {from:"b1",to:"c3"},
        {from:"f8",to:"g7"},
        {from:"e2",to:"e4"},
        {from:"d7",to:"d6"}
    ]
}

  ],
  retos: [
  {
    p:"¿Qué pieza se mueve en forma de L?",
    o:["La torre","El caballo","El alfil"],
    r:1,
    e:"¡Correcto! El caballo salta en forma de L."
  },
  {
    p:"¿Cuál es el primer movimiento de la Apertura Italiana?",
    o:["1. e4","1. h4","1. a3"],
    r:0,
    e:"¡Correcto! 1. e4 controla el centro."
  },
  {
    p:"¿Qué significa jaque mate?",
    o:["Perder una torre","Atacar un peón","El rey está en jaque y no puede escapar"],
    r:2,
    e:"¡Exacto! No hay ninguna defensa legal."
  },
  {
    p:"¿Qué pieza se mueve en diagonal?",
    o:["El alfil","El caballo","El rey solamente"],
    r:0,
    e:"¡Correcto! El alfil se desplaza por diagonales."
  },
  {
    p:"¿Qué apertura comienza con 1. e4 c5?",
    o:["Apertura Italiana","Defensa Siciliana","Sistema Londres"],
    r:1,
    e:"¡Correcto! Es la Defensa Siciliana."
  }
]
};

let juego = new Chess();
let seleccion = null;
let destinos = [];
let practica = new Chess();
let seleccionPractica = null;
let destinosPractica = [];
let movimientosPractica = [];
let turnoPractica = 0;
let practicaActiva = false;
let pensando = false;
let sonido = true;
let audio = null;
let numeroApertura = 0;
let numeroReto = 0;
let puntos = 0;
let historialIA = [];
let partidaCalificada = false;

// =====================================
// PERFIL Y SISTEMA DE ELO
// =====================================

const PERFIL_KEY = "chessMasterPerfilV1";

let perfil = cargarPerfil();

function cargarPerfil() {
  try {
    const guardado = JSON.parse(localStorage.getItem(PERFIL_KEY));
    return {
      ...DATOS.perfilInicial,
      ...(guardado || {}),
      retosRegistrados: guardado?.retosRegistrados || [],
      aperturasRegistradas: guardado?.aperturasRegistradas || []
    };
  } catch (e) {
    return { ...DATOS.perfilInicial };
  }
}

function guardarPerfil() {
  localStorage.setItem(PERFIL_KEY, JSON.stringify(perfil));
}

function obtenerRango(elo) {
  if (elo < 600) return "Principiante";
  if (elo < 900) return "Aprendiz";
  if (elo < 1200) return "Intermedio";
  if (elo < 1600) return "Avanzado";
  return "Experto";
}

function actualizarPerfil() {
  const elementos = {
    eloJuego: perfil.eloJuego,
    eloConocimiento: perfil.eloConocimiento,
    rangoJuego: obtenerRango(perfil.eloJuego),
    rangoConocimiento: obtenerRango(perfil.eloConocimiento),
    partidasGanadas: perfil.ganadas,
    partidasPerdidas: perfil.perdidas,
    partidasTablas: perfil.tablas,
    retosCorrectos: perfil.retosCorrectos,
    aperturasCompletadas: perfil.aperturasCompletadas
  };

  for (const [id, valor] of Object.entries(elementos)) {
    const elemento = document.getElementById(id);
    if (elemento) elemento.textContent = valor;
  }
}

function sumarConocimiento(cantidad) {
  perfil.eloConocimiento += cantidad;
  guardarPerfil();
  actualizarPerfil();
}

function calificarPartida() {
  if (partidaCalificada || !juego.game_over()) return;

  partidaCalificada = true;

  let resultado;

  if (juego.in_checkmate()) {
    resultado = juego.turn() === "b" ? 1 : 0;
  } else {
    resultado = 0.5;
  }

  if (resultado === 1) {
    perfil.ganadas++;
  } else if (resultado === 0) {
    perfil.perdidas++;
  } else {
    perfil.tablas++;
  }

  const dificultad = document.getElementById("dificultad").value;

  const eloComputadora = DATOS.eloComputadora[dificultad];

  const esperado = 1 / (
    1 + Math.pow(10, (eloComputadora - perfil.eloJuego) / 400)
  );

  const cambio = Math.round(32 * (resultado - esperado));

  perfil.eloJuego = Math.max(100, perfil.eloJuego + cambio);

  guardarPerfil();
  actualizarPerfil();
}

// =====================================
// PIEZAS
// =====================================

// =====================================
// NAVEGACIÓN
// =====================================

function ver(id) {
  document.querySelectorAll(".pagina").forEach(p => p.hidden = true);
  document.getElementById(id).hidden = false;
document.querySelectorAll("nav button").forEach(b => {
  b.classList.toggle(
    "activo",
    b.getAttribute("onclick") === "ver('" + id + "')"
  );
});
  if (id === "juego") dibujarTablero();
  if (id === "campeones") dibujarCampeones();
  if (id === "perfil") actualizarPerfil();
}

// =====================================
// SONIDO
// =====================================

function cambiarSonido() {
  sonido = !sonido;
  document.getElementById("btnSonido").textContent =
    sonido ? "🔊 Sonido" : "🔇 Silencio";
}

function sonidoPieza(captura) {
  if (!sonido) return;

  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();

    if (audio.state === "suspended") audio.resume();

    const osc = audio.createOscillator();
    const volumen = audio.createGain();

    osc.frequency.value = captura ? 240 : 420;
    volumen.gain.value = 0.06;

    osc.connect(volumen);
    volumen.connect(audio.destination);

    osc.start();
    osc.stop(audio.currentTime + 0.09);
  } catch (e) {}
}

// =====================================
// TABLERO PRINCIPAL
// =====================================

function dibujarTablero() {
  const board = document.getElementById("board");
  if (!board) return;

  board.innerHTML = "";

  for (let fila = 0; fila < 8; fila++) {
    for (let col = 0; col < 8; col++) {
      const nombre = "abcdefgh"[col] + (8 - fila);
      const p = juego.get(nombre);

      const casilla = document.createElement("button");

      casilla.className = "square " +
        ((fila + col) % 2 === 0 ? "light" : "dark");

      if (p) {
        casilla.textContent = DATOS.simbolos[p.color + p.type];
        casilla.classList.add(
          p.color === "w" ? "white-piece" : "black-piece"
        );
      }

      if (seleccion === nombre) {
        casilla.classList.add("selected");
      }

      if (destinos.includes(nombre)) {
        casilla.classList.add("target");
        if (p) casilla.classList.add("has-piece");
      }

      casilla.onclick = () => pulsarCasilla(nombre);
      board.appendChild(casilla);
    }
  }

  const estado = document.getElementById("estado");

  if (juego.in_checkmate()) {
    estado.textContent = "¡Jaque mate! Ganan " +
      (juego.turn() === "w" ? "las negras." : "las blancas.");
  } else if (juego.in_draw()) {
    estado.textContent = "Partida tablas.";
  } else if (pensando) {
    estado.textContent = "La computadora está pensando...";
  } else {
    estado.textContent =
      (juego.turn() === "w"
        ? "Tu turno: blancas."
        : "Turno de la computadora: negras.") +
      (juego.in_check() ? " ¡Jaque!" : "");
  }

  const historial = document.getElementById("historial");

  if (historial) {
    historial.textContent = juego.history().length
      ? "Movimientos: " + juego.history().join(" ")
      : "Partida nueva";
  }

  if (juego.game_over()) {
    calificarPartida();
  }
}
function pulsarCasilla(casilla) {
  if (pensando || partidaCalificada ||
      juego.game_over() || juego.turn() !== "w") return;

  if (seleccion && destinos.includes(casilla)) {
    const piezaActual = juego.get(seleccion);
    const destino = juego.get(casilla);

    const captura = !!destino ||
      (piezaActual && piezaActual.type === "p" &&
       casilla.nombre !== seleccion[0]);

    const movimiento = juego.move({
      from: seleccion,
      to: casilla,
      promotion: "q"
    });

    if (movimiento) {
      historialIA.push(1);
      sonidoPieza(captura);
      seleccion = null;
      destinos = [];

      dibujarTablero();

      if (!juego.game_over()) moverComputadora();
      return;
    }
  }

  const p = juego.get(casilla);

  if (p && p.color === "w") {
    seleccion = casilla;
    destinos = juego.moves({
      square: casilla,
      verbose: true
    }).map(m => m.to);
  } else {
    seleccion = null;
    destinos = [];
  }

  dibujarTablero();
}

// =====================================
// INTELIGENCIA ARTIFICIAL
// =====================================

function evaluarTablero(partida) {
  const valores = DATOS.valoresPiezas;

  let valor = 0;

  for (const fila of "12345678") {
    for (const col of "abcdefgh") {
      const p = partida.get(col + fila);

      if (p) {
        valor += p.color === "b"
          ? valores[p.type]
          : -valores[p.type];
      }
    }
  }

  if (partida.in_check()) {
    valor += partida.turn() === "w" ? 35 : -35;
  }

  return valor;
}

function hacerMovimiento(partida, m) {
  return partida.move({
    from: m.from,
    to: m.to,
    promotion: m.promotion || "q"
  });
}

function elegirMovimiento() {
  const dificultad = document.getElementById("dificultad").value;
  const movimientos = juego.moves({ verbose: true });

  if (!movimientos.length) return null;

  if (dificultad === "facil") {
    return movimientos[
      Math.floor(Math.random() * movimientos.length)
    ];
  }

  if (dificultad === "normal") {
    const valores = DATOS.valoresPiezas;

    const puntuados = movimientos.map(m => {
      let valor = m.captured ? valores[m.captured] : 0;

      if (m.san.includes("+") || m.san.includes("#")) {
        valor += 60;
      }

      const copia = new Chess(juego.fen());
      hacerMovimiento(copia, m);

      valor += evaluarTablero(copia) * 0.15;

      return { movimiento: m, valor };
    });

    puntuados.sort((a, b) => b.valor - a.valor);

    const mejores = puntuados.slice(
      0,
      Math.max(1, Math.ceil(puntuados.length * 0.35))
    );

    return mejores[
      Math.floor(Math.random() * mejores.length)
    ].movimiento;
  }

  let mejor = -Infinity;
  let candidatos = [];

  for (const m of movimientos) {
    const copia = new Chess(juego.fen());
    hacerMovimiento(copia, m);

    let valor = evaluarTablero(copia);

    if (copia.in_checkmate()) {
      valor = 100000;
    } else if (copia.in_draw()) {
      valor = 0;
    } else {
      const respuestas = copia.moves({ verbose: true });
      let peorRespuesta = Infinity;

      for (const r of respuestas) {
        const siguiente = new Chess(copia.fen());
        hacerMovimiento(siguiente, r);

        let resultado = evaluarTablero(siguiente);

        if (siguiente.in_checkmate()) {
          resultado = -100000;
        } else if (siguiente.in_draw()) {
          resultado = 0;
        }

        peorRespuesta = Math.min(peorRespuesta, resultado);
      }

      if (respuestas.length) valor = peorRespuesta;
    }

    valor += Math.random() * 0.5;

    if (valor > mejor) {
      mejor = valor;
      candidatos = [m];
    } else if (Math.abs(valor - mejor) < 0.5) {
      candidatos.push(m);
    }
  }

  return candidatos[
    Math.floor(Math.random() * candidatos.length)
  ];
}

function moverComputadora() {
  if (juego.game_over() || juego.turn() !== "b" || pensando) return;

  pensando = true;
  dibujarTablero();

  setTimeout(() => {
    try {
      const movimiento = elegirMovimiento();

      if (movimiento) {
        const realizado = hacerMovimiento(juego, movimiento);

        if (realizado) {
          sonidoPieza(!!realizado.captured);
        }
      }
    } catch (e) {
      console.error("Error en el movimiento de la computadora:", e);
    }

    pensando = false;
    seleccion = null;
    destinos = [];

    dibujarTablero();
  }, 350);
}

// =====================================
// REINICIAR Y DESHACER
// =====================================

function deshacer() {
  if (pensando || partidaCalificada) return;

  if (juego.history().length) {
    juego.undo();

    if (juego.turn() === "b") {
      juego.undo();
    }

    seleccion = null;
    destinos = [];

    dibujarTablero();
  }
}

function reiniciar() {
  juego.reset();
  pensando = false;
  seleccion = null;
  destinos = [];
  historialIA = [];
  partidaCalificada = false;

  dibujarTablero();
}

// =====================================
// CAMPEONES
// =====================================

function dibujarCampeones(filtro = "") {
  const contenedor = document.getElementById("tarjetas");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  DATOS.campeones
    .filter(c => c.join(" ").toLowerCase().includes(filtro.toLowerCase()))
    .forEach(c => {
      const tarjeta = document.createElement("article");

      tarjeta.className = "card";
      tarjeta.tabIndex = 0;

      tarjeta.innerHTML = `
        <div class="card-inner">
          <div class="card-front">
            <div class="symbol">♔</div>
            <h3>${c[0]}</h3>
            <p>${c[2]}</p>
            <small>Haz clic para descubrir ↻</small>
          </div>
          <div class="card-back">
            <h3>${c[0]}</h3>
            <p><b>Nacionalidad:</b> ${c[1]}</p>
            <p><b>Reinado:</b> ${c[2]}</p>
            <p>${c[3]}</p>
          </div>
        </div>`;

      tarjeta.onclick = () => tarjeta.classList.toggle("flipped");

      tarjeta.onkeydown = e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          tarjeta.classList.toggle("flipped");
        }
      };

      contenedor.appendChild(tarjeta);
    });
}

function filtrar(texto) {
  dibujarCampeones(texto);
}

// =====================================
// APERTURAS
// =====================================

function mostrarApertura() {
  const a = DATOS.aperturas[numeroApertura];

  document.getElementById("nombreApertura").textContent = a.nombre;
  document.getElementById("detalleApertura").textContent = a.detalle;

  document.getElementById("movimientos").textContent =
    "Lección " + (numeroApertura + 1) + " de " + DATOS.aperturas.length;
}

function siguienteApertura() {
  numeroApertura = (numeroApertura + 1) % DATOS.aperturas.length;

  mostrarApertura();

  if (practicaActiva) comenzarPractica();
}

function comenzarPractica() {
  practica.reset();
  seleccionPractica = null;
  destinosPractica = [];
  turnoPractica = 0;

  movimientosPractica = DATOS.aperturas[numeroApertura].movimientos;
  practicaActiva = true;

  document.getElementById("instruccionPractica").textContent =
    "Reproduce la " + DATOS.aperturas[numeroApertura].nombre +
    ". Juegas con blancas; las negras responderán automáticamente.";

  dibujarTableroPractica();
  actualizarEstadoPractica();
}

function dibujarTableroPractica() {
  const board = document.getElementById("tableroPractica");
  if (!board) return;

  board.innerHTML = "";

  for (let fila = 0; fila < 8; fila++) {
    for (let col = 0; col < 8; col++) {
      const nombre = "abcdefgh"[col] + (8 - fila);
      const pieza = practica.get(nombre);

      const casilla = document.createElement("button");
      casilla.type = "button";

      casilla.className = "square " +
        ((fila + col) % 2 === 0 ? "light" : "dark");

      if (pieza) {
        casilla.textContent = DATOS.simbolos[pieza.color + pieza.type];

        casilla.classList.add(
          pieza.color === "w" ? "white-piece" : "black-piece"
        );
      }

      if (seleccionPractica === nombre) {
        casilla.classList.add("selected");
      }

      if (destinosPractica.includes(nombre)) {
        casilla.classList.add("target");

        if (pieza) casilla.classList.add("has-piece");
      }

      casilla.onclick = () => pulsarCasillaPractica(nombre);
      board.appendChild(casilla);
    }
  }
}
function pulsarCasilla(casilla) {
  if (pensando || partidaCalificada ||
      juego.game_over() || juego.turn() !== "w") return;

  if (seleccion && destinos.includes(casilla)) {
    const piezaActual = juego.get(seleccion);
    const destino = juego.get(casilla);

    const captura = !!destino ||
      (piezaActual && piezaActual.type === "p" &&
       casilla.nombre !== seleccion[0]);

    const movimiento = juego.move({
      from: seleccion,
      to: casilla,
      promotion: "q"
    });

    if (movimiento) {
      historialIA.push(1);
      sonidoPieza(captura);
      seleccion = null;
      destinos = [];

      dibujarTablero();

      if (!juego.game_over()) moverComputadora();
      return;
    }
  }

  const p = juego.get(casilla);

  if (p && p.color === "w") {
    seleccion = casilla;
    destinos = juego.moves({
      square: casilla,
      verbose: true
    }).map(m => m.to);
  } else {
    seleccion = null;
    destinos = [];
  }

  dibujarTablero();
}

// =====================================
// INTELIGENCIA ARTIFICIAL
// =====================================

function evaluarTablero(partida) {
  const valores = DATOS.valoresPiezas;

  let valor = 0;

  for (const fila of "12345678") {
    for (const col of "abcdefgh") {
      const p = partida.get(col + fila);

      if (p) {
        valor += p.color === "b"
          ? valores[p.type]
          : -valores[p.type];
      }
    }
  }

  if (partida.in_check()) {
    valor += partida.turn() === "w" ? 35 : -35;
  }

  return valor;
}

function hacerMovimiento(partida, m) {
  return partida.move({
    from: m.from,
    to: m.to,
    promotion: m.promotion || "q"
  });
}

function elegirMovimiento() {
  const dificultad = document.getElementById("dificultad").value;
  const movimientos = juego.moves({ verbose: true });

  if (!movimientos.length) return null;

  if (dificultad === "facil") {
    return movimientos[
      Math.floor(Math.random() * movimientos.length)
    ];
  }

  if (dificultad === "normal") {
    const valores = DATOS.valoresPiezas;

    const puntuados = movimientos.map(m => {
      let valor = m.captured ? valores[m.captured] : 0;

      if (m.san.includes("+") || m.san.includes("#")) {
        valor += 60;
      }

      const copia = new Chess(juego.fen());
      hacerMovimiento(copia, m);

      valor += evaluarTablero(copia) * 0.15;
      valor += Math.random() * 140;

      return { m, valor };
    });

    puntuados.sort((a, b) => b.valor - a.valor);
    return puntuados[0].m;
  }

  let mejor = -Infinity;
  let candidatos = [];

  for (const m of movimientos) {
    const copia = new Chess(juego.fen());
    hacerMovimiento(copia, m);

    let valor = evaluarTablero(copia);

    if (copia.game_over()) {
      valor = copia.in_checkmate() ? 100000 : 0;
    } else {
      const respuestas = copia.moves({ verbose: true });
      let peorRespuesta = Infinity;

      for (const r of respuestas) {
        const siguiente = new Chess(copia.fen());
        hacerMovimiento(siguiente, r);

        let resultado = evaluarTablero(siguiente);

        if (siguiente.in_checkmate()) {
          resultado = -100000;
        } else if (siguiente.in_draw()) {
          resultado = 0;
        }

        peorRespuesta = Math.min(peorRespuesta, resultado);
      }

      if (respuestas.length) valor = peorRespuesta;
    }

    valor += Math.random() * 0.5;

    if (valor > mejor) {
      mejor = valor;
      candidatos = [m];
    } else if (Math.abs(valor - mejor) < 0.5) {
      candidatos.push(m);
    }
  }

  return candidatos[
    Math.floor(Math.random() * candidatos.length)
  ];
}

function moverComputadora() {
  if (juego.game_over() || juego.turn() !== "b" || pensando) return;

  pensando = true;
  dibujarTablero();

  setTimeout(() => {
    try {
      const movimiento = elegirMovimiento();

      if (movimiento) {
        const realizado = hacerMovimiento(juego, movimiento);

        if (realizado) {
          sonidoPieza(!!realizado.captured);
        }
      }
    } catch (e) {
      console.error("Error en el movimiento de la computadora:", e);
    }

    pensando = false;
    seleccion = null;
    destinos = [];

    dibujarTablero();
  }, 350);
}

// =====================================
// REINICIAR Y DESHACER
// =====================================

function deshacer() {
  if (pensando || partidaCalificada) return;

  if (juego.history().length) {
    juego.undo();

    if (juego.turn() === "b") {
      juego.undo();
    }

    seleccion = null;
    destinos = [];

    dibujarTablero();
  }
}

function reiniciar() {
  juego.reset();
  pensando = false;
  seleccion = null;
  destinos = [];
  historialIA = [];
  partidaCalificada = false;

  dibujarTablero();
}

// =====================================
// CAMPEONES
// =====================================

function dibujarCampeones(filtro = "") {
  const contenedor = document.getElementById("tarjetas");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  DATOS.campeones
    .filter(c => c.join(" ").toLowerCase().includes(filtro.toLowerCase()))
    .forEach(c => {
      const tarjeta = document.createElement("article");

      tarjeta.className = "card";
      tarjeta.tabIndex = 0;

      tarjeta.innerHTML = `
        <div class="card-inner">
          <div class="card-front">
            <div class="symbol">♔</div>
            <h3>${c[0]}</h3>
            <p>${c[2]}</p>
            <small>Haz clic para descubrir ↻</small>
          </div>
          <div class="card-back">
            <h3>${c[0]}</h3>
            <p><b>Nacionalidad:</b> ${c[1]}</p>
            <p><b>Reinado:</b> ${c[2]}</p>
            <p>${c[3]}</p>
          </div>
        </div>`;

      tarjeta.onclick = () => tarjeta.classList.toggle("flipped");

      tarjeta.onkeydown = e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          tarjeta.classList.toggle("flipped");
        }
      };

      contenedor.appendChild(tarjeta);
    });
}

function filtrar(texto) {
  dibujarCampeones(texto);
}

// =====================================
// APERTURAS
// =====================================

function mostrarApertura() {
  const a = DATOS.aperturas[numeroApertura];

  document.getElementById("nombreApertura").textContent = a.nombre;
  document.getElementById("detalleApertura").textContent = a.detalle;

  document.getElementById("movimientos").textContent =
    "Lección " + (numeroApertura + 1) + " de " + DATOS.aperturas.length;
}

function siguienteApertura() {
  numeroApertura = (numeroApertura + 1) % DATOS.aperturas.length;

  mostrarApertura();

  if (practicaActiva) comenzarPractica();
}

function comenzarPractica() {
  practica.reset();
  seleccionPractica = null;
  destinosPractica = [];
  turnoPractica = 0;

  movimientosPractica = DATOS.aperturas[numeroApertura].movimientos;
  practicaActiva = true;

  document.getElementById("instruccionPractica").textContent =
    "Reproduce la " + DATOS.aperturas[numeroApertura].nombre +
    ". Juegas con blancas; las negras responderán automáticamente.";

  dibujarTableroPractica();
  actualizarEstadoPractica();
}

function dibujarTableroPractica() {
  const board = document.getElementById("tableroPractica");
  if (!board) return;

  board.innerHTML = "";

  for (let fila = 0; fila < 8; fila++) {
    for (let col = 0; col < 8; col++) {
      const nombre = "abcdefgh"[col] + (8 - fila);
      const pieza = practica.get(nombre);

      const casilla = document.createElement("button");
      casilla.type = "button";

      casilla.className = "square " +
        ((fila + col) % 2 === 0 ? "light" : "dark");

      if (pieza) {
        casilla.textContent = DATOS.simbolos[pieza.color + pieza.type];

        casilla.classList.add(
          pieza.color === "w" ? "white-piece" : "black-piece"
        );
      }

      if (seleccionPractica === nombre) {
        casilla.classList.add("selected");
      }

      if (destinosPractica.includes(nombre)) {
        casilla.classList.add("target");

        if (pieza) casilla.classList.add("has-piece");
      }

      casilla.onclick = () => pulsarCasillaPractica(nombre);
      board.appendChild(casilla);
    }
  }
}
function pulsarCasillaPractica(casilla) {
  if (!practicaActiva ||
      turnoPractica >= movimientosPractica.length) return;

  if (seleccionPractica && destinosPractica.includes(casilla)) {
    const esperado = movimientosPractica[turnoPractica];

    if (seleccionPractica === esperado.from &&
        casilla === esperado.to) {

      const realizado = practica.move({
        from: esperado.from,
        to: esperado.to,
        promotion: "q"
      });

      if (!realizado) return;

      sonidoPieza(!!realizado.captured);

      turnoPractica++;
      seleccionPractica = null;
      destinosPractica = [];

      if (turnoPractica < movimientosPractica.length &&
          practica.turn() === "b") {

        const respuesta = movimientosPractica[turnoPractica];

        const respuestaRealizada = practica.move({
          from: respuesta.from,
          to: respuesta.to,
          promotion: "q"
        });

        if (respuestaRealizada) {
          sonidoPieza(!!respuestaRealizada.captured);
          turnoPractica++;
        }
      }

      dibujarTableroPractica();
      actualizarEstadoPractica();
      return;
    }

    document.getElementById("estadoPractica").textContent =
      "Movimiento incorrecto. Prueba otro destino.";

    seleccionPractica = null;
    destinosPractica = [];

    dibujarTableroPractica();
    return;
  }

  const pieza = practica.get(casilla);

  if (pieza && pieza.color === practica.turn()) {
    seleccionPractica = casilla;

    destinosPractica = practica.moves({
      square: casilla,
      verbose: true
    }).map(m => m.to);
  } else {
    seleccionPractica = null;
    destinosPractica = [];
  }

  dibujarTableroPractica();
}

function actualizarEstadoPractica() {
  const estado = document.getElementById("estadoPractica");
  if (!estado) return;

  if (!practicaActiva) {
    estado.textContent = "Pulsa «Comenzar práctica» para iniciar.";

  } else if (turnoPractica >= movimientosPractica.length) {
    estado.textContent = "¡Excelente! Has completado esta apertura. ♟️";

    // Registrar cada apertura solamente una vez.
    if (!perfil.aperturasRegistradas.includes(numeroApertura)) {
      perfil.aperturasRegistradas.push(numeroApertura);
      perfil.aperturasCompletadas++;

      sumarConocimiento(15);
      guardarPerfil();
    }

  } else {
    const esperado = movimientosPractica[turnoPractica];

    estado.textContent =
      "Movimiento " + (turnoPractica + 1) + " de " +
      movimientosPractica.length +
      ". Selecciona " + esperado.from +
      " y luego " + esperado.to + ".";
  }
}

function reiniciarPractica() {
  comenzarPractica();
}

// =====================================
// DESAFÍOS
// =====================================

function mostrarReto() {
  const r = DATOS.retos[numeroReto];

  const pregunta = document.getElementById("pregunta");
  const contenedor = document.getElementById("opciones");
  const respuesta = document.getElementById("respuesta");

  if (!pregunta || !contenedor || !respuesta) return;

  pregunta.textContent = r.p;
  contenedor.innerHTML = "";
  respuesta.textContent = "";

  r.o.forEach((opcion, i) => {
    const boton = document.createElement("button");
    boton.textContent = opcion;

    boton.onclick = () => {
      if (boton.disabled) return;

      contenedor.querySelectorAll("button").forEach(b => {
        b.disabled = true;
      });

      if (i === r.r) {
        respuesta.textContent = r.e;
        puntos++;

        // Registrar cada reto correcto una sola vez.
        if (!perfil.retosRegistrados.includes(numeroReto)) {
          perfil.retosRegistrados.push(numeroReto);
          perfil.retosCorrectos++;

          sumarConocimiento(8);
          guardarPerfil();
        }

      } else {
        respuesta.textContent =
          "❌ Respuesta incorrecta. ¡Sigue practicando!";
      }

      const puntuacion = document.getElementById("puntuacion");

      if (puntuacion) {
        puntuacion.textContent = "Puntos: " + puntos;
      }
    };

    contenedor.appendChild(boton);
  });

  const puntuacion = document.getElementById("puntuacion");

  if (puntuacion) {
    puntuacion.textContent = "Puntos: " + puntos;
  }
}

function nuevoReto() {
  numeroReto = (numeroReto + 1) % DATOS.retos.length;
  mostrarReto();
}

// =====================================
// INICIAR CHESS MASTER
// =====================================

function iniciarPagina() {
  actualizarPerfil();

  dibujarTablero();
  dibujarCampeones();
  mostrarApertura();
  mostrarReto();
  dibujarTableroPractica();
  actualizarEstadoPractica();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarPagina);
} else {
  iniciarPagina();
}