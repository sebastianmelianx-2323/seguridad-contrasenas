// Listas de apoyo para el analizador y el generador.

// Contraseñas muy usadas (extracto de listas públicas de contraseñas filtradas).
// Si la contraseña es una de estas, se considera débil sin importar su largo.
const CONTRASENAS_COMUNES = new Set([
  "123456", "123456789", "12345678", "12345", "1234567", "1234567890", "111111", "000000", "123123",
  "password", "password1", "qwerty", "qwerty123", "abc123", "iloveyou", "admin", "admin123", "welcome",
  "letmein", "monkey", "dragon", "football", "baseball", "sunshine", "princess", "master", "shadow",
  "superman", "michael", "654321", "666666", "121212", "asdfgh", "zxcvbn", "qazwsx", "trustno1",
  "contraseña", "contrasena", "clave", "clave123", "hola", "hola123", "holamundo", "teamo", "tequiero",
  "chile", "chile123", "colocolo", "universidad", "udechile", "santiago", "concepcion", "futbol",
  "pokemon", "naruto", "estrella", "mariposa", "corazon", "familia", "amor", "amorcito", "princesa",
  "123qwe", "1q2w3e4r", "1qaz2wsx", "passw0rd", "p@ssw0rd", "p@ssword", "Password1", "Password123",
]);

// Filas del teclado, para detectar patrones como "qwerty" o "asdf"
const FILAS_TECLADO = ["qwertyuiop", "asdfghjklñ", "zxcvbnm", "1234567890"];

// Palabras en español para las frases de paso (cortas, sin tildes, fáciles de escribir)
const PALABRAS = `
abeja abrigo aceite agua aguila ajo alas alba alce aldea alga almendra altura amigo ancla
anillo antena arbol arco arena armario arroz atlas avena avion azul bahia balcon ballena banco
barco barro baston bosque bota brisa brujula buho burbuja caballo cable cactus cafe caja calle
cama camino campana canela canoa cantera carbon carpa casa castillo cebolla cedro cereza cesta
cielo cima cine circo ciruela ciudad clavel cobre cohete cometa concha cordero coral cosecha
cuaderno cuerda cueva cumbre dado delfin desierto diamante duna eco eje elefante enero escalera
espejo espiga estrella faro feria fideo flecha flor foca fogata fresa fruta fuente galaxia gato
girasol globo gorila grano granja guitarra helado hielo hierba higo hoja horno huerto huevo iglu
isla jardin jarra jirafa juego koala lago lampara lana lapiz laurel leche lechuga lena leon libro
lima limon linterna llama llave lluvia lobo lucero luna madera maiz mango manzana mapa mar
mariposa martillo melon mesa miel mochila molino montana mora muelle nube nuez ocaso oceano olivo
ola oro oso otono pajaro palma pan papel parque pasto pera perla piano piedra pino pista planeta
playa pluma polar puente puerto pulpo queso radio raiz rama rana rayo red reloj rio roble roca
rosa rueda sal salmon sandia selva semilla sendero sierra silla sol sombra sopa taza teja tela
tierra tigre tomate torre trigo trueno tulipan uva vaca valle vela velero verano viento volcan
yate yegua yogur zanahoria zorro
`.trim().split(/\s+/);
