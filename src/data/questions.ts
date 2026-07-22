export type TypeKey =
  | "delay"
  | "spend"
  | "home"
  | "excuse"
  | "plan"
  | "attention"
  | "glass"
  | "godlife";

export interface Option {
  text: string;
  type: TypeKey;
}

export interface Question {
  text: string;
  options: Option[];
}

export const QUESTIONS: Question[] = [
  {
    text: "월요일 아침, 알람이 울렸다. 당신의 선택은?",
    options: [
      { text: "5분만... 하다가 40분 뒤에 눈 뜸", type: "delay" },
      { text: "일어나긴 하는데 침대에서 폰 30분", type: "home" },
      { text: "미라클모닝 3일차. 오늘은 실패", type: "godlife" },
      { text: "알람 소리에 심장 떨어질 뻔함", type: "glass" },
    ],
  },
  {
    text: "통장 잔고를 확인했다. 지금 기분은?",
    options: [
      { text: "어? 내 돈 어디 갔지? (매달 반복)", type: "spend" },
      { text: "다음 달부터 진짜 아낀다 (매달 다짐)", type: "excuse" },
      { text: "가계부 앱만 4개째 설치함", type: "plan" },
      { text: "잔고 보기 무서워서 안 봄", type: "glass" },
    ],
  },
  {
    text: "친구가 약속을 잡자고 한다. 솔직한 속마음은?",
    options: [
      { text: "나가기 귀찮다... 취소됐으면 좋겠다", type: "home" },
      { text: "가서 사진 찍고 스토리 올릴 생각부터 함", type: "attention" },
      { text: "일정표에 적어두고 당일에 미룸", type: "delay" },
      { text: "메뉴, 동선, 시간까지 내가 다 짜야 직성 풀림", type: "plan" },
    ],
  },
  {
    text: "새해 목표, 어떻게 됐나요?",
    options: [
      { text: "1월 3일까지는 완벽했다", type: "godlife" },
      { text: "목표 세우는 데만 이틀 씀. 실행은 아직", type: "plan" },
      { text: "올해는 상황이 안 좋았을 뿐", type: "excuse" },
      { text: "새해 목표? 세운 적도 없는데", type: "delay" },
    ],
  },
  {
    text: "택배 상자가 오늘도 도착했다.",
    options: [
      { text: "뭐 시켰는지 기억 안 나지만 설렘", type: "spend" },
      { text: "언박싱 찍어서 올려야지", type: "attention" },
      { text: "이건 소비가 아니라 투자다", type: "excuse" },
      { text: "박스는 3주째 현관에 그대로", type: "delay" },
    ],
  },
  {
    text: "단톡방에서 내 말에 아무도 답이 없다.",
    options: [
      { text: "내가 뭘 잘못 말했나 3시간 곱씹음", type: "glass" },
      { text: "다시 한번 더 보내서 반응 유도함", type: "attention" },
      { text: "다들 바쁜가 보지~ 하고 넘김 (안 넘겨짐)", type: "excuse" },
      { text: "어차피 나갈까 고민 중이던 방임", type: "home" },
    ],
  },
  {
    text: "주말 이틀이 주어졌다. 실제로 한 일은?",
    options: [
      { text: "누워서 폰 하다 보니 일요일 밤", type: "home" },
      { text: "운동 가려고 운동복까지 입고 다시 누움", type: "godlife" },
      { text: "밀린 일 하려 했는데 청소부터 함", type: "delay" },
      { text: "카페 가서 공부하는 사진만 찍고 옴", type: "attention" },
    ],
  },
  {
    text: "세일 문구를 봤다. '오늘만 70% 할인'",
    options: [
      { text: "이건 사는 게 이득이지 (또 삼)", type: "spend" },
      { text: "필요 없지만 장바구니에 일단 담음", type: "delay" },
      { text: "안 사면 손해라는 논리를 스스로 개발함", type: "excuse" },
      { text: "지출 계획표 열어보고 결국 삼", type: "plan" },
    ],
  },
  {
    text: "SNS에 올린 글, 반응이 신경 쓰이나요?",
    options: [
      { text: "좋아요 수 10분마다 확인함", type: "attention" },
      { text: "반응 없으면 조용히 삭제함", type: "glass" },
      { text: "올리고 나서 오글거려서 후회함", type: "home" },
      { text: "갓생 인증용으로만 씀. 실제론 다름", type: "godlife" },
    ],
  },
  {
    text: "과제나 업무 마감 전날 밤, 당신은?",
    options: [
      { text: "지금부터 시작. 나는 마감의 사나이", type: "delay" },
      { text: "밤샘 각오하며 자기 전 계획표부터 작성", type: "plan" },
      { text: "'컨디션이 안 좋아서'라는 말 준비함", type: "excuse" },
      { text: "스트레스로 배달음식 시킴", type: "spend" },
    ],
  },
  {
    text: "누가 나를 살짝 지적했다. 반응은?",
    options: [
      { text: "겉으론 웃고 집 가서 이불킥", type: "glass" },
      { text: "그럴 만한 사정이 있었다고 3분 설명함", type: "excuse" },
      { text: "쿨한 척 받아치고 SNS에 명언 올림", type: "attention" },
      { text: "다음부턴 잘하겠다고 하고 안 고침", type: "delay" },
    ],
  },
  {
    text: "자기계발, 어디까지 해봤나요?",
    options: [
      { text: "인강 결제만 하고 수강률 3%", type: "spend" },
      { text: "플래너, 다이어리, 앱 다 있음. 기록은 없음", type: "plan" },
      { text: "새벽 기상 인증방 들어갔다 조용히 나옴", type: "godlife" },
      { text: "유튜브로 남의 갓생만 열심히 봄", type: "home" },
    ],
  },
];
