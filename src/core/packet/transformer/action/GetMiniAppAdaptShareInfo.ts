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
import { OidbPacket, PacketHexStrBuilder, PacketTransformer } from "@/core/packet/transformer/base";
import { MiniAppReqParams } from "@/core/packet/entities/miniApp";

class GetMiniAppAdaptShareInfo extends PacketTransformer<typeof proto.MiniAppAdaptShareInfoResp> {
    constructor() {
        super();
    }

    build(req: MiniAppReqParams): OidbPacket {
        const data = new NapProtoMsg(proto.MiniAppAdaptShareInfoReq).encode({
            appId: req.sdkId,
            body: {
                extInfo: {
                    field2: Buffer.alloc(0)
                },
                appid: req.appId,
                title: req.title,
                desc: req.desc,
                time: BigInt(Date.now()),
                scene: req.scene,
                templateType: req.templateType,
                businessType: req.businessType,
                picUrl: req.picUrl,
                vidUrl: "",
                jumpUrl: req.jumpUrl,
                iconUrl: req.iconUrl,
                verType: req.verType,
                shareType: req.shareType,
                versionId: req.versionId,
                withShareTicket: req.withShareTicket,
                webURL: "",
                appidRich: Buffer.alloc(0),
                template: {
                    templateId: "",
                    templateData: ""
                },
                field20: ""
            }
        });
        return {
            cmd: "LightAppSvc.mini_app_share.AdaptShareInfo",
            data: PacketHexStrBuilder(data)
        };
    }

    parse(data: Buffer) {
        return new NapProtoMsg(proto.MiniAppAdaptShareInfoResp).decode(data);
    }
}

export default new GetMiniAppAdaptShareInfo();
