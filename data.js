// --- 게임 내 경제 뉴스 이벤트 (실제 주가에 반영됨) ---

// 1. 글로벌 시장 이벤트 (총 30개 - 전체 주식에 영향)
const MARKET_EVENTS = [
  // [글로벌 호재 - 14개]
  {
    text: '[호재] 전 세계적인 AI 기술 혁신으로 모든 기업들의 생산성이 올랐습니다!',
    type: 'good',
  },
  {
    text: '[호재] 글로벌 무역 협정 체결! 수출입이 활발해지며 경제가 호황입니다.',
    type: 'good',
  },
  {
    text: '[호재] 은행 대출 이자가 낮아져 기업들이 투자를 마구 늘리고 있습니다.',
    type: 'good',
  },
  {
    text: '[호재] 친환경 무한 에너지가 발명되어 전 세계 산업이 환호합니다!',
    type: 'good',
  },
  {
    text: '[호재] 전 세계 여행객이 역대 최고를 기록하며 관광 및 유통업이 대박 났습니다.',
    type: 'good',
  },
  {
    text: '[호재] 획기적인 신약 개발 소식에 글로벌 헬스케어 시장이 들썩입니다.',
    type: 'good',
  },
  {
    text: '[호재] 우주 산업의 상용화 성공으로 미래 기술에 대한 투자금이 쏟아집니다.',
    type: 'good',
  },
  {
    text: '[호재] 산업용 로봇의 보급으로 물건을 만드는 비용이 크게 줄었습니다.',
    type: 'good',
  },
  {
    text: '[호재] 세계 주요 국가들이 세금을 깎아주기로 하여 기업들의 이익이 늘어납니다.',
    type: 'good',
  },
  {
    text: '[호재] 올해 전 세계 농사가 대풍년을 맞아 식탁 물가가 크게 안정되었습니다.',
    type: 'good',
  },
  {
    text: '[호재] 연말 초대형 할인 행사가 대성공을 거두며 소비가 폭발했습니다.',
    type: 'good',
  },
  {
    text: '[호재] 초고속 진공 열차 기술이 발표되며 글로벌 물류 혁신이 기대됩니다.',
    type: 'good',
  },
  {
    text: '[호재] K-콘텐츠 열풍이 전 세계를 휩쓸며 미디어 및 소비재 수출이 껑충 뛰었습니다.',
    type: 'good',
  },
  {
    text: '[호재] 차세대 꿈의 배터리가 개발되어 전기차 및 IT 기기 시장이 급성장합니다.',
    type: 'good',
  },

  // [글로벌 악재 - 12개]
  {
    text: '[악재] 기상이변으로 전 세계적인 물류 대란이 발생했습니다.',
    type: 'bad',
  },
  {
    text: '[악재] 심각한 인플레이션(물가 상승)으로 사람들의 소비가 꽁꽁 얼어붙었습니다.',
    type: 'bad',
  },
  {
    text: '[악재] 은행 이자율이 폭등하여 사람들이 주식을 팔고 예금으로 돈을 옮깁니다.',
    type: 'bad',
  },
  {
    text: '[악재] 국제 분쟁 심화로 투자자들이 불안감에 주식을 내다 팔고 있습니다.',
    type: 'bad',
  },
  {
    text: '[악재] 핵심 국제 운하가 화물선에 막혀 글로벌 수출입이 멈췄습니다.',
    type: 'bad',
  },
  {
    text: '[악재] 산유국들의 감산 결정으로 국제 기름값이 폭등해 기업들의 비상이 걸렸습니다.',
    type: 'bad',
  },
  {
    text: '[악재] 전 세계적인 동시다발적 해킹으로 주요 금융망이 한때 마비되었습니다.',
    type: 'bad',
  },
  {
    text: '[악재] 대형 글로벌 은행의 파산설이 돌면서 주식 시장이 공포에 빠졌습니다.',
    type: 'bad',
  },
  {
    text: '[악재] 새로운 유행병 발생 우려로 사람들이 외출을 줄이고 지갑을 닫았습니다.',
    type: 'bad',
  },
  {
    text: '[악재] 강대국들 간의 관세 전쟁(무역 갈등)이 심해져 수출 기업들이 울상입니다.',
    type: 'bad',
  },
  {
    text: '[악재] 대규모 전력망 고장으로 주요 공장들의 가동이 멈춰 피해가 막심합니다.',
    type: 'bad',
  },
  {
    text: '[악재] 전 세계 주요 항구 노동자들이 파업에 돌입해 배들이 발을 묶였습니다.',
    type: 'bad',
  },

  // [시장 관망 / 중립 - 4개]
  {
    text: '[시장 관망] 이번 달은 전 세계 경제에 특별한 이슈 없이 조용히 지나갑니다.',
    type: 'neutral',
  },
  {
    text: '[시장 관망] 경제 지표가 좋고 나쁨이 섞여 발표되어 투자자들이 눈치를 보고 있습니다.',
    type: 'neutral',
  },
  {
    text: '[시장 관망] 연휴 기간이 겹치면서 주식 시장의 거래가 평소보다 뜸한 한 달이었습니다.',
    type: 'neutral',
  },
  {
    text: '[시장 관망] 물가와 금리가 모두 안정세를 보이며 주식 시장도 큰 변화 없이 평온합니다.',
    type: 'neutral',
  },
];

