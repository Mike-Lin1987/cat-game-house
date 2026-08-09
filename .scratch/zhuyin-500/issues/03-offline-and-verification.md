# 03 Offline and verification

- Status: completed
- Blocked by: 02-assets-and-ui
- 更新 catalog、Service Worker、Sites build，執行完整驗證與雙軸 review。
- `npm run verify`：304/304 tests 通過，題庫零差異重建、離線稽核與 Sites build 通過。
- 瀏覽器驗證：360×640、390×844、768×1024、1024×768、1440×900；錯答、重答、快速連點、鍵盤、音效、v1→v2、100/200/400/500 里程碑均通過。
- Service Worker 接管後停止伺服器，斷網重整並完成第 1 關；另在線抽查第 101、200、400、500 關題圖、貓咪及里程碑，無 console error。
- Standards／Spec review 的 Important findings 已修正：v2 損壞回退 v1、canonical milestone queue、storage key/schema 配對、固定教育部來源 checksum 與產生器重現檢查。
