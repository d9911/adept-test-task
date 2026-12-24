<div align="center">

<img src="../public/img/icon.svg" alt="" width="120">

# 会社一覧

**もし表が街の通りだったら？** 会社は一棟の建物、明かりのついた窓は従業員ひとりです。

[English](../README.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Italiano](README.it.md) · **日本語** · [中文](README.zh.md) · [한국어](README.ko.md)

<img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white">

<img alt="10,000社" src="https://img.shields.io/badge/10%2C000%E7%A4%BE-0B6B3F?style=for-the-badge"> <img alt="10言語" src="https://img.shields.io/badge/10%E8%A8%80%E8%AA%9E-4A3FE0?style=for-the-badge"> <img alt="サーバー不要" src="https://img.shields.io/badge/%E3%82%B5%E3%83%BC%E3%83%90%E3%83%BC%E4%B8%8D%E8%A6%81-55685C?style=for-the-badge"> <img alt="登録不要" src="https://img.shields.io/badge/%E7%99%BB%E9%8C%B2%E4%B8%8D%E8%A6%81-55685C?style=for-the-badge">

[![Check](https://github.com/d9911/adept-test-task/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/adept-test-task/actions/workflows/check.yml)

<img src="demo.gif" width="900" alt="建物が建ち、ひとつが開き、新しい従業員が窓を灯し、昼が夜に変わる">

🎬 [動画を見る](demo.mp4)

</div>

## ✨ 機能

<table>
<tr>
<td width="33%" valign="top"><h3>🔗 連動するふたつの表</h3>会社をひとつ選ぶと、隣に従業員が表示されます</td>
<td width="33%" valign="top"><h3>🏙️ 生きている通り</h3>新しい従業員が窓を灯し、削除した会社の建物は消えます</td>
<td width="33%" valign="top"><h3>✏️ その場で編集</h3>どのセルも表の中で変更でき、人数は自動で数えます</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🗑️ まとめて削除</h3>1行、複数行、全行を選択できます。「元に戻す」は8秒間表示されます</td>
<td width="33%" valign="top"><h3>📜 10,000社</h3>1社には12,000人の従業員がいます。見えている行と建物だけを描くので、ページ送りはありません</td>
<td width="33%" valign="top"><h3>🌗 昼と夜</h3>初回はシステムのテーマに従い、選んだテーマを記憶します</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🌍 10言語</h3>画面はすぐに切り替わり、数字も言語の書き方に従います</td>
<td width="33%" valign="top"><h3>⌨️ キーボードで操作</h3>フォーカスが見え、すべての操作に名前があり、動きを減らす設定にも対応します</td>
<td width="33%" valign="top"><h3>🔒 サーバー不要</h3>サンプルデータはブラウザ内で作られ、外に送られません</td>
</tr>
</table>

## 📸 スクリーンショット

<table>
<tr>
<td width="42%" valign="top"><img src="day.png" alt="昼"><br>☀️ <b>昼</b></td>
<td width="42%" valign="top"><img src="night.png" alt="夜"><br>🌙 <b>夜</b></td>
<td width="16%" valign="top"><img src="phone.png" alt="スマートフォン"><br>📱 <b>スマートフォン</b></td>
</tr>
</table>

## 🚀 ローカルで実行

Node.js 22.12 以降が必要です。

```bash
git clone https://github.com/d9911/adept-test-task.git
cd adept-test-task
make dev
```

このコマンドは Node.js を確認し、パッケージを導入して1日1回更新し、サイトを開きます。すでに起動していれば、開くだけです。Windows ではコマンドプロンプトで動き、PowerShell では `.\make dev` と入力します。make がない場合は `npm start` で同じことができます。

| | |
|---|---|
| `make dev`    | 開発サーバー |
| `make build`    | dist/ への本番ビルド |
| `make check`    | ビルドとページの確認 |
| `make test` | ルールのテスト |
| `make update` | パッケージを今すぐ更新 |

## ⚙️ しくみ

```mermaid
flowchart LR
  A["✏️ 操作：編集、追加、削除"] --> B["🧠 Redux ストア"]
  B --> C["📋 表"]
  B --> D["🏙️ 通り"]
  B --> E["🔢 カウンター"]
```

## 🧰 使用技術

| 技術 | ここでの役割 | 場所 |
|---|---|---|
| <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> | コンポーネントから画面を描く | [src/app/App.jsx](../src/app/App.jsx) |
| <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | 会社、従業員、選択、取り消しを一か所で管理 | [src/features/directory/domain/directory-slice.js](../src/features/directory/domain/directory-slice.js) |
| <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | ストアとコンポーネントをつなぐ | [src/app/main.jsx](../src/app/main.jsx) |
| <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> | 開発サーバーと本番ビルド | [vite.config.js](../vite.config.js) |
| <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> | プロジェクト全体（ES モジュール） | [src](../src) |
| <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> | マークアップ、追加ダイアログ、ビルドなしのプレビュー | [index.html](../index.html) |
| <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> | 昼と夜の色、レイアウト、建物の出現 | [src/app/styles/tokens.css](../src/app/styles/tokens.css) |
| <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> | 建物も窓も人もコードで描画 | [src/features/street/Building.jsx](../src/features/street/Building.jsx) |
| <img alt="Intl" src="https://img.shields.io/badge/Intl-4A3FE0?style=for-the-badge"> | 言語に合わせて数字を表記 | [src/features/language/languages.js](../src/features/language/languages.js) |
| <img alt="Web Storage" src="https://img.shields.io/badge/Web%20Storage-12806D?style=for-the-badge"> | テーマと言語を記憶 | [src/shared/storage.js](../src/shared/storage.js) |
| <img alt="Schema.org" src="https://img.shields.io/badge/Schema.org-B3261E?style=for-the-badge"> | 検索エンジンにページを説明 | [index.html](../index.html) |
| <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> | 追加ライブラリなしで標準機能のテストを実行 | [src/features/directory/domain/directory-slice.test.js](../src/features/directory/domain/directory-slice.test.js) |
| <img alt="npm" src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"> | パッケージを導入（直接の依存は正確なバージョン） | [package.json](../package.json) |
| <img alt="Make" src="https://img.shields.io/badge/Make-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"> | macOS、Linux、Windows 共通のコマンド | [tools/run.mjs](../tools/run.mjs) |
| <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> | push ごとにビルドと確認、年の更新 | [.github/workflows](../.github/workflows) |
| <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white"> | dist/ を公開するための設定 | [wrangler.jsonc](../wrangler.jsonc) |

## 🗂️ 構成

```text
src/
  app/              機能の接続、ストア、共通スタイル
  features/
    directory/      表とダイアログ。ルールは domain/
    street/         データから描く建物
    language/       画面の文言
    theme/          昼と夜
    design-prompt/  デザインの説明
  shared/           複数の機能で共有
```

機能どうしは互いに import せず、`src/app` がつなぎます。

## 💡 知っておくと便利

- 変更はページを再読み込みするまで有効です。その後はサンプルデータに戻ります。
- 建物の窓は最大55枚なので、それより大きい会社ではすべて灯ります。
- ビルドせずに `index.html` を開くと、必要なコマンドを示すプレビューが表示されます。

## 📝 課題

このプロジェクトは2022年にフロントエンド開発者向けのテスト課題として始まりました。[原文](task.ru.md)はロシア語で残しています。

## 👤 作者

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2022–2026.

🐞 [問題を報告する](https://github.com/d9911/adept-test-task/issues)

## ⚖️ ライセンス

条件は [LICENSE](../LICENSE) にあります。フォント Unbounded と Onest は SIL Open Font License 1.1 です（本文は [src/fonts](../src/fonts)）。

<a href="../LICENSE"><img alt="GNU GPL v3" src="https://img.shields.io/badge/GNU%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts/unbounded-LICENSE.txt"><img alt="Unbounded: SIL OFL 1.1" src="https://img.shields.io/badge/Unbounded%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="../src/fonts/onest-LICENSE.txt"><img alt="Onest: SIL OFL 1.1" src="https://img.shields.io/badge/Onest%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a>
