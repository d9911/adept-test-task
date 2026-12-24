<div align="center">

<img src="../public/img/icon.svg" alt="" width="120">

# Elenco aziende

**E se una tabella fosse una strada?** Ogni azienda è una casa e ogni finestra accesa è un suo dipendente.

[English](../README.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · **Italiano** · [日本語](README.ja.md) · [中文](README.zh.md) · [한국어](README.ko.md)

<img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white">

<img alt="10.000 aziende" src="https://img.shields.io/badge/10.000%20aziende-0B6B3F?style=for-the-badge"> <img alt="10 lingue" src="https://img.shields.io/badge/10%20lingue-4A3FE0?style=for-the-badge"> <img alt="Nessun server" src="https://img.shields.io/badge/Nessun%20server-55685C?style=for-the-badge"> <img alt="Nessun account" src="https://img.shields.io/badge/Nessun%20account-55685C?style=for-the-badge">

[![Check](https://github.com/d9911/adept-test-task/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/adept-test-task/actions/workflows/check.yml)

<img src="demo.gif" width="900" alt="Le case crescono, una si apre, un nuovo dipendente accende una finestra e il giorno diventa notte">

🎬 [Guarda il video](demo.mp4)

</div>

## ✨ Funzioni

<table>
<tr>
<td width="33%" valign="top"><h3>🔗 Due tabelle collegate</h3>seleziona un’azienda e i suoi dipendenti compaiono accanto</td>
<td width="33%" valign="top"><h3>🏙️ Una strada viva</h3>un nuovo dipendente accende una finestra, un’azienda eliminata porta via la sua casa</td>
<td width="33%" valign="top"><h3>✏️ Modifica sul posto</h3>ogni cella si cambia nella tabella e il contatore dei dipendenti conta da solo</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🗑️ Eliminazione di gruppo</h3>una riga, più righe o tutte; il pulsante Ripristina resta 8 secondi</td>
<td width="33%" valign="top"><h3>📜 10.000 aziende</h3>una ha 12.000 dipendenti; si disegnano solo righe e case visibili, senza pagine</td>
<td width="33%" valign="top"><h3>🌗 Giorno e notte</h3>la prima visita segue il sistema, la tua scelta viene ricordata</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🌍 10 lingue</h3>l’interfaccia cambia subito e i numeri seguono le regole della lingua</td>
<td width="33%" valign="top"><h3>⌨️ Si usa da tastiera</h3>focus visibile, un nome per ogni controllo, niente movimento se il sistema lo chiede</td>
<td width="33%" valign="top"><h3>🔒 Nessun server</h3>i dati di esempio nascono nel browser e non ne escono</td>
</tr>
</table>

## 📸 Schermate

<table>
<tr>
<td width="42%" valign="top"><img src="day.png" alt="Giorno"><br>☀️ <b>Giorno</b></td>
<td width="42%" valign="top"><img src="night.png" alt="Notte"><br>🌙 <b>Notte</b></td>
<td width="16%" valign="top"><img src="phone.png" alt="Telefono"><br>📱 <b>Telefono</b></td>
</tr>
</table>

## 🚀 Avvio in locale

Serve Node.js 22.12 o successivo.

```bash
git clone https://github.com/d9911/adept-test-task.git
cd adept-test-task
make dev
```

Il comando controlla Node.js, installa i pacchetti, li aggiorna una volta al giorno e apre il sito. Se è già in esecuzione, lo apre soltanto. Su Windows funziona nel Prompt dei comandi; in PowerShell scrivi `.\make dev`. Senza make, `npm start` fa lo stesso.

| | |
|---|---|
| `make dev`    | server di sviluppo |
| `make build`    | build di produzione in dist/ |
| `make check`    | build e controllo della pagina |
| `make test` | test delle regole |
| `make update` | aggiorna subito i pacchetti |

## ⚙️ Come funziona

```mermaid
flowchart LR
  A["✏️ Un’azione: modifica, aggiunta, eliminazione"] --> B["🧠 Store Redux"]
  B --> C["📋 Tabelle"]
  B --> D["🏙️ Strada"]
  B --> E["🔢 Contatori"]
```

## 🧰 Tecnologie

| Tecnologia | Che cosa fa qui | Dove |
|---|---|---|
| <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> | disegna la pagina a partire dai componenti | [src/app/App.jsx](../src/app/App.jsx) |
| <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | tiene in un solo posto aziende, dipendenti, selezione e ripristino | [src/features/directory/domain/directory-slice.js](../src/features/directory/domain/directory-slice.js) |
| <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | collega lo store ai componenti | [src/app/main.jsx](../src/app/main.jsx) |
| <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> | server di sviluppo e build di produzione | [vite.config.js](../vite.config.js) |
| <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> | tutto il progetto, come moduli ES | [src](../src) |
| <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> | markup, finestra di aggiunta, anteprima senza build | [index.html](../index.html) |
| <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> | colori di giorno e notte, layout, comparsa delle case | [src/app/styles/tokens.css](../src/app/styles/tokens.css) |
| <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> | ogni casa, finestra e persona è disegnata dal codice | [src/features/street/Building.jsx](../src/features/street/Building.jsx) |
| <img alt="Intl" src="https://img.shields.io/badge/Intl-4A3FE0?style=for-the-badge"> | scrive i numeri come vuole la lingua | [src/features/language/languages.js](../src/features/language/languages.js) |
| <img alt="Web Storage" src="https://img.shields.io/badge/Web%20Storage-12806D?style=for-the-badge"> | ricorda il tema e la lingua | [src/shared/storage.js](../src/shared/storage.js) |
| <img alt="Schema.org" src="https://img.shields.io/badge/Schema.org-B3261E?style=for-the-badge"> | descrive la pagina ai motori di ricerca | [index.html](../index.html) |
| <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> | esegue i test con lo strumento integrato, senza altre librerie | [src/features/directory/domain/directory-slice.test.js](../src/features/directory/domain/directory-slice.test.js) |
| <img alt="npm" src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"> | installa i pacchetti; quelli diretti hanno versioni esatte | [package.json](../package.json) |
| <img alt="Make" src="https://img.shields.io/badge/Make-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"> | un solo comando per macOS, Linux e Windows | [tools/run.mjs](../tools/run.mjs) |
| <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> | compila e controlla ogni push, aggiorna l’anno | [.github/workflows](../.github/workflows) |
| <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white"> | impostazioni per pubblicare la cartella dist/ | [wrangler.jsonc](../wrangler.jsonc) |

## 🗂️ Struttura

```text
src/
  app/              collega le funzioni, lo store e gli stili globali
  features/
    directory/      tabelle e finestre di dialogo; le regole sono in domain/
    street/         case disegnate dai dati
    language/       testi dell’interfaccia
    theme/          giorno e notte
    design-prompt/  descrizione del design
  shared/           condiviso da più funzioni
```

Le funzioni non si importano a vicenda; le collega `src/app`.

## 💡 Buono a sapersi

- Le modifiche durano fino al ricaricamento della pagina, poi tornano i dati di esempio.
- Una casa ha al massimo 55 finestre, quindi in un’azienda più grande sono tutte accese.
- `index.html` aperto senza build mostra un’anteprima con i comandi da eseguire.

## 📝 Compito

Il progetto è nato nel 2022 come prova tecnica frontend. Il [testo originale](task.ru.md) è conservato in russo.

## 👤 Autore

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2022–2026.

🐞 [Segnala un problema](https://github.com/d9911/adept-test-task/issues)

## ⚖️ Licenza

Le condizioni sono in [LICENSE](../LICENSE). I font Unbounded e Onest sono sotto SIL Open Font License 1.1 (testi in [src/fonts](../src/fonts)).

<a href="../LICENSE"><img alt="GNU GPL v3" src="https://img.shields.io/badge/GNU%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts/unbounded-LICENSE.txt"><img alt="Unbounded: SIL OFL 1.1" src="https://img.shields.io/badge/Unbounded%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="../src/fonts/onest-LICENSE.txt"><img alt="Onest: SIL OFL 1.1" src="https://img.shields.io/badge/Onest%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a>
