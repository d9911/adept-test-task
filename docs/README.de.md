<div align="center">

<img src="../public/img/icon.svg" alt="" width="120">

# Firmenliste

**Was, wenn eine Tabelle eine Straße wäre?** Jede Firma ist ein Haus, und jedes helle Fenster ist einer ihrer Mitarbeiter.

[English](../README.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Português](README.pt.md) · **Deutsch** · [Français](README.fr.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [中文](README.zh.md) · [한국어](README.ko.md)

<img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white">

<img alt="10.000 Firmen" src="https://img.shields.io/badge/10.000%20Firmen-0B6B3F?style=for-the-badge"> <img alt="10 Sprachen" src="https://img.shields.io/badge/10%20Sprachen-4A3FE0?style=for-the-badge"> <img alt="Kein Server" src="https://img.shields.io/badge/Kein%20Server-55685C?style=for-the-badge"> <img alt="Kein Konto" src="https://img.shields.io/badge/Kein%20Konto-55685C?style=for-the-badge">

[![Check](https://github.com/d9911/adept-test-task/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/adept-test-task/actions/workflows/check.yml)

<img src="demo.gif" width="900" alt="Die Häuser wachsen, eines öffnet sich, ein neuer Mitarbeiter lässt ein Fenster leuchten, und aus Tag wird Nacht">

🎬 [Video ansehen](demo.mp4)

</div>

## ✨ Funktionen

<table>
<tr>
<td width="33%" valign="top"><h3>🔗 Zwei verbundene Tabellen</h3>wähle eine Firma aus, und ihre Mitarbeiter erscheinen daneben</td>
<td width="33%" valign="top"><h3>🏙️ Eine lebendige Straße</h3>ein neuer Mitarbeiter lässt ein Fenster leuchten, eine gelöschte Firma nimmt ihr Haus mit</td>
<td width="33%" valign="top"><h3>✏️ Direkt bearbeiten</h3>jede Zelle lässt sich in der Tabelle ändern, der Mitarbeiterzähler zählt selbst</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🗑️ Gemeinsam löschen</h3>eine, mehrere oder alle Zeilen auswählen; Rückgängig bleibt 8 Sekunden sichtbar</td>
<td width="33%" valign="top"><h3>📜 10.000 Firmen</h3>eine davon hat 12.000 Mitarbeiter; nur sichtbare Zeilen und Häuser werden gezeichnet, ohne Seiten</td>
<td width="33%" valign="top"><h3>🌗 Tag und Nacht</h3>der erste Besuch folgt dem System, deine Wahl wird gemerkt</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🌍 10 Sprachen</h3>die Oberfläche wechselt sofort, Zahlen folgen den Regeln der Sprache</td>
<td width="33%" valign="top"><h3>⌨️ Mit der Tastatur bedienbar</h3>sichtbarer Fokus, ein Name für jedes Element, keine Bewegung, wenn das System es wünscht</td>
<td width="33%" valign="top"><h3>🔒 Kein Server</h3>die Beispieldaten entstehen im Browser und verlassen ihn nicht</td>
</tr>
</table>

## 📸 Screenshots

<table>
<tr>
<td width="42%" valign="top"><img src="day.png" alt="Tag"><br>☀️ <b>Tag</b></td>
<td width="42%" valign="top"><img src="night.png" alt="Nacht"><br>🌙 <b>Nacht</b></td>
<td width="16%" valign="top"><img src="phone.png" alt="Handy"><br>📱 <b>Handy</b></td>
</tr>
</table>

## 🚀 Lokal starten

Benötigt wird Node.js 22.12 oder neuer.

```bash
git clone https://github.com/d9911/adept-test-task.git
cd adept-test-task
make dev
```

Der Befehl prüft Node.js, installiert die Pakete, aktualisiert sie einmal am Tag und öffnet die Seite. Läuft sie schon, wird sie nur geöffnet. Unter Windows funktioniert er in der Eingabeaufforderung, in PowerShell `.\make dev`. Ohne make macht `npm start` dasselbe.

| | |
|---|---|
| `make dev`    | Entwicklungsserver |
| `make build`    | Produktions-Build in dist/ |
| `make check`    | Build und Prüfung der Seite |
| `make test` | Tests der Regeln |
| `make update` | Pakete jetzt aktualisieren |

## ⚙️ So funktioniert es

```mermaid
flowchart LR
  A["✏️ Aktion: ändern, hinzufügen, löschen"] --> B["🧠 Redux-Store"]
  B --> C["📋 Tabellen"]
  B --> D["🏙️ Straße"]
  B --> E["🔢 Zähler"]
```

## 🧰 Technologien

| Technologie | Aufgabe hier | Wo |
|---|---|---|
| <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> | zeichnet die Seite aus Komponenten | [src/app/App.jsx](../src/app/App.jsx) |
| <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | hält Firmen, Mitarbeiter, Auswahl und Rückgängig an einem Ort | [src/features/directory/domain/directory-slice.js](../src/features/directory/domain/directory-slice.js) |
| <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | verbindet den Store mit den Komponenten | [src/app/main.jsx](../src/app/main.jsx) |
| <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> | Entwicklungsserver und Produktions-Build | [vite.config.js](../vite.config.js) |
| <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> | das ganze Projekt, als ES-Module | [src](../src) |
| <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> | Markup, Dialog zum Hinzufügen, Vorschau ohne Build | [index.html](../index.html) |
| <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> | Farben für Tag und Nacht, Layout, Aufsteigen der Häuser | [src/app/styles/tokens.css](../src/app/styles/tokens.css) |
| <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> | jedes Haus, Fenster und jede Person ist per Code gezeichnet | [src/features/street/Building.jsx](../src/features/street/Building.jsx) |
| <img alt="Intl" src="https://img.shields.io/badge/Intl-4A3FE0?style=for-the-badge"> | schreibt Zahlen so, wie es die Sprache verlangt | [src/features/language/languages.js](../src/features/language/languages.js) |
| <img alt="Web Storage" src="https://img.shields.io/badge/Web%20Storage-12806D?style=for-the-badge"> | merkt sich Theme und Sprache | [src/shared/storage.js](../src/shared/storage.js) |
| <img alt="Schema.org" src="https://img.shields.io/badge/Schema.org-B3261E?style=for-the-badge"> | beschreibt die Seite für Suchmaschinen | [index.html](../index.html) |
| <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> | führt die Tests mit dem eingebauten Runner aus, ohne weitere Bibliotheken | [src/features/directory/domain/directory-slice.test.js](../src/features/directory/domain/directory-slice.test.js) |
| <img alt="npm" src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"> | installiert die Pakete; die direkten haben exakte Versionen | [package.json](../package.json) |
| <img alt="Make" src="https://img.shields.io/badge/Make-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"> | ein Befehl für macOS, Linux und Windows | [tools/run.mjs](../tools/run.mjs) |
| <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> | baut und prüft jeden Push, aktualisiert das Jahr | [.github/workflows](../.github/workflows) |
| <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white"> | Einstellungen zum Veröffentlichen von dist/ | [wrangler.jsonc](../wrangler.jsonc) |

## 🗂️ Struktur

```text
src/
  app/              verbindet die Funktionen, Store, globale Stile
  features/
    directory/      Tabellen und Dialoge; die Regeln liegen in domain/
    street/         aus den Daten gezeichnete Häuser
    language/       Texte der Oberfläche
    theme/          Tag und Nacht
    design-prompt/  Beschreibung des Designs
  shared/           von mehreren Funktionen genutzt
```

Die Funktionen importieren einander nicht; `src/app` verbindet sie.

## 💡 Gut zu wissen

- Änderungen gelten bis zum Neuladen der Seite, danach kommen die Beispieldaten zurück.
- Ein Haus hat höchstens 55 Fenster, bei größeren Firmen leuchten also alle.
- `index.html` ohne Build zeigt eine Vorschau mit den nötigen Befehlen.

## 📝 Aufgabe

Das Projekt begann 2022 als Testaufgabe für die Frontend-Entwicklung. Der [Originaltext](task.ru.md) ist auf Russisch erhalten.

## 👤 Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2022–2026.

🐞 [Problem melden](https://github.com/d9911/adept-test-task/issues)

## ⚖️ Lizenz

Die Bedingungen stehen in [LICENSE](../LICENSE). Die Schriften Unbounded und Onest stehen unter der SIL Open Font License 1.1 (Texte in [src/fonts](../src/fonts)).

<a href="../LICENSE"><img alt="GNU GPL v3" src="https://img.shields.io/badge/GNU%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts/unbounded-LICENSE.txt"><img alt="Unbounded: SIL OFL 1.1" src="https://img.shields.io/badge/Unbounded%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="../src/fonts/onest-LICENSE.txt"><img alt="Onest: SIL OFL 1.1" src="https://img.shields.io/badge/Onest%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a>
