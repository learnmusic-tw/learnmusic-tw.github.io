---
title: "NanoKontrol2 與 Cubase 的連接設定"
date: 2017-02-07T09:59:00.000-08:00
lastmod: 2017-02-07T18:03:22.890-08:00
url: "/2017/02/nanokontrol2-cubase.html"
tags: ["04 數位音樂資訊", "10 數位音樂創作與編曲學習"]
blogger_id: "906494208079189309"
description: "Cubase 的設計公司 Steinberg 曾經在五六年前出過幾款硬體的 MIDI 控制器，目前 CC121 仍然在販售中，網路評價似乎也不差，但一台無琴鍵的 MIDI 控制器要台幣一萬元以上，我覺得有點太貴了，因為越來越多的琴鍵也具有相"
categories: ["數位音樂與編曲"]
---
Cubase 的設計公司 Steinberg 曾經在五六年前出過幾款硬體的 MIDI 控制器，目前 CC121 仍然在販售中，網路評價似乎也不差，但一台無琴鍵的 MIDI 控制器要台幣一萬元以上，我覺得有點太貴了，因為越來越多的琴鍵也具有相似的功能，專業的 MIDI 鍵盤，兩萬元左右就可以買到很好的。Cubase 自家公司出產的 MIDI 控制器大概就是設定上會最為簡易吧。這個產品的優缺點已經有人在 youtube 上介紹。  

{{< youtube -pD1t7KTUx4 >}}

以硬體操控 Cubase 的撥放、錄音的開始與停止、以及一些 MIDI 參數的即時控制，雖然也可用滑鼠直接處理，但有了這類 MIDI控制器，編曲錄音的工作流程的確可以更順暢。各種 MIDI 控制器都可以由使用者手動透過 cubase 中的 quick control 功能，去指定 MIDI 控制器的每個旋鈕要對應到 Cubase 的哪一個參數。但這樣的設定總是令人覺得不方便，過程太過繁瑣。  
  
  
Korg 這家公司曾推出價格低於 60 美金的 MIDI 控制器 Nanokontrol2 ，可以手動去設定每個旋鈕要對應到哪個 Cubase 中的哪個參數，但也可以快速完成常用的對應模式，使用起來非常方便。在設定上 Nanokontrol2 透過 Cubase 內建的 Mackie Control 之預設值，可以使兩者搭配得非常順暢，不需要每個拉桿或旋鈕的對應都重新自己設定。最簡易的設定方法在這篇圖文並茂的文章中可找得到 :

<http://blog.greggant.com/posts/2013/08/23/how-to-set-up-a-korg-nanokontrol-2-with-cubase.html>

然而設定時，仍有許多人會遇到奇怪的狀況，我自己就遇到按照上面的方法設定好後，拖動 Nanokontrol2 的推子，不僅 Cubase 中的拉桿會移動，也同時會送出 pitch bend 的參數，這個問題在網路上找了許久，花了大概將近兩天的時間，終於找到一個成功的決方法，也就是必須到 windows 系統中 registry 設定中，刪除掉許多不必要的 MIDI driver，再重新安裝 korg 的 MIDI driver 即可。方法如下 :

{{< youtube s9OfwDr8oYQ >}}

  
  

去年 Korg 同系列的產品又有新款了，功能跟舊款差不多，但看起來介面更好用，且加入了藍芽功能，可以直接連接 Ipad，但價格則提高了一些。可參考一下。

{{< youtube 02v8EbEIdRk >}}

  
  

{{< youtube ZP-ElX43FOg >}}
