# Learnmusic 網站：AI agent 操作說明

這是「Learnmusic 音樂研究所考試輔導中心」的官方網站，從 Blogger（learnmusic-tw.blogspot.com）搬遷而來。
網站用 **Hugo** 產生靜態網頁，推送到 `main` 分支後，GitHub Actions 會自動建置並發佈到 GitHub Pages。

## 目錄結構

| 路徑 | 內容 |
|---|---|
| `content/posts/YYYY/MM/*.md` | 部落格文章（一篇一檔） |
| `content/pages/*.md` | 固定頁面（課程、師資、FAQ、報名、聯絡…） |
| `data/nav.yaml` | 上方主選單（5 大項分組下拉；項目可為頁面網址或 `{name, url}`） |
| `data/sidebar.yaml` | 側欄的標籤分組與外部連結 |
| `data/courses.yaml` | 首頁與「課程總覽」的課程卡片（圖示、說明、適合對象、價格） |
| `data/videos.yaml` | 「學習影片」專區（/videos/）的主題與影片清單；`latest` 為首頁顯示的 4 支 |
| `data/results.yaml` | 首頁「學員錄取成果」數字與卡片（新增錄取時放最上面） |
| `data/filmscoring.yaml` | 主力課程 /p/film-scoring.html 上方區塊（作品集、時程、錄取學校人次、官網連結），版型 `layouts/_default/flagship.html` |
| `hugo.toml` 的 `heroTitle`/`heroSub`/`line` | 首頁大標語、副標、LINE 官方帳號加好友網址 |
| `static/images/` | 圖片（舊站圖片在 `static/images/blog/`） |
| `layouts/`、`assets/css/site.css` | 版型與樣式 |
| `hugo.toml` | 網站名稱、描述、網址等設定 |
| `_archive/blogger/` | 舊 Blogger 原始匯出資料（僅供參考，不要修改） |
| `scripts/blogger_convert.py` | 當初從 Blogger 轉換的程式（**不要再執行**，會覆蓋之後所有修改） |
| `layouts/partials/head-seo.html` | SEO 標題、描述、社群分享標籤、結構化資料（JSON-LD） |

## 常見工作

### 新增文章
建立 `content/posts/2026/12/my-slug.md`：

```markdown
---
title: "文章標題"
date: 2026-12-10T10:00:00+08:00
tags: ["02 非科班考音樂系所"]
---
內文（Markdown）。
```

- 標籤請優先沿用 `data/sidebar.yaml` 中既有的標籤名稱（含前面的編號），才會出現在側欄。
- 新文章不需要 `url:`；舊文章的 `url:` 是為了保留 Blogger 舊網址，**不要更改**。
- 圖片放到 `static/images/2026/`，內文以 `![說明](/images/2026/xxx.jpg)` 引用。
- YouTube 影片：`{{< youtube 影片ID >}}`。
- 草稿：front matter 加 `draft: true`。
- **SEO**：請填 `description:`（約 80–120 字摘要，會用於 Google 搜尋結果與社群分享）與 `categories:`（從下方分類擇一或多個）。
- **分類**：`研究所升學`、`大學升學`、`留學申請`、`音樂理論`、`數位音樂與編曲`、`音樂生涯漫談`、`應用音樂升學`（分類頁介紹文字在 `content/categories/<分類>/_index.md`）。
- **站內連結**：內文第一次提到課程名稱（和聲學、對位法、理論作曲…）時，請連到對應課程頁，例如 `[和聲學](/p/blog-page_7675.html)`。文章底部的「延伸閱讀」會依標籤與分類自動產生。
- **小標**：段落標題請用 `## 標題`（次層用 `### `），不要跳過層級；超過 3 個小標會自動產生「本文目錄」。

### 修改課程頁面
直接編輯 `content/pages/` 下對應檔案。要把頁面放進選單，在 `data/nav.yaml` 加入它的網址（或 `{ name: 名稱, url: 網址 }`）（例如 `/p/learnmusic.html`）。

### 本機預覽
```
hugo server
```
開啟 http://localhost:1313 。提交前請執行 `hugo --gc --minify` 確認沒有錯誤。

## 注意事項
- 一律使用繁體中文（台灣用語）。
- 課程費用、師資、聯絡方式等資訊變動時，請一併檢查首頁與 `content/pages/learnmusic.md`、`blog-page_7681.md`（聯絡與交通）。
- 舊頁面「私人筆記」兩頁（`blog-page_15.md`、`blog-page_71.md`）未放入選單。


## 定位與隱私規則

- 主力課程共四種：Film Scoring 碩士班留學申請預備（/p/film-scoring.html，網站最主要的宣傳）、鋼琴主修（/p/piano-major.html）、應用音樂考碩士班與大學部（/p/applied-music.html）、理論作曲主修（/p/blog-page.html）。四者都在首頁輪播 data/promo.yaml；理論作曲卡片標「主力課程」。Film Scoring 只做電影配樂碩士，不含樂器演奏主修。主選單有獨立的「Film Scoring 留學」項目（第四個，使用者不要它排第一），首頁主標與第一張課程卡都導向它。選單分組：關於我們（最左邊）／音樂理論／創作課程／樂器演奏／Film Scoring 留學／升學輔導／音樂知識談／錄取成果／右側醒目「聯絡與諮詢」下拉（一般課程線上/電話諮詢 /p/consult.html、LINE、聯絡與交通、團體班報名、音樂創作碩士班預備課程面談與諮詢、FB；面談適用應用音樂、理論作曲、Film Scoring 三種碩士班預備課程）。聯絡與交通、團體班報名在頁尾。
- 學員通常不希望被知道來這裡上課：網站上不放學員姓名、照片、可辨識的個案或署名作品，只用匿名的學校與人次統計。
- Email 只能以圖片呈現，不可寫成文字或 mailto。

- 課程總覽 /courses/ 由 data/nav.yaml 中標了 `courses: true` 的選單組自動產生；新增課程時只要加進選單對應的組即可。

- **應用音樂升學文章**：考國內應用音樂、流行音樂、數位音樂、音樂科技碩士班或大學部的文章，`categories:` 加上 `"應用音樂升學"`，就會自動出現在「升學輔導 › 應用音樂升學文章」（/categories/應用音樂升學/）以及 /p/applied-music.html 底部的「相關文章」（頁面 front matter 的 `related_category` 控制）。每年的考試整理只更新 /p/applied-music-exam.html（content/pages/applied-music-exam.md），內容須對照各校官方簡章並附連結。
