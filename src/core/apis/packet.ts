/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import * as os from 'os';
import offset from '@/core/external/offset.json';
import { InstanceContext, HonorBotCore } from "@/core";
import { LogWrapper } from "@/common/log";
import { PacketClientSession } from "@/core/packet/clientSession";
import { honorBotVersion } from "@/common/version";

interface OffsetType {
    [key: string]: {
        recv: string;
        send: string;
    };
}

const typedOffset: OffsetType = offset;

export class NTQQPacketApi {
    context: InstanceContext;
    core: HonorBotCore;
    logger: LogWrapper;
    qqVersion: string | undefined;
    pkt!: PacketClientSession;
    errStack: string[] = [];

    constructor(context: InstanceContext, core: HonorBotCore) {
        this.context = context;
        this.core = core;
        this.logger = core.context.logger;
    }
    async initApi() {
        await this.InitSendPacket(this.context.basicInfoWrapper.getFullQQVesion())
            .then()
            .catch((err) => {
                this.logger.logError.bind(this.core.context.logger);
                this.errStack.push(err);
            });
    }
    get available(): boolean {
        return this.pkt?.available ?? false;
    }

    get clientLogStack() {
        return this.pkt?.clientLogStack + '\n' + this.errStack.join('\n');
    }

    async InitSendPacket(qqVer: string) {
        this.qqVersion = qqVer;
        const table = typedOffset[qqVer + '-' + os.arch()];
        if (!table) {
            const err = `[Core] [Packet] PacketBackend 不支持当前QQ版本架构：${qqVer}-${os.arch()}。HonorBot ${honorBotVersion} 的 offset 表没有这一行，需要在真实的 QQ 安装上自行确认 send/recv 地址后写入 offset.json。见 docs/ROADMAP.md。`;
            this.logger.logError(err);
            this.errStack.push(err);
            return false;
        }
        if (this.core.configLoader.configData.packetBackend === 'disable') {
            const err = '[Core] [Packet] 已禁用PacketBackend，HonorBot.Packet将不会加载！';
            this.logger.logError(err);
            this.errStack.push(err);
            return false;
        }
        this.pkt = new PacketClientSession(this.core);
        await this.pkt.init(process.pid, table.recv, table.send);
        return true;
    }
}
