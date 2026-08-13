# 遊戲小屋 Domain Context

## Glossary

- **關卡包（pack）**：相同棋盤尺寸、名稱、主題與解鎖進度的一組固定關卡。
- **固定關卡（level）**：已保存 regions 與唯一 solution、執行時不再生成的棋盤。
- **區域（region）**：水平或垂直連通的同色格集合；每關區域數等於棋盤邊長。
- **貓咪格（cat cell）**：玩家放置貓咪的格子；每列、每欄、每區域必須剛好一隻。
- **X 筆記（mark）**：玩家的排除筆記，不參與衝突與完成判定。
- **滑動標記（swipe marking）**：玩家在棋盤按住空格並滑過其他格子，沿途空格連續加入 X 筆記的觸控操作；既有 X 筆記與貓咪格不會被滑動改寫。
- **接觸（adjacent contact）**：兩隻貓在八方向相鄰。
- **衝突（conflict）**：列、欄、區域超量或發生接觸。
- **提示（hint）**：高亮尚未正確放置的答案格，不代替玩家落子。
- **紀錄（record）**：特定關卡的完成狀態、最佳星級、時間與步數。
- **遊戲 catalog**：入口卡片、遊戲路由與離線資源的單一資料來源。
- **入口（portal）**：根目錄的多遊戲選擇頁。
- **安裝（install）**：透過 Web App Manifest 將遊戲小屋加入手機主畫面。
- **離線快取（offline cache）**：Service Worker 預先保存入口與 catalog 宣告的遊戲資源。
- **備用格（spare cell）**：《喵語分類接龍》中可暫放一張露出牌的空格；完成關卡時必須清空。
- **有效管線格（active pipe tile）**：《貓咪鮮奶管線》中屬於鮮奶槽、貓咪碗或一般管線的格子；障礙格不計入。
- **通奶（powered）**：有效管線格可沿雙向匹配接口從鮮奶槽抵達的狀態。
- **洩漏（leak）**：接口指向棋盤外、障礙格，或相鄰格沒有相反接口。
- **完整鮮奶網路（complete milk network）**：全部有效管線格與貓咪碗都通奶，沒有洩漏或迴圈，且匹配接口形成一棵連通樹。
- **可填格（fillable cell）**：《貓咪收納大師》中必須恰好被一個可移動拼塊覆蓋的收納箱格子。
- **固定物品（fixed item）**：《貓咪收納大師》中已位於收納箱內、不可移動且不可被拼塊覆蓋的物品。
- **待放區（piece tray）**：《貓咪收納大師》中保存尚未放入收納箱之拼塊的可橫向捲動區域。
- **實質解答（material solution）**：忽略同一 equivalence group 中視覺與變形完全相同拼塊交換後的 Exact Cover 解答。
- **暴露卡牌（exposed tile）**：《貓咪三層配對》中仍在中央且沒有任何更高層重疊卡牌的可選卡牌。
- **遮擋者（blocker）**：與較低層卡牌有正面積重疊、尚未移除的更高層卡牌。
- **暫存槽（match tray）**：《貓咪三層配對》中依圖案分組保存已選卡牌的 9 格區域；三張相同圖案同步消除。
- **安全洗牌（certified shuffle）**：只重排中央剩餘卡牌圖案，並在 Solver 認證盤面仍可完成後才提交的工具動作。
- **配送路線（delivery route）**：《貓咪快遞員》中從起點開始、只使用正交相鄰可通行格且不重複格子的玩家 path。
- **配送站（delivery stop）**：帶有連續 order 的貓咪家；玩家必須依序進入，最後停在最末站。
- **單行道路（one-way edge）**：只允許 `from → to` 的相鄰可通行格連線；未標示的相鄰道路預設雙向。
- **油量上限（fuel limit）**：單關允許的最大移動步數；`fuelUsed` 固定為 `path.length - 1`。
- **唯一最短配送（unique shortest delivery）**：不讀保存答案的 Solver 找到的最佳步數路線剛好一條；較長合法路線不要求唯一。
- **字母學習卡（learning card）**：《ABC 發音小冒險》中同時顯示大寫、小寫、固定單字、中文意思與三種英文語音操作的學習步驟。
- **字母挑戰（letter challenge）**：《ABC 發音小冒險》中隱藏答案文字，只以圖片、單字語音及兩張字母卡進行的二選一作答步驟。
- **字母圖鑑（alphabet collection）**：《ABC 發音小冒險》中永久保存已完成字母、允許重播語音的複習集合；重新作答不清除圖鑑。
- **字母題庫驗證（alphabet validation）**：ABC 題目是固定 A～Z 對應與單一正解的二選一辨識資料，不含可搜尋的棋盤狀態，因此不適用 Puzzle Solver；由公開 validator 驗證連續 ID、唯一字母／單字、圖片、三種語音欄位及不同干擾字母。
- **學習洗牌袋（learning shuffle bag）**：固定學習題庫的隨機呈現序列；同一輪無遺漏、無重複，題序與游標會保存，重新整理後仍接續同一題。它不生成或修改題目內容。
- **注音五題組（zhuyin five-question group）**：《貓咪注音尋寶隊》中每累積答對五題完成的一組；答錯不前進，前二十組各解鎖一件既有裝飾。
- **數學隨機練習（random math practice）**：《一年級數學冒險》中依模式限定題池後洗牌，並為每題建立在回饋與重試期間保持不變的答案順序。
- **落子預覽（move preview）**：《貓咪五子棋》中玩家點選交叉點後顯示的半透明棋子；只有按下確認才加入正式走棋。
- **五連線（five in a row）**：《貓咪五子棋》中同色棋子沿水平、垂直或任一斜線連續五顆以上的勝利條件，不使用禁手規則。
- **AI 落子期限（AI move deadline）**：電腦每手從排程開始計算的最多 1000ms 時間；搜尋截止時提交目前最佳合法落子，玩家沒有思考倒數。

## Public seams

1. `CAT_GAME_CATALOG`／CommonJS：入口卡片、路由與各遊戲離線資源。
2. `CatPuzzleCore`／CommonJS public API：所有純規則、驗證、求解與格式化。
3. `manifest.webmanifest` 與 `service-worker.js`：安裝及同來源離線快取 contract。
4. 真實瀏覽器 UI：入口、畫面、互動、localStorage、響應式、無障礙與離線重載。
5. `CatGomokuCore`／CommonJS：15×15 棋盤、預覽、落子、勝負、序列化與嚴格恢復。
6. `CatGomokuAI`／CommonJS：四難度合法落子、戰術搜尋、deadline、取消與可注入 RNG。
7. `CatGomokuStorage`／CommonJS：`cat-gomoku:v1` 安全保存、分難度戰績、去重結算與備份驗證。
8. `CatGomokuRenderer`／CommonJS：設定、棋局、225 個可存取交叉點與勝敗結果標記。
