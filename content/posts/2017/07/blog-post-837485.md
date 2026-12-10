---
title: "VSL Instrument Pro 之平板電腦連結方式 & 數位電吉他音色測試、Vocal Codex人聲音色測試"
date: 2017-07-09T07:28:00.000-07:00
lastmod: 2017-08-09T22:27:45.953-07:00
url: "/2017/07/blog-post.html"
tags: ["04 數位音樂資訊", "10 數位音樂創作與編曲學習"]
blogger_id: "6185492634710837485"
description: "前些日子筆者跟一個彈電吉他很厲害的學生討論到數位音樂能否製作出不錯的電吉他旋律，也因此特別做了一點嘗試與搜尋，發現電吉他的確表情非常多樣，用數位音色想要模擬電吉他，難度可能比弦樂獨奏更難，因為電吉他除了很多演奏技法，還包含了效果器，因此處理"
categories: ["數位音樂與編曲"]
---
前些日子筆者跟一個彈電吉他很厲害的學生討論到數位音樂能否製作出不錯的電吉他旋律，也因此特別做了一點嘗試與搜尋，發現電吉他的確表情非常多樣，用數位音色想要模擬電吉他，難度可能比弦樂獨奏更難，因為電吉他除了很多演奏技法，還包含了效果器，因此處理起來格外麻煩。儘管跑錄音室找吉他手，就可以解決電吉他音色難以模仿的問題，但如果音樂製作的預算很低，作曲者又想多賺一點，且又能夠達到一定的逼真程度，並隨時可以加以修改音樂內容，那麼數位音色模擬的電吉他，仍然會是一個重要的工具。經過一番搜尋與音色庫的 demo 聆聽，覺得還是 VSL （Vienna Symphonic Library) 的電吉他似乎比較能彈性運用，因此就趁著上個月打折的時候，趕緊買了這館 VSL overdrive 的電吉他音色，使用起來還算順手的，當然一大堆 key switch 是免不了的，比平常自己在製作數位小提琴的音色更加複雜，使用到的 articulation 大約八種左右 （legato, non-legato, vibrato, bend, upward and downward run, FX) ，雖然還有更細的可能，但我只夠時間挑選幾個我覺得比較有區別度的音色，再多的細節就無法兼顧了。當然 VSL 系列，提供了 ipad 的 App 似乎是未來要做比較複雜的 keyswitch 必備的工具了，因為自己用滑鼠去 MIDI 軌道去錄製較複雜的 keyswitch 的音高，要處理頗久，不過目前這首音樂，還來不急實驗 VSL 的專用 APP，以下 VSL 的 APP 影片供網友參考。  
  
  

- 在 mac 上的連接程序非常簡單:

1. 打開 Vienna Instrument Pro，點選右上角的設定圖示，進到 midi driver and remote control setup，勾選 enable remote control，就會出現一個 IP 位置與 port 名稱。  
  
2. 在平板電腦上直接開瀏覽器，鍵入前述 IP 位址即可連線。  

- 在 PC 上的連線略為複雜:

1. 設定防火牆: 筆者是直接在防毒軟體 VIPRE 中設定防火牆， 選擇 manage rules / application / any other application / trusted inbound 選擇 allow 或  prompt ，後者在 ipad 連線到主機時，會詢問使用者要不要允許連線，使用者再選擇要允許即可。  
  
2. 打開 Vienna Instrument Pro，點選右上角的設定圖示，進到 midi driver and remote control setup，勾選 enable remote control，就會出現一個 IP 位置與 port 名稱。  
  
3. 在 ipad 上直接開瀏覽器，鍵入前述 IP 位址即可連線。  
  
4. 將音色矩陣中的 X 軸、Y 軸設定成由 keyswtich 控制。即可開始用平板電腦切換音色了。  
  
除了上述的步驟之外，必須注意一般比較低階的 midi 琴種，可能只有一個 modulation wheel 以及 pitch wheel 可以做為調整 midi 參數的硬體，但 VI Remote 會占用掉 modulation 參數，用來作為切換音色的指令之用，因此若想要用 modulation 滾輪來控制 VI 的音量，則行不通了。可能得使用其他硬體推子或直接使用 VI Remote 的音量來調整其他的 VI 參數。

4. 基本的操作:   
(1) 選擇電腦最上方的綠色介面  control me 用來讓平板電腦的操控介面可以立即轉換軌道到當前的軌道。  
(2) reverb 的推桿可以藉由單指觸控打開，雙指觸控 (或橫向移動來關閉)。  
(3) 拖曳介面可以改變平板上每個介面的大小。  
(4) 左方 midi 小圖示可以讓音樂撥放立即切到目前的所選擇的音色指令設定值上。  
  

{{< youtube CuLg8z3sLXI >}}

  
  
回過頭來看筆者的音色庫實驗，若從頭到尾都是電吉他，實在也很難讓人不覺得膩，因此順便實驗了前幾個月買的 Best Service Vocal Codex - Era II 人聲音色庫，剛買的時候覺得沒有想像中的好，但此次使用起來，還是覺得音色非常不錯，價格也不算貴，加上要被盜版也不是那麼容易，開始喜歡上這款音色庫了。  
  
這些嘗試剛好可作為目前洽談中的一款遊戲配樂做準備，也從音色庫的使用中，學到一些新的樂器表情，並同時再增加自己的數位音樂語彙。另一個心得是軟體工具真的日新月異，如果不知道一些更效率的製作流程，那麼就無法增加製作速度，畢竟應用音樂不只講究品質，也講究時間效率。製作音樂的速度，也是筆者目前關注的一個主題之一，在此次實驗中，也結合了更多自動化的編曲技巧，目前也陸續傳授給現在跟筆者學習中的學生，也希望對他們有所幫助。  
  

<iframe src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/332508659&color=ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false" width="100%" height="400" loading="lazy" allowfullscreen></iframe>

  
  
筆者過去做過的類似風格的作品如下，有興趣的也可參考，但下面兩首使用的音色庫不太一樣，主要仍以管弦樂為主，人聲也非 Best Service Vocal Codex - Era II ：  
  

<iframe src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/272009069&color=ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false" width="100%" height="400" loading="lazy" allowfullscreen></iframe>

<iframe src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/284379329&color=ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false" width="100%" height="400" loading="lazy" allowfullscreen></iframe>

<iframe src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/334883442&color=ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false" width="100%" height="400" loading="lazy" allowfullscreen></iframe>
