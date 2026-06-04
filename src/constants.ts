/**
 * constants.ts
 * Shared constants and structured data for the Korea AI Contents LAB website.
 */

export const IMAGES = {
  // Hotlinked user photo from the Google platform environment
  instructor: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwXZnOn2lIpICxr4jEy8DXZxIKqmbpG0hXPHe0VjBhTUE9yp5tzL2srS_p10rWt5Ehpder8pRjiUUmt0T7cygrq4va-Jx1FlDjGzP5ddz9Q0ZqBL_YRjgEmy-c0QMTDvmBBcXNR5pTHFu9LIFrPAINMWcDPAmX__AqH3DO8n0ingzt2ZlbVzWhScfp69ycNF61SEAfos7lsEbEQRCGUDfWw6vq_8zPFoD3wyyuIb3D_6h6NkK0gVcq1-GuA5gVolVj7oB_XQ87u73-",
  // Hotlinked QR Code from the Google platform environment
  qrCode: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLhxfTS0YRwQEw4ofJoK9uinK4FZvPnPgihvv78GYyfde1NJ5MstszxBCHOMKAtRG9RuGV570_t0YKBGTfge_GeH9199ruRFF72yOyFV6ZIvkOfcrCUkiigybI9A0TNxbCVUx2eoX28TIczNOXpzSQ4EDV9WjNOzy6Lm2qVYssBojnifBdVQlNvk6kRQdtED_JeNOxale4sY0EeJx8YjJ0KvNO88nDNDXFjdcSdpF7MEh623gUWMghnctIjNXw2XZxLyE3iQRPqhZA",
  // Fallback images in case local files are missing
  localInstructor: "./instructor.jpg",
  localLogo: "./Logo.png"
};

export interface ResumeData {
  name: string;
  badge: string;
  genderAge: string;
  birthYear: number;
  email: string;
  phone: string;
  address: string;
  summaryCards: {
    title: string;
    value: string;
    subText: string;
    iconName: string;
  }[];
  briefIntro: string[];
  coreCompetencies: string[];
  skills: string[];
}

export const RESUME_DATA: ResumeData = {
  name: "최형욱",
  badge: "경력",
  genderAge: "남, 1971 (54세)",
  birthYear: 1971,
  email: "solaji@naver.com",
  phone: "010-3004-9869",
  address: "(07287) 서울 영등포구 도림로145길",
  summaryCards: [
    {
      title: "경력",
      value: "HFR Mobile",
      subText: "총 27년",
      iconName: "Briefcase"
    },
    {
      title: "학력",
      value: "인하대학교",
      subText: "대학교(4년) 졸업",
      iconName: "GraduationCap"
    },
    {
      title: "희망연봉",
      value: "회사내규에 따름",
      subText: "협의 가능",
      iconName: "DollarSign"
    },
    {
      title: "포트폴리오",
      value: "-",
      subText: "상세자료 제공가능",
      iconName: "FolderOpen"
    }
  ],
  briefIntro: [
    "25년 이상 유무선 통신 및 네트워크 분야에서 개발과 검증 업무를 수행해 온 실무형 엔지니어입니다.",
    "LG전자에서 NMS 및 Router 개발을 시작으로, 지피시스에서는 GPON OLT 및 Layer3 기반 네트워크 소프트웨어 개발을 수행하였으며, 이후 HFR Mobile에서는 OPEN RAN 장비 검증 및 일본 상용화 지원 프로젝트에 참여하였습니다.",
    "특히, NMS, Router, GPON OLT, OPEN RAN 등 다양한 통신 인프라 환경을 경험하며 개발·검증·운영 전반에 대한 이해를 쌓아왔습니다. 현장 이슈 분석과 문제 해결 역량을 기반으로 실제 서비스 환경에서 안정적으로 운영 가능한 시스템 구축에 강점을 가지고 있습니다.",
    "또한 다양한 협업 프로젝트를 수행하며 개발 조직과 검증 조직, 운영 환경 간의 커뮤니케이션 경험을 축적하였으며, 변화하는 네트워크 기술 환경 속에서도 꾸준히 새로운 기술을 학습하고 실무에 적용해왔습니다.",
    "앞으로도 안정성과 실무 경험을 바탕으로 조직에 기여할 수 있는 Telecom Software Engineer로 성장해 나가고자 합니다."
  ],
  coreCompetencies: [
    "25년 이상 통신 네트워크 실무 경험",
    "유무선 통합 네트워크 이해",
    "개발 + 검증 + 운영 경험 보유",
    "BMT 및 상용화 대응 가능",
    "장기 프로젝트 수행 안정성 및 현장 대응 경험"
  ],
  skills: [
    "Linux", "CentOS", "기술지원", "Network & Telecom", "C++",
    "Linux Environment", "System Integration", "Network Software Development",
    "OPEN RAN Validation", "BMT 대응", "Service Stability Verification",
    "Technical Communication", "Customer / Partner 대응",
    "일본 상용화 대응 경험", "Lucent 협업 프로젝트", "C"
  ]
};

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  duration: string;
  target: string;
  features: string[];
  curriculum: {
    week: string;
    topic: string;
    details: string[];
  }[];
}

