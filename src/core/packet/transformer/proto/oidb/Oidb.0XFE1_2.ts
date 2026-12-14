/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { ProtoField, ScalarType } from "@/common/proto-runtime";

export const OidbSvcTrpcTcp0XFE1_2 = {
    uin: ProtoField(1, ScalarType.UINT32),
    key: ProtoField(3, () => OidbSvcTrpcTcp0XFE1_2Key, false, true),
};

export const OidbSvcTrpcTcp0XFE1_2Key = {
    key: ProtoField(1, ScalarType.UINT32)
};
export const OidbSvcTrpcTcp0XFE1_2RSP_Status = {
    key: ProtoField(1, ScalarType.UINT32),
    value: ProtoField(2, ScalarType.UINT64)
};

export const OidbSvcTrpcTcp0XFE1_2RSP_Data = {
    status: ProtoField(2, () => OidbSvcTrpcTcp0XFE1_2RSP_Status)
};

export const OidbSvcTrpcTcp0XFE1_2RSP = {
    data: ProtoField(1, () => OidbSvcTrpcTcp0XFE1_2RSP_Data)
};
