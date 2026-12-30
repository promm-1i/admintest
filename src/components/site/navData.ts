import { Car, Building2, HeartPulse, BookOpen, Hammer, PackageSearch, UtensilsCrossed, Briefcase, Scissors, Dumbbell, TreePine, Smile, PawPrint, Camera, Calculator, Wrench, Scale, HeartHandshake, Blocks, Flag, Palette, Mountain, type LucideIcon } from "lucide-react";
import { getPremiumCategories } from "@/lib/samples";
import { getDesignCode } from "@/lib/designCode";

/**
 * 프리미엄 디자인 카테고리 — samples.ts의 premium 플래그가 단일 출처라
 * /web-solutions 프리미엄 섹션과 항상 같은 목록이 뜬다.
 * 업종 2단이 아니라 "프리미엄 디자인" 그룹 하나에 시안을 나란히 진열한다.
 */
function premiumGroups(): NavTemplateGroup[] {
  // 시안이 늘어 한 줄로 나열하면 읽기 어렵다 → 카테고리(커머스·예약·포트폴리오)를 1단계로 둔다.
  return getPremiumCategories().map((c) => {
    const designs = c.items.map(({ sample, label }) => ({
      label,
      code: getDesignCode(sample),
      href: `/samples/${sample.slug}`,
      ...(sample.image ? { image: sample.image } : {}),
    }));
    return {
      key: c.key,
      label: c.label,
      href: `/web-solutions?cat=${c.key}`,
      image: designs[0]?.image,
      designs,
    };
  });
}

/** 업종 하나에 딸린 개별 디자인 시안 */
export type NavTemplateDesign = { label: string; code: string; href: string; image?: string };
/** 업종 단위 묶음 — 메뉴에서 1단계로 고르고, 그 안에서 디자인을 2단계로 고른다 */
export type NavTemplateGroup = {
  key: string;
  label: string;
  /** 전체 템플릿 목록을 이 업종으로 필터링해 여는 주소 */
  href: string;
  image?: string;
  designs: NavTemplateDesign[];
};

export type NavItem = { icon: LucideIcon; title: string; desc: string; href?: string };

