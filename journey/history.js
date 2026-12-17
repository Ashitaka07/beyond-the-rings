const londonResults = "https://www.olympedia.org/results/328079";
const tokyoResults = "https://www.allabouttabletennis.com/2020-olympic-games-mens-singles-results.html";
const posterSource = "https://library.olympics.com/digitalCollection/DigitalCollectionAttachmentDownloadHandler.ashx?documentId=735245&parentDocumentId=161836&skipCopyright=true&skipWatermark=true";
const rulesSource = "https://db.ittf.com/sites/default/files/public/2025-02/2025_ITTF_Statutes_clean_version.pdf#page=42";
const ticketSource = "https://collectionolympique.org/en/memorabilia-collection-2/summer-olympic-tickets";
const editions = {
  london: {
    title: "伦敦 2012", venue: "ExCeL 展览中心", source: londonResults,
    players: [["张继科","CHN",.78],["奥恰洛夫","GER",.57],["王皓","CHN",.72],["庄智渊","TPE",.54]],
    ranks: [0,2,1,3],
    ticketDir: "2012-summer-london",
    tickets: [["0142-8281e78b.jpg","开幕式"],["0143-9f231262.jpg","游泳 · 水上运动中心"],["0146-3f7ee19b.jpg","闭幕式"]],
    poster: ["2012-london-official.jpg","Rachel Whiteread",68],
    quiz: [
      ["伦敦 2012 的乒乓球男单在哪里举行？",["温布尔登","ExCeL 展览中心","温布利球场"],1,"乒乓球男单在 ExCeL 展览中心举行。",londonResults],
      ["伦敦 2012 乒乓球男单冠军是谁？",["王皓","奥恰洛夫","张继科"],2,"张继科在决赛以 4 比 1 战胜王皓。",londonResults],
      ["伦敦 2012 的开幕式在哪里举行？",["奥林匹克体育场","水上运动中心","ExCeL"],0,"开幕式在奥林匹克公园的奥林匹克体育场举行。","https://library.olympics.com/digitalCollection/DigitalCollectionAttachmentDownloadHandler.ashx?documentId=158773&parentDocumentId=71295&skipCopyright=true&skipWatermark=true#page=62"]
    ]
  },
  tokyo: {
    title: "东京 2020", venue: "东京体育馆", source: tokyoResults,
    players: [["马龙","CHN",.84],["奥恰洛夫","GER",.62],["樊振东","CHN",.81],["林昀儒","TPE",.61]],
    ranks: [0,2,1,3],
    ticketDir: "2020-summer-tokyo",
    tickets: [["0151-1ad6fb8e.jpg","开幕式票样"],["0152-cfbb936c.jpg","竞技体操票样"],["0154-ed3cea12.jpg","闭幕式票样"]],
    poster: ["2020-tokyo-archive.jpg","野老朝雄 Asao Tokolo",73],
    quiz: [
      ["东京 2020 奥运会实际在哪一年举行？",["2020 年","2021 年","2022 年"],1,"奥运会因疫情延期至 2021 年举行，沿用「东京 2020」名称。","https://library.olympics.com/network/digitalCollection/DigitalCollectionAttachmentDownloadHandler.ashx?documentId=2874881&parentDocumentId=2874880&skipCopyright=true&skipWatermark=true#page=2"],
      ["东京 2020 乒乓球男单冠军是谁？",["马龙","樊振东","林昀儒"],0,"马龙在决赛以 4 比 2 战胜樊振东。",tokyoResults],
      ["东京 2020 乒乓球男单铜牌归谁？",["林昀儒","樊振东","奥恰洛夫"],2,"奥恰洛夫在铜牌赛以 4 比 3 战胜林昀儒。",tokyoResults]
    ]
  }
};

