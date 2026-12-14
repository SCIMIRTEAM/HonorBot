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

export class BotOfflineEvent extends OB11BaseNoticeEvent {
    notice_type = 'bot_offline';
    user_id: number;
    tag: string = 'BotOfflineEvent';
    message: string = 'BotOfflineEvent';

    public constructor(core: HonorBotCore, tag: string, message: string) {
        super(core);
        this.user_id = +core.selfInfo.uin;
        this.tag = tag;
        this.message = message;
    }
}