// 2. 개별 회사 이벤트 (특정 주식 1개에만 큰 영향)
const COMPANY_EVENTS = [
  {
    text: '[호재] {회사명}의 신제품이 전 세계적인 품절 대란을 일으키며 초대박이 났습니다!',
    type: 'good',
  },
  {
    text: '[호재] {회사명}이(가) 엄청난 규모의 정부 지원 프로젝트를 따냈습니다!',
    type: 'good',
  },
  {
    text: '[호재] {회사명}의 숨겨져 있던 엄청난 신기술이 공개되어 투자자들이 몰려듭니다.',
    type: 'good',
  },
  {
    text: '[호재] {회사명}이(가) 업계 1위 경쟁사를 인수하며 시장을 독점하게 되었습니다!',
    type: 'good',
  },
  {
    text: '[악재] {회사명}의 최고경영자(CEO)가 사임하는 초유의 사태가 발생했습니다!',
    type: 'bad',
  },
  {
    text: '[악재] {회사명}에 대규모 해킹이 발생해 고객 정보가 유출, 주가가 폭락합니다.',
    type: 'bad',
  },
  {
    text: '[악재] {회사명}의 핵심 기술이 경쟁사로 유출되어 막대한 손해를 입었습니다.',
    type: 'bad',
  },
  {
    text: '[악재] {회사명}의 핵심 공장에 큰 불이 나 생산이 전면 중단되었습니다.',
    type: 'bad',
  },
];


// 3. 주식 종목 (region: kr / us / cn / etc)
const GLOBAL_STOCKS = [
  { symbol: 'AAPL', icon: 'apple', color: '#FF6B6B', name: '애플', region: 'us' },
  { symbol: 'MSFT', icon: 'laptop', color: '#9AD0FF', name: '마이크로소프트', region: 'us' },
  { symbol: 'GOOGL', icon: 'search', color: '#4A8DFF', name: '구글', region: 'us' },
  { symbol: 'AMZN', icon: 'box', color: '#E9B57A', name: '아마존', region: 'us' },
  { symbol: 'TSLA', icon: 'car', color: '#FF6B6B', name: '테슬라', region: 'us' },
  { symbol: 'NVDA', icon: 'chip', color: '#7BD389', name: '엔비디아', region: 'us' },
  { symbol: 'META', icon: 'phone', color: '#4A8DFF', name: '메타', region: 'us' },
  { symbol: 'NFLX', icon: 'popcorn', color: '#FF5A6E', name: '넷플릭스', region: 'us' },
  { symbol: '005930', icon: 'phone', color: '#5C6BC0', name: '삼성전자', region: 'kr' },
  { symbol: 'TCEHY', icon: 'penguin', color: '', name: '텐센트', region: 'cn' },
  { symbol: 'BABA', icon: 'cart', color: '#FFB04C', name: '알리바바', region: 'cn' },
  { symbol: 'BIDU', icon: 'paw', color: '#6FA8FF', name: '바이두', region: 'cn' },
  { symbol: 'JD', icon: 'box', color: '#FF8A8A', name: '징둥닷컴', region: 'cn' },
  { symbol: 'BYDDY', icon: 'car', color: '#4A8DFF', name: 'BYD', region: 'cn' },
  { symbol: 'XIACY', icon: 'phone', color: '#FF9548', name: '샤오미', region: 'cn' },
  { symbol: 'NTES', icon: 'gamepad', color: '#FF8FB3', name: '넷이즈', region: 'cn' },
  { symbol: 'PDD', icon: 'lemon', color: '#FFE066', name: '핀둬둬', region: 'cn' },
  { symbol: 'MEIT', icon: 'scooter', color: '#FFD23F', name: '메이퇀', region: 'cn' },
  { symbol: 'NIO', icon: 'bolt', color: '#9AD0FF', name: '니오', region: 'cn' },
  { symbol: 'XPEV', icon: 'bird', color: '#8D6E63', name: '샤오펑', region: 'cn' },
  { symbol: 'LI', icon: 'car', color: '#7BD389', name: '리오토', region: 'cn' },
  { symbol: 'TSM', icon: 'chip', color: '#6E7BD8', name: 'TSMC', region: 'etc', country: '대만' },
  { symbol: 'SONY', icon: 'gamepad', color: '#9AA3B8', name: '소니', region: 'etc', country: '일본' },
  { symbol: 'TM', icon: 'car', color: '#FF8A65', name: '토요타', region: 'etc', country: '일본' },
  { symbol: 'NINT', icon: 'mushroom', color: '#FF5A6E', name: '닌텐도', region: 'etc', country: '일본' },
  { symbol: 'DIS', icon: 'castle', color: '#B9DFFF', name: '디즈니', region: 'us' },
  { symbol: 'LEGO', icon: 'bricks', color: '#FFD23F', name: '레고', region: 'etc', country: '유럽' },
  { symbol: 'MCD', icon: 'burger', color: '', name: '맥도날드', region: 'us' },
  { symbol: 'SBUX', icon: 'coffee', color: '#4CAF84', name: '스타벅스', region: 'us' },
  { symbol: 'NKE', icon: 'shoe', color: '#FF8A65', name: '나이키', region: 'us' },
];

