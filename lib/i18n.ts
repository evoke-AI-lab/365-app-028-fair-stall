import type { KeptButton, KeptState } from './kept-work'

// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  aiCheck: 'AI 可能會出錯，使用前請先核對。',
  noCredit: '你現在沒有可用的 AI 額度',
  creditPage: '查看你的額度和原因',
  aiOff: '這裏尚未開通 AI。',
  answerUnusable: 'AI 的回應不完整或不合用，請再試一次。',
  checkInput: '請檢查你輸入的內容：可能沒有填寫，或者太長。',
  filesLabel: '附加檔案（可以不加）',
  filesKinds: '圖片、PDF、Word、PowerPoint 和 Excel（新舊版本）、RTF、OpenDocument、Pages、Keynote、Numbers、影片、文字檔，或整個資料夾。大小和數目不限。影片只看畫面，不聽聲音。',
  filesPrivacy: '檔案內容會傳送到 AI 服務。請先遮蓋學生的姓名和其他個人資料。',
  chooseFiles: '選擇檔案',
  chooseFolder: '選擇資料夾',
  dropFiles: '也可以把檔案或資料夾拖到這裏。',
  filesChosen: '已選 {count} 個檔案。AI 只知道編號，不知道檔案名稱，除非你在問題中寫出名稱。',
  removeFile: '移除 {name}',
  removeAllFiles: '全部移除',
  readingFiles: '正在讀第 {file} 個檔案，共 {files} 個。',
  notesOnFiles: '檔案較多，AI 會分開閱讀，已讀完 {notes} 部分。',
  filesUnreadable: '所選的檔案全部未能讀取，所以沒有問 AI。原因寫在每個檔案旁邊。',
  whyEmpty: '在這個檔案裏找不到可以讀取的文字或圖片。',
  whyUnsupported: '不支援這種檔案。如果是文件，請先存成 PDF；如果是壓縮檔，請先解壓，再加入裏面的檔案。',
  whyOldOffice: '這個檔案用了 1997 年之前的 Office 格式。請先用 Word、Excel 或 PowerPoint 開啟，再另存為新的格式或 PDF。',
  whyPassword: '這個檔案有密碼。請先移除密碼。',
  whyDamaged: '檔案損壞，或未能讀完。',
  whyPicture: '這個瀏覽器打不開這種圖片。請先存成 JPEG 或 PNG。',
  whyVideo: '這個瀏覽器播放不到這段影片。請先轉成 MP4（H.264）。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
  whyNoText: '在這個檔案裏找不到文字，而這種檔案裏的圖片不會讀。如果有圖片，請先存成 PDF。',
  whyOldIwork: '這個檔案用了 2013 年之前的 Pages、Keynote 或 Numbers 格式。請先用較新的版本開啟並儲存，或者存成 PDF。',
  whySound: '這是錄音或音樂。這裏的 AI 只會讀和看，不會聽。',
  whyGoogle: '這只是 Google 文件的連結，裏面沒有內容。請先在 Google 下載為 Word、Excel、PowerPoint 或 PDF。',
  whyGoogleLink: '這只是 Google 服務的連結，裏面沒有內容。請先在 Google 開啟，再把需要的內容存成 PDF 或截圖。',
  whyTooLong: '這個檔案的文字太多，未能讀完。請先分成幾個較小的檔案。',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  aiCheck: 'AI can be wrong. Check the answer before you use it.',
  noCredit: 'You have no AI credit to use at the moment',
  creditPage: 'See your credit, and why',
  aiOff: 'AI is not switched on here yet.',
  answerUnusable: 'The AI\'s answer was incomplete or could not be used. Please try again.',
  checkInput: 'Please check what you entered: something is missing or too long.',
  filesLabel: 'Add files (optional)',
  filesKinds: 'Pictures, PDF, Word, PowerPoint and Excel (old and new), RTF, OpenDocument, Pages, Keynote, Numbers, videos, text files, or a whole folder. Any size and any number. A video is watched, not listened to.',
  filesPrivacy: 'What is in the files is sent to the AI service. Cover the names and other personal details of pupils first.',
  chooseFiles: 'Choose files',
  chooseFolder: 'Choose a folder',
  dropFiles: 'You can also drop files or a folder here.',
  filesChosen: 'Files chosen: {count}. The AI knows them by their numbers, and by name only if you write the name in your question.',
  removeFile: 'Remove {name}',
  removeAllFiles: 'Remove all',
  readingFiles: 'Reading file {file} of {files}.',
  notesOnFiles: 'There is a lot to read, so the AI reads it in parts. Parts read so far: {notes}.',
  filesUnreadable: 'None of the files could be read, so the AI was not asked. The reason is beside each file.',
  whyEmpty: 'No text or picture that can be read was found in this file.',
  whyUnsupported: 'This kind of file cannot be read. If it is a document, save it as a PDF first. If it is a zip or another archive, unpack it first and add the files in it.',
  whyOldOffice: 'This file is in a format of Office from before 1997. Open it in Word, Excel or PowerPoint first, and save it in the new format or as a PDF.',
  whyPassword: 'This file has a password. Remove the password first.',
  whyDamaged: 'The file is damaged, or could not be read to its end.',
  whyPicture: 'This browser cannot open this kind of picture. Save it as JPEG or PNG first.',
  whyVideo: 'This browser cannot play this video. Convert it to MP4 (H.264) first.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
  whyNoText: 'No text was found in this file, and pictures in this kind of file are not read. If it has some, save it as a PDF first.',
  whyOldIwork: 'This file is in a format of Pages, Keynote or Numbers from before 2013. Open and save it in a newer version first, or save it as a PDF.',
  whySound: 'This is a sound recording or music. The AI here reads and looks, but does not listen.',
  whyGoogle: 'This is only a link to a Google file, with nothing in it. Download it from Google as Word, Excel, PowerPoint or PDF first.',
  whyGoogleLink: 'This is only a link to something at Google, with nothing in it. Open it there first, and save what you need as a PDF or a screenshot.',
  whyTooLong: 'There is more text in this file than can be read. Split it into smaller files first.',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

/**
 * What an app that keeps work (lib/kept-work.ts) says of it: each state, each button with what it asks first, and the two of the choice
 * in `two`. The button is the one that `button()` gives.
 */
