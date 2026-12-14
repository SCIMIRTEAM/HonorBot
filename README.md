# HonorBot

HonorBot 是一个社区维护的 OneBot 11 框架，用来把 QQ NT 桌面客户端上的能力暴露给机器人。它从 NapCatQQ 最后一份 Apache-2.0 快照改名而来，协议动作和事件格式保持 OneBot 11，已经接在 OneBot 上的机器人可以继续用原来的动作名。

**状态：早期。还不能对接当前的 QQ NT。** 导入的代码只认识 2024-11 前后的 QQ 构建（表内最新构建号 `29456`，大约是 Windows `9.9.16`、Linux `3.2.13`、macOS `6.9.59`）。2026-11 的最后一版 NapCat（v4.18.42）所支持的 Windows `9.9.37-54276`、Linux `3.2.34-53644`，以及更新的 Windows `9.9.38.55173`、Linux `3.2.36`，都不在表里。缺什么、要在真实 QQ 安装上核对什么，写在 [docs/ROADMAP.md](docs/ROADMAP.md)。

## 来源和许可证

- 源提交：[`5769479c6c917f0ce9636365f5dc0c61245d7c1a`](https://github.com/XingYunStar/NapCatQQ/commit/5769479c6c917f0ce9636365f5dc0c61245d7c1a)（2024-11-21，包版本 4.1.12）
- 该提交的 `LICENSE` 已核对为 Apache License 2.0
- 完整历史归档：<https://github.com/XingYunStar/NapCatQQ>
- 下一次提交 `445d331ac4`（2024-11-23）把许可证换成了禁止公开再发布修改版的 Limited Redistribution License。本仓库不包含那次及之后的代码

HonorBot 本身以 Apache-2.0 发布，见 [LICENSE](LICENSE) 和 [NOTICE](NOTICE)。少数文件保留自己的许可证（`tea.ts` 为 MPL-2.0，`external/liteloader-qqnt` 为 MIT）。

从 NapCat 配置迁过来：见 [docs/MIGRATION.md](docs/MIGRATION.md)。

## 构建

需要 Node.js 22（CI 使用 22）和 npm。

```bash
npm ci
npm ci --prefix honorbot.webui
npm test
npm run build:shell
npm run build:framework
```

第一次如果还没有 lockfile，把 `npm ci` 换成 `npm install`。

- `build:shell` 产出独立进程入口 `dist/honorbot.mjs`
- `build:framework` 产出给 LiteLoader 式加载用的同一份服务端，并带上 `liteloader.cjs`
- WebUI 静态文件在 `dist/static`

仓库不包含这些运行时文件，需要你自己提供，说明见对应 README：

- Packet 原生插件 `MoeHoo.<平台>.<架构>.node` 或环境变量 `HONORBOT_PACKET_NODE`（[src/native/packet/README.md](src/native/packet/README.md)）
- Windows 启动器 `HonorBotWinBootMain.exe` 与 `HonorBotWinBootHook.dll`（[launcher/README.md](launcher/README.md)）
- Framework 钩子 `HONORBOT_WRAPPER_HOOK` 或 `honorbot-wrapper-hook.cjs`

没有它们时项目仍然可以编译。在最新 QQ 上登录不在本仓库的完成范围内。

## 测试

```bash
npm test
npm run test:sha1
```

`npm test` 跑 protobuf 编解码的往返测试。`test:sha1` 是快照里原有的 `sha1Stream` 脚本（循环很多，输出很长）。

---

# HonorBot

HonorBot is a community-maintained OneBot 11 framework for the QQ NT desktop client. It is the Apache-2.0 NapCatQQ snapshot, renamed. OneBot 11 action names and event shapes are unchanged, so an existing OneBot bot keeps the same API.

**Status: early. It does not yet support current QQ NT.** The imported tables know QQ builds around `29456` (Windows `9.9.16`, Linux `3.2.13`, macOS `6.9.59` as of November 2024). They do not list the builds last reported for NapCat v4.18.42 (Windows `9.9.37-54276`, Linux `3.2.34-53644`) or newer clients such as Windows `9.9.38.55173` and Linux `3.2.36`. See [docs/ROADMAP.md](docs/ROADMAP.md).

## Origin and license

- Source commit: [`5769479c6c917f0ce9636365f5dc0c61245d7c1a`](https://github.com/XingYunStar/NapCatQQ/commit/5769479c6c917f0ce9636365f5dc0c61245d7c1a) (2024-11-21, package version 4.1.12)
- The `LICENSE` file at that commit is the Apache License, Version 2.0
- Full-history archive: <https://github.com/XingYunStar/NapCatQQ>
- The next commit, `445d331ac4` (2024-11-23), switches to a Limited Redistribution License that forbids publishing modified code. Nothing from that commit or later is in this repository

HonorBot is Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). `tea.ts` stays MPL-2.0. `external/liteloader-qqnt` stays MIT.

NapCat config migration: [docs/MIGRATION.md](docs/MIGRATION.md).

## Build

Node.js 22 and npm.

```bash
npm ci
npm ci --prefix honorbot.webui
npm test
npm run build:shell
npm run build:framework
```

Use `npm install` instead of `npm ci` if you do not have a lockfile yet.

`build:shell` writes `dist/honorbot.mjs`. `build:framework` writes the LiteLoader-style bundle. The WebUI is in `dist/static`.

These runtime pieces are not in the repository; supply them yourself:

- Packet addon `MoeHoo.<platform>.<arch>.node`, or `HONORBOT_PACKET_NODE` ([src/native/packet/README.md](src/native/packet/README.md))
- Windows boot files `HonorBotWinBootMain.exe` and `HonorBotWinBootHook.dll` ([launcher/README.md](launcher/README.md))
- Framework hook via `HONORBOT_WRAPPER_HOOK` or `honorbot-wrapper-hook.cjs`

The project still compiles without them. Driving the newest QQ client is future work, described in the roadmap, and is not done by copying later NapCat code.
