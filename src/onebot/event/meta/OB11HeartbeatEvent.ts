/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { OB11BaseMetaEvent } from './OB11BaseMetaEvent';
import { HonorBotCore } from '@/core';

interface HeartbeatStatus {
    online: boolean | undefined,
    good: boolean
}

export class OB11HeartbeatEvent extends OB11BaseMetaEvent {
    meta_event_type = 'heartbeat';
    status: HeartbeatStatus;
    interval: number;

    public constructor(core: HonorBotCore, interval: number, isOnline: boolean, isGood: boolean) {
        super(core);
        this.interval = interval;
        this.status = {
            online: isOnline,
            good: isGood,
        };
    }
}
