let currentLang = "zh";
let currentPage = 0;
const totalPages = 6;
let mapInitialized = false;
let esriMap, vehicleMarker, backToPortLine;
let autoDriveTimer = null;

// ==================== 1. 全站中英雙語翻譯字典 ====================
const i18nDict = {
  zh: {
    nav_0: "COVER 封面",
    nav_1: "01 航程與花蓮魅力",
    nav_2: "02 實景路線與聲景",
    nav_3: "03 國際視角：文化・安心・茶席",
    nav_4: "04 禮遇定價與 VIP 預訂",
    nav_5: "05 商業策略與預訂名單",
    btn_media: "⚙ 換圖/影片",
    cover_title: "花蓮・山海之宴<br><span style='font-size: 2.1rem; font-style: italic; font-weight: 600;'>Feast of Mountains & Sea</span>",
    cover_deck: "專為璽寶安可號（Seabourn Encore）六星級超奢華郵輪貴賓打造。限額 12～16 人精緻小團，結合太平洋海洋探索、阿美族部落私廚料理與百年松林茶席，帶您走進只為少數人敞開的花蓮真實生活。",
    cov_m1_l: "靠泊日期與時間",
    cov_m2_l: "岸上行程時間",
    cov_m3_l: "專屬小團規格",
    cov_m3_v: "12–16 人 · 全程零購物",
    cov_cta1: "翻開特刊第一頁 · 探索航程 ➔",
    cov_cta2: "前往預約 VIP 席位",
    audio_ocean_label: "七星潭太平洋海浪拍打礫石聲景（點擊聆聽）",
    voy_title: "璽寶安可號 31 天跨國航程全覽：從東京到新加坡，第 14 天遇見花蓮",
    voy_desc: "本航次自日本東京啟航，一路南下串聯東北亞繁華都會與東南亞熱帶海灣。在連續造訪大阪、釜山、首爾、上海等世界級大都會後，<strong>第 14 天（2027/12/03）靠泊花蓮港</strong>，成為整趟長航程中最適合放慢步調、走入太平洋山海與原住民部落生活的靜謐轉折。",
    voy_leg1_h: "DAYS 01 – 12 · 東北亞都會巡禮",
    voy_d1: "<strong>Day 01 (11/20)</strong> 東京 Tokyo（19:00 啟航）",
    voy_d3: "<strong>Day 03 (11/22)</strong> 大阪 Osaka（07:00–21:00）",
    voy_d4: "<strong>Day 04 (11/23)</strong> 關門海峽巡航 Kanmon Straits",
    voy_d5: "<strong>Day 05 (11/24)</strong> 釜山 Busan（08:00–18:00）",
    voy_d7: "<strong>Day 07–08 (11/26–27)</strong> 仁川 / 首爾過夜（離港 16:00）",
    voy_d10: "<strong>Day 10–11 (11/29–30)</strong> 上海寶山過夜（離港 17:00）",
    voy_leg2_h: "DAYS 13 – 17 · 黑潮海島與台灣雙港",
    voy_d13: "<strong>Day 13 (12/02)</strong> 宮古島 Miyakojima（07:00–16:00）",
    voy_d14: "<strong>★ Day 14 (12/03) 花蓮 Hualien（08:00–18:00）</strong><br><span style='font-size: 0.78rem; color: #E5C697;'>本特刊專屬：山海之宴 7.5 小時私人沙龍</span>",
    voy_d15: "<strong>Day 15 (12/04)</strong> 基隆 / 台北 Keelung",
    voy_d17: "<strong>Day 17 (12/06)</strong> 香港 Hong Kong（07:00–21:00）",
    voy_leg3_h: "DAYS 19 – 31 · 中南半島至獅城",
    voy_d19: "<strong>Day 19 (12/08)</strong> 下龍灣 Halong Bay（08:00–21:00）",
    voy_d21: "<strong>Day 21 (12/10)</strong> 峴港 / 會安 Da Nang（08:00–18:00）",
    voy_d23: "<strong>Day 23–24 (12/12–13)</strong> 胡志明市過夜（離港 16:00）",
    voy_d26: "<strong>Day 26 (12/15)</strong> 西哈努克城 Sihanoukville",
    voy_d27: "<strong>Day 27–28 (12/16–17)</strong> 泰國庫庫島 ➔ 林查班（曼谷）",
    voy_d31: "<strong>Day 31 (12/20)</strong> 新加坡 Singapore（07:00 抵達）",
    p1_title: "靠泊營運規格、花蓮港魅力與尊榮小團體驗",
    p1_why_title: "為什麼選擇花蓮港｜三大不可取代的風土魅力",
    adv1_t: "自然景觀獨特，目的地辨識度高", adv1_d: "花蓮背山面海，擁有太平洋海岸與中央山脈景觀。",
    adv2_t: "原住民文化資源豐富", adv2_d: "花蓮擁有豐富的阿美族等原住民族文化，能結合文化交流、傳統飲食與生活體驗，打造專屬的深度行程。",
    adv3_t: "在地風土完整，適合發展精緻慢旅", adv3_d: "花蓮兼具山產、海鮮、野菜與特色茶飲，能串聯私廚料理、文化體驗及茶席，讓旅客從觀光景點走向在地生活，創造更具專屬感的岸上體驗。",
    cmp_box_title: "為什麼 12–16 人私人沙龍遠勝一般郵輪大型團體？",
    cmp_th1: "體驗維度", cmp_th2: "一般船方大型團體", cmp_th3: "本行程 VIP 禮遇（全員統一尊榮規格）",
    cmp_r1_1: "團體人數與座艙", cmp_r1_2: "35–45 人大型遊覽車，上下車耗時", cmp_r1_3: "嚴格限制 12–16 人小團・豪華舒適中巴",
    cmp_r2_1: "餐飲與品茗體驗", cmp_r2_2: "大型團體合菜或吵雜自助餐", cmp_r2_3: "達路鞍部落私廚包場宴席 ＋ 松園專屬茶席",
    cmp_r3_1: "購物與時間節奏", cmp_r3_2: "常含大理石或特產購物站", cmp_r3_3: "全程零購物站・保留 90 分鐘充裕返港緩衝",
    p1_k1_l: "靠泊日期", p1_k1_d: "選定 12 月初（18～22°C）涼爽季節",
    p1_k2_l: "靠泊時間", p1_k2_v: "08:00 抵達 - 18:00 離港", p1_k2_d: "共 10 小時（靠泊花蓮港東碼頭 HUNX02）",
    p1_k3_l: "岸上行程時間", p1_k3_v: "09:00 - 16:30（共 7.5 小時）", p1_k3_d: "保留 1.5 小時通關緩衝",
    p1_t1_h: "郵輪名稱 / 船公司", p1_t1_d: "<strong>璽寶安可號 Seabourn Encore</strong> 六星級超奢華郵輪",
    p1_t2_h: "載客量 / 噸位 / 船籍", p1_t2_d: "600 人 / 40,350 噸 / 巴拿馬籍",
    p1_t3_h: "預計成團人數與車輛規格", p1_t3_d: "12～16 人精緻奢華小團（全員同享 VIP 禮遇・配備 1 名資深英語文化導覽員 ＋ 1 名隨車禮賓助理 ＋ 豪華中型巴士）",
    p2_title: "實景回船距離沙盤與五大景點深度巡禮",
    map_title: "點擊任一站點，即時檢視「距離璽寶安可號僅需幾分鐘車程」",
    btn_autodrive: "▶ 自動巡航模擬",
    map_pos_l: "目前位置：", map_back_l: "返港車程：",
    p2_stops_title: "五大景點文化背景、職人手記與停留亮點",
    s1_sound_txt: "🌊 感受海浪拍打礫石的自然聲景", s1_sound_btn: "▶ 播放／暫停海浪聲",
    s1_t: "1. 七星潭｜太平洋海岸探索",
    s1_bg: "<strong>文化背景：</strong>七星潭是花蓮著名的海岸景觀，以新月形海灣與獨特的礫石海岸聞名。海岸周邊也與花蓮漁業及居民的海洋生活息息相關。",
    s1_hl: "<strong>停留亮點：</strong>欣賞遼闊的太平洋海景與海岸山色 ／ 感受海浪拍打礫石的自然聲景 ／ 搭配海洋生態、永續漁業及在地漁產介紹。",
    s1_rain: "<strong>太平洋細雨優雅備案：</strong>若遇冬季海風細雨，行程將無縫升級為「洄遊吧黑潮生態室內沙龍」，在觀海玻璃屋內一邊聽雨看海、一邊體驗傳統鰹魚煙燻工藝與黑潮海味品鑑。",
    s2_t: "2. 吉安鄉阿美族文化館｜走進阿美族文化",
    s2_bg: "<strong>文化背景：</strong>文化館位於娜荳蘭部落傳統領域，過去是部落舉辦豐年祭、成年禮及聚會的重要場所。館舍以傳統聚會所為設計概念，呈現阿美族的文化特色與歷史記憶。",
    s2_hl: "<strong>停留亮點：</strong>認識阿美族歷史、傳統生活與文化故事 ／ 欣賞傳統工藝、歷史照片及文化展示 ／ 透過在地導覽，深入了解部落文化。",
    s3_t: "3. 達路鞍原住民風味餐廳｜部落山海風土午宴",
    s3_bg: "<strong>文化背景：</strong>阿美族飲食文化與自然環境密切相關，善用山林野菜、根莖作物、海鮮及當季食材，展現人與土地、海洋之間的生活連結。",
    s3_hl: "<strong>停留亮點：</strong>品嚐融合在地食材的原住民特色料理 ／ 認識野菜、小米、馬告等特色食材 ／ 以精緻桌席呈現花蓮山海風土風味。",
    s3_host: "「在阿美族的餐桌上，沒有固定的菜單，只有清晨山林與太平洋剛賜予我們的禮物。歡迎遠道而來的朋友入座。」—— 達路鞍部落主廚迎賓手記",
    s4_t: "4. 松園別館｜歷史建築與太平洋景觀茶席",
    s4_bg: "<strong>文化背景：</strong>松園別館興建於 1942 至 1943 年間，前身為日治時期花蓮港陸軍兵事部辦公處。園區保留日治時期歷史建築與老松林，現已轉型為結合藝術、文化及觀光的空間。",
    s4_hl: "<strong>停留亮點：</strong>漫步松林，欣賞日式歷史建築 ／ 從觀景平台眺望花蓮港與太平洋 ／ 安排台灣茶品品茗，體驗悠閒茶席文化。",
    s4_host: "「花蓮瑞穗的蜜香紅茶，是大自然與小綠葉蟬共同譜寫的奇蹟。請在百年老松下，一邊望著港口的郵輪，一邊細品這盞琥珀茶湯。」—— 松園茶席主理人手記",
    s5_t: "5. 花蓮文化創意產業園區｜百年酒廠工藝漫遊",
    s5_bg: "<strong>文化背景：</strong>園區前身為花蓮酒廠，其歷史可追溯至 1913 年，曾是花蓮重要的製酒產業據點。隨著酒廠遷移，舊廠房轉型為文化創意園區，保留了地方產業發展的歷史痕跡。",
    s5_hl: "<strong>停留亮點：</strong>欣賞早期酒廠建築與紅磚廠房 ／ 認識花蓮地方產業發展歷史 ／ 探索在地藝術展覽、工藝創作及文創空間。",
    p3_title: "跨越文化的感動、無憂的款待與松林茶席手澤",
    m10_t: "超越走馬看花的真實台灣風味",
    m10_p: "對於遠道而來的國際旅客而言，最令人難忘的往往不是制式化的觀光景點，而是能真正走進當地生活脈絡的文化交流。這趟行程將帶領貴賓從味蕾與工藝出發——親身品嚐順應山海時令的阿美族傳統美食、聆聽原住民族與自然共生的生活智慧，並沉浸於細膩優雅的台灣茶文化之中。透過這三層感官交織，旅客能鮮明感受到不同文化之間的迷人對比，帶走對花蓮最深刻且立體的認識。",
    m11_t: "把所有登岸顧慮化為從容享受",
    m11_p: "當國際郵輪停靠在語言與飲食習慣截然不同的陌生港口時，旅客心中難免會有三個最真實的顧慮：擔心語言隔閡無法理解文化故事、擔心餐桌上的食物過敏原，以及最在意的「會不會趕不上郵輪離港」。為此，我們配備全程專業英語文化導覽員深度轉譯、為每位貴賓量身標註過敏原與禁忌的客製化私廚餐點，並嚴格控管車程提前返回花蓮港，讓每一位登岸的旅客都能毫無後顧之憂地沉浸在旅程中。",
    m12_t: "松園別館的東方茶席與茶香記憶",
    m12_p: "午後時分，我們特別在老松環抱的歷史建築「松園別館」安排一場靜謐的台灣茶文化體驗。貴賓不僅能近距離認識台灣茶的風土底蘊、觀賞茶藝師行雲流水般的傳統泡茶工藝，更能一邊眺望太平洋海景、一邊細品溫潤茶湯與精緻的當地茶點。旅程尾聲，每位貴賓都將獲贈一份嚴選台灣特色茶葉作為專屬紀念品，讓這份來自花蓮的茶香在回到郵輪後依然能隨時回味。",
    scratch_title: "互動禮遇：用滑鼠在下方「古銅金箔」上輕輕刮拭，揭開達路鞍私廚的 VIP 隱藏版招待料理",
    btn_refoil: "重新覆蓋金箔",
    foil_h: "【馬告炙烤黑潮鬼頭刀 × 部落小米酒釀迎賓特調】",
    foil_p: "恭喜解鎖達路鞍私廚主廚為 Seabourn Encore 貴賓保留的隱藏菜單！登岸當日出示您的 VIP 通行證，午宴將免費升級此道限定山海前菜與無酒精小米氣泡特調。",
    quiz_title: "尋找您的花蓮旅行人格（為您匹配這趟行程最打動您的獨家亮點）",
    btn_requiz: "重新測試",
    p4_title: "全包式尊榮定價、禮賓免提代購與貴賓席位預約",
    val_title: "全包式貴賓禮遇定價與多幣別即時換算（全員同享尊榮禮遇，無分級加價）",
    val_sub: "全團皆享同等級 VIP 禮遇，無額外 VIP 加價。費用已全數包含：VIP 專車接送、資深英語文化導覽、七星潭海洋探索、阿美族文化館、達路鞍部落私廚午宴、松園景觀茶席、隨團攝影紀錄、旅遊保險與台灣特色茶葉紀念禮（僅額外代購伴手禮依數量計費）。",
    val_legend: "<span>■ 34% 私廚午宴與茶席</span><span>■ 28% VIP 專車與英語導覽</span><span>■ 23% 獨家文化體驗</span><span>■ 15% 攝影茶禮全險</span>",
    pass_title: "填寫貴賓資料、預訂人數、代購數量與備註（送出後專人主動聯繫）",
    pass_q0: "1. 貴賓英文全名與郵輪艙房號碼（供我們主動聯繫與登船前送達請柬）：",
    pass_q1: "2. 預訂席次人數（同行人數）：",
    pass_q2: "3. 選擇隨團免費贈送的台灣特色茶葉紀念品（每人一份）：",
    pass_q3: "4. 標註客製化餐點與食物過敏原需求：",
    pass_butler: "5. 零購物站・禮賓免提代購（可選購數量，16:30 返港直接送上船）：",
    addon1_name: "花蓮手工剝皮辣椒精裝禮盒",
    addon2_name: "部落有機小米酒釀＆原民編織杯墊組",
    pass_note_l: "6. 特殊需求與行程備註（例如：海鮮過敏、輪椅/無障礙協助、慶生或週年紀念）：",
    pass_q4: "7. 請在下方簽名欄親筆簽署您的英文姓名：",
    btn_clearsig: "清除重簽", sig_hint: "支援滑鼠與觸控簽名，即時同步至右側憑證",
    v_l_guest: "貴賓姓名與艙房", v_l1: "航次與碼頭", v_l2: "預訂人數與行程費", v_l3: "隨團免費茶葉禮", v_l4: "客製化餐點標示", v_l_butler: "禮賓代購清單", v_l_note: "特殊需求備註", v_l_total: "預估總金額（含代購）", v_l5: "貴賓親筆簽署",
    btn_submit_booking: "✓ 確認送出預訂（禮賓團隊將於 24 小時內主動與您聯繫）",
    btn_dl_invite: "⬇ 下載專屬電子登岸請柬（.PNG 圖卡）",
    concierge_h: "NEED ASSISTANCE? · 有任何問題隨時聯絡我們",
    concierge_p: "若您對行程節奏、食物過敏原、無障礙接駁或禮賓代購有任何疑問，歡迎隨時與我們的隨團禮賓團隊聯繫，我們將為您一對一安排：",
    clim_title: "2027 年 12 月 3 日花蓮三時段氣候、紳士淑女穿搭與輕鬆步行指標",
    clim_b0: "09:00 海岸早晨", clim_b1: "12:00 部落午宴", clim_b2: "14:00 松園午後",
    p9_route_h: "地理動線邏輯（頁面九）",
    p9_r1: "<strong>（1）以花蓮港為中心，形成完整路線：</strong>從花蓮港出發，先前往北側七星潭，再往南至吉安，接著返回花蓮市區，最後回到港口，減少路線折返。",
    p9_r2: "<strong>（2）由自然景觀延伸至人文體驗：</strong>先以七星潭呈現花蓮太平洋海岸特色，再進入吉安體驗阿美族文化與飲食，最後以松園別館及文創園區呈現花蓮歷史與藝術。",
    p9_r3: "<strong>（3）控制交通時間，提升旅遊舒適度：</strong>將景點集中在花蓮市、新城及吉安周邊，降低長途移動造成的疲勞，把更多時間留給文化交流、用餐與茶席體驗。",
    p9_r4: "<strong>（4）預留郵輪登船緩衝時間：</strong>預計 16:30 返回花蓮港，距離 18:00 預計出港時間保留 90 分鐘，降低交通延誤及登船作業風險。",
    p9_sop_h: "標準化服務規格 SOP 列表",
    sop_1_h: "接待人數", sop_1_d: "每團 12–16 人，小團制服務。",
    sop_2_h: "交通安排", sop_2_d: "VIP 專車接送，全程冷氣舒適座車。",
    sop_3_h: "語言服務", sop_3_d: "全程英文導覽，搭配在地阿美族文化接待。",
    sop_4_h: "餐飲安排", sop_4_d: "在地特色私廚料理，提供飲食禁忌與過敏需求調整。",
    sop_5_h: "安全保障", sop_5_d: "旅遊保險、行前需求確認及天候備案。",
    sop_6_h: "服務特色", sop_6_d: "不安排強迫購物，重視文化交流與個人化體驗。",
    p5_title: "商業策略、合作單位、成本定價與主辦方預訂名單",
    ap_s1_h: "一、市場策略分析（行銷 4P / SWOT / 九宮格 BMC）",
    foot_prev: "← 上一跨頁 (PREVIOUS)",
    foot_hint: "可使用鍵盤左右方向鍵 ← → 翻閱特刊",
    foot_next: "下一跨頁 (NEXT) →"
  },
  en: {
    nav_0: "COVER",
    nav_1: "01 VOYAGE & ALLURE",
    nav_2: "02 ROUTE & SOUNDS",
    nav_3: "03 CULTURE, CARE & TEA",
    nav_4: "04 TARIFF & BOOKING",
    nav_5: "05 STRATEGY & GUEST LIST",
    btn_media: "⚙ MEDIA UPLOAD",
    cover_title: "Feast of Mountains & Sea<br><span style='font-size: 2rem; font-style: italic; font-weight: 600;'>An Intimate Hualien Salon</span>",
    cover_deck: "Curated exclusively for Seabourn Encore guests. Strictly limited to 12–16 discerning travelers, blending Pacific coastal discovery, a private Amis Chef's Table, and a century-old pine forest tea ceremony.",
    cov_m1_l: "PORT CALL DATE & TIME",
    cov_m2_l: "SHORE EXCURSION",
    cov_m3_l: "PRIVATE SALON",
    cov_m3_v: "12–16 Guests · Zero Shopping",
    cov_cta1: "OPEN ISSUE 01 · EXPLORE VOYAGE ➔",
    cov_cta2: "RESERVE VIP SEAT",
    audio_ocean_label: "Pacific Waves Rolling Over Qixingtan Pebbles (Click to Listen)",
    voy_title: "Seabourn Encore 31-Day Grand Voyage: Tokyo to Singapore, Meeting Hualien on Day 14",
    voy_desc: "Sailing southward from Tokyo to Singapore, this 31-day journey links Northeast Asia's dynamic metropolises with Southeast Asia's tropical bays. After high-energy calls in Osaka, Busan, Seoul, and Shanghai, <strong>arriving at Hualien on Day 14 (Dec 3, 2027)</strong> offers the ideal serene interlude to slow down amid Pacific mountains, sea, and living indigenous heritage.",
    voy_leg1_h: "DAYS 01 – 12 · NORTHEAST ASIA METROPOLISES",
    voy_d1: "<strong>Day 01 (11/20)</strong> Tokyo, Japan (Departs 19:00)",
    voy_d3: "<strong>Day 03 (11/22)</strong> Osaka, Japan (07:00–21:00)",
    voy_d4: "<strong>Day 04 (11/23)</strong> Scenic Cruising Kanmon Straits",
    voy_d5: "<strong>Day 05 (11/24)</strong> Busan, South Korea (08:00–18:00)",
    voy_d7: "<strong>Day 07–08 (11/26–27)</strong> Incheon / Seoul Overnight (Departs 16:00)",
    voy_d10: "<strong>Day 10–11 (11/29–30)</strong> Shanghai Baoshan Overnight (Departs 17:00)",
    voy_leg2_h: "DAYS 13 – 17 · KUROSHIO ISLES & TAIWAN PORTS",
    voy_d13: "<strong>Day 13 (12/02)</strong> Miyakojima, Japan (07:00–16:00)",
    voy_d14: "<strong>★ Day 14 (12/03) Hualien, Taiwan (08:00–18:00)</strong><br><span style='font-size: 0.78rem; color: #E5C697;'>Featured Dossier: 7.5-Hr Feast of Mountains & Sea Salon</span>",
    voy_d15: "<strong>Day 15 (12/04)</strong> Keelung / Taipei, Taiwan",
    voy_d17: "<strong>Day 17 (12/06)</strong> Hong Kong (07:00–21:00)",
    voy_leg3_h: "DAYS 19 – 31 · INDOCHINA TO SINGAPORE",
    voy_d19: "<strong>Day 19 (12/08)</strong> Halong Bay, Vietnam (08:00–21:00)",
    voy_d21: "<strong>Day 21 (12/10)</strong> Da Nang / Hoi An, Vietnam (08:00–18:00)",
    voy_d23: "<strong>Day 23–24 (12/12–13)</strong> Ho Chi Minh City Overnight (Departs 16:00)",
    voy_d26: "<strong>Day 26 (12/15)</strong> Sihanoukville, Cambodia",
    voy_d27: "<strong>Day 27–28 (12/16–17)</strong> Ko Kood ➔ Laem Chabang (Bangkok), Thailand",
    voy_d31: "<strong>Day 31 (12/20)</strong> Singapore (Arrives 07:00)",
    p1_title: "Port Specifications, Hualien Allure & Intimate Small-Group Experience",
    p1_why_title: "Why Port of Hualien · Three Irreplaceable Terroir Pillars",
    adv1_t: "Iconic Mountain-Meets-Sea Topography", adv1_d: "Framed between the Pacific Ocean and Taiwan's Central Mountain Range with unmistakable coastal drama.",
    adv2_t: "Living Indigenous Amis Heritage", adv2_d: "Rich in Amis cultural traditions, offering genuine human connection, ancestral wisdom, and culinary storytelling.",
    adv3_t: "Complete Terroir for Slow Luxury", adv3_d: "Uniting mountain produce, Pacific catch, foraged greens, and high-mountain tea into an intimate living experience.",
    cmp_box_title: "Why Our 12–16 Guest Private Salon Outshines Standard Ship Tours",
    cmp_th1: "Dimension", cmp_th2: "Standard Ship Coach Tour", cmp_th3: "Our VIP Salon (All-Inclusive Single Tier)",
    cmp_r1_1: "Group Size & Coach", cmp_r1_2: "35–45 guests on large coach", cmp_r1_3: "Strictly 12–16 VIP guests · Luxury Mid-Size Coach",
    cmp_r2_1: "Dining & Tea", cmp_r2_2: "Crowded banquet or buffet", cmp_r2_3: "Private Amis Chef's Table + Pine Garden Tea Ritual",
    cmp_r3_1: "Shopping & Pace", cmp_r3_2: "Mandatory marble/souvenir stops", cmp_r3_3: "Zero Shopping Stops · 90-Min Return Buffer",
    p1_k1_l: "PORT CALL DATE", p1_k1_d: "Early December mild weather (18–22°C)",
    p1_k2_l: "BERTHING HOURS", p1_k2_v: "08:00 Arrival - 18:00 Departure", p1_k2_d: "10 hours at Hualien East Pier (HUNX02)",
    p1_k3_l: "EXCURSION WINDOW", p1_k3_v: "09:00 - 16:30 (7.5 Hours)", p1_k3_d: "90-minute Back-to-Ship buffer included",
    p1_t1_h: "Vessel / Cruise Line", p1_t1_d: "<strong>Seabourn Encore</strong> · Six-Star Ultra-Luxury Cruise Ship",
    p1_t2_h: "Capacity / Tonnage / Flag", p1_t2_d: "600 Guests / 40,350 GT / Panama Flag",
    p1_t3_h: "Group Size & Vehicle", p1_t3_d: "12–16 VIP Guests (Unified VIP Privileges · 1 Senior English Cultural Docent + 1 Concierge Assistant + Luxury Mid-Size Coach)",
    p2_title: "Back-to-Ship Distance Radar & Five Curated Landmarks",
    map_title: "Click any stop to verify exact driving minutes back to Seabourn Encore",
    btn_autodrive: "▶ Auto-Drive Simulation",
    map_pos_l: "Current Stop: ", map_back_l: "Return to Ship: ",
    p2_stops_title: "Cultural Context, Artisan Notes & Highlights of the Five Stops",
    s1_sound_txt: "🌊 Listen to Pacific Waves on Qixingtan Pebbles", s1_sound_btn: "▶ Play / Pause Wave Sound",
    s1_t: "1. Qixingtan Crescent Bay · Pacific Coastal Discovery",
    s1_bg: "<strong>Cultural Context:</strong> Renowned for its sweeping crescent bay and smooth Pacific pebbles, Qixingtan is deeply tied to Hualien's coastal fisheries and ocean heritage.",
    s1_hl: "<strong>Highlights:</strong> Panoramic Pacific vistas / Natural soundscape of waves rolling over pebbles / Guided insight into marine ecology and sustainable fisheries.",
    s1_rain: "<strong>Graceful Rain Contingency:</strong> Should Pacific mist or rain arrive, we seamlessly elevate this stop into an indoor Kuroshio Ocean Salon overlooking the waves with artisanal bonito smoking and seafood tasting.",
    s2_t: "2. Ji'an Amis Cultural Museum · Living Indigenous Heritage",
    s2_bg: "<strong>Cultural Context:</strong> Situated on traditional Nataoran tribal land—historically the gathering ground for harvest festivals and coming-of-age ceremonies.",
    s2_hl: "<strong>Highlights:</strong> Discover Amis oral history and daily wisdom / Admire traditional weaving, archival photography, and tribal architecture with local docents.",
    s3_t: "3. Dalu'an Indigenous Restaurant · Private Mountain-to-Sea Luncheon",
    s3_bg: "<strong>Cultural Context:</strong> Amis gastronomy celebrates harmony with nature, utilizing foraged mountain greens, root crops, heirloom millet, and seasonal Pacific catch.",
    s3_hl: "<strong>Highlights:</strong> Curated private table menu / Taste indigenous botanicals including Maqaw mountain pepper, wild greens, and millet.",
    s3_host: "\"At an Amis table, there is no fixed menu—only what the morning mountains and Pacific Ocean generously offer. Welcome to our home.\" — Dalu'an Tribal Chef's Welcome Note",
    s4_t: "4. Pine Garden (1942) · Heritage Villa & Pacific Tea Ceremony",
    s4_bg: "<strong>Cultural Context:</strong> Built in 1942–1943 beneath century-old black pines overlooking the Pacific, this historic residence is now an intimate arts sanctuary.",
    s4_hl: "<strong>Highlights:</strong> Stroll beneath heritage pines / Overlook Hualien Port and the Pacific / Savor a private Taiwanese tea ceremony led by a tea master.",
    s4_host: "\"Hualien's Honey-Scented Black Tea is a rare alchemy between mountain mist and tiny tea leafhoppers. Savor this amber infusion beneath 1942 pines overlooking your ship.\" — Pine Garden Tea Master",
    s5_t: "5. Hualien Cultural & Creative Industries Park (1913) · Heritage Craft",
    s5_bg: "<strong>Cultural Context:</strong> Originally founded in 1913 as the Hualien Winery, its preserved red-brick buildings now house contemporary Taiwanese artisans and galleries.",
    s5_hl: "<strong>Highlights:</strong> Admire century-old red-brick architecture / Explore Hualien's industrial heritage and local artisanal exhibitions.",
    p3_title: "Beyond Sightseeing: Cultural Contrast, Peace of Mind & Tea Artistry",
    m10_t: "Authentic Flavors & Living Traditions Beyond the Ordinary",
    m10_p: "For international travelers arriving from afar, the most unforgettable memories rarely come from rushed sightseeing—they come from stepping into the rhythm of local life. This journey invites guests to connect through taste and heritage: savoring seasonal Amis traditional cuisine, experiencing living Indigenous culture, and immersing in the quiet grace of Taiwanese tea artistry. Together, these encounters reveal fascinating cultural contrasts and a deeply personal portrait of Hualien.",
    m11_t: "Turning Every Shore-Side Concern into Effortless Comfort",
    m11_p: "Stepping ashore in a port with an unfamiliar language and culinary customs naturally raises three practical concerns: language barriers, food allergies, and making it back to the ship on time. We eliminate every worry through dedicated English-speaking cultural docents, bespoke allergen-checked menus tailored to each guest's dietary profile, and short 15–25 minute scenic drives that bring you back to Hualien Port 90 minutes before departure.",
    m12_t: "Hands-On Taiwanese Tea Artistry at Pine Garden",
    m12_p: "In the afternoon, we host an intimate Taiwanese tea culture experience at Pine Garden. Guests learn the story behind Taiwan's celebrated tea terroir, observe traditional brewing rituals up close, and taste fine local teas paired with artisanal pastries. Before returning to the ship, every guest receives a complimentary packet of specialty Taiwanese tea leaves as a lasting keepsake of Hualien.",
    scratch_title: "Interactive Treat: Brush away the bronze foil below to reveal Dalu'an Chef's Off-Menu Course",
    btn_refoil: "Reset Foil",
    foil_h: "[Maqaw-Seared Kuroshio Mahi-Mahi × Heirloom Millet Sparkling Aperitif]",
    foil_p: "Off-menu course unlocked! Present your VIP Pass at luncheon to enjoy this complimentary Pacific appetizer and artisanal non-alcoholic millet aperitif.",
    quiz_title: "Discover Your Hualien Travel Persona (Matched to Your Signature Highlight)",
    btn_requiz: "Retake Quiz",
    p4_title: "All-Inclusive Tariff, Butler Concierge & Guest Reservation",
    val_title: "All-Inclusive Tariff & Multi-Currency Converter (Unified VIP Privileges, No Extra Tier Fees)",
    val_sub: "Every guest receives the exact same full VIP treatment with zero tier surcharges. All-inclusive fare covers private VIP coach, senior English cultural docent, Qixingtan discovery, Amis Cultural Museum, Dalu'an Chef's Table, Pine Garden tea ritual, photographer, insurance & Taiwanese tea gift (only optional souvenir add-ons are billed by quantity).",
    val_legend: "<span>■ 34% Chef's Table & Tea</span><span>■ 28% VIP Coach & English Guide</span><span>■ 23% Cultural Access</span><span>■ 15% Photo, Gift & Insurance</span>",
    pass_title: "Enter Guest Details, Party Size, Add-On Quantities & Notes (We Will Contact You Within 24H)",
    pass_q0: "1. Guest Full Name & Stateroom Number (For Concierge Follow-Up & Pre-Arrival Pass Delivery):",
    pass_q1: "2. Number of Guests in Your Party:",
    pass_q2: "3. Choose Your Complimentary Taiwanese Tea Leaves Keepsake (1 per Guest):",
    pass_q3: "4. Specify Customized Meal & Allergen Requirements:",
    pass_butler: "5. Zero-Shopping Butler Concierge (Select Quantities, Delivered to Stateroom):",
    addon1_name: "Hualien Artisanal Peeled Chili Gift Box",
    addon2_name: "Tribal Organic Millet Brew & Woven Coaster Set",
    pass_note_l: "6. Special Requests & Notes (Allergies, Accessibility Assistance, Celebrations):",
    pass_q4: "7. Sign Your Name Below to Issue Your VIP Pass:",
    btn_clearsig: "Clear Signature", sig_hint: "Supports mouse & touch signature; updates live on voucher",
    v_l_guest: "Guest & Stateroom", v_l1: "Voyage & Pier", v_l2: "Guests & Tariff", v_l3: "Free Tea Keepsake", v_l4: "Dietary Profile", v_l_butler: "Butler Add-Ons", v_l_note: "Special Notes", v_l_total: "Estimated Grand Total", v_l5: "Guest Signature",
    btn_submit_booking: "✓ Confirm Reservation (Our Concierge Will Contact You Within 24H)",
    btn_dl_invite: "⬇ Download Personal VIP Boarding Invitation (.PNG)",
    concierge_h: "NEED ASSISTANCE? · CONTACT OUR CONCIERGE TEAM ANYTIME",
    concierge_p: "Have questions regarding pacing, food allergies, mobility assistance, or butler shopping? Reach out to our dedicated concierge team anytime:",
    clim_title: "Dec 3, 2027 Hualien Micro-Climate, Attire & Effortless Stroll Index",
    clim_b0: "09:00 Coastal Morning", clim_b1: "12:00 Tribal Luncheon", clim_b2: "14:00 Pine Garden",
    p9_route_h: "Geographic Routing Logic (Page 9)",
    p9_r1: "<strong>(1) Hub-and-Spoke Loop from Hualien Port:</strong> North to Qixingtan, south to Ji'an, and back through downtown Hualien—eliminating backtracking.",
    p9_r2: "<strong>(2) Nature to Living Culture:</strong> Begins with dramatic Pacific coastline before transitioning into Amis heritage, private dining, and tea artistry.",
    p9_r3: "<strong>(3) Short 15–25 Min Drives:</strong> Keeps transit effortless so guests spend maximum time enjoying experiences.",
    p9_r4: "<strong>(4) 90-Minute Departure Buffer:</strong> Arrives back at Hualien Port at 16:30 ahead of the 18:00 sailing.",
    p9_sop_h: "Standard Operating Specifications (SOP)",
    sop_1_h: "Group Size", sop_1_d: "12–16 VIP guests per coach.",
    sop_2_h: "Transport", sop_2_d: "Private air-conditioned VIP mid-size coach.",
    sop_3_h: "Language", sop_3_d: "Full English cultural guiding + local Amis hosts.",
    sop_4_h: "Dining", sop_4_d: "Private Chef's Table with full allergy & dietary customization.",
    sop_5_h: "Safety", sop_5_d: "Comprehensive travel insurance & indoor weather contingency.",
    sop_6_h: "Philosophy", sop_6_d: "Zero forced shopping stops; pure cultural immersion.",
    p5_title: "Executive Appendix · Strategy, Financials & Organizer Guest List",
    ap_s1_h: "I. Marketing Strategy (4P / SWOT / Business Model Canvas)",
    foot_prev: "← PREVIOUS SPREAD",
    foot_hint: "Use Left / Right Arrow Keys ← → to Flip Pages",
    foot_next: "NEXT SPREAD →"
  }
};

