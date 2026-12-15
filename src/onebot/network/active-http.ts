/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

import { IOB11NetworkAdapter, OB11EmitEventContent, OB11NetworkReloadType } from '@/onebot/network/index';
import { createHmac } from 'crypto';
import { LogWrapper } from '@/common/log';
import { QuickAction, QuickActionEvent } from '../types';
import { HonorBotCore } from '@/core';
import { HonorBotOneBot11Adapter } from '..';
import { RequestUtil } from '@/common/request';
import { HttpClientConfig } from '../config/config';
import { ActionMap } from '../action';

export class OB11ActiveHttpAdapter implements IOB11NetworkAdapter {
    logger: LogWrapper;
    isEnable: boolean = false;
    public config: HttpClientConfig;
    constructor(
        public name: string,
        config: HttpClientConfig,
        public core: HonorBotCore,
        public obContext: HonorBotOneBot11Adapter,
        public actions: ActionMap,
    ) {
        this.logger = core.context.logger;
        this.config = structuredClone(config);
    }

    onEvent<T extends OB11EmitEventContent>(event: T) {
        if (!this.isEnable) {
            return;
        }
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'x-self-id': this.core.selfInfo.uin,
        };
        const msgStr = JSON.stringify(event);
        if (this.config.token && this.config.token.length > 0) {
            const hmac = createHmac('sha1', this.config.token);
            hmac.update(msgStr);
            const sig = hmac.digest('hex');
            headers['x-signature'] = 'sha1=' + sig;
        }
        RequestUtil.HttpGetText(this.config.url, 'POST', msgStr, headers).then(async (res) => {
            let resJson: QuickAction;
            try {
                resJson = JSON.parse(res);
                //logDebug('新消息事件HTTP上报返回快速操作: ', JSON.stringify(resJson));
            } catch (e) {
                this.logger.logDebug('[OneBot] [Http Client] 新消息事件HTTP上报没有返回快速操作，不需要处理');
                return;
            }
            try {
                this.obContext.apis.QuickActionApi
                    .handleQuickOperation(event as QuickActionEvent, resJson)
                    .catch(this.logger.logError.bind(this.logger));
            } catch (e: any) {
                this.logger.logError.bind(this.logger)('[OneBot] [Http Client] 新消息事件HTTP上报返回快速操作失败', e);
            }
        }).catch((e) => {
            this.logger.logError.bind(this.logger)('[OneBot] [Http Client] 新消息事件HTTP上报失败', e);
        });
    }

    open() {
        this.isEnable = true;
    }

    close() {
        this.isEnable = false;
    }
    async reload(newconfig: HttpClientConfig) {
        const wasEnabled = this.isEnable;
        const oldUrl = this.config.url;
        this.config = newconfig;
        if (newconfig.enable && !wasEnabled) {
            this.open();
            return OB11NetworkReloadType.NetWorkOpen;
        } else if (!newconfig.enable && wasEnabled) {
            this.close();
            return OB11NetworkReloadType.NetWorkClose;
        }
        if (oldUrl !== newconfig.url) {
            return OB11NetworkReloadType.NetWorkReload;
        }
        return OB11NetworkReloadType.Normal;
    }
}
