/*
 * Copyright 2024 Mlikiowa and NapCatQQ contributors.
 * Licensed under the Apache License, Version 2.0. See LICENSE and NOTICE.
 *
 * Modified by HonorBot contributors, 2026.
 * Changed from NapCatQQ commit 5769479c6c917f0ce9636365f5dc0c61245d7c1a
 * (product rename to HonorBot and related HonorBot edits).
 */

export const onSettingWindowCreated = async (view) => {
    
    // view.style.width = "100%";
    // view.style.height = "100%";
    // //添加iframe
    // const iframe = document.createElement("iframe");
    // iframe.src = await window.honorbot.getWebUiUrl();
    // iframe.width = "100%";
    // iframe.height = "100%";
    // iframe.style.border = "none";
    // //去掉iframe滚动条
    // //iframe.scrolling = "no";
    // //有滚动条何尝不是一种美
    // view.appendChild(iframe);
    let webui = await window.honorbot.getWebUiUrl();
    view.innerHTML = `
    <setting-section data-title="">
    <setting-panel>
        <setting-list data-direction="column">
            <setting-item>
                <setting-button data-type="primary" class="nc_openwebui">打开配置页面</setting-button>
            </setting-item>
                <setting-item>
                <div>
                    <setting-text class="nc_webui">WebUi</setting-text>
                </div>
            </setting-item>
        </setting-list>
    </setting-panel>
</setting-section>
    `;
    view.querySelector('.nc_openwebui').addEventListener('click', () => {
        window.open(webui, '_blank');
    });
    view.querySelector('.nc_webui').innerText = webui;
};
