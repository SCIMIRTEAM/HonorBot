/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { ProtoField, ScalarType } from "@/common/proto-runtime";

export const FriendRecall = {
    info: ProtoField(1, () => FriendRecallInfo),
    instId: ProtoField(2, ScalarType.UINT32),
    appId: ProtoField(3, ScalarType.UINT32),
    longMessageFlag: ProtoField(4, ScalarType.UINT32),
    reserved: ProtoField(5, ScalarType.BYTES),
};

export const FriendRecallInfo = {
    fromUid: ProtoField(1, ScalarType.STRING),
    toUid: ProtoField(2, ScalarType.STRING),
    sequence: ProtoField(3, ScalarType.UINT32),
    newId: ProtoField(4, ScalarType.UINT64),
    time: ProtoField(5, ScalarType.UINT32),
    random: ProtoField(6, ScalarType.UINT32),
    pkgNum: ProtoField(7, ScalarType.UINT32),
    pkgIndex: ProtoField(8, ScalarType.UINT32),
    divSeq: ProtoField(9, ScalarType.UINT32),
};
