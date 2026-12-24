<div align="center">

<img src="../public/img/icon.svg" alt="" width="120">

# Liste des entreprises

**Et si un tableau était une rue ?** Chaque entreprise est une maison, et chaque fenêtre allumée est l’un de ses employés.

[English](../README.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · **Français** · [Italiano](README.it.md) · [日本語](README.ja.md) · [中文](README.zh.md) · [한국어](README.ko.md)

<img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white">

<img alt="10 000 entreprises" src="https://img.shields.io/badge/10%20000%20entreprises-0B6B3F?style=for-the-badge"> <img alt="10 langues" src="https://img.shields.io/badge/10%20langues-4A3FE0?style=for-the-badge"> <img alt="Sans serveur" src="https://img.shields.io/badge/Sans%20serveur-55685C?style=for-the-badge"> <img alt="Sans compte" src="https://img.shields.io/badge/Sans%20compte-55685C?style=for-the-badge">

[![Check](https://github.com/d9911/adept-test-task/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/adept-test-task/actions/workflows/check.yml)

<img src="demo.gif" width="900" alt="Les maisons sortent de terre, l’une s’ouvre, un nouvel employé allume une fenêtre et le jour devient nuit">

🎬 [Voir la vidéo](demo.mp4)

</div>

## ✨ Fonctionnalités

<table>
<tr>
<td width="33%" valign="top"><h3>🔗 Deux tableaux liés</h3>cochez une entreprise, et ses employés apparaissent à côté</td>
<td width="33%" valign="top"><h3>🏙️ Une rue vivante</h3>un nouvel employé allume une fenêtre, une entreprise supprimée emporte sa maison</td>
<td width="33%" valign="top"><h3>✏️ Modification sur place</h3>chaque cellule se change dans le tableau et le compteur d’employés compte tout seul</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🗑️ Suppression groupée</h3>une ligne, plusieurs ou toutes ; le bouton Rétablir reste 8 secondes</td>
<td width="33%" valign="top"><h3>📜 10 000 entreprises</h3>l’une compte 12 000 employés ; seules les lignes et maisons visibles sont dessinées, sans pages</td>
<td width="33%" valign="top"><h3>🌗 Jour et nuit</h3>la première visite suit le système, votre choix est mémorisé</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🌍 10 langues</h3>l’interface change aussitôt et les nombres suivent les règles de la langue</td>
<td width="33%" valign="top"><h3>⌨️ Utilisable au clavier</h3>focus visible, un nom pour chaque contrôle, aucun mouvement si le système le demande</td>
<td width="33%" valign="top"><h3>🔒 Sans serveur</h3>les données d’exemple sont inventées dans le navigateur et n’en sortent pas</td>
</tr>
</table>

## 📸 Captures d’écran

<table>
<tr>
<td width="42%" valign="top"><img src="day.png" alt="Jour"><br>☀️ <b>Jour</b></td>
<td width="42%" valign="top"><img src="night.png" alt="Nuit"><br>🌙 <b>Nuit</b></td>
<td width="16%" valign="top"><img src="phone.png" alt="Téléphone"><br>📱 <b>Téléphone</b></td>
</tr>
</table>

## 🚀 Lancer en local

Il faut Node.js 22.12 ou plus récent.

```bash
git clone https://github.com/d9911/adept-test-task.git
cd adept-test-task
make dev
```

La commande vérifie Node.js, installe les paquets, les met à jour une fois par jour et ouvre le site. S’il tourne déjà, elle l’ouvre simplement. Sous Windows, elle marche dans l’invite de commandes ; dans PowerShell, tapez `.\make dev`. Sans make, `npm start` fait la même chose.

| | |
|---|---|
| `make dev`    | serveur de développement |
| `make build`    | version de production dans dist/ |
| `make check`    | compilation et vérification de la page |
| `make test` | tests des règles |
| `make update` | mettre à jour les paquets maintenant |

## ⚙️ Fonctionnement

```mermaid
flowchart LR
  A["✏️ Action : modifier, ajouter, supprimer"] --> B["🧠 Store Redux"]
  B --> C["📋 Tableaux"]
  B --> D["🏙️ Rue"]
  B --> E["🔢 Compteurs"]
```

## 🧰 Technologies

| Technologie | Rôle ici | Où |
|---|---|---|
| <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> | dessine la page à partir de composants | [src/app/App.jsx](../src/app/App.jsx) |
| <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | garde au même endroit entreprises, employés, sélection et annulation | [src/features/directory/domain/directory-slice.js](../src/features/directory/domain/directory-slice.js) |
| <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | relie le store aux composants | [src/app/main.jsx](../src/app/main.jsx) |
| <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> | serveur de développement et version de production | [vite.config.js](../vite.config.js) |
| <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> | tout le projet, en modules ES | [src](../src) |
| <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> | balisage, dialogue d’ajout, aperçu sans compilation | [index.html](../index.html) |
| <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> | couleurs du jour et de la nuit, mise en page, apparition des maisons | [src/app/styles/tokens.css](../src/app/styles/tokens.css) |
| <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> | chaque maison, fenêtre et personne est dessinée par le code | [src/features/street/Building.jsx](../src/features/street/Building.jsx) |
| <img alt="Intl" src="https://img.shields.io/badge/Intl-4A3FE0?style=for-the-badge"> | écrit les nombres selon la langue | [src/features/language/languages.js](../src/features/language/languages.js) |
| <img alt="Web Storage" src="https://img.shields.io/badge/Web%20Storage-12806D?style=for-the-badge"> | mémorise le thème et la langue | [src/shared/storage.js](../src/shared/storage.js) |
| <img alt="Schema.org" src="https://img.shields.io/badge/Schema.org-B3261E?style=for-the-badge"> | décrit la page aux moteurs de recherche | [index.html](../index.html) |
| <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> | lance les tests avec son outil intégré, sans autre bibliothèque | [src/features/directory/domain/directory-slice.test.js](../src/features/directory/domain/directory-slice.test.js) |
| <img alt="npm" src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"> | installe les paquets ; les dépendances directes ont des versions exactes | [package.json](../package.json) |
| <img alt="Make" src="https://img.shields.io/badge/Make-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"> | une seule commande pour macOS, Linux et Windows | [tools/run.mjs](../tools/run.mjs) |
| <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> | compile et vérifie chaque push, met à jour l’année | [.github/workflows](../.github/workflows) |
| <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white"> | réglages pour publier le dossier dist/ | [wrangler.jsonc](../wrangler.jsonc) |

## 🗂️ Structure

```text
src/
  app/              relie les fonctionnalités, le store et les styles globaux
  features/
    directory/      tableaux et dialogues ; les règles sont dans domain/
    street/         maisons dessinées à partir des données
    language/       textes de l’interface
    theme/          jour et nuit
    design-prompt/  description du design
  shared/           partagé par plusieurs fonctionnalités
```

Les fonctionnalités ne s’importent pas entre elles ; `src/app` les relie.

## 💡 Bon à savoir

- Les modifications durent jusqu’au rechargement de la page, puis les données d’exemple reviennent.
- Une maison a au plus 55 fenêtres : dans une plus grande entreprise, elles sont toutes allumées.
- `index.html` ouvert sans compilation affiche un aperçu avec les commandes à lancer.

## 📝 Exercice

Le projet a commencé en 2022 comme test technique frontend. Le [texte d’origine](task.ru.md) est conservé en russe.

## 👤 Auteur

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2022–2026.

🐞 [Signaler un problème](https://github.com/d9911/adept-test-task/issues)

## ⚖️ Licence

Les conditions sont dans [LICENSE](../LICENSE). Les polices Unbounded et Onest sont sous SIL Open Font License 1.1 (textes dans [src/fonts](../src/fonts)).

<a href="../LICENSE"><img alt="GNU GPL v3" src="https://img.shields.io/badge/GNU%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts/unbounded-LICENSE.txt"><img alt="Unbounded: SIL OFL 1.1" src="https://img.shields.io/badge/Unbounded%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="../src/fonts/onest-LICENSE.txt"><img alt="Onest: SIL OFL 1.1" src="https://img.shields.io/badge/Onest%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a>
