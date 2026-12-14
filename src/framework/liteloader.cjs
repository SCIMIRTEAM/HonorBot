/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

// LiteLoader 需要提供部分 IPC 接口，以便于其他插件调用。
// 快照里的 src/framework/napcat.cjs 文件头写明「禁止除 NapCat 外任何地方使用」，
// 因此 HonorBot 不附带该混淆钩子。用户可自行提供实现了 NCgetWebUiUrl() 的模块。
const { ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');

function loadWrapperHook() {
    const fromEnv = process.env.HONORBOT_WRAPPER_HOOK;
    const candidate = fromEnv && fromEnv.length > 0
        ? fromEnv
        : path.join(__dirname, 'honorbot-wrapper-hook.cjs');
    if (fs.existsSync(candidate)) {
        return require(candidate);
    }
    return {
        NCgetWebUiUrl() {
            throw new Error(
                '[HonorBot] 未加载 QQ wrapper hook。设置 HONORBOT_WRAPPER_HOOK，或在同目录放置导出 NCgetWebUiUrl() 的 honorbot-wrapper-hook.cjs。见 docs/ROADMAP.md。',
            );
        },
    };
}

const hook = loadWrapperHook();
ipcMain.handle('honorbot_get_webtoken', async () => hook.NCgetWebUiUrl());