function toggleLanguage() {
  currentLang = currentLang === "zh" ? "en" : "zh";
  document.documentElement.lang = currentLang === "en" ? "en" : "zh-Hant";
  window.dispatchEvent(new Event("languagechange"));
  document.getElementById("lang-btn").textContent = currentLang === "zh" ? "EN / 繁中" : "繁中 / EN";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18nDict[currentLang][key]) {
      el.innerHTML = i18nDict[currentLang][key];
    }
  });
  renderTimeline();
  renderTasteQuiz();
  updateSeatsBadge();
  recalculatePassTotals();
  syncGuestDetails();
  selectClimate(currentClimateIdx, document.querySelectorAll("#page-4 .salon-box:last-of-type button")[currentClimateIdx]);
}

// ==================== 2. 報告者一鍵換圖 / 上傳影片模式 ====================
let activeMediaSlotId = null;

function toggleMediaEditMode() {
  document.body.classList.toggle("edit-media-mode");
  document.getElementById("edit-media-btn").classList.toggle("active");
}

function triggerMediaUpload(slotId) {
  activeMediaSlotId = slotId;
  document.getElementById("hidden-media-input").click();
}

function handleMediaUpload(event) {
  const file = event.target.files[0];
  if (!file || !activeMediaSlotId) return;
  const url = URL.createObjectURL(file);
  const slot = document.getElementById(activeMediaSlotId);
  const img = slot.querySelector("img");
  const vid = slot.querySelector("video");

  if (file.type.startsWith("video/")) {
    img.style.display = "none";
    vid.src = url;
    vid.style.display = "block";
    vid.play();
  } else {
    vid.pause();
    vid.style.display = "none";
    img.src = url;
    img.style.display = "block";
  }
  event.target.value = "";
}

