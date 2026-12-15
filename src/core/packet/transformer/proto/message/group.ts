/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { ProtoField, ScalarType } from "@/common/proto-runtime";

export const GroupRecallMsg = {
    type: ProtoField(1, ScalarType.UINT32),
    groupUin: ProtoField(2, ScalarType.UINT32),
    field3: ProtoField(3, () => GroupRecallMsgField3),
    field4: ProtoField(4, () => GroupRecallMsgField4),
};

export const GroupRecallMsgField3 = {
    sequence: ProtoField(1, ScalarType.UINT32),
    random: ProtoField(2, ScalarType.UINT32),
    field3: ProtoField(3, ScalarType.UINT32),
};

export const GroupRecallMsgField4 = {
    field1: ProtoField(1, ScalarType.UINT32),
};
