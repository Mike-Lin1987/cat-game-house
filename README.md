# 遊戲小屋

一個可安裝、可離線、可持續增加新遊戲的純 HTML／CSS／JavaScript 單機遊戲入口。目前收錄十一款遊戲，包含四種難度的「貓咪五子棋」、適合 6～7 歲初學者的「ABC 發音小冒險」與 200 題「一年級數學冒險」；不載入 CDN、外部字型或第三方套件。

## 開始遊玩

### 電腦離線

直接雙擊根目錄的 `index.html` 進入遊戲小屋，再選擇遊戲。Windows 建議使用 Chrome 或 Edge。

### 手機

開啟正式 HTTPS 網址後：

- iPhone／iPad：使用 Safari，點「分享」→「加入主畫面」。
- Android：使用 Chrome，點選單 →「安裝應用程式」或「新增至主畫面」。

首次完整載入後，入口與已收錄遊戲會由 Service Worker 保存，可在沒有網路時再次開啟。進度保存在目前裝置的瀏覽器。

入口網站的「保護遊戲進度」可一次備份所有已收錄遊戲。重新安裝或更換手機前，請下載 JSON 備份檔；安裝完成後回到入口網站選擇「還原進度」即可繼續遊玩。備份與還原都在裝置本機完成，不會上傳資料。

## 目前遊戲

入口網站的每款遊戲名稱旁都有「操作教學」連結。十款遊戲提供繁體中文字幕、無旁白的離線影片；「一年級數學冒險」提供圖文操作指南，並與遊戲一起加入離線快取。

### 貓咪方格

規則：

- 每一列、每一欄與每個彩色區域都恰好放置一隻貓咪。
- 貓咪彼此不能水平、垂直或斜角接觸。
- 空白格點一下會標記 X；同一格在 0.5 秒內再點一下才會放置貓咪。
- X 或貓咪超過 0.5 秒後再點一下，會取消回空白。
- X 是玩家筆記，不影響答案判定。

內建 365 關：

| 關卡包 | 棋盤 | 關卡數 |
| --- | ---: | ---: |
| 入門 | 6×6 | 100 |
| 進階 | 8×8 | 100 |
| 挑戰 | 10×10 | 100 |
| 大師 | 12×12 | 65 |

### 貓咪彩色連線

規則：

- 從一隻貓咪拖曳至相同顏色與符號的貓咪。
- 路線不可交叉、重疊或經過其他端點。
- 所有相同貓咪都連接完成，而且路線覆蓋全部格子才算過關。
- 支援滑鼠、觸控、手寫筆及鍵盤；方向鍵延伸，Backspace 回退，Delete 清線。
- 提示只高亮下一格 4 秒，不會代替玩家放置路線。

內建 100 關：

| 關卡包 | 棋盤 | 關卡數 |
| --- | ---: | ---: |
| 入門 | 6×6 | 40 |
| 進階 | 8×8 | 35 |
| 挑戰 | 10×10 | 3 |
| 寬幅 | 6×8 | 10 |
| 長廊 | 6×10 | 6 |
| 專家 | 8×10 | 6 |

每種尺寸各自從第 1 關開始解鎖。星級依提示次數計算：0 次提示 3 星、1 次 2 星、2 次以上 1 星。

### 喵語分類接龍

規則：

- 每關固定 54 張牌；開局五列由左至右為 2、3、4、5、6 張，共 20 張，右上牌庫剩餘 34 張。
- 五列牌堆上緣對齊並只向下延伸，只能操作每列最下方露出的牌。
- 先把金色分類牌放進五個分類槽，再將奶油白提示牌送到正確分類。
- 收齊一個分類的提示後會釋放槽位；每批發牌最多 5 張，固定由左至右加入牌堆。
- 兩個備用格各可暫放一張露出牌；牌堆完全清空後，可將露出牌或備用格中的牌移到該空欄。
- v3.1 關卡會交錯分類與提示牌；過早發牌可能壓住關鍵牌。
- 步數沒有上限；各章有不同的三星步數門檻，超過後 10 步內為二星，再多為一星。
- 提示次數為 0／1／2 次以上時分別得到三／二／一星，最終星級取步數與提示評分的較低者。
- 發牌會從右上牌庫依序飛入五列；拖曳時會顯示浮牌、合法槽位提示、吸附落位與錯誤回彈。
- 清空牌庫、五列牌堆、兩個備用格並完成所有分類即可過關。