// ==================== 3. 七星潭海浪聲景（已移除合成茶席音效） ====================
let audioCtx = null;
let oceanPlaying = false;
let oceanNodes = null;

function toggleOceanAudio() {
  const strip = document.getElementById("ocean-audio-strip");
  const btn = document.getElementById("ocean-play-btn");

  if (oceanPlaying) {
    if (oceanNodes) {
      oceanNodes.source.stop();
      oceanNodes.lfo.stop();
    }
    oceanPlaying = false;
    strip.classList.remove("playing");
    btn.textContent = currentLang === "zh" ? "▶ 聆聽海浪" : "▶ Play Waves";
    return;
  }

  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const bufferSize = audioCtx.sampleRate * 4;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0.0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    data[i] = (lastOut + (0.02 * white)) / 1.02;
    lastOut = data[i];
    data[i] *= 2.8;
  }

  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;

  const filter = audioCtx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 420;

  const gainNode = audioCtx.createGain();
  gainNode.gain.value = 0.18;

  const lfo = audioCtx.createOscillator();
  lfo.frequency.value = 0.14;
  const lfoGain = audioCtx.createGain();
  lfoGain.gain.value = 0.14;
  lfo.connect(lfoGain);
  lfoGain.connect(gainNode.gain);

  noise.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  noise.start();
  lfo.start();
  oceanNodes = { source: noise, lfo: lfo };
  oceanPlaying = true;
  strip.classList.add("playing");
  btn.textContent = currentLang === "zh" ? "❚❚ 暫停海浪" : "❚❚ Pause Waves";
}

