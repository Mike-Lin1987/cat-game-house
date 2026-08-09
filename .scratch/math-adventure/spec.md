# 一年級數學冒險規格

Status: reviewing

## Goal

在既有遊戲小屋新增可由 `file://`、HTTPS 與 PWA 離線執行的「一年級數學冒險」，完整提供 200 題、四種遊戲模式、學習紀錄、繁中語音與原創 GPT Image 圖片。

## Architecture

- 遵循 ADR-0003，延續零 runtime dependency 的 UMD／傳統 `defer` script 架構；不新增 React/Vite，因目前專案已有成熟且可離線的合理架構。
- 開發期由固定 seed 產生 200 題，輸出靜態 UMD 資料；runtime 不呼叫 AI、不 `fetch()`。
- 精確數量由結構化 visual 資料與程式重複單一物件圖片；長度、分合與時鐘由 HTML/CSS/SVG 精準渲染。
- localStorage key：`math-adventure:v1`。

## Public test seams

1. `MathAdventureQuestions` CommonJS：200 題資料、單元配置、驗證器與可重現 signature。
2. `MathAdventureCore` CommonJS：計分、作答紀錄、四種模式、錯題與統計。
3. `MathAdventureStorage`：安全讀寫、損壞資料修復與清除。
4. `CAT_GAME_CATALOG`：入口、封面、備份 validator 與完整離線資產。
5. 真實瀏覽器 UI：首頁、單元、答題、回饋、紀錄、鍵盤、語音、響應式與重新整理續玩。

## Acceptance

- 題目 001～200 連續、九單元題數精確、三選一且答案位置 67／67／66。
- easy／medium／hard 為 80／80／40；加減法、分合、30 以內與整點資料符合限制。
- 冒險、單元、錯題、快速挑戰均可完成；星星、連五獎勵、徽章與獎盃正確保存。
- 生成圖全為本機資產，正式遊戲不使用外部 URL 或 API。
- `npm run verify` 與瀏覽器主要流程通過。
