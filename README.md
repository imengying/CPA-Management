# CPA Manager

用于管理与故障排查 **CLI Proxy API** 的单文件 Web UI（React + TypeScript），通过 **Management API** 完成配置、凭据与日志等管理操作。

[English](README_EN.md)

**主项目**: https://github.com/router-for-me/CLIProxyAPI<br>
**原版WebUI 仓库**: https://github.com/router-for-me/Cli-Proxy-API-Management-Center<br>
**上游功能同步版本（不含广告与推广）**: [v1.29.7](https://github.com/router-for-me/Cli-Proxy-API-Management-Center/releases/tag/v1.29.7)<br>
**支持版本**: CLIProxyAPI 8.0.0 及以上

服务运行后，通过 API 端口上的 `/management.html` 访问 Web UI。

## 这是什么（以及不是什么）

- 本仓库只包含 Web 管理界面本身，通过 CLI Proxy API 的 **Management API**（`/v8/management`）读取/修改配置、上传凭据与查看日志。
- 它 **不是** 代理本体，不参与流量转发。

升级前请先备份后端 `config.yaml`，并将后端升级到 **8.0.0 或以上**。v8 后端可读取并归一化旧配置，成功写入后会保存为 v8 格式；本界面不再通过旧版管理接口执行操作。

## 快速开始

### 方式 A：使用 CLI Proxy API 自带的 Web UI（推荐）

1. 启动 CLI Proxy API 服务。
2. 打开：`http://<host>:<api_port>/management.html`
3. 输入 **管理密钥** 并连接。

页面会根据当前地址自动推断 API 地址，也支持手动修改。

### 方式 B：开发调试

```bash
bun install --frozen-lockfile
bun run dev
```

打开 `http://localhost:5173`，然后连接到你的 CLI Proxy API 后端实例。

### 方式 C：构建单文件 HTML

```bash
bun install --frozen-lockfile
bun run build
```

- 构建产物：`dist/index.html`（资源已全部内联）。
- 在 CLI Proxy API 的发布流程里会重命名为 `management.html`。
- 本地预览：`bun run preview`

提示：直接用 `file://` 打开 `dist/index.html` 可能遇到浏览器 CORS 限制；更稳妥的方式是用预览/静态服务器打开。

## 连接说明

### API 地址怎么填

以下格式均可，Web UI 会自动归一化：

- `localhost:8317`
- `http://192.168.1.10:8317`
- `https://example.com:8317`
- `http://example.com:8317/v8/management`（也可填写，后缀会被自动去除）

### 管理密钥（注意：不是 API Keys）

管理密钥会以如下方式随请求发送：

- `Authorization: Bearer <MANAGEMENT_KEY>`（默认）

这与 Web UI 配置面板中管理的 `access.api-keys` 不同：后者是代理对外接口（如 OpenAI 兼容接口）给客户端使用的鉴权 key。

### 远程管理

当你从非 localhost 的浏览器访问时，服务端通常需要开启远程管理（例如 `management.allow-remote: true`）。
完整鉴权规则、服务端限制与边界情况请参考 CLI Proxy API 服务端文档或配置注释。

## 功能一览（按页面对应）

- **仪表盘**：连接状态、服务版本/构建时间、关键数量概览、可用模型概览。
- **配置面板**：可视化编辑常用 `config.yaml` 字段、可信代理、服务发现与 OAuth 行为；管理代理 `access.api-keys` 和浏览器本地备注；也支持源码编辑、YAML 高亮/搜索与保存前差异预览。
- **AI 提供商**：
  - Gemini/Codex/Claude/Vertex 配置（Base URL、Headers、代理、模型别名、排除模型、Prefix）。
  - OpenAI 兼容提供商（多 Key、Header、自助从 `/v1/models` 拉取并导入模型别名、通过后端发起连通性测试，支持指定代理）。
  - 独立重试、冷却与错误处理策略，供应商专属请求选项，以及模型上下文、输入输出类型与 thinking 预算配置。
- **认证文件**：上传/下载/删除 JSON 凭据，筛选/搜索错误信息/分页，标记 runtime-only；单个或全量刷新凭据并查看结果；配置独立重试、模型别名与错误策略；查看可用模型（依赖后端支持）；管理 OAuth 排除模型（支持 `*` 通配符）与模型别名映射。
- **OAuth**：对 Codex、Anthropic/Claude、Antigravity、Kimi、xAI/Grok 发起 OAuth/设备码流程并轮询状态；支持提交回调 URL 或 xAI/Grok 页面显示的 code；包含 Vertex JSON 凭据导入。
- **配额管理**：查看 Claude、Antigravity、Codex、Kimi、xAI/Grok 等提供商的配额与使用情况，包括 Codex 积分余额、Kimi 月度额度与国际版账号、xAI 套餐与预付余额。
- **日志**：游标增量拉取、自动刷新、搜索与多条件筛选、隐藏管理端流量、换行与全屏、清空日志；下载请求错误日志文件。
- **系统信息**：快捷链接、版本检查、本地登录信息清理，以及拉取 `/v1/models` 并分组展示（需要至少一个代理 API Key 才能查询模型）。

同步到 v1.28.3 后新增：

- **模型规则工作台**：模型别名与禁用模型改为独立工作台，支持图谱/清单双视图、提供商侧栏、草稿校验与未保存提示。
- **Payload 文本替换**：配置面板新增 `payload.replace` 规则编辑（角色/位置/JSON 路径定位，字面量与 RE2 正则替换）。
- **敏感内容替换**：Antigravity / Devin 及 API Key 提供商支持字面量与正则替换，凭据中的敏感文本可在转发前脱敏。
- **Codex 智能额度**：额度页可为账号设置「额度用尽后使用 Credit」，含跨凭证共享提示与未决写入恢复。
- **Claude 重置券**：重置前弹窗选择具体券，区分 Fable / 每周 / 5 小时 / 全量类型。
- **卡片布局**：认证文件、额度、插件商店支持等高行 / 堆叠 / 紧凑三档切换。
- **说明收进提示**：字段说明默认收进标题后的 InfoTip（悬停/聚焦/点按可见），安全与破坏性提示仍常驻页面。
- **插件页整合**：商店并入插件页，提供「已安装 / 商店」双视图与商店本地化。
- **登录代理**：OAuth 登录可指定 http/https/socks5 代理，仅存于本次会话。
- **模型目录同步**：认证文件页与系统页可刷新后端共享的模型目录。

同步到 v1.29.7 后新增：

- **配置面板**：新增 TLS 握手超时、入站请求体上限、会话重绑定策略与模型例外、SSE 首 token 前保活、模型目录（models.catalog / codex-catalog / devin-catalog）与部署 ID、Google(SIWC) OAuth 客户端配置及 OAuth 请求级错误规则（Copilot/Vertex 等）。
- **提供商**：支持 GitHub Copilot（设备码 OAuth 与配额）与 Google(SIWC) 提供商；Vertex 支持请求级错误规则、模型 OpenAPI 覆盖、原生连接池与 Claude 原生工具搜索配置。
- **配额管理**：Copilot 与 Google(SIWC) 配额卡片；Antigravity 校验链接保留；错误提示区分 403/404；时间线独立配额池标签；Codex 重置券按选择核销。
- **认证文件**：会话级凭据恢复与验证、批量删除与上传回执校验、SIWC 凭据状态、连接修订守卫写入。
- **日志**：有界且可取消的日志预览（2 MiB 上限流式读取）、筛选与选择器缓存优化。
- **路由**：会话重绑定策略配置、原生密钥身份与 ETag 校验保存、刷新期间占用草稿防护。
- **仪表盘 / 系统页**：流量桶按采样时间对齐、OpenAI 兼容按密钥计数；系统页模型搜索复制、版本检查与从「版本」连点 7 次打开请求日志开关。
- **配置文档**：源码保存绑定 YAML ETag（If-Match）、保留多文档尾段与原始换行符。
- **安全与存储**：配置/提供商/认证文件写入按连接与 ETag 校验；登出清空会话通知与确认弹窗；浏览器拒绝存储时仍可手动登录。

本次同步也排除了上游的赞助商卡片、推广注册链接与活动广告等内容（包括 fennoAI/qiniuCloud/aiCodeMirror/kimi 等推广提供商与快捷接入）。

升级到此版本后，旧版保存的登录凭据会按上游策略清除，需要重新输入管理密钥。新的本地存储格式不再依赖浏览器版本；它仍是可逆混淆。

## 技术栈

- React 19 + TypeScript 7.0
- Vite 8（单文件构建）
- Zustand（状态管理）
- Axios（HTTP 客户端）
- react-router v8（HashRouter）
- Motion（动效）
- CodeMirror 6（YAML 编辑器）
- SCSS Modules（样式）
- i18next（国际化）

## 多语言支持

目前支持七种语言：

- 英文 (en)
- 简体中文 (zh-CN)
- 繁体中文 (zh-TW)
- 俄文 (ru)
- 越南文 (vi)
- 韩文 (ko)
- 土耳其文 (tr)

界面语言会根据浏览器设置自动切换，也可在登录页或顶部语言菜单手动切换。

## 浏览器兼容性

- 构建目标：`ES2020`
- 支持 Chrome、Firefox、Safari、Edge 等现代浏览器
- 支持移动端响应式布局，可通过手机/平板访问

## 构建与发布说明

- 使用 Vite 输出 **单文件 HTML**（`dist/index.html`），资源全部内联（`vite-plugin-singlefile`）。
- 打 `vX.Y.Z` 标签会触发 `.github/workflows/release.yml`，发布 `dist/management.html`。
- 系统信息页显示的 UI 版本在构建期注入（优先使用环境变量 `VERSION`，否则使用 git tag / `package.json`）。

## 安全提示

- 启用“记住密码”时，管理密钥会存入浏览器 `localStorage`，并使用可逆的轻量混淆格式；这不是加密，仍应视为敏感信息。
- 客户端 API Key 备注仅保存在当前浏览器，按实例隔离，并通过 SHA-256 指纹关联密钥；备注存储不包含密钥原文。
- 建议使用独立浏览器配置/设备进行管理；开启远程管理时请谨慎评估暴露面。

## 常见问题

- **无法连接 / 401**：确认 API 地址与管理密钥；远程访问可能需要服务端开启远程管理。
- **反复输错密钥**：服务端可能对远程 IP 进行临时封禁。
- **日志页面不显示**：需要在“基础设置”里开启“写入日志文件”，导航项才会出现。
- **功能加载失败**：确认对应接口可访问，并检查反向代理与服务日志（如认证文件模型列表、排除模型、日志相关接口）。
- **OpenAI 提供商测试失败**：连通性测试通过后端执行，检查提供商地址、密钥、所选代理以及服务端网络。

## 开发命令

```bash
bun run dev        # 启动开发服务器
bun run build      # tsc + Vite 构建
bun run preview    # 本地预览 dist
bun run test       # Bun 测试套件
bun run lint       # oxlint（error 会导致失败）
bun run verify     # 测试 + lint + 构建
bun run format     # Prettier
bun run type-check # tsc --noEmit
```

### 关于 Lint 与 TypeScript 7

项目使用 TypeScript 7 作为唯一的 TypeScript（类型检查约 1.2s，此前 TS 6 约 11.5s）。
TS 7 移除了编译器 JS API，而 `typescript-eslint` 至今仍要求 TS 6（peer 范围为
`>=4.8.4 <6.1.0`，且上游尚未发布支持 TS 7 的版本），此前必须并存一份 TS 6 才能
运行 lint。为让 TS 7 单独工作，lint 改用 [oxlint](https://oxlint.rs)（Rust 实现，
自带解析器，不依赖 TypeScript）：

- 已逐一核对：原 ESLint 配置启用的 70 条规则中，69 条有同名 oxlint 规则；
  仅 `no-octal` 无对应项，但 `tsc` 已覆盖（八进制字面量与转义均报 TS1121/TS1487）。
- `.oxlintrc.json` 保留了原有的 `no-explicit-any`、`no-unused-vars`
  （`argsIgnorePattern: ^_`）与 `react-refresh/only-export-components`
  （`allowConstantExport`）设置，并对齐了严重级别。
- `lint` 脚本带 `--report-unused-disable-directives-severity=error`，与原先
  `eslint --report-unused-disable-directives` 一样会让陈旧的 disable 注释导致失败。
- React Compiler 系列检查（`set-state-in-effect`、`exhaustive-deps` 等）随 react
  插件提供，但原 ESLint 配置并未安装 `eslint-plugin-react-hooks`，因此这些检查
  此前从未运行。为保持切换行为中性，它们暂时关闭；它们确实指出了真问题，
  建议后续单独开启处理。

lint 耗时从约 8s 降到约 0.3s。

## 贡献

欢迎提 Issue 与 PR。建议附上：

- 复现步骤（服务端版本 + UI 版本）
- UI 改动截图
- 验证记录（`bun run verify`，以及按需单独运行的 `bun run type-check`）

## 许可证

MIT