// ==================== 4. 多頁式雜誌翻頁控制 ====================
function goToPage(index) {
  if (index < 0 || index >= totalPages) return;
  currentPage = index;

  document.querySelectorAll(".mag-page").forEach((page, i) => page.classList.toggle("active", i === currentPage));
  document.querySelectorAll("#mag-nav button").forEach((btn, i) => btn.classList.toggle("active", i === currentPage));

  const label = currentPage === 0 ? "COVER / 05" : `ISSUE 0${currentPage} / 05`;
  document.getElementById("page-indicator").textContent = label;
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (currentPage === 2) {
    setTimeout(() => {
      if (!mapInitialized) {
        initEsriMap();
        mapInitialized = true;
      } else if (esriMap) {
        esriMap.invalidateSize();
      }
    }, 100);
  }
}

function nextPage() { goToPage((currentPage + 1) % totalPages); }
function prevPage() { goToPage((currentPage - 1 + totalPages) % totalPages); }

document.addEventListener("keydown", (e) => {
  if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
  if (e.key === "ArrowRight") nextPage();
  if (e.key === "ArrowLeft") prevPage();
});

// ==================== 5. Esri 免 Key 實景地圖 ＋ 雙語時間軸 ====================
const portCoords = [23.9875, 121.6245];
const routeSteps = [
  { time: "09:00", zh: "花蓮港專屬迎賓", en: "VIP Welcome at Hualien Port", coords: [23.9875, 121.6245], backZh: "0 分鐘（已在碼頭）", backEn: "0 Min (At Pier)" },
  { time: "09:20", zh: "七星潭 × 太平洋海洋探索", en: "Qixingtan Pacific Discovery", coords: [24.0285, 121.6278], backZh: "僅 12 分鐘車程（4.8 km）", backEn: "12 Min Drive (4.8 km)" },
  { time: "10:20", zh: "前往吉安阿美族文化體驗場域", en: "Scenic Drive to Ji'an Amis Territory", coords: [24.0010, 121.5950], backZh: "僅 15 分鐘車程", backEn: "15 Min Drive" },
  { time: "10:45", zh: "阿美族文化深度交流", en: "Ji'an Amis Cultural Immersion", coords: [23.9722, 121.5645], backZh: "僅 22 分鐘車程（7.6 km）", backEn: "22 Min Drive (7.6 km)" },
  { time: "11:45", zh: "前往達路鞍 部落私廚 × 山海風土午宴", en: "Transfer to Dalu'an Chef's Table", coords: [23.9675, 121.5710], backZh: "僅 20 分鐘車程", backEn: "20 Min Drive" },
  { time: "12:00", zh: "部落風土午宴", en: "Private Amis Terroir Luncheon", coords: [23.9630, 121.5780], backZh: "僅 18 分鐘車程（6.4 km）", backEn: "18 Min Drive (6.4 km)" },
  { time: "13:20", zh: "前往松園別館", en: "Transfer to Pine Garden", coords: [23.9750, 121.5980], backZh: "僅 12 分鐘車程", backEn: "12 Min Drive" },
  { time: "13:40", zh: "松園別館 × 太平洋景觀茶席", en: "Pine Garden Pacific Tea Ceremony", coords: [23.9862, 121.6168], backZh: "僅 8 分鐘車程（2.1 km）", backEn: "8 Min Drive (2.1 km)" },
  { time: "14:50", zh: "前往花蓮文化創意產業園區", en: "Transfer to 1913 Heritage Park", coords: [23.9810, 121.6110], backZh: "僅 10 分鐘車程", backEn: "10 Min Drive" },
  { time: "15:05", zh: "花蓮文化創意產業園區 × 百年酒廠工藝漫遊", en: "1913 Winery Craft & Gallery Stroll", coords: [23.9768, 121.6062], backZh: "僅 12 分鐘車程（3.5 km）", backEn: "12 Min Drive (3.5 km)" },
  { time: "15:50", zh: "返回花蓮港（16:30 抵達，保留 90 分鐘緩衝）", en: "Return to Hualien Port (16:30 Arrival)", coords: [23.9875, 121.6245], backZh: "已安全抵港（90 分鐘緩衝）", backEn: "Back at Pier (90-Min Buffer)" }
];