內建 L001～L100，共五章、每章 20 關。所有關卡皆由獨立 Solver 重新驗證可解、最多同時使用五個分類槽，並檢查固定 54 張牌、五欄階梯與 layout signature 不重複。

### 貓咪鮮奶管線

規則：

- 點擊或用鍵盤旋轉管線，讓鮮奶槽連到所有貓咪碗。
- 每隻貓都喝到牛奶就會立即通關；其他未通奶管線、洩漏或迴圈不阻止完成。
- 洩漏、通奶與連通狀態仍會即時標示，固定關卡的正式答案仍維持全部連通、零洩漏、無迴圈的嚴格品質。
- 提示只指出一格方向錯誤的管線；復原本身也計算一步。
- 支援 320px 的 10×10 完整棋盤、放大面板、鍵盤 grid 導覽與 reduced motion。

內建 L001～L100，共五章、每章 20 關，尺寸依序為 5×5、6×6、7×7、8×8、10×10。固定關卡皆由 rotation CSP Solver 重新證明唯一解、無洩漏、無迴圈、全部連通，並用 D4 canonical signature 排除旋轉與鏡像重複。

### 貓咪收納大師

規則：

- 將托盤裡的所有不規則拼塊完整收進木製箱子，每個可填格都必須恰好覆蓋一次。
- 拼塊不能超出箱子、重疊障礙或固定物品，也不能彼此重疊。
- 支援滑鼠、觸控與手寫筆拖放；可重新移動、取回、旋轉、翻面、提示與復原。
- 第三章起加入必須翻面的非對稱拼塊；固定物品與障礙會隨章節增加。
- 步數達到硬上限時，最後一步若同時完整收納仍以通關優先，否則停止操作並顯示失敗。
- 10×10 棋盤提供可平移的放大模式，頁面在 320px 寬度不產生水平捲動。

內建 L001～L100，共五章、每章 20 關。全部關卡由 BigInt bitmask、MRV 與回溯的 Exact Cover Solver 獨立證明唯一實質解；等價拼塊互換不重複計數，D4 canonical signature 排除旋轉與鏡像重複。

### 貓咪三層配對

規則：

- 只能選取沒有被更高層重疊卡牌遮住的亮色卡牌。
- 卡牌會依圖案集中進入 9 格暫存槽；每三張相同圖案同步消除。
- 第 9 張若剛好完成三消，會先消除再判定滿槽，不會誤判失敗。
- 提示使用限時 Solver；安全洗牌只在認證剩餘盤面仍可完成後才套用。
- 提示、復原與洗牌各 3 次；失敗後仍可復原上一步。

內建 L001～L120，共六章、每章 20 關。L038 依第二章規格為 36～54 張，L100 固定 108 張，第六章「銀河天台」由 108 張漸進至 L120 的 126 張。全部關卡皆由不讀 `knownSolution` 的 BigInt Solver 重新完成，峰值暫存槽小於 9，並以 D4 canonical signature 排除旋轉、鏡像與純圖案換名重複。

### 貓咪快遞員

規則：

- 從貓咪快遞員起點沿道路、廣場或橋梁上下左右規劃路線。
- 依任務卡順序造訪每個貓咪家；不可提前進入後面的配送站。
- 道路格不可重複；第三章起的單行道只能沿箭頭方向前進。
- 油量是每關路線長度上限；停在最後一站後按「出發」完成配送。
- 支援拖曳補格、點擊、路線回退／裁切、提示、清除路線、重來與鍵盤操作。

內建 L001～L100，共五章、每章 20 關，尺寸依序為 6×6、7×7、8×8、9×9、10×10。全部關卡由不讀 `solutionPath` 的 BigInt visited-mask Solver 重算並證明唯一最短路線；100 個 D4 canonical signature 全部不同。

### 貓咪五子棋

規則：

- 使用完整 15×15 棋盤，可選新手、簡單、挑戰或大師四種 AI 難度，也可選擇執黑棋或白棋；黑棋先下。
- 點選交叉點只會顯示半透明預覽，按「確認落子」後才正式下棋；也可取消預覽或認輸，不提供悔棋。
- AI 每手在玩家確認後 400～1000ms 內落子；玩家沒有思考倒數或時間限制。
- 橫向、直向或斜向先連成五顆以上即獲勝，採自由五子棋規則，不使用禁手。
- 各難度分別保存勝、敗、和、目前連勝與最佳連勝；未完成棋局可從入口繼續。

### 貓咪注音尋寶隊

規則：

