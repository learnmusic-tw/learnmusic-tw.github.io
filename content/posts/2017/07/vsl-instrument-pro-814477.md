---
title: "VSL Instrument Pro 序列器解析"
date: 2017-07-14T08:49:00.001-07:00
lastmod: 2017-08-09T18:46:30.380-07:00
url: "/2017/07/vsl-instrument-pro.html"
tags: ["10 數位音樂創作與編曲學習"]
blogger_id: "7041073685222814477"
description: "Vienna Symphonic Library (www.vsl.co.at) 為國外專業配樂家最常用的音色取樣軟體之一，也是音色庫中的極品，就筆者的經驗，這家公司所發展的音色庫在技術上比總是領先其他廠商五年以上，即使是今日音色庫廠商創意"
categories: ["數位音樂與編曲"]
---
Vienna Symphonic Library (www.vsl.co.at) 為國外專業配樂家最常用的音色取樣軟體之一，也是音色庫中的極品，就筆者的經驗，這家公司所發展的音色庫在技術上比總是領先其他廠商五年以上，即使是今日音色庫廠商創意不斷的情況下，VSL 的產品仍有其獨特的優勢。其最大的優點在於各種不同的演奏技法可以讓使用者任意組合，但獨門的技術不只這些，還包含convolution reverb 空間定位、網路串聯多台電腦的音色庫、平板電腦的即時操控 keyswitch、取樣器中內建序列器可以自己設定要重複撥放的音樂片段，這些技術已經出來多年，但其他廠商仍然無法相比。當然這家 VSL 取樣音色有硬體鎖防盜，因此對於購買者而言是有保障的。以下介紹 VSL 的專業版取樣器的關於琶音器的操作方式：

左方介面：

(1) 介面左方為使用序列器自訂 pattern 的 Key Switch，要增加 Keyswitch 可以直接從矩陣介面拖曳出新的 y 矩陣即可。y 軸最多可以建 12 個 pattern。

(2) Link 功能可以讓所有設定給 keyswitch 的 pattern 之相關設定做同時修改，按下 Link 鍵，則介面上方的相關設定(此時呈現淡紅色背景之區域）修改之後，將套用到所有的 pattern

上方介面：

(1) sequence 相關功能：drum mode 使每次被不同琴鍵觸發所得到的音高都不改變；loop mode 讓 pattern 可以重複撥放；synchronize 模式可以保證觸發的 pattern 跟小節內的第一拍會同步出現。

(2) scale 選項中包含了 perform in, written in 兩個項目，前者代表彈奏時的音階模式（大調、自然、旋律、和聲小音階），後者代表 piano roll 所記載的音高為哪種音階。對於會彈奏鋼琴的人來說，這兩者設定一樣即可。synchronize scale setting 表示所有的 sequence pattern 都選用相同的 scale setting（用於所有的 pattern 都以相同的音階紀錄時）。velocity range setup 可以用來設定「用力度範圍的界定，來選用的 pattern 所用的音階」。

(3) 每一個 VI sequence 中的音都可以自己選想要使用的音色，主要以 X軸所載入的音色為主。設定方法為選取特定音符，再到上方介面的 cell 中去點選所要使用的音色。(使用 shift 鍵可以同時點選多個 notes，分配給特定音色）（上方Ｘ意味清除音色指定）

(4) 每個 VI sequencer 最多可以同時撥放 16 種不同樂器 (1a~8a, 1b~8b)

(5) shift + 滑鼠點擊上方的1a~8a, 1b~8b矩陣之一，可以立即選出被指定到這些樂器演奏法的所有音符，並可從左下角的隱藏功能把不是此樂器的音符隱藏起來（但不影響撥放結果）

(6) 選取想要的音符，並點選 solo 鍵，可以讓 VI sequence 單獨撥放所選的音。

(7) 利用 operation 選單中的 split 可以將一個長音依照VI sequence 所設定的 grid 格線作分割，使一個長音可以立即變成一連串的短音。其他功能則包含等比例拉長、縮短、以及 quantize 等功能。

左上方介面：

snap grid 用來設定 quantize 的音符長度

其他注意事項：

Undo, Redo 的功能無法使用於 VI sequencer 中，需把Control + Z (undo) 的功能留給了主要序列器（例如 cubase 、pro tools 等）。

{{< youtube cwP4GKekvtc >}}

  
  
上述功能繁多，未盡之處後續會再補上。先把重要的一些功能介紹給網友們。
