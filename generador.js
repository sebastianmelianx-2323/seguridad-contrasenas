// =====================================================================
// GENERADOR DE CONTRASEÑAS
// Usa crypto.getRandomValues(), un generador criptográficamente seguro.
// =====================================================================

const CONJUNTOS = {
  mayus: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  minus: "abcdefghijklmnopqrstuvwxyz",
  numeros: "0123456789",
  simbolos: "!@#$%^&*()-_=+[]{};:,.?/",
};
const AMBIGUOS = /[0OoIl1|]/g;

let modo = "aleatoria";
const salida = document.getElementById("generada");

// Número aleatorio seguro entre 0 y max-1, sin sesgo (descarta valores que lo producirían)
function enteroSeguro(max) {
  const limite = Math.floor(0x100000000 / max) * max;
  const arr = new Uint32Array(1);
  do { crypto.getRandomValues(arr); } while (arr[0] >= limite);
  return arr[0] % max;
}

const elegir = (texto) => texto[enteroSeguro(texto.length)];

// Mezcla Fisher-Yates con aleatoriedad segura
function mezclar(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = enteroSeguro(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function generarAleatoria() {
  const largo = +document.getElementById("largo").value;
  const evitarAmbiguos = document.getElementById("op-ambiguos").checked;

  const activos = Object.entries(CONJUNTOS)
    .filter(([clave]) => document.getElementById(`op-${clave}`).checked)
    .map(([, chars]) => (evitarAmbiguos ? chars.replace(AMBIGUOS, "") : chars));

  if (!activos.length) return "Elige al menos un tipo de carácter";

  // Garantiza al menos un carácter de cada tipo elegido, el resto al azar
  const todos = activos.join("");
  const resultado = activos.map(elegir);
  while (resultado.length < largo) resultado.push(elegir(todos));
  return mezclar(resultado).join("");
}

function generarFrase() {
  const cantidad = +document.getElementById("palabras").value;
  const separador = document.getElementById("separador").value;
  const conNumero = document.getElementById("op-numero-frase").checked;

  const palabras = Array.from({ length: cantidad }, () => {
    const p = elegir(PALABRAS);
    return p[0].toUpperCase() + p.slice(1);
  });
  if (conNumero) palabras[enteroSeguro(palabras.length)] += enteroSeguro(100);
  return palabras.join(separador);
}

function generar() {
  salida.textContent = modo === "aleatoria" ? generarAleatoria() : generarFrase();
  document.getElementById("copiado").textContent = "";
}

// ---------- Eventos ----------
document.querySelectorAll(".pestana").forEach((p) =>
  p.addEventListener("click", () => {
    modo = p.dataset.modo;
    document.querySelectorAll(".pestana").forEach((x) => {
      x.classList.toggle("activa", x === p);
      x.setAttribute("aria-selected", x === p);
    });
    document.getElementById("opciones-aleatoria").hidden = modo !== "aleatoria";
    document.getElementById("opciones-frase").hidden = modo !== "frase";
    generar();
  })
);

document.getElementById("largo").addEventListener("input", (e) => {
  document.getElementById("largo-valor").textContent = e.target.value;
  generar();
});
document.getElementById("palabras").addEventListener("input", (e) => {
  document.getElementById("palabras-valor").textContent = e.target.value;
  generar();
});
document.querySelectorAll(".opciones input[type=checkbox], #separador").forEach((el) => el.addEventListener("change", generar));
document.getElementById("regenerar").addEventListener("click", generar);

document.getElementById("copiar").addEventListener("click", async () => {
  const aviso = document.getElementById("copiado");
  try {
    await navigator.clipboard.writeText(salida.textContent);
    aviso.textContent = "✔ Copiada al portapapeles";
  } catch {
    aviso.textContent = "No se pudo copiar automáticamente: selecciónala y cópiala a mano.";
  }
});

// Doble clic en la contraseña generada: la envía al analizador
salida.addEventListener("dblclick", () => {
  inputClave.value = salida.textContent;
  inputClave.dispatchEvent(new Event("input"));
  inputClave.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.getElementById("total-palabras").textContent = PALABRAS.length;
generar();
