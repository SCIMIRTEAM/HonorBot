/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { ProtoField, ScalarType } from "@/common/proto-runtime";

export const ForwardHead = {
    field1: ProtoField(1, ScalarType.UINT32, true),
    field2: ProtoField(2, ScalarType.UINT32, true),
    field3: ProtoField(3, ScalarType.UINT32, true),
    unknownBase64: ProtoField(5, ScalarType.STRING, true),
    avatar: ProtoField(6, ScalarType.STRING, true),
};

export const Grp = {
    groupCode: ProtoField(1, ScalarType.UINT32, true),
};

export const GrpTmp = {
    groupUin: ProtoField(1, ScalarType.UINT32, true),
    toUin: ProtoField(2, ScalarType.UINT32, true),
};

export const ResponseForward = {
    friendName: ProtoField(6, ScalarType.STRING, true),
};

export const ResponseGrp = {
    groupUin: ProtoField(1, ScalarType.UINT32),
    memberName: ProtoField(4, ScalarType.STRING),
    unknown5: ProtoField(5, ScalarType.UINT32),
    groupName: ProtoField(7, ScalarType.STRING),
};

export const Trans0X211 = {
    toUin: ProtoField(1, ScalarType.UINT64, true),
    ccCmd: ProtoField(2, ScalarType.UINT32, true),
    uid: ProtoField(8, ScalarType.STRING, true),
};

export const WPATmp = {
    toUin: ProtoField(1, ScalarType.UINT64),
    sig: ProtoField(2, ScalarType.BYTES),
};
