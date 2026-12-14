/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { ConfigBase } from '@/common/config-base';
import honorBotDefaultConfig from '@/core/external/honorbot.json';
import { HonorBotCore } from '@/core';

export type HonorBotConfig = typeof honorBotDefaultConfig;

export class HonorBotConfigLoader extends ConfigBase<HonorBotConfig> {
    constructor(core: HonorBotCore, configPath: string) {
        super('honorbot', core, configPath);
    }
}
