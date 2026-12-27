/**
 * 物流與供應鏈系統設計 題庫資料
 * 來源：張有恆《現代物流管理》6 版（華泰文化）第 1～14 章選擇題
 * 總計：14 章，194 題
 */
(function (root) {
  const CHAPTERS = [
    { id: 1, code: 'ch01', title: '第一章 物流管理導論', shortTitle: 'Ch01 物流管理導論' },
    { id: 2, code: 'ch02', title: '第二章 物流與供應鏈管理概論', shortTitle: 'Ch02 物流與供應鏈管理概論' },
    { id: 3, code: 'ch03', title: '第三章 物流整合與定位', shortTitle: 'Ch03 物流整合與定位' },
    { id: 4, code: 'ch04', title: '第四章 顧客服務與關係管理', shortTitle: 'Ch04 顧客服務與關係管理' },
    { id: 5, code: 'ch05', title: '第五章 物流資訊科技', shortTitle: 'Ch05 物流資訊科技' },
    { id: 6, code: 'ch06', title: '第六章 物流運輸與管理', shortTitle: 'Ch06 物流運輸與管理' },
    { id: 7, code: 'ch07', title: '第七章 存貨管理', shortTitle: 'Ch07 存貨管理' },
    { id: 8, code: 'ch08', title: '第八章 倉儲管理', shortTitle: 'Ch08 倉儲管理' },
    { id: 9, code: 'ch09', title: '第九章 包裝與搬運', shortTitle: 'Ch09 包裝與搬運' },
    { id: 10, code: 'ch10', title: '第十章 物流策略規劃與管理', shortTitle: 'Ch10 物流策略規劃與管理' },
    { id: 11, code: 'ch11', title: '第十一章 全球物流管理', shortTitle: 'Ch11 全球物流管理' },
    { id: 12, code: 'ch12', title: '第十二章 供應鏈管理策略', shortTitle: 'Ch12 供應鏈管理策略' },
    { id: 13, code: 'ch13', title: '第十三章 物流與供應鏈管理之整合', shortTitle: 'Ch13 物流與供應鏈整合' },
    { id: 14, code: 'ch14', title: '第十四章 供應鏈跨組織合作與管理', shortTitle: 'Ch14 跨組織合作與管理' }
  ];

  const QUESTIONS = [
    // ==================== 第一章 物流管理導論（18 題） ====================
    {
      id: 'ch01-q01',
      chapter: 1,
      number: 1,
      question: '「賦能顧客」的意義，顧客的力量不包括下列何者？',
      options: {
        A: '資訊力',
        B: '比較力',
        C: '定價力',
        D: '選擇力'
      },
      answer: 'C',
      explanation: '「賦能顧客」（Empowered Consumer）強調顧客因網路與資訊透明而擁有資訊力、比較力與選擇力，但產品定價權原則上仍由廠商決定，非「定價力」。'
    },
    {
      id: 'ch01-q02',
      chapter: 1,
      number: 2,
      question: '運輸業或承攬業將國外承攬之轉口貨物（如電商貨物），進儲機場航空貨運站管制區內之轉口專用倉，經過海關安檢後，加掛郵袋吊牌（標籤）後出口之通關作業方式，可稱之為：',
      options: {
        A: '第三方物流',
        B: '第四方物流',
        C: '貨轉郵袋',
        D: '複合運輸'
      },
      answer: 'C',
      explanation: '「貨轉郵袋」（海空轉口郵袋模式）是指將國外轉口貨物進儲機場管制區轉口專倉，經安檢後加掛郵袋標籤再以郵件形式轉運出口的通關作業方式。'
    },
    {
      id: 'ch01-q03',
      chapter: 1,
      number: 3,
      question: '下列何者不是使用「第三方物流」業者之優點？',
      options: {
        A: '可減少廠商之倉儲及貨物存置成本',
        B: '可使廠商獲得專業化運輸與倉儲服務',
        C: '可提升廠商對物流的控制能力',
        D: '可使廠商致力於核心事業的經營'
      },
      answer: 'C',
      explanation: '將物流委外給第三方物流（3PL）雖然可降低成本、獲得專業服務並專注核心事業，但其缺點之一正是廠商對物流作業的直接控制能力會下降，而非提升。'
    },
    {
      id: 'ch01-q04',
      chapter: 1,
      number: 4,
      question: '一般供應鏈上之託運人或收貨人是屬於：',
      options: {
        A: '第三方物流',
        B: '第四方物流',
        C: '第二方物流',
        D: '第一方物流'
      },
      answer: 'D',
      explanation: '第一方物流（1PL）指貨主本身（託運人或收貨人），自行處理或直接擁有貨物的一方。'
    },
    {
      id: 'ch01-q05',
      chapter: 1,
      number: 5,
      question: '一般運送貨物之運輸業者，如航空公司、海運業者是屬於：',
      options: {
        A: '第三方物流',
        B: '第四方物流',
        C: '第一方物流',
        D: '第二方物流'
      },
      answer: 'D',
      explanation: '第二方物流（2PL）是指單純提供實體運輸或倉儲資產服務的傳統承運業者，例如航空公司、海運公司、貨運公司等。'
    },
    {
      id: 'ch01-q06',
      chapter: 1,
      number: 6,
      question: '便利商店提供民眾便利的購物環境，物流在此供應鏈創造了哪兩項主要的效用？①持有效用；②空間效用；③時間效用；④形式效用',
      options: {
        A: '①②',
        B: '②③',
        C: '③④',
        D: '③④（原題印製重複）'
      },
      answer: 'B',
      explanation: '物流透過運輸將商品配送到離消費者最近的門市（②空間效用），並透過倉儲與補貨確保隨時買得到（③時間效用）。註：原書 PDF 選項 (C) 與 (D) 均印為 ③④。'
    },
    {
      id: 'ch01-q07',
      chapter: 1,
      number: 7,
      question: '下列何者不是複合運輸的方式？',
      options: {
        A: '貨櫃從高雄利用船舶運至美國長灘港，再以火車運至芝加哥',
        B: '貨櫃車直接在基隆港開上船舶，隨船到達橫濱港',
        C: '旅客在香港地鐵站託運行李，然後搭乘地鐵至赤角機場搭乘飛機回台灣',
        D: '貨櫃從新加坡利用船舶載運至高雄港，轉由另一艘船載運至美國洛杉磯港'
      },
      answer: 'D',
      explanation: '複合運輸（Intermodal Transportation）須結合「兩種以上不同運具」銜接運送；(D) 僅使用船舶接駁（海運轉海運），屬於單一運具轉運，並非複合運輸。'
    },
    {
      id: 'ch01-q08',
      chapter: 1,
      number: 8,
      question: '消費者在網路上接受某樣產品的價格以及付款條件，經由運輸交給消費者，消費者付費之後獲得該貨品，此種效用稱之為：',
      options: {
        A: '持有效用',
        B: '空間效用',
        C: '時間效用',
        D: '數量效用'
      },
      answer: 'A',
      explanation: '持有效用（Possession Utility）是指透過交易、付款條件與所有權移轉，讓消費者合法擁有並使用該產品的價值。'
    },
    {
      id: 'ch01-q09',
      chapter: 1,
      number: 9,
      question: '透過產源減量、再生、替代、再利用以及清理等方法，進行物流活動者，稱為：',
      options: {
        A: '企業物流',
        B: '家庭物流',
        C: '逆物流',
        D: '宅配物流'
      },
      answer: 'C',
      explanation: '逆物流（Reverse Logistics）涵蓋產品退貨、回收、再生、替代、再利用及廢棄清理等從消費端回流至原點或處置點的物流活動。'
    },
    {
      id: 'ch01-q10',
      chapter: 1,
      number: 10,
      question: '冷鏈物流之冷凍食品需要在零下幾度之低溫條件下保存？',
      options: {
        A: '零下 5°C',
        B: '零下 10°C',
        C: '零下 15°C',
        D: '零下 18°C'
      },
      answer: 'D',
      explanation: '冷鏈物流對一般冷凍食品的標準保存與運送溫度要求為零下 18°C（-18°C）以下。'
    },
    {
      id: 'ch01-q11',
      chapter: 1,
      number: 11,
      question: '導致物流供應鏈發生「長鞭效應」的原因有下列哪些因素？①市場需求資訊的扭曲；②前置時間太長；③高度變異的訂單波動；④價格的變動',
      options: {
        A: '僅①②',
        B: '僅②③',
        C: '僅①③④',
        D: '①②③④ 均是'
      },
      answer: 'D',
      explanation: '長鞭效應（Bullwhip Effect）係因需求資訊逐層扭曲、前置時間過長、批次訂購造成的訂單波動以及促銷/價格變動等因素共同放大所致。'
    },
    {
      id: 'ch01-q12',
      chapter: 1,
      number: 12,
      question: '麥當勞速食在交通繁忙且顧客需求極高的地區服務，應採用何種服務方式為最佳？',
      options: {
        A: '僅使用引發式(pull)流程，依顧客實際需求再準備餐點',
        B: '僅採用推動式(push)流程，事先預測部分餐點的需求，預先準備適當的食物',
        C: '採用引發式／推動式交互運用之方式',
        D: '採用接單後生產(BTO)之服務方式'
      },
      answer: 'C',
      explanation: '高需求速食門市需結合推動式（預先備料或預炸熱門基本品項以縮短等候）與引發式（依顧客點單組裝或客製化），達到效率與新鮮度的平衡。'
    },
    {
      id: 'ch01-q13',
      chapter: 1,
      number: 13,
      question: '管理學大師彼得·杜拉克(Peter Drucker)，曾將貨物製造完後實體分配之「物流」過程，稱為是當時經濟體系內的：',
      options: {
        A: '光明世界',
        B: '灰色大陸',
        C: '黑暗大陸',
        D: '紅色大陸'
      },
      answer: 'C',
      explanation: '彼得·杜拉克在 1962 年稱實體配銷（物流）為「經濟界的黑暗大陸」（The Economy\'s Dark Continent），意指尚未被充分開發、具高度節省成本潛力的領域。'
    },
    {
      id: 'ch01-q14',
      chapter: 1,
      number: 14,
      question: '線上線下融合之「新零售」概念，係指下面何者？',
      options: {
        A: 'POS',
        B: 'OMO',
        C: 'ICT',
        D: 'IoT'
      },
      answer: 'B',
      explanation: 'OMO（Online-Merge-Offline，線上與線下融合）即為新零售的核心概念，打破實體與虛擬通路界線，整合數據與消費體驗。'
    },
    {
      id: 'ch01-q15',
      chapter: 1,
      number: 15,
      question: '專門提供專業供應鏈物流系統優化、供應鏈資本運作等增值性，以及實務性之物流人才培訓之物流服務公司，稱為：',
      options: {
        A: '3PL',
        B: '4PL',
        C: '5PL',
        D: '2PL'
      },
      answer: 'C',
      explanation: '第五方物流（5PL）著重於整個供應鏈網路的系統優化、電子商務整合、資本運作及實務性物流人才培訓等高階增值服務。'
    },
    {
      id: 'ch01-q16',
      chapter: 1,
      number: 16,
      question: '永續議題的「三重底線(triple bottom line, TBL)」不是指下列何者？',
      options: {
        A: 'energy',
        B: 'social',
        C: 'environmental',
        D: 'governance'
      },
      answer: 'A',
      explanation: '依課本標準答案為 (A) energy。永續架構（包含 ESG 與三重底線延伸討論）強調環境（Environmental）、社會（Social）與經濟／治理（Governance）等面向，不含單一的 energy。'
    },
    {
      id: 'ch01-q17',
      chapter: 1,
      number: 17,
      question: '科技因素對物流的影響，下面何者不包括在內？',
      options: {
        A: '即時化',
        B: '社會化',
        C: '自動化',
        D: '智慧化'
      },
      answer: 'B',
      explanation: '科技發展對物流的核心影響包含即時化、自動化與智慧化（以及效率化），不包括「社會化」。'
    },
    {
      id: 'ch01-q18',
      chapter: 1,
      number: 18,
      question: '下列何者，不是目前我國無人機與 UAM 應用的光譜範圍？',
      options: {
        A: '離島補給',
        B: '偏鄉物流',
        C: '觀光休閒',
        D: '藥品配送'
      },
      answer: 'C',
      explanation: '依課本內容，我國無人機與城市空中交通（UAM）在物流領域的應用光譜主要涵蓋離島補給、偏鄉物流與醫療藥品配送等，不包含「觀光休閒」。'
    },

    // ==================== 第二章 物流與供應鏈管理概論（15 題） ====================
    {
      id: 'ch02-q01',
      chapter: 2,
      number: 1,
      question: '運輸業提供服務時，往往會產生兩種以上的產品，如貨運為客運的副產品（如民航客機腹艙裝載貨物），如此即會發生運輸之：',
      options: {
        A: '小額增量成本特性',
        B: '無法儲存性',
        C: '競爭替代性',
        D: '共同成本特性'
      },
      answer: 'D',
      explanation: '同一架客機同時提供客運與腹艙貨運服務，兩者共享機體、燃油與機組員等投入，屬於運輸業典型的「共同成本（Joint Cost）」特性。'
    },
    {
      id: 'ch02-q02',
      chapter: 2,
      number: 2,
      question: '下列何種運輸方式沒有所謂「空車回程」的問題？',
      options: {
        A: '管道運輸',
        B: '鐵路運輸',
        C: '航空運輸',
        D: '貨櫃船運輸'
      },
      answer: 'A',
      explanation: '管道運輸（Pipeline）為單向連續輸送液體或氣體，無需運具載體折返，因此是唯一沒有「空車回程」問題的運輸方式。'
    },
    {
      id: 'ch02-q03',
      chapter: 2,
      number: 3,
      question: '負責制定保護美國運輸保安政策，尤其是篩檢機場恐攻和預防劫機的單位是：',
      options: {
        A: 'FAA',
        B: 'TSA',
        C: 'DOT',
        D: 'NASA'
      },
      answer: 'B',
      explanation: 'TSA（Transportation Security Administration，美國運輸安全管理局）於 911 事件後成立，專責機場安檢、反恐與運輸保安政策。'
    },
    {
      id: 'ch02-q04',
      chapter: 2,
      number: 4,
      question: '下列哪些行為違反「反托拉斯法案」：①限定價格；②聯買或聯賣控制生產；③圍標；④分享或交換市場資訊（不限價格）',
      options: {
        A: '僅①④',
        B: '僅①②',
        C: '僅①③',
        D: '①②③④ 均是'
      },
      answer: 'D',
      explanation: '限定價格、聯合控制產量、圍標以及不當交換敏感市場資訊以限制競爭，皆屬違反反托拉斯法（反壟斷法）的行為。'
    },
    {
      id: 'ch02-q05',
      chapter: 2,
      number: 5,
      question: '透過產源減量、再生、替代、再利用以及清理等方法，進行物流活動者，稱為：',
      options: {
        A: '企業物流',
        B: '家庭物流',
        C: '環保物流',
        D: '逆物流'
      },
      answer: 'D',
      explanation: '透過產源減量、再生、替代、再利用及清理等活動回流處理資源與廢棄物，稱為「逆物流」（Reverse Logistics）。'
    },
    {
      id: 'ch02-q06',
      chapter: 2,
      number: 6,
      question: '在鐵路、貨運卡車、空運及水運四種運輸方式中，若以運輸成本加上存貨成本，下列何者的總成本最低？',
      options: {
        A: '鐵路',
        B: '空運',
        C: '貨運卡車',
        D: '水運'
      },
      answer: 'C',
      explanation: '綜合考量運輸費率與運送時間造成的在途／安全存貨成本，貨運卡車在速度與費用間取得較佳平衡，依課本總成本模型其總成本最低。'
    },
    {
      id: 'ch02-q07',
      chapter: 2,
      number: 7,
      question: '下列何者不屬於運輸管制的理由？',
      options: {
        A: '運輸服務具有公共性',
        B: '運輸的發展影響民眾的生活',
        C: '政府不與民爭利',
        D: '運輸的發展影響國家經濟成長'
      },
      answer: 'C',
      explanation: '政府實施運輸管制的主因包含運輸具有公共性、攸關民生與國家經濟發展以及安全與防止壟斷等；「政府不與民爭利」是民營化或解除管制的論點，非管制理由。'
    },
    {
      id: 'ch02-q08',
      chapter: 2,
      number: 8,
      question: '依據我國「汽車運輸業管理規則」，大客車業者調派駕駛勤務並應符合下列每日最多駕車時間，不得超過幾小時之規定？',
      options: {
        A: '8 小時',
        B: '9 小時',
        C: '10 小時',
        D: '11 小時'
      },
      answer: 'C',
      explanation: '依我國《汽車運輸業管理規則》第 19-2 條規定，大客車駕駛員每日最多駕車時間不得超過 10 小時。'
    },
    {
      id: 'ch02-q09',
      chapter: 2,
      number: 9,
      question: 'OPEC（石油輸出組織）是國際卡特爾的行為，為何不受「反托拉斯法案」的制裁，目前最主要原因為：',
      options: {
        A: '美國雖通過「制裁法案」(NOPEC)，但窒礙難行',
        B: '財力雄厚',
        C: '武器精良',
        D: '國家主權豁免'
      },
      answer: 'D',
      explanation: 'OPEC 成員為主權國家而非私人企業，受國際法「國家主權豁免」（Sovereign Immunity）原則保護，故不受單一國家反托拉斯法直接制裁。'
    },
    {
      id: 'ch02-q10',
      chapter: 2,
      number: 10,
      question: '企業為保持貨物所損失的利息及失竊、保險與貨物變質的成本，稱為何種成本？',
      options: {
        A: '倉儲成本',
        B: '顧客服務成本',
        C: '存貨存置成本',
        D: '陳腐化成本'
      },
      answer: 'C',
      explanation: '存貨存置成本（Inventory Carrying Cost）涵蓋資金利息（機會成本）、保險、稅金、儲藏、失竊損耗與變質陳舊等持有存貨期間的相關成本。'
    },
    {
      id: 'ch02-q11',
      chapter: 2,
      number: 11,
      question: '消費者在網路上，接受某樣產品的價格以及付款條件，經由運輸交給消費者，消費者付費之後，就可以合法的使用該產品的效用，稱為：',
      options: {
        A: '時間效用',
        B: '空間效用',
        C: '持有效用',
        D: '形式效用'
      },
      answer: 'C',
      explanation: '消費者付費後取得產品所有權並合法使用之價值，屬於「持有效用」（Possession Utility）。'
    },
    {
      id: 'ch02-q12',
      chapter: 2,
      number: 12,
      question: '冷鏈物流通常在零下幾度之低溫條件下運送？',
      options: {
        A: '5°C',
        B: '10°C',
        C: '15°C',
        D: '18°C'
      },
      answer: 'D',
      explanation: '冷鏈物流之冷凍低溫條件通常維持在零下 18°C（-18°C）。'
    },
    {
      id: 'ch02-q13',
      chapter: 2,
      number: 13,
      question: '供應鏈之價值創造或衡量，不包括下列哪一個項目？',
      options: {
        A: '效能',
        B: '效率',
        C: '永續',
        D: '領導'
      },
      answer: 'D',
      explanation: '現代供應鏈價值創造與衡量構面著重於效能（Effectiveness）、效率（Efficiency）與永續（Sustainability），不含「領導」。'
    },
    {
      id: 'ch02-q14',
      chapter: 2,
      number: 14,
      question: '「循環供應鏈」的 7R，不包括下列何者？',
      options: {
        A: 'Reuse',
        B: 'Recycle',
        C: 'Refurbish',
        D: 'Repeat'
      },
      answer: 'D',
      explanation: '循環供應鏈（Circular Supply Chain）的 7R 涵蓋 Reduce、Reuse、Recycle、Repair、Refurbish、Remanufacture、Recover（或 Rethink 等），不包括「Repeat」。'
    },
    {
      id: 'ch02-q15',
      chapter: 2,
      number: 15,
      question: '我國於 2026 年 6 月立法通過《資源循環推動法》，下列何者不是該法案所要推動的項目？',
      options: {
        A: '源頭減量',
        B: '創新實驗沙盒',
        C: '線型供應鏈',
        D: '永續消費市場'
      },
      answer: 'C',
      explanation: '《資源循環推動法》旨在從傳統「線型供應鏈」（開採→製造→廢棄）轉型為「循環供應鏈」，推動源頭減量、創新實驗沙盒與永續消費市場，故不包括線型供應鏈。'
    },

    // ==================== 第三章 物流整合與定位（13 題） ====================
    {
      id: 'ch03-q01',
      chapter: 3,
      number: 1,
      question: '「永續供應鏈」的 5R 不包括下列哪一個？',
      options: {
        A: 'Reuse',
        B: 'Repurpose',
        C: 'Recycle',
        D: 'Refuse'
      },
      answer: 'D',
      explanation: '課本所述永續供應鏈 5R 為 Reuse（再利用）、Recycle（再生）、Refurbish（再更新）、Remanufacture（再製造）與 Repurpose（再轉用/另作他用），不包括 Refuse。'
    },
    {
      id: 'ch03-q02',
      chapter: 3,
      number: 2,
      question: '若著重於國家物流設施的運作，引導經濟體系的產品生產及服務效率，從供給點流向需求點的物流系統，稱為：',
      options: {
        A: '總體物流',
        B: '微觀物流',
        C: '全球物流',
        D: '個體物流'
      },
      answer: 'A',
      explanation: '從國家或整體社會經濟層面探討基礎設施與物資流通者，稱為「總體物流」（宏觀物流，Macro-logistics）。'
    },
    {
      id: 'ch03-q03',
      chapter: 3,
      number: 3,
      question: '消費者重視商品之時間與空間的附加價值，因此形成企業重視差異化策略，使企業朝向「物流共同化」與重視「供應鏈管理流程」的方向發展，是屬於何種物流的時代？',
      options: {
        A: '降低物流成本的時代',
        B: '物流附屬的時代',
        C: '物流整合的時代',
        D: '物流價值合理化的時代'
      },
      answer: 'C',
      explanation: '當企業從單純降成本進展到強調時間與空間附加價值、差異化、物流共同化與供應鏈整合時，即進入「物流整合的時代」。'
    },
    {
      id: 'ch03-q04',
      chapter: 3,
      number: 4,
      question: '利用規模經濟的原理，大量製造低單位成本的基準產品，俟顧客需求產生時，立即對基準產品簡易的加工，完成末端產品製造程序，此是屬於時基物流當中的何種推遲？',
      options: {
        A: '物流推遲',
        B: '地理推遲',
        C: '貨物拼裝',
        D: '型態推遲'
      },
      answer: 'D',
      explanation: '型態推遲（Form Postponement / 製造推遲）是將產品最終差異化加工延後至接獲顧客訂單後才進行，以兼顧規模經濟與客製化。'
    },
    {
      id: 'ch03-q05',
      chapter: 3,
      number: 5,
      question: '將所有產品線的存貨集中在一個或少數幾個策略據點的物流設施，待接到顧客訂單後，再快速直接供貨的策略，此是屬於時基物流當中的何種推遲？',
      options: {
        A: '製造推遲',
        B: '地理推遲',
        C: '延遲客製化',
        D: '型態推遲'
      },
      answer: 'B',
      explanation: '地理推遲（Geographic Postponement / 物流推遲）將存貨集中於少數中央發貨據點，待收到實際訂單後才運往各地市場，以降低各地分散庫存風險。'
    },
    {
      id: 'ch03-q06',
      chapter: 3,
      number: 6,
      question: '「時基物流」系統採用現代的資通訊技術，不包括下列何種？',
      options: {
        A: 'POS',
        B: 'JIT',
        C: 'QR',
        D: 'ECR'
      },
      answer: 'B',
      explanation: 'JIT（Just-In-Time，即時生產／存貨管理）屬於生產與存貨管理哲學與作業方式；POS、QR、ECR 則是課本列舉時基物流中依托現代資通訊技術的資訊協同系統。'
    },
    {
      id: 'ch03-q07',
      chapter: 3,
      number: 7,
      question: '物流作業的效益，來自於資通訊科技的幫助，企業有效的資訊管理方法如下，不包括下列何者？',
      options: {
        A: '少量多次的採購',
        B: '大量少次的採購',
        C: '市場資訊與通路夥伴分享',
        D: '使用 EDI'
      },
      answer: 'B',
      explanation: '借助資通訊科技（如 EDI 與資訊分享），企業得以降低訂購處理成本並改採「少量多次」補貨以降低庫存，而非傳統「大量少次」採購。'
    },
    {
      id: 'ch03-q08',
      chapter: 3,
      number: 8,
      question: '企業在進行逆物流活動時，通常不會考量下列哪一項？',
      options: {
        A: '企業社會責任',
        B: '法令要求',
        C: '成本最少',
        D: '獲利最大'
      },
      answer: 'D',
      explanation: '逆物流多半出於環保法規要求、企業社會責任（CSR）與在合規下尋求逆向處理成本最小化，一般不以「獲利最大」作為主要考量。'
    },
    {
      id: 'ch03-q09',
      chapter: 3,
      number: 9,
      question: '在永續供應鏈中，用過產品回收更新，但不能再像新產品一樣，是屬於下列何者？',
      options: {
        A: '再生',
        B: '再更新',
        C: '再製造',
        D: '再利用'
      },
      answer: 'B',
      explanation: '再更新（Refurbish / 翻新）是指將使用過的產品回收清潔、檢修或局部更新，使其恢復可用狀態，但品質水準不及全新產品。'
    },
    {
      id: 'ch03-q10',
      chapter: 3,
      number: 10,
      question: '在永續供應鏈中，有些回收產品或零件，經重新整理後，就像新產品，是屬於下列何者？',
      options: {
        A: '再生',
        B: '再更新',
        C: '再製造',
        D: '再利用'
      },
      answer: 'C',
      explanation: '再製造（Remanufacture）是將回收產品徹底拆解、檢驗、更換耗損零件並依新品規格重新組裝，使其品質與效能等同新產品。'
    },
    {
      id: 'ch03-q11',
      chapter: 3,
      number: 11,
      question: '下列何者不屬於永續運輸發展的範圍？',
      options: {
        A: '經濟的永續',
        B: '環境的永續',
        C: '技術的永續',
        D: '社會的永續'
      },
      answer: 'C',
      explanation: '永續運輸發展呼應永續發展三大支柱：經濟的永續、環境的永續與社會的永續，不包含「技術的永續」。'
    },
    {
      id: 'ch03-q12',
      chapter: 3,
      number: 12,
      question: '「網購循環箱」是屬於下列哪一種物流？',
      options: {
        A: '事件物流',
        B: '逆物流',
        C: '宅配物流',
        D: '服務物流'
      },
      answer: 'B',
      explanation: '網購循環箱透過消費者歸還、回收、清潔消毒後再次投入配送循環，屬於典型的「逆物流」應用。'
    },
    {
      id: 'ch03-q13',
      chapter: 3,
      number: 13,
      question: '從企業的觀點出發，將主要探討的重點置於企業物流，冀藉由顧客導向的物流決策制定、執行與控制供應鏈的物流系統，稱為：',
      options: {
        A: '總體物流',
        B: '宏觀物流',
        C: '全球物流',
        D: '個體物流'
      },
      answer: 'D',
      explanation: '以單一企業觀點出發、著重顧客導向之企業物流規劃與控制者，稱為「個體物流」（微觀物流，Micro-logistics）。'
    },

    // ==================== 第四章 顧客服務與關係管理（13 題） ====================
    {
      id: 'ch04-q01',
      chapter: 4,
      number: 1,
      question: '消費者在購物前，就已先上網搜尋產品和服務的相關資料、評論和口碑，而這個搜尋的時刻即為下列何者？',
      options: {
        A: 'NPS',
        B: 'CES',
        C: 'ZMOT',
        D: 'FMOT'
      },
      answer: 'C',
      explanation: 'ZMOT（Zero Moment of Truth，零類關鍵時刻）由 Google 提出，指消費者在實際看到實體商品（FMOT）之前，先主動上網搜尋資料與評論的決策時刻。'
    },
    {
      id: 'ch04-q02',
      chapter: 4,
      number: 2,
      question: '企業重視公司和顧客短期互動，以增加營收或利潤的行銷方式，這是何種行銷策略？',
      options: {
        A: '交易行銷策略',
        B: '微行銷策略',
        C: '關係行銷策略',
        D: '一對一行銷策略'
      },
      answer: 'A',
      explanation: '交易行銷策略（Transactional Marketing）著重單次、短期的銷售成交與當期利潤，與重視長期顧客忠誠的關係行銷相對。'
    },
    {
      id: 'ch04-q03',
      chapter: 4,
      number: 3,
      question: '對顧客而言，服務可靠性是相當重要的要素，不包括下列何者：',
      options: {
        A: '前置時間',
        B: '安全運送',
        C: '正確訂貨量',
        D: '有貨損不必告知客戶'
      },
      answer: 'D',
      explanation: '服務可靠性包含穩定可靠的前置時間、安全無損的運送、正確的訂貨品項與數量，以及發生異常或貨損時主動透明地通知並補救；隱瞞貨損會嚴重破壞信任。'
    },
    {
      id: 'ch04-q04',
      chapter: 4,
      number: 4,
      question: '根據國外學者 Fawcett (1995)的研究，物流績效評估指標中，企業界最重視的項目為下列何者？',
      options: {
        A: '運送成本',
        B: '高品質的顧客服務',
        C: '因應顧客需求調整的能力',
        D: '快速可靠的運輸服務'
      },
      answer: 'D',
      explanation: '依 Fawcett (1995) 對物流績效評估的實證調查，企業最重視的項目為「快速可靠的運輸服務」。'
    },
    {
      id: 'ch04-q05',
      chapter: 4,
      number: 5,
      question: '依照 PZB 模式，若顧客的感受服務大於期望服務，則顧客會感到如何？',
      options: {
        A: '不滿意',
        B: '滿意',
        C: '普通',
        D: '無感'
      },
      answer: 'B',
      explanation: '在 PZB 服務品質模式中，服務品質 = 感受服務（P）− 期望服務（E）；當感受服務大於期望服務時，顧客會感到「滿意」（甚至驚喜）。'
    },
    {
      id: 'ch04-q06',
      chapter: 4,
      number: 6,
      question: '可描述顧客和員工之間的互動，以及附屬服務活動與後場的系統如何支援這些互動；同時也可以幫助管理者發掘可能會有高度出錯風險與降低品質可能的失敗點，稱之為下列何者？',
      options: {
        A: '建築藍圖',
        B: '設計藍圖',
        C: '服務藍圖',
        D: '顧客藍圖'
      },
      answer: 'C',
      explanation: '服務藍圖（Service Blueprinting）透過可視線區分前場與後場流程，視覺化呈現顧客互動與支援活動，以識別潛在失敗點（Fail Points）並提升服務品質。'
    },
    {
      id: 'ch04-q07',
      chapter: 4,
      number: 7,
      question: '在大數據時代下，新的 4P 行銷架構，不包括下列哪一項？',
      options: {
        A: 'Performance',
        B: 'Process',
        C: 'Product',
        D: 'Prediction'
      },
      answer: 'C',
      explanation: '大數據時代的新 4P 行銷架構為 People（人）、Performance（績效）、Process（流程）與 Prediction（預測）；Product 屬於傳統行銷 4P。'
    },
    {
      id: 'ch04-q08',
      chapter: 4,
      number: 8,
      question: '顧客關係管理(CRM)不包括下列哪一個階段？',
      options: {
        A: '獲取可能購買的顧客',
        B: '提升現有顧客的價值',
        C: '維持具有價值的顧客',
        D: '增進未來顧客的人際關係'
      },
      answer: 'D',
      explanation: 'CRM 發展的三階段為：獲取新顧客（Acquire）、提升現有顧客價值（Enhance）與維持有價值的顧客（Retain），不含「增進未來顧客的人際關係」。'
    },
    {
      id: 'ch04-q09',
      chapter: 4,
      number: 9,
      question: '依照大數據行銷的定義，「半睡顧客」是超過個人多少購買週期內未回購的客戶？',
      options: {
        A: '1.5 倍',
        B: '2 倍',
        C: '2.5 倍',
        D: '3 倍'
      },
      answer: 'C',
      explanation: '依課本大數據顧客分群定義（NES 模型），超過個人購買週期 2.5 倍未回購者歸類為「半睡顧客」。'
    },
    {
      id: 'ch04-q10',
      chapter: 4,
      number: 10,
      question: '依照大數據行銷的定義，「瞌睡顧客」是超過個人多少購買週期內未回購的客戶？',
      options: {
        A: '1.5 倍',
        B: '2 倍',
        C: '2.5 倍',
        D: '3 倍'
      },
      answer: 'B',
      explanation: '依課本大數據行銷顧客分群標準，「瞌睡顧客」為超過個人購買週期 2 倍未回購的客戶。'
    },
    {
      id: 'ch04-q11',
      chapter: 4,
      number: 11,
      question: '依照大數據行銷的定義，「主力顧客」是個人多少購買週期內回購的客戶？',
      options: {
        A: '1 倍',
        B: '1.5 倍',
        C: '2 倍',
        D: '2.5 倍'
      },
      answer: 'C',
      explanation: '依課本大數據行銷定義，在個人購買週期 2 倍以內持續回購的活躍客戶屬於「主力顧客」。'
    },
    {
      id: 'ch04-q12',
      chapter: 4,
      number: 12,
      question: '顧客與服務人員可以直接面對面見面，而且互動的服務區域，稱為：',
      options: {
        A: '後場',
        B: '可見線',
        C: '前場',
        D: '前台'
      },
      answer: 'C',
      explanation: '在服務藍圖中，位於可見線上方、顧客與服務人員直接接觸互動的區域稱為「前場」（Front-stage）。'
    },
    {
      id: 'ch04-q13',
      chapter: 4,
      number: 13,
      question: '維持良好的顧客服務，保持供應鏈夥伴、顧客、供應商等長期的忠誠度，較發掘新顧客更為重要，這是何種行銷策略？',
      options: {
        A: '傳統行銷策略',
        B: '交易行銷策略',
        C: '關係行銷策略',
        D: '服務補救行銷策略'
      },
      answer: 'C',
      explanation: '關係行銷策略（Relationship Marketing）核心在於建立並維繫企業與顧客、供應商及夥伴的長期互信與忠誠關係。'
    },

    // ==================== 第五章 物流資訊科技（11 題） ====================
    {
      id: 'ch05-q01',
      chapter: 5,
      number: 1,
      question: '下列何者不是 RFID 實現供應鏈的關鍵基礎技術？',
      options: {
        A: '高成本',
        B: '效率化',
        C: '即時化',
        D: '智慧化'
      },
      answer: 'A',
      explanation: 'RFID 導入供應鏈的關鍵目標在於達成效率化、即時化與智慧化；「高成本」是導入障礙而非目標或基礎技術。'
    },
    {
      id: 'ch05-q02',
      chapter: 5,
      number: 2,
      question: '商業的基本活動是商品的流通買賣，欲促進交易活動之進行與發展，除了需要透過商流、物流、金流、人才流，還需要透過下列哪一種商業流程，以構成商業流通所謂的「五流」？',
      options: {
        A: '時間流',
        B: '技術流',
        C: '資訊流',
        D: '服務流'
      },
      answer: 'C',
      explanation: '流通業的「五流」為商流、物流、金流、資訊流與人才流，其中資訊流串聯其餘各流之運作。'
    },
    {
      id: 'ch05-q03',
      chapter: 5,
      number: 3,
      question: '因行動支付日漸興盛，業者陸續推出 Apple Pay、Android Pay 與 LINE Pay 等行動支付工具，這是屬於何種現代化商業機能？',
      options: {
        A: '物流與資訊流',
        B: '商流與物流',
        C: '金流與資訊流',
        D: '金流與物流'
      },
      answer: 'C',
      explanation: '行動支付透過數位通訊驗證交易資料（資訊流）並完成電子扣款與結算（金流），故屬於「金流與資訊流」。'
    },
    {
      id: 'ch05-q04',
      chapter: 5,
      number: 4,
      question: '在物流系統運作流程中，下列敘述何者不正確？',
      options: {
        A: '物流與商流兩者可能同時發生',
        B: '商流是指商品實體流通的通路',
        C: '以電子貨幣進行付款作業是屬於金流',
        D: '物流的關鍵是自動化'
      },
      answer: 'B',
      explanation: '「商流」是指商品所有權移轉與買賣交易的過程；商品「實體流通」的通路才是「物流」，故 (B) 不正確。'
    },
    {
      id: 'ch05-q05',
      chapter: 5,
      number: 5,
      question: '企業可以利用哪一種資訊系統，蒐集商品販賣種類、數量、時間、消費者需求等情報，以作為營運決策的參考？',
      options: {
        A: 'EOS',
        B: 'EDI',
        C: 'POS',
        D: 'CIS'
      },
      answer: 'C',
      explanation: 'POS（Point-of-Sale，銷售點情報管理系統）於結帳時即時蒐集銷售品項、數量、時間與消費行為資訊，供補貨與行銷決策使用。'
    },
    {
      id: 'ch05-q06',
      chapter: 5,
      number: 6,
      question: '下列何者不屬於企業導入電子訂貨系統(EOS)的效益？',
      options: {
        A: '下單作業更為便捷',
        B: '存貨管理更為準確',
        C: '提升訂單效率',
        D: '縮短收銀作業時間'
      },
      answer: 'D',
      explanation: 'EOS（Electronic Ordering System）聚焦於補貨下單、訂單傳遞與庫存管理效率；「縮短收銀作業時間」則是 POS 系統的主要效益。'
    },
    {
      id: 'ch05-q07',
      chapter: 5,
      number: 7,
      question: '下列何者不是台積電與其委託代工客戶進行電子資料交換(EDI)之目的？',
      options: {
        A: '降低彼此的交易成本',
        B: '提高資料傳輸的速度',
        C: '降低相容性以減少洩密的風險',
        D: '減少書面往來以符合環保的潮流'
      },
      answer: 'C',
      explanation: 'EDI 採用標準化格式正是為了「提高」跨企業電腦系統間的相容性與資料交換效率，而非降低相容性。'
    },
    {
      id: 'ch05-q08',
      chapter: 5,
      number: 8,
      question: '下列對 QR code 之敘述，何者錯誤？',
      options: {
        A: 'QR code 的 QR 是 quick response 的縮寫',
        B: 'QR code 和一維條碼比起來，可以儲存大量資料',
        C: 'QR code 之容錯性與抗損性均優於 barcode',
        D: 'QR code 上的定位標記，一定要對準畫面的左上方才可正確讀取'
      },
      answer: 'D',
      explanation: 'QR code 三個角落設有「回」字形定位標記，正是為了支援 360 度任意角度快速掃描辨識，無須特定對準畫面左上方。'
    },
    {
      id: 'ch05-q09',
      chapter: 5,
      number: 9,
      question: '某貨運公司利用駕駛行經掃描器（感應器）前，快速地讀取貨車中所有貨物包裝上的貼紙，由此得知商品欲送達的目的地，再利用輸送帶快速地將貨物分裝到其他貨車上，此貨運公司可能是應用了什麼技術？',
      options: {
        A: 'RFID',
        B: 'GPS',
        C: 'VAN',
        D: 'EDI'
      },
      answer: 'A',
      explanation: 'RFID（無線射頻辨識）具備非接觸式、可同時批次遠距讀取多件貨物標籤的特性，非常適合高速自動分揀與出入庫感應。'
    },
    {
      id: 'ch05-q10',
      chapter: 5,
      number: 10,
      question: 'RFID 與條碼比較敘述，下列何者錯誤？',
      options: {
        A: 'RFID 的資料容量較大',
        B: 'RFID 的成本較高',
        C: 'RFID 的抗汙性較佳',
        D: 'RFID 的安全性較差'
      },
      answer: 'D',
      explanation: 'RFID 晶片可加密保護且難以仿造，其資料安全性優於傳統平面條碼，故「安全性較差」的敘述錯誤。'
    },
    {
      id: 'ch05-q11',
      chapter: 5,
      number: 11,
      question: '下列物流資訊網路聯繫之方式英文簡稱，何者正確？',
      options: {
        A: '加值網路，簡稱 VAN',
        B: '電子訂貨系統，簡稱 POS',
        C: '電子資料交換系統，簡稱 EOS',
        D: '電子條碼，簡稱 RFID'
      },
      answer: 'A',
      explanation: 'VAN 為 Value-Added Network（加值網路）正確；其餘應為：電子訂貨系統 = EOS、電子資料交換 = EDI、無線射頻辨識 = RFID。'
    },

    // ==================== 第六章 物流運輸與管理（15 題） ====================
    {
      id: 'ch06-q01',
      chapter: 6,
      number: 1,
      question: '下列關於航空運輸系統與航空運輸業的特性，何者有誤？',
      options: {
        A: '高獲利且獲利率高',
        B: '相對安全性高但卻具失誤嚴重性',
        C: '受經濟景氣影響最巨',
        D: '同時具資本密集、技術密集、勞力密集性'
      },
      answer: 'A',
      explanation: '航空運輸業固定成本極高、競爭激烈且易受油價與景氣波動衝擊，實務上屬於「高風險、低獲利率」的產業，並非高獲利率。'
    },
    {
      id: 'ch06-q02',
      chapter: 6,
      number: 2,
      question: '車路分離、富機動性、及門運送服務與公共性高是下列何種運輸方式的特徵？',
      options: {
        A: '鐵路運輸',
        B: '航空運輸',
        C: '公路運輸',
        D: '水道運輸'
      },
      answer: 'C',
      explanation: '公路運輸（道路多由政府建設、車輛由業者擁有，故車路分離）具備最高的路線機動性與「及門（Door-to-Door）」運送優勢。'
    },
    {
      id: 'ch06-q03',
      chapter: 6,
      number: 3,
      question: '下列關於管道運輸的特性，何者有誤？',
      options: {
        A: '唯一沒有回程空載問題的運輸系統',
        B: '運送速度慢，且運送服務缺乏彈性',
        C: '可靠性高，但不具可儲存性',
        D: '固定成本高，具高度沉沒成本性，但變動成本比例低'
      },
      answer: 'C',
      explanation: '管道運輸因管線本身容積龐大且流速慢，實際上兼具運輸與「儲存」功能（油氣可在管線內暫存），因此「不具可儲存性」的敘述有誤。'
    },
    {
      id: 'ch06-q04',
      chapter: 6,
      number: 4,
      question: '下列哪一項敘述為駛進駛出(RO/RO)的貨櫃裝卸方式？',
      options: {
        A: '聯結車載運貨櫃進船艙，到港後聯結車駛離船艙',
        B: '大型母船裝卸小型子船',
        C: '聯結車載運貨櫃進船艙，貨櫃卸下後聯結車駛離船艙；到港後聯結車上船裝載貨櫃再駛離船艙',
        D: '利用船上起重機裝卸貨櫃'
      },
      answer: 'A',
      explanation: 'RO/RO（Roll-on/Roll-off，駛進駛出船）是指貨櫃拖車／聯結車直接透過跳板開進船艙停放，到港後直接駛離船艙。(B) 為 LASH，(D) 為 LO/LO。'
    },
    {
      id: 'ch06-q05',
      chapter: 6,
      number: 5,
      question: '下列複合運輸系統之作業方式何者正確？',
      options: {
        A: '公路與鐵路的複合運輸採 RO/RO 方式',
        B: '海運與鐵路的複合運輸採 TOFC 方式',
        C: '公路與海運的複合運輸採 COFC 方式',
        D: '海運與海運的複合運輸採 LASH 方式'
      },
      answer: 'D',
      explanation: 'LASH（Lighter Aboard Ship，子母船）屬於海運與內河／水運銜接的作業方式；TOFC 與 COFC 則屬於公路與鐵路之複合運輸（Piggyback），RO/RO 屬公路與海運。'
    },
    {
      id: 'ch06-q06',
      chapter: 6,
      number: 6,
      question: '下列何者屬於空運與海運之複合運輸？',
      options: {
        A: 'birdyback',
        B: 'piggyback',
        C: 'seabird',
        D: 'air bridge'
      },
      answer: 'D',
      explanation: '空運與海運聯運（海空聯運）在複合運輸實務中稱為 Air Bridge（空中陸橋）；Birdyback 為空公聯運，Piggyback 為鐵公聯運。'
    },
    {
      id: 'ch06-q07',
      chapter: 6,
      number: 7,
      question: '下列何者不屬於定期船運的特色？',
      options: {
        A: '固定航線',
        B: '固定船型',
        C: '固定船期',
        D: '固定停靠港口'
      },
      answer: 'B',
      explanation: '定期船運（Liner Shipping）四大特徵為固定航線、固定船期、固定停靠港口與相對固定費率表，但不要求必須使用「固定船型」。'
    },
    {
      id: 'ch06-q08',
      chapter: 6,
      number: 8,
      question: '海運運費之支付方式需按費率表或議定之費率預付或到付辦理，如果託運貨物以輸出港船上交貨價為條件出口，簡稱是什麼？',
      options: {
        A: 'FOB',
        B: 'CIF',
        C: 'C&F',
        D: 'TOS'
      },
      answer: 'A',
      explanation: 'FOB（Free On Board，裝運港船上交貨條件）表示賣方負責將貨物裝上輸出港指定船舶為止，之後的運費與風險由買方負擔。'
    },
    {
      id: 'ch06-q09',
      chapter: 6,
      number: 9,
      question: '下列何者不是海運提單在國際貿易之主要功能？',
      options: {
        A: '貨物收據',
        B: '契約之憑證',
        C: '營運調度之依據',
        D: '有價證券'
      },
      answer: 'C',
      explanation: '海運提單（Bill of Lading, B/L）三大法律與貿易功能為：貨物收據、運送契約之憑證、物權憑證（有價證券），不包括「營運調度之依據」。'
    },
    {
      id: 'ch06-q10',
      chapter: 6,
      number: 10,
      question: '許多國家的船東為增加營運彈性而將其船舶登記在別的國家之下，此作法在實務上稱為：',
      options: {
        A: 'tonnage tax',
        B: 'flag of convenience',
        C: 'shipping alliance',
        D: 'international agreement'
      },
      answer: 'B',
      explanation: '權宜國籍船（Flag of Convenience, FOC）指船東為節省稅賦、人事與法規成本，將船舶註冊於巴拿馬、賴比瑞亞等他國籍之下營運。'
    },
    {
      id: 'ch06-q11',
      chapter: 6,
      number: 11,
      question: '依據「美國供應鏈管理協會」(CSCMP) 2024 年的統計，運輸成本占「美國商業物流總成本」的比例大約多少？',
      options: {
        A: '40%',
        B: '50%',
        C: '60%',
        D: '70%'
      },
      answer: 'C',
      explanation: '依據 CSCMP 2024 年物流年度報告統計，運輸成本向來是商業物流成本中占比最高的項目，約占總成本的 60%。'
    },
    {
      id: 'ch06-q12',
      chapter: 6,
      number: 12,
      question: '下列何者不是管道運輸的優勢？',
      options: {
        A: '可靠度高',
        B: '及門運輸',
        C: '可持續大量運送',
        D: '運送路線具有可變之彈性'
      },
      answer: 'D',
      explanation: '管道運輸建置完成後路線即固定不可更改，極度缺乏路線彈性，故 (D) 並非其優勢。'
    },
    {
      id: 'ch06-q13',
      chapter: 6,
      number: 13,
      question: '世人普遍認為海運商船和國力不可分，故是屬於下面哪一軍種？',
      options: {
        A: '第一軍種',
        B: '第二軍種',
        C: '第三軍種',
        D: '第四軍種'
      },
      answer: 'D',
      explanation: '海運商船在戰時承擔關鍵物資補給與戰略運能，被譽為陸、海、空三軍之外的「第四軍種」（Fourth Arm of Defense）。'
    },
    {
      id: 'ch06-q14',
      chapter: 6,
      number: 14,
      question: '一架波音 777F 全貨機約可載運多少噸貨物？',
      options: {
        A: '40 噸',
        B: '60 噸',
        C: '80 噸',
        D: '100 噸'
      },
      answer: 'D',
      explanation: '波音 777F（Freighter）大型雙發全貨機的最大酬載量約為 100 噸（約 102 公噸）。'
    },
    {
      id: 'ch06-q15',
      chapter: 6,
      number: 15,
      question: '「全自動貨櫃碼頭」及「無人碼頭」係屬於下列何者？',
      options: {
        A: '第一階段運輸革命',
        B: '第二階段運輸革命',
        C: '第三階段運輸革命',
        D: '第四階段運輸革命'
      },
      answer: 'B',
      explanation: '依課本所述之「二次運輸革命」，貨櫃化為第一次運輸革命，而全自動貨櫃碼頭、無人碼頭及智慧自動化作業屬於「第二階段運輸革命」。'
    },

    // ==================== 第七章 存貨管理（16 題） ====================
    {
      id: 'ch07-q01',
      chapter: 7,
      number: 1,
      question: '美國產業之存貨成本所占 GDP 的比例，大約為下面何者？',
      options: {
        A: '10%',
        B: '15%',
        C: '20%',
        D: '25%'
      },
      answer: 'B',
      explanation: '依課本統計資料，美國產業之存貨投資／成本約占其 GDP 的 15% 左右。'
    },
    {
      id: 'ch07-q02',
      chapter: 7,
      number: 2,
      question: '大多數公司使用 12% 作為最低資本回報率，又稱為：',
      options: {
        A: 'flate rate',
        B: 'capital rate',
        C: 'hurdle rate',
        D: 'return-on-investment (ROI)'
      },
      answer: 'C',
      explanation: '企業評估投資或存貨資金成本時所設定的最低必要資本報酬率，在財務管理上稱為「門檻報酬率」（Hurdle Rate）。'
    },
    {
      id: 'ch07-q03',
      chapter: 7,
      number: 3,
      question: '在存貨管理當中，每件產品皆須做編號，每天或每週要現品盤點，並嚴格實行管理的產品，是下面哪一類？',
      options: {
        A: 'A 類產品',
        B: 'B 類產品',
        C: 'C 類產品',
        D: 'D 類產品'
      },
      answer: 'A',
      explanation: '依 ABC 存貨分類法，A 類產品品項少但價值極高（約占總價值 70%～80%），需逐件編號、頻繁盤點並採最嚴格控制。'
    },
    {
      id: 'ch07-q04',
      chapter: 7,
      number: 4,
      question: '在 CVA 分析法中，允許有限缺貨之項目，是屬於下列哪一項？',
      options: {
        A: '高度優先',
        B: '中度優先',
        C: '低度優先',
        D: '最高優先'
      },
      answer: 'A',
      explanation: '關鍵因素分析法（CVA）分級中：「最高優先」不允許缺貨；「高度優先」允許有限度／偶爾缺貨；「中度優先」允許合理缺貨；「低度優先」可允許較高缺貨。'
    },
    {
      id: 'ch07-q05',
      chapter: 7,
      number: 5,
      question: '定量訂購系統是每次訂購時，訂購量皆相同，但訂購期間長短不同，通常適合下列哪一項的產品？',
      options: {
        A: 'A 類產品',
        B: 'B 類產品',
        C: 'C 類產品',
        D: 'D 類產品'
      },
      answer: 'A',
      explanation: '定量訂購系統（Q-system）須持續追蹤存貨水準至再訂購點即下單，控管嚴密、可降低安全存貨，特別適合高價值、重要的 A 類產品。'
    },
    {
      id: 'ch07-q06',
      chapter: 7,
      number: 6,
      question: '定期訂購系統的作法，即在每隔一固定週期盤點一次，此種系統通常適合下列哪一項產品？',
      options: {
        A: 'A 類產品',
        B: 'B 類產品',
        C: 'C 類產品',
        D: 'D 類產品'
      },
      answer: 'C',
      explanation: '定期訂購系統（P-system）無須每日監控庫存，只需於固定週期盤點並補足至目標存量，作業成本較低，適合數量多、單價低的 C 類產品。'
    },
    {
      id: 'ch07-q07',
      chapter: 7,
      number: 7,
      question: '若已知經濟訂購量 Q₀ = √(2DR / C) = √(2DR / (P · F))，則在每年有 3,000 單位需求，產品單價為 5 元，存置成本為單價的 20%，而訂購成本為 15 元，則其經濟訂購量為多少單位？',
      options: {
        A: '200 單位',
        B: '250 單位',
        C: '300 單位',
        D: '330 單位'
      },
      answer: 'C',
      explanation: '代入公式計算：D = 3,000、R = 15、C = P × F = 5 × 20% = 1 元。故 Q₀ = √(2 × 3,000 × 15 / 1) = √90,000 = 300 單位。'
    },
    {
      id: 'ch07-q08',
      chapter: 7,
      number: 8,
      context: '【原題組條件（承第七章第 7 題）】已知經濟訂購量公式 Q₀ = √(2DR / C) = √(2DR / (P · F))，每年有 3,000 單位需求，產品單價為 5 元，存置成本為單價的 20%，訂購成本為 15 元（求得經濟訂購量 Q₀ = 300 單位）。',
      question: '承上題，每年需訂購幾次？',
      options: {
        A: '15 次',
        B: '12 次',
        C: '10 次',
        D: '9 次'
      },
      answer: 'C',
      explanation: '每年訂購次數 = 年需求量 D ÷ 經濟訂購量 Q₀ = 3,000 ÷ 300 = 10 次。'
    },
    {
      id: 'ch07-q09',
      chapter: 7,
      number: 9,
      question: '若需求是連續的、均等的，以及需求均是獨立的，則需要何種模式來做存貨控制為佳？',
      options: {
        A: 'MRP 模式',
        B: 'DRP 模式',
        C: 'EOQ 模式',
        D: 'JIT 模式'
      },
      answer: 'C',
      explanation: '經濟訂購量（EOQ）模式的基本假設正是需求為獨立需求、穩定連續且均勻消耗。'
    },
    {
      id: 'ch07-q10',
      chapter: 7,
      number: 10,
      question: '生產製造及組合的產業，以及屬於推動式(push)之系統，較適合哪一種模式的存貨管理？',
      options: {
        A: 'MRP 模式',
        B: 'DRP 模式',
        C: 'EOQ 模式',
        D: 'JIT 模式'
      },
      answer: 'A',
      explanation: '物料需求計畫（MRP）依據主生產排程（MPS）與物料清單（BOM）推算相依零組件需求，屬於推動式系統，最適合組裝製造業。'
    },
    {
      id: 'ch07-q11',
      chapter: 7,
      number: 11,
      question: '由美國沃爾瑪(Walmart)公司首先推動供應商可以直接管理其配銷中心存貨的作法，稱為：',
      options: {
        A: 'MRP',
        B: 'DRP',
        C: 'VMI',
        D: 'CPFR'
      },
      answer: 'C',
      explanation: 'VMI（Vendor-Managed Inventory，供應商管理存貨）由沃爾瑪與 P&G 等率先推動，透過共享銷售與庫存數據，交由供應商主動負責補貨與庫存管理。'
    },
    {
      id: 'ch07-q12',
      chapter: 7,
      number: 12,
      question: '下面何者能與供應商保持夥伴關係，且其供應來源為單一，買賣雙方是「雙贏」關係，且員工參與工作的存貨管理模式？',
      options: {
        A: 'MRP 模式',
        B: 'DRP 模式',
        C: 'EOQ 模式',
        D: 'JIT 模式'
      },
      answer: 'D',
      explanation: 'JIT（Just-In-Time，即時存貨管理）強調長期單一供應商夥伴關係、雙贏合作、零庫存浪費及全員品管與員工參與。'
    },
    {
      id: 'ch07-q13',
      chapter: 7,
      number: 13,
      question: 'MRP 和 DRP 的主要差別分別在於：①生產排程；②相依需求；③獨立需求；④供應鏈需求',
      options: {
        A: '僅③④',
        B: '僅①②',
        C: '僅②③④',
        D: '①②③④ 均是'
      },
      answer: 'D',
      explanation: 'MRP 側重製造端之「生產排程」與「相依需求」，而 DRP（配銷需求計畫）側重配銷端之「獨立需求」與整體「供應鏈需求」，四項均為兩者對照比較之核心差異面向。'
    },
    {
      id: 'ch07-q14',
      chapter: 7,
      number: 14,
      question: '依照「80-20」法則來從事存貨管理，是屬於下列哪一種方法？',
      options: {
        A: 'CVA',
        B: 'ABC analysis',
        C: 'TRM system',
        D: 'P-system'
      },
      answer: 'B',
      explanation: 'ABC 分析法（ABC Analysis）係應用柏拉圖 80-20 法則，將少數高價值品項（約占 20% 數量、80% 價值）列為 A 類重點管理。'
    },
    {
      id: 'ch07-q15',
      chapter: 7,
      number: 15,
      question: '定期訂購系統較適用於下列哪一種物料或產品？',
      options: {
        A: '最高價值',
        B: '次高價值',
        C: '中等價值',
        D: '低價值'
      },
      answer: 'D',
      explanation: '定期訂購系統（P-system）管理手續簡便、適合定期彙整盤點與合併訂購，因此較適用於 C 類「低價值」之物料或產品。'
    },
    {
      id: 'ch07-q16',
      chapter: 7,
      number: 16,
      question: '存貨存置成本是因為儲存或持有貨物的期間而發生的成本，此項成本不包括下列何者？',
      options: {
        A: '儲存成本',
        B: '營運成本',
        C: '資金成本',
        D: '陳舊成本'
      },
      answer: 'B',
      explanation: '存貨存置成本通常包含資金成本、儲存空間成本、保險與稅捐等服務成本，以及陳舊／損耗／失竊風險成本，不包含一般性「營運成本」。'
    },

    // ==================== 第八章 倉儲管理（11 題） ====================
    {
      id: 'ch08-q01',
      chapter: 8,
      number: 1,
      question: '倉庫管理在供應鏈創造哪兩項主要的效用，以便提供顧客較佳的服務？①持有效用；②空間效用；③時間效用；④形式效用',
      options: {
        A: '①②',
        B: '②③',
        C: '③④',
        D: '①④'
      },
      answer: 'B',
      explanation: '倉儲與物流網絡規劃使商品能及時在適當地點供應，主要創造「②空間效用」與「③時間效用」。'
    },
    {
      id: 'ch08-q02',
      chapter: 8,
      number: 2,
      question: '「逆物流」(RL)的服務倉庫，其服務包括下列哪幾項？①回收資源管理；②產品重新製造與維修；③召回不良產品；④棄置的產品',
      options: {
        A: '①②③④ 均是',
        B: '僅①②③',
        C: '僅①②',
        D: '僅②③④'
      },
      answer: 'A',
      explanation: '逆物流服務倉庫涵蓋退貨檢驗、回收資源管理、再製造與維修、不良品召回處理，以及報廢棄置產品之暫存與處置，四項均包含。'
    },
    {
      id: 'ch08-q03',
      chapter: 8,
      number: 3,
      question: '一般而言，保稅儲存適合儲存在下面哪一種倉庫較佳？',
      options: {
        A: '自用倉庫',
        B: '租賃倉庫',
        C: '公共倉庫',
        D: '中轉倉庫'
      },
      answer: 'C',
      explanation: '依課本倉庫型態比較，保稅倉庫多由政府核准並對外提供專業保稅監管儲放服務，通常歸類並適合以「公共倉庫」型態運作。'
    },
    {
      id: 'ch08-q04',
      chapter: 8,
      number: 4,
      question: '配合顧客訂單來從事倉庫之存貨、揀貨、搬運系統等作業的規劃，以構成自動化之管理體系，稱為：',
      options: {
        A: 'TMS',
        B: 'WMS',
        C: 'MIS',
        D: 'AS/RS'
      },
      answer: 'B',
      explanation: 'WMS（Warehouse Management System，倉儲管理系統）整合訂單、儲位、存貨、揀貨與搬運作業規劃，是倉庫自動化與數位化管理的核心系統。'
    },
    {
      id: 'ch08-q05',
      chapter: 8,
      number: 5,
      question: '下列何種系統可協調倉庫儲存空間，以方便供應商進貨；同時安排運輸設備和時程，將商品準時配送給顧客，以提升運輸與倉儲的效率？',
      options: {
        A: 'WMS',
        B: 'TMS',
        C: 'YMS',
        D: 'MIS'
      },
      answer: 'C',
      explanation: 'YMS（Yard Management System，場站／月台管理系統）專門銜接倉庫（WMS）與運輸（TMS），協調廠區貨車進出場、月台排程與裝卸資源。'
    },
    {
      id: 'ch08-q06',
      chapter: 8,
      number: 6,
      question: '當流經倉庫的產品，經常維持高而穩定的需求時，以儲存在下面哪一種倉庫較佳？',
      options: {
        A: '自用倉庫',
        B: '租賃倉庫',
        C: '公共倉庫',
        D: '中轉倉庫'
      },
      answer: 'A',
      explanation: '當貨量高且需求穩定時，建置「自用倉庫」可充分攤提固定投資、獲得最低單位儲存成本與最高控制權。'
    },
    {
      id: 'ch08-q07',
      chapter: 8,
      number: 7,
      question: '貨主要向海關或政府繳稅後，才能將貨物提領出來，通常貨物儲存在下列何種倉庫？',
      options: {
        A: '自用倉庫',
        B: '中轉倉庫',
        C: '保稅倉庫',
        D: '原料倉庫'
      },
      answer: 'C',
      explanation: '「保稅倉庫」（Bonded Warehouse）受海關監管，進口貨物可暫免繳納關稅進儲，待完稅通關後再行提領或直接轉口免稅出口。'
    },
    {
      id: 'ch08-q08',
      chapter: 8,
      number: 8,
      question: '一般而言，倉庫數量越多，下面哪一項成本也會越高？',
      options: {
        A: '運輸成本',
        B: '銷售損失成本',
        C: '包裝成本',
        D: '存貨成本'
      },
      answer: 'D',
      explanation: '倉庫數量增加雖可縮短出貨距離（降低出廠運輸與缺貨銷售損失），但每個據點都須維持安全庫存，導致整體「存貨成本」與倉儲固定成本上升。'
    },
    {
      id: 'ch08-q09',
      chapter: 8,
      number: 9,
      question: '「全通路」(Omni-channel)倉庫，係將所有訂單納入幾個倉庫進行出貨管理？',
      options: {
        A: '同一倉庫',
        B: '二個倉庫',
        C: '三個倉庫',
        D: '多個倉庫'
      },
      answer: 'A',
      explanation: '全通路倉儲整合線上電商與線下門市之庫存池，將不同通路訂單納入「同一倉庫」統一調度與出貨管理，以消除庫存孤島。'
    },
    {
      id: 'ch08-q10',
      chapter: 8,
      number: 10,
      question: 'pick-to-light 是屬於下列何者？',
      options: {
        A: '電子標籤揀貨',
        B: '包裝分揀',
        C: '出貨分揀',
        D: '非自動化揀貨'
      },
      answer: 'A',
      explanation: 'Pick-to-Light（燈號揀貨／電子標籤揀貨系統）是在儲位架上安裝 LED 燈號與數字顯示器，指引揀貨員快速準確完成無紙化揀貨。'
    },
    {
      id: 'ch08-q11',
      chapter: 8,
      number: 11,
      question: '在我國通過《資源循環推動法》修正後，下列何者扮演重要角色？①節約自然資源使用；②減少廢棄物產生；③建立循環型社會；④逆物流服務',
      options: {
        A: '①②③④ 均是',
        B: '僅①②④',
        C: '僅①②',
        D: '僅②③④'
      },
      answer: 'A',
      explanation: '《資源循環推動法》核心目標包含節約自然資源、源頭減廢、建立循環型社會，並高度依賴逆物流服務體系支撐回收再利用。'
    },

    // ==================== 第九章 包裝與搬運（9 題） ====================
    {
      id: 'ch09-q01',
      chapter: 9,
      number: 1,
      question: '資訊指引系統在包裝方面使用下列哪一種技術，使產品能容易辨識與尋找：①無線網路(Wi-Fi)；②無線射頻辨識(RFID)；③燈光指引技術；④ UPC 條碼',
      options: {
        A: '①②③④ 均是',
        B: '僅①②③',
        C: '僅②③',
        D: '僅②④'
      },
      answer: 'A',
      explanation: '現代包裝與倉儲資訊指引系統整合 Wi-Fi 無線傳輸、RFID、燈光指引（Pick/Put-to-light）與 UPC 條碼等技術，全面提升辨識與尋貨效率。'
    },
    {
      id: 'ch09-q02',
      chapter: 9,
      number: 2,
      question: '下面何者為經理人員所重視的包裝，且運送給顧客時，包裝本身即負有自我推銷的責任？',
      options: {
        A: '工業包裝',
        B: '商業包裝',
        C: '裝運包裝',
        D: '永續包裝'
      },
      answer: 'B',
      explanation: '「商業包裝」（消費性包裝／銷售包裝）直接面向終端消費者，重視外觀設計、品牌識別與促銷吸引力，素有「沉默銷售員」之稱。'
    },
    {
      id: 'ch09-q03',
      chapter: 9,
      number: 3,
      question: '包裝外表之通訊功能，主要不包括下列何者？',
      options: {
        A: 'UPC',
        B: 'EPC',
        C: 'RFID',
        D: 'Wi-Fi'
      },
      answer: 'D',
      explanation: '包裝外表的辨識與通訊標示技術主要包括 UPC 條碼、EPC（電子產品碼）與 RFID 標籤；Wi-Fi 為區域網路傳輸協定，非包裝外表標示本身。'
    },
    {
      id: 'ch09-q04',
      chapter: 9,
      number: 4,
      question: '將一件或多件相類似的產品組合成一個較大的單位，加以固定綑繫在一設備上之包裝，下面何者不屬於此類包裝方式？',
      options: {
        A: '單位包裝',
        B: '貨櫃包裝',
        C: '紙棧板包裝',
        D: '卡車包裝'
      },
      answer: 'D',
      explanation: '題幹所述為「單元裝載化（Unitization）」包裝方式，包括單位負荷／棧板包裝、紙棧板（Slip Sheets）包裝與貨櫃包裝等；「卡車」屬於運輸載具而非包裝方式。'
    },
    {
      id: 'ch09-q05',
      chapter: 9,
      number: 5,
      question: '下面何者不屬於搬運之基本原則？',
      options: {
        A: '搬運流程迂迴原則',
        B: '搬運簡化原則',
        C: '使用重力原則',
        D: '立體空間利用原則'
      },
      answer: 'A',
      explanation: '物料搬運講求「直線化、最短路徑」與流程順暢，避免交叉與折返；「搬運流程迂迴」顯然違反搬運效率原則。'
    },
    {
      id: 'ch09-q06',
      chapter: 9,
      number: 6,
      question: '包裝亦被稱為下面何種描述：①無聲廣告；②沉默助手；③沉默守護神；④沉默銷售員',
      options: {
        A: '僅②④',
        B: '僅②③',
        C: '僅②③④',
        D: '①②③④ 均是'
      },
      answer: 'D',
      explanation: '商業包裝兼具保護商品（沉默守護神）、傳達資訊與便利使用（沉默助手）、吸引目光與促成購買（無聲廣告／沉默銷售員）等功能，四者均是。'
    },
    {
      id: 'ch09-q07',
      chapter: 9,
      number: 7,
      question: '物料搬運的原則主要是下列哪一項？',
      options: {
        A: '增加貨物的重量密度(weight density)',
        B: '增加缺貨成本(stockout costs)',
        C: '增加立體可用空間(space)',
        D: '減少運輸時間(transit time)'
      },
      answer: 'C',
      explanation: '物料搬運的核心目標與原則之一是善用垂直高度、提高倉庫與儲區之「立體可用空間」利用率，並減少無效搬運與損耗。'
    },
    {
      id: 'ch09-q08',
      chapter: 9,
      number: 8,
      question: '下面何者不是自主搬運機器人(AMR)之特性？',
      options: {
        A: '可彈性避開障礙物',
        B: '可即時重新規劃路線',
        C: '靈活性差',
        D: '初期投資較高'
      },
      answer: 'C',
      explanation: 'AMR（Autonomous Mobile Robot，自主移動機器人）相較傳統循軌式 AGV，最大優勢在於具備感測與自主導航能力、可動態避障與重新規劃路徑，靈活性極高而非「靈活性差」。'
    },
    {
      id: 'ch09-q09',
      chapter: 9,
      number: 9,
      question: '協助「永續包裝」的作法有哪些？①減少包裝大小及重量；②增加再生材料的使用；③改善包裝及物流效率；④增加碳足跡',
      options: {
        A: '①②③④ 均是',
        B: '僅①②③',
        C: '僅②③',
        D: '僅①②'
      },
      answer: 'B',
      explanation: '永續包裝追求輕量化減材（①）、採用再生／可降解材料（②）及提升裝載物流效率（③），目標是「減少」而非增加碳足跡，故僅 ①②③ 正確。'
    },

    // ==================== 第十章 物流策略規劃與管理（22 題） ====================
    {
      id: 'ch10-q01',
      chapter: 10,
      number: 1,
      question: '明茲伯格(Mintzberg)所謂「策略」的 5P，不包括下列何者？',
      options: {
        A: '計畫',
        B: '戰略',
        C: '定位',
        D: '政策'
      },
      answer: 'D',
      explanation: 'Mintzberg 的策略 5P 為：Plan（計畫）、Ploy（計策／戰略）、Pattern（模式）、Position（定位）、Perspective（觀念／願景），不包括 Policy（政策）。'
    },
    {
      id: 'ch10-q02',
      chapter: 10,
      number: 2,
      question: '麥克·波特(Michael Porter)所提出的一般性競爭策略，不包括下列何者？',
      options: {
        A: '低成本策略',
        B: '差異化策略',
        C: '低價策略',
        D: '集中化策略'
      },
      answer: 'C',
      explanation: 'Michael Porter 三大一般性競爭策略為：成本領導（低成本策略）、差異化策略與集中化策略；「低價策略」不等同於低成本結構優勢，不在此列。'
    },
    {
      id: 'ch10-q03',
      chapter: 10,
      number: 3,
      question: '下面何種生產製造策略，所對應之總製造成本(TCM)為最高？',
      options: {
        A: 'ETO',
        B: 'MTO',
        C: 'ATO',
        D: 'MTS'
      },
      answer: 'A',
      explanation: 'ETO（Engineer-to-Order，接單後設計生產）客製化程度最高、從零開始設計製造且缺乏規模經濟，故其單位總製造成本（TCM）與績效週期均最高。'
    },
    {
      id: 'ch10-q04',
      chapter: 10,
      number: 4,
      question: '依國際貿易理論，不同的國家中，將不同的產品（或零件）交給某一廠商去生產，然後再於某一個國家的工廠組裝起來，具有成本較低的優勢，稱為：',
      options: {
        A: '競爭優勢',
        B: '比較利益',
        C: '絕對利益',
        D: '價格優勢'
      },
      answer: 'B',
      explanation: '國際分工依各國相對生產效率與機會成本差異配置製造環節，藉以降低整體成本，即為李嘉圖提出的「比較利益（Comparative Advantage）」原則。'
    },
    {
      id: 'ch10-q05',
      chapter: 10,
      number: 5,
      question: '冷鏈物流應遵循「3T 原則」，下面何者不包括在內？',
      options: {
        A: 'time',
        B: 'tender',
        C: 'temperature',
        D: 'tolerance'
      },
      answer: 'B',
      explanation: '冷鏈物流品質控管的 3T 原則指：Time（時間）、Temperature（溫度）與 Tolerance（耐藏性／品質容許度），不含 tender。'
    },
    {
      id: 'ch10-q06',
      chapter: 10,
      number: 6,
      question: '將產品由工廠直接送達顧客手中或客戶的商店，不必先存放在工廠倉庫的方式，稱為：',
      options: {
        A: 'QR',
        B: 'POS',
        C: 'DPS',
        D: 'JIT'
      },
      answer: 'C',
      explanation: 'DPS（Direct Plant Shipments，工廠直運）是指產品自製造廠直接運送至顧客或零售點，省略中間倉庫存置與轉運環節。'
    },
    {
      id: 'ch10-q07',
      chapter: 10,
      number: 7,
      question: '產品生產者在不需買主提供產品與技術相關規範下，同時提供產品開發設計與生產組裝，生產符合買主所需的產品，同時在買主所擁有的品牌下行銷之方式，稱為：',
      options: {
        A: 'OEM',
        B: 'ODM',
        C: 'OBM',
        D: 'ETO'
      },
      answer: 'C',
      explanation: '依原書 PDF 題庫標準答案為 (C) OBM。（註：實務管理學上「負責設計與製造並掛買主品牌銷售」一般定義為 ODM，「自有品牌製造」則為 OBM；刷題測驗仍以課本官方標準答案 (C) 計分，考試時請留意授課老師說法。）'
    },
    {
      id: 'ch10-q08',
      chapter: 10,
      number: 8,
      question: '運輸物流企業的社會責任，首先要重視的是下面哪一個層面？',
      options: {
        A: '法律層面',
        B: '經濟層面',
        C: '回饋社會',
        D: '倫理層面'
      },
      answer: 'B',
      explanation: '依 Carroll 企業社會責任金字塔，最底層且最先須達成的責任是「經濟層面」（維持企業獲利與存續），其次依序為法律、倫理與慈善（回饋社會）。'
    },
    {
      id: 'ch10-q09',
      chapter: 10,
      number: 9,
      question: '一般而言，物流的「策略」（或戰略）是著重於下列何者？',
      options: {
        A: '把事情做對',
        B: '做對的事情',
        C: '強調效率',
        D: '重視絕對成本'
      },
      answer: 'B',
      explanation: '「策略（Strategy）」重視方向與效能（Effectiveness），即「做對的事情（Do the right things）」；而「戰術（Tactics）」則側重執行效率，即「把事情做對」。'
    },
    {
      id: 'ch10-q10',
      chapter: 10,
      number: 10,
      question: '冷鏈物流泛指冷藏冷凍類物品在生產、儲藏、運輸、銷售，到消費前的各個環節中始終處於低溫幾度的環境下？',
      options: {
        A: '−18°C',
        B: '−10°C',
        C: '−8°C',
        D: '−5°C'
      },
      answer: 'A',
      explanation: '冷凍冷鏈物流各環節的標準低溫保存基準為 −18°C。'
    },
    {
      id: 'ch10-q11',
      chapter: 10,
      number: 11,
      question: '國內鴻海公司主要是屬於下列哪一種製造生產方式？',
      options: {
        A: 'OEM',
        B: 'ODM',
        C: 'OBM',
        D: 'ETO'
      },
      answer: 'A',
      explanation: '鴻海（富士康）以接受品牌大廠（如 Apple）委託、依其規格大量專業代工製造著稱，典型代表為 OEM（Original Equipment Manufacturing）。'
    },
    {
      id: 'ch10-q12',
      chapter: 10,
      number: 12,
      question: '國內廣達公司主要是屬於下列哪一種製造生產方式？',
      options: {
        A: 'OEM',
        B: 'ODM',
        C: 'OBM',
        D: 'ETO'
      },
      answer: 'B',
      explanation: '廣達電腦為全球主要筆電與伺服器委託設計製造商，同時提供研發設計與製造服務，屬於典型的 ODM（Original Design Manufacturing）。'
    },
    {
      id: 'ch10-q13',
      chapter: 10,
      number: 13,
      question: '物流策略規劃不具有下面哪一種特性？',
      options: {
        A: '未來性',
        B: '持續性',
        C: '獨立性',
        D: '系統性'
      },
      answer: 'C',
      explanation: '物流策略規劃強調與企業整體及供應鏈夥伴協同連動，具備未來性、持續性與系統性，而非孤立運作的「獨立性」。'
    },
    {
      id: 'ch10-q14',
      chapter: 10,
      number: 14,
      question: '國內華碩(ASUS)公司主要是屬於下列哪一種製造生產方式？',
      options: {
        A: 'OEM',
        B: 'ODM',
        C: 'OBM',
        D: 'ETO'
      },
      answer: 'C',
      explanation: '華碩（ASUS）建立自有品牌並經營全球品牌行銷與產品研發，屬於 OBM（Own Branding & Manufacturing，自有品牌經營）。'
    },
    {
      id: 'ch10-q15',
      chapter: 10,
      number: 15,
      question: '企業社會責任首先應重視的層面為何？',
      options: {
        A: '法律',
        B: '經濟',
        C: '倫理',
        D: '博愛'
      },
      answer: 'B',
      explanation: '依企業社會責任四層次（經濟→法律→倫理→博愛／慈善），最基礎且首要重視的是「經濟」層面。'
    },
    {
      id: 'ch10-q16',
      chapter: 10,
      number: 16,
      question: '將產品設計、製造、封裝、測試、銷售等產業鏈環節結合於一身之廠商，稱為：',
      options: {
        A: 'ODM',
        B: 'OBM',
        C: 'ATO',
        D: 'IDC'
      },
      answer: 'D',
      explanation: '依原書題庫標準答案為 (D) IDC。（註：半導體產業中垂直整合設計、製造、封測與銷售的一條龍廠商常簡稱為 IDM，課本此處印作 IDC，請依課本選項記憶。）'
    },
    {
      id: 'ch10-q17',
      chapter: 10,
      number: 17,
      question: '在策略規劃中，本質上反映出「現實」和「期望」間落差的是下列何者？',
      options: {
        A: '願景',
        B: '使命',
        C: '目標',
        D: '價值'
      },
      answer: 'C',
      explanation: '「目標（Objectives / Goals）」用來具體量化組織現狀（現實）與未來期望狀態之間的落差，作為策略執行的衡量基準。'
    },
    {
      id: 'ch10-q18',
      chapter: 10,
      number: 18,
      question: '下列何者不是使用「第三方物流」業者之優點？',
      options: {
        A: '可減少廠商之倉儲及貨物存置成本',
        B: '可使廠商獲得專業化運輸與倉儲服務',
        C: '可提升廠商對物流的控制能力',
        D: '可使廠商致力於核心事業的經營'
      },
      answer: 'C',
      explanation: '採用第三方物流（3PL）委外服務會讓企業交出部分直接作業權，因此通常會降低（而非提升）廠商對物流細節的控制能力。'
    },
    {
      id: 'ch10-q19',
      chapter: 10,
      number: 19,
      question: '一般供應鏈上之託運人(shipper)或收貨人(receiver)是屬於：',
      options: {
        A: '第三方物流',
        B: '第四方物流',
        C: '第二方物流',
        D: '第一方物流'
      },
      answer: 'D',
      explanation: '供應鏈中擁有貨物之託運人或收貨人屬於「第一方物流（1PL）」。'
    },
    {
      id: 'ch10-q20',
      chapter: 10,
      number: 20,
      question: '一般運送貨物之運輸業者，如航空公司、海運業者是屬於：',
      options: {
        A: '第三方物流',
        B: '第四方物流',
        C: '第一方物流',
        D: '第二方物流'
      },
      answer: 'D',
      explanation: '擁有運輸載具並提供點對點運輸服務的航空公司、海運業者等屬於「第二方物流（2PL）」。'
    },
    {
      id: 'ch10-q21',
      chapter: 10,
      number: 21,
      question: '目前國內外企業與 3PL 廠商合作的項目，主要包括下列哪些物流委外服務？①運輸管理；②倉儲管理；③資訊管理；④財務管理',
      options: {
        A: '①②③④ 均是',
        B: '僅①②③',
        C: '僅①②④',
        D: '僅①②'
      },
      answer: 'A',
      explanation: '現代第三方物流（3PL）委外項目已由傳統運輸與倉儲管理，進一步延伸至資訊管理（如 EDI/WMS/追蹤）與財務管理（如運費稽核、代收貨款、保險理賠），四項均含括。'
    },
    {
      id: 'ch10-q22',
      chapter: 10,
      number: 22,
      question: '專門提供專業供應鏈物流系統優化、利用大宗貨物的籌碼，談判降低物流服務費率，以及針對供應鏈實務性物流人才進行培訓之業者，稱為：',
      options: {
        A: '第二方物流',
        B: '第三方物流',
        C: '第四方物流',
        D: '第五方物流'
      },
      answer: 'D',
      explanation: '第五方物流（5PL）整合大宗貨量議價、供應鏈系統優化與實務性專業人才培訓等高層次服務。'
    },

    // ==================== 第十一章 全球物流管理（14 題） ====================
    {
      id: 'ch11-q01',
      chapter: 11,
      number: 1,
      question: '下面何者能提供先進的 IT 服務、策略建議和「塔台」(control tower)視野的供應鏈全方位服務？',
      options: {
        A: '2PL',
        B: '3PL',
        C: '4PL',
        D: '5PL'
      },
      answer: 'C',
      explanation: '第四方物流（4PL）扮演供應鏈整合者角色，不必然擁有實體資產，而是透過先進 IT、顧問策略與「控制塔台（Control Tower）」全局視野統籌多個 3PL 提供全方位方案。'
    },
    {
      id: 'ch11-q02',
      chapter: 11,
      number: 2,
      question: '若公司的全球整合需求高，當地顧客回應較低，僅設一個總部來協調全球的營運作業，則可採用下面哪一種策略？',
      options: {
        A: '無國際策略',
        B: '多元國內策略',
        C: '全球策略',
        D: '跨國策略'
      },
      answer: 'C',
      explanation: '在「全球整合需求 vs. 當地回應需求」矩陣中：「高全球整合、低當地回應」採中央集權標準化運作，屬於「全球策略（Global Strategy）」。'
    },
    {
      id: 'ch11-q03',
      chapter: 11,
      number: 3,
      question: '公司的全球整合需求高，且當地顧客回應高，則可採用下面哪一種策略？',
      options: {
        A: '無國際策略',
        B: '多元國內策略',
        C: '全球策略',
        D: '跨國策略'
      },
      answer: 'D',
      explanation: '當「全球整合需求高」且「當地顧客回應需求也高」時，需兼顧全球規模效益與在地化彈性，稱為「跨國策略（Transnational Strategy）」。'
    },
    {
      id: 'ch11-q04',
      chapter: 11,
      number: 4,
      question: '下列何者不是採用「跨國策略」之全球品牌的公司？',
      options: {
        A: '可口可樂(Coca-Cola)',
        B: '嬌生公司(Johnson & Johnson)',
        C: '瑞典奇異公司(ABB)',
        D: '台積電(Tsmc)'
      },
      answer: 'D',
      explanation: '可口可樂、嬌生與 ABB 均屬兼顧全球整合與在地客製的跨國策略代表；台積電（TSMC）為高度集中研發與標準化高階晶圓代工模式，不屬此類跨國消費/在地化品牌策略。'
    },
    {
      id: 'ch11-q05',
      chapter: 11,
      number: 5,
      question: '全球物流管理為適應不同的競爭環境，其營運方式不包括下面哪一種整合？',
      options: {
        A: '資訊整合',
        B: '地理整合',
        C: '功能整合',
        D: '部門整合'
      },
      answer: 'A',
      explanation: '依課本全球物流營運整合分類架構，包含地理整合、功能整合與部門（跨部門）整合，原書標準答案為 (A) 資訊整合。'
    },
    {
      id: 'ch11-q06',
      chapter: 11,
      number: 6,
      question: '運輸業或承攬業將國外承攬之轉口貨物（如電商貨物），進儲機場航空貨運站管制區內之轉口專用倉，經過海關安檢後，加掛郵袋吊牌（標籤）後出口之通關作業方式，可稱之為：',
      options: {
        A: '第三方物流',
        B: '第四方物流',
        C: '貨轉郵袋',
        D: '複合運輸'
      },
      answer: 'C',
      explanation: '將國外轉口貨物進儲機場轉口專倉、安檢後加掛郵袋吊牌再以郵件形式轉運出口之通關模式，稱為「貨轉郵袋」。'
    },
    {
      id: 'ch11-q07',
      chapter: 11,
      number: 7,
      question: '政府設置的「自由貿易港區」，不包括下列哪一個港區？',
      options: {
        A: '高雄港',
        B: '蘇澳港',
        C: '台北港',
        D: '桃園國際機場'
      },
      answer: 'B',
      explanation: '我國「六海一空」自由貿易港區為：基隆港、台北港、台中港、安平港、高雄港、蘇澳港（註：課本所指早期或特定列舉不含蘇澳港，原書標準答案明確標示為 (B) 蘇澳港，請依課本標準記憶）。'
    },
    {
      id: 'ch11-q08',
      chapter: 11,
      number: 8,
      question: '全球物流組織不包括下列何者？',
      options: {
        A: '報關行',
        B: '無船公共運送業者',
        C: '國際貨運承攬業者',
        D: '第五方物流'
      },
      answer: 'D',
      explanation: '實務上常見之全球物流中介與執行組織包括報關行、無船公共運送人（NVOCC）及國際貨運承攬業者等，不含「第五方物流」。'
    },
    {
      id: 'ch11-q09',
      chapter: 11,
      number: 9,
      question: '「自由貿易區」中的「自由」，不包括下列哪一項：',
      options: {
        A: '人員進出自由',
        B: '貨物進出自由',
        C: '保稅',
        D: '車輛進出自由，不須檢查'
      },
      answer: 'D',
      explanation: '自由貿易區雖享有境內關外、保稅、貨物與商務人員便捷進出等優惠，但仍屬海關管制區，車輛與貨物進出仍須受門哨與安全查核，絕非「不須檢查」。'
    },
    {
      id: 'ch11-q10',
      chapter: 11,
      number: 10,
      question: '本身沒有船舶，而向一些進出口廠商蒐集不滿整櫃的貨物，予以匯集成整櫃後，再委託船公司運送貨物的物流組織，稱為：',
      options: {
        A: '第三方物流',
        B: '國際貨運承攬業',
        C: '無船公共運輸業者',
        D: '出口貿易公司'
      },
      answer: 'C',
      explanation: '無船公共運輸業者（NVOCC, Non-Vessel Operating Common Carrier）自身不擁有船舶，專門承攬散貨（LCL）拼櫃為整櫃（FCL）後向船公司訂艙，並可簽發自身提單。'
    },
    {
      id: 'ch11-q11',
      chapter: 11,
      number: 11,
      question: '為響應綠色環保及節能減碳，下面哪一個國際組織開始積極推動「國際航空電子貨運」(e-Freight)計畫？',
      options: {
        A: 'ICAO',
        B: 'IATA',
        C: 'FAA',
        D: 'EASA'
      },
      answer: 'B',
      explanation: 'IATA（國際航空運輸協會）積極推動 e-Freight 與電子提單（e-AWB）計畫，以無紙化作業降低航空貨運碳排並提升通關效率。'
    },
    {
      id: 'ch11-q12',
      chapter: 11,
      number: 12,
      question: '在 2021 年由於新冠病毒蔓延以及長榮「長賜號」擱淺在蘇伊士運河之事件，使物流管理專家思考下面哪一個主要課題？',
      options: {
        A: '航運油價',
        B: '過度全球化',
        C: '新冷戰',
        D: '追究責任'
      },
      answer: 'B',
      explanation: '疫情斷鏈與長賜號堵塞蘇伊士運河凸顯長鏈供應網絡的脆弱性，促使全球企業反思「過度全球化」風險，轉向區域化、短鏈化與韌性供應鏈布局。'
    },
    {
      id: 'ch11-q13',
      chapter: 11,
      number: 13,
      question: '全球物流和國內地區性物流之主要差異，並不是下列哪一項？',
      options: {
        A: '距離較長',
        B: '文件複雜',
        C: '經濟規模',
        D: '多樣化'
      },
      answer: 'C',
      explanation: '全球物流相較國內物流的核心差異（4D 特徵等）包含距離較長（Distance）、文件繁複（Documents）、文化／法規多樣化（Diversity）及需求不確定性，並非「經濟規模」。'
    },
    {
      id: 'ch11-q14',
      chapter: 11,
      number: 14,
      question: '請問 UPS 或 FedEx 是屬於下列哪個運送人？',
      options: {
        A: '1PL',
        B: '2PL',
        C: '3PL',
        D: '4PL'
      },
      answer: 'C',
      explanation: 'UPS、FedEx、DHL 等整合型快遞與合約物流巨頭，提供涵蓋運輸、倉儲、報關、配送與供應鏈加值服務，屬於典型的第三方物流（3PL）業者。'
    },

    // ==================== 第十二章 供應鏈管理策略（12 題） ====================
    {
      id: 'ch12-q01',
      chapter: 12,
      number: 1,
      question: '在 CPFR 模式中，每項產品的預測數量，係以下面何種為單位，來代表商品的「身分證」（如品牌、顏色、尺寸等），方便管理進貨、銷售和庫存？',
      options: {
        A: 'SKU',
        B: 'ECR',
        C: 'DPS',
        D: 'VMI'
      },
      answer: 'A',
      explanation: 'SKU（Stock Keeping Unit，存貨單位／最小庫存單位）細分至特定品牌、款式、顏色與尺寸，猶如每項商品的身分證，方便精準預測與庫存管理。'
    },
    {
      id: 'ch12-q02',
      chapter: 12,
      number: 2,
      question: '美國 1993 年修正的法令規定，企業或廠商只要沒有下列的情事，鼓勵美國企業間透過合作發展和生產，並不違反「反托拉斯法案」？',
      options: {
        A: '會議協商',
        B: '價格勾結',
        C: '科技分享',
        D: '資訊合作'
      },
      answer: 'B',
      explanation: '美國 1993 年《國家合作研究與生產法案》放寬企業間研發與生產合作限制，前提是不得涉及「價格勾結（Price Fixing）」等壟斷行為。'
    },
    {
      id: 'ch12-q03',
      chapter: 12,
      number: 3,
      question: '在供應鏈合作項目中，除「物流」之外，然尚須考慮到其與「資訊流」、「金流」與「商流」等的互動，以及主要下列哪一項的關係管理？',
      options: {
        A: '與領導的關係管理',
        B: '與顧客的關係管理',
        C: '與部屬的關係管理',
        D: '與利害關係人的關係管理'
      },
      answer: 'B',
      explanation: '供應鏈合作以終端需求為核心，除了整合四流互動外，最關鍵的是「與顧客的關係管理（CRM）」以持續創造顧客價值。'
    },
    {
      id: 'ch12-q04',
      chapter: 12,
      number: 4,
      question: '供應鏈夥伴關係須符合 9I 的準則，下面何者不是成功夥伴關係的條件？',
      options: {
        A: 'importance',
        B: 'integrity',
        C: 'independence',
        D: 'impartial'
      },
      answer: 'C',
      explanation: '成功夥伴關係強調「相互依存（Interdependence）」而非各行其是的「獨立（Independence）」，故 (C) 不是 9I 準則條件。'
    },
    {
      id: 'ch12-q05',
      chapter: 12,
      number: 5,
      question: '學者 Christopher (2004)認為企業欲採行供應鏈管理來增加其競爭力，需靠下列何種卓越能力，來提升競爭優勢？',
      options: {
        A: '卓越價格與卓越物流',
        B: '卓越行銷與卓越金流',
        C: '卓越產品與卓越流程',
        D: '卓越領導與卓越員工'
      },
      answer: 'C',
      explanation: 'Christopher (2004) 提出著名公式：企業競爭優勢 = 產品之卓越（Product Excellence）× 流程之卓越（Process Excellence）。'
    },
    {
      id: 'ch12-q06',
      chapter: 12,
      number: 6,
      question: '美國沃爾瑪藉著網際網路的技術，推動何種商業模式，把供應商、製造商、配銷商與零售商當作夥伴，使零售商和供應商的存貨降低，同時增加其銷售量？',
      options: {
        A: 'VMI',
        B: 'ECR',
        C: 'QR',
        D: 'CPFR'
      },
      answer: 'D',
      explanation: '沃爾瑪結合網際網路推動 CPFR（協同規劃、預測與補貨），讓供應鏈各層夥伴共同制定銷售與補貨計畫，同步降低庫存並提升營收。'
    },
    {
      id: 'ch12-q07',
      chapter: 12,
      number: 7,
      question: '企業欲滿足顧客的需求，讓顧客可以容易地找到企業的產品，並方便購買產品，通常是與下列何者有關？',
      options: {
        A: '購買價格',
        B: '顧客步行距離',
        C: '顧客路徑',
        D: '顧客偏好'
      },
      answer: 'C',
      explanation: '「顧客路徑（Customer Access）」指顧客接觸、取得與購買企業產品或服務的便利程度，是創造顧客價值的重要構面。'
    },
    {
      id: 'ch12-q08',
      chapter: 12,
      number: 8,
      question: '零售商沃爾瑪串連供應鏈的整體功能，使供應鏈的鏈結能夠提供低成本的商品，以「薄利多銷」之低價競爭來獲取市場優勢，稱為：',
      options: {
        A: '每日低價',
        B: '重新包裝行銷',
        C: '為顧客管理庫存',
        D: '提供免費搬運服務'
      },
      answer: 'A',
      explanation: '沃爾瑪最具代表性的定價與供應鏈策略即為「每日低價（EDLP, Everyday Low Price）」，藉由高效率供應鏈壓低成本並消除促銷價格波動。'
    },
    {
      id: 'ch12-q09',
      chapter: 12,
      number: 9,
      question: '合作規劃、預測及補貨(CPFR)不包括下列哪一個流程？',
      options: {
        A: '策略及規劃',
        B: '需求及供給管理',
        C: '分析',
        D: '回饋追究責任'
      },
      answer: 'D',
      explanation: 'CPFR 四大核心流程為：策略及規劃、需求及供給管理、執行（Execution）與分析（Analysis）；強調互信協同而非「回饋追究責任」。'
    },
    {
      id: 'ch12-q10',
      chapter: 12,
      number: 10,
      question: '綠色供應鏈的內容涉及到供應鏈的各個環節，其主要內容包括下列哪些？①綠色採購；②綠色設計；③綠色生產；④綠色物流；⑤綠色行銷；⑥綠色消費與回收',
      options: {
        A: '①②③④⑤⑥ 均是',
        B: '僅①④⑤⑥',
        C: '僅①②③④⑥',
        D: '僅①③④⑤⑥'
      },
      answer: 'A',
      explanation: '綠色供應鏈貫穿產品全生命週期，從源頭綠色設計與採購、綠色生產、綠色物流、綠色行銷，一直到終端綠色消費與回收再利用，六項均包含。'
    },
    {
      id: 'ch12-q11',
      chapter: 12,
      number: 11,
      question: '學者 Christopher (2004)提出「3C」，來說明如何提升企業的競爭優勢，下面何者不是其所說的 3C？',
      options: {
        A: 'Command',
        B: 'Company',
        C: 'Customer',
        D: 'Competitor'
      },
      answer: 'A',
      explanation: 'Christopher (2004) 競爭優勢三角模型的 3C 為：Company（公司）、Customer（顧客）與 Competitor（競爭者），不包括 Command。'
    },
    {
      id: 'ch12-q12',
      chapter: 12,
      number: 12,
      question: '供應鏈生態系(supply chain ecosystem)，其主要包括下列哪些？①結合上游供應商；②各組織獨立應付外來變化；③加入下游企業之網路；④供應鏈跨組織合作',
      options: {
        A: '①②③④ 均是',
        B: '僅①③④',
        C: '僅①③',
        D: '僅②③④'
      },
      answer: 'B',
      explanation: '供應鏈生態系強調串聯上游供應商（①）、納入下游企業網路（③）並透過跨組織協同合作（④）共同因應外部環境變化，而非「②各組織獨立應付」。'
    },
    // ==================== 第十三章 物流與供應鏈管理之整合（15 題） ====================
    {
      id: 'ch13-q01', chapter: 13, number: 1,
      question: '下列何者不是台積電所提出之企業經營的核心價值ICIC？',
      options: { A: 'integrity', B: 'commitment', C: 'independence', D: 'customer trust' },
      answer: 'C',
      explanation: 'ICIC 的核心價值包含 Integrity、Commitment、Innovation 與 Customer Trust；Independence 不在其中。'
    },
    {
      id: 'ch13-q02', chapter: 13, number: 2,
      question: '供應鏈整合成敗最重要的關鍵因素，在於下面彼此互動的何種因素？',
      options: { A: '溝通', B: '利益', C: '信任', D: '先進科技' },
      answer: 'C',
      explanation: '供應鏈成員彼此信任，才能分享資訊、承擔風險並持續合作，是整合成敗的關鍵。'
    },
    {
      id: 'ch13-q03', chapter: 13, number: 3,
      question: '企業欲成功建立供應鏈管理系統，必須依循一嚴謹的方法與步驟，SCOR 則提供建立供應鏈管理的方法與步驟，一般而言SCOR 程序的範疇，不包括下列哪一項？',
      options: { A: '規劃', B: '搜尋', C: '行銷', D: '配送' },
      answer: 'C',
      explanation: 'SCOR 的主要流程包含規劃、採購、製造、配送及退貨；行銷不是 SCOR 流程範疇。'
    },
    {
      id: 'ch13-q04', chapter: 13, number: 4,
      question: '為評估SCOR 績效，美國供應鏈協會(Supply Chain Council, 2007)建議之評量尺度，不包括下列哪一項？',
      options: { A: 'reliability', B: 'responsiveness', C: 'flexibility', D: 'effectiveness' },
      answer: 'D',
      explanation: '題目採用的 SCOR 評量尺度包括 reliability、responsiveness、flexibility、cost 與 asset management；effectiveness 不在此列。'
    },
    {
      id: 'ch13-q05', chapter: 13, number: 5,
      question: '導致物流供應鏈發生「長鞭效應」的原因有下列哪些因素？➀市場需求資訊的扭曲；➁前置時間太長；➂高度變異的訂單波動；➃價格的變動',
      options: { A: '僅➀➁', B: '僅➁➂', C: '僅➀➂➃', D: '➀➁➂➃均是' },
      answer: 'D',
      explanation: '需求訊息扭曲、較長前置時間、訂單波動及價格變動都可能放大上游需求變異，形成長鞭效應。'
    },
    {
      id: 'ch13-q06', chapter: 13, number: 6,
      question: '星巴克(Starbucks)在交通繁忙且顧客需求極高的地區服務，應採用何種服務方式為最佳？',
      options: { A: '僅使用引發式流程，依顧客實際需求再準備餐點', B: '僅採用推動式流程，事先預測部分餐點的需求，預先準備適當的食物', C: '採用推動式／引發式混合供應鏈之方式', D: '採用接單後生產(BTO)之服務方式' },
      answer: 'C',
      explanation: '混合流程可先以預測準備需求較穩定的部分，再依顧客實際訂單完成其餘作業，兼顧速度與需求變化。'
    },
    {
      id: 'ch13-q07', chapter: 13, number: 7,
      question: '下面何者是推動式供應鏈的特性？',
      options: { A: '成本最小化', B: '服務水準最大化', C: '前置時間短', D: '履行訂單' },
      answer: 'A',
      explanation: '推動式供應鏈依預測安排生產與補貨，著重透過規模與計畫降低成本。'
    },
    {
      id: 'ch13-q08', chapter: 13, number: 8,
      question: '下面何者是引發式供應鏈的特性？',
      options: { A: '成本最小化', B: '服務水準最大化', C: '前置時間長', D: '需求規劃' },
      answer: 'B',
      explanation: '引發式流程由實際需求觸發，較能依顧客需求調整並提升服務水準。'
    },
    {
      id: 'ch13-q09', chapter: 13, number: 9,
      question: '在供應鏈當中，下列哪一類商品比較適合推動式的策略？',
      options: { A: '食品雜貨', B: '書籍', C: '汽車業', D: '電腦' },
      answer: 'A',
      explanation: '食品雜貨需求相對穩定且週轉快，較適合依需求預測規劃供應的推動式策略。'
    },
    {
      id: 'ch13-q10', chapter: 13, number: 10,
      question: '在供應鏈當中，下列哪一類商品比較適合引發式的策略？',
      options: { A: '食品雜貨', B: '書籍', C: '汽車業', D: '電腦' },
      answer: 'D',
      explanation: '電腦產品需求與規格變化較快，依實際訂單啟動部分供應活動可降低預測錯誤與過時存貨。'
    },
    {
      id: 'ch13-q11', chapter: 13, number: 11,
      question: '在供應鏈當中，下列哪一類商品比較適合推動式／引發式混合供應鏈的策略？',
      options: { A: '食品雜貨', B: '書籍', C: '傢俱業', D: '電腦' },
      answer: 'C',
      explanation: '家具可先依預測備置共用材料或半成品，再由實際訂單決定款式與後續作業，適合推動與引發混合。'
    },
    {
      id: 'ch13-q12', chapter: 13, number: 12,
      question: '產品的訂價與存貨管理是屬於供應鏈作業參考模式(SCOR)的哪一個步驟？',
      options: { A: '規劃', B: '搜尋', C: '製造', D: '配送' },
      answer: 'A',
      explanation: 'SCOR 的規劃流程涵蓋供需平衡與相關資源、存貨安排；本題依 PDF 答案將產品訂價與存貨管理歸在規劃。'
    },
    {
      id: 'ch13-q13', chapter: 13, number: 13,
      question: '回收產品流程是屬於供應鏈作業參考模式(SCOR)的哪一個步驟？',
      options: { A: '規劃', B: '搜尋', C: '製造', D: '配送' },
      answer: 'D',
      explanation: 'SCOR 將退貨與逆向物流活動納入配送流程範疇，因此回收產品流程選配送。'
    },
    {
      id: 'ch13-q14', chapter: 13, number: 14,
      question: '客戶信用及公司收款，以及管理信用風險是屬於供應鏈作業參考模式(SCOR)的哪一個步驟？',
      options: { A: '規劃', B: '搜尋', C: '製造', D: '配送' },
      answer: 'B',
      explanation: '本題依 PDF 答案將客戶信用、收款與信用風險管理歸於「搜尋」選項；原題選項未列出通常更直接的財務管理流程名稱。'
    },
    {
      id: 'ch13-q15', chapter: 13, number: 15,
      question: '產品設計和設備管理是屬於供應鏈作業參考模式(SCOR)的哪一個步驟？',
      options: { A: '規劃', B: '搜尋', C: '製造', D: '配送' },
      answer: 'C',
      explanation: 'SCOR 製造流程涉及產品與生產設備相關作業；依題目所列選項，產品設計和設備管理選製造。'
    },
    // ==================== 第十四章 供應鏈跨組織合作與管理（10 題） ====================
    {
      id: 'ch14-q01', chapter: 14, number: 1,
      question: '供應鏈跨組織合作型態，不包括下列哪一種方式？',
      options: { A: '垂直合作', B: '水平合作', C: '勾結合作', D: '全面合作' },
      answer: 'C',
      explanation: '垂直、水平與全面合作是供應鏈跨組織合作型態；「勾結合作」不是此分類中的合作方式。'
    },
    {
      id: 'ch14-q02', chapter: 14, number: 2,
      question: '沃爾瑪公司所採用的「合作規劃、預測及補貨」(CPFR)之商業模式，是屬於下列哪一種合作方式？',
      options: { A: '垂直合作', B: '水平合作', C: '聯盟合作', D: '全面合作' },
      answer: 'A',
      explanation: '零售商與供應商在供應鏈上下游共同規劃、預測及補貨，屬於垂直合作。'
    },
    {
      id: 'ch14-q03', chapter: 14, number: 3,
      question: '合作的每一成員，皆有「風險共擔」、「有利同享」、「患難與共」之「生命共同體」的體認，是屬於下列哪一種合作方式？',
      options: { A: '垂直合作', B: '水平合作', C: '聯盟合作', D: '全面合作' },
      answer: 'D',
      explanation: '全面合作強調夥伴成員形成共同體，共同承擔風險並分享合作利益。'
    },
    {
      id: 'ch14-q04', chapter: 14, number: 4,
      question: '公司採合資或聯盟型態的合作形式，係屬於下列哪一種跨組織的合作結構？',
      options: { A: '非正式的合作', B: '非正式跨組織的網路結構', C: '正式跨組織的網路結構', D: '正式的合作' },
      answer: 'C',
      explanation: '合資或聯盟以正式跨組織網路安排成員間的合作關係。'
    },
    {
      id: 'ch14-q05', chapter: 14, number: 5,
      question: '零售商為了減少店內的存貨囤積，通常不會準備太多的貨品，若適逢市場發生重大需求量的增加，才會緊急向供應商下訂單，此稱為：',
      options: { A: 'CR', B: 'QR', C: 'POS', D: 'ECR' },
      answer: 'A',
      explanation: 'CR（Continuous Replenishment，連續補貨）依需求資訊持續補貨，協助零售端降低囤貨。'
    },
    {
      id: 'ch14-q06', chapter: 14, number: 6,
      question: '交易成本通常不應包括下列哪一項成本？',
      options: { A: '搜尋成本', B: '談判成本', C: '契約成本', D: '回扣成本' },
      answer: 'D',
      explanation: '搜尋、談判及契約成本屬於交易成本；回扣成本不是通常列舉的交易成本類型。'
    },
    {
      id: 'ch14-q07', chapter: 14, number: 7,
      question: '學者對跨組織合作的理論，不包括下列何者？',
      options: { A: '資源互賴理論', B: '交易成本理論', C: '機會成本理論', D: '網路組織理論' },
      answer: 'C',
      explanation: '常見解釋包含資源互賴、交易成本與網路組織理論；機會成本理論不在此列。'
    },
    {
      id: 'ch14-q08', chapter: 14, number: 8,
      question: '企業進行跨組織合作可能發生的風險，不包括下面哪一項？',
      options: { A: '責任分擔', B: '研發技術', C: '全面合作', D: '機密洩漏' },
      answer: 'C',
      explanation: '全面合作是合作型態；責任分擔、研發技術與機密洩漏則可能涉及合作風險。'
    },
    {
      id: 'ch14-q09', chapter: 14, number: 9,
      question: '為了要預防無效率的合作夥伴或供應商，可採取下列何種作法？',
      options: { A: '提高價格', B: '合約定期更換', C: '訴諸法律', D: '採取重罰策略' },
      answer: 'B',
      explanation: '定期檢視並更換合約可重新評估合作績效，預防持續與低效率夥伴合作。'
    },
    {
      id: 'ch14-q10', chapter: 14, number: 10,
      question: '由供應商、配銷商及零售商之間，彼此從事聯合產品設計、物流共同化等，是屬於哪一種合作方式？',
      options: { A: '垂直合作', B: '水平合作', C: '全面合作', D: '勾結合作' },
      answer: 'B',
      explanation: 'PDF 標準答案列為水平合作（B）。題幹列出的供應商、配銷商與零售商通常位於供應鏈不同層級，依此描述也可能被理解為垂直合作；保留原 PDF 答案供對照。'
    }
  ];

  const QUESTION_BANK = {
    meta: {
      title: '物流與供應鏈系統設計 題庫系統',
      source: '張有恆《現代物流管理》6 版（華泰文化）',
      totalChapters: CHAPTERS.length,
      totalQuestions: QUESTIONS.length
    },
    chapters: CHAPTERS,
    questions: QUESTIONS
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = QUESTION_BANK;
  } else {
    root.QUESTION_BANK = QUESTION_BANK;
  }
})(typeof window !== 'undefined' ? window : globalThis);
