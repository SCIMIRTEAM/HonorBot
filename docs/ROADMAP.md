# HonorBot 适配缺口

English summary: this tree is NapCatQQ commit `5769479c6c` (2024-11-21, package 4.1.12, Apache-2.0). Its QQ version tables stop around build `29456` (Windows `9.9.16-29456`, Linux `3.2.13-29456`, macOS `6.9.59-29456`). The last NapCat release before the upstream wipe, v4.18.42 in 2026-11, was reported to support QQ Windows `9.9.37-54276` and Linux `3.2.34-53644`. Current QQ is about Windows `9.9.38.55173` and Linux `3.2.36`. HonorBot does not support those builds yet. Later NapCat source (commit `445d331ac4`, 2024-11-23, onward) is under a license that forbids publishing modifications, so this roadmap describes only what the Apache snapshot already does and what a maintainer must rediscover on a real QQ install.

## 这份代码能认到的 QQ

静态表在：

- `src/core/external/offset.json`：键是 `<完整版本>-<arch>`，例如 `9.9.16-29456-x64`、`3.2.13-29456-arm64`。值只有 `recv` 和 `send` 两个短字符串。表里最新的构建号是 `29456`。
- `src/core/external/appid.json`：键是完整版本，例如 `9.9.16-29456`，值是 `{ appid, qua }`。同样停在 `29456` 一带（Windows `9.9.16`、Linux `3.2.13`、macOS `6.9.59`）。

没有这些行的 QQ 版本，Packet 后端会直接拒绝加载。OneBot 动作名不会因此改变，但依赖 NT 新接口的功能会在运行时失败。

## 版本是怎么读出来的

逻辑在 `src/common/qq-basic-info.ts` 和 `src/common/helper.ts`，全部是读本机已经安装的 QQ，不是联网查询。

1. 找「快更」配置：
   - Windows：`<QQ.exe 所在目录>/versions/config.json`
   - macOS：`~/Library/Application Support/QQ/versions/config.json`
   - Linux：`~/.config/QQ/versions/config.json`
   - 找不到时再试旧路径 `<QQ>/resources/app/versions/config.json`
2. 读到了就用其中的 `curVersion` 和 `buildId`。读不到就用写死的默认值（Linux `3.2.12.28060`，macOS `6.9.53.28060`，Windows `9.9.15-28131`）。这些默认值只是 2024 年的占位，不是当前 QQ。
3. 再用版本号去找 `package.json`：
   - Windows：`versions/<curVersion>/resources/app/package.json`，旧布局则是 `resources/app/versions/<curVersion>/package.json`
   - Linux：`resources/app/package.json`
   - macOS：`../Resources/app/package.json`
4. 构建号优先用快更配置里的 `buildId`，否则用这个 `package.json` 的 `buildVersion`。完整版本字符串同样优先 `curVersion`，否则 `package.json` 的 `version`。

维护者要做的第一件事：在一台装了目标 QQ 的 Windows 和 Linux 机器上确认这些路径还在。QQ 后续安装器改过目录的话，要改 `getQQVersionConfigPath` / `getQQPackageInfoPath`，这一步用文件管理器就能核对，不必先做逆向。

## Appid

`getAppidV2()` 按这个顺序：

1. 用完整版本字符串查 `appid.json`。命中就返回表里的 `appid` 和 `qua`。
2. 未命中时打开该版本的 `major.node`（路径规则与 `wrapper.node` 相同，见 `getMajorPath`），在文件里搜索字节序列 `A4 09 00 00 00 35`，把它后面、下一个 `0x00` 之前的 UTF-8 文本当作 appid。`qua` 则退回 `V1_WIN_<版本>_<构建号>_GW_B` 这种拼接（Linux 是 `V1_LNX_`，macOS 是 `V1_MAC_`）。
3. 再失败就用写死的旧 appid（Windows `537246092`，Linux/macOS `537246140`），并打日志说明这个版本兼容性差。

维护者：先把第 1 步的版本字符串从真实安装里抄下来，在 `appid.json` 加一行。如果 `major.node` 里已经找不到 `A4 09 00 00 00 35`，第 2 步失效。**那就是要在真实 QQ 安装上做的逆向**：确认 appid 现在放在哪个模块、用什么标记包围。不要从 2024-11-23 之后的 NapCat 表里抄 appid。

## Offset（Packet 的 send / recv）

`src/core/apis/packet.ts` 的 `InitSendPacket` 只做查表：

```text
offset.json[完整版本 + "-" + 进程 arch]
```

命中则把 `recv`、`send` 两个字符串交给 `PacketClientSession.init`，最终传到原生模块的 `InitHook(send, recv, callback)`。未命中就报错并放弃 Packet 后端。快照里这两个字符串是 7 个十六进制字符一类的地址文本，代码**不会**扫描 QQ 二进制去算它们。

