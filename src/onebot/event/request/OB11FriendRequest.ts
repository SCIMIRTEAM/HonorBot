/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { OB11BaseNoticeEvent } from '../notice/OB11BaseNoticeEvent';
import { EventType } from '../OneBotEvent';
import { HonorBotCore } from '@/core';

export class OB11FriendRequestEvent extends OB11BaseNoticeEvent {
    post_type = EventType.REQUEST;
    request_type = 'friend';

    user_id: number;
    comment: string;
    flag: string;

    constructor(core: HonorBotCore, user_id: number, comment: string, flag: string) {
        super(core);
        this.user_id = user_id;
        this.comment = comment;
        this.flag = flag;
    }
}
