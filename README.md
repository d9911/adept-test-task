<div align="center">

<img src="public/img/icon.svg" alt="" width="120">

# Companies List

**What if a table were a street?** Every company is a house, and every lit window is one of its employees.

**English** · [Español](docs/README.es.md) · [Русский](docs/README.ru.md) · [Português](docs/README.pt.md) · [Deutsch](docs/README.de.md) · [Français](docs/README.fr.md) · [Italiano](docs/README.it.md) · [日本語](docs/README.ja.md) · [中文](docs/README.zh.md) · [한국어](docs/README.ko.md)

<img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white">

<img alt="10,000 companies" src="https://img.shields.io/badge/10%2C000%20companies-0B6B3F?style=for-the-badge"> <img alt="10 languages" src="https://img.shields.io/badge/10%20languages-4A3FE0?style=for-the-badge"> <img alt="No server" src="https://img.shields.io/badge/No%20server-55685C?style=for-the-badge"> <img alt="No account" src="https://img.shields.io/badge/No%20account-55685C?style=for-the-badge">

[![Check](https://github.com/d9911/adept-test-task/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/adept-test-task/actions/workflows/check.yml)

<img src="docs/demo.gif" width="900" alt="The houses rise, one opens, a new employee lights a window, and day turns into night">

🎬 [Watch the video](docs/demo.mp4)

</div>

## ✨ Features

<table>
<tr>
<td width="33%" valign="top"><h3>🔗 Two linked tables</h3>tick one company, and its employees appear next to it</td>
<td width="33%" valign="top"><h3>🏙️ A living street</h3>a new employee lights a window; a deleted company takes its house away</td>
<td width="33%" valign="top"><h3>✏️ Edit in place</h3>every cell can be changed right in the table, and the employee counter counts by itself</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🗑️ Delete together</h3>select one, several or all rows; the undo button stays for 8 seconds</td>
<td width="33%" valign="top"><h3>📜 10,000 companies</h3>one of them has 12,000 employees; only visible rows and houses are drawn, so there are no pages</td>
<td width="33%" valign="top"><h3>🌗 Day and night</h3>the first visit follows the system theme, the choice is remembered</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🌍 10 languages</h3>the interface changes at once, numbers follow the rules of the language</td>
<td width="33%" valign="top"><h3>⌨️ Works from the keyboard</h3>visible focus, a name for every control, no motion if the system asks for less</td>
<td width="33%" valign="top"><h3>🔒 No server</h3>the sample data is invented in the browser and never leaves it</td>
</tr>
</table>

## 📸 Screenshots

<table>
<tr>
<td width="42%" valign="top"><img src="docs/day.png" alt="Day"><br>☀️ <b>Day</b></td>
<td width="42%" valign="top"><img src="docs/night.png" alt="Night"><br>🌙 <b>Night</b></td>
<td width="16%" valign="top"><img src="docs/phone.png" alt="Phone"><br>📱 <b>Phone</b></td>
</tr>
</table>

## 🚀 Run locally

You need Node.js 22.12 or later.

```bash
git clone https://github.com/d9911/adept-test-task.git
cd adept-test-task
make dev
```

The command checks Node.js, installs the packages, refreshes them once a day and opens the site. If the site is already running, it only opens it. On Windows it works in Command Prompt; in PowerShell type `.\make dev`. Without make, `npm start` does the same.

|                 |                             |
| --------------- | --------------------------- |
| `make dev`      | development server          |
| `make build`    | production build in dist/   |
| `make check`    | build and check of the page |
| `make test`     | tests of the rules          |
| `make update`   | refresh the packages now    |

## ⚙️ How it works

```mermaid
flowchart LR
  A["✏️ An action: edit, add, delete"] --> B["🧠 Redux store"]
  B --> C["📋 Tables"]
  B --> D["🏙️ Street"]
  B --> E["🔢 Counters"]
```

## 🧰 Technologies

| Technology                                                                                                                                           | What it does here                                                | Where                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB">                    | draws the page from components                                   | [src/app/App.jsx](src/app/App.jsx)                                                                             |
| <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white">     | keeps companies, employees, the selection and undo in one place  | [src/features/directory/domain/directory-slice.js](src/features/directory/domain/directory-slice.js)           |
| <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white">         | connects the store to the components                             | [src/app/main.jsx](src/app/main.jsx)                                                                           |
| <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white">                          | development server and the production build                      | [vite.config.js](vite.config.js)                                                                               |
| <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black">              | the whole project, as ES modules                                 | [src](src)                                                                                                     |
| <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white">                             | markup, the add dialog, the preview without a build              | [index.html](index.html)                                                                                       |
| <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white">                                   | colours of day and night, layout, the rise of the houses         | [src/app/styles/tokens.css](src/app/styles/tokens.css)                                                         |
| <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black">                                   | every house, window and person is drawn by code                  | [src/features/street/Building.jsx](src/features/street/Building.jsx)                                           |
| <img alt="Intl" src="https://img.shields.io/badge/Intl-4A3FE0?style=for-the-badge">                                                                  | writes numbers the way the language does                         | [src/features/language/languages.js](src/features/language/languages.js)                                       |
| <img alt="Web Storage" src="https://img.shields.io/badge/Web%20Storage-12806D?style=for-the-badge">                                                  | remembers the theme and the language                             | [src/shared/storage.js](src/shared/storage.js)                                                                 |
| <img alt="Schema.org" src="https://img.shields.io/badge/Schema.org-B3261E?style=for-the-badge">                                                      | describes the page to search engines                             | [index.html](index.html)                                                                                       |
| <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white">         | runs the tests with its built-in runner, without extra libraries | [src/features/directory/domain/directory-slice.test.js](src/features/directory/domain/directory-slice.test.js) |
| <img alt="npm" src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white">                                   | installs the packages; the direct ones have exact versions       | [package.json](package.json)                                                                                   |
| <img alt="Make" src="https://img.shields.io/badge/Make-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white">                                 | one command for macOS, Linux and Windows                         | [tools/run.mjs](tools/run.mjs)                                                                                 |
| <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> | builds and checks every push, updates the year                   | [.github/workflows](.github/workflows)                                                                         |
| <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white">              | settings for publishing the dist/ folder                         | [wrangler.jsonc](wrangler.jsonc)                                                                               |

## 🗂️ Structure

```text
src/
  app/              connects the features, store, global styles
  features/
    directory/      tables, dialogs; the rules are in domain/
    street/         houses drawn from the data
    language/       interface texts
    theme/          day and night
    design-prompt/  description of the design
  shared/           used by several features
```

Features do not import each other; `src/app` connects them.

## 💡 Good to know

- Changes live until the page is reloaded; then the sample data comes back.
- A house has at most 55 windows, so in a bigger company all of them are lit.
- `index.html` opened without a build shows a preview with the commands to run.

## 📝 Assignment

The project began in 2022 as a test assignment for a frontend developer. The [original text](docs/task.ru.md) is kept in Russian.

## 👤 Author

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2022–2026.

🐞 [Report a problem](https://github.com/d9911/adept-test-task/issues)

## ⚖️ License

The terms are in [LICENSE](LICENSE). The Unbounded and Onest fonts are under the SIL Open Font License 1.1 (texts in [src/fonts](src/fonts)).

<a href="LICENSE"><img alt="GNU GPL v3" src="https://img.shields.io/badge/GNU%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="src/fonts/unbounded-LICENSE.txt"><img alt="Unbounded: SIL OFL 1.1" src="https://img.shields.io/badge/Unbounded%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="src/fonts/onest-LICENSE.txt"><img alt="Onest: SIL OFL 1.1" src="https://img.shields.io/badge/Onest%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a>
