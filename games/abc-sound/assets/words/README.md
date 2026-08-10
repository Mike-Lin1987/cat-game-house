# ABC 題目插圖

此目錄的 26 張 `webp` 插圖以 ChatGPT／Codex 內建 Image Gen 在開發階段逐張生成，並以 Sharp 轉為 512×512、品質 84 的 WebP。遊戲執行時只會載入這些本機檔案，不會呼叫生成服務或需要 API Key。

## 共用生成提示

```text
Use case: stylized-concept
Asset type: question illustration for a phonics game for Taiwanese first-grade children
Primary request: one clearly recognizable <subject>, centered and isolated
Subject details: <details>
Scene/backdrop: perfectly clean warm cream background, color #FFF8EC, no floor line and no scenery
Style/medium: original polished 2D children's textbook illustration; rounded friendly shapes; subtle hand-painted texture; soft coral red, sky blue, warm gold and cocoa-brown accents; visually consistent with a gentle calico-cat treasure adventure learning game
Composition/framing: one subject only, large centered close-up filling about 68% of the square canvas, generous even padding, simple strong silhouette
Lighting/mood: soft diffuse cheerful light, calm and low-stimulation
Constraints: no text, no alphabet letters, no words, no numbers, no phonetic symbols, no watermark, no logo, no border, no frame, no unrelated extra objects
```

`<subject>` 與 `<details>` 依題目替換，例如紅蘋果與葉子、彩色皮球、三花幼貓、完整女王人物、手掌 X 光片等。每個主題均以獨立生成呼叫建立，並經人工檢查辨識度、構圖一致性及無文字要求。