// href가 없는 항목은 아직 실제 페이지가 없는 항목입니다 — 링크로 위장하지 않고
// "준비 중" 표시만 붙여둔 정적 항목으로 렌더링합니다. 나중에 페이지가 생기면
// href만 채우면 됩니다.
// WebSolutions 페이지, 홈 티저 섹션 등 카드형 레이아웃에서 사용합니다.
export const INDUSTRY_ITEMS: NavItem[] = [
  {
    icon: Car,
    title: "렌트카 맞춤형",
    desc: "차량 관리 · 조건별 검색 · 렌트 문의 · 예약접수",
    href: "/web-solutions/rentcar",
  },
  {
    icon: Building2,
    title: "부동산 맞춤형",
    desc: "매물 등록 · 검색 · 지도 · 중개보수 계산기",
    href: "/web-solutions/real-estate",
  },
  {
    icon: HeartPulse,
    title: "병원 · 의원 맞춤형",
    desc: "진료과목 · 의료진 · 예약 문의 · 비급여 안내",
    href: "/web-solutions/hospital",
  },
  {
    icon: BookOpen,
    title: "학원 맞춤형",
    desc: "강의 관리 · 시간표 · 수강 상담 · 합격/후기 관리",
    href: "/web-solutions/academy",
  },
  {
    icon: Hammer,
    title: "인테리어 · 리모델링 맞춤형",
    desc: "시공 사례 · 견적 문의 · 평형별 패키지",
    href: "/web-solutions/interior",
  },
  {
    icon: PackageSearch,
    title: "이사 · 청소업체 맞춤형",
    desc: "서비스 지역 · 견적 문의 · 작업 사례",
    href: "/web-solutions/moving",
  },
  {
    icon: UtensilsCrossed,
    title: "음식점 · 카페 맞춤형",
    desc: "메뉴 안내 · 실시간 영업중 · 예약 문의",
    href: "/homepage/restaurant",
  },
  {
    icon: Briefcase,
    title: "기업 · 브랜드 맞춤형",
    desc: "사업영역 · 지표 · 연혁 · 견적 문의",
    href: "/homepage/corporate",
  },
  {
    icon: Scissors,
    title: "미용실 · 뷰티샵 맞춤형",
    desc: "시술 가격표 · 스타일 갤러리 · 지명 예약",
    href: "/homepage/beauty",
  },
  {
    icon: Dumbbell,
    title: "필라테스 · 헬스 맞춤형",
    desc: "주간 시간표 · 회원권 · 체험 신청",
    href: "/homepage/fitness",
  },
  {
    icon: TreePine,
    title: "펜션 · 스테이 맞춤형",
    desc: "객실 요금 · 이용 안내 · 예약 문의",
    href: "/homepage/stay",
  },
  {
    icon: Smile,
    title: "치과 맞춤형",
    desc: "임플란트 안내 · 비급여 표 · 진료 예약",
    href: "/homepage/dental",
  },
  {
    icon: PawPrint,
    title: "동물병원 맞춤형",
    desc: "요금표 · 접종 스케줄 · 예약 문의",
    href: "/homepage/vet",
  },
  {
    icon: Camera,
    title: "사진관 · 스튜디오 맞춤형",
    desc: "갤러리 · 촬영 상품 · 촬영 예약",
    href: "/homepage/photo",
  },
  {
    icon: Calculator,
    title: "세무사 · 회계사무소 맞춤형",
    desc: "기장료 요금표 · 세무 일정 · 상담",
    href: "/homepage/tax",
  },
  {
    icon: Wrench,
    title: "자동차정비소 맞춤형",
    desc: "공임표 · 오일 패키지 · 정비 예약",
    href: "/homepage/auto",
  },
  {
    icon: Scale,
    title: "법률사무소 맞춤형",
    desc: "수행 분야 · 수임료 원칙 · 비밀 상담",
    href: "/homepage/law",
  },
  {
    icon: HeartHandshake,
    title: "요양원 · 주간보호 맞춤형",
    desc: "등급별 비용 · 하루 일과 · 입소 상담",
    href: "/homepage/care",
  },
  {
    icon: Blocks,
    title: "어린이집 · 유치원 맞춤형",
    desc: "반별 정원 · 급식 안내 · 입소 대기",
    href: "/homepage/kids",
  },
  {
    icon: Flag,
    title: "스크린골프 맞춤형",
    desc: "타석 요금 · 레슨 · 룸 예약",
    href: "/homepage/golf",
  },
  {
    icon: Palette,
    title: "공방 · 클래스 맞춤형",
    desc: "클래스 가격 · 일정표 · 수강 신청",
    href: "/homepage/craft",
  },
  {
    icon: Mountain,
    title: "여행 · 트레킹 맞춤형",
    desc: "코스 난이도 · 일정 요금 · 예약 문의",
    href: "/samples/travel-c-template",
  },
];

/**
 * Header / Mega Menu 전용 텍스트 중심 내비게이션 구조.
 * 카드·아이콘 박스·설명문 없이 항목명만 나열하는 정돈된 드롭다운을 위한 데이터다.
 */
export type NavLink = {
  label: string;
  href: string;
  /** 있으면 드롭다운에서 같은 group끼리 묶여 구분선 + 소제목 아래 렌더링된다 */
  group?: string;
  /** 있으면 데스크톱에서 hover 시 우측 플라이아웃으로, 모바일에서는 들여쓰기 목록으로 펼쳐진다 */
  children?: NavTemplateGroup[];
};
export type NavDropdownEntry = {
  type: "dropdown";
  key: string;
  label: string;
  items: NavLink[];
};
export type NavLinkEntry = { type: "link"; key: string; label: string; href: string; external?: boolean };
export type NavEntry = NavDropdownEntry | NavLinkEntry;