- 看圖片或圖示辨認詞彙，再從兩個選項選出正確注音。
- 500 題固定內容會隨機排列，同一輪全部出現前不會重複。
- 答錯可以立即重試；答對會獲得一條小魚並進入下一關。
- 每五題完成一組並解鎖一件不重複的貓咪裝飾；集滿後仍可繼續練習。
- 支援鍵盤選項、`zh-TW` 語音朗讀與柔和提示音；關閉音效時會一併停用朗讀。

內建 500 題固定學習內容；前 100 題完整保留，101～500 題使用 400 個新詞彙與一題一張的本機圖片。每學會 100 題解鎖一種貓咪造型；舊版進度會安全遷移，未學題目則加入隨機題序。所有資產均隨網站離線快取，不呼叫外部圖片或付費 API。

### ABC 發音小冒險

適合台灣國小一年級、約 6～7 歲的英文字母初學者。介面以繁體中文引導，英文內容使用瀏覽器 `SpeechSynthesis` 的 `en-US` 英文語音，播放速率固定為適合低年級聆聽的 `0.5`：

- 每關先看字母學習卡，可重複聽字母、單字與「A is for Apple.」完整句子。
- 按「開始挑戰」後只保留圖片與單字語音，從兩張大型字母卡選答案。
- 答錯不扣分、不揭露答案，可立即重試；連錯兩次會再播放一次單字。
- 答對獲得一顆星星並解鎖圖鑑；每五個字母顯示一次鼓勵成果。
- 支援數字鍵 1／2 作答、空白鍵播放單字、Enter 前往下一步及 Escape 返回遊戲首頁。
- A～Z 每輪隨機排列且不重複；進度、星星、答錯統計、圖鑑與音效設定都保存在本機。

固定字母與單字：

| 字母 | 單字 | 中文 | 字母 | 單字 | 中文 |
| --- | --- | --- | --- | --- | --- |
| A a | Apple | 蘋果 | N n | Nest | 鳥巢 |
| B b | Ball | 球 | O o | Octopus | 章魚 |
| C c | Cat | 貓 | P p | Pig | 豬 |
| D d | Dog | 狗 | Q q | Queen | 女王 |
| E e | Egg | 蛋 | R r | Rabbit | 兔子 |
| F f | Fish | 魚 | S s | Sun | 太陽 |
| G g | Goat | 山羊 | T t | Tiger | 老虎 |
| H h | Hat | 帽子 | U u | Umbrella | 雨傘 |
| I i | Igloo | 冰屋 | V v | Van | 廂型車 |
| J j | Juice | 果汁 | W w | Whale | 鯨魚 |
| K k | Kite | 風箏 | X x | X-ray | X 光 |
| L l | Lion | 獅子 | Y y | Yo-yo | 溜溜球 |
| M m | Moon | 月亮 | Z z | Zebra | 斑馬 |

ABC 題庫位於 `games/abc-sound/js/levels.js`，26 張不含答案文字的原創插圖位於 `games/abc-sound/assets/words/`。這批插圖在開發階段以 ChatGPT／Codex 內建 Image Gen 逐張生成，再轉成 512×512 WebP；正式遊戲只讀取本機檔案，不呼叫圖片生成 API、不需要 API Key，也不依賴外部圖片。替換單字時須同步更新英文、中文、圖片路徑、三種語音文字與干擾字母，並執行 `node --test games/abc-sound/tests/*.test.js`；新圖需提供繁體中文 `alt`，且不可在圖中直接放答案。

若要加入真人錄音，可在關卡增加選用的 `audio.letter`、`audio.word`、`audio.sentence` 或 `audio.feedback` 本機相對路徑，並將音檔加入 catalog 的 `offlineAssets`。語音控制器會優先播放指定音檔，失敗或未提供時才回退至 `SpeechSynthesis`；不需要 API Key。

### 一年級數學冒險

依台灣國小一年級上學期範圍提供固定 001～200 題，分為 10 以內的數、比長短、順序與多少、分與合、生活形狀、30 以內的數、加法、減法與整點九個單元。冒險、單元、錯題與快速挑戰皆採無重複隨機題序，答案選項也會隨機排列；進度使用 `math-adventure:v2` 保存在本機。精確數量由程式排列單一 GPT Image 物件，長短與整點由 CSS／SVG 繪製。

## 新增其他遊戲

`js/game-catalog.js` 是入口卡片、路由與離線資源的單一資料來源。標準流程：