export const keptWords: Record<KeptState | KeptButton | `${KeptButton}Ask` | 'elsewhereAsk' | 'chooseHere' | 'chooseAccount', Record<Locale, string>> = {
  off: { 'zh-HK': '作品只留在本頁。離開前請儲存作品檔。', en: 'Work stays on this page. Save a file before leaving.' },
  unseen: {
    'zh-HK': '你的 365 帳戶內有這個 App 的作品，但暫時未能載入，本頁會再嘗試。如已在本頁開始寫，請先儲存作品檔。',
    en: 'Your 365 account has work from this app, but it could not be loaded yet. This page will try again. If you have already started writing here, save a file first.',
  },
  left: {
    'zh-HK': '你的 365 帳戶內仍有這個 App 的作品。本頁之後的更改不再保留，離開前請儲存作品檔。',
    en: 'Your 365 account still has work from this app. Changes on this page are no longer kept. Save a file before leaving.',
  },
  saving: { 'zh-HK': '正在保留…', en: 'Keeping…' },
  kept: { 'zh-HK': '已保留在這部裝置。請不時儲存作品檔作備份。', en: 'Kept on this device. Save a file now and then as a backup.' },
  both: { 'zh-HK': '已保留在這部裝置和你的 365 帳戶。請不時儲存作品檔作備份。', en: 'Kept on this device and in your 365 account. Save a file now and then as a backup.' },
  account: { 'zh-HK': '已保留在你的 365 帳戶，這部裝置沒有副本。', en: 'Kept in your 365 account, with no copy on this device.' },
  two: {
    'zh-HK': '這裏的作品與 365 帳戶內的不同。請選擇繼續使用哪一份；另一份會被取代，請先儲存作品檔。',
    en: 'The work here and the work in your 365 account differ. Choose which one to go on with. It replaces the other, so save a file first.',
  },
  failed: { 'zh-HK': '未能保留。離開前請儲存作品檔。', en: 'Your work could not be kept. Save a file before leaving.' },
  elsewhere: {
    'zh-HK': '保留的作品已在另一個分頁改動，本頁不再自動保留。請儲存作品檔，或重新載入。',
    en: 'The kept work was changed in another tab, so this page keeps no more. Save a file, or reload.',
  },
  elsewhereAsk: {
    'zh-HK': '這個瀏覽器保留的可能是另一分頁較新的作品。要刪除那份作品嗎？請先儲存本頁的作品檔。',
    en: 'This browser may have newer work from another tab. Delete that copy? Save a file of this page first.',
  },
  unreadable: {
    'zh-HK': '未能讀取之前保留的作品。如要重新保留，請先刪除它。',
    en: 'The work that was kept cannot be read. To start again, delete it first.',
  },
  keep: { 'zh-HK': '在這部裝置保留', en: 'Keep on this device' },
  keepAsk: {
    'zh-HK': '請只在自己的裝置上保留。下次在這個瀏覽器開啟時，作品會自動出現。使用同一帳戶的人會看到它，這個網站的其他 App 亦可讀取，所以不要寫下私人資料。瀏覽器可能會清除作品，請另存作品檔作備份。',
    en: 'Only on your own device. Your work will be here the next time you open this page in this browser. Anyone who uses the same account will see it, and other apps on this website can read it, so write nothing private. The browser may clear it: save a file as a backup.',
  },
  keepBoth: { 'zh-HK': '在這部裝置及 365 帳戶保留', en: 'Keep here and in my 365 account' },
  keepBothAsk: {
    'zh-HK': '作品會保留在這部裝置，並存入你的 365 帳戶，讓你在其他裝置繼續。請只在自己的裝置上這樣做。使用同一帳戶的人會看到並可更改它，這個網站的其他 App 亦可讀取，營運 365 的人員技術上亦能讀取，所以不要寫下私人資料。作品會一直保留，直至你在這裏或 365 的「設定」刪除。請另存作品檔作備份。',
    en: 'Your work is kept on this device and in your 365 account, so that you can go on with it on another one. Only on your own device. Anyone who uses the same account can see and change it, other apps on this website can read it, and so can the people who run 365, so write nothing private. It stays until you delete it here or in the settings of 365. Save a file as a backup.',
  },
  forget: { 'zh-HK': '不再保留', en: 'Stop keeping' },
  forgetAsk: {
    'zh-HK': '要刪除這部裝置上保留的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work kept on this device? What is on this page stays. Save a file before leaving.',
  },
  forgetHere: { 'zh-HK': '從這部裝置移除', en: 'Remove from this device' },
  forgetHereAsk: {
    'zh-HK': '要移除這部裝置上的副本嗎？365 帳戶內的作品會保留。',
    en: 'Remove the copy on this device? The work in your 365 account stays.',
  },
  forgetAccount: { 'zh-HK': '從 365 帳戶刪除', en: 'Delete from my 365 account' },
  forgetAccountAsk: {
    'zh-HK': '要刪除 365 帳戶內的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work in your 365 account? What is on this page stays. Save a file before leaving.',
  },
  chooseHere: { 'zh-HK': '用這裏的作品', en: 'Use the work here' },
  chooseAccount: { 'zh-HK': '用 365 帳戶的作品', en: 'Use the one in my account' },
}

