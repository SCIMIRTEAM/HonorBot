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

export class OB11GroupAdminNoticeEvent extends OB11GroupNoticeEvent {
    notice_type = 'group_admin';
    sub_type: 'set' | 'unset'; 

    constructor(core: HonorBotCore, group_id: number, user_id: number, sub_type: 'set' | 'unset') {
        super(core, group_id, user_id);
        this.sub_type = sub_type;
    }
}
