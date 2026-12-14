/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { NapProtoDecodeStructType } from "@/common/proto-runtime";
import { PacketMsgBuilder } from "@/core/packet/message/builder";

export type PacketHexStr = string & { readonly hexNya: unique symbol };

export const PacketHexStrBuilder = (str: Uint8Array): PacketHexStr => {
    return Buffer.from(str).toString('hex') as PacketHexStr;
};

export interface OidbPacket {
    cmd: string;
    data: PacketHexStr
}

export abstract class PacketTransformer<T> {
    protected msgBuilder: PacketMsgBuilder;

    protected constructor() {
        this.msgBuilder = new PacketMsgBuilder();
    }

    abstract build(...args: any[]): OidbPacket | Promise<OidbPacket>;

    abstract parse(data: Buffer): NapProtoDecodeStructType<T>;
}
