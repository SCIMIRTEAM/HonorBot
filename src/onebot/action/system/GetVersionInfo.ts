/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { OneBotAction } from '@/onebot/action/OneBotAction';
import { ActionName } from '@/onebot/action/router';

import { honorBotVersion } from '@/common/version';

export default class GetVersionInfo extends OneBotAction<any, any> {
    actionName = ActionName.GetVersionInfo;

    async _handle(payload: any): Promise<any> {
        return {
            app_name: 'HonorBot.Onebot',
            protocol_version: 'v11',
            app_version: honorBotVersion,
        };
    }
}
