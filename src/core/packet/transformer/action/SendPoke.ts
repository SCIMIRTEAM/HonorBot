/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import * as proto from "@/core/packet/transformer/proto";
import { NapProtoMsg } from "@/common/proto-runtime";
import { OidbPacket, PacketTransformer } from "@/core/packet/transformer/base";
import OidbBase from "@/core/packet/transformer/oidb/oidbBase";

class SendPoke extends PacketTransformer<typeof proto.OidbSvcTrpcTcpBase> {
    constructor() {
        super();
    }

    build(peer: number, group?: number): OidbPacket {
        const data = new NapProtoMsg(proto.OidbSvcTrpcTcp0XED3_1).encode({
            uin: peer,
            groupUin: group,
            friendUin: group ?? peer,
            ext: 0
        });
        return OidbBase.build(0xED3, 1, data);
    }

    parse(data: Buffer) {
        return OidbBase.parse(data);
    }
}

export default new SendPoke();