export const HEADER_NAV: NavEntry[] = [
  {
    type: "dropdown",
    key: "build",
    label: "홈페이지 제작",
    items: [
      { label: "제작 방법", href: "/website/process" },
      { label: "제작 비용", href: "/website/price" },
      { label: "기능 소개", href: "/website/features" },
      { label: "유지보수", href: "/website/maintenance" },
    ],
  },
  {
    type: "dropdown",
    key: "custom-service",
    label: "기술력",
    items: [
      { label: "커스텀 개발이란?", href: "/services/custom" },
      { label: "솔루션 · 데모 체험", href: "/web-solutions" },
      { label: "관리자 시스템", href: "/services/admin-system", group: "기능별 개발" },
      { label: "문의 · 예약 관리", href: "/services/inquiry-reservation", group: "기능별 개발" },
      { label: "검색 · 필터 기능", href: "/services/search-filter", group: "기능별 개발" },
      { label: "콘텐츠 관리", href: "/services/content-management", group: "기능별 개발" },
      { label: "DB · API 연동", href: "/services/database-api", group: "기능별 개발" },
      { label: "반응형 웹 제작", href: "/services/responsive", group: "기능별 개발" },
      { label: "검색엔진 최적화", href: "/services/seo", group: "기능별 개발" },
    ],
  },
  {
    type: "dropdown",
    key: "portfolio",
    label: "포트폴리오",
    items: [
      {
        label: "홈페이지 포트폴리오",
        href: "/web-solutions",
        children: premiumGroups(),
      },
      { label: "제작 사례", href: "/samples" },
    ],
  },
  {
    type: "dropdown",
    key: "support",
    label: "고객센터",
    items: [
      { label: "문의하기", href: "/contact" },
      { label: "공지사항", href: "/notices" },
      { label: "자주 묻는 질문", href: "/faq" },
    ],
  },
];


/* ------------------------------------------------------------------
   메인 내비게이션 (2026-09-21 재구성)

   NHN Cloud 처럼 대메뉴를 목적별로 나누고, 펼치면 왼쪽에 중메뉴·오른쪽에
   소메뉴가 오는 2단 구조다. HEADER_NAV 는 레거시 헤더가 아직 쓰고 있어
   그대로 두고 여기에 새로 정의한다.

   원본 1depth 실측: 높이 72px, 글자 16px·500, 좌우 여백 12px.
   ------------------------------------------------------------------ */
export type NavMenuItem = { label: string; href: string; desc?: string };
export type NavMenuGroup = { key: string; label: string; href: string; items: NavMenuItem[] };
export type MainNavEntry = { key: string; label: string; href: string; groups: NavMenuGroup[] };

