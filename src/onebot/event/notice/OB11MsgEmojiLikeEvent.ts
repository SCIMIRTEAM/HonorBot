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

export interface MsgEmojiLike {
    emoji_id: string,
    count: number
}

export class OB11GroupMsgEmojiLikeEvent extends OB11GroupNoticeEvent {
    notice_type = 'group_msg_emoji_like';
    message_id: number;
    likes: MsgEmojiLike[];

    constructor(core: HonorBotCore, groupId: number, userId: number, messageId: number, likes: MsgEmojiLike[]) {
        super(core, groupId, userId);
        this.group_id = groupId;
        this.user_id = userId;  // 可为空，表示是对别人的消息操作，如果是对bot自己的消息则不为空
        this.message_id = messageId;
        this.likes = likes;
    }
}
