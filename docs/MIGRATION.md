# NapCat 配置迁移到 HonorBot

OneBot 11 的动作名和事件字段没有改。`send_group_msg`、`get_login_info`，以及扩展动作 `nc_get_rkey`、`nc_get_packet_status`、`nc_get_user_status` 仍是原来的字符串。`onebot11.json` / `onebot11_<QQ号>.json` 文件名也不变。

下面这些是产品名，需要改文件名或接受新的默认值。

| NapCat（2024-11 快照） | HonorBot |
| --- | --- |
| `config/napcat.json` | `config/honorbot.json` |
| `config/napcat_<QQ号>.json` | `config/honorbot_<QQ号>.json` |
| macOS 数据目录 `~/Library/Application Support/QQ/NapCat` | `.../QQ/HonorBot` |
| 账号目录下的 `NapCat/temp` | `HonorBot/temp` |
| 环境变量 `NAPCAT_*`（例如 `NAPCAT_BUILDSYS`） | `HONORBOT_*` |
| 日志与启动文案里的 `[NapCat]` | `[HonorBot]` |
| `get_version_info` 的 `app_name` | `HonorBot.Onebot`（原来是 `NapCat.Onebot`） |
| `app_version` | `0.1.0`（快照包版本是 `4.1.12`，见 NOTICE） |
| `NapCatWinBootMain.exe` / `NapCatWinBootHook.dll` | 不随仓库发布。脚本改为寻找 `HonorBotWinBootMain.exe` / `HonorBotWinBootHook.dll` |
| WebUI 标题 | `HonorBot WebUI` |

`honorbot.json` 里的键没有改名：`fileLog`、`consoleLog`、`fileLogLevel`、`consoleLogLevel`、`packetBackend`、`packetServer`。

如果 `honorbot_<QQ号>.json` 还不存在，而同目录有 `napcat_<QQ号>.json`，启动时会复制一份到新文件名并打一行日志。macOS 数据目录不会自动搬迁，请自行把 `QQ/NapCat` 拷到 `QQ/HonorBot`。

文件 id 里的前缀仍然是 `NapCatOneBot|`。这是线上格式，不是配置项，旧的 file id 可以继续解。

`get_version_info` 会报告新的 `app_name` / `app_version`。只按 OneBot 11 动作和事件工作的机器人不用改。如果机器人用 `app_name == "NapCat.Onebot"` 做分支，要改成识别 `HonorBot.Onebot`。

# NapCat config migration

OneBot 11 action names and event shapes are unchanged, including `send_group_msg`, `get_login_info`, and the extension actions `nc_get_rkey`, `nc_get_packet_status`, and `nc_get_user_status`. `onebot11.json` and `onebot11_<uin>.json` keep their names.

Rename the product files:

- `config/napcat.json` to `config/honorbot.json`
- `config/napcat_<uin>.json` to `config/honorbot_<uin>.json`
- macOS data directory `~/Library/Application Support/QQ/NapCat` to `.../QQ/HonorBot`
- account temp directory `NapCat/temp` to `HonorBot/temp`
- environment variables `NAPCAT_*` to `HONORBOT_*`

Keys inside `honorbot.json` are the same: `fileLog`, `consoleLog`, `fileLogLevel`, `consoleLogLevel`, `packetBackend`, `packetServer`.

On startup, if `honorbot_<uin>.json` is missing and `napcat_<uin>.json` is present in the same directory, HonorBot copies it and logs the path. The macOS data directory is not moved automatically.

`get_version_info` now returns `app_name: "HonorBot.Onebot"` and `app_version: "0.1.0"`. File ids still use the `NapCatOneBot|` prefix so previously issued ids decode.
