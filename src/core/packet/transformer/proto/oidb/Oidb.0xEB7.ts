/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { ProtoField, ScalarType } from "@/common/proto-runtime";

export const OidbSvcTrpcTcp0XEB7_Body = {
    uin: ProtoField(1, ScalarType.STRING),
    groupUin: ProtoField(2, ScalarType.STRING),
    version: ProtoField(3, ScalarType.STRING),
};

export const OidbSvcTrpcTcp0XEB7 = {
    body: ProtoField(2, () => OidbSvcTrpcTcp0XEB7_Body),
};
