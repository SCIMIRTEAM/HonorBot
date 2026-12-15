/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { InstanceContext, HonorBotCore } from '..';

export class NTQQCollectionApi {
    context: InstanceContext;
    core: HonorBotCore;

    constructor(context: InstanceContext, core: HonorBotCore) {
        this.context = context;
        this.core = core;
    }

    async createCollection(authorUin: string, authorUid: string, authorName: string, brief: string, rawData: string) {
        return this.context.session.getCollectionService().createNewCollectionItem({
            commInfo: {
                bid: 1,
                category: 2,
                author: {
                    type: 1,
                    numId: authorUin,
                    strId: authorName,
                    groupId: '0',
                    groupName: '',
                    uid: authorUid,
                },
                customGroupId: '0',
                createTime: Date.now().toString(),
                sequence: Date.now().toString(),
            },
            richMediaSummary: {
                originalUri: '',
                publisher: '',
                richMediaVersion: 0,
                subTitle: '',
                title: '',
                brief: brief,
                picList: [],
                contentType: 1,
            },
            richMediaContent: {
                rawData: rawData,
                bizDataList: [],
                picList: [],
                fileList: [],
            },
            need_share_url: false,
        });
    }

    async getAllCollection(category: number = 0, count: number = 50) {
        return this.context.session.getCollectionService().getCollectionItemList({
            category: category,
            groupId: -1,
            forceSync: true,
            forceFromDb: false,
            timeStamp: '0',
            count: count,
            searchDown: true,
        });
    }
}
