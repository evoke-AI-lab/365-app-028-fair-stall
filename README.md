# 028　今晚我開檔 / Night Market

在年宵攤位決定入貨和分工。逐筆核對收支與流失顧客，用同一批顧客只改一項決策再試。

Stock a fair stall and run the queues. Follow the till and lost sales, then change just one decision for the same crowd.

## 使用方法

使用 Node.js 24 及 pnpm 10.33.0。獨立模式毋須登入，課堂操作在瀏覽器內完成。離開前請另存所需作品。請先以合成資料試用。

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
pnpm start
```

本機試用 <http://localhost:3651/>。開發時可使用 `pnpm dev`。修改 `lesson/` 後執行 `pnpm lesson` 並重新載入。`public/work` 是建置結果。

## 365 入口

建置和執行時設定同一個 `PORTAL_URL`。入口路徑是 `/fair-stall`，健康檢查是 `/fair-stall/api/health`。每次請求由入口簽發身分憑證。請勿把憑證、密鑰或學生資料放入前端。

```sh
PORTAL_URL=https://example.invalid pnpm build
PORTAL_URL=https://example.invalid pnpm start
```

本專案的 [GitHub 原始碼](https://github.com/evoke-AI-lab/365-app-028-fair-stall) 與 `365.json` 的 `repoUrl` 相同。私人儲存庫只供獲授權成員使用。正式上架前須另行核對公開存取、素材授權、試教結果及入口設定。登記後保留原有 slug。詳見 [原始範本說明](TEMPLATE.md)。

## Development

Use Node.js 24 and pnpm 10.33.0. The first command block builds a standalone app with no login. Open the localhost link above. The second builds a portal app. Replace the example host at both build and run time. The portal signs each request. Identity credentials never belong in the browser. Health checks are on the app path followed by `/api/health`.

The language of the portal navigation follows the signed-in user or browser. The classroom activities use written Traditional Chinese and retain their original language examples. Use synthetic data for testing. Save work explicitly before closing the tab.

The learning activities are source modules, mounted directly on this Next.js page. Edit the entries below, run `pnpm lesson` and reload during development. Do not edit `public/work`. Keep the registered slug fixed. Check public access to `repoUrl` before portal registration. Clear media separately before redistribution.

- `main` → `lesson/room/main-boot.mjs` → `lesson/week-four/src/market/main.js`

## Source

[https://github.com/evoke-AI-lab/365-app-template](https://github.com/evoke-AI-lab/365-app-template/tree/296fc40bbc58eb4159e849e626da387f0a36e5c3) · 296fc40bbc58eb4159e849e626da387f0a36e5c3

MIT 適用於程式碼。第三方程式、標誌、示例錄音、圖像和教材各有授權範圍。 / Code is MIT. Separate rights apply to third-party code, logos, sample recordings, artwork and classroom materials.

## 在課堂試用

<img src="lesson/resources/app-icon.svg" width="48" height="48" alt="">  [課堂畫面 / Activity preview](catalogue/preview.webp)

1. 改以金魚公仔作主打商品。開啟「教學」，選擇時間及提問，投影一條問題。結束投影後檢查剛才的操作是否保留。
2. 「派題」只分享預設的活動和步驟。在同一裝置試用時可以列印任務紙。連結沿用入口的登入要求。
3. 學生在「檔案」另存 `.dd365card`。這是三欄短答，作品本身須使用原有儲存或匯出方式。經學校原有渠道收回檔案後，在「看回應」開啟同一活動的學習卡，最多 50 張。

教師桌和活動共用分頁，沒有獨立權限。只分享題目視窗。使用同頁投影時，先停止分享螢幕再返回回應。完成後清除回應、關閉分頁，並按校方指引處理已下載的檔案。

「夜市的間條檔篷」是本作圖示。`lesson/mark.svg` 用於分頁，`catalogue/icon.png` 供目錄裁切。合併並公開後才可測試 `365.json` 的圖片網址。已登記作品須在入口另行核對圖示設定。修改提問請編輯 `lib/i18n.ts`，學科按鈕對應見 `lesson/room/routes.mjs`。

## Classroom check

1. Run two rounds with the same traffic and weather. Change one decision, then check the queue and ledger. Open Teach, pick a duration and project a prompt. Return to the activity and check that the last change is still there.
2. Assign shares the preset and the step only. Print a task sheet for a local trial. Portal links keep the existing sign-in requirements.
3. In Files, save a `.dd365card` separately from any native project or export. Collect the three short answers through the school's existing channel. Review opens up to 50 cards for the same activity and view.

The desk shares this tab with the learner and has no role gate. Share only the question window. Stop screen sharing before returning to responses. Clear responses, close the tab and handle downloaded files according to the school's policy.

The compact tab icon is `lesson/mark.svg`. The directory crops `catalogue/icon.png`. Check the image URLs in `365.json` after the reviewed branch is merged and public. For existing listings, verify the portal's own image fields too. Edit prompts in `lib/i18n.ts` and subject bindings in `lesson/room/routes.mjs`. The language control applies to the shared tools and supported lesson screens.

## 保留作品 · Keep work

在「檔案」可選擇保留作品，預設關閉。保留攤位計劃、模擬進度和營業記錄。課堂回應請另存。裝置副本只適用於同一瀏覽器。若管理員已為本程式開啟 365 帳戶儲存，使用者可另行確認保留帳戶副本，供同一帳戶跨裝置取回。請勿輸入私人資料。在共用電腦只用作品檔，並保留最新的下載檔案作備份。刪除副本後，已開啟的作品仍在本頁。

In Files, keeping work is off by default. Keeps stall plans, simulation progress and trading records. Save classroom responses separately. A device copy stays in this browser. Where a portal administrator has enabled storage for this app, the user can confirm an account copy for use on another device. Use project files on shared computers. Keep personal details out of the work and download a backup. Removing a copy leaves the current page open.
