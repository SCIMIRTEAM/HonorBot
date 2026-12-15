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
import { PacketMsgFileElement } from "@/core/packet/message/element";

class UploadGroupFile extends PacketTransformer<typeof proto.OidbSvcTrpcTcp0x6D6Response> {
    constructor() {
        super();
    }

    build(groupUin: number, file: PacketMsgFileElement): OidbPacket {
        const body = new NapProtoMsg(proto.OidbSvcTrpcTcp0x6D6).encode({
            file: {
                groupUin: groupUin,
                appId: 4,
                busId: 102,
                entrance: 6,
                targetDirectory: '/',  // TODO:
                fileName: file.fileName,
                localDirectory: `/${file.fileName}`,
                fileSize: BigInt(file.fileSize),
                fileMd5: file.fileMd5,
                fileSha1: file.fileSha1,
                fileSha3: Buffer.alloc(0),
                field15: true
            }
        });
        return OidbBase.build(0x6D6, 0, body, true, false);
    }

    parse(data: Buffer) {
        const oidbBody = OidbBase.parse(data).body;
        return new NapProtoMsg(proto.OidbSvcTrpcTcp0x6D6Response).decode(oidbBody);
    }
}

export default new UploadGroupFile();