export const MAIN_NAV: MainNavEntry[] = [
  {
    key: "about",
    label: "회사소개",
    href: "/about",
    groups: [
      { key: "who", label: "노베릭", href: "/about", items: [
        { label: "회사 소개", href: "/about", desc: "어떤 사람이 어떻게 만드는지" },
        { label: "블로그", href: "/blog", desc: "제작 기록과 업종별 이야기" },
      ] },
      { key: "areas", label: "사업 영역", href: "/", items: [
        { label: "앱", href: "/apps", desc: "PC · 모바일 앱" },
        { label: "홈페이지 제작", href: "/website/process", desc: "소상공인 · 기업 홈페이지" },
      ] },
    ],
  },
  {
    key: "apps",
    label: "앱",
    href: "/apps",
    groups: [
      /* 앱 소개 페이지는 SPA 밖 정적 페이지(public/<앱>/)라 링크가 문서 이동으로 열린다(STATIC_PAGES) */
      { key: "released", label: "출시한 앱", href: "/apps", items: [
        { label: "앱 전체", href: "/apps", desc: "출시한 앱 목록" },
        { label: "바이스크린", href: "/byscreen/", desc: "태블릿을 PC의 두 번째 모니터로" },
        { label: "바이크로스", href: "/cross/", desc: "PC 마우스로 태블릿까지" },
        { label: "바이패드", href: "/bypad/", desc: "태블릿을 PC 단축키 버튼판으로" },
        { label: "바이펜", href: "/bypen/", desc: "태블릿 펜으로 PC에 그리기" },
        { label: "바이포토", href: "/byphoto/", desc: "폰 사진을 집 PC로" },
        { label: "바이드라이브", href: "/bydrive/", desc: "집 PC를 내 클라우드로" },
        { label: "바이데스크", href: "/bydesk/", desc: "폰으로 내 PC 원격" },
        { label: "바이키보드", href: "/bykeyboard/", desc: "폰으로 PC 키보드·마우스" },
        { label: "바이캠", href: "/bycam/", desc: "폰 카메라를 PC 웹캠으로" },
        { label: "바이케어", href: "/bycare/", desc: "부모님 폰 화면 보고 도와주기" },
        { label: "바이뷰", href: "/byview/", desc: "남는 폰을 카메라 모니터로" },
        { label: "바이웨이", href: "/byway/", desc: "하트·글자 모양 산책 길" },
        { label: "바이미러", href: "/bymirror/", desc: "깨진 폰 화면을 PC로 보기" },
        { label: "바이딜레이", href: "/bydelay/", desc: "방금 동작을 몇 초 뒤에 다시 보기" },
        { label: "바이스테이지", href: "/bystage/", desc: "발표 시간을 무대에 크게 띄우기" },
        { label: "바이빙고", href: "/bybingo/", desc: "번호는 폰으로, 번호판은 TV로" },
        { label: "바이터치", href: "/bytouch/", desc: "톡톡 두드리면 그 사람 폰이 떨려요" },
        { label: "바이리모트", href: "/byremote/", desc: "폰으로 태블릿을 조종" },
      ] },
    ],
  },
  /* 2026-11-11 사업 영역이 둘(홈페이지 제작 · 앱)이 되며 '서비스'와 '요금'을 '홈페이지 제작' 하나로 묶고
     그 자리에 '앱'을 넣었다. 대메뉴 여섯 칸(헤더 실측 폭)은 그대로다. */
  {
    key: "build",
    label: "홈페이지 제작",
    href: "/website/process",
    groups: [
      { key: "guide", label: "제작 안내", href: "/website/process", items: [
        { label: "제작 방법", href: "/website/process", desc: "상담에서 오픈까지 네 단계" },
        { label: "기능 소개", href: "/website/features", desc: "화면과 운영에 들어가는 기능" },
        { label: "유지보수", href: "/website/maintenance", desc: "오픈 뒤 수정과 운영" },
      ] },
      { key: "cost", label: "비용", href: "/website/price", items: [
        { label: "제작 비용", href: "/website/price", desc: "형태와 구성별 정해진 금액" },
      ] },
      { key: "custom", label: "맞춤 개발", href: "/services/custom", items: [
        { label: "커스텀 개발이란?", href: "/services/custom", desc: "업무에 맞춰 처음부터 설계" },
        { label: "관리자 시스템", href: "/services/admin-system", desc: "공지 · 문의 · 콘텐츠를 직접 관리" },
        { label: "문의 · 예약 관리", href: "/services/inquiry-reservation", desc: "접수부터 확인과 알림까지" },
        { label: "검색 · 필터 기능", href: "/services/search-filter", desc: "조건으로 걸러 보는 목록" },
        { label: "콘텐츠 관리", href: "/services/content-management", desc: "소식 · 사례 · 갤러리 등록" },
        { label: "DB · API 연동", href: "/services/database-api", desc: "외부 서비스와 자료 주고받기" },
      ] },
      { key: "screen", label: "화면과 노출", href: "/services/responsive", items: [
        { label: "반응형 웹 제작", href: "/services/responsive", desc: "PC · 태블릿 · 모바일" },
        { label: "검색엔진 최적화", href: "/services/seo", desc: "검색 결과에 맞춘 제목과 구조" },
      ] },
    ],
  },
  {
    key: "support",
    label: "고객지원",
    href: "/contact",
    groups: [
      { key: "ask", label: "문의", href: "/contact", items: [
        { label: "문의하기", href: "/contact", desc: "제작 상담 접수" },
        { label: "자주 묻는 질문", href: "/faq", desc: "비용 · 기간 · 관리자 기능" },
      ] },
      { key: "news", label: "소식", href: "/notices", items: [
        { label: "공지사항", href: "/notices", desc: "제작 안내와 소식" },
        { label: "개인정보처리방침", href: "/privacy", desc: "수집 항목과 보관 기간" },
      ] },
    ],
  },
];

/** SPA 밖에 있는 정적 페이지(public/ 아래). 라우터로 열면 없는 쪽이 되므로 문서 이동으로 연다. */
export const STATIC_PAGES = ["/byscreen/", "/cross/", "/bypad/", "/bypen/", "/byphoto/", "/bycare/", "/byview/", "/bydrive/", "/bydesk/", "/bykeyboard/", "/bycam/", "/byway/", "/bymirror/", "/bydelay/", "/bystage/", "/bybingo/", "/bytouch/", "/byremote/"];
export const isStaticPage = (href: string) => STATIC_PAGES.some((prefix) => href.startsWith(prefix));
