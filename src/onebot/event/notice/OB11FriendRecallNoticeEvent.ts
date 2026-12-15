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

export class OB11FriendRecallNoticeEvent extends OB11BaseNoticeEvent {
    notice_type = 'friend_recall';
    user_id: number;
    message_id: number;

    public constructor(core: HonorBotCore, userId: number, messageId: number) {
        super(core);
        this.user_id = userId;
        this.message_id = messageId;
    }
}