const REGIONS = {
  kr: { label: '한국', color: '#4A8DFF' },
  us: { label: '미국', color: '#FF6F9F' },
  cn: { label: '중국', color: '#FF5A4E' },
  etc: { label: '일본·대만·유럽', color: '#7BD389' },
};

// 4. 상점 기본 상품 (선생님 패널에서 추가·수정·삭제 가능)
//    stock: -1 이면 무제한
//    category: 상점 화면에서 묶어 보여줄 분류
//    realPrice: 실제 금액 (선생님 화면에서만 보여요. 학생 화면에는 안 나와요)
//    환율: 진담 1원 = 실제 20원 (실제 1,000원 = 진담 50원)
const SHOP_CATEGORIES = ['특권 쿠폰', '편의점', '학용품·문구', '책', '간식·음료', '치킨·피자'];
// 이미 쓰고 있는 기기에 아래 상품을 '한 번만' 합쳐 넣기 위한 표시 (상품 목록을 또 바꾸면 날짜를 바꿔 주세요)
const SHOP_SEED_VERSION = '2026-12-11';
const DEFAULT_SHOP = [
  { id: 'js01', icon: 'bulb', name: '단어게임 힌트권', desc: '단어게임에서 힌트를 1번 받을 수 있어요', price: 10, stock: -1, category: '특권 쿠폰', realPrice: 0 },
  { id: 'js02', icon: 'retry', name: '재도전 찬스', desc: '틀린 문제에 한 번 더 도전할 수 있어요', price: 10, stock: -1, category: '특권 쿠폰', realPrice: 0 },
  { id: 'js03', icon: 'clock', name: '숙제 마감 하루 연장권', desc: '숙제 마감을 하루 늦출 수 있어요', price: 15, stock: -1, category: '특권 쿠폰', realPrice: 0 },
  { id: 'js04', icon: 'store', name: 'GS25 상품권 1,000원', desc: '카카오톡 선물하기로 보내드려요', price: 50, stock: -1, category: '편의점', realPrice: 1000 },
  { id: 'js05', icon: 'store', name: 'GS25 상품권 2,000원', desc: '카카오톡 선물하기로 보내드려요', price: 100, stock: -1, category: '편의점', realPrice: 2000 },
  { id: 'js06', icon: 'store', name: 'GS25 상품권 3,000원', desc: '카카오톡 선물하기로 보내드려요', price: 150, stock: -1, category: '편의점', realPrice: 3000 },
  { id: 'js07', icon: 'store', name: 'GS25 상품권 5,000원', desc: '카카오톡 선물하기로 보내드려요', price: 250, stock: -1, category: '편의점', realPrice: 5000 },
  { id: 'js08', icon: 'store', name: 'CU 상품권 2,000원', desc: '카카오톡 선물하기로 보내드려요', price: 100, stock: -1, category: '편의점', realPrice: 2000 },
  { id: 'js09', icon: 'store', name: 'CU 상품권 3,000원', desc: '카카오톡 선물하기로 보내드려요', price: 150, stock: -1, category: '편의점', realPrice: 3000 },
  { id: 'js10', icon: 'store', name: 'CU 상품권 5,000원', desc: '카카오톡 선물하기로 보내드려요', price: 250, stock: -1, category: '편의점', realPrice: 5000 },
  { id: 'js11', icon: 'store', name: '이마트24 상품권 1,000원', desc: '카카오톡 선물하기로 보내드려요', price: 50, stock: -1, category: '편의점', realPrice: 1000 },
  { id: 'js12', icon: 'store', name: '이마트24 상품권 2,000원', desc: '카카오톡 선물하기로 보내드려요', price: 100, stock: -1, category: '편의점', realPrice: 2000 },
  { id: 'js13', icon: 'store', name: '이마트24 상품권 3,000원', desc: '카카오톡 선물하기로 보내드려요', price: 150, stock: -1, category: '편의점', realPrice: 3000 },
  { id: 'js14', icon: 'store', name: '이마트24 상품권 5,000원', desc: '카카오톡 선물하기로 보내드려요', price: 250, stock: -1, category: '편의점', realPrice: 5000 },
  { id: 'js15', icon: 'store', name: '세븐일레븐 상품권 1,000원', desc: '카카오톡 선물하기로 보내드려요', price: 50, stock: -1, category: '편의점', realPrice: 1000 },
  { id: 'js16', icon: 'store', name: '세븐일레븐 상품권 3,000원', desc: '카카오톡 선물하기로 보내드려요', price: 150, stock: -1, category: '편의점', realPrice: 3000 },
  { id: 'js17', icon: 'store', name: '세븐일레븐 상품권 5,000원', desc: '카카오톡 선물하기로 보내드려요', price: 250, stock: -1, category: '편의점', realPrice: 5000 },
  { id: 'js18', icon: 'pencil', name: '다이소 상품권 1,000원', desc: '학용품 사기 딱 좋아요', price: 50, stock: -1, category: '학용품·문구', realPrice: 1000 },
  { id: 'js19', icon: 'pencil', name: '다이소 상품권 5,000원', desc: '학용품 사기 딱 좋아요', price: 250, stock: -1, category: '학용품·문구', realPrice: 5000 },
  { id: 'js20', icon: 'palette', name: '아트박스 상품권 10,000원', desc: '예쁜 문구류를 골라 보세요', price: 500, stock: -1, category: '학용품·문구', realPrice: 10000 },
  { id: 'js21', icon: 'lipstick', name: '올리브영 상품권 5,000원', desc: '카카오톡 선물하기로 보내드려요', price: 250, stock: -1, category: '학용품·문구', realPrice: 5000 },
  { id: 'js22', icon: 'lipstick', name: '올리브영 상품권 10,000원', desc: '카카오톡 선물하기로 보내드려요', price: 500, stock: -1, category: '학용품·문구', realPrice: 10000 },
  { id: 'js23', icon: 'books', name: '교보문고 상품권 10,000원', desc: '읽고 싶은 책을 골라 보세요', price: 500, stock: -1, category: '책', realPrice: 10000 },
  { id: 'js24', icon: 'book', name: '도서문화상품권 1,000원', desc: '카카오톡 선물하기로 보내드려요', price: 50, stock: -1, category: '책', realPrice: 1000 },
  { id: 'js25', icon: 'book', name: '도서문화상품권 3,000원', desc: '카카오톡 선물하기로 보내드려요', price: 150, stock: -1, category: '책', realPrice: 3000 },
  { id: 'js26', icon: 'book', name: '도서문화상품권 5,000원', desc: '카카오톡 선물하기로 보내드려요', price: 250, stock: -1, category: '책', realPrice: 5000 },
  { id: 'js27', icon: 'book', name: '도서문화상품권 10,000원', desc: '카카오톡 선물하기로 보내드려요', price: 500, stock: -1, category: '책', realPrice: 10000 },
  { id: 'js28', icon: 'book', name: '도서문화상품권 20,000원', desc: '카카오톡 선물하기로 보내드려요', price: 1000, stock: -1, category: '책', realPrice: 20000 },
  { id: 'js29', icon: 'icecream', name: '배스킨라빈스 싱글레귤러', desc: '좋아하는 맛 한 컵!', price: 200, stock: -1, category: '간식·음료', realPrice: 3900 },
  { id: 'js30', icon: 'bubbletea', name: '공차 밀크티+펄', desc: '쫀득한 펄이 들어간 밀크티', price: 250, stock: -1, category: '간식·음료', realPrice: 5000 },
  { id: 'js31', icon: 'pizza', name: '피자마루 피자', desc: '큰 목표! 친구와 돈을 합쳐도 좋아요', price: 650, stock: -1, category: '치킨·피자', realPrice: 12900 },
  { id: 'js32', icon: 'chicken', name: 'BBQ 황금올리브 반마리+콜라 1.25L', desc: '큰 목표! 친구와 돈을 합쳐도 좋아요', price: 750, stock: -1, category: '치킨·피자', realPrice: 15000 },
  { id: 'js33', icon: 'pizza', name: '피자마루 바베큐치킨 피자 바이트', desc: '큰 목표! 친구와 돈을 합쳐도 좋아요', price: 800, stock: -1, category: '치킨·피자', realPrice: 15900 },
  { id: 'js34', icon: 'chicken', name: '호식이두마리치킨 후라이드+500ml', desc: '큰 목표! 친구와 돈을 합쳐도 좋아요', price: 850, stock: -1, category: '치킨·피자', realPrice: 17000 },
  { id: 'js35', icon: 'chicken', name: '맘스터치 후라이드치킨 한마리', desc: '큰 목표! 친구와 돈을 합쳐도 좋아요', price: 900, stock: -1, category: '치킨·피자', realPrice: 17900 },
  { id: 'js36', icon: 'chicken', name: 'BBQ 황금올리브 반마리+소떡+콜라 1.25L', desc: '큰 목표! 친구와 돈을 합쳐도 좋아요', price: 900, stock: -1, category: '치킨·피자', realPrice: 18000 },
  { id: 'js37', icon: 'chicken', name: '교촌치킨 간장+레드', desc: '큰 목표! 친구와 돈을 합쳐도 좋아요', price: 1000, stock: -1, category: '치킨·피자', realPrice: 20000 },
  { id: 'js38', icon: 'chicken', name: '60계 크크크치킨&치즈볼&콜라 1.25L', desc: '최고 목표! 친구와 돈을 합쳐도 좋아요', price: 1420, stock: -1, category: '치킨·피자', realPrice: 28400 },
];

