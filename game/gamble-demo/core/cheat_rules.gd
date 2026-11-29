# VERSION: v0.10.0 — 2026-11-29 — 가리기·바꿔치기·무작위 = 왕이 고르는 중 + 속임수 경고 뒤 · 뒤돌아보기 횟수 제한 없앰(켜고 끄는 상태) · AI_BACK_SECONDS · 상대 행동 목록 AI_ACTIONS — 웹판 v0.10.0-web.1 과 같음
# 이전 VERSION: v0.9.0 — 2026-11-29 — 협력자 = 왕 뒤에 선 사람: 교섭(왕 턴, 2.5초 · 0.5초 넘게 보이면 '협력자 의심' 불) · 협력자 보기(노예 턴, 1.8초) · 뒤돌아보기(3번) · 가리기·바꿔치기 매치당 1번 · 이어폰·몸 수색·가능성 % 없앰
# 이전 VERSION: v0.8.0 — 2026-11-26 — 턴 30초 · 제스처 없앰 · 협력자 = 원격 + 이어폰(부르기 = 수상한 행동 2.5초, 보고 있으면 가능성 ↑) · 밝혀내기 = 물건 확인 / 몸 수색 · 성공하면 그 턴 무효 · 모든 행동 횟수 제한
# 이전 VERSION: v0.6.0 — 2026-11-26 — 판단 시간 값: 노예가 낸 뒤 사람 왕 5초 · AI 왕 1.2초
# 이전 VERSION: v0.5.0 — 2026-11-26 — 물건(반사경·미끼) · 시선 고정 엿보기 1.5초·협력자 1.8초 · 가능성 불 · 시선 끌기 · 제스처 · 가리기·무작위·바꿔치기·밝혀내기 값
#
# 사용자 규칙 (2026-11-29, v0.9.0):
#   "왕 차례 일때 - 카드 선택 중 일 때 무작위 내기는 예외로 선택중 일때만 할 수 있다 내가 선택중일 때 상대쪽 버튼을 클릭하면 상대를 볼 수 있다
#    이 때 상대를 봤을 때 수상한 짓을 발각했을 때 협력자 의심에 불이 들어온다 (협력자 가능성을 없애)
#    - 카드 선택 한 후(상대와 상대 테이블이 보인다) 밝혀내기 -> 물건이나 상대를 누르면 뒤돌아서 협력자 확인 가능,
#    상대가 딱 협력자를 보고 있을 때 써야 속임수 의심이 들때 가리기, 바꿔치기 가능(전체 한 게임당 1번씩만 사용 가능)
#    노예 차례 일때 - 상대가 카드 선택 중일 때 협력자 교섭하기(수상한 짓)는 상대가 카드를 먼저 고르고 있을 때 할 수 있다
#    상대한테 발각되지 않도록 버튼을 일정시간 동안 누르고 있어야한다
#    - 내가 카드 선택 중일 때 협력자 보기 버튼을 일정 시간 눌러서 상대 카드 확인 가능, 간파당했을 경우 사용하지 못함"
#   → 협력자는 왕 뒤에 서 있음 (왕 카드가 보이는 자리). 왕 눈엔 노예가 협력자를 봐도 왕 자신을 보는 것과 똑같음.
#   → 물건 클릭 = 물건 확인(반사경이면 적중), 상대 클릭 = 뒤돌아보기(노예가 그 순간 협력자를 보고 있으면 적중 → 간파).
# 사용자 규칙 (2026-11-29, v0.10.0):
#   "바꿔치기, 가리기, 무작위 내기는 내가 카드 선택 중일 때만 하는거야 속임수 경고가 한번이라도 떳으면 가능하고
#    그리고 선택 끝나도 협력자 확인 가능하게 해야지 하면 뒤쪽을 보는거니까 상대 테이블을 못 보는거고 상대도 내가 뒤를 보고 있다는 걸 모션으로 알 수 있으니까
#    그리고 옵션으로 상대가 취할 수 있는 모션을 체크해서 on/off 할 수 있도록 해봐" · "뒤돌아보기는 선택 중, 후에도 계속 사용할 수 있는거야"
#   → 속임수 경고 = '!'·'협력자 의심' 불·경고(적중) 중 하나 (그 왕 자리에 매치 동안 한 번이라도)
#   → 뒤돌아보기 = 켜고 끄는 상태 (고르는 중·낸 뒤·판단 때, 횟수 제한 없음) — 뒤를 보는 동안 테이블이 안 보이고 상대는 그걸 봄
# 사용자 규칙 (2026-11-26, v0.8.0 — 그대로): 턴 30초 · 시선 머묾 게이지 → '!' · 방어는 낸 뒤 · 밝혀내기 성공 = 그 턴 무효 · 경고 2개 = 패배
# 연구·교육용 데모 — 실제 돈과 관계없음.
extends RefCounted

