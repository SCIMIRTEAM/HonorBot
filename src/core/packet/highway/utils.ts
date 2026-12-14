/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { NapProtoEncodeStructType } from "@/common/proto-runtime";
import * as proto from "@/core/packet/transformer/proto";


export const int32ip2str = (ip: number) => {
    ip = ip & 0xffffffff;
    return [ip & 0xff, (ip & 0xff00) >> 8, (ip & 0xff0000) >> 16, ((ip & 0xff000000) >> 24) & 0xff].join('.');
};

export const oidbIpv4s2HighwayIpv4s = (ipv4s: NapProtoEncodeStructType<typeof proto.IPv4>[]): NapProtoEncodeStructType<typeof proto.NTHighwayIPv4>[] => {
    return ipv4s.map((ip) => {
        return {
            domain: {
                isEnable: true,
                ip: int32ip2str(ip.outIP ?? 0),
            },
            port: ip.outPort!
        } as NapProtoEncodeStructType<typeof proto.NTHighwayIPv4>;
    });
};