// 5. 팬더 행원의 경제 꿀팁 (홈 화면 말풍선)
const PANDA_TIPS = [
  '어서 오세요! 오늘도 진담은행에 와 줘서 고마워요!',
  '<b>이자</b>는 내 돈이 은행에서 일해서 벌어 온 돈이에요.',
  '적금은 <b>끝까지 기다리면</b> 이자를 다 받을 수 있어요. 중간에 깨면 이자가 사라져요!',
  '주식은 오르기도 하고 <b>내리기도</b> 해요. 그래서 전 재산을 넣으면 위험해요.',
  '여러 회사에 <b>나눠서</b> 투자하는 걸 <b>분산 투자</b>라고 해요.',
  '사고 싶은 게 생기면, <b>꼭 필요한지</b> 한 번 더 생각해 봐요.',
  '<b>뉴스</b>를 잘 읽으면 어떤 회사 주가가 오를지 힌트를 얻을 수 있어요!',
  '<b>평단가</b>는 내가 주식 1개를 평균 얼마에 샀는지 알려 주는 숫자예요.',
  '돈을 모으는 비결: <b>조금씩, 꾸준히!</b>',
  '이번 달에 산 주식은 <b>다음 달</b>부터 팔 수 있어요. 투자는 기다림이 중요해요!',
  '주식은 오르락내리락하지만, <b>오래 기다리면</b> 조금씩 오르는 경우가 많아요.',
  '숙제를 하면 돈이 생겨요. 공부도 하고 돈도 모으고, 일석이조!',
];

