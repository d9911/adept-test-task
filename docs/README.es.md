<div align="center">

<img src="../public/img/icon.svg" alt="" width="120">

# Lista de empresas

**¿Y si una tabla fuera una calle?** Cada empresa es una casa y cada ventana encendida es uno de sus empleados.

[English](../README.md) · **Español** · [Русский](README.ru.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [中文](README.zh.md) · [한국어](README.ko.md)

<img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white">

<img alt="10 000 empresas" src="https://img.shields.io/badge/10%20000%20empresas-0B6B3F?style=for-the-badge"> <img alt="10 idiomas" src="https://img.shields.io/badge/10%20idiomas-4A3FE0?style=for-the-badge"> <img alt="Sin servidor" src="https://img.shields.io/badge/Sin%20servidor-55685C?style=for-the-badge"> <img alt="Sin registro" src="https://img.shields.io/badge/Sin%20registro-55685C?style=for-the-badge">

[![Check](https://github.com/d9911/adept-test-task/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/adept-test-task/actions/workflows/check.yml)

<img src="demo.gif" width="900" alt="Las casas crecen, una se abre, un nuevo empleado enciende una ventana y el día se vuelve noche">

🎬 [Ver el vídeo](demo.mp4)

</div>

## ✨ Funciones

<table>
<tr>
<td width="33%" valign="top"><h3>🔗 Dos tablas enlazadas</h3>marca una empresa y sus empleados aparecen al lado</td>
<td width="33%" valign="top"><h3>🏙️ Una calle viva</h3>un empleado nuevo enciende una ventana; una empresa eliminada se lleva su casa</td>
<td width="33%" valign="top"><h3>✏️ Edición directa</h3>cada celda se cambia en la propia tabla y el contador de empleados cuenta solo</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🗑️ Eliminar en grupo</h3>selecciona una fila, varias o todas; el botón de deshacer dura 8 segundos</td>
<td width="33%" valign="top"><h3>📜 10 000 empresas</h3>una tiene 12 000 empleados; solo se dibujan las filas y casas visibles, así que no hay páginas</td>
<td width="33%" valign="top"><h3>🌗 Día y noche</h3>la primera visita sigue el tema del sistema y tu elección se recuerda</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🌍 10 idiomas</h3>la interfaz cambia al momento y los números siguen las reglas del idioma</td>
<td width="33%" valign="top"><h3>⌨️ Funciona con teclado</h3>foco visible, un nombre en cada control y sin movimiento si el sistema lo pide</td>
<td width="33%" valign="top"><h3>🔒 Sin servidor</h3>los datos de ejemplo se inventan en el navegador y no salen de él</td>
</tr>
</table>

## 📸 Capturas

<table>
<tr>
<td width="42%" valign="top"><img src="day.png" alt="Día"><br>☀️ <b>Día</b></td>
<td width="42%" valign="top"><img src="night.png" alt="Noche"><br>🌙 <b>Noche</b></td>
<td width="16%" valign="top"><img src="phone.png" alt="Teléfono"><br>📱 <b>Teléfono</b></td>
</tr>
</table>

## 🚀 Ejecutar en local

Se necesita Node.js 22.12 o posterior.

```bash
git clone https://github.com/d9911/adept-test-task.git
cd adept-test-task
make dev
```

El comando comprueba Node.js, instala los paquetes, los actualiza una vez al día y abre el sitio. Si ya está en marcha, solo lo abre. En Windows funciona en el símbolo del sistema; en PowerShell escribe `.\make dev`. Sin make, `npm start` hace lo mismo.

| | |
|---|---|
| `make dev`    | servidor de desarrollo |
| `make build`    | compilación en dist/ |
| `make check`    | compilación y comprobación de la página |
| `make test` | pruebas de las reglas |
| `make update` | actualizar los paquetes ahora |

## ⚙️ Cómo funciona

```mermaid
flowchart LR
  A["✏️ Una acción: editar, añadir, eliminar"] --> B["🧠 Store de Redux"]
  B --> C["📋 Tablas"]
  B --> D["🏙️ Calle"]
  B --> E["🔢 Contadores"]
```

## 🧰 Tecnologías

| Tecnología | Qué hace aquí | Dónde |
|---|---|---|
| <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> | dibuja la página a partir de componentes | [src/app/App.jsx](../src/app/App.jsx) |
| <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | guarda en un solo lugar empresas, empleados, selección y deshacer | [src/features/directory/domain/directory-slice.js](../src/features/directory/domain/directory-slice.js) |
| <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | conecta el store con los componentes | [src/app/main.jsx](../src/app/main.jsx) |
| <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> | servidor de desarrollo y compilación de producción | [vite.config.js](../vite.config.js) |
| <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> | todo el proyecto, como módulos ES | [src](../src) |
| <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> | marcado, diálogo para añadir, vista previa sin compilar | [index.html](../index.html) |
| <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> | colores de día y noche, diseño, aparición de las casas | [src/app/styles/tokens.css](../src/app/styles/tokens.css) |
| <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> | cada casa, ventana y persona está dibujada con código | [src/features/street/Building.jsx](../src/features/street/Building.jsx) |
| <img alt="Intl" src="https://img.shields.io/badge/Intl-4A3FE0?style=for-the-badge"> | escribe los números como manda el idioma | [src/features/language/languages.js](../src/features/language/languages.js) |
| <img alt="Web Storage" src="https://img.shields.io/badge/Web%20Storage-12806D?style=for-the-badge"> | recuerda el tema y el idioma | [src/shared/storage.js](../src/shared/storage.js) |
| <img alt="Schema.org" src="https://img.shields.io/badge/Schema.org-B3261E?style=for-the-badge"> | describe la página a los buscadores | [index.html](../index.html) |
| <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> | ejecuta las pruebas con su propio ejecutor, sin más bibliotecas | [src/features/directory/domain/directory-slice.test.js](../src/features/directory/domain/directory-slice.test.js) |
| <img alt="npm" src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"> | instala los paquetes; los directos tienen versiones exactas | [package.json](../package.json) |
| <img alt="Make" src="https://img.shields.io/badge/Make-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"> | un solo comando para macOS, Linux y Windows | [tools/run.mjs](../tools/run.mjs) |
| <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> | compila y comprueba cada push, actualiza el año | [.github/workflows](../.github/workflows) |
| <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white"> | ajustes para publicar la carpeta dist/ | [wrangler.jsonc](../wrangler.jsonc) |

## 🗂️ Estructura

```text
src/
  app/              conecta las funciones, el store y los estilos globales
  features/
    directory/      tablas y diálogos; las reglas están en domain/
    street/         casas dibujadas a partir de los datos
    language/       textos de la interfaz
    theme/          día y noche
    design-prompt/  descripción del diseño
  shared/           compartido por varias funciones
```

Las funciones no se importan entre sí; las conecta `src/app`.

## 💡 Conviene saber

- Los cambios duran hasta recargar la página; después vuelven los datos de ejemplo.
- Una casa tiene como máximo 55 ventanas, así que en una empresa mayor están todas encendidas.
- `index.html` abierto sin compilar muestra una vista previa con los comandos necesarios.

## 📝 Encargo

El proyecto empezó en 2022 como prueba técnica para frontend. El [texto original](task.ru.md) se conserva en ruso.

## 👤 Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2022–2026.

🐞 [Informar de un problema](https://github.com/d9911/adept-test-task/issues)

## ⚖️ Licencia

Las condiciones están en [LICENSE](../LICENSE). Las fuentes Unbounded y Onest usan la SIL Open Font License 1.1 (textos en [src/fonts](../src/fonts)).

<a href="../LICENSE"><img alt="GNU GPL v3" src="https://img.shields.io/badge/GNU%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts/unbounded-LICENSE.txt"><img alt="Unbounded: SIL OFL 1.1" src="https://img.shields.io/badge/Unbounded%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="../src/fonts/onest-LICENSE.txt"><img alt="Onest: SIL OFL 1.1" src="https://img.shields.io/badge/Onest%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a>
