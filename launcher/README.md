# Windows 启动脚本

这些 `.bat` 会写 `loadHonorBot.js`，再调用旁边的启动器把 QQ 拉起来。

HonorBot **不附带** 原来的 `NapCatWinBootMain.exe` 和 `NapCatWinBootHook.dll`。快照里的这两个文件没有许可证文本，不能放进 Apache-2.0 仓库。

脚本现在寻找：

- `HonorBotWinBootMain.exe`（环境变量思路上对应原来的 launcher）
- `HonorBotWinBootHook.dll`

文件不在目录里时脚本会退出并提示。你需要自己提供兼容的启动器，调用形式与快照相同：

```text
HonorBotWinBootMain.exe <QQ.exe 路径> <HonorBotWinBootHook.dll 路径> [快速登录 QQ 号]
```

不要把 2024-11-23 之后 NapCat 仓库里的二进制拿来填这个空位。那些提交已经换成限制再分发的许可证。见 `docs/ROADMAP.md`。

# Windows launchers

The batch files write `loadHonorBot.js` and then run a boot helper. HonorBot does not ship `NapCatWinBootMain.exe` or `NapCatWinBootHook.dll` from the snapshot: those binaries had no license text.

Place your own `HonorBotWinBootMain.exe` and `HonorBotWinBootHook.dll` next to the scripts. The expected command line is the boot helper, the QQ executable, the hook DLL, and an optional quick-login uin. Do not fill this gap with binaries taken from NapCat commits after 2024-11-23.
