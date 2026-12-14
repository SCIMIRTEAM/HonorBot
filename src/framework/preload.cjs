/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

const { contextBridge } = require('electron');
const { ipcRenderer } = require('electron');

const honorbot = {
    getWebUiUrl: async () => {
        return ipcRenderer.invoke('honorbot_get_webtoken');
    },
};
// 在window对象下导出只读对象
contextBridge.exposeInMainWorld('honorbot', honorbot);