const PEEK_FIX := 1.5              # 반사경 물건을 계속 봐야 하는 시간 (게이지가 다 차는 시간)
const TURN_SECONDS := 30.0         # 왕 턴·노예 턴 기본 시간
const MIN_TURN_SECONDS := 5.0      # 깎여도 남는 최소 차례 시간
const EXPOSE_CUT := 10.0           # 밝혀내기 성공: 노예가 다시 고르는 노예 턴 −10초
const EXPOSE_FAIL_CUT := 10.0      # 밝혀내기 실패: 왕의 다음 차례 −10초
const ATTENTION_SECONDS := 3.0     # 시선 끌기: 상대가 내 시선·행동을 못 보는 시간
const ATTENTION_PER_MATCH := 1     # 사용자 규칙 "한번만 가능"
const COVERS_PER_MATCH := 1        # 가리기 (낼 카드 위 칩 → 반사경 안 통함) — 고르는 중 · 사용자 규칙 "한 게임당 1번씩만"
const FAKES_PER_MATCH := 1         # 바꿔치기 (엿본 쪽에 가짜를 보여 줌) — 같음
const RANDOMS_PER_MATCH := 2       # 무작위로 내기 (고르는 중에만 — 안 보고 한 장 → 엿보기·협력자 안 통함) · 셋 다 속임수 경고 뒤에
const PLACES_PER_MATCH := 2        # 게임 중 물건 놓기
const INSPECTS_PER_MATCH := 3      # 물건 확인
# 뒤돌아보기는 횟수 제한 없음 (사용자 규칙 "계속 사용할 수 있는거야")
const NEGOTIATIONS_PER_MATCH := 2  # 협력자 교섭 시도 (시작하면 1번 씀, 중간에 멈춰도)
const NEGOTIATE_SECONDS := 2.5     # 교섭(수상한 짓)을 이만큼 계속 누르고 있어야 됨
const CATCH_SECONDS := 0.5         # 교섭 중 상대(왕)가 이만큼 넘게 보면 '협력자 의심' 불
const ACC_LOOK_SECONDS := 1.8      # 협력자를 이만큼 계속 보면 왕 카드
const OBJECT_SLOTS := 3
const TURN_TIME := 0.4             # 시선을 옮기는 시간 (이동 중엔 '주시'가 아님)
const STRIKES_TO_LOSE := 2
const JUDGE_SECONDS := 5.0         # 노예가 낸 뒤 사람 왕이 판단하는 시간
const AI_JUDGE_SECONDS := 1.2      # AI 왕의 판단 시간 (판단은 시작할 때 한 번)
const AI_BACK_SECONDS := [1.0, 2.5]   # AI 왕이 한 번 뒤를 보는 시간
## 물건 — mirror = 속에 반사경 (엿보기 가능 · 확인하면 들킴), 없으면 미끼. look = 겉모양 (반사경이 있든 없든 같음)
const OBJECTS := {
	"lighter": {"name": "라이터", "mirror": true, "look": "lighter"},
	"lighter_plain": {"name": "라이터", "mirror": false, "look": "lighter"},
	"cigcase": {"name": "담뱃갑", "mirror": true, "look": "cigcase"},
	"cigcase_plain": {"name": "담뱃갑", "mirror": false, "look": "cigcase"},
	"glass": {"name": "술잔", "mirror": false, "look": "glass"},
	"phone": {"name": "휴대폰", "mirror": false, "look": "phone"},
}
## 상대(AI)가 할 수 있는 행동 — 화면 옵션에서 하나씩 켜고 끔 (ai_brain.gd allow) · [키, 이름, 쪽]
const AI_ACTIONS := [
	["watch", "나를 지켜보기 (얼굴·손을 봄)", "both"],
	["peek", "반사경 엿보기", "slave"], ["bait", "미끼 물건 보기 ('!' 띄우기)", "slave"],
	["negotiate", "협력자 교섭", "slave"], ["acc_look", "협력자 보기", "slave"], ["attention", "시선 끌기", "slave"],
	["random", "무작위로 내기", "king"], ["cover", "가리기", "king"], ["fake", "바꿔치기", "king"],
	["inspect", "물건 확인", "king"], ["turnaround", "뒤돌아보기", "king"],
]
## AI 가 수상한 것을 봤을 때 오르는 의심 (로그 오즈)
const SUSPICION_ADD := {"object": 0.5, "negotiation_seen": 0.5, "mark": 0.3}


static func is_mirror(kind: String) -> bool:
	return bool(OBJECTS.get(kind, {}).get("mirror", false))


## 이 시선이면 상대를 '주시' 중 (협력자 교섭·물건 놓기를 알아챔)
static func is_watching(target: String) -> bool:
	return target == "face" or target == "hands"


## 왕 쪽을 보는 시선 — 왕 얼굴이든 왕 뒤 협력자든 왕 눈엔 똑같이 보임
static func is_toward(target: String) -> bool:
	return target == "face" or target == "accomplice"
