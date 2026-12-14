/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { GrayTipElement, HonorBotCore } from '@/core';

import { HonorBotOneBot11Adapter } from '@/onebot';
import { OB11FriendPokeEvent } from '../event/notice/OB11PokeEvent';

export class OneBotFriendApi {
    obContext: HonorBotOneBot11Adapter;
    core: HonorBotCore;
    friendList: Map<string, any> = new Map();//此处作为缓存 uin->info
    constructor(obContext: HonorBotOneBot11Adapter, core: HonorBotCore) {
        this.obContext = obContext;
        this.core = core;
    }

    //使用前预先判断 busiId 1061
    async parsePrivatePokeEvent(grayTipElement: GrayTipElement) {
        const json = JSON.parse(grayTipElement.jsonGrayTipElement.jsonStr);
        let pokedetail: Array<{ uid: string }> = json.items;
        //筛选item带有uid的元素
        pokedetail = pokedetail.filter(item => item.uid);
        if (pokedetail.length == 2) {
            return new OB11FriendPokeEvent(
                this.core,
                parseInt((await this.core.apis.UserApi.getUinByUidV2(pokedetail[0].uid))),
                parseInt((await this.core.apis.UserApi.getUinByUidV2(pokedetail[1].uid))),
                pokedetail,
            );
        }
        return undefined;
    }
}
