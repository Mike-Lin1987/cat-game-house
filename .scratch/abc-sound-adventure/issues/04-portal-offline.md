# 04 — 遊戲小屋入口、備份與離線整合

**交付內容：** 讓 ABC 發音小冒險成為遊戲小屋中的正式遊戲卡，可從 file runtime 與 HTTPS 進入，並由備份與 PWA 離線快取完整涵蓋。

**Blocked by:** 03 — 字母圖鑑、里程碑與全破統計

**Status:** ready-for-agent

- [ ] catalog 提供穩定 id、標題、HTML 入口、storage key、封面與完整離線資源。
- [ ] 遊戲進度可被遊戲小屋備份與嚴格驗證後還原。
- [ ] 所有頁面、SVG、CSS 與 JS 都是本機相對資源，沒有外部 URL、fetch 或 ESM。
- [ ] Service Worker cache version 更新且離線稽核通過。
