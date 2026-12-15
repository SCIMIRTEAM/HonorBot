/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { ProtoField, ScalarType } from "@/common/proto-runtime";

export const C2C = {
    uin: ProtoField(1, ScalarType.UINT32, true),
    uid: ProtoField(2, ScalarType.STRING, true),
    field3: ProtoField(3, ScalarType.UINT32, true),
    sig: ProtoField(4, ScalarType.UINT32, true),
    receiverUin: ProtoField(5, ScalarType.UINT32, true),
    receiverUid: ProtoField(6, ScalarType.STRING, true),
};