1. 在 `games/<game-id>/` 放入可直接執行的遊戲頁與資源。
2. 在 `assets/game-covers/` 加入 960×540 WebP 入口卡片封面。現有十款非注音遊戲封面由 ChatGPT／Codex 內建 Image Gen 產生並存為本機檔案；執行遊戲時不會呼叫圖像 API，也不需要 API Key。
3. 在 `CAT_GAME_CATALOG` 新增一筆資料，包含穩定 `id`、標題、卡片眉題 `eyebrow`、說明、明確 HTML 入口 `href`、教學頁 `tutorialHref`、進度用 `storageKey`、封面與 `offlineAssets`。
4. 執行 `npm run verify`。

入口 UI 與 Service Worker 都會依 catalog 自動處理新遊戲，不需要修改核心程式。

## 新增貓咪方格關卡

關卡包設定集中在 `js/packs.js`。可在 4×4～12×12 範圍內新增一筆 pack，或調整既有 pack 的 `levelCount`，再執行：

```powershell
npm run generate-levels
npm run validate-levels
```

選關、分頁、解鎖與進度統計會自動依 pack 設定產生。每個 pack 的 `id` 必須穩定且不可重複；已發布後請勿更改，否則既有玩家紀錄無法對應。

產生器使用固定 seed，輸出會寫入 `js/levels.js`。遊戲執行期間不會隨機產生關卡，也不會讀取外部 JSON。

## 新增貓咪彩色連線關卡

設定集中在 `games/cat-color-connect/js/config.js`。每個 pack 使用穩定 `id`、`rows`、`columns`、關卡數、章節與固定 seed；UI、解鎖、分頁及驗證器皆由資料設定推導。

```powershell
npm run generate-cat-connect-levels
npm run validate-cat-connect-levels
```

正式關卡拆在 `games/cat-color-connect/js/levels-*.js`，遊戲執行期間不會啟動產生器或求解器。驗證報告輸出至 `reports/cat-color-connect/`。

## 重建喵語分類接龍關卡

內容、固定 seed 與 54 張牌布局產生器位於 `scripts/cat-word-solitaire/`。正式關卡拆為五個資料檔，runtime 不會執行產生器。

```powershell
npm run generate-cat-word-layouts
npm run validate-cat-word-levels
npm run validate-cat-milk-pipe-levels
npm run validate-cat-storage-levels
npm run report-cat-word-levels
```

驗證報告輸出至 `reports/cat-word-solitaire/`，包含每關總牌數、5 欄布局、Solver 結果、難度與內容審核狀態。

## 開發與驗證

需求：Node.js 18 以上。專案沒有 npm runtime dependencies；完整 `npm run verify` 的瀏覽器 QA 另需 Codex Desktop 內建 Playwright，或設定 `PLAYWRIGHT_NODE_MODULES` 指向可用的 Playwright 安裝。

```powershell
npm test
npm run validate-levels
npm run validate-cat-connect-levels
npm run validate-cat-word-levels
npm run validate-cat-milk-pipe-levels
npm run validate-cat-storage-levels
npm run validate-cat-triple-levels
npm run validate-cat-courier-levels
npm run validate-offline
npm run verify
npm run build
```

`npm run build` 是 GPT Sites 專用的零依賴靜態複製步驟，輸出至忽略版控的 `dist/`；直接雙擊 source `index.html` 不需要先建置。

教學影片的可重現 Canvas 場景位於 `scripts/tutorial-videos/` 與各遊戲的產生腳本。分別產生十支 WebM 後放回各遊戲目錄，再執行：

```powershell
npm run fix-tutorial-video-duration
```

此步驟會補上 Chrome MediaRecorder 輸出缺少的 24.5 秒 duration metadata，讓播放控制列可正確顯示與拖曳。

完整關卡重建約需數分鐘：

```powershell
npm run generate-levels
```

## 儲存與相容性

