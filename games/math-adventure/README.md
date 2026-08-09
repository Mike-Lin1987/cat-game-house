# 一年級數學冒險

適合台灣國小一年級上學期的離線數學遊戲，共 200 題、9 單元。可由遊戲小屋進入，也可直接雙擊本目錄的 `index.html`。

## 功能

- 冒險模式、單元練習、錯題練習與無倒數快速挑戰。
- 結構化圖片題、精準 CSS 長度比較、SVG 整點時鐘。
- 每題三選一、答題解析、繁中語音、鍵盤 1／2／3 與 Enter 操作。
- localStorage 保存進度、星星、徽章、錯題與九單元學習紀錄。
- 所有 GPT Image 圖片均為本機 WebP；runtime 無 API、無外部連線。

## 開發指令

```powershell
node games/math-adventure/scripts/generate-question-bank.js
node games/math-adventure/scripts/validate-question-bank.js
node --test games/math-adventure/tests/*.test.js
npm run build
```

題庫產生器採固定規則，輸出 `js/questions.js`；修改產生器後必須重新生成並通過 validator。進度 key 為 `math-adventure:v1`。

完整瀏覽器 QA 使用 Playwright 驗證正式 Sites build、響應式、鍵盤、續玩、單元里程碑與 Service Worker 停服後離線作答。Codex Desktop 會自動使用內建 Playwright；其他環境請將 `PLAYWRIGHT_NODE_MODULES` 指向含 `playwright` 的 `node_modules`，再執行 `npm run verify-math-browser`。
