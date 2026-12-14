/*
 * Copyright 2026 HonorBot contributors
 * Licensed under the Apache License, Version 2.0. See LICENSE.
 */
import assert from 'node:assert/strict';
import { NapProtoMsg, ProtoField, ScalarType } from './proto-runtime';

const Inner = {
    requestId: ProtoField(1, ScalarType.UINT32),
};

const Msg = {
    command: ProtoField(1, ScalarType.UINT32),
    errorCode: ProtoField(3, ScalarType.UINT32),
    body: ProtoField(4, ScalarType.BYTES),
    errorMsg: ProtoField(5, ScalarType.STRING, true),
    child: ProtoField(6, () => Inner, true),
    keys: ProtoField(7, ScalarType.INT32, false, true),
    ttl: ProtoField(8, ScalarType.UINT64),
    expired: ProtoField(9, ScalarType.SINT32, true),
    ip: ProtoField(10, ScalarType.FIXED32, true),
};

const codec = new NapProtoMsg(Msg);
const encoded = codec.encode({
    command: 0xed3,
    body: new Uint8Array([1, 2, 3]),
    child: { requestId: 7 },
    keys: [10, 20, 2],
    ttl: 99n,
    expired: -3,
    ip: 0x0100007f,
});
const decoded = codec.decode(encoded);
assert.equal(decoded.command, 0xed3);
assert.equal(decoded.errorCode, 0);
assert.deepEqual(Array.from(decoded.body), [1, 2, 3]);
assert.equal(decoded.errorMsg, undefined);
assert.equal(decoded.child.requestId, 7);
assert.deepEqual(decoded.keys, [10, 20, 2]);
assert.equal(decoded.ttl, 99n);
assert.equal(decoded.expired, -3);
assert.equal(decoded.ip, 0x0100007f);

const packed = new Uint8Array([
    0x3a, 0x03, 0x0a, 0x14, 0x02,
]);
const packedDecoded = codec.decode(packed);
assert.deepEqual(packedDecoded.keys, [10, 20, 2]);
assert.equal(packedDecoded.errorCode, 0);

console.log('proto-runtime tests passed');