let currentRouteIdx = 0;

function renderTimeline() {
  const box = document.getElementById("mag-timeline");
  box.innerHTML = routeSteps.map((s, i) => `
    <div class="timeline-row ${i === currentRouteIdx ? "active" : ""}" onclick="selectRouteNode(${i})">
      <span class="mono" style="color:var(--bronze);">${s.time}</span>｜${currentLang === "zh" ? s.zh : s.en}
    </div>
  `).join("");
  const cur = routeSteps[currentRouteIdx];
  document.getElementById("map-now-stop").textContent = `${cur.time} ${currentLang === "zh" ? cur.zh : cur.en}`;
  document.getElementById("map-drive-back").textContent = currentLang === "zh" ? cur.backZh : cur.backEn;
}
renderTimeline();

function initEsriMap() {
  esriMap = L.map("esri-hualien-map", { center: [23.992, 121.602], zoom: 12, scrollWheelZoom: false });
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Tiles &copy; Esri",
    maxZoom: 16
  }).addTo(esriMap);

  L.polyline(routeSteps.map(s => s.coords), { color: "#0B1F33", weight: 2.5 }).addTo(esriMap);
  backToPortLine = L.polyline([portCoords, portCoords], { color: "#9A6B32", weight: 2, dashArray: "5,5" }).addTo(esriMap);

  vehicleMarker = L.circleMarker(portCoords, {
    radius: 10, fillColor: "#9A6B32", color: "#FFFFFF", weight: 3, fillOpacity: 1
  }).addTo(esriMap).bindPopup("<strong>09:00 Hualien Port</strong>").openPopup();
}

function selectRouteNode(idx) {
  currentRouteIdx = idx;
  renderTimeline();
  const step = routeSteps[idx];
  if (esriMap && vehicleMarker) {
    vehicleMarker.setLatLng(step.coords);
    vehicleMarker.setPopupContent(`<strong>${step.time}｜${currentLang === "zh" ? step.zh : step.en}</strong>`).openPopup();
    backToPortLine.setLatLngs([step.coords, portCoords]);
    esriMap.flyTo(step.coords, 14, { duration: 0.8 });
  }
}

