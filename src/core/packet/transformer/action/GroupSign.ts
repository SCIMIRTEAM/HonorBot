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

class GroupSign extends PacketTransformer<typeof proto.OidbSvcTrpcTcpBase> {
    constructor() {
        super();
    }

    build(uin: number, groupCode: number): OidbPacket {
        const body = new NapProtoMsg(proto.OidbSvcTrpcTcp0XEB7).encode(
            {
                body: {
                    uin: String(uin),
                    groupUin: String(groupCode),
                    version: "9.0.90"
                }
            }
        );
        return OidbBase.build(0XEB7, 1, body, false, false);
    }

    parse(data: Buffer) {
        return OidbBase.parse(data);
    }
}

export default new GroupSign();
