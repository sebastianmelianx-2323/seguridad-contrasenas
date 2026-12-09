# 🔐 Laboratorio de Contraseñas

Herramienta **educativa de ciberseguridad** que analiza la fortaleza de una contraseña y genera contraseñas seguras. Todo se calcula en el navegador.

**🔗 Demo:** https://sebastianmelianx-2323.github.io/seguridad-contrasenas/

## Analizador

- Estima la **entropía** (bits) según el alfabeto usado
- Detecta patrones predecibles y los penaliza: contraseñas comunes, secuencias (`abcd`, `4321`, `qwer`), repeticiones, años, el patrón *Palabra + números* y sustituciones tipo `p@ssw0rd`
- Calcula el **tiempo estimado de descifrado** en un ataque fuera de línea
- Revisión opcional en **Have I Been Pwned** usando **k-anonimato**: se calcula el SHA-1 con `crypto.subtle` y solo se envían los primeros 5 caracteres del hash. La contraseña nunca sale del equipo.

## Generador

- Contraseñas aleatorias con largo y tipos de caracteres configurables
- **Frases de paso** en español, más fáciles de recordar
- Usa `crypto.getRandomValues()` (criptográficamente seguro) con **muestreo por rechazo** para evitar sesgo de módulo, y mezcla Fisher-Yates

## Tecnologías

JavaScript · Web Crypto API · Clipboard API · CSS

> Las estimaciones son orientativas y con fines educativos.

---
Proyecto de portafolio de [Sebastián Melián](https://sebastianmelianx-2323.github.io).
