/*
 * Copyright 2026 HonorBot contributors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * Protobuf codec written for HonorBot against the public Protocol Buffers
 * wire format and the call sites in this tree. It is not derived from
 * @napneko/nap-proto-core (GPL-3.0), which is not vendored.
 */

export enum ScalarType {
    DOUBLE = 1,
    FLOAT = 2,
    INT64 = 3,
    UINT64 = 4,
    INT32 = 5,
    FIXED64 = 6,
    FIXED32 = 7,
    BOOL = 8,
    STRING = 9,
    BYTES = 12,
    UINT32 = 13,
    SFIXED32 = 15,
    SFIXED64 = 16,
    SINT32 = 17,
    SINT64 = 18,
}

export interface ProtoFieldInfo {
    id: number;
    type: ScalarType | (() => Record<string, ProtoFieldInfo>);
    optional: boolean;
    repeated: boolean;
}

export type ProtoSchema = Record<string, ProtoFieldInfo>;

export type NapProtoEncodeStructType<T> = T extends object ? { [K in keyof T]?: any } : any;
export type NapProtoDecodeStructType<T> = T extends object ? { [K in keyof T]?: any } : any;

export function ProtoField(
    id: number,
    type: ScalarType | (() => ProtoSchema),
    optional = false,
    repeated = false,
): ProtoFieldInfo {
    return { id, type, optional, repeated };
}

const encoder = new TextEncoder();
const decoder = new TextDecoder();

const VARINT = 0;
const FIXED64 = 1;
const LENGTH = 2;
const FIXED32 = 5;

function isMessage(type: ProtoFieldInfo['type']): type is () => ProtoSchema {
    return typeof type === 'function';
}

function is64(type: ScalarType): boolean {
    return type === ScalarType.INT64
        || type === ScalarType.UINT64
        || type === ScalarType.SINT64
        || type === ScalarType.FIXED64
        || type === ScalarType.SFIXED64;
}

function wireType(type: ProtoFieldInfo['type']): number {
    if (isMessage(type)) return LENGTH;
    switch (type) {
    case ScalarType.FIXED64:
    case ScalarType.SFIXED64:
    case ScalarType.DOUBLE:
        return FIXED64;
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.FLOAT:
        return FIXED32;
    case ScalarType.STRING:
    case ScalarType.BYTES:
        return LENGTH;
    default:
        return VARINT;
    }
}

function asBigint(value: bigint | number): bigint {
    return typeof value === 'bigint' ? value : BigInt(Math.trunc(value));
}

function toUnsigned64(value: bigint): bigint {
    const mask = (1n << 64n) - 1n;
    return value < 0n ? (value + (1n << 64n)) & mask : value & mask;
}

function writeVarint(out: number[], value: bigint): void {
    let v = toUnsigned64(value);
    while (v > 0x7fn) {
        out.push(Number((v & 0x7fn) | 0x80n));
        v >>= 7n;
    }
    out.push(Number(v));
}

function writeTag(out: number[], fieldId: number, wire: number): void {
    writeVarint(out, BigInt((fieldId << 3) | wire));
}

function writeBytes(out: number[], bytes: Uint8Array): void {
    writeVarint(out, BigInt(bytes.length));
    for (const byte of bytes) out.push(byte);
}

function toBytes(value: Uint8Array | number[] | string): Uint8Array {
    if (typeof value === 'string') return encoder.encode(value);
    if (value instanceof Uint8Array) return value;
    return Uint8Array.from(value);
}

function zigzag32(n: number): bigint {
    const v = n | 0;
    return BigInt(((v << 1) ^ (v >> 31)) >>> 0);
}

function zigzag64(n: bigint): bigint {
    return (n << 1n) ^ (n >> 63n);
}

function unzigzag32(n: bigint): number {
    const v = Number(n & 0xffffffffn);
    return (v >>> 1) ^ -(v & 1);
}

function unzigzag64(n: bigint): bigint {
    return (n >> 1n) ^ -(n & 1n);
}

