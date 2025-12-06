import { Content, User, UserStyle } from './types';

export const MOCK_USER: User = {
  uid: 'user_12345',
  email: 'demo@redigest.com',
  nickname: 'TrendSetter',
  isPremium: false,
  preferences: {
    style: UserStyle.Z,
    topics: ['tech', 'humor']
  },
  tokens: 5
};

export const MOCK_CONTENTS: Content[] = [
  {
    id: 'c1',
    redditUrl: 'https://reddit.com/r/technology',
    originalTitle: "AI models are getting smaller and more efficient, allowing them to run on local devices.",
    originalSubreddit: "r/technology",
    titleKo: "AI 모델의 소형화 및 효율화, 이제 로컬 기기에서도 실행 가능",
    summaryKo: "최근 인공지능 기술의 트렌드가 거대 모델에서 소형, 고효율 모델로 이동하고 있습니다. 이를 통해 클라우드 연결 없이 스마트폰이나 노트북 같은 개인 기기에서도 강력한 AI 기능을 사용할 수 있게 되었습니다. 이는 개인정보 보호와 속도 측면에서 큰 이점을 가집니다.",
    titleEn: "AI models shrinking and becoming efficient, now runnable on local devices",
    summaryEn: "The recent trend in AI technology is shifting from massive models to smaller, high-efficiency ones. This allows powerful AI functions to run on personal devices like smartphones or laptops without cloud connectivity, offering significant benefits in privacy and speed.",
    upvotes: 15400,
    commentsCount: 890,
    publishedAt: "2023-10-25T10:00:00Z",
    tags: ["Tech", "AI", "Future"],
    thumbnailUrl: "https://picsum.photos/400/250?random=1"
  },
  {
    id: 'c2',
    redditUrl: 'https://reddit.com/r/funny',
    originalTitle: "My cat learned how to open the fridge and now we have to lock it.",
    originalSubreddit: "r/funny",
    titleKo: "내 고양이가 냉장고 여는 법을 배웠어, 이제 잠가야 해",
    summaryKo: "글쓴이의 고양이가 우연히 냉장고 문을 여는 법을 터득했습니다. 처음에는 우연인 줄 알았으나, 밤마다 음식이 사라지는 것을 목격하고 결국 아동용 안전 잠금장치를 설치하게 되었다는 유머러스한 에피소드입니다.",
    titleEn: "My cat learned to open the fridge, so now we have to lock it",
    summaryEn: "The author's cat accidentally learned how to open the fridge door. At first, they thought it was a coincidence, but after seeing food disappear every night, they eventually had to install child safety locks. A humorous episode.",
    upvotes: 42000,
    commentsCount: 1200,
    publishedAt: "2023-10-26T14:30:00Z",
    tags: ["Funny", "Animals", "Life"],
    thumbnailUrl: "https://picsum.photos/400/250?random=2"
  },
  {
    id: 'c3',
    redditUrl: 'https://reddit.com/r/AskReddit',
    originalTitle: "What is a subtle sign that someone is actually really intelligent?",
    originalSubreddit: "r/AskReddit",
    titleKo: "누군가가 진짜 똑똑하다는 미묘한 신호는 무엇일까?",
    summaryKo: "사람들이 생각하는 지능의 신호에 대한 토론입니다. 가장 많은 공감을 얻은 답변은 '자신이 모르는 것을 기꺼이 인정하고 질문하는 태도', '복잡한 개념을 쉽게 설명하는 능력', '다른 사람의 말을 끊지 않고 경청하는 자세' 등이었습니다.",
    titleEn: "What is a subtle sign that someone is actually really intelligent?",
    summaryEn: "A discussion about signs of intelligence. The most upvoted answers included 'willingness to admit what they don't know and ask questions', 'ability to explain complex concepts simply', and 'listening without interrupting others'.",
    upvotes: 28000,
    commentsCount: 3500,
    publishedAt: "2023-10-27T09:15:00Z",
    tags: ["Discussion", "LifeHacks", "Social"],
    thumbnailUrl: "https://picsum.photos/400/250?random=3"
  }
];

export const TOSS_CLIENT_KEY = "test_ck_D5GePWvyJnrK0W0k6q8gLzN97Ejq"; // Public Test Key

