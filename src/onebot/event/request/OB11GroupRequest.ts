/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { OB11GroupNoticeEvent } from '../notice/OB11GroupNoticeEvent';
import { EventType } from '../OneBotEvent';
import { HonorBotCore } from '@/core';

export class OB11GroupRequestEvent extends OB11GroupNoticeEvent {
    post_type = EventType.REQUEST;
    request_type = 'group';

    user_id: number;
    comment: string;
    flag: string;
    sub_type: string;

    constructor(core: HonorBotCore, groupId: number, userId: number, sub_type: string, comment: string, flag: string) {
        super(core, groupId, userId);
        this.user_id = userId;
        this.sub_type = sub_type;
        this.comment = comment;
        this.flag = flag;
    }
}
