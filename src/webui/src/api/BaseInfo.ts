/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { RequestHandler } from 'express';
import { WebUiDataRuntime } from '../helper/Data';

export const LogFileListHandler: RequestHandler = async (req, res) => {
    res.send({
        code: 0,
        data: {
            uin: 0,
            nick: 'HonorBot',
            avatar: 'https://q1.qlogo.cn/g?b=qq&nk=0&s=640',
            status: 'online',
            boottime: Date.now()
        }
    });
};
