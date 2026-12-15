/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { HonorBotCore } from "@/core";

export interface NapCoreCompatBasicInfo {
    readonly uin: number;
    readonly uid: string;
    readonly uin2uid: (uin: number) => Promise<string>;
    readonly uid2uin: (uid: string) => Promise<number>;
    readonly sendSsoCmdReqByContend: (cmd: string, trace_id: string) => Promise<void>;
}

export class NapCoreContext {
    private readonly core: HonorBotCore;

    constructor(core: HonorBotCore) {
        this.core = core;
    }

    get logger() {
        return this.core.context.logger;
    }

    get basicInfo() {
        return {
            uin: +this.core.selfInfo.uin,
            uid: this.core.selfInfo.uid,
            uin2uid: (uin: number) => this.core.apis.UserApi.getUidByUinV2(String(uin)).then(res => res ?? ''),
            uid2uin: (uid: string) => this.core.apis.UserApi.getUinByUidV2(uid).then(res => +res),
        } as NapCoreCompatBasicInfo;
    }

    get config() {
        return this.core.configLoader.configData;
    }

    sendSsoCmdReqByContend = (cmd: string, trace_id: string) => this.core.context.session.getMsgService().sendSsoCmdReqByContend(cmd, trace_id);
}