// 6. 프로필 캐릭터 (진담은행 오리지널 그림, index.html의 av-○○ 그림과 짝)
const CHARACTERS = [
  { id: 'dog', name: '멍멍이' },
  { id: 'cat', name: '야옹이' },
  { id: 'rabbit', name: '깡총이' },
  { id: 'bear', name: '곰돌이' },
  { id: 'panda', name: '아기 판다' },
  { id: 'tiger', name: '어흥이' },
  { id: 'lion', name: '사자왕' },
  { id: 'frog', name: '개굴이' },
  { id: 'koala', name: '코알라' },
  { id: 'hamster', name: '햄찌' },
  { id: 'fox', name: '여우' },
  { id: 'penguin', name: '펭펭이' },
];
// 프로필 바꾸기 기본 가격 (첫 1회는 무료, 선생님 창구에서 바꿀 수 있음)
const DEFAULT_AVATAR_PRICE = 10;

// 7. 예전 데이터 속 이모지 → 새 그림 (데이터는 바꾸지 않고 화면에서만 바꿔 보여줌)
const SHOP_ICONS = [
  'candy', 'lollipop', 'choco', 'cookie', 'star', 'pencil', 'notebook', 'chair', 'music', 'books', 'dice', 'crown', 'gift', 'teddy', 'ticket', 'medal',
  'bulb', 'retry', 'clock', 'store', 'palette', 'lipstick', 'book', 'icecream', 'bubbletea', 'pizza', 'chicken',
];
const EMOJI_TO_ICON = {
  '🍬': 'candy', '🍭': 'lollipop', '🍫': 'choco', '🍪': 'cookie', '⭐': 'star', '✏️': 'pencil', '✏': 'pencil',
  '📒': 'notebook', '💺': 'chair', '🎵': 'music', '📚': 'books', '🎲': 'dice', '👑': 'crown', '🎁': 'gift',
  '🧸': 'teddy', '🎟️': 'ticket', '🎟': 'ticket', '🏅': 'medal',
  '💡': 'bulb', '🔁': 'retry', '🔄': 'retry', '⏰': 'clock', '⏱️': 'clock', '🏪': 'store', '🎨': 'palette', '💄': 'lipstick',
  '📖': 'book', '📕': 'book', '📗': 'book', '📘': 'book', '🍦': 'icecream', '🍨': 'icecream', '🧋': 'bubbletea', '🥤': 'bubbletea',
  '🍕': 'pizza', '🍗': 'chicken', '🍖': 'chicken', '🛒': 'store', '🎮': 'dice',
};
const EMOJI_TO_CHARACTER = {
  '🐶': 'dog', '🐱': 'cat', '🐰': 'rabbit', '🐻': 'bear', '🐼': 'panda', '🐯': 'tiger', '🦁': 'lion', '🐸': 'frog',
  '🐨': 'koala', '🐹': 'hamster', '🦊': 'fox', '🐧': 'penguin', '👶': 'dog',
};

