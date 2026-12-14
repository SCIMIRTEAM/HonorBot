/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { ProtoField, ScalarType } from "@/common/proto-runtime";
import { MultiMediaReqHead } from "./common/Ntv2.RichMediaReq";

//Req
export const OidbSvcTrpcTcp0X9067_202 = {
    ReqHead: ProtoField(1, () => MultiMediaReqHead),
    DownloadRKeyReq: ProtoField(4, () => OidbSvcTrpcTcp0X9067_202Key),
};
export const OidbSvcTrpcTcp0X9067_202Key = {
    key: ProtoField(1, ScalarType.INT32, false, true),
};

//Rsp
export const OidbSvcTrpcTcp0X9067_202_RkeyList = {
    rkey: ProtoField(1, ScalarType.STRING),
    ttl: ProtoField(2, ScalarType.UINT64),
    time: ProtoField(4, ScalarType.UINT32),
    type: ProtoField(5, ScalarType.UINT32),

};
export const OidbSvcTrpcTcp0X9067_202_Data = {
    rkeyList: ProtoField(1, () => OidbSvcTrpcTcp0X9067_202_RkeyList, false, true),
};
export const OidbSvcTrpcTcp0X9067_202_Rsp_Body = {
    data: ProtoField(4, () => OidbSvcTrpcTcp0X9067_202_Data),
};
