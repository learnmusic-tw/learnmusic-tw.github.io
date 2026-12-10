---
title: "Reason 與 Cubase 的串接"
date: 2018-07-08T07:55:00.000-07:00
lastmod: 2018-07-08T08:01:21.119-07:00
url: "/2018/07/reason-cubase.html"
tags: ["10 數位音樂創作與編曲學習"]
blogger_id: "341651659260262661"
description: "前一陣子因為廠商委託的專案，要製作一個印度旅遊宣傳影片配樂，因為音色上的需求，使得筆者不得不把 Cubase 與 Reason 相結合，以增加製作的效率。筆者通常依據音樂的風格需求，去選擇合適的編曲軟體。筆者認為 Reason 在電子樂器的"
categories: ["數位音樂與編曲"]
---
前一陣子因為廠商委託的專案，要製作一個印度旅遊宣傳影片配樂，因為音色上的需求，使得筆者不得不把 Cubase 與 Reason 相結合，以增加製作的效率。筆者通常依據音樂的風格需求，去選擇合適的編曲軟體。筆者認為 Reason 在電子樂器的部分，有非常不錯的音色表現以及電子樂器之編曲工具，但筆者的 Reason 8 無法外掛第三方的音色庫，筆者沒有再去買新版的 Reason，因此仍無法使用外掛 VST 的新功能，且即使新版的 Reason 仍無法支援導入影像的功能； Cubase 則是方便外掛第三音色庫，並且提供了更多 MIDI 編輯的各種工具，也可以進行影音同步。然而，Cubase 雖然也有內建電子樂器，控制上相較之下，並不是那麼方便，因此有時候仍需要結合 Cubase 與 Reason 來完成專案製作的音色需求。下面這首作品，就是此次配樂專案中，其中一個測試版本的 demo，製作的需求在於結合印度風格元素，依照影片的順序，表達宗教神秘色彩、山林之趣、以及曲子尾部的文化慶典活動作為高潮點。  
  
 

<iframe src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/468605637&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true" width="100%" height="400" loading="lazy" allowfullscreen></iframe>

  
  
  
透過 Rewire 的通訊協定，讓 Cubase 可以變成主程式，使 Reason 跟 Cubase 串接在一起，聲音串到 Cubase 中，並且由 Cubase 來控制 Reason 的播放與速度變化。然而這兩種軟體要串接在一起，專案完成後，若未來要重新開啟，似乎也不是這麼方便。使用者自己知道這兩個軟體要怎麼串，有哪些相關設定，才不會遺漏掉 Reason 中的音色設定。在此次專案中，筆者發現兩個軟體的串接，似乎常常失敗，經過搜尋國外的相關網站的相關討論以及筆者的測試，終於得到一個比較穩妥的串接步驟，也同時發現一些串接上可能遇到的問題，記載如下：  
  
  
1. 開啟 Cubase，確認 Studio 選單中的 Rewire Setup 要先勾選 Reason。(Studio Setup 中 VST Audio System 的選項 release driver when in background 要取消勾選。)  
  
2. 開啟 Reason。  
  
3. 開啟 Reason 專案文件。  
  
4. 開啟 Cubase 專案文件。  
  
5. 再到 Cubase 的 Studio 功能選單中，確認一下 Reason Rewire 有沒有成功。(第一次設定時，有時點一下沒反應，那麼要點開與關兩次，也許就能順利讓 Cubase 找到 Reason 已經開啟的樂器)  
  
6.  將 Cubase 專案中給 Reason 的軌道之 MIDI OUT 指定為專案中的 Reason 之某項虛擬樂器。(Cubase 似乎不會自己找到，每次重開專案，都必須手動去連結指定的 Reason 虛擬樂器)  
  
7. 上面設定完成後，還可能發生另一個問題，是 Cubase 之下，MIDI 鍵盤所觸發的 Reason 音色，以及 MIDI 鍵盤所直接觸發的 Reason 相互重疊，導致使用者無法將 Cubase 底下的 rewire 軌道靜音。這個問題其實是來自 Reason 內部的 MIDI 設定中，沒有取消停只接收 MIDI 鍵盤訊息的緣故，導致 MIDI 鍵盤 送至 Cubase 的 MIDI 訊息可能透過 Cubase 傳到 Reason 並觸發音色，而 MIDI 鍵盤自己也會直接觸發 Reason，造成不必要的麻煩。因此此時需要到 Reason 的 MIDI 鍵盤設定中，選取停用 MIDI 鍵盤的選項。  
  
8. 補充說明: 關閉專案時，必須先關閉 Reason 專案，才能關閉 Cubase 專案。  
  
  
  
### 結論:
Rewire 的程序真得頗為複雜，比想像中的還麻煩，只要順序錯或步驟錯，就沒辦法執行喔 !  
  
另外，若是使用舊版的 Reason (32 bit) 可以下載 Rewire 64 to 32 bridge。  
<https://blogs.yahoo.co.jp/alipapa_p/62911864.html>  

{{< youtube ybVnHX320jU >}}

  
若希望 Reason 可以藉由 VST 的方式掛在 Cubase 中，那麼可以安裝 Rewire VST  
<http://www.energy-xt.com/index.php?id=0115>  
  

{{< youtube 5SHm3pYIBdI >}}