// 8. 주식 한도 기본값 (전체 자산 중 주식에 넣을 수 있는 비율, 선생님 창구에서 변경)
const DEFAULT_STOCK_LIMIT = 0.7;

// 9. 이용 안내 (art: 'panda' / 'panda-happy' / 'me' / 그림 이름)
//    {limit} 는 지금 주식 한도(%)로 바뀌어 보여요
const GUIDES = {
  student: [
    {
      art: 'panda-happy',
      title: '진담은행에 온 걸 환영해요!',
      body: '공부를 열심히 하면 <b>돈(원)</b>이 생겨요.<br>숙제, 퀴즈, 게임에서 잘하면 <b>선생님이 내 통장에 넣어 주세요.</b><br>모은 돈으로 저금하고, 투자하고, 상점에서 물건도 살 수 있어요!',
    },
    {
      art: 'me',
      title: '내 자산 보기',
      body: '<b>지갑 현금 + 적금 + 주식</b>을 모두 더한 게 내 <b>총 자산</b>이에요.<br>돈을 많이 모으면 <b>칭호</b>가 올라가요.<br>새싹 저금러 → 꼬마 저축왕 → … → <b>진담 갑부</b>!<br>내 캐릭터를 누르면 깡충 뛰어요.',
    },
    {
      art: 'piggy',
      title: '적금: 기다리면 이자가 생겨요',
      body: '<b>적금</b> 탭에서 지갑 돈을 넣어요. 언제든 더 넣을 수 있어요.<br>선생님이 <b>달력을 한 달 넘길 때마다</b> 넣은 돈의 <b>1%</b>가 이자로 쌓여요.<br><b>6개월</b>이 되면 이자까지 모두 지갑으로 돌아와요.<br>중간에 깨면 <b>이자는 사라지고</b> 넣은 돈만 돌아와요.',
    },
    {
      art: 'chart-up',
      title: '주식: 회사의 한 조각을 사요',
      body: '<b>싸게 사서 비싸게 팔면 이익</b>, 비쌀 때 사서 싸게 팔면 손해예요.<br>빨강은 <b>오름</b>, 파랑은 <b>내림</b>이에요.<br><b>규칙 1.</b> 주식에는 내 전체 자산의 <b>{limit}%</b>까지만 넣을 수 있어요.<br><b>규칙 2.</b> 이번 달에 산 주식은 <b>다음 달부터</b> 팔 수 있어요.',
    },
    {
      art: 'news',
      title: '뉴스를 읽으면 힌트가 보여요',
      body: '선생님이 달력을 넘기면 맨 위에 <b>새 경제 뉴스</b>가 나와요.<br><b>호재</b>(좋은 소식)면 주가가 오르기 쉽고, <b>악재</b>(나쁜 소식)면 내리기 쉬워요.<br>뉴스에 나온 회사는 그 달 내내 그쪽으로 움직이는 경우가 많아요.',
    },
    {
      art: 'bag',
      title: '상점에서 물건 사기',
      body: '<b>상점</b>에서 지갑 현금으로 물건을 살 수 있어요.<br>산 물건은 <b>내 가방</b>에 들어가요. 쓰고 싶을 때 <b>선생님께 보여 드리고</b> 「사용하기」를 눌러요.<br><b>프로필 캐릭터</b>도 바꿀 수 있어요. 첫 1번은 무료!',
    },
  ],
  teacher: [
    {
      art: 'panda',
      title: '선생님 창구 들어가기',
      body: '로그인 화면 이름 칸에 <b>선생님 비밀 이름</b>을 쓰면 선생님 창구로 들어와요. (학생들에게는 알려 주지 마세요!)<br>학생은 로그인 화면에서 <b>새 통장 만들기</b>로 직접 가입해요.<br>이 안내는 오른쪽 위 <b>?</b> 버튼으로 언제든 다시 볼 수 있어요.',
    },
    {
      art: 'coin',
      title: '돈 넣어 주기 · 회수하기',
      body: '<b>보상</b>에서 종류를 고르고 학생 옆 <b>「지급」</b>을 눌러요.<br>원래 모은 돈이나 특별 보상은 <b>「직접 입력」</b>을 고르고 금액을 써요.<br>잘못 넣었으면 같은 금액으로 <b>「회수」</b>를 눌러요.<br><b>「모든 학생에게 지급」</b>으로 한 번에 넣을 수도 있어요.',
    },
    {
      art: 'calendar',
      title: '한 달 넘기기',
      body: '<b>「한 달 넘기기」</b>를 누르면<br>① 적금에 1% 이자가 쌓이고 ② 새 경제 뉴스가 나오고 ③ 주가가 움직여요.<br>예: <b>수업 1번 = 한 달</b>처럼 정해서 눌러 주세요.<br>학생이 이번 달에 산 주식은 달력을 넘긴 뒤부터 팔 수 있어요.',
    },
    {
      art: 'shield',
      title: '주식 규칙 정하기',
      body: '<b>달력</b> 칸의 <b>주식 한도</b>에서 학생이 전체 자산 중 몇 %까지 주식에 넣을 수 있는지 정해요.<br>낮추면 안전하지만 살 수 있는 주식이 적고, 높이면 더 자유롭지만 손해도 커질 수 있어요.<br>지금은 <b>{limit}%</b>예요.',
    },
    {
      art: 'ticket',
      title: '상점 · 쿠폰 관리',
      body: '<b>상점</b>에서 상품을 추가하고 가격·수량을 정해요.<br>학생이 물건을 사면 <b>쿠폰</b> 칸에 나타나요. 실제로 주고 나면 <b>「사용 완료」</b>를 눌러요.<br>프로필 바꾸기 가격도 상점 칸에서 정해요.',
    },
    {
      art: 'shield',
      title: '데이터 지키기',
      body: '통장 기록은 <b>이 기기 브라우저</b>에만 저장돼요. 하루 한 번 자동 백업이 돼요.<br>가끔 <b>백업 → 「백업 파일 저장하기」</b>로 파일을 받아 두세요.<br>다른 기기로 옮길 때는 그 파일을 보내서 <b>「백업 파일 불러오기」</b>를 하면 돼요.',
    },
  ],
};
