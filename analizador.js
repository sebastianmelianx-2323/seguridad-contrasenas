// =====================================================================
// ANALIZADOR DE CONTRASEÑAS
// Estima la entropía (en bits) según los tipos de caracteres usados y
// la penaliza cuando detecta patrones predecibles.
// =====================================================================

const INTENTOS_POR_SEGUNDO = 1e10;

const inputClave = document.getElementById("clave");
const btnVer = document.getElementById("ver");

// ---------- Detectores de patrones ----------

// Busca secuencias como "abcd", "4321" o "qwer" de 4+ caracteres
function tieneSecuencia(texto) {
  const t = texto.toLowerCase();
  const fuentes = ["abcdefghijklmnñopqrstuvwxyz", "0123456789", ...FILAS_TECLADO];
  for (const fuente of fuentes) {
    for (const dir of [fuente, [...fuente].reverse().join("")]) {
      for (let i = 0; i + 4 <= dir.length; i++) {
        if (t.includes(dir.slice(i, i + 4))) return dir.slice(i, i + 4);
      }
    }
  }
  return null;
}

// Reemplaza sustituciones típicas ("p@ssw0rd" → "password")
function quitarLeet(texto) {
  const mapa = { "@": "a", "4": "a", "3": "e", "1": "i", "!": "i", "0": "o", "$": "s", "5": "s", "7": "t" };
  return texto.toLowerCase().replace(/[@43!1057$]/g, (c) => mapa[c] ?? c);
}

function analizarPatrones(clave) {
  const problemas = [];
  const base = clave.toLowerCase();

  if (CONTRASENAS_COMUNES.has(clave) || CONTRASENAS_COMUNES.has(base) || CONTRASENAS_COMUNES.has(quitarLeet(clave))) {
    problemas.push({ texto: "Está en las listas de contraseñas más usadas. Es lo primero que prueba un atacante.", penal: 1 });
  }
  const sec = tieneSecuencia(clave);
  if (sec) problemas.push({ texto: `Contiene una secuencia predecible: "${sec}".`, penal: 0.25 });
  if (/(.)\1{2,}/.test(clave)) problemas.push({ texto: "Repite el mismo carácter 3 o más veces seguidas.", penal: 0.2 });
  if (/(19[5-9]\d|20[0-3]\d)/.test(clave)) problemas.push({ texto: "Parece incluir un año. Las fechas son fáciles de adivinar.", penal: 0.15 });
  if (/^[A-Z][a-z]+\d+[!.?]?$/.test(clave)) problemas.push({ texto: 'Sigue el patrón típico "Palabra + números" (ej. Gato2024!).', penal: 0.25 });
  if (quitarLeet(clave) !== base && CONTRASENAS_COMUNES.has(quitarLeet(clave))) {
    problemas.push({ texto: "Cambiar letras por símbolos (a→@, o→0) no engaña a las herramientas de ataque.", penal: 0 });
  }
  return problemas;
}

// ---------- Cálculo de entropía ----------
function calcular(clave) {
  const tipos = {
    minusculas: /[a-zñ]/.test(clave),
    mayusculas: /[A-ZÑ]/.test(clave),
    numeros: /\d/.test(clave),
    simbolos: /[^a-zA-ZñÑ\d]/.test(clave),
  };
  const alfabeto = (tipos.minusculas ? 27 : 0) + (tipos.mayusculas ? 27 : 0) + (tipos.numeros ? 10 : 0) + (tipos.simbolos ? 33 : 0);
  let bits = clave.length * Math.log2(alfabeto || 1);

  const problemas = analizarPatrones(clave);
  // Cada problema reduce la entropía en un porcentaje; si es común, queda casi en 0
  const factor = problemas.reduce((f, p) => f * (1 - p.penal), 1);
  bits = Math.max(problemas.some((p) => p.penal === 1) ? 4 : 0, bits * factor);

  return { bits, tipos, problemas };
}

// ---------- Formatos legibles ----------
function tiempoLegible(segundos) {
  if (segundos < 1) return "instantáneo";
  const unidades = [
    ["siglos", 3.15e9], ["años", 3.15e7], ["días", 86400], ["horas", 3600], ["minutos", 60], ["segundos", 1],
  ];
  for (const [nombre, valor] of unidades) {
    if (segundos >= valor) {
      const n = segundos / valor;
      if (nombre === "siglos" && n > 1e6) return "más que la edad del universo";
      return `${n >= 100 ? Math.round(n).toLocaleString("es-CL") : n.toFixed(1).replace(".", ",")} ${nombre}`;
    }
  }
}

