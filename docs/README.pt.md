<div align="center">

<img src="../public/img/icon.svg" alt="" width="120">

# Lista de empresas

**E se uma tabela fosse uma rua?** Cada empresa é uma casa e cada janela acesa é um dos seus funcionários.

[English](../README.md) · [Español](README.es.md) · [Русский](README.ru.md) · **Português** · [Deutsch](README.de.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [中文](README.zh.md) · [한국어](README.ko.md)

<img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white">

<img alt="10.000 empresas" src="https://img.shields.io/badge/10.000%20empresas-0B6B3F?style=for-the-badge"> <img alt="10 idiomas" src="https://img.shields.io/badge/10%20idiomas-4A3FE0?style=for-the-badge"> <img alt="Sem servidor" src="https://img.shields.io/badge/Sem%20servidor-55685C?style=for-the-badge"> <img alt="Sem cadastro" src="https://img.shields.io/badge/Sem%20cadastro-55685C?style=for-the-badge">

[![Check](https://github.com/d9911/adept-test-task/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/adept-test-task/actions/workflows/check.yml)

<img src="demo.gif" width="900" alt="As casas crescem, uma se abre, um novo funcionário acende uma janela e o dia vira noite">

🎬 [Ver o vídeo](demo.mp4)

</div>

## ✨ Recursos

<table>
<tr>
<td width="33%" valign="top"><h3>🔗 Duas tabelas ligadas</h3>marque uma empresa e os funcionários aparecem ao lado</td>
<td width="33%" valign="top"><h3>🏙️ Uma rua viva</h3>um novo funcionário acende uma janela; uma empresa excluída leva a casa embora</td>
<td width="33%" valign="top"><h3>✏️ Edição direta</h3>cada célula pode ser alterada na própria tabela e o contador de funcionários conta sozinho</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🗑️ Excluir em grupo</h3>selecione uma linha, várias ou todas; o botão de desfazer dura 8 segundos</td>
<td width="33%" valign="top"><h3>📜 10.000 empresas</h3>uma delas tem 12.000 funcionários; só as linhas e casas visíveis são desenhadas, sem páginas</td>
<td width="33%" valign="top"><h3>🌗 Dia e noite</h3>a primeira visita segue o tema do sistema e a sua escolha é lembrada</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🌍 10 idiomas</h3>a interface muda na hora e os números seguem as regras do idioma</td>
<td width="33%" valign="top"><h3>⌨️ Funciona pelo teclado</h3>foco visível, nome em cada controle e sem movimento se o sistema pedir</td>
<td width="33%" valign="top"><h3>🔒 Sem servidor</h3>os dados de exemplo são inventados no navegador e não saem dele</td>
</tr>
</table>

## 📸 Capturas de tela

<table>
<tr>
<td width="42%" valign="top"><img src="day.png" alt="Dia"><br>☀️ <b>Dia</b></td>
<td width="42%" valign="top"><img src="night.png" alt="Noite"><br>🌙 <b>Noite</b></td>
<td width="16%" valign="top"><img src="phone.png" alt="Celular"><br>📱 <b>Celular</b></td>
</tr>
</table>

## 🚀 Executar localmente

É preciso ter Node.js 22.12 ou mais recente.

```bash
git clone https://github.com/d9911/adept-test-task.git
cd adept-test-task
make dev
```

O comando verifica o Node.js, instala os pacotes, atualiza-os uma vez por dia e abre o site. Se ele já estiver rodando, apenas o abre. No Windows funciona no Prompt de Comando; no PowerShell digite `.\make dev`. Sem make, `npm start` faz o mesmo.

| | |
|---|---|
| `make dev`    | servidor de desenvolvimento |
| `make build`    | build de produção em dist/ |
| `make check`    | build e verificação da página |
| `make test` | testes das regras |
| `make update` | atualizar os pacotes agora |

## ⚙️ Como funciona

```mermaid
flowchart LR
  A["✏️ Uma ação: editar, adicionar, excluir"] --> B["🧠 Store do Redux"]
  B --> C["📋 Tabelas"]
  B --> D["🏙️ Rua"]
  B --> E["🔢 Contadores"]
```

## 🧰 Tecnologias

| Tecnologia | O que faz aqui | Onde |
|---|---|---|
| <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> | desenha a página a partir de componentes | [src/app/App.jsx](../src/app/App.jsx) |
| <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | guarda em um só lugar empresas, funcionários, seleção e desfazer | [src/features/directory/domain/directory-slice.js](../src/features/directory/domain/directory-slice.js) |
| <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | liga o store aos componentes | [src/app/main.jsx](../src/app/main.jsx) |
| <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> | servidor de desenvolvimento e build de produção | [vite.config.js](../vite.config.js) |
| <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> | o projeto inteiro, como módulos ES | [src](../src) |
| <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> | marcação, diálogo de inclusão, prévia sem build | [index.html](../index.html) |
| <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> | cores do dia e da noite, layout, surgimento das casas | [src/app/styles/tokens.css](../src/app/styles/tokens.css) |
| <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> | cada casa, janela e pessoa é desenhada por código | [src/features/street/Building.jsx](../src/features/street/Building.jsx) |
| <img alt="Intl" src="https://img.shields.io/badge/Intl-4A3FE0?style=for-the-badge"> | escreve os números como o idioma pede | [src/features/language/languages.js](../src/features/language/languages.js) |
| <img alt="Web Storage" src="https://img.shields.io/badge/Web%20Storage-12806D?style=for-the-badge"> | lembra o tema e o idioma | [src/shared/storage.js](../src/shared/storage.js) |
| <img alt="Schema.org" src="https://img.shields.io/badge/Schema.org-B3261E?style=for-the-badge"> | descreve a página para os buscadores | [index.html](../index.html) |
| <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> | roda os testes com o executor embutido, sem outras bibliotecas | [src/features/directory/domain/directory-slice.test.js](../src/features/directory/domain/directory-slice.test.js) |
| <img alt="npm" src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"> | instala os pacotes; os diretos têm versões exatas | [package.json](../package.json) |
| <img alt="Make" src="https://img.shields.io/badge/Make-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"> | um só comando para macOS, Linux e Windows | [tools/run.mjs](../tools/run.mjs) |
| <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> | compila e verifica cada push, atualiza o ano | [.github/workflows](../.github/workflows) |
| <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white"> | configurações para publicar a pasta dist/ | [wrangler.jsonc](../wrangler.jsonc) |

## 🗂️ Estrutura

```text
src/
  app/              conecta os recursos, o store e os estilos globais
  features/
    directory/      tabelas e diálogos; as regras ficam em domain/
    street/         casas desenhadas a partir dos dados
    language/       textos da interface
    theme/          dia e noite
    design-prompt/  descrição do design
  shared/           usado por vários recursos
```

Os recursos não importam uns aos outros; `src/app` os conecta.

## 💡 Bom saber

- As alterações duram até a página ser recarregada; depois voltam os dados de exemplo.
- Uma casa tem no máximo 55 janelas, então em uma empresa maior todas ficam acesas.
- `index.html` aberto sem build mostra uma prévia com os comandos necessários.

## 📝 Tarefa

O projeto começou em 2022 como teste técnico para frontend. O [texto original](task.ru.md) foi mantido em russo.

## 👤 Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2022–2026.

🐞 [Relatar um problema](https://github.com/d9911/adept-test-task/issues)

## ⚖️ Licença

Os termos estão em [LICENSE](../LICENSE). As fontes Unbounded e Onest seguem a SIL Open Font License 1.1 (textos em [src/fonts](../src/fonts)).

<a href="../LICENSE"><img alt="GNU GPL v3" src="https://img.shields.io/badge/GNU%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts/unbounded-LICENSE.txt"><img alt="Unbounded: SIL OFL 1.1" src="https://img.shields.io/badge/Unbounded%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="../src/fonts/onest-LICENSE.txt"><img alt="Onest: SIL OFL 1.1" src="https://img.shields.io/badge/Onest%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a>
