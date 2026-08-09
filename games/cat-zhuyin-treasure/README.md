# 貓咪注音尋寶隊

這款離線遊戲固定提供 500 關：原有 1–100 關、101–200 的 100 個單字、201–400 的 200 個二字詞，以及 401–500 的 100 個三字詞。

## 題庫與圖片

- 題庫分段位於 `js/data/levels-001-100.js` 至 `levels-401-500.js`，由 `js/levels.js` 統一載入。
- 新增詞彙的注音以教育部《國語辭典簡編本》115 年 6 月 26 日資料核對；多音字依圖片所表達的具體語義選定讀音。資料來源與授權說明：https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_concised_download.html
- `assets/questions/generation-manifest.json` 記錄第 101–500 關的詞彙、注音、檔名、提示詞與生成狀態。
- 400 張新增題圖與 15 張新貓狀態圖皆由 ChatGPT／Codex 內建 Image Gen 逐張產生，再轉為本機 WebP；遊戲執行時不會呼叫圖像 API，也不需要 API Key。

產生器預設使用已提交清單中的 400 筆正規化詞音資料，並以固定 SHA-256 指紋檢查來源；`npm run verify-zhuyin-generation` 會以唯讀模式重建並逐檔比對，確保結果沒有漂移。

如需以教育部原始 XLSX 重新交叉檢查，先安裝鎖定版本的工具，再執行產生器：

```powershell
python -m pip install -r games/cat-zhuyin-treasure/scripts/requirements-generation.txt
python games/cat-zhuyin-treasure/scripts/build-expansion-data.py --dictionary dict_concised_2014_20260626.xlsx --check
```

產生器只接受本次核對檔案的 SHA-256 `a9a4fd7259180113bfae2e94110eae87ac4dcf0bfcc91a6437c3ad4773ab7865`；教育部 ZIP 的 SHA-256 為 `fc83d27eb3fbf6fcfdb791e7d05ef60946b58ef8e8857ed165b612217b392806`。

## 進度與獎勵

- 目前進度使用 `cat-zhuyin-treasure:v2`；首次載入會從 `cat-zhuyin-treasure:v1` 複製並遷移，舊資料不刪除。
- 原本完成 100 關的玩家會保留星星、魚與 20 件裝飾，並從第 101 關繼續。
- 原三花貓永久可用；第 100、200、300、400、500 關各解鎖一隻新貓。
- 小裝飾只在前 100 關每 5 關解鎖，可套用到所有貓咪。

## 驗證

執行 `npm run verify` 會驗證題庫、進度與備份格式、所有 catalog／離線資產、完整測試及 Sites 正式 build。
