# 今晚我開檔 · Night Market

設計背景為[食環署年宵資料](https://www.fehd.gov.hk/tc_chi/events/cnyf2027/)和[香港教育大學學生市集案例](https://www.eduhk.hk/zht/press-releases/eduhk-holds-2025-student-fair-eduhk-lunar-new-year-fair-promoting-entrepreneurial-and-innovative-spirit-among-local-students)。所有角色、費用、時間、人流和反應皆為虛構教學設定，並非真實年宵預測或營業建議。

- 三百元起始現金，租金 36 元。入貨成本 5 元及 8 元。前排每批補 6 件，後排 3 件。沒有補貨員時每次補貨多用三分鐘。編號為 4 的倍數時，金魚公仔另需三分鐘包裝。
- 每個編號及情境以固定序列產生顧客。顧客獨立選定貨品、到達時間、願付上限及耐性。付款以排隊當時的報價為準，已付貨品即時扣減存貨，之後另行包裝。包貨區有七張輪候訂單便暫停收銀。
- 第 29 分鐘觸發事件。鄰檔促銷使部分新客的願付上限減少 7 元。下雨時新客的耐性降低，已排隊者保留原耐性。雨棚收 24 元，現金不足時不會扣費。散場時有更多客人，部分付款程序較長。減價只適用於新到顧客。
- 19:12 停止接單。仍在排隊而未付款者記作截單。已付款訂單必須完成，超時每分鐘一元。毛利為實收減已售貨品成本。利潤再扣租金、雨棚和逾時費。存貨先按成本入帳，假設餘貨可保留，不計報廢或變現損失。第二局只可改一個輸入。

The court, kiosk, toy and character sheets (court.webp, kiosk.webp, charms.webp and crowd.webp) were created with ImageGen for this classroom simulation. Review media rights separately from the MIT code. The game uses a deterministic discrete event model. Compare the same customer ID in both runs and discuss the model assumptions. Changes to a quote affect new arrivals only. Customers have one desired item each. There are no payment integrations or real transaction data.
