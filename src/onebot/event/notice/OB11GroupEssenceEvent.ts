/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { OB11GroupNoticeEvent } from './OB11GroupNoticeEvent';
import { HonorBotCore } from '@/core';

export class OB11GroupEssenceEvent extends OB11GroupNoticeEvent {
    notice_type = 'essence';
    message_id: number;
    sender_id: number;
    operator_id: number;
    sub_type: 'add' | 'delete' = 'add';


    constructor(core: HonorBotCore, groupId: number, message_id: number, sender_id: number, operator_id: number) {
        super(core, groupId, sender_id);
        this.group_id = groupId;
        this.operator_id = operator_id;
        this.message_id = message_id;
        this.sender_id = sender_id;
    }
}
