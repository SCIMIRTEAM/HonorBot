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

export class OB11ProfileLikeEvent extends OB11BaseNoticeEvent {
    notice_type = 'notify';
    sub_type = 'profile_like';
    operator_id: number;
    operator_nick: string;
    times: number;
    time: number;

    constructor(core: HonorBotCore, operatorId: number, operatorNick: string, times: number, time: number) {
        super(core);
        this.operator_id = operatorId;
        this.operator_nick = operatorNick;
        this.times = times;
        this.time = time;
    }
}
