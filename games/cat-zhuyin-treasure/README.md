# 貓咪注音尋寶隊

這款離線遊戲固定提供 500 關：原有 1–100 關、101–200 的 100 個單字、201–400 的 200 個二字詞，以及 401–500 的 100 個三字詞。

## 題庫與圖片

- 題庫分段位於 `js/data/levels-001-100.js` 至 `levels-401-500.js`，由 `js/levels.js` 統一載入。
- 新增詞彙的注音以教育部《國語辭典簡編本》115 年 6 月 26 日資料核對；多音字依圖片所表達的具體語義選定讀音。資料來源與授權說明：https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_concised_download.html
- `assets/questions/generation-manifest.json` 記錄第 101–500 關的詞彙、注音、檔名、提示詞與生成狀態。
- 400 張新增題圖與 15 張新貓狀態圖皆由 ChatGPT／Codex 內建 Image Gen 逐張產生，再轉為本機 WebP；遊戲執行時不會呼叫圖像 API，也不需要 API Key。

如需重建題庫資料，可執行：

```powershell
python games/cat-zhuyin-treasure/scripts/build-expansion-data.py --dictionary <教育部簡編本 xlsx>
```

## 進度與獎勵

- 目前進度使用 `cat-zhuyin-treasure:v2`；首次載入會從 `cat-zhuyin-treasure:v1` 複製並遷移，舊資料不刪除。
- 原本完成 100 關的玩家會保留星星、魚與 20 件裝飾，並從第 101 關繼續。
- 原三花貓永久可用；第 100、200、300、400、500 關各解鎖一隻新貓。
- 小裝飾只在前 100 關每 5 關解鎖，可套用到所有貓咪。

## 驗證

執行 `npm run verify` 會驗證題庫、進度與備份格式、所有 catalog／離線資產、完整測試及 Sites 正式 build。