function toggleAutoDrive() {
  const btn = document.getElementById("auto-drive-btn");
  if (autoDriveTimer) {
    clearInterval(autoDriveTimer);
    autoDriveTimer = null;
    btn.textContent = currentLang === "zh" ? "▶ 自動巡航模擬" : "▶ Auto-Drive Simulation";
  } else {
    btn.textContent = currentLang === "zh" ? "❚❚ 暫停巡航" : "❚❚ Pause Drive";
    autoDriveTimer = setInterval(() => selectRouteNode((currentRouteIdx + 1) % routeSteps.length), 2000);
  }
}

// ==================== 6. 刮金箔私廚隱藏菜單 Canvas ====================
function initFoilCanvas() {
  const canvas = document.getElementById("foil-canvas");
  const ctx = canvas.getContext("2d");
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#9A6B32";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#F6F3EC";
  ctx.font = "600 16px 'Playfair Display', 'Noto Serif TC', serif";
  ctx.textAlign = "center";
  ctx.fillText("✦ 請用滑鼠在此處左右刮開古銅金箔，揭曉達路鞍私廚 VIP 隱藏版招待料理 ✦", canvas.width / 2, 82);
  ctx.font = "400 12px 'JetBrains Mono', monospace";
  ctx.fillText("BRUSH AWAY THE FOIL TO REVEAL SEABOURN ENCORE OFF-MENU COURSE", canvas.width / 2, 108);

  let scratching = false;
  const scratch = (e) => {
    if (!scratching) return;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();
  };

  canvas.onmousedown = (e) => { scratching = true; scratch(e); };
  canvas.onmousemove = scratch;
  window.addEventListener("mouseup", () => { scratching = false; });
}
initFoilCanvas();

// ==================== 7. 私人旅行品味沙龍測驗 ====================
const quizQuestions = [
  {
    q_zh: "Q1. 走下璽寶安可號的清晨，您最想用哪一種感官開啟花蓮的第一小時？",
    q_en: "Q1. Stepping off Seabourn Encore in the morning, how do you wish to awaken your senses?",
    opts: [
      { zh: "A. 站在七星潭礫石海灣，聆聽太平洋海浪拍打卵石的純粹自然聲景", en: "A. Listening to Pacific waves rolling over Qixingtan pebbles" },
      { zh: "B. 走進阿美族傳統聚會所，與在地族人面對面交流生活智慧", en: "B. Engaging with Amis elders at their traditional gathering hall" }
    ]
  },
  {
    q_zh: "Q2. 午後時光，您希望如何為這趟 7.5 小時的岸上慢旅畫下句點？",
    q_en: "Q2. In the afternoon, how would you prefer to savor the final hours ashore?",
    opts: [
      { zh: "A. 在松園別館老松林下，觀賞傳統泡茶過程並品嚐台灣茶與當地茶點", en: "A. Observing traditional tea brewing & tasting Taiwanese teas at Pine Garden" },
      { zh: "B. 漫步百年酒廠紅磚建築，欣賞花蓮當代工藝與藝術創作", en: "B. Strolling through 1913 red-brick heritage galleries & crafts" }
    ]
  }
];

let quizStep = 0;

function renderTasteQuiz() {
  const area = document.getElementById("taste-quiz-area");
  if (quizStep < quizQuestions.length) {
    const item = quizQuestions[quizStep];
    area.innerHTML = `
      <p style="font-weight:700; margin-bottom:0.9rem; color:var(--navy);">${currentLang === "zh" ? item.q_zh : item.q_en}</p>
      <div class="grid-2" style="gap:1rem;">
        ${item.opts.map(o => `<button class="outline-btn" style="text-align:left;padding:1rem;" onclick="quizStep++;renderTasteQuiz();">${currentLang === "zh" ? o.zh : o.en}</button>`).join("")}
      </div>
    `;
  } else {
    area.innerHTML = currentLang === "zh"
      ? `<div style="border-left:3px solid var(--bronze); padding:1.1rem; background:var(--paper);"><span class="micro-label mono" style="color:var(--bronze);">YOUR CURATED HUALIEN PERSONA</span><h4 style="font-size:1.15rem; color:var(--navy); margin:0.25rem 0;">【山海風土鑑賞家 · The Terroir Connoisseur】</h4><p style="font-size:0.9rem;">這趟行程為您串聯了「阿美族傳統美食私廚午宴」與「松園別館台灣茶文化體驗」，離港前還將贈送您一份台灣特色茶葉作為旅程紀念。</p></div>`
      : `<div style="border-left:3px solid var(--bronze); padding:1.1rem; background:var(--paper);"><span class="micro-label mono" style="color:var(--bronze);">YOUR CURATED HUALIEN PERSONA</span><h4 style="font-size:1.15rem; color:var(--navy); margin:0.25rem 0;">[The Terroir Connoisseur]</h4><p style="font-size:0.9rem;">Tailored for discerning travelers seeking authentic local life—featuring our private Amis Chef's Table, Pine Garden tea ritual, and a complimentary gift of specialty Taiwanese tea leaves.</p></div>`;
  }
}
renderTasteQuiz();

// ==================== 8. 多幣別換算 ＋ 禮賓代購數量計算 ＋ 預訂提交與主辦方名單後台 ====================
let activeCurrency = "USD";
const fxMultipliers = {
  USD: { symbol: "US$", tour: 327, addon1: 14, addon2: 27 },
  AUD: { symbol: "AUD", tour: 498, addon1: 21, addon2: 41 },
  EUR: { symbol: "EUR €", tour: 305, addon1: 13, addon2: 25 },
  TWD: { symbol: "NT$", tour: 10800, addon1: 450, addon2: 880 }
};

let passGuests = 1;
let addon1Qty = 0;
let addon2Qty = 0;
let remainingSeats = 16;
const organizerBookings = [];

function formatMoney(val, code = activeCurrency) {
  const cfg = fxMultipliers[code];
  return `${cfg.symbol}${val.toLocaleString()}`;
}

function updateSeatsBadge() {
  const badge = document.getElementById("seats-left-badge");
  badge.textContent = currentLang === "zh"
    ? `本航次精緻小團上限 16 位 · 目前尚餘 ${remainingSeats} 個名額`
    : `Strictly 16 Guests Max · ${remainingSeats} Seats Available`;
}

function setCurrency(code, btn) {
  activeCurrency = code;
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const cfg = fxMultipliers[code];
  document.getElementById("curr-display").innerHTML = `${cfg.symbol} ${cfg.tour.toLocaleString()} <span style="font-size: 0.9rem; font-weight: 400; color: var(--muted);">/ per guest (All-Inclusive)</span>`;
  document.getElementById("addon1-price-label").textContent = `${formatMoney(cfg.addon1)} per box`;
  document.getElementById("addon2-price-label").textContent = `${formatMoney(cfg.addon2)} per set`;
  recalculatePassTotals();
}

function changeAddonQty(itemNo, delta) {
  if (itemNo === 1) {
    addon1Qty = Math.max(0, Math.min(10, addon1Qty + delta));
    document.getElementById("addon1-qty").textContent = addon1Qty;
  } else {
    addon2Qty = Math.max(0, Math.min(10, addon2Qty + delta));
    document.getElementById("addon2-qty").textContent = addon2Qty;
  }
  recalculatePassTotals();
}

function getAddonSummaryText() {
  const parts = [];
  if (addon1Qty > 0) parts.push(currentLang === "zh" ? `剝皮辣椒 ×${addon1Qty}` : `Peeled Chili ×${addon1Qty}`);
  if (addon2Qty > 0) parts.push(currentLang === "zh" ? `小米酒釀組 ×${addon2Qty}` : `Millet Brew Set ×${addon2Qty}`);
  return parts;
}

function recalculatePassTotals() {
  const cfg = fxMultipliers[activeCurrency];
  const tourTotal = passGuests * cfg.tour;
  const addonTotal = addon1Qty * cfg.addon1 + addon2Qty * cfg.addon2;
  const grandTotal = tourTotal + addonTotal;

  document.getElementById("voucher-seats").textContent = `${passGuests} Guest(s) · ${formatMoney(tourTotal)}`;

  const parts = getAddonSummaryText();
  if (parts.length === 0) {
    document.getElementById("voucher-butler").textContent = currentLang === "zh"
      ? `無額外加購（${formatMoney(0)}）`
      : `No Add-Ons (${formatMoney(0)})`;
  } else {
    document.getElementById("voucher-butler").textContent = `${parts.join(" ＋ ")}（+${formatMoney(addonTotal)}）`;
  }

  document.getElementById("voucher-grand-total").textContent = formatMoney(grandTotal);
}

function syncGuestDetails() {
  const name = document.getElementById("guest-name-input").value.trim();
  const cabin = document.getElementById("guest-cabin-input").value.trim();
  const note = document.getElementById("guest-note-input").value.trim();

  if (name || cabin) {
    document.getElementById("voucher-guest").textContent = `${name || "Guest"} ${cabin ? `(${cabin})` : ""}`;
  } else {
    document.getElementById("voucher-guest").textContent = currentLang === "zh" ? "未填寫（請於左側輸入）" : "Not Entered Yet";
  }

  document.getElementById("voucher-note").textContent = note || (currentLang === "zh" ? "無特別備註" : "None");
}