function scalarDefault(type: ScalarType): number | bigint | string | boolean | Uint8Array {
    switch (type) {
    case ScalarType.STRING:
        return '';
    case ScalarType.BYTES:
        return new Uint8Array();
    case ScalarType.BOOL:
        return false;
    case ScalarType.INT64:
    case ScalarType.UINT64:
    case ScalarType.SINT64:
    case ScalarType.FIXED64:
    case ScalarType.SFIXED64:
        return 0n;
    default:
        return 0;
    }
}

function encodeScalar(type: ScalarType, value: any): Uint8Array | bigint | null {
    switch (type) {
    case ScalarType.STRING:
        return encoder.encode(String(value));
    case ScalarType.BYTES:
        return toBytes(value);
    case ScalarType.BOOL:
        return value ? 1n : 0n;
    case ScalarType.SINT32:
        return zigzag32(Number(value));
    case ScalarType.SINT64:
        return zigzag64(asBigint(value));
    case ScalarType.INT32:
    case ScalarType.UINT32:
    case ScalarType.INT64:
    case ScalarType.UINT64:
        return asBigint(value);
    default:
        return null;
    }
}

function writeFixed(out: number[], type: ScalarType, value: any): void {
    const view = new DataView(new ArrayBuffer(8));
    if (type === ScalarType.FIXED32 || type === ScalarType.SFIXED32) {
        if (type === ScalarType.SFIXED32) view.setInt32(0, Number(value), true);
        else view.setUint32(0, Number(value) >>> 0, true);
        for (let i = 0; i < 4; i++) out.push(view.getUint8(i));
        return;
    }
    if (type === ScalarType.FLOAT) {
        view.setFloat32(0, Number(value), true);
        for (let i = 0; i < 4; i++) out.push(view.getUint8(i));
        return;
    }
    if (type === ScalarType.DOUBLE) {
        view.setFloat64(0, Number(value), true);
        for (let i = 0; i < 8; i++) out.push(view.getUint8(i));
        return;
    }
    const bits = toUnsigned64(asBigint(value));
    if (type === ScalarType.SFIXED64) {
        view.setBigInt64(0, asBigint(value), true);
    } else {
        view.setBigUint64(0, bits, true);
    }
    for (let i = 0; i < 8; i++) out.push(view.getUint8(i));
}

function encodeMessage(schema: ProtoSchema, data: Record<string, any> | undefined): Uint8Array {
    const out: number[] = [];
    const fields = Object.entries(schema).sort((a, b) => a[1].id - b[1].id);
    for (const [name, field] of fields) {
        const value = data?.[name];
        if (value === undefined || value === null) continue;
        if (field.repeated) {
            const items = Array.isArray(value) ? value : [value];
            for (const item of items) writeField(out, field, item);
            continue;
        }
        writeField(out, field, value);
    }
    return Uint8Array.from(out);
}

function writeField(out: number[], field: ProtoFieldInfo, value: any): void {
    if (isMessage(field.type)) {
        const nested = encodeMessage(field.type(), value);
        writeTag(out, field.id, LENGTH);
        writeBytes(out, nested);
        return;
    }
    const wire = wireType(field.type);
    writeTag(out, field.id, wire);
    if (wire === LENGTH) {
        const bytes = encodeScalar(field.type, value) as Uint8Array;
        writeBytes(out, bytes);
        return;
    }
    if (wire === VARINT) {
        writeVarint(out, encodeScalar(field.type, value) as bigint);
        return;
    }
    writeFixed(out, field.type, value);
}

function readVarint(buf: Uint8Array, offset: number): [bigint, number] {
    let result = 0n;
    let shift = 0n;
    let pos = offset;
    while (pos < buf.length && shift <= 70n) {
        const byte = buf[pos++];
        result |= BigInt(byte & 0x7f) << shift;
        if ((byte & 0x80) === 0) return [result, pos];
        shift += 7n;
    }
    throw new Error('truncated protobuf varint');
}

function skip(buf: Uint8Array, offset: number, wire: number): number {
    if (wire === VARINT) return readVarint(buf, offset)[1];
    if (wire === FIXED64) return offset + 8;
    if (wire === FIXED32) return offset + 4;
    if (wire === LENGTH) {
        const [len, pos] = readVarint(buf, offset);
        return pos + Number(len);
    }
    throw new Error(`unsupported protobuf wire type ${wire}`);
}

