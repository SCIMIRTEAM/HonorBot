/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { PacketContext } from "@/core/packet/context/packetContext";
import { HonorBotCore } from "@/core";

export class PacketClientSession {
    private readonly context: PacketContext;

    constructor(core: HonorBotCore) {
        this.context = new PacketContext(core);
    }

    init(pid: number, recv: string, send: string): Promise<void> {
        return this.context.client.init(pid, recv, send);
    }

    get clientLogStack() {
        return this.context.client.clientLogStack;
    }

    get available() {
        return this.context.client.available;
    }

    get operation() {
        return this.context.operation;
    }

    // TODO: global message element adapter (?
    get msgConverter() {
        return this.context.msgConverter;
    }
}