function updatePassSeats(count, btn) {
  passGuests = count;
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  recalculatePassTotals();
}

function updatePassTea(text, btn) {
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("voucher-tea").textContent = text;
}

function updatePassDiet(text, btn) {
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("voucher-diet").textContent = text;
}

function submitBookingReservation() {
  const name = document.getElementById("guest-name-input").value.trim();
  const cabin = document.getElementById("guest-cabin-input").value.trim();
  const contact = document.getElementById("guest-contact-input").value.trim();
  const note = document.getElementById("guest-note-input").value.trim();

  if (!name || !cabin) {
    alert(currentLang === "zh"
      ? "請先填寫您的「英文全名」與「郵輪艙房號碼（Stateroom）」，方便我們的禮賓團隊與您聯繫！"
      : "Please enter your Full Name and Stateroom Number so our concierge team can contact you.");
    return;
  }

  if (passGuests > remainingSeats) {
    alert(currentLang === "zh"
      ? `抱歉，目前僅剩 ${remainingSeats} 個名額，請調整預訂人數！`
      : `Sorry, only ${remainingSeats} seats remain.`);
    return;
  }

  remainingSeats -= passGuests;
  updateSeatsBadge();

  const tea = document.getElementById("voucher-tea").textContent;
  const diet = document.getElementById("voucher-diet").textContent;
  const addons = document.getElementById("voucher-butler").textContent;
  const total = document.getElementById("voucher-grand-total").textContent;

  organizerBookings.push({
    name,
    cabin,
    contact: contact || "船上艙房專線聯繫",
    guests: passGuests,
    teaAndDiet: `${tea} / ${diet}`,
    addons,
    note: note || "無",
    total
  });

  renderOrganizerManifest();

  const banner = document.getElementById("booking-confirm-banner");
  banner.style.display = "block";
  banner.innerHTML = currentLang === "zh"
    ? `<strong>✓ 已收到您的預訂申請（${name}｜艙房 ${cabin}｜共 ${passGuests} 位）！</strong><br>我們的專屬禮賓團隊將於 <strong>24 小時內</strong> 透過您留下的聯絡方式與船上艙房專線主動與您聯繫，確認餐點禁忌與代購細節，並於靠港前 48 小時將實體 VIP 登岸請柬送達您的艙房。<br><span style="color:#E5C697;">（主辦方已同步於「05 商業策略與預訂名單」收到您的聯絡資料與備註）</span>`
    : `<strong>✓ Reservation Received (${name} · Stateroom ${cabin} · ${passGuests} Guest(s))!</strong><br>Our dedicated concierge team will contact you within <strong>24 hours</strong> via your provided contact details and stateroom line to confirm dietary notes and butler add-ons, delivering your physical VIP Pass 48 hours prior to port call.`;
}

function renderOrganizerManifest() {
  const tbody = document.getElementById("organizer-manifest-tbody");
  const totalPax = organizerBookings.reduce((sum, b) => sum + b.guests, 0);
  document.getElementById("manifest-count-badge").textContent = `已收單：${organizerBookings.length} 組（共 ${totalPax} 位貴賓）`;

  tbody.innerHTML = organizerBookings.map(b => `
    <tr>
      <td><strong>${b.name}</strong></td>
      <td class="mono">${b.cabin}</td>
      <td class="mono">${b.contact}</td>
      <td class="mono">${b.guests} 位</td>
      <td style="font-size:0.82rem;">${b.teaAndDiet}</td>
      <td style="font-size:0.82rem;">${b.addons}</td>
      <td style="font-size:0.82rem; color:var(--bronze);"><strong>${b.note}</strong></td>
      <td class="mono"><strong>${b.total}</strong></td>
    </tr>
  `).join("");
}

function exportGuestManifestCSV() {
  if (organizerBookings.length === 0) {
    alert("目前尚無已送出的貴賓預訂紀錄可匯出！");
    return;
  }
  const headers = ["英文全名", "艙房號碼", "聯絡方式", "人數", "茶禮與飲食標註", "禮賓代購", "特殊需求備註", "預估總額"];
  const rows = organizerBookings.map(b => [b.name, b.cabin, b.contact, b.guests, b.teaAndDiet, b.addons, b.note, b.total]);
  const csvContent = "\uFEFF" + [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Seabourn-Encore-Hualien-Guest-List.csv";
  link.click();
}

recalculatePassTotals();

// 親筆簽名板（同時支援滑鼠與手機/平板觸控螢幕）
const sigCanvas = document.getElementById("signature-pad");
const sigCtx = sigCanvas.getContext("2d");
let isDrawing = false;
sigCtx.strokeStyle = "#0B1F33";
sigCtx.lineWidth = 2;

function getCanvasPos(e) {
  const rect = sigCanvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (sigCanvas.width / rect.width),
    y: (clientY - rect.top) * (sigCanvas.height / rect.height)
  };
}

sigCanvas.addEventListener("mousedown", (e) => { isDrawing = true; const p = getCanvasPos(e); sigCtx.beginPath(); sigCtx.moveTo(p.x, p.y); });
sigCanvas.addEventListener("mousemove", (e) => { if (!isDrawing) return; const p = getCanvasPos(e); sigCtx.lineTo(p.x, p.y); sigCtx.stroke(); });
sigCanvas.addEventListener("mouseup", () => { isDrawing = false; document.getElementById("voucher-sig-preview").src = sigCanvas.toDataURL(); });

sigCanvas.addEventListener("touchstart", (e) => { e.preventDefault(); isDrawing = true; const p = getCanvasPos(e); sigCtx.beginPath(); sigCtx.moveTo(p.x, p.y); }, { passive: false });
sigCanvas.addEventListener("touchmove", (e) => { e.preventDefault(); if (!isDrawing) return; const p = getCanvasPos(e); sigCtx.lineTo(p.x, p.y); sigCtx.stroke(); }, { passive: false });
sigCanvas.addEventListener("touchend", () => { isDrawing = false; document.getElementById("voucher-sig-preview").src = sigCanvas.toDataURL(); });

function clearSignature() {
  sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
  document.getElementById("voucher-sig-preview").removeAttribute("src");
}

function downloadVipInvitation() {
  const card = document.createElement("canvas");
  card.width = 920;
  card.height = 630;
  const ctx = card.getContext("2d");

  ctx.fillStyle = "#F6F3EC";
  ctx.fillRect(0, 0, 920, 630);
  ctx.strokeStyle = "#141414";
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 872, 582);
  ctx.strokeStyle = "#9A6B32";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(34, 34, 852, 562);

  ctx.fillStyle = "#9A6B32";
  ctx.font = "600 13px 'JetBrains Mono', monospace";
  ctx.fillText("OFFICIAL VIP SHORE EXCURSION INVITATION · PORT OF HUALIEN (HUNX02)", 64, 76);

  ctx.fillStyle = "#0B1F33";
  ctx.font = "700 30px 'Playfair Display', Georgia, serif";
  ctx.fillText("SEABOURN ENCORE · FEAST OF MOUNTAINS & SEA", 64, 118);

  ctx.strokeStyle = "#CFC9BC";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(64, 138);
  ctx.lineTo(856, 138);
  ctx.stroke();

  const rows = [
    ["GUEST & STATEROOM", document.getElementById("voucher-guest").textContent],
    ["VOYAGE DATE & WINDOW", "2027 / 12 / 03 · 09:00 – 16:30 (90-Min Buffer Guaranteed)"],
    ["EXCURSION SEATS", document.getElementById("voucher-seats").textContent],
    ["FREE TEA KEEPSAKE", document.getElementById("voucher-tea").textContent],
    ["DIETARY PROFILE", document.getElementById("voucher-diet").textContent],
    ["BUTLER ADD-ONS", document.getElementById("voucher-butler").textContent],
    ["SPECIAL NOTES", document.getElementById("voucher-note").textContent],
    ["GRAND TOTAL", document.getElementById("voucher-grand-total").textContent]
  ];

  let y = 176;
  rows.forEach(([label, val], idx) => {
    ctx.fillStyle = "#5A5852";
    ctx.font = "600 12px 'JetBrains Mono', monospace";
    ctx.fillText(label, 64, y);
    ctx.fillStyle = idx === rows.length - 1 ? "#9A6B32" : "#141414";
    ctx.font = "700 14px 'Noto Sans TC', sans-serif";
    ctx.fillText(val, 275, y);
    y += 38;
  });

  ctx.fillStyle = "#5A5852";
  ctx.font = "600 12px 'JetBrains Mono', monospace";
  ctx.fillText("GUEST SIGNATURE", 64, 520);
  ctx.drawImage(sigCanvas, 275, 475, 220, 58);

  ctx.fillStyle = "#0B1F33";
  ctx.font = "600 11px 'JetBrains Mono', monospace";
  ctx.fillText("CONCIERGE 24H: +886-912-345-678 | concierge@hualien-feast.tw | GROUP 9", 64, 575);

  const link = document.createElement("a");
  link.download = "Seabourn-Encore-Hualien-VIP-Pass.png";
  link.href = card.toDataURL("image/png");
  link.click();
}

