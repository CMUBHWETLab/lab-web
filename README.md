# 穿戴式科技與高齡醫學實驗室網站

中國醫藥大學北港附設醫院穿戴式科技與高齡醫學實驗室的多頁靜態網站。使用純 HTML、CSS、JavaScript，無需建置步驟。

## 本機預覽

可直接用瀏覽器開啟 `index.html`。若已安裝 Python，也可在專案資料夾執行 `python -m http.server 8000`，再開啟 `http://localhost:8000`。

## 部署至 GitHub Pages

1. 將本資料夾內容推送到 GitHub repository 的預設分支。
2. 在 repository 的 **Settings → Pages** 中，選擇 **Deploy from a branch**。
3. Branch 選擇預設分支，資料夾選擇 **/(root)**，儲存後等待部署。

所有站內資源均使用相對路徑，可部署在 `username.github.io/repository-name/` 下。

## 更新內容

- 首頁公告與常用連結：編輯 `index.html`。
- 內頁內容：編輯 `about.html`、`research.html`、`news.html`、`contact.html`。
- 配色與版型：編輯 `styles.css`。
- 主視覺照片：替換 `image/cmubh.jpg`。
- 導覽互動：編輯 `script.js`。

## 小助手

羊駝按鈕不顯示文字標籤。進站約 5 秒後顯示歡迎氣泡，8 秒後收起，之後每隔 45–90 秒隨機出現；開啟聊天或切換到背景頁籤時不顯示。點擊氣泡可開啟聊天。

輸入框按 Enter 傳送，Shift + Enter 換行；中文輸入法選字時的 Enter 不會送出問題。

所有頁面會透過共用的 `script.js` 顯示右下角聊天視窗，呼叫 `https://lab-assistant.sf151210.workers.dev`。更換後端時，修改 `ASSISTANT_ENDPOINT`；介面樣式位於 `styles.css` 的 `.lab-assistant` 相關規則。

Worker 接受 `POST` JSON `{ "question": "問題" }`，回傳 `{ "answer": "回答" }`。目前每個問題獨立處理，不傳送對話歷史，也不將對話寫入瀏覽器儲存。使用者問題會送至 Cloudflare AI。

目前 Worker 僅允許來源 `https://cmubhwetlab.github.io`，正式網站為 `https://cmubhwetlab.github.io/lab-web/`。本機預覽可以查看介面，但 AI 請求會被來源限制阻擋；若要本機測試，必須在 Worker 明確加入對應的本機來源，請勿改用萬用來源。直接開啟 HTML 檔案也無法測試 AI 連線。

AI 的研究室知識與指令由 Cloudflare Worker 的 `LAB_INFO` 和系統訊息控制；修改網站文字不會自動同步至 Worker。公開使用前應在後端加入限流及用量控制，來源檢查不能取代這些措施。

目前未提供研究室專屬聯絡方式、成員、實際計畫或成果，因此網站僅呈現概括研究主題與院方官方聯絡資訊；取得資料後再補入正式內容。

聯絡頁使用 `https://lin.ee/BbGiD0D` 作為 LINE 加入連結（由官方 QR Code 解碼取得）；按鈕與 QR Code 皆可點擊前往。聯絡卡片與地圖並排，較窄螢幕會自動改為上下排列。
