/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { OB11BaseNoticeEvent } from './OB11BaseNoticeEvent';
import { HonorBotCore } from '@/core';

export abstract class OB11GroupNoticeEvent extends OB11BaseNoticeEvent {
    group_id: number;
    user_id: number;

    constructor(core: HonorBotCore, group_id: number, user_id: number) {
        super(core);
        this.group_id = group_id;
        this.user_id = user_id;
    }
}
