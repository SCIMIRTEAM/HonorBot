# Packet 原生模块

`NativePacketClient` 通过 `process.dlopen` 加载一个原生插件。快照里的 `MoeHoo.<platform>.<arch>.node` 没有许可证、也没有源码，仓库不包含这些文件。

你需要自己提供插件，并满足 `src/core/packet/client/nativeClient.ts` 里的 `NativePacketExportType`：

- `InitHook(send, recv, callback) -> boolean`
  - `send` / `recv` 是 `offset.json` 里该 QQ 版本的两个字符串（快照里是短的地址样式文本）
  - `callback(type, uin, cmd, seq, hex_data)`：`type === 0` 表示发出，`type === 1` 表示收到
- `SendPacket(cmd, data, trace_id_md5)`

默认路径（相对构建产物里的 `moehoo/` 目录）：

```text
MoeHoo.win32.x64.node
MoeHoo.linux.x64.node
MoeHoo.linux.arm64.node
MoeHoo.darwin.x64.node
MoeHoo.darwin.arm64.node
```

也可以把绝对路径放到环境变量 `HONORBOT_PACKET_NODE`。文件不存在时 Packet 后端不可用，OneBot 里不依赖 Packet 的动作仍可编译；运行时那些动作会失败。

新的 QQ 构建几乎一定需要新的偏移和一份针对该二进制重新做的原生模块。这必须在真实的 Windows 或 Linux QQ 安装上逆向，不能从 2024-11-23 之后的 NapCat 源码移植。见 `docs/ROADMAP.md`。

# Packet native module

HonorBot does not ship the snapshot's `MoeHoo.*.node` addons. Supply a module that exports `InitHook(send, recv, callback)` and `SendPacket(cmd, data, traceIdMd5)`, either at `moehoo/MoeHoo.<platform>.<arch>.node` next to the built entry or via `HONORBOT_PACKET_NODE`. `send` and `recv` are the strings from `offset.json` for that QQ build. Building a module for a newer QQ client requires reverse engineering that install.
