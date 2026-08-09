## 變更內容

- 在遊戲小屋新增「一年級數學冒險」入口、操作教學、備份驗證與完整離線資產。
- 提供剛好 200 題、9 個單元，以及冒險、單元、錯題、快速挑戰四種模式。
- 加入星星、連勝獎勵、單元徽章、總冠軍獎盃、學習紀錄與版本化 localStorage。
- 使用 17 張 GPT Image 原創本機 WebP，精確數量由程式排列，長短與整點由 CSS／SVG 繪製。
- 加入繁體中文語音、鍵盤操作、手機／平板／桌面響應式與無障礙語意。
- 將 Service Worker 快取更新至 v36，正式 Sites build 可在完成快取後斷網遊玩。

## 為什麼

提供適合台灣國小一年級、6～7 歲兒童的完整數學練習，並延續遊戲小屋現有的零 runtime dependency、可直接開啟及 PWA 離線架構。

## 驗證

- `npm run verify`：322/322 tests passed
- 題庫：200 題、9 單元、答案位置 67/67/66、難度 80/80/40
- 離線稽核：10 款遊戲皆使用本機資產，無外部 URL／ES Module／runtime dependency
- Sites production build：成功
- 瀏覽器 QA：390×844、1024×768、鍵盤、重新整理續玩、單元里程碑
- Service Worker 接管後停止伺服器，離線重載第 101 題並完成作答
- Standards／Spec 最終複核：Critical 0、Important 0
