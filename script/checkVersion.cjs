/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

const fs = require("fs");
const process = require("process");

console.log("[HonorBot] [CheckVersion] 开始检测当前仓库版本...");
try {
  const packageJson = require("../package.json");
  const manifsetJson = require("../manifest.json");

  const currentVersion = packageJson.version;
  const targetVersion = process.env.VERSION;

  const manifestCurrentVersion = manifsetJson.version;
  const manifestTargetVersion = process.env.VERSION;

  console.log("[HonorBot] [CheckVersion] currentVersion:", currentVersion, "targetVersion:", targetVersion);
  console.log("[HonorBot] [CheckVersion] manifestCurrentVersion:", manifestCurrentVersion, "manifestTargetVersion:", manifestTargetVersion);

  // 验证 targetVersion 格式
  if (!targetVersion || typeof targetVersion !== 'string') {
    console.log("[HonorBot] [CheckVersion] 目标版本格式不正确或未设置！");
    return;
  }
  // 验证 manifestTargetVersion 格式
  if (!manifestTargetVersion || typeof manifestTargetVersion !== 'string') {
    console.log("[HonorBot] [CheckVersion] manifest目标版本格式不正确或未设置！");
    return;
  }

  // 写入脚本文件的统一函数
  const writeScriptToFile = (content) => {
    fs.writeFileSync("./checkVersion.sh", content, { flag: 'w' });
    console.log("[HonorBot] [CheckVersion] checkVersion.sh 文件已更新。");
  };

  if (currentVersion === targetVersion && manifestCurrentVersion === manifestTargetVersion) {
    // 不需要更新版本，写入一个简单的脚本
    const simpleScript = "#!/bin/bash\necho \"CheckVersion Is Done\"";
    writeScriptToFile(simpleScript);
  } else {
    console.log("[HonorBot] [CheckVersion] package.json / manifest.json 与 VERSION 不一致。请手工更新版本号，本脚本不会改写 git 身份或推送分支。");
    process.exitCode = 1;
  }
} catch (error) {
  console.log("[HonorBot] [CheckVersion] 检测过程中发生错误：", error);
}