# 貓咪五子棋規格

## Goal

在遊戲小屋新增第九款純前端離線遊戲「貓咪五子棋」，卡片位於貓咪快遞員之後、貓咪注音尋寶隊之前。完成後推送 GitHub `main` 並部署既有 Sites 公開網址。

## Rules

- 15×15 自由五子棋；黑棋先手，任一方水平、垂直或斜線連續五顆以上即勝。
- 僅提供玩家對電腦。玩家每局可選黑棋或白棋；選白棋時 AI 黑棋以中央交叉點開局。
- 四難度：`novice` 新手、`easy` 輕鬆、`challenge` 挑戰、`master` 大師。
- 玩家沒有時間限制。AI 每手在確認後 400～1000ms 內落子；截止時使用目前最佳合法著手。
- 點交叉點只建立預覽，按「確認落子」才正式落子。不提供悔棋。
- 返回入口保存棋局且不記敗；明確認輸或放棄重開才記敗。滿盤無勝者為和局。

## Public seams

- `CAT_GOMOKU_CONFIG`：棋盤、難度、AI 時限、storage key。
- `CatGomokuCore`：狀態建立、預覽、落子、勝負與合法性。
- `CatGomokuAI`：依難度選擇合法落子，支援 deadline／取消與可重現測試 RNG。
- `CatGomokuStorage`：`cat-gomoku:v1` 的安全載入、保存、戰績更新與備份驗證。
- `CatGomokuRenderer`：設定、棋局、結果畫面的字串標記；瀏覽器 app 負責事件與 AI 排程。
- CommonJS 與瀏覽器全域雙介面；runtime 不使用 dependency、ES Module、fetch 或外部 URL。

## Persistence

- 保存最近難度、玩家棋色、四難度勝／敗／和／目前連勝／最佳連勝。
- session 保存棋盤、走棋順序、回合、狀態與勝利連線；不保存預覽或 AI 搜尋狀態。
- 恢復為 AI 回合時重新計算。損壞或不一致資料安全清除 session，不破壞合法戰績。
- 認輸記敗並清除 session；勝／敗／和每局只記錄一次。

## UI and art

- 手機優先木質棋盤，棋子置於交叉點；最後一手有貓掌標記，勝利五連清楚標示。
- 上方顯示名稱、難度、玩家／AI 棋色與目前回合；下方顯示取消預覽、確認落子、認輸。
- 支援鍵盤方向鍵、Enter／Space 預覽與獨立確認；AI 思考時鎖定玩家輸入。
- 勝利與失敗各使用一張 GPT Image 生成的本機 3D 可愛貓咪圖片；和局使用中性棋盤結果。
- 首頁 metadata 顯示「4 種難度」，不顯示「0 關」。新增封面、教學頁與 24.5 秒本機 WebM。

## Verification

- Core、AI、Storage、Renderer/UI contract 都使用 `node:test` 公開 seam 測試。
- catalog 順序、metaLabel、備份驗證、離線資源、PWA cache、教學影片與 Sites build 必須覆蓋。
- `npm run verify` 全綠；Chromium 驗證 `file://`、320×568、390×844 與桌面，包含實際落子、AI 回應、恢復、認輸、結果圖與 console。
