---
title: "Kontakt 音色庫安裝疑難雜症解決之道"
date: 2016-08-04T08:16:00.001-07:00
lastmod: 2016-09-25T19:59:20.258-07:00
url: "/2016/08/kontakt.html"
tags: ["10 數位音樂創作與編曲學習"]
blogger_id: "3939422069428005627"
description: "安裝 Kontakt 音色庫是一項複雜的工作，因為常會遇到各種大大小的問題。正常而言，在 PC 的 windows 系統中，只需要將 Kontakt 選擇 add library ，並指向音色檔案夾，即可達成安裝的目的，但實際上有些音色產品"
categories: ["數位音樂與編曲"]
---
安裝 Kontakt 音色庫是一項複雜的工作，因為常會遇到各種大大小的問題。正常而言，在 PC 的 windows 系統中，只需要將 Kontakt 選擇 add library ，並指向音色檔案夾，即可達成安裝的目的，但實際上有些音色產品公司比較貼心，會幫使用者製作 installer 安裝檔來簡化安裝程序，或者硬性要求使用者使用安裝檔進行安裝，才能確保安裝無誤。

在 PC 上安裝流程比較簡單，通常使用 add library 功能或廠商提供的 installer ，搭配最新的 Kontakt 軟體版本，即可完成安裝。但有些音色庫本身不提供安裝功能，也無法使用 add library 加入 Kontakt 的左方介面，例如 8dio 的音色庫，多半不提供安裝功能，也無法使用 add library 加入，8dio 官網也要使用者手動去直接瀏覽音色檔案，但這樣使用者很容易忘記有哪些音色庫可供使用，則可以透過網路上尋找其他使用者分享的 nicnt 檔案與 wallpaper 檔案（8dio 其實原廠公司根本沒提供 wallpaper），放置於音色庫檔案夾中，則多半可以解決這些問題，否則就只好使用 Kontakt 內建的 quick 功能（上方介面）來瀏覽檔案，或者使用 File 功能來瀏覽檔案（左上方介面）。若剛好無法找到合適的 nicht 檔案，則只能靠自己修改其他人或其他音色庫所提供 nicnt 檔案範本。如下方影片教學：

{{< youtube WVCFamQdVbg >}}

但修改 nicnt 範本並非如上面這位網友的教學這麼容易，機碼的內容亂寫可能也不會成功。如果網路上找不到別人分享的 nicnt 檔案，則一般人可能只能仰賴一些私人提供的安裝音色庫之工具，或者花錢購買下面這個工具，可以幫你製造 nicnt 檔案，以及左方介面的音色庫之 wallpaper。有了 nicnt 及 wallpaper ，音色庫就通常能成功透過 add library 加入 Kontakt。網友提供了 mini-nicnt 的工具來安裝 pc 上的 kontakt 音色庫。

{{< youtube q9MA6yNhccA >}}

但如果是 mac 電腦，則必須使用其他工具，例如要付費的工具 Kontakted Library Creator。這個工具說貴也不貴，只要 7 美金，pc 版跟 mac 版分開賣，可幫使用者快速製作 wallpaper 及 nicnt 檔案，只要把製造出來的檔案置入音色庫檔案夾，即可完成安裝。  
以下是 Kontakted Library Creator 的官方網站：<http://abyssmultimedia.com/Kontacted/>

依據實際經驗，pc 上的 kontakt 音色庫有時並不需要 nicnt 即可透過 add library 安裝，而 mac 上的則都會需要 nicnt 檔案，使得安裝過程較為麻煩。

另一個會碰到的問題是音色庫的介面混亂的問題，這個問題最容易發生在 8dio 這家不願意幫使用者準備 wallpaper 與 nicnt 檔案的廠商之產品上，在 pc 上比較好處理，只需要把 Users / My Documents / Native Instruments / 目錄下的 kontakt 4 的圖檔拷貝到 kontakt 5 下，即可讓一些 8dio 的產品之圖像顯示正常。網路上也有相關教學，雖然路徑不太一樣，但方法大同小異。

{{< youtube ASs5X6wy2qQ >}}

但 mac 上的介面混亂的問題，解決方法類似，有的廠商會提供的「介面安裝」程式，則直接使用介面安裝程式即可，通常是安裝於 users/document/kontakt/下。  
  
另外，有些音色檔案在 mac 系統中，使用原廠提供的安裝程式也無法成功修改路徑使音色庫可以存在於外接硬碟中、或者使用外接應碟變產生介面混亂的問題。若發現音色庫放在電腦硬碟中可正常作用、但放在外接硬碟上卻有缺檔、介面混亂的問題，則原因常是因為外接硬碟 format 的格式不當，導致 Kontakt 瀏覽器無法讀取音色檔案，NTFS 格式的硬碟常會碰到此問題，因此使用 mac 電腦的 disk utility 把外接硬碟格式化為 HFS + Jorunaled 格式，則可以解決此問題。經過測試，使用 Paragon NTFS-HFS Converter （NTFS for Mac ) 軟體想解決外接硬碟格式相容性的問題，對於 Kontakt 瀏覽器仍然無效，Kontakt 載入的音色庫之介面並無法因此而修復。  
  
再者，有些時候 Kontakt 會找不到某個音色的聲音樣本檔案，此時需仰賴手動搜尋。假若希望這些搜尋過的資料之路徑可以被 Kontakt 自動紀錄，則可以選取 Kontakt 的 File / Batch re-save，則下次開啟同一檔案時，之前的路徑會被記憶下來。設定方法如影片所示：  
  

{{< youtube 1ZWYTCWF9Sg >}}

  
以上是筆者為了將 pc 上的音色庫移到 mac系統中，所經過一連串的錯誤嘗試、以及國外網站資訊所得到的安裝經驗，提供各位數位音樂的學習者參考。  
  
  
另外補充: 有時候在 pc 上安裝會有不明原因導致雖然已經顯示音色庫已經存在，卻無法顯示在 Kontakt 中，此時若是想要完全清除此安裝失敗的音色庫登錄檔，便需要以下步驟 :  
  
If that wont help ( lets say library is not corrupted in any way from internet download) only thing left is to clean up <strong>Windows registry</strong>.  
  
During "<strong>Lib Add</strong>" Kontakt is checking each time what Lib Name is already installed not by looking at Player window - its going straight to registry.  
If there is something over there with same name string , it will assume You want to add already existing entry and it will stop You.  
  
  
1.Delete the registry key related to that library  
<strong>HKEY\_LOCAL\_MACHINE\SOFTWARE\Native Instruments\(LibName)</strong>  
2.Delete the from registry value related to that library  
<strong>HKEY\_LOCAL\_MACHINE\SOFTWARE\Native Instruments\Content</strong>  
  
3.Delete the xml file related to that libary  
<strong>%Program Files%\Common Files\Native Instruments\Service Center</strong>
