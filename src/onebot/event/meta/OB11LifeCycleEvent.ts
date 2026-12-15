/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { OB11BaseMetaEvent } from './OB11BaseMetaEvent';
import { HonorBotCore } from '@/core';

export enum LifeCycleSubType {
    ENABLE = 'enable',
    DISABLE = 'disable',
    CONNECT = 'connect'
}

export class OB11LifeCycleEvent extends OB11BaseMetaEvent {
    meta_event_type = 'lifecycle';
    sub_type: LifeCycleSubType;

    public constructor(core: HonorBotCore, subType: LifeCycleSubType) {
        super(core);
        this.sub_type = subType;
    }
}
