window.COURSE = window.COURSE || {};
COURSE.ja = {
  lang: 'ja', name: '일본어', flag: '🇯🇵', tts: 'ja-JP',
  days: [
    // ───────── 1일차 ─────────
    {
      day: 1,
      title: '인사와 자기소개',
      goal: '처음 만난 사람과 인사하고 이름과 나라를 말할 수 있어요.',
      words: [
        { t: 'こんにちは', r: 'konnichiwa', m: '안녕하세요(낮 인사)', e: '👋' },
        { t: 'おはようございます', r: 'ohayou gozaimasu', m: '안녕하세요(아침 인사)', e: '🌅' },
        { t: 'こんばんは', r: 'konbanwa', m: '안녕하세요(저녁 인사)', e: '🌙' },
        { t: 'はじめまして', r: 'hajimemashite', m: '처음 뵙겠습니다', e: '🤝' },
        { t: 'よろしくおねがいします', r: 'yoroshiku onegaishimasu', m: '잘 부탁합니다', e: '🙇' },
        { t: 'ありがとうございます', r: 'arigatou gozaimasu', m: '고맙습니다', e: '🙏' },
        { t: 'すみません', r: 'sumimasen', m: '실례합니다, 죄송합니다', e: '😅' },
        { t: 'さようなら', r: 'sayounara', m: '안녕히 가세요', e: '🚶' },
        { t: 'わたし', r: 'watashi', m: '저, 나', e: '🙋' },
        { t: 'なまえ', r: 'namae', m: '이름', e: '📛' },
        { t: 'かんこく', r: 'kankoku', m: '한국', e: '🇰🇷' },
        { t: 'にほん', r: 'nihon', m: '일본', e: '🗾' }
      ],
      sentences: [
        { t: 'わたしはユナです。', r: 'watashi wa yuna desu.', m: '저는 유나예요.', tiles: ['わたし', 'は', 'ユナ', 'です。'] },
        { t: 'かんこくからきました。', r: 'kankoku kara kimashita.', m: '한국에서 왔어요.', tiles: ['かんこく', 'から', 'きました。'] },
        { t: 'よろしくおねがいします。', r: 'yoroshiku onegaishimasu.', m: '잘 부탁합니다.', tiles: ['よろしく', 'おねがい', 'します。'] },
        { t: 'おなまえはなんですか。', r: 'onamae wa nan desu ka.', m: '이름이 뭐예요?', tiles: ['おなまえ', 'は', 'なん', 'ですか。'] },
        { t: 'わたしのなまえはケンです。', r: 'watashi no namae wa ken desu.', m: '제 이름은 켄이에요.', tiles: ['わたし', 'の', 'なまえ', 'は', 'ケン', 'です。'] },
        { t: 'にほんじんですか。', r: 'nihonjin desu ka.', m: '일본 사람이에요?', tiles: ['にほん', 'じん', 'ですか。'] },
        { t: 'はい、そうです。', r: 'hai, sou desu.', m: '네, 맞아요.', tiles: ['はい、', 'そう', 'です。'] },
        { t: 'どうもありがとうございます。', r: 'doumo arigatou gozaimasu.', m: '정말 고맙습니다.', tiles: ['どうも', 'ありがとう', 'ございます。'] }
      ],
      tip: {
        title: '조사 は(wa)',
        body: '한국어의 \'은/는\'에 해당하는 조사는 は예요. 글자는 ha지만 조사로 쓸 때는 wa로 읽어요. \'わたしは ○○です\'라고 하면 \'저는 ○○예요\'라는 뜻이 돼요.',
        ex: [
          { t: 'わたしはユナです。', r: 'watashi wa yuna desu.', m: '저는 유나예요.' },
          { t: 'わたしはかんこくじんです。', r: 'watashi wa kankokujin desu.', m: '저는 한국 사람이에요.' }
        ]
      },
      dialogue: {
        scene: '대학 동아리 첫 모임에서',
        cast: { A: '유나', B: '켄' },
        lines: [
          { who: 'A', t: 'こんにちは。はじめまして。', r: 'konnichiwa. hajimemashite.', m: '안녕하세요. 처음 뵙겠습니다.' },
          { who: 'B', t: 'はじめまして。わたしはケンです。', r: 'hajimemashite. watashi wa ken desu.', m: '처음 뵙겠습니다. 저는 켄이에요.' },
          { who: 'A', t: 'わたしはユナです。かんこくからきました。', r: 'watashi wa yuna desu. kankoku kara kimashita.', m: '저는 유나예요. 한국에서 왔어요.' },
          { who: 'B', t: 'そうですか。わたしはおおさかからきました。', r: 'sou desu ka. watashi wa oosaka kara kimashita.', m: '그래요? 저는 오사카에서 왔어요.' },
          { who: 'A', t: 'よろしくおねがいします。', r: 'yoroshiku onegaishimasu.', m: '잘 부탁해요.' },
          { who: 'B', t: 'こちらこそ、よろしくおねがいします。', r: 'kochira koso, yoroshiku onegaishimasu.', m: '저야말로 잘 부탁해요.' }
        ],
        quiz: [
          { q: '켄은 어디에서 왔나요?', c: ['오사카', '도쿄', '서울'], a: 0 },
          { q: '유나는 어느 나라에서 왔나요?', c: ['일본', '한국', '중국'], a: 1 }
        ]
      }
    },

    // ───────── 2일차 ─────────
    {
      day: 2,
      title: '숫자와 나이·연락처',
      goal: '1부터 10까지 세고 나이와 전화번호를 주고받을 수 있어요.',
      words: [
        { t: 'いち', r: 'ichi', m: '1, 하나', e: '1️⃣' },
        { t: 'に', r: 'ni', m: '2, 둘', e: '2️⃣' },
        { t: 'さん', r: 'san', m: '3, 셋', e: '3️⃣' },
        { t: 'よん', r: 'yon', m: '4, 넷', e: '4️⃣' },
        { t: 'ご', r: 'go', m: '5, 다섯', e: '5️⃣' },
        { t: 'ろく', r: 'roku', m: '6, 여섯', e: '6️⃣' },
        { t: 'なな', r: 'nana', m: '7, 일곱', e: '7️⃣' },
        { t: 'はち', r: 'hachi', m: '8, 여덟', e: '8️⃣' },
        { t: 'きゅう', r: 'kyuu', m: '9, 아홉', e: '9️⃣' },
        { t: 'じゅう', r: 'juu', m: '10, 열', e: '🔟' },
        { t: 'なんさい', r: 'nansai', m: '몇 살', e: '🎂' },
        { t: 'でんわばんごう', r: 'denwa bangou', m: '전화번호', e: '📞' }
      ],
      sentences: [
        { t: 'ユナさんはなんさいですか。', r: 'yuna-san wa nansai desu ka.', m: '유나 씨는 몇 살이에요?', tiles: ['ユナさん', 'は', 'なんさい', 'ですか。'] },
        { t: 'にじゅういっさいです。', r: 'nijuuissai desu.', m: '스물한 살이에요.', tiles: ['にじゅう', 'いっさい', 'です。'] },
        { t: 'わたしははたちです。', r: 'watashi wa hatachi desu.', m: '저는 스무 살이에요.', tiles: ['わたし', 'は', 'はたち', 'です。'] },
        { t: 'わたしはじゅうきゅうさいです。', r: 'watashi wa juukyuusai desu.', m: '저는 열아홉 살이에요.', tiles: ['わたし', 'は', 'じゅうきゅう', 'さい', 'です。'] },
        { t: 'でんわばんごうはなんですか。', r: 'denwa bangou wa nan desu ka.', m: '전화번호가 뭐예요?', tiles: ['でんわ', 'ばんごう', 'は', 'なん', 'ですか。'] },
        { t: 'じゅうまでかぞえます。', r: 'juu made kazoemasu.', m: '10까지 세요.', tiles: ['じゅう', 'まで', 'かぞえます。'] },
        { t: 'もういちどおねがいします。', r: 'mou ichido onegaishimasu.', m: '한 번 더 말해 주세요.', tiles: ['もう', 'いちど', 'おねがい', 'します。'] },
        { t: 'ありがとう、わかりました。', r: 'arigatou, wakarimashita.', m: '고마워요, 알겠어요.', tiles: ['ありがとう、', 'わかり', 'ました。'] }
      ],
      tip: {
        title: '나이 말하기 ~さい(sai)',
        body: '나이는 숫자 뒤에 さい(살)를 붙여요. 1살, 8살, 10살은 소리가 바뀌어 いっさい, はっさい, じゅっさい가 돼요. 스무 살은 특별히 はたち라고 해요.',
        ex: [
          { t: 'いっさい', r: 'issai', m: '한 살' },
          { t: 'はっさい', r: 'hassai', m: '여덟 살' },
          { t: 'じゅっさい', r: 'jussai', m: '열 살' },
          { t: 'はたち', r: 'hatachi', m: '스무 살' }
        ]
      },
      dialogue: {
        scene: '일본어 수업 짝 활동 시간에',
        cast: { A: '민수', B: '아야' },
        lines: [
          { who: 'A', t: 'アヤさん、なんさいですか。', r: 'aya-san, nansai desu ka.', m: '아야 씨, 몇 살이에요?' },
          { who: 'B', t: 'はたちです。ミンスさんは？', r: 'hatachi desu. minsu-san wa?', m: '스무 살이에요. 민수 씨는요?' },
          { who: 'A', t: 'わたしはにじゅういっさいです。', r: 'watashi wa nijuuissai desu.', m: '저는 스물한 살이에요.' },
          { who: 'B', t: 'そうですか。でんわばんごうはなんですか。', r: 'sou desu ka. denwa bangou wa nan desu ka.', m: '그렇군요. 전화번호가 뭐예요?' },
          { who: 'A', t: 'ゼロきゅうゼロ、いちにさんよん、ごろくななはちです。', r: 'zero kyuu zero, ichi ni san yon, go roku nana hachi desu.', m: '090-1234-5678이에요.' },
          { who: 'B', t: 'すみません、もういちどおねがいします。', r: 'sumimasen, mou ichido onegaishimasu.', m: '죄송해요, 한 번 더 말해 주세요.' },
          { who: 'A', t: 'はい。ゼロきゅうゼロ、いちにさんよん、ごろくななはちです。', r: 'hai. zero kyuu zero, ichi ni san yon, go roku nana hachi desu.', m: '네. 090-1234-5678이에요.' },
          { who: 'B', t: 'ありがとうございます。わかりました。', r: 'arigatou gozaimasu. wakarimashita.', m: '고맙습니다. 알겠어요.' }
        ],
        quiz: [
          { q: '아야는 몇 살인가요?', c: ['열아홉 살', '스무 살', '스물한 살'], a: 1 },
          { q: '아야가 한 번 더 말해 달라고 한 것은 무엇인가요?', c: ['나이', '이름', '전화번호'], a: 2 }
        ]
      }
    },

    // ───────── 3일차 ─────────
    {
      day: 3,
      title: '카페·식당에서 주문',
      goal: '카페에서 먹고 싶은 것을 주문하고 값을 물어볼 수 있어요.',
      words: [
        { t: '水', k: 'みず', r: 'mizu', m: '물', e: '💧' },
        { t: 'コーヒー', r: 'koohii', m: '커피', e: '☕' },
        { t: 'おちゃ', r: 'ocha', m: '차(녹차)', e: '🍵' },
        { t: 'ジュース', r: 'juusu', m: '주스', e: '🧃' },
        { t: 'ケーキ', r: 'keeki', m: '케이크', e: '🍰' },
        { t: 'メニュー', r: 'menyuu', m: '메뉴', e: '📋' },
        { t: 'これ', r: 'kore', m: '이것', e: '👉' },
        { t: 'ください', r: 'kudasai', m: '주세요', e: '🤲' },
        { t: 'ひとつ', r: 'hitotsu', m: '하나, 한 개', e: '☝️' },
        { t: 'いくら', r: 'ikura', m: '얼마', e: '💰' },
        { t: '円', k: 'えん', r: 'en', m: '엔(일본 돈 단위)', e: '💴' },
        { t: 'おいしい', r: 'oishii', m: '맛있다', e: '😋' }
      ],
      sentences: [
        { t: '水をください。', k: 'みずをください。', r: 'mizu o kudasai.', m: '물 주세요.', tiles: ['水', 'を', 'ください。'] },
        { t: 'これをください。', r: 'kore o kudasai.', m: '이거 주세요.', tiles: ['これ', 'を', 'ください。'] },
        { t: 'コーヒーをひとつください。', r: 'koohii o hitotsu kudasai.', m: '커피 한 잔 주세요.', tiles: ['コーヒー', 'を', 'ひとつ', 'ください。'], alts: ['ひとつコーヒーをください。'] },
        { t: 'これはいくらですか。', r: 'kore wa ikura desu ka.', m: '이거 얼마예요?', tiles: ['これ', 'は', 'いくら', 'ですか。'] },
        { t: '500円です。', k: 'ごひゃくえんです。', r: 'gohyaku en desu.', m: '500엔이에요.', tiles: ['500', '円', 'です。'] },
        { t: 'メニューをおねがいします。', r: 'menyuu o onegaishimasu.', m: '메뉴판 부탁해요.', tiles: ['メニュー', 'を', 'おねがい', 'します。'] },
        { t: 'このケーキはおいしいです。', r: 'kono keeki wa oishii desu.', m: '이 케이크는 맛있어요.', tiles: ['この', 'ケーキ', 'は', 'おいしい', 'です。'] },
        { t: 'おちゃとジュースをください。', r: 'ocha to juusu o kudasai.', m: '차하고 주스 주세요.', tiles: ['おちゃ', 'と', 'ジュース', 'を', 'ください。'], alts: ['ジュースとおちゃをください。'] }
      ],
      tip: {
        title: '~をください(o kudasai)',
        body: '원하는 것 뒤에 を와 ください를 붙이면 \'~ 주세요\'가 돼요. を는 \'을/를\'에 해당하고 o로 읽어요. 개수를 말하고 싶으면 ひとつ(하나), ふたつ(둘)를 ください 바로 앞에 넣어요.',
        ex: [
          { t: '水をください。', k: 'みずをください。', r: 'mizu o kudasai.', m: '물 주세요.' },
          { t: 'コーヒーをふたつください。', r: 'koohii o futatsu kudasai.', m: '커피 두 잔 주세요.' }
        ]
      },
      dialogue: {
        scene: '학교 앞 카페에서',
        cast: { A: '점원', B: '지호' },
        lines: [
          { who: 'A', t: 'いらっしゃいませ。', r: 'irasshaimase.', m: '어서 오세요.' },
          { who: 'B', t: 'すみません、メニューをおねがいします。', r: 'sumimasen, menyuu o onegaishimasu.', m: '저기요, 메뉴판 부탁해요.' },
          { who: 'A', t: 'はい、どうぞ。', r: 'hai, douzo.', m: '네, 여기 있어요.' },
          { who: 'B', t: 'コーヒーをひとつと、このケーキをください。', r: 'koohii o hitotsu to, kono keeki o kudasai.', m: '커피 한 잔이랑 이 케이크 주세요.' },
          { who: 'A', t: 'かしこまりました。800円です。', k: 'かしこまりました。はっぴゃくえんです。', r: 'kashikomarimashita. happyaku en desu.', m: '알겠습니다. 800엔입니다.' },
          { who: 'B', t: 'あ、水もください。', k: 'あ、みずもください。', r: 'a, mizu mo kudasai.', m: '아, 물도 주세요.' },
          { who: 'A', t: 'はい、こちらです。', r: 'hai, kochira desu.', m: '네, 여기 있습니다.' },
          { who: 'B', t: 'ありがとうございます。', r: 'arigatou gozaimasu.', m: '고맙습니다.' }
        ],
        quiz: [
          { q: '지호가 주문하지 않은 것은 무엇인가요?', c: ['커피', '케이크', '주스'], a: 2 },
          { q: '모두 얼마인가요?', c: ['500엔', '800엔', '1000엔'], a: 1 }
        ]
      }
    },

    // ───────── 4일차 ─────────
    {
      day: 4,
      title: '가족과 친구 소개',
      goal: '사진을 보며 가족과 친구를 간단히 소개할 수 있어요.',
      words: [
        { t: 'かぞく', r: 'kazoku', m: '가족', e: '👨‍👩‍👧' },
        { t: 'ちち', r: 'chichi', m: '(나의) 아버지', e: '👨' },
        { t: 'はは', r: 'haha', m: '(나의) 어머니', e: '👩' },
        { t: 'あに', r: 'ani', m: '(나의) 형, 오빠', e: '👦' },
        { t: 'あね', r: 'ane', m: '(나의) 누나, 언니', e: '👧' },
        { t: 'おとうと', r: 'otouto', m: '남동생', e: '🧒' },
        { t: 'いもうと', r: 'imouto', m: '여동생', e: '🎀' },
        { t: 'ともだち', r: 'tomodachi', m: '친구', e: '🧑‍🤝‍🧑' },
        { t: '人', k: 'ひと', r: 'hito', m: '사람', e: '🧍' },
        { t: 'せがたかい', r: 'se ga takai', m: '키가 크다', e: '📏' },
        { t: 'やさしい', r: 'yasashii', m: '상냥하다, 친절하다', e: '😊' },
        { t: 'おもしろい', r: 'omoshiroi', m: '재미있다', e: '😆' }
      ],
      sentences: [
        { t: 'この人は私のちちです。', k: 'このひとはわたしのちちです。', r: 'kono hito wa watashi no chichi desu.', m: '이 사람은 제 아버지예요.', tiles: ['この人', 'は', '私の', 'ちち', 'です。'] },
        { t: 'あねはやさしいです。', r: 'ane wa yasashii desu.', m: '언니(누나)는 상냥해요.', tiles: ['あね', 'は', 'やさしい', 'です。'] },
        { t: 'あにはせがたかいです。', r: 'ani wa se ga takai desu.', m: '형(오빠)은 키가 커요.', tiles: ['あに', 'は', 'せが', 'たかい', 'です。'] },
        { t: 'かぞくは四人です。', k: 'かぞくはよにんです。', r: 'kazoku wa yonin desu.', m: '가족은 네 명이에요.', tiles: ['かぞく', 'は', '四人', 'です。'] },
        { t: 'いもうとがいます。', r: 'imouto ga imasu.', m: '여동생이 있어요.', tiles: ['いもうと', 'が', 'います。'] },
        { t: 'おとうとは10さいです。', r: 'otouto wa jussai desu.', m: '남동생은 열 살이에요.', tiles: ['おとうと', 'は', '10さい', 'です。'] },
        { t: 'ケンさんは私のともだちです。', k: 'ケンさんはわたしのともだちです。', r: 'ken-san wa watashi no tomodachi desu.', m: '켄 씨는 제 친구예요.', tiles: ['ケンさん', 'は', '私の', 'ともだち', 'です。'] },
        { t: 'とてもおもしろい人です。', k: 'とてもおもしろいひとです。', r: 'totemo omoshiroi hito desu.', m: '아주 재미있는 사람이에요.', tiles: ['とても', 'おもしろい', '人', 'です。'] }
      ],
      tip: {
        title: '내 가족, 남의 가족',
        body: '일본어는 내 가족을 남에게 말할 때와 남의 가족을 부를 때 쓰는 말이 달라요. 내 아버지는 ちち, 상대의 아버지는 おとうさん이라고 해요. 어머니도 はは와 おかあさん으로 나뉘어요.',
        ex: [
          { t: '私のちちです。', k: 'わたしのちちです。', r: 'watashi no chichi desu.', m: '제 아버지예요.' },
          { t: 'おとうさんはおげんきですか。', r: 'otousan wa ogenki desu ka.', m: '아버님은 잘 지내세요?' }
        ]
      },
      dialogue: {
        scene: '휴대폰 속 가족사진을 보여 주며',
        cast: { A: '사키', B: '지민' },
        lines: [
          { who: 'A', t: 'ジミンさん、この人はだれですか。', k: 'ジミンさん、このひとはだれですか。', r: 'jimin-san, kono hito wa dare desu ka.', m: '지민 씨, 이 사람은 누구예요?' },
          { who: 'B', t: '私のあにです。', k: 'わたしのあにです。', r: 'watashi no ani desu.', m: '저희 형이에요.' },
          { who: 'A', t: 'せがたかいですね。', r: 'se ga takai desu ne.', m: '키가 크네요.' },
          { who: 'B', t: 'はい。とてもやさしいです。', r: 'hai. totemo yasashii desu.', m: '네. 아주 다정해요.' },
          { who: 'A', t: 'かぞくはなん人ですか。', k: 'かぞくはなんにんですか。', r: 'kazoku wa nannin desu ka.', m: '가족은 몇 명이에요?' },
          { who: 'B', t: '四人です。ちちと、ははと、あにと私です。', k: 'よにんです。ちちと、ははと、あにとわたしです。', r: 'yonin desu. chichi to, haha to, ani to watashi desu.', m: '네 명이에요. 아버지, 어머니, 형 그리고 저예요.' },
          { who: 'A', t: 'いいですね。', r: 'ii desu ne.', m: '좋네요.' }
        ],
        quiz: [
          { q: '사진 속 사람은 누구인가요?', c: ['지민의 형', '지민의 친구', '지민의 아버지'], a: 0 },
          { q: '지민의 가족은 몇 명인가요?', c: ['세 명', '네 명', '다섯 명'], a: 1 }
        ]
      }
    },

    // ───────── 5일차 ─────────
    {
      day: 5,
      title: '시간과 하루 일과',
      goal: '시간을 묻고 답하며 하루 일과를 말할 수 있어요.',
      words: [
        { t: 'なんじ', r: 'nanji', m: '몇 시', e: '🕐' },
        { t: 'いま', r: 'ima', m: '지금', e: '⏳' },
        { t: '今日', k: 'きょう', r: 'kyou', m: '오늘', e: '📅' },
        { t: 'あした', r: 'ashita', m: '내일', e: '🌄' },
        { t: 'はん', r: 'han', m: '반(30분)', e: '🕧' },
        { t: 'ごご', r: 'gogo', m: '오후', e: '🌇' },
        { t: 'おきます', r: 'okimasu', m: '일어나요', e: '⏰' },
        { t: 'ねます', r: 'nemasu', m: '자요', e: '😴' },
        { t: 'たべます', r: 'tabemasu', m: '먹어요', e: '🍚' },
        { t: 'いきます', r: 'ikimasu', m: '가요', e: '🚶' },
        { t: 'がっこう', r: 'gakkou', m: '학교', e: '🏫' },
        { t: 'あさごはん', r: 'asagohan', m: '아침밥', e: '🍳' }
      ],
      sentences: [
        { t: 'いまなんじですか。', r: 'ima nanji desu ka.', m: '지금 몇 시예요?', tiles: ['いま', 'なんじ', 'ですか。'] },
        { t: 'ごご3時です。', k: 'ごごさんじです。', r: 'gogo sanji desu.', m: '오후 세 시예요.', tiles: ['ごご', '3時', 'です。'] },
        { t: '6時におきます。', k: 'ろくじにおきます。', r: 'rokuji ni okimasu.', m: '여섯 시에 일어나요.', tiles: ['6時', 'に', 'おきます。'] },
        { t: 'あさごはんをたべます。', r: 'asagohan o tabemasu.', m: '아침밥을 먹어요.', tiles: ['あさごはん', 'を', 'たべます。'] },
        { t: '8時はんにがっこうへいきます。', k: 'はちじはんにがっこうへいきます。', r: 'hachiji han ni gakkou e ikimasu.', m: '여덟 시 반에 학교에 가요.', tiles: ['8時はん', 'に', 'がっこう', 'へ', 'いきます。'], alts: ['がっこうへ8時はんにいきます。'] },
        { t: '今日は11時にねます。', k: 'きょうはじゅういちじにねます。', r: 'kyou wa juuichiji ni nemasu.', m: '오늘은 열한 시에 자요.', tiles: ['今日', 'は', '11時', 'に', 'ねます。'] },
        { t: 'あしたもがっこうへいきます。', r: 'ashita mo gakkou e ikimasu.', m: '내일도 학교에 가요.', tiles: ['あした', 'も', 'がっこう', 'へ', 'いきます。'] },
        { t: 'なんじにおきますか。', r: 'nanji ni okimasu ka.', m: '몇 시에 일어나요?', tiles: ['なんじ', 'に', 'おきますか。'] }
      ],
      tip: {
        title: '몇 시에 ~時に(ji ni)',
        body: '\'~시\'는 숫자 뒤에 時(じ)를 붙여요. 4시는 よじ, 7시는 しちじ, 9시는 くじ로 읽는 것에 주의해요. \'~시에\'라고 할 때는 뒤에 に를 붙이면 돼요.',
        ex: [
          { t: '4時', k: 'よじ', r: 'yoji', m: '네 시' },
          { t: '9時におきます。', k: 'くじにおきます。', r: 'kuji ni okimasu.', m: '아홉 시에 일어나요.' }
        ]
      },
      dialogue: {
        scene: '아침 등굣길에 친구를 만나서',
        cast: { A: '하루토', B: '서연' },
        lines: [
          { who: 'A', t: 'おはようございます。', r: 'ohayou gozaimasu.', m: '안녕하세요.' },
          { who: 'B', t: 'おはようございます。今日ははやいですね。', k: 'おはようございます。きょうははやいですね。', r: 'ohayou gozaimasu. kyou wa hayai desu ne.', m: '안녕하세요. 오늘은 일찍 나왔네요.' },
          { who: 'A', t: 'はい、6時におきました。', k: 'はい、ろくじにおきました。', r: 'hai, rokuji ni okimashita.', m: '네, 여섯 시에 일어났어요.' },
          { who: 'B', t: 'あさごはんはたべましたか。', r: 'asagohan wa tabemashita ka.', m: '아침은 먹었어요?' },
          { who: 'A', t: 'いいえ、まだです。いまなんじですか。', r: 'iie, mada desu. ima nanji desu ka.', m: '아니요, 아직이요. 지금 몇 시예요?' },
          { who: 'B', t: '8時です。じゅぎょうは9時からです。', k: 'はちじです。じゅぎょうはくじからです。', r: 'hachiji desu. jugyou wa kuji kara desu.', m: '여덟 시예요. 수업은 아홉 시부터예요.' },
          { who: 'A', t: 'じゃあ、いっしょにたべましょう。', r: 'jaa, issho ni tabemashou.', m: '그럼 같이 먹어요.' }
        ],
        quiz: [
          { q: '하루토는 몇 시에 일어났나요?', c: ['여섯 시', '일곱 시', '여덟 시'], a: 0 },
          { q: '수업은 몇 시에 시작하나요?', c: ['여덟 시', '아홉 시', '열 시'], a: 1 }
        ]
      }
    },

    // ───────── 6일차 ─────────
    {
      day: 6,
      title: '길 찾기와 장소',
      goal: '장소가 어디인지 묻고 길 안내를 알아들을 수 있어요.',
      words: [
        { t: 'えき', r: 'eki', m: '역', e: '🚉' },
        { t: 'トイレ', r: 'toire', m: '화장실', e: '🚻' },
        { t: 'どこ', r: 'doko', m: '어디', e: '❓' },
        { t: 'ここ', r: 'koko', m: '여기', e: '👇' },
        { t: 'あそこ', r: 'asoko', m: '저기', e: '👉' },
        { t: '右', k: 'みぎ', r: 'migi', m: '오른쪽', e: '➡️' },
        { t: '左', k: 'ひだり', r: 'hidari', m: '왼쪽', e: '⬅️' },
        { t: 'まっすぐ', r: 'massugu', m: '똑바로, 쭉', e: '⬆️' },
        { t: 'ちかい', r: 'chikai', m: '가깝다', e: '📍' },
        { t: 'とおい', r: 'tooi', m: '멀다', e: '🏔️' },
        { t: 'コンビニ', r: 'konbini', m: '편의점', e: '🏪' },
        { t: 'びょういん', r: 'byouin', m: '병원', e: '🏥' }
      ],
      sentences: [
        { t: 'トイレはどこですか。', r: 'toire wa doko desu ka.', m: '화장실은 어디예요?', tiles: ['トイレ', 'は', 'どこ', 'ですか。'] },
        { t: 'すみません、えきはどこですか。', r: 'sumimasen, eki wa doko desu ka.', m: '실례합니다, 역은 어디예요?', tiles: ['すみません、', 'えき', 'は', 'どこ', 'ですか。'] },
        { t: 'まっすぐいってください。', r: 'massugu itte kudasai.', m: '쭉 가세요.', tiles: ['まっすぐ', 'いって', 'ください。'] },
        { t: '右にまがってください。', k: 'みぎにまがってください。', r: 'migi ni magatte kudasai.', m: '오른쪽으로 도세요.', tiles: ['右', 'に', 'まがって', 'ください。'] },
        { t: 'コンビニは左にあります。', k: 'コンビニはひだりにあります。', r: 'konbini wa hidari ni arimasu.', m: '편의점은 왼쪽에 있어요.', tiles: ['コンビニ', 'は', '左', 'に', 'あります。'] },
        { t: 'ここからちかいですか。', r: 'koko kara chikai desu ka.', m: '여기서 가까워요?', tiles: ['ここ', 'から', 'ちかい', 'ですか。'] },
        { t: 'あそこにびょういんがあります。', r: 'asoko ni byouin ga arimasu.', m: '저기에 병원이 있어요.', tiles: ['あそこ', 'に', 'びょういん', 'が', 'あります。'], alts: ['びょういんがあそこにあります。'] },
        { t: 'えきはちょっととおいです。', r: 'eki wa chotto tooi desu.', m: '역은 좀 멀어요.', tiles: ['えき', 'は', 'ちょっと', 'とおい', 'です。'] }
      ],
      tip: {
        title: '어디예요? ~はどこですか',
        body: '장소를 물을 때는 \'장소 + は + どこですか\'라고 해요. 대답할 때는 \'右にあります(오른쪽에 있어요)\'처럼 に와 あります를 써요. 길을 알려 줄 때는 \'~てください(~하세요)\'를 많이 들을 수 있어요.',
        ex: [
          { t: 'トイレはどこですか。', r: 'toire wa doko desu ka.', m: '화장실은 어디예요?' },
          { t: '左にあります。', k: 'ひだりにあります。', r: 'hidari ni arimasu.', m: '왼쪽에 있어요.' }
        ]
      },
      dialogue: {
        scene: '도쿄 거리에서 길을 물으며',
        cast: { A: '민호', B: '사토' },
        lines: [
          { who: 'A', t: 'すみません、えきはどこですか。', r: 'sumimasen, eki wa doko desu ka.', m: '실례합니다, 역은 어디예요?' },
          { who: 'B', t: 'えきですか。このみちをまっすぐいってください。', r: 'eki desu ka. kono michi o massugu itte kudasai.', m: '역이요? 이 길로 쭉 가세요.' },
          { who: 'A', t: 'ここからちかいですか。', r: 'koko kara chikai desu ka.', m: '여기서 가까워요?' },
          { who: 'B', t: 'はい、5ふんぐらいです。コンビニのところで右にまがってください。', k: 'はい、ごふんぐらいです。コンビニのところでみぎにまがってください。', r: 'hai, gofun gurai desu. konbini no tokoro de migi ni magatte kudasai.', m: '네, 5분쯤이에요. 편의점이 있는 곳에서 오른쪽으로 도세요.' },
          { who: 'A', t: 'わかりました。それから、トイレはどこですか。', r: 'wakarimashita. sorekara, toire wa doko desu ka.', m: '알겠어요. 그리고 화장실은 어디예요?' },
          { who: 'B', t: 'えきの中にあります。', k: 'えきのなかにあります。', r: 'eki no naka ni arimasu.', m: '역 안에 있어요.' },
          { who: 'A', t: 'ありがとうございます。', r: 'arigatou gozaimasu.', m: '고맙습니다.' }
        ],
        quiz: [
          { q: '편의점이 있는 곳에서 어느 쪽으로 돌아야 하나요?', c: ['왼쪽', '오른쪽', '뒤쪽'], a: 1 },
          { q: '역까지 얼마나 걸리나요?', c: ['5분쯤', '10분쯤', '30분쯤'], a: 0 }
        ]
      }
    },

    // ───────── 7일차 ─────────
    {
      day: 7,
      title: '쇼핑과 여행',
      goal: '값을 비교하며 물건을 사고, 지난 6일 동안 배운 표현을 함께 써 볼 수 있어요.',
      words: [
        { t: 'かいます', r: 'kaimasu', m: '사요', e: '🛍️' },
        { t: 'たかい', r: 'takai', m: '비싸다', e: '💸' },
        { t: 'やすい', r: 'yasui', m: '싸다', e: '🏷️' },
        { t: 'すき', r: 'suki', m: '좋아함', e: '❤️' },
        { t: '大きい', k: 'おおきい', r: 'ookii', m: '크다', e: '🐘' },
        { t: '小さい', k: 'ちいさい', r: 'chiisai', m: '작다', e: '🐜' },
        { t: 'かわいい', r: 'kawaii', m: '귀엽다, 예쁘다', e: '🥰' },
        { t: 'おみやげ', r: 'omiyage', m: '기념품, 선물', e: '🎁' },
        { t: 'Tシャツ', r: 'tiishatsu', m: '티셔츠', e: '👕' },
        { t: 'ぼうし', r: 'boushi', m: '모자', e: '🧢' },
        { t: 'かばん', r: 'kaban', m: '가방', e: '👜' },
        { t: 'りょこう', r: 'ryokou', m: '여행', e: '✈️' }
      ],
      sentences: [
        { t: 'このかばんはたかいです。', r: 'kono kaban wa takai desu.', m: '이 가방은 비싸요.', tiles: ['この', 'かばん', 'は', 'たかい', 'です。'] },
        { t: 'このぼうしはやすいですね。', r: 'kono boushi wa yasui desu ne.', m: '이 모자는 싸네요.', tiles: ['この', 'ぼうし', 'は', 'やすい', 'ですね。'] },
        { t: '私はりょこうがすきです。', k: 'わたしはりょこうがすきです。', r: 'watashi wa ryokou ga suki desu.', m: '저는 여행을 좋아해요.', tiles: ['私', 'は', 'りょこう', 'が', 'すきです。'] },
        { t: 'おみやげをかいます。', r: 'omiyage o kaimasu.', m: '기념품을 사요.', tiles: ['おみやげ', 'を', 'かいます。'] },
        { t: 'もっと大きいのはありますか。', k: 'もっとおおきいのはありますか。', r: 'motto ookii no wa arimasu ka.', m: '더 큰 거 있어요?', tiles: ['もっと', '大きい', 'のは', 'ありますか。'] },
        { t: 'このTシャツはかわいいです。', r: 'kono tiishatsu wa kawaii desu.', m: '이 티셔츠는 예뻐요.', tiles: ['この', 'Tシャツ', 'は', 'かわいい', 'です。'] },
        { t: 'ちょっと小さいです。', k: 'ちょっとちいさいです。', r: 'chotto chiisai desu.', m: '좀 작아요.', tiles: ['ちょっと', '小さい', 'です。'] },
        { t: 'ぜんぶでいくらですか。', r: 'zenbu de ikura desu ka.', m: '전부 얼마예요?', tiles: ['ぜんぶ', 'で', 'いくら', 'ですか。'] }
      ],
      tip: {
        title: '좋아해요 ~がすきです',
        body: '\'좋아해요\'는 すきです라고 해요. 좋아하는 대상 뒤에는 を가 아니라 が를 붙이는 것에 주의해요. 물건을 고를 때는 もっと(더)를 붙여 \'もっとやすいの(더 싼 것)\'처럼 말할 수 있어요.',
        ex: [
          { t: '私はりょこうがすきです。', k: 'わたしはりょこうがすきです。', r: 'watashi wa ryokou ga suki desu.', m: '저는 여행을 좋아해요.' },
          { t: 'もっとやすいのはありますか。', r: 'motto yasui no wa arimasu ka.', m: '더 싼 거 있어요?' }
        ]
      },
      dialogue: {
        scene: '교토의 기념품 가게에서',
        cast: { A: '점원', B: '유나' },
        lines: [
          { who: 'A', t: 'いらっしゃいませ。', r: 'irasshaimase.', m: '어서 오세요.' },
          { who: 'B', t: 'こんにちは。ははへのおみやげをさがしています。', r: 'konnichiwa. haha e no omiyage o sagashite imasu.', m: '안녕하세요. 어머니께 드릴 기념품을 찾고 있어요.' },
          { who: 'A', t: 'このかばんはどうですか。', r: 'kono kaban wa dou desu ka.', m: '이 가방은 어떠세요?' },
          { who: 'B', t: 'かわいいですね。いくらですか。', r: 'kawaii desu ne. ikura desu ka.', m: '예쁘네요. 얼마예요?' },
          { who: 'A', t: '3000円です。', k: 'さんぜんえんです。', r: 'sanzen en desu.', m: '3000엔이에요.' },
          { who: 'B', t: 'ちょっとたかいですね。もっとやすいのはありますか。', r: 'chotto takai desu ne. motto yasui no wa arimasu ka.', m: '좀 비싸네요. 더 싼 거 있어요?' },
          { who: 'A', t: 'このハンカチは800円です。', k: 'このハンカチははっぴゃくえんです。', r: 'kono hankachi wa happyaku en desu.', m: '이 손수건은 800엔이에요.' },
          { who: 'B', t: 'じゃあ、それをふたつください。', r: 'jaa, sore o futatsu kudasai.', m: '그럼 그거 두 개 주세요.' }
        ],
        quiz: [
          { q: '유나는 누구에게 줄 기념품을 찾고 있나요?', c: ['아버지', '어머니', '친구'], a: 1 },
          { q: '유나가 결국 산 것은 무엇인가요?', c: ['가방 한 개', '손수건 두 개', '모자 두 개'], a: 1 }
        ]
      }
    }
  ]
};
