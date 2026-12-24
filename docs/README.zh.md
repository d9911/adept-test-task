<div align="center">

<img src="../public/img/icon.svg" alt="" width="120">

# 公司列表

**如果表格是一条街呢？** 每家公司是一栋楼，每扇亮着的窗是一位员工。

[English](../README.md) · [Español](README.es.md) · [Русский](README.ru.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · **中文** · [한국어](README.ko.md)

<img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white">

<img alt="10,000 家公司" src="https://img.shields.io/badge/10%2C000%20%E5%AE%B6%E5%85%AC%E5%8F%B8-0B6B3F?style=for-the-badge"> <img alt="10 种语言" src="https://img.shields.io/badge/10%20%E7%A7%8D%E8%AF%AD%E8%A8%80-4A3FE0?style=for-the-badge"> <img alt="无需服务器" src="https://img.shields.io/badge/%E6%97%A0%E9%9C%80%E6%9C%8D%E5%8A%A1%E5%99%A8-55685C?style=for-the-badge"> <img alt="无需注册" src="https://img.shields.io/badge/%E6%97%A0%E9%9C%80%E6%B3%A8%E5%86%8C-55685C?style=for-the-badge">

[![Check](https://github.com/d9911/adept-test-task/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/adept-test-task/actions/workflows/check.yml)

<img src="demo.gif" width="900" alt="楼房升起，其中一栋打开，新员工点亮一扇窗，白天变成夜晚">

🎬 [观看视频](demo.mp4)

</div>

## ✨ 功能

<table>
<tr>
<td width="33%" valign="top"><h3>🔗 两张联动的表格</h3>勾选一家公司，它的员工就出现在旁边</td>
<td width="33%" valign="top"><h3>🏙️ 有生命的街道</h3>新员工点亮一扇窗，被删除的公司带走它的楼</td>
<td width="33%" valign="top"><h3>✏️ 就地编辑</h3>每个单元格都能在表格里修改，员工人数自动计算</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🗑️ 一起删除</h3>可选一行、多行或全部；撤销按钮保留 8 秒</td>
<td width="33%" valign="top"><h3>📜 10,000 家公司</h3>其中一家有 12,000 名员工；只绘制可见的行和楼房，因此不分页</td>
<td width="33%" valign="top"><h3>🌗 白天和夜晚</h3>首次访问跟随系统主题，之后记住你的选择</td>
</tr>
<tr>
<td width="33%" valign="top"><h3>🌍 10 种语言</h3>界面立即切换，数字按该语言的习惯书写</td>
<td width="33%" valign="top"><h3>⌨️ 可用键盘操作</h3>焦点清晰可见，每个控件都有名称，并遵从系统的减少动画设置</td>
<td width="33%" valign="top"><h3>🔒 无需服务器</h3>示例数据在浏览器中生成，不会离开浏览器</td>
</tr>
</table>

## 📸 截图

<table>
<tr>
<td width="42%" valign="top"><img src="day.png" alt="白天"><br>☀️ <b>白天</b></td>
<td width="42%" valign="top"><img src="night.png" alt="夜晚"><br>🌙 <b>夜晚</b></td>
<td width="16%" valign="top"><img src="phone.png" alt="手机"><br>📱 <b>手机</b></td>
</tr>
</table>

## 🚀 本地运行

需要 Node.js 22.12 或更高版本。

```bash
git clone https://github.com/d9911/adept-test-task.git
cd adept-test-task
make dev
```

该命令会检查 Node.js、安装依赖包、每天更新一次并打开网站。如果网站已在运行，就直接打开。在 Windows 的命令提示符中可直接使用，在 PowerShell 中输入 `.\make dev`。没有 make 时，`npm start` 效果相同。

| | |
|---|---|
| `make dev`    | 开发服务器 |
| `make build`    | 生产构建，输出到 dist/ |
| `make check`    | 构建并检查页面 |
| `make test` | 规则测试 |
| `make update` | 立即更新依赖包 |

## ⚙️ 工作原理

```mermaid
flowchart LR
  A["✏️ 操作：编辑、添加、删除"] --> B["🧠 Redux store"]
  B --> C["📋 表格"]
  B --> D["🏙️ 街道"]
  B --> E["🔢 计数"]
```

## 🧰 技术

| 技术 | 在这里的作用 | 位置 |
|---|---|---|
| <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&amp;logo=react&amp;logoColor=61DAFB"> | 用组件绘制页面 | [src/app/App.jsx](../src/app/App.jsx) |
| <img alt="Redux Toolkit 2" src="https://img.shields.io/badge/Redux%20Toolkit%202-764ABC?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | 集中保存公司、员工、选择和撤销 | [src/features/directory/domain/directory-slice.js](../src/features/directory/domain/directory-slice.js) |
| <img alt="React Redux 9" src="https://img.shields.io/badge/React%20Redux%209-593D88?style=for-the-badge&amp;logo=redux&amp;logoColor=white"> | 把 store 与组件连接起来 | [src/app/main.jsx](../src/app/main.jsx) |
| <img alt="Vite 8" src="https://img.shields.io/badge/Vite%208-646CFF?style=for-the-badge&amp;logo=vite&amp;logoColor=white"> | 开发服务器和生产构建 | [vite.config.js](../vite.config.js) |
| <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"> | 整个项目，采用 ES 模块 | [src](../src) |
| <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"> | 标记、添加对话框、未构建时的预览 | [index.html](../index.html) |
| <img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&amp;logo=css&amp;logoColor=white"> | 白天和夜晚的颜色、布局、楼房升起 | [src/app/styles/tokens.css](../src/app/styles/tokens.css) |
| <img alt="SVG" src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&amp;logo=svg&amp;logoColor=black"> | 每栋楼、每扇窗、每个人都由代码绘制 | [src/features/street/Building.jsx](../src/features/street/Building.jsx) |
| <img alt="Intl" src="https://img.shields.io/badge/Intl-4A3FE0?style=for-the-badge"> | 按语言习惯书写数字 | [src/features/language/languages.js](../src/features/language/languages.js) |
| <img alt="Web Storage" src="https://img.shields.io/badge/Web%20Storage-12806D?style=for-the-badge"> | 记住主题和语言 | [src/shared/storage.js](../src/shared/storage.js) |
| <img alt="Schema.org" src="https://img.shields.io/badge/Schema.org-B3261E?style=for-the-badge"> | 向搜索引擎描述页面 | [index.html](../index.html) |
| <img alt="Node.js 22+" src="https://img.shields.io/badge/Node.js%2022%2B-5FA04E?style=for-the-badge&amp;logo=nodedotjs&amp;logoColor=white"> | 用内置工具运行测试，无需其他库 | [src/features/directory/domain/directory-slice.test.js](../src/features/directory/domain/directory-slice.test.js) |
| <img alt="npm" src="https://img.shields.io/badge/npm-CB3837?style=for-the-badge&amp;logo=npm&amp;logoColor=white"> | 安装依赖包；直接依赖使用精确版本 | [package.json](../package.json) |
| <img alt="Make" src="https://img.shields.io/badge/Make-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"> | macOS、Linux 和 Windows 通用的一条命令 | [tools/run.mjs](../tools/run.mjs) |
| <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&amp;logo=githubactions&amp;logoColor=white"> | 每次 push 都构建并检查，更新年份 | [.github/workflows](../.github/workflows) |
| <img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white"> | 发布 dist/ 文件夹的设置 | [wrangler.jsonc](../wrangler.jsonc) |

## 🗂️ 结构

```text
src/
  app/              连接各功能、store、全局样式
  features/
    directory/      表格和对话框；规则在 domain/
    street/         根据数据绘制的楼房
    language/       界面文字
    theme/          白天和夜晚
    design-prompt/  设计说明
  shared/           多个功能共用
```

各功能互不导入，由 `src/app` 连接。

## 💡 须知

- 修改保留到页面刷新为止，之后恢复示例数据。
- 一栋楼最多有 55 扇窗，更大的公司会全部亮起。
- 未构建就打开 `index.html`，会看到带有所需命令的预览。

## 📝 题目

项目始于 2022 年，是一道前端开发测试题。[原文](task.ru.md)以俄语保留。

## 👤 作者

Denis Gutsuliak ([d9911.org](https://d9911.org/)), 2022–2026.

🐞 [报告问题](https://github.com/d9911/adept-test-task/issues)

## ⚖️ 许可证

条款见 [LICENSE](../LICENSE)。Unbounded 和 Onest 字体采用 SIL Open Font License 1.1（全文见 [src/fonts](../src/fonts)）。

<a href="../LICENSE"><img alt="GNU GPL v3" src="https://img.shields.io/badge/GNU%20GPL%20v3-A42E2B?style=for-the-badge&amp;logo=gnu&amp;logoColor=white"></a> <a href="../src/fonts/unbounded-LICENSE.txt"><img alt="Unbounded: SIL OFL 1.1" src="https://img.shields.io/badge/Unbounded%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a> <a href="../src/fonts/onest-LICENSE.txt"><img alt="Onest: SIL OFL 1.1" src="https://img.shields.io/badge/Onest%3A%20SIL%20OFL%201.1-4B5563?style=for-the-badge&amp;logo=googlefonts&amp;logoColor=white"></a>