export const COURSES_DATA: Course[] = [
  {
    id: "ai-content",
    title: "생성형 AI 비즈니스 실무 마스터 클래스",
    subtitle: "Generative AI Workflow & Automation",
    tag: "AI & Automation",
    description: "LLM, AI 에이전트, 프롬프트 엔지니어링 및 생성형 AI 도구를 활용하여 비즈니스 업무 생산성을 극대화하고, 자동화 파이프라인을 구축하는 한국AI콘텐츠연구소 시그니처 과정입니다.",
    duration: "6주 과정 (주말/평일 선택)",
    target: "AI를 실무에 도입하고자 하는 재직자, 실무 자동화가 필요한 1인 창업가, 콘텐츠 개발자",
    features: [
      "국내 최신 LLM API 연동 및 맞춤형 프롬프트 라이브러리 제공",
      "업무 자동화를 위한 Make / Zapier 통합 노코드 연동 실습",
      "마케팅 콘텐츠, 이미지, 영상 제작 및 자동 배포 파이프라인 구축"
    ],
    curriculum: [
      {
        week: "01주차",
        topic: "생성형 AI 기본 생태계 및 LLM 프롬프트 디자인 마스터",
        details: ["ChatGPT, Claude, Gemini 플랫폼별 특징 분석", "컨텍스트 학습과 소수샷(Few-shot) 프롬프팅 구조 이해", "실무 에러 및 할루시네이션(Hallucination) 제어 전략"]
      },
      {
        week: "02주차",
        topic: "업무 생산성 자동화 & 노코드 에이전트 구축",
        details: ["Make/Zapier를 활용한 이메일 및 보고서 자동 초안 작성", "AI 기반 노션 데이터베이스 관리 및 커스텀 ChatGPTs 제작", "웹 스크래핑 데이터 요약 및 분석 자동화 구축"]
      },
      {
        week: "03주차",
        topic: "AI 비하인드 세일즈 & 맞춤형 웹앱 개발 맛보기",
        details: ["V0 및 Lovable을 활용한 초고속 프론트엔드 UI 프로토타이핑", "Cursor AI / GitHub Copilot 기반 소스코드 디버깅 및 가이드", "실무용 데이터 대시보드 구축과 클라우드 배포"]
      },
      {
        week: "04주차",
        topic: "고급 멀티미디어 AI 콘텐츠 제네레이션",
        details: ["Midjourney 및 Stable Diffusion 실무 맞춤형 프롬프트 기법", "ElevenLabs 기반 AI 목소리 합성 및 오디오 생성 기법", "Sora, Luma 등 비디오 생성 AI 결합 프로덕션 워크플로우"]
      }
    ]
  },
  {
    id: "telecom-openran",
    title: "5G / 차세대 통신 네트워크 및 Open RAN 실무 과정",
    subtitle: "Advanced Telecom Infrastructure & Validation",
    tag: "Telecom & Network",
    description: "27년 차 통신 네트워크 엔지니어 최형욱 소장의 핵심 노하우를 바탕으로, 가상화 기지국(vRAN) 및 개방형 무선 센서 네트워크(Open RAN) 검증, 상용화, BMT 대응을 마스터하는 스페셜리스트 양성 과정입니다.",
    duration: "8주 과정 (전문가 트랙)",
    target: "네트워크 소프트웨어 개발자, 5G 인프라 검증 엔지니어, 통신사 이직 준비생",
    features: [
      "실제 국내외 일본 상용망 프로젝트 투입 장비 기반 아키텍처 학습",
      "Multi-vendor 상호 운용성 검증(BMT) 핵심 테스트 시나리오 분석",
      "Layer 2/3 프로토콜과 가상 네트워크 환경 트러블슈팅 세션 수록"
    ],
    curriculum: [
      {
        week: "01주차",
        topic: "모바일 네트워크 아키텍처 및 3GPP 표준 기술 동향",
        details: ["4G LTE 대비 5G NR 핵심 변경 규격 이해", "gNodeB, Core Network 컴포넌트별 메시지 플로우", "SDN/NFV 기반 가상화 플랫폼 인프라 기초"]
      },
      {
        week: "02주차",
        topic: "Open RAN 규격 및 멀티벤더 인터페이스 핵심 분석",
        details: ["O-RAN 얼라이언스 아키텍처와 WG 규격 학습", "RU, DU, CU 분리 인터페이스 오픈 프론트홀 사양", "RIC(RAN Intelligent Controller) 기술 개념 및 서비스 개요"]
      },
      {
        week: "03주차",
        topic: "검증 시나리오 설계 및 BMT 실무 레시피",
        details: ["프로토콜 측정 장비 활용 및 시그널링 분석", "BMT(벤치마크 테스트) 시나리오 작성 및 로그 파싱 기법", "성능 측정 지표(Throughput, Latency) 최적화 튜닝"]
      },
      {
        week: "04주차",
        topic: "실무 환경 트러블슈팅 사례 분석 & 종합 디스커션",
        details: ["글로벌 일본 상용망 대응 시 발생한 품질 이슈 케이스", "멀티벤더 연동 실패 에러 로그 리더십 및 조치 방안", "현장 엔지니어 대응 및 파트너사 기술 커뮤니케이션 가이드"]
      }
    ]
  },
  {
    id: "cpp-system-linux",
    title: "Enterprise C++ & 리눅스 핵심 네트워크 시스템 프로그래밍",
    subtitle: "High-Performance Modern System Software Development",
    tag: "System software",
    description: "리눅스 OS 환경에서 최첨단 대용량 데이터 처리, 멀티스레드 기반 비동기 소켓 프로그래밍 및 대규모 네트워크 솔루션(GPON OLT, Router) 핵심 코어를 안전하게 빌드하고 튜닝하는 실무 최적화 과정입니다.",
    duration: "8주 과정 (고급 개발자 트랙)",
    target: "C/C++ 기반 고성능 서버 구축이 필요한 개발자, 임베디드 리눅스 실무 역량을 강화하고 싶은 전공자",
    features: [
      "실제 NMS 및 대용량 라우터 구조를 오마주한 실습 프로젝트 수행",
      "메모리 리크 제거, 멀티스레드 레이스 컨디션 해결 및 안정성 검증",
      "GDB 디버깅, Valgrind 메모리 프로파일링 실무 활용 테크닉 제공"
    ],
    curriculum: [
      {
        week: "01주차",
        topic: "Modern C++ 핵심 기능 및 리눅스 시스템 호출 아키텍처",
        details: ["스마트 포인터와 RAII 디자인 패턴을 통한 메모리 안전 보장", "리눅스 가상 메모리 레이아웃 구조와 시스템 호출 원리", "POSIX 표준 스레드(pthread) 및 std::thread 비교 분석"]
      },
      {
        week: "02주차",
        topic: "고성능 멀티스레딩 & 비동기 동기화 튜닝",
        details: ["동시다발적 뮤텍스 레이스 컨디션 소거법", "락-프리(Lock-Free) 큐 및 조건 변수를 통한 스레딩 최적화", "대규모 요청 처리를 위한 스레드 풀(Thread Pool) 라이브러리 제작"]
      },
      {
        week: "03주차",
        topic: "고속 리눅스 소켓 통신 및 에폭(epoll) 이벤트 드리븐 아키텍처",
        details: ["블로킹 대 비블로킹 소켓 모델 설계 전략", "epoll 멀티플렉싱 API 기반 싱글스레드/멀티스레드 고속 소켓 웹서버 빌드", "Keep-Alive 제어 및 이상 종료 커넥션 복구 레시피"]
      },
      {
        week: "04주차",
        topic: "시스템 디버깅, 메모리 프로파일링 및 엔터프라이즈 빌드 셋업",
        details: ["GDB 핵심 명령어 사용 및 코어 덤프 파일 사후 분석 테크닉", "Valgrind를 이용한 메모리 및 리소스 누수 정밀 탐지", "CMake 기반 모듈러 빌드 셋업 및 쉘 스크립트 기반 배포 자동화"]
      }
    ]
  }
];