export const TRANSLATIONS = {
  ko: {
    common: {
      loading: '로딩 중...',
      cancel: '취소',
      save: '저장',
      generate: 'AI 생성',
      generating: '생성 중...',
      error: '오류가 발생했습니다',
    },
    nav: {
      feed: '피드',
      dashboard: '대시보드',
      pricing: '요금제',
      premium: '프리미엄',
      free: '무료',
      upgrade: '프리미엄 업그레이드',
      signout: '로그아웃',
      signin: '로그인',
    },
    home: {
      title: '오늘의 요약',
      subtitle: '당신을 위해 큐레이션된 Reddit 인사이트.',
      categories: {
        all: '전체',
        tech: '테크',
        funny: '유머',
        discussion: '토론',
        news: '뉴스'
      }
    },
    card: {
      original: '원본',
      genz: 'Z세대',
      millennial: 'M세대',
      genx: 'X세대',
      create: '창작하기'
    },
    dashboard: {
      title: '대시보드',
      subtitle: '구독 및 창작물 관리',
      totalGen: '총 생성 수',
      tokens: '사용 가능 토큰',
      newsletter: '뉴스레터 상태',
      subscribed: '구독중',
      nextDigest: '다음 발송까지 4시간',
      activity: '활동 개요',
      recent: '최근 생성 내역',
      noContent: '아직 생성된 콘텐츠가 없습니다.',
      copy: '텍스트 복사',
      videoScript: '영상 스크립트',
      webtoonPrompt: '웹툰 프롬프트'
    },
    pricing: {
      title: 'Digest 경험을 업그레이드하세요',
      subtitle: '빠른 액세스, 무제한 AI 생성, 독점 스타일을 즐겨보세요.',
      basic: '베이직',
      premium: '프리미엄',
      free: '무료',
      currentPlan: '현재 플랜',
      upgradeNow: '지금 업그레이드',
      processing: '결제 진행 중...',
      secured: 'Toss Payments로 안전하게 결제',
      features: {
        daily: '매일 큐레이션 피드',
        basicAi: '기본 AI 번역',
        limit: '월 5회 AI 생성',
        early: '뉴스레터 조기 수신',
        allBasic: '베이직 모든 기능 포함',
        oneHourEarly: '1시간 빠른 뉴스레터',
        unlimited: '무제한 AI 스크립트 & 프롬프트',
        priority: '우선 지원'
      },
      recommended: '추천'
    },
    login: {
      title: '로그인',
      subtitle: '계정에 로그인하세요',
      email: '이메일',
      password: '비밀번호',
      submit: '로그인',
      demo: '데모 계정'
    },
    modal: {
      header: 'AI 크리에이티브 스튜디오',
      scriptTab: '영상 스크립트',
      promptTab: '웹툰 프롬프트',
      thinking: 'Gemini가 생각 중입니다...',
      placeholder: '생성 버튼을 눌러보세요',
      saveToDash: '대시보드에 저장'
    }
  },
  en: {
    common: {
      loading: 'Loading...',
      cancel: 'Cancel',
      save: 'Save',
      generate: 'Generate with AI',
      generating: 'Generating...',
      error: 'An error occurred',
    },
    nav: {
      feed: 'Feed',
      dashboard: 'Dashboard',
      pricing: 'Pricing',
      premium: 'Premium',
      free: 'Free',
      upgrade: 'Upgrade to Premium',
      signout: 'Sign Out',
      signin: 'Sign In',
    },
    home: {
      title: "Today's Digest",
      subtitle: 'Curated Reddit insights tailored for you.',
      categories: {
        all: 'All',
        tech: 'Tech',
        funny: 'Funny',
        discussion: 'Discussion',
        news: 'News'
      }
    },
    card: {
      original: 'Original',
      genz: 'Gen Z',
      millennial: 'Millennial',
      genx: 'Gen X',
      create: 'Create'
    },
    dashboard: {
      title: 'Dashboard',
      subtitle: 'Manage your subscription and creations.',
      totalGen: 'Total Generations',
      tokens: 'Available Tokens',
      newsletter: 'Newsletter Status',
      subscribed: 'Subscribed',
      nextDigest: 'Next digest in 4 hours',
      activity: 'Activity Overview',
      recent: 'Recent Generations',
      noContent: 'No content generated yet.',
      copy: 'Copy Text',
      videoScript: 'Video Script',
      webtoonPrompt: 'Webtoon Prompt'
    },
    pricing: {
      title: 'Upgrade Your Digest Experience',
      subtitle: 'Get earlier access, unlimited AI generations, and exclusive styles.',
      basic: 'Basic',
      premium: 'Premium',
      free: 'Free',
      currentPlan: 'Current Plan',
      upgradeNow: 'Upgrade Now',
      processing: 'Processing...',
      secured: 'Secured by Toss Payments',
      features: {
        daily: 'Daily curated feed',
        basicAi: 'Basic AI translations',
        limit: '5 AI generations / month',
        early: 'Early access newsletter',
        allBasic: 'Everything in Basic',
        oneHourEarly: '1-hour early newsletter delivery',
        unlimited: 'Unlimited AI Scripts & Prompts',
        priority: 'Priority Support'
      },
      recommended: 'RECOMMENDED'
    },
    login: {
      title: 'Re:Digest',
      subtitle: 'Sign in to your account',
      email: 'Email',
      password: 'Password',
      submit: 'Sign In',
      demo: 'Demo Account'
    },
    modal: {
      header: 'AI Creative Studio',
      scriptTab: 'Video Script',
      promptTab: 'Webtoon Prompt',
      thinking: 'Gemini is thinking...',
      placeholder: 'Click generate to create content',
      saveToDash: 'Save to Dashboard'
    }
  }
};