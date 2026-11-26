window.COURSE = window.COURSE || {};
COURSE.en = {
  lang: 'en', name: '영어', flag: '🇺🇸', tts: 'en-US',
  days: [
    // ---------------- Day 1 ----------------
    {
      day: 1,
      title: '인사와 자기소개',
      goal: '처음 만난 사람과 인사하고 이름과 나라를 말할 수 있어요.',
      words: [
        { t: "hello", r: '', m: '안녕하세요', e: '👋' },
        { t: "hi", r: '', m: '안녕(가벼운 인사)', e: '🙋' },
        { t: "name", r: '', m: '이름', e: '📛' },
        { t: "nice", r: '', m: '좋은, 반가운', e: '😊' },
        { t: "meet", r: '', m: '만나다', e: '🤝' },
        { t: "thank you", r: '', m: '고마워요', e: '🙏' },
        { t: "Korea", r: '', m: '한국', e: '🇰🇷' },
        { t: "America", r: '', m: '미국', e: '🇺🇸' },
        { t: "from", r: '', m: '~에서(온)', e: '🧭' },
        { t: "student", r: '', m: '학생', e: '🎓' },
        { t: "teacher", r: '', m: '선생님', e: '👩‍🏫' },
        { t: "goodbye", r: '', m: '안녕히 가세요, 잘 가요', e: '🖐️' }
      ],
      sentences: [
        { t: "Hello, my name is Mina.", r: '', m: '안녕하세요, 제 이름은 미나예요.', tiles: ["Hello,", "my", "name", "is", "Mina."] },
        { t: "Nice to meet you.", r: '', m: '만나서 반가워요.', tiles: ["Nice", "to", "meet", "you."] },
        { t: "What's your name?", r: '', m: '이름이 뭐예요?', tiles: ["What's", "your", "name?"] },
        { t: "I'm from Korea.", r: '', m: '저는 한국에서 왔어요.', tiles: ["I'm", "from", "Korea."] },
        { t: "Where are you from?", r: '', m: '어디에서 왔어요?', tiles: ["Where", "are", "you", "from?"] },
        { t: "I'm a student.", r: '', m: '저는 학생이에요.', tiles: ["I'm", "a", "student."] },
        { t: "Thank you so much.", r: '', m: '정말 고마워요.', tiles: ["Thank", "you", "so", "much."] },
        { t: "Goodbye, see you later.", r: '', m: '잘 가요, 나중에 봐요.', tiles: ["Goodbye,", "see", "you", "later."] }
      ],
      tip: {
        title: "I'm = I am",
        body: "영어로 '저는 ~예요'는 I am ~ 이라고 해요. 말할 때는 보통 둘을 줄여서 I'm이라고 하지요. 이름, 나라, 하는 일을 모두 I'm 뒤에 붙이면 돼요.",
        ex: [
          { t: "I'm Mina.", r: '', m: '저는 미나예요.' },
          { t: "I'm from Korea.", r: '', m: '저는 한국에서 왔어요.' },
          { t: "I'm a teacher.", r: '', m: '저는 선생님이에요.' }
        ]
      },
      dialogue: {
        scene: '어학원 첫 수업 날, 옆자리 사람과',
        cast: { A: '민준', B: '에마' },
        lines: [
          { who: 'A', t: "Hi! I'm Minjun.", r: '', m: '안녕하세요! 저는 민준이에요.' },
          { who: 'B', t: "Hello, Minjun. My name is Emma.", r: '', m: '안녕하세요, 민준 씨. 제 이름은 에마예요.' },
          { who: 'A', t: "Nice to meet you, Emma.", r: '', m: '만나서 반가워요, 에마 씨.' },
          { who: 'B', t: "Nice to meet you, too. Where are you from?", r: '', m: '저도 만나서 반가워요. 어디에서 왔어요?' },
          { who: 'A', t: "I'm from Korea. And you?", r: '', m: '한국에서 왔어요. 에마 씨는요?' },
          { who: 'B', t: "I'm from America. I'm a teacher here.", r: '', m: '저는 미국에서 왔어요. 여기서 선생님으로 일해요.' },
          { who: 'A', t: "Oh, cool! I'm a student here.", r: '', m: '오, 멋져요! 저는 여기 학생이에요.' },
          { who: 'B', t: "Great! See you in class.", r: '', m: '좋네요! 수업 시간에 봐요.' }
        ],
        quiz: [
          { q: '에마는 어느 나라에서 왔나요?', c: ['미국', '한국', '영국'], a: 0 },
          { q: '민준은 어학원에서 무엇인가요?', c: ['선생님', '학생', '요리사'], a: 1 }
        ]
      }
    },

    // ---------------- Day 2 ----------------
    {
      day: 2,
      title: '숫자와 나이·연락처',
      goal: '1부터 10까지 세고 나이와 전화번호를 말할 수 있어요.',
      words: [
        { t: "one", r: '', m: '1, 하나', e: '1️⃣' },
        { t: "two", r: '', m: '2, 둘', e: '2️⃣' },
        { t: "three", r: '', m: '3, 셋', e: '3️⃣' },
        { t: "four", r: '', m: '4, 넷', e: '4️⃣' },
        { t: "five", r: '', m: '5, 다섯', e: '5️⃣' },
        { t: "six", r: '', m: '6, 여섯', e: '6️⃣' },
        { t: "seven", r: '', m: '7, 일곱', e: '7️⃣' },
        { t: "eight", r: '', m: '8, 여덟', e: '8️⃣' },
        { t: "nine", r: '', m: '9, 아홉', e: '9️⃣' },
        { t: "ten", r: '', m: '10, 열', e: '🔟' },
        { t: "phone number", r: '', m: '전화번호', e: '📱' },
        { t: "old", r: '', m: '나이가 ~인, 나이 든', e: '🎂' }
      ],
      sentences: [
        { t: "How old are you?", r: '', m: '몇 살이에요?', tiles: ["How", "old", "are", "you?"] },
        { t: "I'm twenty years old.", r: '', m: '저는 스무 살이에요.', tiles: ["I'm", "twenty", "years", "old."] },
        { t: "What's your phone number?", r: '', m: '전화번호가 뭐예요?', tiles: ["What's", "your", "phone", "number?"] },
        { t: "My phone number is 555-0198.", r: '', m: '제 전화번호는 555-0198이에요.', tiles: ["My", "phone", "number", "is", "555-0198."] },
        { t: "I have three cats.", r: '', m: '저는 고양이가 세 마리 있어요.', tiles: ["I", "have", "three", "cats."] },
        { t: "Can you say that again?", r: '', m: '다시 말해 줄래요?', tiles: ["Can", "you", "say", "that", "again?"] },
        { t: "Count from one to ten.", r: '', m: '1부터 10까지 세어 보세요.', tiles: ["Count", "from", "one", "to", "ten."] },
        { t: "Five plus four is nine.", r: '', m: '5 더하기 4는 9예요.', tiles: ["Five", "plus", "four", "is", "nine."] }
      ],
      tip: {
        title: '나이와 전화번호 말하기',
        body: "나이는 I'm 뒤에 숫자를 붙여 말해요. 뒤에 years old를 붙여도 되고 빼도 돼요. 전화번호는 숫자를 하나씩 읽고, 0은 흔히 oh(오)라고 읽어요.",
        ex: [
          { t: "I'm twenty-five.", r: '', m: '저는 스물다섯 살이에요.' },
          { t: "It's five-five-five, oh-one-nine-eight.", r: '', m: '555-0198이에요.' }
        ]
      },
      dialogue: {
        scene: '스터디 모임이 끝나고 연락처를 주고받으며',
        cast: { A: '지수', B: '라이언' },
        lines: [
          { who: 'B', t: "Jisu, what's your phone number?", r: '', m: '지수 씨, 전화번호가 뭐예요?' },
          { who: 'A', t: "It's 555-0173.", r: '', m: '555-0173이에요.' },
          { who: 'B', t: "Sorry, can you say that again?", r: '', m: '미안해요, 다시 말해 줄래요?' },
          { who: 'A', t: "Sure. Five, five, five, oh, one, seven, three.", r: '', m: '그럼요. 오, 오, 오, 공, 일, 칠, 삼이요.' },
          { who: 'B', t: "Thank you! How old are you, Jisu?", r: '', m: '고마워요! 지수 씨는 몇 살이에요?' },
          { who: 'A', t: "I'm twenty-one. And you?", r: '', m: '스물한 살이에요. 라이언 씨는요?' },
          { who: 'B', t: "I'm twenty-three. Nice to meet you, Jisu!", r: '', m: '저는 스물세 살이에요. 만나서 반가웠어요, 지수 씨!' }
        ],
        quiz: [
          { q: '지수는 몇 살인가요?', c: ['스물세 살', '스물한 살', '스무 살'], a: 1 },
          { q: '라이언이 지수에게 처음 물어본 것은 무엇인가요?', c: ['사는 곳', '이름', '전화번호'], a: 2 }
        ]
      }
    },

    // ---------------- Day 3 ----------------
    {
      day: 3,
      title: '카페·식당에서 주문',
      goal: '카페나 식당에서 먹고 싶은 것을 주문하고 값을 물을 수 있어요.',
      words: [
        { t: "water", r: '', m: '물', e: '💧' },
        { t: "coffee", r: '', m: '커피', e: '☕' },
        { t: "tea", r: '', m: '차', e: '🍵' },
        { t: "menu", r: '', m: '메뉴, 차림표', e: '📋' },
        { t: "this", r: '', m: '이것, 이', e: '👉' },
        { t: "please", r: '', m: '~ 주세요, 부탁해요', e: '🙇' },
        { t: "how much", r: '', m: '얼마', e: '💰' },
        { t: "dollar", r: '', m: '달러', e: '💵' },
        { t: "check", r: '', m: '계산서', e: '🧾' },
        { t: "sandwich", r: '', m: '샌드위치', e: '🥪' },
        { t: "hot", r: '', m: '뜨거운', e: '🔥' },
        { t: "cold", r: '', m: '차가운', e: '🧊' }
      ],
      sentences: [
        { t: "Can I see the menu?", r: '', m: '메뉴 좀 볼 수 있을까요?', tiles: ["Can", "I", "see", "the", "menu?"] },
        { t: "I'd like this, please.", r: '', m: '이걸로 주세요.', tiles: ["I'd", "like", "this,", "please."] },
        { t: "A hot coffee, please.", r: '', m: '뜨거운 커피 한 잔 주세요.', tiles: ["A", "hot", "coffee,", "please."] },
        { t: "Can I get some water?", r: '', m: '물 좀 주실 수 있어요?', tiles: ["Can", "I", "get", "some", "water?"] },
        { t: "How much is this?", r: '', m: '이거 얼마예요?', tiles: ["How", "much", "is", "this?"] },
        { t: "It's five dollars.", r: '', m: '5달러예요.', tiles: ["It's", "five", "dollars."] },
        { t: "Is the tea hot or cold?", r: '', m: '차는 따뜻한 거예요, 차가운 거예요?', tiles: ["Is", "the", "tea", "hot", "or", "cold?"] },
        { t: "Can I have the check?", r: '', m: '계산서 좀 주시겠어요?', tiles: ["Can", "I", "have", "the", "check?"] }
      ],
      tip: {
        title: '~, please',
        body: "원하는 것 뒤에 please만 붙여도 공손한 주문이 돼요. 조금 더 정중하게 말하고 싶으면 앞에 I'd like를 붙여요. I'd는 I would를 줄인 말이에요.",
        ex: [
          { t: "Water, please.", r: '', m: '물 주세요.' },
          { t: "I'd like a coffee.", r: '', m: '커피 한 잔 주세요.' }
        ]
      },
      dialogue: {
        scene: '뉴욕의 작은 카페에서',
        cast: { A: '샘(점원)', B: '하은' },
        lines: [
          { who: 'A', t: "Hi! What can I get you?", r: '', m: '안녕하세요! 뭘 드릴까요?' },
          { who: 'B', t: "Hi. Can I see the menu?", r: '', m: '안녕하세요. 메뉴 좀 볼 수 있을까요?' },
          { who: 'A', t: "Sure, here you go.", r: '', m: '그럼요, 여기 있어요.' },
          { who: 'B', t: "A hot coffee and a sandwich, please.", r: '', m: '뜨거운 커피 한 잔이랑 샌드위치 하나 주세요.' },
          { who: 'A', t: "Sure. Anything else?", r: '', m: '네. 더 필요한 건 없으세요?' },
          { who: 'B', t: "Can I get some water, too? How much is it?", r: '', m: '물도 좀 주실 수 있어요? 얼마예요?' },
          { who: 'A', t: "It's nine dollars.", r: '', m: '9달러예요.' },
          { who: 'B', t: "Here you go. Thank you!", r: '', m: '여기 있어요. 고마워요!' }
        ],
        quiz: [
          { q: '하은이 주문하지 않은 것은 무엇인가요?', c: ['차', '커피', '샌드위치'], a: 0 },
          { q: '모두 얼마였나요?', c: ['5달러', '10달러', '9달러'], a: 2 }
        ]
      }
    },

    // ---------------- Day 4 ----------------
    {
      day: 4,
      title: '가족과 친구 소개',
      goal: '가족과 친구를 소개하고 어떤 사람인지 말할 수 있어요.',
      words: [
        { t: "mom", r: '', m: '엄마', e: '👩' },
        { t: "dad", r: '', m: '아빠', e: '👨' },
        { t: "brother", r: '', m: '형, 오빠, 남동생', e: '👦' },
        { t: "sister", r: '', m: '언니, 누나, 여동생', e: '👧' },
        { t: "family", r: '', m: '가족', e: '👨‍👩‍👧' },
        { t: "friend", r: '', m: '친구', e: '🧑‍🤝‍🧑' },
        { t: "he", r: '', m: '그(남자)', e: '🙋‍♂️' },
        { t: "she", r: '', m: '그녀(여자)', e: '🙋‍♀️' },
        { t: "tall", r: '', m: '키가 큰', e: '🦒' },
        { t: "short", r: '', m: '키가 작은, 짧은', e: '📏' },
        { t: "kind", r: '', m: '친절한, 다정한', e: '💖' },
        { t: "funny", r: '', m: '재미있는, 웃긴', e: '😂' }
      ],
      sentences: [
        { t: "This is my mom.", r: '', m: '이분은 우리 엄마예요.', tiles: ["This", "is", "my", "mom."] },
        { t: "This is my friend Tom.", r: '', m: '이쪽은 제 친구 톰이에요.', tiles: ["This", "is", "my", "friend", "Tom."] },
        { t: "My dad is very tall.", r: '', m: '우리 아빠는 키가 아주 커요.', tiles: ["My", "dad", "is", "very", "tall."] },
        { t: "She is really kind.", r: '', m: '그분은 정말 친절해요.', tiles: ["She", "is", "really", "kind."] },
        { t: "He is very funny.", r: '', m: '그 사람은 정말 재미있어요.', tiles: ["He", "is", "very", "funny."] },
        { t: "I have one brother.", r: '', m: '저는 남자 형제가 한 명 있어요.', tiles: ["I", "have", "one", "brother."] },
        { t: "Do you have a sister?", r: '', m: '여자 형제가 있어요?', tiles: ["Do", "you", "have", "a", "sister?"] },
        { t: "My family is small.", r: '', m: '우리 가족은 식구가 적어요.', tiles: ["My", "family", "is", "small."] }
      ],
      tip: {
        title: 'brother와 sister',
        body: '영어의 brother는 형, 오빠, 남동생을 모두 뜻하고, sister는 언니, 누나, 여동생을 모두 뜻해요. 나이를 꼭 밝히고 싶을 때만 앞에 older(손위)나 younger(손아래)를 붙여요.',
        ex: [
          { t: "I have an older sister.", r: '', m: '저는 언니(누나)가 한 명 있어요.' },
          { t: "He is my younger brother.", r: '', m: '그 애는 제 남동생이에요.' }
        ]
      },
      dialogue: {
        scene: '휴대폰 속 가족사진을 보여 주며',
        cast: { A: '서연', B: '제이크' },
        lines: [
          { who: 'B', t: "Who is this?", r: '', m: '이 사람은 누구예요?' },
          { who: 'A', t: "This is my mom. And this is my dad.", r: '', m: '우리 엄마예요. 그리고 이분은 우리 아빠예요.' },
          { who: 'B', t: "Wow, your dad is very tall!", r: '', m: '와, 아버지가 키가 정말 크시네요!' },
          { who: 'A', t: "Yes, and he is really funny.", r: '', m: '네, 그리고 정말 재미있으세요.' },
          { who: 'B', t: "Do you have a brother or a sister?", r: '', m: '형제나 자매가 있어요?' },
          { who: 'A', t: "I have one sister. She is twelve.", r: '', m: '여동생이 한 명 있어요. 열두 살이에요.' },
          { who: 'B', t: "She looks kind.", r: '', m: '착해 보이네요.' },
          { who: 'A', t: "She is! She's my best friend.", r: '', m: '맞아요! 제일 친한 친구예요.' }
        ],
        quiz: [
          { q: '서연의 아빠는 어떤 사람인가요?', c: ['키가 작고 조용해요', '키가 크고 재미있어요', '친절하고 키가 작아요'], a: 1 },
          { q: '서연의 여동생은 몇 살인가요?', c: ['열두 살', '열 살', '스무 살'], a: 0 }
        ]
      }
    },

    // ---------------- Day 5 ----------------
    {
      day: 5,
      title: '시간과 하루 일과',
      goal: '지금 몇 시인지 묻고 하루 일과를 시간과 함께 말할 수 있어요.',
      words: [
        { t: "time", r: '', m: '시간', e: '⏰' },
        { t: "o'clock", r: '', m: '~시(정각)', e: '🕐' },
        { t: "morning", r: '', m: '아침, 오전', e: '🌅' },
        { t: "night", r: '', m: '밤', e: '🌙' },
        { t: "today", r: '', m: '오늘', e: '📅' },
        { t: "tomorrow", r: '', m: '내일', e: '🗓️' },
        { t: "get up", r: '', m: '일어나다', e: '🛏️' },
        { t: "eat", r: '', m: '먹다', e: '🍽️' },
        { t: "go", r: '', m: '가다', e: '🚶' },
        { t: "work", r: '', m: '일하다, 일', e: '💼' },
        { t: "school", r: '', m: '학교', e: '🏫' },
        { t: "sleep", r: '', m: '자다', e: '😴' }
      ],
      sentences: [
        { t: "What time is it?", r: '', m: '몇 시예요?', tiles: ["What", "time", "is", "it?"] },
        { t: "It's seven o'clock.", r: '', m: '7시예요.', tiles: ["It's", "seven", "o'clock."] },
        { t: "I get up at six.", r: '', m: '저는 6시에 일어나요.', tiles: ["I", "get", "up", "at", "six."] },
        { t: "I eat breakfast at eight.", r: '', m: '8시에 아침을 먹어요.', tiles: ["I", "eat", "breakfast", "at", "eight."] },
        { t: "I go to school by bus.", r: '', m: '저는 버스로 학교에 가요.', tiles: ["I", "go", "to", "school", "by", "bus."] },
        { t: "I work until six today.", r: '', m: '오늘은 6시까지 일해요.', tiles: ["I", "work", "until", "six", "today."] },
        { t: "I go to bed at eleven.", r: '', m: '저는 11시에 자요.', tiles: ["I", "go", "to", "bed", "at", "eleven."] },
        { t: "See you tomorrow morning.", r: '', m: '내일 아침에 봐요.', tiles: ["See", "you", "tomorrow", "morning."] }
      ],
      tip: {
        title: 'at + 시각',
        body: "'~시에'라고 할 때는 시각 앞에 at을 붙여요. o'clock은 정각일 때만 쓰고, 생략해도 돼요. 몇 분까지 말할 때는 숫자를 차례로 이어 읽으면 되지요.",
        ex: [
          { t: "I get up at seven.", r: '', m: '저는 7시에 일어나요.' },
          { t: "It's three thirty.", r: '', m: '3시 30분이에요.' }
        ]
      },
      dialogue: {
        scene: '회사 동료와 점심을 먹으며',
        cast: { A: '도윤', B: '미아' },
        lines: [
          { who: 'B', t: "What time do you get up, Doyun?", r: '', m: '도윤 씨는 몇 시에 일어나요?' },
          { who: 'A', t: "I get up at six. I go to the gym in the morning.", r: '', m: '6시에 일어나요. 아침에 헬스장에 가요.' },
          { who: 'B', t: "Wow, that's early! I get up at eight.", r: '', m: '와, 일찍 일어나네요! 저는 8시에 일어나요.' },
          { who: 'A', t: "What time do you go to bed?", r: '', m: '몇 시에 자요?' },
          { who: 'B', t: "At midnight. I watch TV at night.", r: '', m: '자정에요. 밤에 TV를 보거든요.' },
          { who: 'A', t: "I sleep at ten. Oh, what time is it now?", r: '', m: '저는 10시에 자요. 아, 지금 몇 시예요?' },
          { who: 'B', t: "It's one o'clock. Let's go back to work.", r: '', m: '1시예요. 이제 일하러 돌아가요.' },
          { who: 'A', t: "OK. Let's eat together tomorrow, too.", r: '', m: '좋아요. 내일도 같이 먹어요.' }
        ],
        quiz: [
          { q: '도윤은 몇 시에 일어나나요?', c: ['8시', '6시', '10시'], a: 1 },
          { q: '미아는 밤에 무엇을 하나요?', c: ['TV를 봐요', '헬스장에 가요', '일을 해요'], a: 0 }
        ]
      }
    },

    // ---------------- Day 6 ----------------
    {
      day: 6,
      title: '길 찾기와 장소',
      goal: '가고 싶은 곳이 어디인지 묻고 길 안내를 알아들을 수 있어요.',
      words: [
        { t: "station", r: '', m: '역', e: '🚉' },
        { t: "restroom", r: '', m: '화장실', e: '🚻' },
        { t: "where", r: '', m: '어디', e: '❓' },
        { t: "left", r: '', m: '왼쪽', e: '⬅️' },
        { t: "right", r: '', m: '오른쪽', e: '➡️' },
        { t: "straight", r: '', m: '똑바로, 곧장', e: '⬆️' },
        { t: "near", r: '', m: '가까운, 가까이', e: '📍' },
        { t: "far", r: '', m: '먼, 멀리', e: '🛤️' },
        { t: "bank", r: '', m: '은행', e: '🏦' },
        { t: "hospital", r: '', m: '병원', e: '🏥' },
        { t: "street", r: '', m: '거리, 길', e: '🛣️' },
        { t: "map", r: '', m: '지도', e: '🗺️' }
      ],
      sentences: [
        { t: "Where is the restroom?", r: '', m: '화장실이 어디예요?', tiles: ["Where", "is", "the", "restroom?"] },
        { t: "Where is the subway station?", r: '', m: '지하철역이 어디예요?', tiles: ["Where", "is", "the", "subway", "station?"] },
        { t: "Turn left at the bank.", r: '', m: '은행에서 왼쪽으로 도세요.', tiles: ["Turn", "left", "at", "the", "bank."] },
        { t: "Go straight and turn right.", r: '', m: '쭉 가서 오른쪽으로 도세요.', tiles: ["Go", "straight", "and", "turn", "right."] },
        { t: "Is it near here?", r: '', m: '여기서 가까워요?', tiles: ["Is", "it", "near", "here?"] },
        { t: "It's not far.", r: '', m: '멀지 않아요.', tiles: ["It's", "not", "far."] },
        { t: "It's next to the hospital.", r: '', m: '병원 옆에 있어요.', tiles: ["It's", "next", "to", "the", "hospital."] },
        { t: "Can you show me on the map?", r: '', m: '지도에서 보여 줄 수 있어요?', tiles: ["Can", "you", "show", "me", "on", "the", "map?"] }
      ],
      tip: {
        title: 'Excuse me로 말 걸기',
        body: '모르는 사람에게 길을 물을 때는 먼저 Excuse me라고 말을 걸어요. 우리말의 "실례합니다"와 같지요. 그다음 Where is ~?로 찾는 곳을 물으면 돼요.',
        ex: [
          { t: "Excuse me, where is the station?", r: '', m: '실례합니다, 역이 어디예요?' },
          { t: "Excuse me, is the bank near here?", r: '', m: '실례합니다, 은행이 여기서 가까워요?' }
        ]
      },
      dialogue: {
        scene: '시카고 거리에서 길을 물으며',
        cast: { A: '유진', B: '데이비드' },
        lines: [
          { who: 'A', t: "Excuse me. Where is the subway station?", r: '', m: '실례합니다. 지하철역이 어디예요?' },
          { who: 'B', t: "Go straight on this street.", r: '', m: '이 길로 쭉 가세요.' },
          { who: 'A', t: "Is it far?", r: '', m: '멀어요?' },
          { who: 'B', t: "No, it's not far. Turn right at the bank.", r: '', m: '아니요, 멀지 않아요. 은행에서 오른쪽으로 도세요.' },
          { who: 'A', t: "At the bank? Can you show me on the map?", r: '', m: '은행에서요? 지도에서 보여 줄 수 있어요?' },
          { who: 'B', t: "Sure. Look, it's here, next to the hospital.", r: '', m: '그럼요. 보세요, 여기 병원 옆이에요.' },
          { who: 'A', t: "Thank you so much!", r: '', m: '정말 고마워요!' },
          { who: 'B', t: "You're welcome. Have a nice day!", r: '', m: '천만에요. 좋은 하루 보내세요!' }
        ],
        quiz: [
          { q: '은행에서 어느 쪽으로 돌아야 하나요?', c: ['왼쪽', '오른쪽', '뒤쪽'], a: 1 },
          { q: '지하철역은 무엇 옆에 있나요?', c: ['병원', '은행', '학교'], a: 0 }
        ]
      }
    },

    // ---------------- Day 7 ----------------
    {
      day: 7,
      title: '쇼핑과 여행',
      goal: '가게에서 물건값을 묻고, 마음에 드는 것을 골라 살 수 있어요.',
      words: [
        { t: "buy", r: '', m: '사다', e: '🛍️' },
        { t: "expensive", r: '', m: '비싼', e: '💎' },
        { t: "cheap", r: '', m: '싼', e: '🏷️' },
        { t: "like", r: '', m: '좋아하다, 마음에 들다', e: '❤️' },
        { t: "shirt", r: '', m: '셔츠', e: '👕' },
        { t: "shoes", r: '', m: '신발', e: '👟' },
        { t: "size", r: '', m: '크기, 사이즈', e: '📐' },
        { t: "color", r: '', m: '색깔', e: '🎨' },
        { t: "trip", r: '', m: '여행', e: '✈️' },
        { t: "hotel", r: '', m: '호텔', e: '🏨' },
        { t: "ticket", r: '', m: '표, 티켓', e: '🎫' },
        { t: "card", r: '', m: '카드', e: '💳' }
      ],
      sentences: [
        { t: "I want to buy this shirt.", r: '', m: '이 셔츠를 사고 싶어요.', tiles: ["I", "want", "to", "buy", "this", "shirt."] },
        { t: "It's too expensive.", r: '', m: '너무 비싸요.', tiles: ["It's", "too", "expensive."] },
        { t: "Do you have a smaller size?", r: '', m: '더 작은 사이즈 있어요?', tiles: ["Do", "you", "have", "a", "smaller", "size?"] },
        { t: "I like this color.", r: '', m: '이 색깔이 마음에 들어요.', tiles: ["I", "like", "this", "color."] },
        { t: "These shoes are cheap.", r: '', m: '이 신발은 싸네요.', tiles: ["These", "shoes", "are", "cheap."] },
        { t: "Can I pay by card?", r: '', m: '카드로 계산할 수 있어요?', tiles: ["Can", "I", "pay", "by", "card?"] },
        { t: "I'm here on a trip.", r: '', m: '여행하러 왔어요.', tiles: ["I'm", "here", "on", "a", "trip."] },
        { t: "One ticket to Boston, please.", r: '', m: '보스턴행 표 한 장 주세요.', tiles: ["One", "ticket", "to", "Boston,", "please."] }
      ],
      tip: {
        title: 'too + 형용사',
        body: "too는 '너무'라는 뜻이에요. 형용사 앞에 붙이면 '너무 ~해서 곤란해요'라는 느낌이 들지요. 물건이 마음에 안 들 때 이유를 말하기 좋아요.",
        ex: [
          { t: "It's too big.", r: '', m: '너무 커요.' },
          { t: "These shoes are too small.", r: '', m: '이 신발은 너무 작아요.' }
        ]
      },
      dialogue: {
        scene: '여행 중에 들른 옷 가게에서',
        cast: { A: '소희', B: '릴리(점원)' },
        lines: [
          { who: 'B', t: "Hi! Can I help you?", r: '', m: '안녕하세요! 도와드릴까요?' },
          { who: 'A', t: "Hi. I like this shirt. How much is it?", r: '', m: '안녕하세요. 이 셔츠가 마음에 들어요. 얼마예요?' },
          { who: 'B', t: "It's forty dollars.", r: '', m: '40달러예요.' },
          { who: 'A', t: "Hmm, it's too expensive. Do you have anything cheaper?", r: '', m: '음, 너무 비싸네요. 더 싼 거 있어요?' },
          { who: 'B', t: "This blue one is twenty dollars.", r: '', m: '이 파란 건 20달러예요.' },
          { who: 'A', t: "Great! I'll buy it. Can I pay by card?", r: '', m: '좋아요! 그걸로 살게요. 카드로 계산할 수 있어요?' },
          { who: 'B', t: "Sure. Are you here on a trip?", r: '', m: '그럼요. 여행 오셨어요?' },
          { who: 'A', t: "Yes, I'm from Korea. Thank you so much!", r: '', m: '네, 한국에서 왔어요. 정말 고마워요!' }
        ],
        quiz: [
          { q: '소희가 산 셔츠는 얼마인가요?', c: ['40달러', '20달러', '9달러'], a: 1 },
          { q: '소희는 어떻게 계산하나요?', c: ['카드로', '현금으로', '휴대폰으로'], a: 0 }
        ]
      }
    }
  ]
};