因此每支持一个新的 QQ 构建，就要为那个精确的版本字符串和 CPU 架构加一行。**这一行的两个地址必须在对应的 Windows 或 Linux QQ 安装上逆向得到**（发送函数和接收函数落在哪）。本仓库没有签名扫描器，也不提供从旧地址外推新地址的方法。2024-11-23 之后 NapCat 的 offset 表不能搬过来。

没有对应 `.node` 时，即使表里有行，原生模块也加载不了。见下一节。

## QQ 自带的 wrapper.node

`loadQQWrapper` 按版本目录 `dlopen` QQ 自己的 `wrapper.node`（Windows 在 `versions/<版本>/wrapper.node`，并兼容几种旧相对路径；Linux / macOS 在 Resources/app 下）。这是 QQ 的文件，不是 HonorBot 发布的。TypeScript 侧对导出函数的假设散落在 `src/core` 的接口里。QQ 改导出名称或参数时，要对照一台真实客户端里的 `wrapper.node` 改这些调用。**这也是逆向，不能用后续 NapCat 的封装直接替换。**

## 不在仓库里、但运行时需要的二进制

| 缺口 | 原因 | 维护者要做的 |
| --- | --- | --- |
| `MoeHoo.<平台>.<架构>.node` | 快照里的原生插件没有许可证和源码 | 按 `src/native/packet/README.md` 的 `InitHook` / `SendPacket` 接口自己提供。新 QQ 几乎一定要配合新的 send/recv 地址重做这份插件。**需要真实安装上的逆向。** |
| `HonorBotWinBootMain.exe` 与 `HonorBotWinBootHook.dll` | 快照里的 Windows 注入器没有许可证 | 启动脚本只负责找这两个文件名。注入 QQ 进程的实现要自己写。**需要在真实 Windows QQ 上逆向。** |
| Framework 用的 wrapper hook | `napcat.cjs` 文件头禁止 NapCat 以外使用，未导入 | 提供导出 `NCgetWebUiUrl()` 的 `honorbot-wrapper-hook.cjs`，或设置 `HONORBOT_WRAPPER_HOOK`。真正挂钩 `wrapper.node` 的那部分逻辑不在本仓库。**需要逆向。** |

Shell 模式的 OneBot 进程入口是构建出的 `honorbot.mjs`（源文件 `src/shell/honorbot.ts`）。Framework 模式的入口是 `src/framework/honorbot.ts`。两边在没有上述二进制时都能**编译**，不能在当前 QQ 上完整跑起来。

## QQ 协议本身的漂移

`src/core/packet/transformer/proto` 里的字段号停在 2024-11。登录、消息元素、文件、highway 上传、rkey 都可能在 `9.9.37` / `3.2.34` 之后改过。现象会是：版本和 offset 都接上了，但某个 OneBot 动作返回空或报解析错误。

处理方式：在真实客户端上抓该动作对应的包，对照现有 proto 结构改**这一份**字段定义。不要把后续 NapCat 的 proto 文件拷进来或按它改写。

OneBot 11 的动作名和事件外形保持不动，这样已经接在 OneBot 上的机器人（包括只使用标准动作的 Future 类机器人）不用改协议。变的是 HonorBot 怎么把这些动作实现到新的 QQ NT 上。

## 建议的顺序

1. 在目标 Windows QQ 和 Linux QQ 上核对版本配置和 `package.json` 路径，记下真实的完整版本字符串。
2. 为这个字符串补 `appid.json`。只有 `major.node` 标记失效时才做 appid 逆向。
3. 在同一构建、同一 CPU 架构上逆向 send/recv，写入 `offset.json`。
4. 按现有接口做出或接上 Packet 原生模块和（Windows）启动器 /（Framework）wrapper hook。
5. 用 OneBot 11 动作把登录、收发消息、群管理、文件跑一遍，失败的 NT 接口再在那台机器上查。
6. 全程不要读取或移植 `445d331ac4` 及之后的 NapCat 代码，也不要引入 GPL 项目的源码。

## 明确必须在真实 QQ 安装上做的事

- 确认 2026 年的 QQ 是否还把版本写在 `versions/config.json` 和 `resources/app/package.json`。
- 为 Windows `9.9.38.55173`、Linux `3.2.36`（以及你实际要支持的每一个构建号）测量 appid。若 `major.node` 的字节标记还在，可以沿用快照里的扫描；标记没了就要重新找。
- 为每个构建号和 arch 测量 Packet 的 `recv` / `send` 地址。快照没有自动算法。
- 确认 `wrapper.node` 的导出是否还跟 `src/core` 的调用一致。
- 为该二进制实现原生 hook 和 Windows 注入器。旧的 `.node` / `.dll` / `.exe` 既没有许可证，也不能假设在新 QQ 上仍能加载。
