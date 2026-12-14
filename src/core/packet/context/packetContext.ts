/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { PacketHighwayContext } from "@/core/packet/highway/highwayContext";
import { HonorBotCore } from "@/core";
import { PacketLogger } from "@/core/packet/context/loggerContext";
import { NapCoreContext } from "@/core/packet/context/napCoreContext";
import { PacketClientContext } from "@/core/packet/context/clientContext";
import { PacketOperationContext } from "@/core/packet/context/operationContext";
import { PacketMsgConverter } from "@/core/packet/message/converter";

export class PacketContext {
    readonly napcore: NapCoreContext;
    readonly logger: PacketLogger;
    readonly client: PacketClientContext;
    readonly highway: PacketHighwayContext;
    readonly msgConverter: PacketMsgConverter;
    readonly operation: PacketOperationContext;

    constructor(core: HonorBotCore) {
        this.napcore = new NapCoreContext(core);
        this.logger = new PacketLogger(this);
        this.client = new PacketClientContext(this);
        this.highway = new PacketHighwayContext(this);
        this.msgConverter = new PacketMsgConverter();
        this.operation = new PacketOperationContext(this);
    }
}