export interface ChannelItem {
  id: string;
  name: string;
  platform: "Youtube" | "Blog" | "Github" | "Mail";
  title: string;
  desc: string;
  link: string;
  badge: string;
  stats: string;
  color: string;
  recentPosts: { title: string; date: string }[];
}

export const CHANNEL_DATA: ChannelItem[] = [
  {
    id: "youtube",
    name: "한국AI콘텐츠연구소 공식 유튜브",
    platform: "Youtube",
    title: "AI & 테크놀로지 허브",
    desc: "AI 기반 멀티미디어 제작 워크플로우부터 실무 프로그래밍 튜토리얼까지, 최첨단 가이드 영상을 정기적으로 업로드합니다.",
    link: "https://www.youtube.com",
    badge: "공식 유튜브",
    stats: "구독자 2.5천+ • 주 2회 업로드",
    color: "from-red-600/20 to-rose-600/10 hover:border-red-500/50",
    recentPosts: [
      { title: "[마스터클래스] v0와 AI 프롬프트만으로 10분 만에 웹서비스 배포하기", date: "3일 전" },
      { title: "현업 27년 차가 말하는 개방형 5G 기지국 Open RAN 트렌드 핵심 정리", date: "1주일 전" },
      { title: "고성능 C++ 개발자가 반드시 피해야 하는 메모리 누수 3대 핵심 패턴과 방지법", date: "2주일 전" }
    ]
  },
  {
    id: "blog",
    name: "최형욱의 IT & AI 연구소",
    platform: "Blog",
    title: "기술 심층 분석 네이버 블로그",
    desc: "Telecom 엔지니어링, 시스템 소프트웨어 전문 개발 아카이브 및 AI 동향 분석 아티클 등 정밀하고 긴 호흡의 기술 분석 전문 공간입니다.",
    link: "https://blog.naver.com/solaji",
    badge: "공식 네이버 블로그",
    stats: "월간 방문자 12,000+ • 전체 글 320개+",
    color: "from-emerald-600/20 to-teal-600/10 hover:border-emerald-500/50",
    recentPosts: [
      { title: "[OS 깊게 파기] 리눅스 멀티스레드 환경에서 epoll 기반 비동기 대용량 이벤트 처리 설계", date: "어제" },
      { title: "Multi-vendor O-RAN 환경에서 BMT(Benchmarks Test) 시나리오 설계 시 유의해야 할 5가지 사항", date: "4일 전" },
      { title: "인공지능 프롬프트 품질을 결정하는 '컨텍스트 윈도우와 시스템 가이드라인 구성원리' 고찰", date: "1주일 전" }
    ]
  },
  {
    id: "github",
    name: "한국AI콘텐츠연구소 깃허브",
    platform: "Github",
    title: "오픈소스 및 실무 예제 코드 저장소",
    desc: "리눅스 네트워크 코어, 5G O-RAN 디버그 툴킷, 생성형 AI 워크플로우에 직접 사용할 수 있는 쉘 스크립트 및 C++ 예제 저장소를 운영합니다.",
    link: "https://github.com",
    badge: "오픈소스 저장소",
    stats: "리포지토리 24+ • 총 스타 120+",
    color: "from-zinc-800/80 to-zinc-900/40 hover:border-zinc-500/50",
    recentPosts: [
      { title: "cpp-linux-epoll-server: High performance epoll multithreaded server template", date: "최근 업데이트" },
      { title: "ai-make-automation-scripts: Automation pipeline script collection for Make & Zapier", date: "3주 전" },
      { title: "oran-debug-helper: Packet parser & BMT validation debugger for O-RAN interfaces", date: "1달 전" }
    ]
  }
];
