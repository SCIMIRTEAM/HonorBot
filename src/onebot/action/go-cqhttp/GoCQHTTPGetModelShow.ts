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
import { FromSchema, JSONSchema } from 'json-schema-to-ts';

const SchemaData = {
    type: 'object',
    properties: {
        model: { type: 'string' },
    }
} as const satisfies JSONSchema;
type Payload = FromSchema<typeof SchemaData>;

export class GoCQHTTPGetModelShow extends OneBotAction<Payload, any> {
    actionName = ActionName.GoCQHTTP_GetModelShow;
    payloadSchema = SchemaData;

    async _handle(payload: Payload) {
        if (!payload.model) {
            payload.model = 'honorbot';
        }
        return [{
            variants: {
                model_show: "honorbot",
                need_pay: false
            }
        }];
    }
}