function readScalar(type: ScalarType, buf: Uint8Array, offset: number, wire: number): [any, number] {
    if (wire === LENGTH && (type === ScalarType.STRING || type === ScalarType.BYTES)) {
        const [len, pos] = readVarint(buf, offset);
        const end = pos + Number(len);
        const slice = buf.subarray(pos, end);
        if (type === ScalarType.STRING) return [decoder.decode(slice), end];
        return [Uint8Array.from(slice), end];
    }
    if (wire === FIXED32) {
        const view = new DataView(buf.buffer, buf.byteOffset + offset, 4);
        if (type === ScalarType.SFIXED32) return [view.getInt32(0, true), offset + 4];
        if (type === ScalarType.FLOAT) return [view.getFloat32(0, true), offset + 4];
        return [view.getUint32(0, true), offset + 4];
    }
    if (wire === FIXED64) {
        const view = new DataView(buf.buffer, buf.byteOffset + offset, 8);
        if (type === ScalarType.DOUBLE) return [view.getFloat64(0, true), offset + 8];
        if (type === ScalarType.SFIXED64) return [view.getBigInt64(0, true), offset + 8];
        return [view.getBigUint64(0, true), offset + 8];
    }
    const [raw, pos] = readVarint(buf, offset);
    switch (type) {
    case ScalarType.BOOL:
        return [raw !== 0n, pos];
    case ScalarType.SINT32:
        return [unzigzag32(raw), pos];
    case ScalarType.SINT64:
        return [unzigzag64(raw), pos];
    case ScalarType.INT64:
        return [BigInt.asIntN(64, raw), pos];
    case ScalarType.UINT64:
        return [toUnsigned64(raw), pos];
    case ScalarType.INT32:
        return [Number(BigInt.asIntN(32, raw)), pos];
    default:
        return [Number(raw & 0xffffffffn), pos];
    }
}

function decodeMessage(schema: ProtoSchema, buf: Uint8Array): Record<string, any> {
    const byId = new Map<number, [string, ProtoFieldInfo]>();
    const result: Record<string, any> = {};
    for (const [name, field] of Object.entries(schema)) {
        byId.set(field.id, [name, field]);
        if (field.repeated) result[name] = [];
        else if (!field.optional) {
            result[name] = isMessage(field.type)
                ? decodeMessage(field.type(), new Uint8Array())
                : scalarDefault(field.type);
        }
    }
    let offset = 0;
    while (offset < buf.length) {
        const [key, afterTag] = readVarint(buf, offset);
        const fieldId = Number(key >> 3n);
        const wire = Number(key & 7n);
        const found = byId.get(fieldId);
        if (!found) {
            offset = skip(buf, afterTag, wire);
            continue;
        }
        const [name, field] = found;
        if (field.repeated && wire === LENGTH && !isMessage(field.type)
            && field.type !== ScalarType.STRING && field.type !== ScalarType.BYTES) {
            const [len, start] = readVarint(buf, afterTag);
            const end = start + Number(len);
            let cursor = start;
            while (cursor < end) {
                const [item, next] = readScalar(field.type, buf, cursor, wireType(field.type));
                result[name].push(item);
                cursor = next;
            }
            offset = end;
            continue;
        }
        if (isMessage(field.type)) {
            const [len, start] = readVarint(buf, afterTag);
            const end = start + Number(len);
            const nested = decodeMessage(field.type(), buf.subarray(start, end));
            if (field.repeated) result[name].push(nested);
            else result[name] = nested;
            offset = end;
            continue;
        }
        const [value, next] = readScalar(field.type, buf, afterTag, wire);
        if (field.repeated) result[name].push(value);
        else result[name] = value;
        offset = next;
    }
    return result;
}

export class NapProtoMsg<S extends ProtoSchema> {
    constructor(private readonly schema: S) {}

    encode(data: NapProtoEncodeStructType<S>): Uint8Array {
        return encodeMessage(this.schema, data);
    }

    decode(data: Uint8Array): NapProtoDecodeStructType<S> {
        return decodeMessage(this.schema, data);
    }
}
