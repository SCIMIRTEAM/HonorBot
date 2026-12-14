/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { InstanceContext, HonorBotCore } from '@/core';

export class NTQQSystemApi {
    context: InstanceContext;
    core: HonorBotCore;

    constructor(context: InstanceContext, core: HonorBotCore) {
        this.context = context;
        this.core = core;
    }

    async hasOtherRunningQQProcess() {
        return this.core.util.hasOtherRunningQQProcess();
    }

    async ocrImage(filePath: string) {
        return this.context.session.getNodeMiscService().wantWinScreenOCR(filePath);
    }

    async translateEnWordToZn(words: string[]) {
        return this.context.session.getRichMediaService().translateEnWordToZn(words);
    }

    async getOnlineDev() {
        this.context.session.getMsgService().getOnLineDev();
    }

    async getArkJsonCollection(cid: string) {
        return await this.core.eventWrapper.callNoListenerEvent('NodeIKernelCollectionService/collectionArkShare', '1717662698058');
    }

    async bootMiniApp(appFile: string, params: string) {
        await this.context.session.getNodeMiscService().setMiniAppVersion('2.16.4');
        return this.context.session.getNodeMiscService().startNewMiniApp(appFile, params);
    }
}
