/**
 * AI Interpretation Practice Platform - Practice Materials Database
 * Contains practice passages for translation in Korean (ko), English (en), Japanese (ja), and Chinese (zh).
 * Categories: medical, legal, business, tourism, everyday
 * Levels: beginner, advanced
 */

const PRACTICE_MATERIALS = [
  // --- ENGLISH <-> KOREAN ---
  {
    id: "en_ko_everyday_beg",
    category: "everyday",
    level: "beginner",
    sourceLang: "en",
    targetLang: "ko",
    title: "Ordering Coffee & Asking for Directions",
    sourceText: "Hello! I would like to order a hot Americano and a slice of chocolate cake, please. Also, could you tell me where the nearest subway station is?",
    referenceTranslation: "안녕하세요! 따뜻한 아메리카노 한 잔이랑 초콜릿 케이크 한 조각 주문할게요. 그리고 혹시 가장 가까운 지하철역이 어디에 있는지 알려주실 수 있나요?",
    keywords: ["아메리카노", "초콜릿 케이크", "지하철역", "가까운"],
    vocabularyNotes: [
      { term: "would like to order", definition: "주문하고 싶습니다" },
      { term: "slice of chocolate cake", definition: "초콜릿 케이크 한 조각" },
      { term: "nearest", definition: "가장 가까운" },
      { term: "subway station", definition: "지하철역" }
    ],
    hint: "주문 시 정중한 표현인 'would like to'와 위치를 묻는 질문의 뉘앙스를 자연스러운 한국어로 표현해 보세요."
  },
  {
    id: "ko_en_everyday_beg",
    category: "everyday",
    level: "beginner",
    sourceLang: "ko",
    targetLang: "en",
    title: "친구와의 주말 계획",
    sourceText: "이번 주말에 시간 있으면 같이 영화 보고 저녁 먹을래? 새로 개봉한 SF 영화가 아주 재미있다고 하던데 어때?",
    referenceTranslation: "If you have time this weekend, would you like to watch a movie and have dinner together? I heard the newly released sci-fi movie is really interesting. What do you think?",
    keywords: ["weekend", "movie", "dinner", "sci-fi", "interesting"],
    vocabularyNotes: [
      { term: "이번 주말", definition: "this weekend" },
      { term: "영화 보고 저녁 먹다", definition: "watch a movie and have dinner" },
      { term: "새로 개봉한", definition: "newly released / new release" },
      { term: "SF 영화", definition: "sci-fi movie (science fiction)" },
      { term: "어때?", definition: "What do you think? / How about it?" }
    ],
    hint: "제안하는 어조(~할래? 어때?)에 어울리는 'would you like to', 'how about' 등을 활용하여 번역해 보세요."
  },
  {
    id: "en_ko_medical_beg",
    category: "medical",
    level: "beginner",
    sourceLang: "en",
    targetLang: "ko",
    title: "Common Cold Symptoms",
    sourceText: "I have had a severe headache and a runny nose since yesterday. I also have a mild fever, and my throat feels very sore when I swallow food.",
    referenceTranslation: "어제부터 두통이 심하고 콧물이 납니다. 미열도 있고, 음식을 삼킬 때 목이 많이 아픕니다.",
    keywords: ["두통", "콧물", "미열", "삼킬 때", "목이"],
    vocabularyNotes: [
      { term: "severe headache", definition: "심한 두통" },
      { term: "runny nose", definition: "콧물" },
      { term: "mild fever", definition: "미열 (가벼운 열)" },
      { term: "swallow", definition: "삼키다" },
      { term: "sore throat", definition: "인후통 / 목이 아픔" }
    ],
    hint: "의사에게 증상을 설명할 때 쓰는 '~가 납니다', '~가 아픕니다' 형태의 정중한 어조를 적용하세요."
  },
  {
    id: "ko_en_medical_adv",
    category: "medical",
    level: "advanced",
    sourceLang: "ko",
    targetLang: "en",
    title: "심근경색의 전조 증상 설명",
    sourceText: "급성 심근경색은 골든타임 내에 적절한 조치를 취하지 않으면 생명이 위험할 수 있습니다. 가슴 중앙에 쥐어짜는 듯한 강한 통증이 30분 이상 지속되거나 턱, 어깨, 팔 등으로 방사통이 퍼진다면 즉시 응급실을 찾아야 합니다.",
    referenceTranslation: "Acute myocardial infarction can be life-threatening if appropriate measures are not taken within the golden hour. If intense, squeezing pain in the center of the chest persists for more than 30 minutes, or if radiation pain spreads to the jaw, shoulder, or arm, you must visit the emergency room immediately.",
    keywords: ["myocardial infarction", "golden hour", "squeezing", "radiation pain", "emergency room"],
    vocabularyNotes: [
      { term: "급성 심근경색", definition: "acute myocardial infarction (heart attack)" },
      { term: "적절한 조치를 취하다", definition: "take appropriate measures / action" },
      { term: "골든타임", definition: "golden hour / critical golden window" },
      { term: "쥐어짜는 듯한 통증", definition: "squeezing pain / crushing chest pain" },
      { term: "방사통", definition: "radiation pain / radiating pain" }
    ],
    hint: "전문 의학 용어인 심근경색(Myocardial infarction)과 방사통(Radiating pain), 골든타임의 올바른 영어 대응어를 사용하는 것이 핵심입니다."
  },
  {
    id: "en_ko_legal_beg",
    category: "legal",
    level: "beginner",
    sourceLang: "en",
    targetLang: "ko",
    title: "Rental Deposit and Rent Payment",
    sourceText: "The tenant must pay the monthly rent on the first day of each month. If the rent is delayed for more than two months, the landlord has the right to terminate this agreement immediately.",
    referenceTranslation: "임차인은 매월 첫째 날에 월세를 지급하여야 합니다. 월세가 2개월 이상 연체될 경우, 임대인은 즉시 본 계약을 해지할 권리를 가집니다.",
    keywords: ["임차인", "월세", "연체", "임대인", "계약", "해지"],
    vocabularyNotes: [
      { term: "tenant", definition: "임차인 (세입자)" },
      { term: "landlord", definition: "임대인 (집주인)" },
      { term: "delayed / overdue", definition: "연체된 / 지연된" },
      { term: "terminate the agreement", definition: "계약을 해지하다" },
      { term: "has the right to", definition: "~할 권리가 있다" }
    ],
    hint: "법률 계약서 문체에 맞게 '~해야 합니다' 대신 격식 있는 '~하여야 합니다', '해지할 권리를 가집니다' 등으로 번역합니다."
  },
  {
    id: "ko_en_legal_adv",
    category: "legal",
    level: "advanced",
    sourceLang: "ko",
    targetLang: "en",
    title: "비밀유지 계약서 (NDA)",
    sourceText: "수령인은 본 계약의 목적을 위해서만 공개 당사자의 비밀 정보를 사용해야 하며, 공개 당사자의 사전 서면 동의 없이 어떠한 제3자에게도 본 비밀 정보를 누설하거나 배포해서는 안 됩니다. 본 의무는 계약 종료 후 5년간 유효합니다.",
    referenceTranslation: "The receiving party shall use the confidential information of the disclosing party solely for the purpose of this agreement, and shall not disclose or distribute this confidential information to any third party without the prior written consent of the disclosing party. This obligation shall remain in effect for five years after the termination of the agreement.",
    keywords: ["receiving party", "disclosing party", "confidential information", "written consent", "disclose", "termination"],
    vocabularyNotes: [
      { term: "수령인", definition: "receiving party (recipient)" },
      { term: "공개 당사자", definition: "disclosing party" },
      { term: "비밀 정보", definition: "confidential information" },
      { term: "사전 서면 동의", definition: "prior written consent" },
      { term: "누설하다/배포하다", definition: "disclose / distribute" },
      { term: "유효하다 / 효력을 유지하다", definition: "remain in effect / survive" }
    ],
    hint: "법률 의무 사항을 표현할 때 영문 계약서에서 흔히 쓰는 조동사 'shall'을 적절히 배치하여 번역 품질을 높여보세요."
  },
  {
    id: "en_ko_business_beg",
    category: "business",
    level: "beginner",
    sourceLang: "en",
    targetLang: "ko",
    title: "New Product Introduction",
    sourceText: "We are excited to launch our new eco-friendly smartphone today. It features a battery made from recycled materials and uses 30% less power than our previous models.",
    referenceTranslation: "오늘 저희의 새로운 친환경 스마트폰을 출시하게 되어 매우 기쁩니다. 이 제품은 재활용 소재로 만든 배터리를 탑재하고 있으며, 이전 모델보다 전력을 30% 적게 소모합니다.",
    keywords: ["친환경", "출시", "재활용 소재", "전력", "이전 모델"],
    vocabularyNotes: [
      { term: "launch", definition: "출시하다 / 시작하다" },
      { term: "eco-friendly", definition: "친환경적인" },
      { term: "recycled materials", definition: "재활용 소재/물질" },
      { term: "previous models", definition: "이전 모델들" }
    ],
    hint: "발표자(회사 대변인)의 입장에서 고객들에게 흥미를 유발할 수 있도록 정중하고 신뢰감 주는 어조를 사용하세요."
  },
  {
    id: "ko_en_business_adv",
    category: "business",
    level: "advanced",
    sourceLang: "ko",
    targetLang: "en",
    title: "글로벌 시장 진출 및 투자 유치",
    sourceText: "우리 기업은 인공지능 기반 물류 솔루션을 바탕으로 올해 3분기에 동남아시아 시장에 진출할 계획입니다. 이번 시리즈 B 투자 유치를 통해 R&D 역량을 강화하고 현지 마케팅 인프라를 전폭적으로 확충할 예정입니다.",
    referenceTranslation: "Based on our AI-powered logistics solution, our company plans to expand into the Southeast Asian market in the third quarter of this year. Through this Series B funding round, we plan to strengthen our R&D capabilities and extensively expand local marketing infrastructure.",
    keywords: ["logistics solution", "expand into", "third quarter", "Series B funding", "R&D capabilities", "infrastructure"],
    vocabularyNotes: [
      { term: "물류 솔루션", definition: "logistics solution" },
      { term: "시장 진출 / 확장", definition: "expand into / enter the market" },
      { term: "시리즈 B 투자 유치", definition: "Series B funding round / investment attraction" },
      { term: "역량을 강화하다", definition: "strengthen/enhance capabilities" },
      { term: "전폭적으로 확충하다", definition: "extensively expand / scale up scale" }
    ],
    hint: "시리즈 B 투자(Series B funding), 물류 솔루션(logistics solution) 등의 스타트업/비즈니스 전문어휘가 정확히 들어가도록 번역해 주십시오."
  },
  {
    id: "en_ko_tourism_beg",
    category: "tourism",
    level: "beginner",
    sourceLang: "en",
    targetLang: "ko",
    title: "Guided Palace Tour Information",
    sourceText: "Welcome to the Royal Palace. The tour will take approximately one hour. Please note that taking photos inside the main hall is strictly prohibited for historical conservation reasons.",
    referenceTranslation: "경복궁(왕궁)에 오신 것을 환영합니다. 투어는 약 1시간 정도 소요됩니다. 역사적 보존 이유로 본당 내부에서의 사진 촬영은 엄격히 금지되어 있으니 유의하시기 바랍니다.",
    keywords: ["왕궁", "소요됩니다", "사진 촬영", "금지", "보존"],
    vocabularyNotes: [
      { term: "Royal Palace", definition: "왕궁 (경복궁 등)" },
      { term: "approximately", definition: "약, 대략" },
      { term: "strictly prohibited", definition: "엄격히 금지된" },
      { term: "historical conservation", definition: "역사적 보존" }
    ],
    hint: "관광 가이드가 방문객들에게 친절하면서도 규칙을 단호히 설명하는 투어로 어조를 다듬으세요."
  },

  // --- JAPANESE <-> KOREAN ---
  {
    id: "ja_ko_everyday_beg",
    category: "everyday",
    level: "beginner",
    sourceLang: "ja",
    targetLang: "ko",
    title: "週末の計画と趣味の会話",
    sourceText: "最近、週末は天気がいいので、よく近くの公園を散歩しています。あなたも時間があれば、今度一緒に行きませんか。美味しいカフェも近くにありますよ。",
    referenceTranslation: "요즘 주말은 날씨가 좋아서 자주 근처 공원을 산책하고 있습니다. 당신도 시간이 된다면 다음에 같이 가지 않을래요? 맛있는 카페도 근처에 있어요.",
    keywords: ["주말", "날씨", "산책", "같이", "카페"],
    vocabularyNotes: [
      { term: "最近 (さいきん)", definition: "요즘 / 최근" },
      { term: "散歩 (さんぽ)", definition: "산책" },
      { term: "時間があれば", definition: "시간이 있다면" },
      { term: "一緒に行きませんか", definition: "같이 가지 않을래요?" }
    ],
    hint: "상대방에게 친근하게 제안하는 일본어 경어(~ませんか、~ありますよ)의 뉘앙스를 자연스러운 한국어 구어체로 전하세요."
  },
  {
    id: "ko_ja_everyday_beg",
    category: "everyday",
    level: "beginner",
    sourceLang: "ko",
    targetLang: "ja",
    title: "도쿄 여행 준비 질문",
    sourceText: "다음 달에 처음으로 도쿄에 가는데, 맛있는 라멘 집을 추천해 줄 수 있나요? 그리고 교통카드는 공항에서 바로 살 수 있는지 궁금합니다.",
    referenceTranslation: "来月初めて東京に行くのですが、美味しいラーメン屋さんをおすすめしてもらえますか。それと、交通カードは空港で直接買えるのか気になります。",
    keywords: ["来月", "東京", "おすすめ", "交通カード", "空港"],
    vocabularyNotes: [
      { term: "다음 달에", definition: "来月 (らいげつ)" },
      { term: "추천해 줄 수 있나요?", definition: "おすすめしてもらえますか / おすすめできますか" },
      { term: "교통카드", definition: "交通カード / ICカード" },
      { term: "살 수 있는지", definition: "買えるのか (かえるのか)" }
    ],
    hint: "정중하고 자연스러운 요청 표현인 '~てもらえますか' 혹은 '~ていただけますか'를 사용하여 부드러운 일본어로 번역하세요."
  },
  {
    id: "ja_ko_business_adv",
    category: "business",
    level: "advanced",
    sourceLang: "ja",
    targetLang: "ko",
    title: "新規提携事業に関する役員挨拶",
    sourceText: "両社のこれまでの強みを融合させ、次世代のクリーンエネルギー分野において革新的なソリューションを共同開発する運びとなりました。本提携により、グローバル市場における競争力を一段と高められると確信しております。",
    referenceTranslation: "양사의 지금까지의 강점을 융합시켜, 차세대 청정에너지 분야에서 혁신적인 솔루션을 공동 개발하게 되었습니다. 이번 제휴를 통해 글로벌 시장에서의 경쟁력을 한층 더 높일 수 있을 것이라 확신합니다.",
    keywords: ["융합", "청정에너지", "혁신적인", "공동 개발", "경쟁력", "확신"],
    vocabularyNotes: [
      { term: "強みを融合 (つよみをゆうごう)", definition: "강점을 융합" },
      { term: "共同開発する運びとなりました", definition: "공동 개발하기로 하였습니다 / 개발하는 절차를 밟게 되었습니다" },
      { term: "提携 (ていけい)", definition: "제휴 / 협력" },
      { term: "確信しております (かくしんしております)", definition: "확신하고 있습니다" }
    ],
    hint: "비즈니스 회담이나 발표에서 쓰이는 격식 높은 조어와 숙어(融合, 共同開発, 提携, 確信)를 정확하게 직역 및 의역해 줍니다."
  },
  {
    id: "ko_ja_tourism_beg",
    category: "tourism",
    level: "beginner",
    sourceLang: "ko",
    targetLang: "ja",
    title: "경복궁 한복 대여 안내",
    sourceText: "경복궁에 한복을 입고 입장하시면 입장료가 무료입니다. 왕궁 근처에 한복 대여점이 많이 있으니, 마음에 드는 디자인을 골라 체험해 보세요.",
    referenceTranslation: "景福宮に韓服を着て入場すると、入場料が無料になります。王宮の近くに韓服のレンタル店がたくさんありますので、お気に入りのデザインを選んで体験してみてください。",
    keywords: ["景福宮", "韓服", "入場料", "無料", "レンタル", "体験"],
    vocabularyNotes: [
      { term: "입장하시면", definition: "入場すると (にゅうじょうすると)" },
      { term: "무료입니다", definition: "無料になります / 無料です (むりょうです)" },
      { term: "한복 대여점", definition: "韓服のレンタル店 / 貸衣装店" },
      { term: "체험해 보세요", definition: "体験してみてください (たいけんしてみてください)" }
    ],
    hint: "일본 관광객에게 전통문화 체험의 장점을 알리는 정중하고 상냥한 가이드 톤(~になります、~てみてください)을 유지하세요."
  },

  // --- CHINESE <-> KOREAN ---
  {
    id: "zh_ko_everyday_beg",
    category: "everyday",
    level: "beginner",
    sourceLang: "zh",
    targetLang: "ko",
    title: "北京的交通与天气介绍",
    sourceText: "北京的秋天是一年中最美丽的季节，天气既凉爽又晴朗。不过早晚温差比较大，出门时最好带一件薄外套，以防感冒。",
    referenceTranslation: "베이징의 가을은 1년 중 가장 아름다운 계절로, 날씨가 시원하면서도 맑습니다. 다만 아침저녁으로 일교차가 비교적 크니, 외출할 때 감기를 예방하기 위해 얇은 겉옷을 하나 챙기는 것이 좋습니다.",
    keywords: ["가을", "시원하면서도", "일교차", "겉옷", "감기"],
    vocabularyNotes: [
      { term: "秋天 (qiūtiān)", definition: "가을" },
      { term: "凉爽又晴朗 (liángshuǎng yòu qínglǎng)", definition: "시원하고도 맑다" },
      { term: "温差 (wēnchā)", definition: "온도 차이 (일교차)" },
      { term: "外套 (wàitào)", definition: "겉옷, 외투" },
      { term: "以防感冒 (yǐfáng gǎnmào)", definition: "감기를 예방하기 위해" }
    ],
    hint: "'既~又~'(~하기도 하고 ~하기도 하다) 구조와 '以防'(~을 방지하기 위해)을 한국어 조사와 연결어미를 사용해 부드럽게 번역하십시오."
  },
  {
    id: "ko_zh_everyday_beg",
    category: "everyday",
    level: "beginner",
    sourceLang: "ko",
    targetLang: "zh",
    title: "한식 메뉴 추천과 식사 예절",
    sourceText: "한국에 오시면 매콤한 떡볶이와 달콤한 불고기를 꼭 드셔보세요. 그리고 밥그릇을 식탁에 내려놓고 숟가락과 젓가락을 사용하는 것이 한국의 전통 식사 예절입니다.",
    referenceTranslation: "来到韩国，请一定要尝尝辣辣的炒年糕和甜甜的烤肉。另外，把饭碗放在桌上，使用勺子和筷子是韩国的传统饮食礼仪。",
    keywords: ["韩国", "炒年糕", "烤肉", "饭碗", "筷子", "礼仪"],
    vocabularyNotes: [
      { term: "매콤한 떡볶이", definition: "辣辣的炒年糕 (chǎoniángāo)" },
      { term: "달콤한 불고기", definition: "甜甜的烤肉 (kǎoròu)" },
      { term: "밥그릇을 내려놓다", definition: "把饭碗端放在桌上" },
      { term: "식사 예절", definition: "饮食礼仪 / 用餐礼仪 (yǐnshí lǐyí)" }
    ],
    hint: "중국어의 피동문, 바(把)자 구문 혹은 동사 중첩(尝尝: 먹어보다)을 적절히 매칭하여 중국어다운 문장을 완성해 보세요."
  },
  {
    id: "zh_ko_business_adv",
    category: "business",
    level: "advanced",
    sourceLang: "zh",
    targetLang: "ko",
    title: "跨国合作与市场调查研讨会",
    sourceText: "根据我司最新发布的市场调研报告，年轻一代消费者对智能家居产品的需求呈现爆发式增长。因此，我们提议将本次合作的重点放在定制化研发上，以抢占市场先机。",
    referenceTranslation: "저희 회사에서 최근 발표한 시장조사 보고서에 따르면, 젊은 세대 소비자들의 스마트 홈 제품에 대한 수요가 폭발적인 성장세를 보이고 있습니다. 이에 따라 우리는 시장 선점을 위해 이번 협력의 중점을 맞춤형 연구개발(R&D)에 둘 것을 제안합니다.",
    keywords: ["시장조사", "스마트 홈", "폭발적인", "맞춤형", "연구개발", "선점"],
    vocabularyNotes: [
      { term: "根据我司 (gēnjù wǒsī)", definition: "우리 회사에 따르면" },
      { term: "智能家居 (zhìnéng jiājū)", definition: "스마트 홈 / 지능형 가구" },
      { term: "爆发式增长 (bàofāshì zēngzhǎng)", definition: "폭발적인 성장" },
      { term: "定制化研发 (dìngzhìhuà yánfā)", definition: "커스터마이징(맞춤형) 연구개발" },
      { term: "抢占市场先机 (qiǎngzhàn shìchǎng xiānjī)", definition: "시장 선점을 꾀하다" }
    ],
    hint: "'我司'(우리 회사), '定制化'(맞춤형/주문제작형), '抢占市场先机'(시장 기회를 선점하다) 등의 비즈니스 한자 성어식 표현을 알맞은 비즈니스 한국어 용어로 매끄럽게 번역하십시오."
  },
  {
    id: "ko_zh_legal_adv",
    category: "legal",
    level: "advanced",
    sourceLang: "ko",
    targetLang: "zh",
    title: "상표권 침해에 대한 경고장",
    sourceText: "귀사는 당사가 등록한 상표와 동일하거나 매우 유사한 표장을 동종 상품에 무단으로 사용함으로써 당사의 상표권을 심각하게 침해하고 있습니다. 당사는 귀사에 상표 사용의 즉각적인 중단과 유통 중인 제품의 전량 회수를 강력히 요구합니다.",
    referenceTranslation: "贵司在同类商品上擅自使用与我司注册商标相同或高度相似的的标识，已严重侵犯了我司的商标权。我司强烈 提出要求，贵司须立即停止使用该商标，并收回全部在售商品。",
    keywords: ["注册商标", "擅自", "侵犯", "商标权", "停止使用", "收回"],
    vocabularyNotes: [
      { term: "상표권 침해", definition: "侵犯商标权 (qīnfàn shāngbiāoquán)" },
      { term: "무단으로 사용하다", definition: "擅自使用 (shànzì shǐyòng)" },
      { term: "즉각적인 중단", definition: "立即停止 (lìjí tíngzhǐ)" },
      { term: "전량 회수", definition: "收回全部 / 召回全部" }
    ],
    hint: "법률적 경고장 형태의 단호하고 위엄 있는 격식체 중국어 단어(贵司, 擅自, 侵犯, 须)를 선택해야 타당합니다."
  }
];

// If using Node.js modules or vanilla script loading.
// We make it work in both browser global scope and Node if tested.
if (typeof module !== "undefined" && module.exports) {
  module.exports = PRACTICE_MATERIALS;
}
