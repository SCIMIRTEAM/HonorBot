/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { OneBotConfig } from '@/onebot/config/config';

interface LoginRuntimeType {
    LoginCurrentTime: number;
    LoginCurrentRate: number;
    QQLoginStatus: boolean;
    QQQRCodeURL: string;
    QQLoginUin: string;
    HonorBotHelper: {
        onQuickLoginRequested: (uin: string) => Promise<{ result: boolean; message: string }>;
        onOB11ConfigChanged: (ob11: OneBotConfig) => Promise<void>;
        QQLoginList: string[];
    };
}

const LoginRuntime: LoginRuntimeType = {
    LoginCurrentTime: Date.now(),
    LoginCurrentRate: 0,
    QQLoginStatus: false, //已实现 但太傻了 得去那边注册个回调刷新
    QQQRCodeURL: '',
    QQLoginUin: '',
    HonorBotHelper: {
        onOB11ConfigChanged: async () => {
            return;
        },
        onQuickLoginRequested: async () => {
            return { result: false, message: '' };
        },
        QQLoginList: [],
    },
};

export const WebUiDataRuntime = {
    checkLoginRate: async function (RateLimit: number): Promise<boolean> {
        LoginRuntime.LoginCurrentRate++;
        //console.log(RateLimit, LoginRuntime.LoginCurrentRate, Date.now() - LoginRuntime.LoginCurrentTime);
        if (Date.now() - LoginRuntime.LoginCurrentTime > 1000 * 60) {
            LoginRuntime.LoginCurrentRate = 0; //超出时间重置限速
            LoginRuntime.LoginCurrentTime = Date.now();
            return true;
        }
        return LoginRuntime.LoginCurrentRate <= RateLimit;
    },

    getQQLoginStatus: async function (): Promise<boolean> {
        return LoginRuntime.QQLoginStatus;
    },

    setQQLoginStatus: async function (status: boolean): Promise<void> {
        LoginRuntime.QQLoginStatus = status;
    },

    setQQLoginQrcodeURL: async function (url: string): Promise<void> {
        LoginRuntime.QQQRCodeURL = url;
    },

    getQQLoginQrcodeURL: async function (): Promise<string> {
        return LoginRuntime.QQQRCodeURL;
    },

    setQQLoginUin: async function (uin: string): Promise<void> {
        LoginRuntime.QQLoginUin = uin;
    },

    getQQLoginUin: async function (): Promise<string> {
        return LoginRuntime.QQLoginUin;
    },

    getQQQuickLoginList: async function (): Promise<any[]> {
        return LoginRuntime.HonorBotHelper.QQLoginList;
    },

    setQQQuickLoginList: async function (list: string[]): Promise<void> {
        LoginRuntime.HonorBotHelper.QQLoginList = list;
    },

    setQuickLoginCall(func: (uin: string) => Promise<{ result: boolean; message: string }>): void {
        LoginRuntime.HonorBotHelper.onQuickLoginRequested = func;
    },

    requestQuickLogin: async function (uin: string): Promise<{ result: boolean; message: string }> {
        return await LoginRuntime.HonorBotHelper.onQuickLoginRequested(uin);
    },

    setOnOB11ConfigChanged: async function (func: (ob11: OneBotConfig) => Promise<void>): Promise<void> {
        LoginRuntime.HonorBotHelper.onOB11ConfigChanged = func;
    },

    setOB11Config: async function (ob11: OneBotConfig): Promise<void> {
        await LoginRuntime.HonorBotHelper.onOB11ConfigChanged(ob11);
    },
};