function combinacionesLegibles(bits) {
  const exp = bits * Math.log10(2);
  return exp < 6 ? Math.round(2 ** bits).toLocaleString("es-CL") : `≈ 10^${Math.round(exp)}`;
}

const NIVELES = [
  { min: 0,   texto: "Muy débil",  color: "#ef4444" },
  { min: 28,  texto: "Débil",      color: "#f97316" },
  { min: 45,  texto: "Aceptable",  color: "#eab308" },
  { min: 60,  texto: "Fuerte",     color: "#22c55e" },
  { min: 80,  texto: "Muy fuerte", color: "#10b981" },
];

// ---------- Pintar resultados ----------
function pintar() {
  const clave = inputClave.value;
  const barra = document.getElementById("barra");
  const nivel = document.getElementById("nivel");
  const checklist = document.getElementById("checklist");
  const listaProblemas = document.getElementById("problemas");

  if (!clave) {
    barra.style.width = "0";
    nivel.textContent = "Esperando una contraseña…";
    nivel.style.color = "";
    ["entropia", "tiempo", "combinaciones"].forEach((id) => (document.getElementById(id).textContent = "–"));
    checklist.innerHTML = "";
    listaProblemas.innerHTML = '<li class="neutro">Nada que revisar todavía.</li>';
    return;
  }

  const { bits, tipos, problemas } = calcular(clave);
  const n = [...NIVELES].reverse().find((x) => bits >= x.min);

  barra.style.width = `${Math.min(100, (bits / 100) * 100)}%`;
  barra.style.background = n.color;
  nivel.textContent = n.texto;
  nivel.style.color = n.color;

  document.getElementById("entropia").textContent = `${bits.toFixed(0)} bits`;
  // En promedio se encuentra a la mitad de las combinaciones
  document.getElementById("tiempo").textContent = tiempoLegible(2 ** bits / 2 / INTENTOS_POR_SEGUNDO);
  document.getElementById("combinaciones").textContent = combinacionesLegibles(bits);

  const reglas = [
    [clave.length >= 14, `Largo de 14 o más caracteres (tiene ${clave.length})`],
    [tipos.minusculas, "Minúsculas"],
    [tipos.mayusculas, "Mayúsculas"],
    [tipos.numeros, "Números"],
    [tipos.simbolos, "Símbolos"],
  ];
  checklist.innerHTML = reglas.map(([ok, txt]) => `<li class="${ok ? "ok" : "no"}">${ok ? "✔" : "✘"} ${txt}</li>`).join("");

  listaProblemas.innerHTML = problemas.length
    ? problemas.map((p) => `<li>⚠ ${p.texto}</li>`).join("")
    : '<li class="ok">✔ No se detectaron patrones predecibles.</li>';

  document.getElementById("resultado-filtracion").textContent = "";
}

inputClave.addEventListener("input", pintar);

btnVer.addEventListener("click", () => {
  const oculta = inputClave.type === "password";
  inputClave.type = oculta ? "text" : "password";
  btnVer.setAttribute("aria-label", oculta ? "Ocultar contraseña" : "Mostrar contraseña");
  btnVer.textContent = oculta ? "🙈" : "👁";
});

// ---------- Revisión de filtraciones con k-anonimato ----------
async function sha1Hex(texto) {
  const buffer = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(texto));
  return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}

document.getElementById("revisar-filtracion").addEventListener("click", async () => {
  const salida = document.getElementById("resultado-filtracion");
  const clave = inputClave.value;
  if (!clave) { salida.textContent = "Primero escribe una contraseña arriba."; return; }

  salida.textContent = "Consultando…";
  try {
    const hash = await sha1Hex(clave);
    const prefijo = hash.slice(0, 5);
    const sufijo = hash.slice(5);
    const respuesta = await fetch(`https://api.pwnedpasswords.com/range/${prefijo}`, { headers: { "Add-Padding": "true" } });
    if (!respuesta.ok) throw new Error(respuesta.status);
    const texto = await respuesta.text();
    const linea = texto.split("\n").find((l) => l.startsWith(sufijo));
    const veces = linea ? parseInt(linea.split(":")[1], 10) : 0;

    salida.className = veces ? "alerta" : "ok";
    salida.textContent = veces
      ? `⚠ Apareció ${veces.toLocaleString("es-CL")} veces en filtraciones. No la uses.`
      : "✔ No aparece en las filtraciones conocidas. (Esto no garantiza que sea segura).";
  } catch {
    salida.className = "";
    salida.textContent = "No se pudo consultar el servicio. Revisa tu conexión e inténtalo de nuevo.";
  }
});
