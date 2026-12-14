/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { HonorBotCore } from '@/core';

export enum EventType {
    META = 'meta_event',
    REQUEST = 'request',
    NOTICE = 'notice',
    MESSAGE = 'message',
    MESSAGE_SENT = 'message_sent',
}

export abstract class OneBotEvent {
    time = Math.floor(Date.now() / 1000);
    self_id: number;
    abstract post_type: EventType;

    constructor(core: HonorBotCore) {
        this.self_id = parseInt(core.selfInfo.uin);
    }
}