- 貓咪方格進度使用 `localStorage` key `cat-grid-game:v1`，搬到獨立路由後仍保持相同資料結構。
- 貓咪彩色連線進度使用 `localStorage` key `cat-color-connect:v1`，包含各尺寸解鎖、最佳紀錄、設定與未完成 session。
- 喵語分類接龍進度使用 `localStorage` key `cat-word-solitaire:v2`，包含章節解鎖、最佳紀錄、設定與五欄未完成 session；舊四欄 session 會安全清除。
- 貓咪鮮奶管線進度使用 `localStorage` key `cat-milk-pipes:v1`，包含逐關解鎖、最佳星級／步數／時間、設定、累計時間與未完成 rotation session。
- 貓咪收納大師進度使用 `localStorage` key `cat-storage-master:v1`，包含逐關解鎖、最佳星級／步數／時間、設定、累計時間與未完成 placements session。
- 貓咪五子棋進度使用 `localStorage` key `cat-gomoku:v1`，包含最近難度、玩家棋色、四難度戰績／連勝與未完成棋局；落子預覽及 AI 搜尋狀態不會寫入。
- 貓咪注音尋寶隊進度使用 `localStorage` key `cat-zhuyin-treasure:v2`，包含目前關卡、小魚、裝飾、貓咪造型、答題統計及待顯示里程碑；舊 `cat-zhuyin-treasure:v1` 會在載入或備份還原時遷移。
- ABC 發音小冒險進度使用 `localStorage` key `abc-sound-adventure:v1`，包含 `currentLevel`、`highestUnlockedLevel`、永久 `completedLetters`、本輪 `currentRunCompletedLetters`、`totalStars`、`totalWrongAnswers`、逐字母錯答統計、`soundEnabled`、完成狀態及待顯示里程碑；損壞欄位會由公開核心安全修復。
- 入口會在 HTTPS 環境自動向瀏覽器申請 persistent storage，降低系統因容量壓力自動清除進度的機率。
- 「備份進度」會將 catalog 宣告的全部遊戲進度匯出成單一 JSON；「還原進度」只接受目前 catalog 中 storage key 相符的遊戲，寫入失敗時會回復原值。
- persistent storage 不能抵抗使用者清除網站資料；iPhone／iPad 的新主畫面圖示也可能使用獨立儲存空間，因此重新安裝前仍應保留備份檔。
- 儲存空間不可用時仍可完整遊玩，但重新整理後不會保留進度。
- `file://` 可直接遊玩；PWA 安裝與離線快取需要 HTTPS 或 localhost。
- 使用標準 Web App Manifest、Service Worker、HTML、CSS 與 JavaScript；Safari 實機相容性不在 Windows 上虛報。

## 專案結構

- `index.html`、`portal.css`：遊戲小屋入口。
- `js/game-catalog.js`：可擴充遊戲 catalog。
- `manifest.webmanifest`、`service-worker.js`、`js/pwa.js`：安裝與離線能力。
- `games/cat-grid/index.html`：貓咪方格獨立入口。
- `games/cat-color-connect/`：貓咪彩色連線獨立 runtime、固定關卡及資料驅動 UI。
- `games/cat-word-solitaire/`：喵語分類接龍獨立 runtime、固定 54 張牌關卡、Solver 與內容 review 頁。
- `games/cat-milk-pipes/`：貓咪鮮奶管線獨立 runtime、固定樹狀關卡、rotation Solver、generator 與 review 頁。
- `games/cat-storage-master/`：貓咪收納大師獨立 runtime、100 關固定 Exact Cover 關卡、Solver、generator 與 review 頁。
- `games/cat-triple-match/`：貓咪三層配對獨立 runtime、120 關固定三層配對關卡、Solver、generator 與 review 頁。
- `games/cat-gomoku/`：貓咪五子棋獨立 runtime、15×15 自由五子棋核心、四難度限時 AI、存檔戰績與本機勝敗圖片。
- `games/cat-zhuyin-treasure/`：貓咪注音尋寶隊獨立 runtime、500 關固定題庫、本機插圖與版本化進度狀態機。
- `games/abc-sound/`：ABC 發音小冒險獨立 runtime、A～Z 固定題庫、英文語音控制器、本機 GPT 生成 WebP、圖鑑與版本化進度。
- `tutorials/*/index.html`、`games/*/tutorial.webm`：各遊戲的離線教學頁與影片。
- `assets/tutorials/`、`scripts/tutorial-videos/`：共用教學頁樣式及可重現影片產製工具。
- `styles.css`、`js/app.js`：貓咪方格 UI 與遊戲流程。
- `js/packs.js`、`js/core.js`、`js/levels.js`：關卡設定、規則與固定 365 關。
- `scripts/`、`tests/`：產生、離線稽核與自動化驗證。
- `reports/cat-color-connect/`：100 關獨立求解及唯一性驗證報告。
- `reports/cat-word-solitaire/`：100 關五欄、五槽、54 張牌及內容驗證報告。
- `worker/`、`scripts/build-site.js`：GPT Sites 靜態託管包裝，不參與本機遊戲 runtime。
- `docs/design/`：核准概念圖與視覺 fidelity ledger。

## 授權

本專案採用 [MIT License](./LICENSE)，可自由使用、修改與散布；使用時請保留原始版權與授權聲明。
