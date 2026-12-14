<!--
  Copyright 2024 Mlikiowa and NapCatQQ contributors.
  Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
  Modified by HonorBot contributors, 2026.
  Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
  (product rename to HonorBot and related HonorBot edits).
-->

<template>
    <div class="about-us">
        <div>
            <t-divider content="面板关于信息" align="left" />
            <t-alert theme="success" message="HonorBot.WebUi is running" />
            <t-list class="list">
                <t-list-item class="list-item">
                    <span class="item-label">开发人员:</span>
                    <span class="item-content">
                        <t-link href="mailto:nanaeonn@outlook.com">Mlikiowa</t-link>
                    </span>
                </t-list-item>
                <t-list-item class="list-item">
                    <span class="item-label">版本信息:</span>
                    <span class="item-content">
                        <t-tag class="tag-item" theme="success"> WebUi: {{ pkg.version }} </t-tag>
                        <t-tag class="tag-item" theme="success"> HonorBot: {{ honorBotVersion }} </t-tag>
                        <t-tag class="tag-item" theme="success">
                            TDesign: {{ pkg.dependencies['tdesign-vue-next'] }}
                        </t-tag>
                    </span>
                </t-list-item>
            </t-list>
        </div>
    </div>
</template>

<script setup lang="ts">
import pkg from '../../package.json';
import { honorBotVersion } from '../../../src/common/version';
</script>

<style scoped>
.about-us {
    padding: 20px;
    text-align: left;
}

.list {
    display: flex;
    flex-direction: column;
}

.list-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.item-label {
    flex: 1;
    font-weight: bold;
}

.item-content {
    flex: 2;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
}

.tag-item {
    margin-right: 10px;
    margin-bottom: 10px;
}
</style>
