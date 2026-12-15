REM Copyright 2024 Mlikiowa and NapCatQQ contributors.
REM Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
REM Modified by HonorBot contributors, 2026.
REM Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
REM (product rename to HonorBot and related HonorBot edits).

@echo off
chcp 65001
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Administrator mode detected.
) else (
    echo Please run this script in administrator mode.
    powershell -Command "Start-Process 'cmd.exe' -ArgumentList '/c cd /d \"%cd%\" && \"%~f0\" %1' -Verb runAs" 
    exit
)

set HONORBOT_PATCH_PACKAGE=%cd%\qqnt.json
set HONORBOT_LOAD_PATH=%cd%\loadHonorBot.js
set HONORBOT_INJECT_PATH=%cd%\HonorBotWinBootHook.dll
set HONORBOT_LAUNCHER_PATH=%cd%\HonorBotWinBootMain.exe
set HONORBOT_MAIN_PATH=%cd%\honorbot.mjs
:loop_read
for /f "tokens=2*" %%a in ('reg query "HKEY_LOCAL_MACHINE\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\QQ" /v "UninstallString"') do (
    set RetString=%%b
    goto :honorbot_boot
)

:honorbot_boot
for %%a in ("%RetString%") do (
    set "pathWithoutUninstall=%%~dpa"
)

SET QQPath=%pathWithoutUninstall%QQ.exe

if not exist "%QQpath%" (
    echo provided QQ path is invalid: %QQpath%
    pause
    exit /b
)
set HONORBOT_MAIN_PATH=%HONORBOT_MAIN_PATH:\=/%
echo (async () =^> {await import("file:///%HONORBOT_MAIN_PATH%")})() > "%HONORBOT_LOAD_PATH%"

if not exist "%HONORBOT_LAUNCHER_PATH%" (
    echo [HonorBot] Windows boot helper is not shipped. Place your own HonorBotWinBootMain.exe here. See launcher/README.md.
    pause
    exit /b 1
)
if not exist "%HONORBOT_INJECT_PATH%" (
    echo [HonorBot] Inject helper is not shipped. Place your own HonorBotWinBootHook.dll here. See launcher/README.md.
    pause
    exit /b 1
)
"%HONORBOT_LAUNCHER_PATH%" "%QQPath%" "%HONORBOT_INJECT_PATH%" %1

REM "%HONORBOT_LAUNCHER_PATH%" "%QQPath%" "%HONORBOT_INJECT_PATH%" 123456