// Classroom interface. Question data is in the activity folder.
export const classroomTexts: Record<string,Record<Locale,string>> = {
  "k66e559ab12b0": {
    "zh-HK": "關閉",
    "en": "Close"
  },
  "kdbf2f1a0fb32": {
    "zh-HK": "已建立工作檔，可在本作品重新開啟。",
    "en": "Open the saved file here to resume."
  },
  "k5902114c52bf": {
    "zh-HK": "載入工作檔",
    "en": "Open project"
  },
  "k636f4f38bd61": {
    "zh-HK": "載入後會取代目前的進度。如要保留，請先下載原有工作檔。",
    "en": "Opening this file replaces this session. Save your current work first if you want to keep it."
  },
  "k97dd8d6de73f": {
    "zh-HK": "先儲存",
    "en": "Save first"
  },
  "k1800e4dbf3b7": {
    "zh-HK": "取消",
    "en": "Cancel"
  },
  "k454e67ce328c": {
    "zh-HK": "載入",
    "en": "Open"
  },
  "k4caa36f5d05c": {
    "zh-HK": "已載入工作檔。",
    "en": "Project opened."
  },
  "kdf10c5d6c7b4": {
    "zh-HK": "這份檔案不適用。請選擇本作品匯出的工作檔。",
    "en": "Choose a valid file previously saved from this activity."
  },
  "kc65c933569a5": {
    "zh-HK": "作品與顯示",
    "en": "Work and display"
  },
  "k559de1991d13": {
    "zh-HK": "匯出圖卡",
    "en": "Export a card"
  },
  "k89fa1b6c7de2": {
    "zh-HK": "下載工作檔",
    "en": "Save project"
  },
  "kade0b2af36a6": {
    "zh-HK": "開啟工作檔",
    "en": "Open project"
  },
  "k9901af49ec96": {
    "zh-HK": "教師手記與資料來源",
    "en": "Teaching notes and sources"
  },
  "k8ab674115cc3": {
    "zh-HK": "退出全螢幕",
    "en": "Exit full screen"
  },
  "kf46fc0c3957d": {
    "zh-HK": "全螢幕",
    "en": "Full screen"
  },
  "kf5acf9a9eed1": {
    "zh-HK": "重新開始",
    "en": "Start over"
  },
  "ka09f973fdea4": {
    "zh-HK": "活動內容只在這一頁處理。離開前請另存工作檔，在共用裝置上使用後請關閉分頁。",
    "en": "All activity data stays on this page. Save before leaving. Close the tab on a shared device."
  },
  "k8f3710caaef7": {
    "zh-HK": "教師手記",
    "en": "Teaching notes"
  },
  "k1017c63cd0b2": {
    "zh-HK": "資料來源",
    "en": "References"
  },
  "kfede16efe167": {
    "zh-HK": "作品圖卡",
    "en": "Your card"
  },
  "k46f9544fda95": {
    "zh-HK": "下載圖卡",
    "en": "Save PNG"
  },
  "k62ad7f590e2b": {
    "zh-HK": "列印",
    "en": "Print"
  },
  "k52e42641d4e4": {
    "zh-HK": "分享",
    "en": "Share"
  },
  "k1ab23415058a": {
    "zh-HK": "工作檔",
    "en": "Project"
  },
  "kf380772ecfb4": {
    "zh-HK": "分享前請核對畫面及文字，避免包含個人資料。",
    "en": "Check the picture and text for personal details before sharing."
  },
  "kab10523f10ed": {
    "zh-HK": "可先下載，再傳送圖卡。",
    "en": "Download the card to share it."
  },
  "kfd22e67bd4fb": {
    "zh-HK": "暫時未能匯出，請再試一次。",
    "en": "Could not export. Please try again."
  },
  "kef8921a9b938": {
    "zh-HK": "教師手記",
    "en": "Notes"
  },
  "kabe77e262114": {
    "zh-HK": "活動",
    "en": "Activities"
  },
  "k003afa5c8d12": {
    "zh-HK": "匯出",
    "en": "Export"
  },
  "kdc927c5c41c8": {
    "zh-HK": "更多選項",
    "en": "More"
  },
  "k8955ba2df942": {
    "zh-HK": "此裝置未能切換全螢幕。",
    "en": "Full screen is unavailable."
  },
  "ke9a6c94317f8": {
    "zh-HK": "重新開始？",
    "en": "Start over?"
  },
  "kfe2b2612ed6d": {
    "zh-HK": "這次活動的紀錄將會清除。",
    "en": "This clears the current activity."
  },
  "kf0bcefc0174a": {
    "zh-HK": "請選擇 16 MB 以內的 PNG、JPEG 或 WebP 圖片。",
    "en": "Choose a PNG, JPEG or WebP under 16 MB."
  },
  "k5fd23ae3cbb7": {
    "zh-HK": "文字已複製。",
    "en": "Copied."
  },
  "kd6a93761428f": {
    "zh-HK": "複製文字",
    "en": "Copy text"
  },
  "k46b85989763b": {
    "zh-HK": "請選取文字並使用裝置的複製功能。",
    "en": "Select the text and copy on your device."
  },
  "k37a1d87cb68e": {
    "zh-HK": "空架",
    "en": "Empty"
  },
  "k04db54f55a42": {
    "zh-HK": "雨棚已架好",
    "en": "Shelter in place"
  },
  "kfdd80cd1a146": {
    "zh-HK": "橘 子 金 魚 屋",
    "en": "Lucky Little Things"
  },
  "k7146011e54c5": {
    "zh-HK": "收銀",
    "en": "Till"
  },
  "k831ba962d65e": {
    "zh-HK": "包貨",
    "en": "Pack"
  },
  "k21828155b67d": {
    "zh-HK": "前排",
    "en": "Front"
  },
  "k6cf06a6b2616": {
    "zh-HK": "金魚",
    "en": "Goldfish"
  },
  "k85543218c474": {
    "zh-HK": "柑橘",
    "en": "Orange"
  },
  "kb425776cc175": {
    "zh-HK": "點選貨品，放在前排方便取貨。",
    "en": "Tap a product for the faster front shelf."
  },
  "k940b086bee2f": {
    "zh-HK": "同一批顧客，哪個決定最重要？",
    "en": "Same crowd. Which choice matters most?"
  },
  "k07c250a33c08": {
    "zh-HK": "收檔後仍在包貨",
    "en": "Clearing paid orders"
  },
  "kcf8b33725be9": {
    "zh-HK": "已收檔",
    "en": "Closed"
  },
  "k706ce9679804": {
    "zh-HK": "18:29 突發",
    "en": "18:29 Event"
  },
  "k618027275ecd": {
    "zh-HK": "19:12 截單",
    "en": "19:12 Close"
  },
  "k66174c858665": {
    "zh-HK": "柑橘售價",
    "en": "Orange price"
  },
  "k4af5108bbef0": {
    "zh-HK": "金魚售價",
    "en": "Fish price"
  },
  "kec8696cf225e": {
    "zh-HK": "柑橘入貨量",
    "en": "Orange stock"
  },
  "kf68f2cb94845": {
    "zh-HK": "金魚入貨量",
    "en": "Fish stock"
  },
  "k28fbc1206368": {
    "zh-HK": "開檔分工",
    "en": "Starting role"
  },
  "kb0387998dc79": {
    "zh-HK": "當眼位置",
    "en": "Front shelf"
  },
  "kea8914efb02b": {
    "zh-HK": "應變決定",
    "en": "Event response"
  },
  "k07b0784c556b": {
    "zh-HK": "成交",
    "en": "Paid"
  },
  "kbeaf53437e2e": {
    "zh-HK": "超出預算",
    "en": "Price"
  },
  "kcee16940419c": {
    "zh-HK": "缺貨",
    "en": "Sold out"
  },
  "k58418624df19": {
    "zh-HK": "等候過久",
    "en": "Wait"
  },
  "k42847d5fd76a": {
    "zh-HK": "已截單",
    "en": "Closed"
  },
  "ka97071bfe774": {
    "zh-HK": "待包貨",
    "en": "Packing"
  },
  "k3a57bcd735c5": {
    "zh-HK": "實收",
    "en": "Receipts"
  },
  "k2a81b4cd96d1": {
    "zh-HK": "流失",
    "en": "Lost"
  },
  "k75d6732bfe04": {
    "zh-HK": "校園年宵",
    "en": "School market"
  },
  "k85dc77f1fe0c": {
    "zh-HK": "準備開檔",
    "en": "Planning"
  },
  "ke90ffd3b6b2b": {
    "zh-HK": "攤位模擬，顧客先付款再取貨。收銀和包貨的輪候數字見下方。",
    "en": "Customers pay, then collect an order. The queue counts appear below."
  },
  "keaf1bf986188": {
    "zh-HK": "前排貨架",
    "en": "Place at front"
  },
  "k43c9834e29db": {
    "zh-HK": "放在前排",
    "en": "Place at front"
  },
  "k7f7adb134910": {
    "zh-HK": "預算",
    "en": "Budget"
  },
  "k3e006b3cf9cc": {
    "zh-HK": "租金",
    "en": "Fee"
  },
  "kffa44022cb39": {
    "zh-HK": "入貨",
    "en": "Stock"
  },
  "k8fd7f818c68e": {
    "zh-HK": "餘額",
    "en": "Left"
  },
  "kd02c01506a6f": {
    "zh-HK": "售價",
    "en": "Price"
  },
  "k132661db12c3": {
    "zh-HK": "入貨量",
    "en": "Quantity"
  },
  "k5ee6dad051c6": {
    "zh-HK": "減少",
    "en": " decrease"
  },
  "keba5fb542b1f": {
    "zh-HK": "增加",
    "en": " increase"
  },
  "k0f17530c0058": {
    "zh-HK": "每件成本",
    "en": "Cost"
  },
  "k135835bbae8c": {
    "zh-HK": "毛利",
    "en": "Margin"
  },
  "k24fa243faa3e": {
    "zh-HK": "後排",
    "en": "Back"
  },
  "k0dc98ff94024": {
    "zh-HK": "套用",
    "en": "Apply"
  },
  "k9589bc4afe9a": {
    "zh-HK": "每件毛利",
    "en": "Margin per unit"
  },
  "kc2a6ffa62915": {
    "zh-HK": "開檔現金",
    "en": "Opening cash"
  },
  "k266df460317e": {
    "zh-HK": "租金",
    "en": "Rent"
  },
  "kb11b0d0c5be1": {
    "zh-HK": "柑橘",
    "en": "Oranges"
  },
  "k2f5088087690": {
    "zh-HK": "金魚",
    "en": "Fish"
  },
  "k6b380bc15364": {
    "zh-HK": "餘額",
    "en": "Cash"
  },
  "kf7c8f3a103b7": {
    "zh-HK": "超出預算",
    "en": "Over budget"
  },
  "kcf0e1b5ecf7d": {
    "zh-HK": "現金不足，請減少入貨。",
    "en": "Reduce the order to stay within budget."
  },
  "ke03f21e361dc": {
    "zh-HK": "請先入貨。",
    "en": "Buy stock first."
  },
  "k84c95885bd7f": {
    "zh-HK": "同一批客人，只改一個決定",
    "en": "Same crowd. One change."
  },
  "kdf4e5cebc291": {
    "zh-HK": "三百元，怎樣開檔？",
    "en": "How would you spend $300?"
  },
  "k7f1dd06efe74": {
    "zh-HK": "重新開局",
    "en": "New game"
  },
  "ka48dc08d517b": {
    "zh-HK": "客流",
    "en": "Crowd"
  },
  "k7541f200a86a": {
    "zh-HK": "顧客的到達時間、喜好和耐性全部固定。",
    "en": "Arrival times, preferences and patience are unchanged."
  },
  "kfbde0171df81": {
    "zh-HK": "一人負責入貨，一人安排收銀及包貨，另一人觀察人龍。也可獨自遊玩。",
    "en": "Choose stock, assign roles and observe queues. Play solo or in threes."
  },
  "k003d8cca8ffe": {
    "zh-HK": "今次只改",
    "en": "Change only"
  },
  "k17313764e484": {
    "zh-HK": "請選一項",
    "en": "Choose one"
  },
  "k83879edf2ea7": {
    "zh-HK": "第一局的應對",
    "en": "First response"
  },
  "kecece2c12951": {
    "zh-HK": "機動同學",
    "en": "Helper"
  },
  "k567fd231ef84": {
    "zh-HK": "兩人分別收銀及包貨。選擇一款貨品放在前排，每次取貨可節省一分鐘。",
    "en": "One cashier and one packer are on duty. A front-shelf item takes one minute less to collect."
  },
  "kbd6d966aea92": {
    "zh-HK": "重播同一批客人",
    "en": "Replay the same crowd"
  },
  "k80d37ad859d4": {
    "zh-HK": "開檔",
    "en": "Open the stall"
  },
  "k9f3a4aee22a3": {
    "zh-HK": "返回上局帳簿",
    "en": "Last ledger"
  },
  "k07e97a5ed4ea": {
    "zh-HK": "第 ",
    "en": "Round "
  },
  "k8cbf1823b6d2": {
    "zh-HK": " 局",
    "en": ""
  },
  "k9019de5d4611": {
    "zh-HK": "暫停",
    "en": "Pause"
  },
  "kee46ab7b757d": {
    "zh-HK": "繼續",
    "en": "Resume"
  },
  "k46c546443731": {
    "zh-HK": "跳到下一步",
    "en": "Skip ahead"
  },
  "k8ed634b61461": {
    "zh-HK": "重看已發生的情況",
    "en": "Review elapsed time"
  },
  "k4b859ec2799b": {
    "zh-HK": "突發",
    "en": "Event"
  },
  "k924f11d72c23": {
    "zh-HK": "截單",
    "en": "Close"
  },
  "k3bfb4dfb6059": {
    "zh-HK": "只可先改一項",
    "en": "ONE RESPONSE"
  },
  "kecf4644a197f": {
    "zh-HK": "人龍在哪裏？",
    "en": "Where is the queue?"
  },
  "kbf78857210f6": {
    "zh-HK": "等候付款",
    "en": "Till"
  },
  "k458c632f4d8c": {
    "zh-HK": "已付待取",
    "en": "Paid, waiting"
  },
  "k1dcfaa9d647f": {
    "zh-HK": "點按圖表重看該刻",
    "en": "Select a point in time"
  },
  "k82ca945ca8a2": {
    "zh-HK": "兩條隊伍的長度，可用時間滑桿重看。",
    "en": "Two queue lengths. Use the timeline to revisit a moment."
  },
  "k5304bc6431b1": {
    "zh-HK": "應變",
    "en": "Response"
  },
  "k47b322de6406": {
    "zh-HK": "18:29 暫停，你可以選擇一項應對方法。",
    "en": "The game pauses for a decision at 18:29."
  },
  "k18a9a0f46395": {
    "zh-HK": "只改一項，結果差多少？",
    "en": "One change. What moved?"
  },
  "kc584ddbd6872": {
    "zh-HK": "收檔，核對每一筆",
    "en": "Close the stall and reconcile"
  },
  "kb1a000267902": {
    "zh-HK": "人",
    "en": "arrivals"
  },
  "kcc63d021d09f": {
    "zh-HK": "只改一項再玩",
    "en": "Change one thing"
  },
  "k4162e662cdf3": {
    "zh-HK": "換另一項重播",
    "en": "Try a different change"
  },
  "k43cd0df36b60": {
    "zh-HK": "新局",
    "en": "New game"
  },
  "k0910a09b5d7c": {
    "zh-HK": "利潤差額",
    "en": "Profit difference"
  },
  "k9289627d1dd5": {
    "zh-HK": "成交",
    "en": "Sold"
  },
  "ke07659394658": {
    "zh-HK": "現金",
    "en": "Cash"
  },
  "k767661ba4d59": {
    "zh-HK": "紅線為收銀，綠線為包貨。",
    "en": "Red line is the till, green line is the packing queue."
  },
  "kb88e721b02a3": {
    "zh-HK": "等候付款最高",
    "en": "Peak till"
  },
  "kcebdd0383a45": {
    "zh-HK": "待取最高",
    "en": "Peak paid queue"
  },
  "k27a2a84394c4": {
    "zh-HK": "查看",
    "en": "Inspect"
  },
  "k79eaaab62bcf": {
    "zh-HK": " 局流水",
    "en": " transactions"
  },
  "k3847c681cadb": {
    "zh-HK": "現金不足，未能加裝雨棚。",
    "en": "Not enough cash for shelter."
  },
  "kcb850a60ba74": {
    "zh-HK": "同一批顧客",
    "en": "SAME CROWD"
  },
  "kb31fe0625da6": {
    "zh-HK": "有人願意付款，卻沒有等到結帳。",
    "en": "Some willing customers may walk away."
  },
  "kc96f634ed2cb": {
    "zh-HK": "先打開流水看原因。下一局可以只改價錢、入貨量、貨架或分工，再比較同一位顧客。",
    "en": "Check the ledger first. Change one variable, then compare the same customer across both rounds."
  },
  "k934ba38bf24b": {
    "zh-HK": "流水及存貨",
    "en": "Transactions and stock"
  },
  "kdb82f521bf30": {
    "zh-HK": "逐筆查帳",
    "en": "Each customer"
  },
  "k25eee04811fe": {
    "zh-HK": "下載 CSV",
    "en": "Export CSV"
  },
  "ka4a953f56c72": {
    "zh-HK": "實收",
    "en": "Sales"
  },
  "k442d81a73e98": {
    "zh-HK": "減 · 已售貨品成本",
    "en": "Less goods sold"
  },
  "k2117cfcd51b7": {
    "zh-HK": "毛利",
    "en": "Gross margin"
  },
  "k7bf1a0e89d34": {
    "zh-HK": "減 · 租金及雨棚",
    "en": "Less fee and shelter"
  },
  "kd181b8c373c8": {
    "zh-HK": "減 · 逾時費",
    "en": "Less overtime"
  },
  "ka8b53c8149e7": {
    "zh-HK": "利潤",
    "en": "Profit"
  },
  "k069f34393e73": {
    "zh-HK": "開檔總預算",
    "en": "Budget"
  },
  "kf4ad3fac1453": {
    "zh-HK": "減 · 全數入貨",
    "en": "Less stock purchase"
  },
  "kb660db195d75": {
    "zh-HK": "加 · 實收",
    "en": "Plus receipts"
  },
  "k46bddf94baac": {
    "zh-HK": "減 · 全部營運費用",
    "en": "Less operating costs"
  },
  "k139633a6b016": {
    "zh-HK": "收檔現金",
    "en": "Closing cash"
  },
  "k5d44ad2ebd1b": {
    "zh-HK": "另存貨值（按成本）",
    "en": "Unsold at cost"
  },
  "k40d1aff4056a": {
    "zh-HK": "餘貨",
    "en": " left"
  },
  "kae10d2743643": {
    "zh-HK": "餘貨按成本列作存貨，未變成現金。截單後每多用一分鐘包貨收取一元。所有數值均為模擬。",
    "en": "Unsold goods are held at cost, separate from cash. Packing after closing costs $1 a minute. All values are fictional."
  },
  "kffdb24b6a702": {
    "zh-HK": "留給下一組的建議，引用一筆交易或一個數字。",
    "en": "Leave the next group one rule using a figure or a transaction."
  },
  "k39dd45f4d229": {
    "zh-HK": "匯出收檔報告",
    "en": "Export the report"
  },
  "kbf0fae3a3365": {
    "zh-HK": "顧客紀錄",
    "en": "Customer ledger"
  },
  "k78bcf3ef9b81": {
    "zh-HK": "顯示",
    "en": "Show"
  },
  "k9194dffe6ada": {
    "zh-HK": "全部",
    "en": "All"
  },
  "kf6b141e8101c": {
    "zh-HK": "兩局結果不同",
    "en": "Changed between rounds"
  },
  "kd109a8213df0": {
    "zh-HK": "報價在排隊時鎖定。上限是當時這位顧客願付的最高金額。",
    "en": "Prices lock on arrival. Cap means willingness to pay at that time."
  },
  "k4e0547ec3117": {
    "zh-HK": "報價 ／ 上限",
    "en": "Quote / cap"
  },
  "k32527c6b997f": {
    "zh-HK": "實際等候 ／ 耐性（分鐘）",
    "en": "Wait / patience (minutes)"
  },
  "k0b8d79e89935": {
    "zh-HK": "付款或離開",
    "en": "Payment or exit"
  },
  "k45e4849cb2be": {
    "zh-HK": "取貨",
    "en": "Collection"
  },
  "kf5f78cd086fa": {
    "zh-HK": "另一局",
    "en": "Other run"
  },
  "k2327d3d8a8f5": {
    "zh-HK": "這一類沒有顧客。",
    "en": "None in this category."
  },
  "k69eefc26b622": {
    "zh-HK": "請在「今次只改」選擇並調整一項。",
    "en": "Choose one change and adjust its value."
  },
  "kf9415ee024bb": {
    "zh-HK": "餘貨 · 柑橘 ／ 金魚",
    "en": "Left · Orange / fish"
  },
  "ke6ad1a606e11": {
    "zh-HK": "成交 ／ 到訪",
    "en": "Sold / arrived"
  },
  "k52823d5d6d7a": {
    "zh-HK": "正在等待第一位客人。",
    "en": "Waiting for the first customer."
  },
  "k6b883806b19a": {
    "zh-HK": "設定這一輪客流",
    "en": "Choose a crowd"
  },
  "k626ef7831c72": {
    "zh-HK": "18:29 的變化",
    "en": "Event at 18:29"
  },
  "k2e7e71888de4": {
    "zh-HK": "客流編號 · 1 至 99",
    "en": "Crowd number · 1 to 99"
  },
  "ka963fcc57ca0": {
    "zh-HK": "同一情境及編號會產生相同顧客。編號是 4 的倍數時，金魚公仔需要禮物包裝。",
    "en": "The same scene and number reproduce the visitors. Multiples of four need gift wrapping for fish."
  },
  "ka50e3cdf7646": {
    "zh-HK": "使用這批顧客",
    "en": "Use this crowd"
  },
  "kbf9e7e3f4184": {
    "zh-HK": "顧客",
    "en": "Customer"
  },
  "k7ad3cae42252": {
    "zh-HK": "到達",
    "en": "Arrival"
  },
  "keafda0f94494": {
    "zh-HK": "報價",
    "en": "Quoted price"
  },
  "kd905c5f51501": {
    "zh-HK": "願付上限",
    "en": "Spending limit"
  },
  "k90e28e856be0": {
    "zh-HK": "等候時間 ／ 耐性（分鐘）",
    "en": "Wait / patience (min)"
  },
  "k851690ad9983": {
    "zh-HK": "仍在等候",
    "en": "Pending"
  },
  "k495d851c137a": {
    "zh-HK": "可在收檔後查閱兩局的同一位顧客。",
    "en": "After closing you can compare this customer in both runs."
  },
  "ka8634ced1943": {
    "zh-HK": "已放在前排",
    "en": "Now on the front shelf"
  },
  "k08be8e3cf7a5": {
    "zh-HK": "請輸入 1 至 99 的整數。",
    "en": "Enter an integer from 1 to 99."
  },
  "k3cf97fb1a56e": {
    "zh-HK": "保留 A 局，再試另一項？",
    "en": "Keep A and retry?"
  },
  "k1ce73f1eaa66": {
    "zh-HK": "B 局會被取代。可先下載整份工作檔。",
    "en": "The new run replaces B. Save your work first if necessary."
  },
  "kabe014ab4d1c": {
    "zh-HK": "重試",
    "en": "Retry"
  },
  "kfaef2ac2e811": {
    "zh-HK": "重新開檔？",
    "en": "Start again?"
  },
  "k153126b903e0": {
    "zh-HK": "現有兩局及建議會清除。",
    "en": "Both rounds and the note will clear."
  },
  "k03337429f657": {
    "zh-HK": "重新開始",
    "en": "Restart"
  },
  "k60a3f22e72b0": {
    "zh-HK": "請先完成本局。可暫停或下載工作檔。",
    "en": "Finish this round, pause or save a project."
  },
  "kf8c6b293dd27": {
    "zh-HK": "完成一局後可查帳。",
    "en": "Finish a round to see the ledger."
  },
  "k8a9bd6a75a63": {
    "zh-HK": "實收 ",
    "en": "Sales "
  },
  "k5b70bad7a35c": {
    "zh-HK": "　現金 ",
    "en": "　Cash "
  },
  "kb069b420d806": {
    "zh-HK": "　存貨值 ",
    "en": "　Unsold "
  },
  "k6cfe897cc45d": {
    "zh-HK": "　利潤 ",
    "en": "　Profit "
  },
  "k15b6f21490cb": {
    "zh-HK": "成交 ／ 流失 ",
    "en": "Sold / lost "
  },
  "kb805f141fcc2": {
    "zh-HK": "　逾時費 ",
    "en": "　Overtime "
  },
  "k14e9fb7fd2b6": {
    "zh-HK": "入貨 ／ 單價",
    "en": "Stock / price"
  },
  "k88a289727a88": {
    "zh-HK": "下一次",
    "en": "Next time"
  },
  "k9adbe484ddc6": {
    "zh-HK": "年宵收檔紀錄",
    "en": "Market ledger"
  },
  "k793418a02201": {
    "zh-HK": "攤位計劃",
    "en": "Stall plan"
  },
  "kd57a40fed256": {
    "zh-HK": "起始預算",
    "en": "Starting cash"
  },
  "ka102fa37caa5": {
    "zh-HK": "虛構課堂模擬。存貨以成本計算。現金加上餘貨成本減起始預算等於利潤。",
    "en": "Classroom simulation. Profit equals cash plus closing inventory at cost less starting cash."
  },
  "k6f151fa02069": {
    "zh-HK": "三人輪流負責採購、分工和查帳。給兩隊相同情境和客流編號，先討論要觀察哪一條人龍。",
    "en": "Share purchasing, staffing and bookkeeping. Give both teams the same scene and crowd number. Predict the bottleneck."
  },
  "k6f0183743df1": {
    "zh-HK": "18:00 開檔",
    "en": "18:00 Start"
  },
  "k46ef3ea2c6a2": {
    "zh-HK": "租金 36 元。柑橘成本 5 元，金魚 8 元。前排每次補 6 件，後排 3 件。補貨員可免除補貨所需的 3 分鐘。",
    "en": "Rent is $36. Unit costs are $5 and $8. Front shelves refill six units, back shelves three. A runner removes the three-minute refill delay."
  },
  "k788b41324dba": {
    "zh-HK": "18:29 事件",
    "en": "18:29 Event"
  },
  "k45df9291b3f6": {
    "zh-HK": "顧客有不同預算、耐性和偏好。先付款，後取貨。待包貨訂單過多會暫停收銀。新決定只影響後續流程。",
    "en": "Customers have individual budgets and patience. They pay before collection. Checkout stalls when too many orders await packing. Responses only affect later events."
  },
  "k80d89bc68e0e": {
    "zh-HK": "已付款的訂單必須包妥。每逾時一分鐘扣一元。查一位流失顧客，再用同一批顧客只改一個決定。",
    "en": "Complete every paid order at $1 per overtime minute. Trace a lost visitor. Replay with one change and compare the same ID."
  },
  "k36e345025103": {
    "zh-HK": "金額、人流、排隊和價格反應全部為虛構。餘貨先按成本計值，若最後報廢，須另扣餘貨成本。本活動不收款或預測實際收益。",
    "en": "Costs, behaviour and queues are fictional. Inventory is held at cost. If discarded, deduct that value separately. No payments or forecasts."
  },
  "k009af7b4d183": {
    "zh-HK": "原創課堂模型。沒有採用真實成交資料。",
    "en": "Original classroom simulation without real transaction records."
  },
  "k433957b37bc2": {
    "zh-HK": "入貨",
    "en": "Plan"
  },
  "k277c67bf5b88": {
    "zh-HK": "流水",
    "en": "Sales"
  },
  "k7ff4b364d946": {
    "zh-HK": "開檔",
    "en": "Live"
  },
  "k33ad0a11e4ad": {
    "zh-HK": "帳簿",
    "en": "Ledger"
  }
}

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    graphics: '繪圖方式',
    flat: '另開輕量版',
    depth: '另開立體版',
    alternate: '從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。',
    flatOn: '正在使用輕量繪圖。學習任務及計算方式維持不變。',
    chapters: '章節',
    back: '返回作品目錄',
    about: '作品資料',
    native: '顯示原有工具列',
    nativeOff: '收起原有工具列',
    home: '活動',
    common: '課堂工具',
    actions: '學科操作',
    undo: '復原',
    redo: '重做',
    restart: '另開一次活動',
    retry: '重新開始',
    retryBody: '另開一頁由示例開始，本頁的進度會保留至關閉為止。',
    fresh: '開啟新分頁',
    cancel: '取消',
    disabled: '目前沒有可以復原的步驟。',
    original: '原有工具',
    files: '檔案',
    desk: '教學',
    close: '關閉',
    return: '返回活動',
    done: '完成',
    lang: '切換課堂工具語言至英文',
    language: 'EN',
    frameOnly: '課堂工具已切換為繁體中文，原有教材保留原文。',
    fullLang: '已切換至繁體中文。',
    room: '教師桌',
    plan: '備課',
    send: '派題',
    review: '看回應',
    team1: '個人',
    team2: '二人一組',
    team3: '小組',
    length: '課堂時間',
    minutes: '分鐘',
    timed: '建議時間',
    step0: '想一想',
    step1: '動手做',
    step2: '說明發現',
    step: '步驟',
    next: '下一步',
    prev: '上一步',
    board: '投影題目',
    boardNow: '在本頁投影',
    second: '另開投影視窗',
    otherWindow: '投影視窗已開啟。請只分享題目視窗。',
    focus: '顯示投影視窗',
    end: '結束投影',
    hide: '遮蓋題目',
    reveal: '顯示題目',
    covered: '已暫停投影',
    free: '請看老師示範',
    start: '開始計時',
    pause: '暫停計時',
    clearTime: '重新計時',
    timeEnd: '時間到',
    pen: '畫筆',
    rubber: '清除筆畫',
    hideToolbar: '隱藏工具列',
    view: '檢視',
    question: '本節問題',
    penHint: '在題目上畫線，或點選起點和終點。切換步驟後可返回查看。',
    presentHint: '投影只顯示預設題目和課堂筆畫。請在返回教學頁前停止分享螢幕。',
    blocked: '視窗未能開啟。請選「在本頁投影」。',
    onPage: '結束後返回本頁活動。',
    showWork: '示範目前作品',
    showWorkHint: '這會顯示作品現有內容。請先檢查姓名、相片和答案。',
    nativeGuide: '原有教學指引',
    more: '教學提示與資料',
    expected: '學習成果',
    check: '課前留意',
    choose: '選擇開場步驟',
    handout: '下載任務紙',
    print: '列印或另存 PDF',
    assignBody: '學生開啟後會看見所選步驟，然後進入相同的活動示例。',
    link: '複製題目連結',
    qr: '學生題目二維碼',
    noLink: '這個版本只在本機使用。請投影題目或下載任務紙交給學生。',
    noState: '連結只包含預設步驟，不會傳送目前作品、姓名或答案。學生仍須有權使用學校入口。',
    copied: '已複製題目連結。',
    selectLink: '請複製已選取的網址。',
    openTask: '開始活動',
    safety: '不含作答資料',
    taskHint: '活動後，在「檔案」開啟「學習卡」，寫下自己的發現。',
    filesTitle: '作品與學習卡',
    work: '目前作品',
    continue: '繼續編輯',
    save: '下載工作檔',
    open: '開啟工作檔',
    solo: '課堂紀錄',
    card: '學習卡',
    cardHint: '寫下觀察，下載後交給老師。',
    fileHint: '工作檔和學習卡用途不同。離開前請另存所需檔案。',
    noFile: '目前畫面可另存學習卡。',
    tip: '只保留在這個分頁，不會自動交給老師。',
    safe: '毋須填寫姓名。請避免寫入個人資料。',
    a0: '我的想法',
    a1: '我做了甚麼',
    a2: '我的證據',
    ph0: '我原先認為……',
    ph1: '我改動了……',
    ph2: '我觀察到……因此……',
    openCard: '開啟學習卡',
    downloadCard: '下載學習卡',
    printCard: '列印學習卡',
    workCard: '交給老師的檔案為 .dd365card。原有作品請另存工作檔。',
    nothing: '請先寫下一項觀察。',
    wrong: '這份學習卡不適用。請核對作品編號、活動和檔案內容。',
    replace: '用檔案取代現有學習卡？',
    replaceHint: '目前這張學習卡的內容將會被取代，課堂作品維持不變。',
    confirm: '確認取代',
    ready: '已建立下載，請檢查下載資料夾。',
    opened: '已開啟本作品的學習卡。',
    reviewTitle: '比較同一題的回應',
    collect: '開啟學生學習卡',
    moreCards: '加入學習卡',
    how: '請學生從「檔案」下載學習卡，經學校原有渠道交回。可一次選取多份檔案，在本機並排閱讀。',
    accepts: '只讀取本活動的 .dd365card，每次課堂最多 50 份。關閉分頁後清除。',
    loaded: '已讀取',
    omit: '未能加入',
    badGroup: '只接受本活動的有效學習卡。請核對檔案、大小和數量。',
    clearGroup: '清除這批回應',
    areYouSure: '從本頁清除全部回應？',
    stillThere: '原來下載的檔案不會刪除。',
    clear: '清除',
    blank: '未填寫',
    side: '選兩份並排閱讀',
    response: '學習卡',
    prevCard: '上一份',
    nextCard: '下一份',
    error: '這個操作暫時未能使用，請查看原有工具。',
    challenge: '課堂任務紙',
    demo: '放大示範',
    stop: '停止',
    status: '投影中',
    notice: '資料只在本機處理',
    guide: '操作說明',
    shortcuts: '投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。',
    fileClass: '下載及分享',
    report: '學習卡摘要',
    take: '用此步驟開始',
    join: '學生預覽',
    manual: '返回教師桌',
    nativeTip: '學科工具可在原有工作區使用。',
    mode: '顯示選項',
    tag: '課堂',
  },
  en: {
    graphics: 'Rendering',
    flat: 'Open a lighter view',
    depth: 'Open the 3D view',
    alternate: 'The example opens in a new tab. The current tab stays open. 3D depends on device support.',
    flatOn: 'The lighter view keeps the same task and calculations.',
    chapters: 'Chapters',
    back: 'Back to the collection',
    about: 'About this activity',
    native: 'Show original toolbar',
    nativeOff: 'Hide original toolbar',
    home: 'Activity',
    common: 'Class tools',
    actions: 'Activity controls',
    undo: 'Undo',
    redo: 'Redo',
    restart: 'Open a fresh activity',
    retry: 'Start over',
    retryBody: 'A fresh example will open in a new tab. Work in this tab stays here until you close it.',
    fresh: 'Open in a new tab',
    cancel: 'Cancel',
    disabled: 'There is nothing to undo yet.',
    original: 'Original tools',
    files: 'Files',
    desk: 'Teach',
    close: 'Close',
    return: 'Back to activity',
    done: 'Done',
    lang: 'Switch class tools to Traditional Chinese',
    language: '繁',
    frameOnly: 'Class tools are now in English. The lesson retains its original language.',
    fullLang: 'Switched to English.',
    room: 'Teacher desk',
    plan: 'Plan',
    send: 'Assign',
    review: 'Review',
    team1: 'Individual',
    team2: 'Pairs',
    team3: 'Groups',
    length: 'Lesson time',
    minutes: 'min',
    timed: 'Suggested time',
    step0: 'Think',
    step1: 'Try',
    step2: 'Explain',
    step: 'Step',
    next: 'Next',
    prev: 'Back',
    board: 'Present',
    boardNow: 'Present here',
    second: 'Open board window',
    otherWindow: 'Board open. Share only the question window.',
    focus: 'Show board window',
    end: 'End presentation',
    hide: 'Cover',
    reveal: 'Reveal',
    covered: 'Screen covered',
    free: 'Watch the demonstration',
    start: 'Start timer',
    pause: 'Pause timer',
    clearTime: 'Restart timer',
    timeEnd: 'Time is up',
    pen: 'Pen',
    rubber: 'Clear marks',
    hideToolbar: 'Hide tools',
    view: 'View',
    question: 'Lesson question',
    penHint: 'Draw, or tap two endpoints. Your marks stay with this step.',
    presentHint: 'The board shows preset prompts and marks only. Stop sharing before you return to the desk.',
    blocked: 'Window unavailable. Choose Present here.',
    onPage: 'Return to this activity after presenting.',
    showWork: 'Show current work',
    showWorkHint: 'The current work will be visible. Check names, photos and answers first.',
    nativeGuide: 'Activity guide',
    more: 'Notes and sources',
    expected: 'Outcome',
    check: 'Before class',
    choose: 'Start at',
    handout: 'Save task sheet',
    print: 'Print or save PDF',
    assignBody: 'Students see the chosen prompt, then enter the same example.',
    link: 'Copy task link',
    qr: 'Student task QR code',
    noLink: 'This version is local. Present the prompt or give students the task sheet.',
    noState:
      'Links contain a preset step only. No session, names or answers are sent. Students need access to the site.',
    copied: 'Link copied.',
    selectLink: 'Copy the selected address.',
    openTask: 'Start activity',
    safety: 'No responses included',
    taskHint: 'After the activity, open Response card in Files to record a finding.',
    filesTitle: 'Work and responses',
    work: 'Current work',
    continue: 'Keep editing',
    save: 'Save project',
    open: 'Open project',
    solo: 'Class record',
    card: 'Response card',
    cardHint: 'Record a finding and give the file to your teacher.',
    fileHint: 'Projects and response cards are separate. Save what you need before leaving.',
    noFile: 'Save a response card for this activity.',
    tip: 'Kept in this tab only. Nothing is sent automatically.',
    safe: 'No name needed. Leave out personal details.',
    a0: 'My prediction',
    a1: 'What I tried',
    a2: 'My evidence',
    ph0: 'At first I thought…',
    ph1: 'I changed…',
    ph2: 'I noticed… so…',
    openCard: 'Open response',
    downloadCard: 'Save response',
    printCard: 'Print response',
    workCard: 'Give the .dd365card file to your teacher. Save the project separately.',
    nothing: 'Add one observation first.',
    wrong: 'This card cannot be used here. Check the activity and the file.',
    replace: 'Replace this response with the selected file?',
    replaceHint: 'Only the response card will be replaced. Your activity stays intact.',
    confirm: 'Replace',
    ready: 'Download started. Check your Downloads.',
    opened: 'Response card opened.',
    reviewTitle: 'Compare responses',
    collect: 'Open student cards',
    moreCards: 'Add cards',
    how: 'Students save a card in Files and hand it in through your existing channel. Select several files to compare them here.',
    accepts: 'Only .dd365card files for this activity. Up to 50 in this tab. Closing the tab clears the list.',
    loaded: 'Loaded',
    omit: 'Skipped',
    badGroup: 'Check the activity, file size and the 50-card limit.',
    clearGroup: 'Clear these cards',
    areYouSure: 'Remove all responses from this tab?',
    stillThere: 'Your downloaded files will be untouched.',
    clear: 'Clear',
    blank: 'No response',
    side: 'Choose two to compare',
    response: 'Response',
    prevCard: 'Previous card',
    nextCard: 'Next card',
    error: 'This action is unavailable. Check the original toolbar.',
    challenge: 'Task sheet',
    demo: 'Enlarge activity',
    stop: 'Stop',
    status: 'Presenting',
    notice: 'Processed on this device',
    guide: 'Controls',
    shortcuts: 'On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.',
    fileClass: 'Download and share',
    report: 'Response summary',
    take: 'Use this step',
    join: 'Preview as a student',
    manual: 'Return to desk',
    nativeTip: 'Use subject tools on the original stage.',
    mode: 'Display options',
    tag: 'Class',
  },
}
export const dd365Lessons = {
  main: {
    id: '028',
    view: 'main',
    slug: 'fair-stall',
    area: 'decide',
    subject: {
      'zh-HK': '企業與經濟',
      en: 'Enterprise',
    },
    team: 3,
    doIt: {
      'zh-HK': '以相同客流和天氣做兩次生意。第二次只改一個決定，再看隊伍和帳簿。',
      en: 'Run two rounds with the same traffic and weather. Change one decision, then check the queue and ledger.',
    },
    explain: {
      'zh-HK': '隊伍縮短是否代表收入增加？找出一位顧客和一項帳目作證。',
      en: 'Does a shorter queue mean more revenue? Use one customer and one ledger entry as evidence.',
    },
    expect: {
      'zh-HK': '兩輪可比較的營運紀錄',
      en: 'Two comparable trading records',
    },
    limit: {
      'zh-HK': '來客和成本均屬課堂模擬，不能用來預測實際價格或盈利。',
      en: 'The traffic and costs are simulated. They cannot predict real prices or profit.',
    },
    title: {
      'zh-HK': '今晚我開檔',
      en: 'Night Market',
    },
    ask: {
      'zh-HK': '隔鄰攤位減價，你的隊伍為何反而愈來愈長？',
      en: 'Your neighbour cuts prices. Why is your queue still growing?',
    },
    start: '',
    dark: true,
    accent: '#493d9a',
    feature: false,
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '匯出圖卡與列印',
    en: 'Export or print a card',
  },
}

export const keepPanel = {
  title: { 'zh-HK': '保留作品', en: 'Keep work' },
  cancel: { 'zh-HK': '取消', en: 'Cancel' },
  restored: { 'zh-HK': '已取回上次保留的作品。', en: 'Restored your work from last time.' },
  scope: { 'zh-HK': "保留攤位計劃、模擬進度和營業記錄。課堂回應請另存。", en: "Keeps stall plans, simulation progress and trading records. Save classroom responses separately." },
}
