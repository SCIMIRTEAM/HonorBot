/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { HonorBotCore } from '@/core';
import { HonorBotOneBot11Adapter } from '@/onebot';
import { OB11ProfileLikeEvent } from '../event/notice/OB11ProfileLikeEvent';
import { decodeProfileLikeTip } from "@/core/helper/adaptDecoder";

export class OneBotUserApi {
    obContext: HonorBotOneBot11Adapter;
    core: HonorBotCore;

    constructor(obContext: HonorBotOneBot11Adapter, core: HonorBotCore) {
        this.obContext = obContext;
        this.core = core;
    }
    
    async parseLikeEvent(wrappedBody: Uint8Array): Promise<OB11ProfileLikeEvent | undefined> {
        const likeTip = decodeProfileLikeTip(Uint8Array.from(wrappedBody));
        if (likeTip?.msgType !== 0 || likeTip?.subType !== 203) return;
        this.core.context.logger.logDebug("收到点赞通知消息");
        const likeMsg = likeTip.content.msg;
        if (!likeMsg) return;
        const detail = likeMsg.detail;
        if (!detail) return;
        const times = detail.txt.match(/\d+/) ?? "0";
        return new OB11ProfileLikeEvent(
            this.core,
            Number(detail.uin),
            detail.nickname,
            parseInt(times[0], 10),
            likeMsg.time,
        );
    }
}