// ==================== 9. 12 月微氣候穿搭指南 ====================
let currentClimateIdx = 0;
const climateData = [
  {
    tempZh: "19°C · 太平洋和煦海風", tempEn: "19°C · Gentle Pacific Breeze",
    wearZh: "透氣長袖襯衫搭配輕薄喀什米爾開襟衫或防風薄外套，搭配平底防滑休閒鞋。",
    wearEn: "Breathable long-sleeve shirt with a light cashmere cardigan or windbreaker and flat walking shoes.",
    walkZh: "極度輕鬆（全程平緩步道），VIP 中巴直達觀景入口，無需長途爬坡。",
    walkEn: "Effortless level pathways; private coach drops guests directly at scenic entrances."
  },
  {
    tempZh: "22°C · 暖陽和煦舒適", tempEn: "22°C · Warm Midday Sun",
    wearZh: "脫下外層薄外套即可享受部落木造餐廳的溫潤陽光，適合自然色系休閒正裝。",
    wearEn: "Light smart-casual layers ideal for our sunlit timber-framed private Amis dining room.",
    walkZh: "專車直達餐廳門口，專屬包場席位，從容享用 80 分鐘私廚午宴。",
    walkEn: "Door-to-door coach transfer with reserved private seating for an unhurried 80-min lunch."
  },
  {
    tempZh: "20°C · 松林微涼清風", tempEn: "20°C · Cool Pine Shade",
    wearZh: "松園別館樹蔭微涼，建議披上輕薄披肩或西裝外套，在觀景台品茗最為愜意。",
    wearEn: "A light shawl or blazer is ideal beneath the shaded 1942 pines during the tea ceremony.",
    walkZh: "園區平緩木棧道與紅磚平坦地坪，隨時備有座椅休憩。",
    walkEn: "Smooth wooden boardwalks and level red-brick courtyards with ample seating."
  }
];

function selectClimate(idx, btn) {
  currentClimateIdx = idx;
  if (btn) {
    btn.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  }
  const d = climateData[idx];
  document.getElementById("climate-panel").innerHTML = `
    <div><span class="micro-label mono">${currentLang === "zh" ? "體感氣溫與微風" : "TEMPERATURE"}</span><strong class="mono" style="font-size:1.25rem;color:var(--navy);">${currentLang === "zh" ? d.tempZh : d.tempEn}</strong></div>
    <div style="border-left:1px solid var(--line);padding-left:1.2rem;"><span class="micro-label mono">${currentLang === "zh" ? "紳士淑女穿搭建議" : "WARDROBE"}</span><p style="font-size:0.9rem;">${currentLang === "zh" ? d.wearZh : d.wearEn}</p></div>
    <div style="border-left:1px solid var(--line);padding-left:1.2rem;"><span class="micro-label mono">${currentLang === "zh" ? "步行舒適度指標" : "MOBILITY & COMFORT"}</span><p style="font-size:0.9rem;"><strong>${currentLang === "zh" ? d.walkZh : d.walkEn}</strong></p></div>
  `;
}
selectClimate(0, null);

function switchAppendixTab(id, btn) {
  document.querySelectorAll(".ap-panel").forEach(p => p.style.display = "none");
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  document.getElementById(id).style.display = "block";
  btn.classList.add("active");
}

function updateMagFinance(pax) {
  const n = parseInt(pax, 10);
  document.getElementById("mag-pax-num").textContent = n;
  const totalCost = Math.round((64200 + n * 1200) * 1.1);
  const rev = n * 10800;
  const profit = rev - totalCost;
  const margin = ((profit / rev) * 100).toFixed(1);
  document.getElementById("mag-rev").textContent = `NT$${rev.toLocaleString()}`;
  document.getElementById("mag-cost").textContent = `NT$${totalCost.toLocaleString()}`;
  document.getElementById("mag-profit").textContent = `NT$${profit.toLocaleString()} (${margin}%)`;
}
// ==================== 真人語音導覽與歌謠播放器邏輯 ====================
(function initMagazineAudioPlayers() {
  const players = document.querySelectorAll('.voice-guide-bar');
  if (!players.length) return;

  const speeds = [1, 1.25, 1.5, 2];
  let activeAudio = null;
  let activeBar = null;

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getCurrentLang() {
    // 偵測目前網頁語系（支援 html lang 或現有語系切換狀態）
    const htmlLang = (document.documentElement.lang || '').toLowerCase();
    if (htmlLang.startsWith('en')) return 'en';
    const activeLangBtn = document.querySelector('[data-lang].active, .lang-btn.active');
    if (activeLangBtn && activeLangBtn.dataset.lang === 'en') return 'en';
    return 'zh';
  }

  function stopActiveAudio() {
    if (activeAudio) {
      activeAudio.pause();
    }
    if (activeBar) {
      activeBar.classList.remove('is-playing');
      const btn = activeBar.querySelector('.vg-btn-play');
      const isEn = getCurrentLang() === 'en';
      if (btn) btn.textContent = isEn ? '▶ Play' : '▶ 播放';
    }
    activeAudio = null;
    activeBar = null;
  }

  players.forEach((bar) => {
    const playBtn = bar.querySelector('.vg-btn-play');
    const speedBtn = bar.querySelector('.vg-btn-speed');
    const timeEl = bar.querySelector('.vg-time');
    const titleEl = bar.querySelector('.vg-title');

    const audio = new Audio();
    audio.preload = 'metadata';

    let currentLang = getCurrentLang();
    audio.src = currentLang === 'en' ? bar.dataset.audioEn : bar.dataset.audioZh;

    function syncLanguageUI(lang, keepPlaying = false) {
      const wasPlaying = !audio.paused;
      currentLang = lang;
      const newSrc = lang === 'en' ? bar.dataset.audioEn : bar.dataset.audioZh;

      if (titleEl) {
        titleEl.textContent = lang === 'en' ? titleEl.dataset.titleEn : titleEl.dataset.titleZh;
      }

      if (audio.getAttribute('data-loaded-src') !== newSrc) {
        audio.src = newSrc;
        audio.setAttribute('data-loaded-src', newSrc);
        audio.playbackRate = parseFloat(speedBtn.dataset.speed || '1');
      }

      if (wasPlaying || keepPlaying) {
        audio.play().catch(() => {});
        playBtn.textContent = lang === 'en' ? '⏸ Pause' : '⏸ 暫停';
      } else {
        playBtn.textContent = lang === 'en' ? '▶ Play' : '▶ 播放';
      }
    }

    // 初始化標題與按鈕文字
    syncLanguageUI(currentLang, false);

    audio.addEventListener('loadedmetadata', () => {
      timeEl.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    });

    audio.addEventListener('timeupdate', () => {
      timeEl.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    });

    audio.addEventListener('ended', () => {
      bar.classList.remove('is-playing');
      playBtn.textContent = getCurrentLang() === 'en' ? '▶ Play' : '▶ 播放';
      audio.currentTime = 0;
      if (activeBar === bar) {
        activeAudio = null;
        activeBar = null;
      }
    });

    // 播放 / 暫停按鈕
    playBtn.addEventListener('click', () => {
      const lang = getCurrentLang();
      if (lang !== currentLang) {
        syncLanguageUI(lang, false);
      }

      if (audio.paused) {
        if (activeAudio && activeAudio !== audio) {
          stopActiveAudio();
        }
        audio.playbackRate = parseFloat(speedBtn.dataset.speed || '1');
        audio.play().then(() => {
          bar.classList.add('is-playing');
          playBtn.textContent = lang === 'en' ? '⏸ Pause' : '⏸ 暫停';
          activeAudio = audio;
          activeBar = bar;
        }).catch((err) => {
          console.warn('音檔載入失敗，請確認路徑:', audio.src, err);
        });
      } else {
        audio.pause();
        bar.classList.remove('is-playing');
        playBtn.textContent = lang === 'en' ? '▶ Play' : '▶ 播放';
        activeAudio = null;
        activeBar = null;
      }
    });

    // 倍速切換按鈕（1x -> 1.25x -> 1.5x -> 2x）
    speedBtn.addEventListener('click', () => {
      const cur = parseFloat(speedBtn.dataset.speed || '1');
      const next = speeds[(speeds.indexOf(cur) + 1) % speeds.length];
      speedBtn.dataset.speed = String(next);
      speedBtn.textContent = `${next}x`;
      audio.playbackRate = next;
    });

    // 供外部語系切換時呼叫
    bar._syncLang = syncLanguageUI;
  });

 // 直接監聽 toggleLanguage() 發出的語系切換通知
  window.addEventListener('languagechange', () => {
    const newLang = getCurrentLang();
    stopActiveAudio();
    players.forEach((bar) => {
      if (bar._syncLang) bar._syncLang(newLang, false);
    });
  });

  // 切換頁面分頁時，自動暫停正在播放的語音避免重疊
  document.addEventListener('click', (e) => {
    const navTrigger = e.target.closest('.nav-btn, [data-target], .page-nav');
    if (navTrigger && activeAudio) {
      stopActiveAudio();
    }
  });
})();