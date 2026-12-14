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

export class OB11GroupTitleEvent extends OB11GroupNoticeEvent {
    notice_type = 'notify';
    sub_type = 'title';
    title: string;

    constructor(core: HonorBotCore, groupId: number, userId: number, title: string) {
        super(core, groupId, userId);
        this.group_id = groupId;
        this.user_id = userId;
        this.title = title;
    }
}
