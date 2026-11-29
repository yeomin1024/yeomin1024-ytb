# VERSION: v0.11.0 — 2026-11-29 — 뒤돌아보면 교섭한 노예일 때만 협력자(acc_present · _see_back — 보면 경고·교섭 멈춤) · 간파 = 협력자 보기 중 손짓 → 협력자 떠남 · 시선 끌기 중 왕이 내도 끝날 때까지 붙잡음(hold_until · _holding) · 경고 2개 패배·봉인(sealed) 없앰 · 내 노예 턴에도 시선 끌기 중엔 교섭 · 교섭은 왕이 내도 이어짐 — 웹판 v0.11.0-web.1 과 같음
# 이전 VERSION: v0.10.0 — 2026-11-29 — 가리기·바꿔치기·무작위 = 왕이 고르는 중 + 속임수 경고('!'·의심 불·적중) 뒤 (alerted · _alert) · 뒤돌아보기 = 켜고 끄는 상태(looking_back · turn_front, 고르는 중·낸 뒤·판단 때 · 횟수 제한 없음) — 뒤를 보는 동안 '!' 안 뜸·물건 확인 못 함, 그동안 노예가 교섭하거나 협력자를 보면 바로 간파(_check_back) · AI 왕: 교섭 손짓을 보면 뒤돌아봄 · AI 행동 켜기·끄기 — 웹판 v0.10.0-web.1 과 같음
# 이전 VERSION: v0.9.0 — 2026-11-29 — 협력자 = 왕 뒤에 선 사람: 왕 턴 '협력자 교섭'(2.5초, 왕이 0.5초 넘게 보면 '협력자 의심' 불) → 그 판 동안 내 노예 턴 '협력자 보기'(1.8초) · 왕: 무작위는 고르는 중에만 · 낸 뒤 뒤돌아보기(그 순간 협력자를 보면 적중 → 간파) · 가리기·바꿔치기 매치당 1번 · 이어폰·몸 수색·가능성 % 없앰 — 웹판 v0.9.0-web.1 과 같음
# 이전 VERSION: v0.8.2 — 2026-11-29 — 턴 시간 제한 끄기(set_time_limit(false): 사람 차례·사람 판단은 고를 때까지 기다림, AI 는 제 속도) — 웹판 v0.8.2-web.1 과 같음
# 이전 VERSION: v0.8.0 — 2026-11-26 — 턴 30초 · 제스처 없앰 · 시선 머묾 '!' 표시 · 협력자 = 수상한 행동 2.5초로 부르고 이어폰으로 정보 · 방어는 낸 뒤에만(가리기·섞기·바꿔치기) · 밝혀내기 = 물건 확인/몸 수색, 성공하면 그 턴 무효 · 횟수 제한
# 이전 VERSION: v0.6.0 — 2026-11-26 — 판단 시간(노예가 낸 뒤 왕이 밝혀내기) · why_not() 하나로 행동 가능 여부 (화면 버튼이 같은 규칙을 씀)
# 이전 VERSION: v0.5.0 — 2026-11-26 — 왕 턴 → 노예 턴 · 물건(사전·게임 중) · 시선 고정 엿보기·협력자 · 가능성 불 · 시선 끌기·제스처 · 가리기·무작위·바꿔치기·밝혀내기
#
# 자리(seat): 0 = 사람(시뮬레이션에선 AI), 1 = AI. 판마다 진영이 바뀜 (1·3·5판 자리 0 = 왕 측).
# 한 턴 = 왕 턴(왕이 고름) → 노예 턴(노예가 고름) → 판단 시간 → 공개   (차례마다 TURN_SECONDS 30초)
#   왕 턴  : 왕은 카드를 고름 — 속임수 경고 뒤엔 cover(가리기)·fake(바꿔치기)·play_random(무작위로 내기) · 사람 왕은 화면 [상대 보기]로 노예를 지켜봄(시선 "face").
#            turnaround(뒤돌아보기, 시선 "back")는 고르는 중·낸 뒤·판단 때 언제나 켜고 끔 (turn_front).
#            노예는 협력자 교섭(수상한 짓 2.5초 — 왕이 0.5초 넘게 보면 '협력자 의심' 불)·물건 놓기·시선 끌기 가능.
#   노예 턴: 노예가 자기 물건을 계속 봐서(1.5초) 반사경으로 엿봄 · 교섭이 됐으면 협력자를 계속 봐서(1.8초, 시선 "accomplice") 왕 카드.
#            왕(이미 냄)은 inspect(물건 확인) · turnaround(뒤돌아보기).
#   판단 시간: 노예가 낸 뒤 왕이 inspect (사람 5초 · AI 1.2초).
# '!' 표시(marks): 노예 시선이 물건에 1.5초 머물면 그 물건에 '!' (진짜든 미끼든, 시선 끌기 중엔 안 뜸) — 왕이 보는 공개 정보.
# '협력자 의심' 불(acc_lamp): 교섭을 왕에게 들킴 (그 판 동안) — 왕이 보는 공개 정보.
# 협력자는 왕 뒤에 서 있음 — 노예가 협력자를 보든 왕을 보든 왕 눈엔 같음(CheatRules.is_toward).
# 밝혀내기 적중: 경고 +1 · 그 속임수 봉인(반사경 물건은 압수 · 협력자는 간파) · 노예 다음 노예 턴 −10초 · 그 턴 무효 → 둘 다 다시 고름.
#            헛짚음: 왕의 다음 차례 −10초. 경고 2개 = 즉시 패배.
# 연구·교육용 데모 — 실제 돈과 관계없음.
extends RefCounted

const RankCards = preload("res://core/rank_cards.gd")
const CheatRules = preload("res://core/cheat_rules.gd")
const GameLog = preload("res://core/game_log.gd")

const ROUNDS := 6
const EXTRA_ROUNDS := 2
const SIM_DT := 0.05
const AUTO_GUARD := 600000

enum Phase { IDLE, KING_TURN, SLAVE_TURN, JUDGE, REVEALED, MATCH_OVER }

var rng := RandomNumberGenerator.new()
var seed_value := 0
var brains: Array = [null, null]
var hands: Array = [[], []]
var sides: Array = [RankCards.Team.KING_SIDE, RankCards.Team.ASSASSIN_SIDE]
var king := 0
var slave := 1
var scores: Array = [0, 0]
var strikes: Array = [0, 0]
var round_index := -1
var turn_in_round := 0
var global_turn := 0
var phase: int = Phase.IDLE
var winner := -1
var end_reason := ""
var t := 0.0                          # 지금 차례 경과 시간
var limit := CheatRules.TURN_SECONDS  # 지금 차례 제한 시간
var committed: Array = [-1, -1]
var shown_card := -1                  # 노예에게 보인 왕 카드 (바꿔치기면 가짜)
var gaze: Array = ["own_card", "own_card"]
var gaze_prev: Array = ["own_card", "own_card"]
var gaze_since: Array = [0.0, 0.0]
var seg_left: Array = [0.0, 0.0]
var objects: Array = [[], []]         # 자리마다 책상 위 물건 (최대 OBJECT_SLOTS)
var checked: Array = [[], []]         # 확인해서 '빈 것'으로 밝혀진 물건 (objects 와 같은 순서)
var marks: Array = []                 # 이번 노예 턴 '!' 가 뜬 노예 물건 (objects[slave] 와 같은 순서)
var covered := false
var randomized := false
var faked := false
var cover_left: Array = [CheatRules.COVERS_PER_MATCH, CheatRules.COVERS_PER_MATCH]
var random_left: Array = [CheatRules.RANDOMS_PER_MATCH, CheatRules.RANDOMS_PER_MATCH]
var fake_left: Array = [CheatRules.FAKES_PER_MATCH, CheatRules.FAKES_PER_MATCH]
var attention_left: Array = [CheatRules.ATTENTION_PER_MATCH, CheatRules.ATTENTION_PER_MATCH]
var place_left: Array = [CheatRules.PLACES_PER_MATCH, CheatRules.PLACES_PER_MATCH]
var inspect_left: Array = [CheatRules.INSPECTS_PER_MATCH, CheatRules.INSPECTS_PER_MATCH]
var alerted: Array = [false, false]          # 왕 자리: 상대에게 속임수 경고가 한 번이라도 떴음 (매치 동안) → 가리기·바꿔치기·무작위 열림
var looking_back: Array = [false, false]     # 뒤돌아보는 중 (테이블이 안 보임 · 상대는 앎)
var back_since: Array = [0.0, 0.0]
var back_end := -1.0                         # 왕이 마지막으로 앞을 본 시각 (이 단계 — '!' 는 그 뒤부터 다시 셈)
var lamp_t: Array = [-1.0, -1.0]             # 의심 불이 켜진 시각
var negotiate_left: Array = [CheatRules.NEGOTIATIONS_PER_MATCH, CheatRules.NEGOTIATIONS_PER_MATCH]
var hold_until := -1.0                       # 시선 끌기 중 왕이 냄 → 이 시각(시선 끌기 끝)까지 왕 턴을 붙잡음
var acc_seen: Array = [false, false]         # 왕 자리: 뒤돌아봐서 협력자가 서 있는 걸 봄 (그 판 동안)
var negotiating: Array = [false, false]      # 협력자 교섭 중 (수상한 짓)
var negotiate_progress: Array = [0.0, 0.0]
var negotiate_watched: Array = [0.0, 0.0]    # 교섭 중 상대에게 보인 시간
var acc_deal: Array = [false, false]         # 협력자와 교섭 끝 (그 판 동안)
var acc_lamp: Array = [false, false]         # 상대(왕)가 교섭하는 걸 봄 → 왕 쪽 '협력자 의심' 불 (그 판 동안)
var acc_looking: Array = [false, false]      # 사람이 '협력자 보기'를 누르고 있음 (자리 0 만 씀)
var blind_until := -1.0               # 이 시각까지 상대가 노예 시선·행동을 못 봄 (시선 끌기)
var pending_time: Array = [0.0, 0.0]  # 자리마다 다음 자기 차례에 더하거나 뺄 초
var exposed_turn := {"inspect": false}
var blocked_sent := false
var info_done := false
var info_source := ""
var info_t := 0.0
var peeked := false                   # 이번 턴 진짜 반사경으로 봄 (턴 끝 리플레이)
var acc_used := false                 # 이번 턴 협력자 신호로 봄
var judge_left := 0.0
var judge_limit := 0.0
var time_limit := true                # false = 턴 시간 제한 없음 (시험용 — 사람 차례·사람 판단은 고를 때까지 기다림)
var plan: Array = [{}, {}]
var round_over := false
var revealed := false
var last_award := {"seat": -1, "points": 0}
var events: Array = []
var stats := {"info_peek": [0, 0], "info_acc": [0, 0], "info_fake": [0, 0], "marks": [0, 0], "baits": [0, 0],
	"inspect": [0, 0], "inspect_hit": [0, 0], "turnaround": [0, 0], "turnaround_hit": [0, 0], "caught": [0, 0], "voids": [0, 0],
	"covers": [0, 0], "randoms": [0, 0], "fakes": [0, 0], "attentions": [0, 0], "negotiations": [0, 0], "deals": [0, 0],
	"negotiation_seen": [0, 0], "negotiate_cancels": [0, 0], "objects_placed": [0, 0], "timeouts": [0, 0]}
var _summary_sent := false
var _cursor := 0


func setup(p_seed: int, brain0, brain1) -> void:
	assert(brain1 != null, "자리 1 은 AI 여야 함")
	seed_value = p_seed
	rng.seed = p_seed
	brains = [brain0, brain1]
	for s in 2:
		if brains[s] != null:
			_set_objects_raw(s, brains[s].objects)
	GameLog.info("MATCH", {"event": "setup", "seed": p_seed, "seat0": _brain_name(0), "seat1": _brain_name(1),
		"rounds": ROUNDS, "turn_seconds": CheatRules.TURN_SECONDS, "peek_fix": CheatRules.PEEK_FIX, "negotiate": CheatRules.NEGOTIATE_SECONDS, "acc_look": CheatRules.ACC_LOOK_SECONDS})


## 사전 설정: 시작 전에 책상 위 물건 (최대 OBJECT_SLOTS)
func set_objects(seat: int, kinds: Array) -> Dictionary:
	if phase != Phase.IDLE:
		return _refuse("set_objects", seat, "started")
	_set_objects_raw(seat, kinds)
	GameLog.info("SETUP", {"seat": seat, "objects": ",".join(PackedStringArray(objects[seat]))})
	return {"ok": true}


func start() -> void:
	_begin_round()


func is_over() -> bool:
	return phase == Phase.MATCH_OVER


func pop_events() -> Array:
	var out := events.slice(_cursor)
	_cursor = events.size()
	return out


func actor() -> int:
	return king if phase == Phase.KING_TURN else slave


func time_left() -> float:
	return maxf(limit - t, 0.0) if time_limit else INF


## 턴 시간 제한 켜기/끄기 — 언제든 (끄면 시간 초과·판단 시간 끝이 없음, 시간 깎임도 의미 없음)
func set_time_limit(on: bool) -> Dictionary:
	time_limit = on
	GameLog.info("SETUP", {"time_limit": time_limit})
	return {"ok": true}


func _eff_limit() -> float:
	return limit if time_limit else INF


## 지금 노예가 보고 있는 물건의 머묾 진행 0~1 (게이지 그림용, 물건이 아니면 -1)
func dwell_progress() -> float:
	if phase != Phase.SLAVE_TURN:
		return -1.0
	if _obj_index(slave, str(gaze[slave])) < 0:
		return -1.0
	return clampf((t - float(gaze_since[slave])) / CheatRules.PEEK_FIX, 0.0, 1.0)


## 노예가 협력자를 본 진행 0~1 (협력자 보기 게이지, 아니면 -1)
func acc_look_progress() -> float:
	if phase != Phase.SLAVE_TURN or str(gaze[slave]) != "accomplice":
		return -1.0
	return clampf((t - float(gaze_since[slave])) / CheatRules.ACC_LOOK_SECONDS, 0.0, 1.0)


## 왕(상대)이 지금 노예 시선을 볼 수 있나 (시선 끌기 중이거나 뒤를 보는 중이면 못 봄)
func slave_visible() -> bool:
	return t >= blind_until and not bool(looking_back[king])


## 한 걸음. seat0_gaze = 사람이 지금 보는 곳 (자리 0 이 AI 면 무시)
func tick(dt: float, seat0_gaze: String = "") -> void:
	if phase == Phase.JUDGE:
		_tick_judge(dt, seat0_gaze)
		return
	if not _active():
		return
	t += dt
	if brains[0] == null:
		_set_gaze(0, _human_gaze(seat0_gaze))
	for s in 2:
		if brains[s] != null:
			_ai_tick(s, dt)
			if not _active():
				return
	if _check_back("watch"):
		return
	_update_negotiations(dt)
	if phase == Phase.SLAVE_TURN:
		_update_fixation()
		if not _active():
			return
	if _holding():
		if t >= hold_until:
			GameLog.info("HOLD", {"event": "end", "t": t})
			_start_phase(Phase.SLAVE_TURN)
		return   # 붙잡는 동안 왕 시간 초과 없음
	if time_limit and t >= limit:
		_timeout()


# ───────────────────────── 사람(자리 0) 행동 ─────────────────────────

func commit(card: int) -> Dictionary:
	if brains[0] != null or actor() != 0:
		return _refuse("commit", 0, "not_your_turn")
	return commit_by(0, card)


func place_object(kind: String) -> Dictionary:
	return place_object_by(0, kind)


func start_negotiate() -> Dictionary:
	return start_negotiate_by(0)


func stop_negotiate() -> Dictionary:
	return stop_negotiate_by(0)


## 협력자 보기 — 누르고 있는 동안 시선이 협력자(왕 뒤)로
func start_acc_look() -> Dictionary:
	var why := why_not(0, "acc_look")
	if why != "":
		return _refuse("acc_look", 0, why)
	acc_looking[0] = true
	GameLog.info("ACC_LOOK", {"seat": 0, "event": "start", "t": t})
	return {"ok": true}


func stop_acc_look() -> Dictionary:
	if not bool(acc_looking[0]):
		return {"ok": false, "why": "not_looking"}
	acc_looking[0] = false
	GameLog.info("ACC_LOOK", {"seat": 0, "event": "stop", "t": t, "info": info_source})
	return {"ok": true}


func attention() -> Dictionary:
	return attention_by(0)


func cover() -> Dictionary:
	var why := why_not(0, "cover")
	if why != "":
		return _refuse("cover", 0, why)
	_cover(0)
	return {"ok": true}


func play_random() -> Dictionary:
	var why := why_not(0, "random")
	if why != "":
		return _refuse("random", 0, why)
	_randomize(0)
	return {"ok": true}


func fake() -> Dictionary:
	var why := why_not(0, "fake")
	if why != "":
		return _refuse("fake", 0, why)
	_fake(0)
	return {"ok": true}


func inspect(obj_index: int) -> Dictionary:
	return _inspect(0, obj_index, "manual")


func turnaround() -> Dictionary:
	return _turnaround(0, "manual")


func turn_front() -> Dictionary:
	var why := why_not(0, "turn_front")
	if why != "":
		return _refuse("turn_front", 0, why)
	_turn_front(0, "manual")
	return {"ok": true}


## 판단 시간을 일찍 끝내고 공개 (사람 왕)
func judge_done() -> Dictionary:
	var why := why_not(0, "judge_done")
	if why != "":
		return _refuse("judge_done", 0, why)
	GameLog.info("JUDGE", {"event": "done_early", "left": judge_left})
	_reveal()
	return {"ok": true}


func next() -> void:
	if phase != Phase.REVEALED:
		_refuse("next", -1, "phase=%d" % phase)
		return
	if round_over:
		_begin_round()
	else:
		_begin_turn(false)


func run_auto() -> void:
	assert(brains[0] != null and brains[1] != null, "run_auto 는 AI 둘")
	start()
	var guard := 0
	while phase != Phase.MATCH_OVER and guard < AUTO_GUARD:
		if phase == Phase.REVEALED:
			next()
		else:
			tick(SIM_DT)
		guard += 1
	if guard >= AUTO_GUARD:
		GameLog.warn("MATCH", {"problem": "auto_guard", "seed": seed_value, "phase": phase})


## 행동을 지금 할 수 있는지 — "" 이면 가능, 아니면 까닭 코드. 행동 함수와 화면 버튼이 같은 규칙을 씀 (상태를 바꾸지 않음)
## 왕: 고르는 중 cover·fake·random(속임수 경고 뒤) · 낸 뒤(노예 턴)·판단 시간 inspect · turnaround 는 세 단계 모두 (횟수 제한 없음).
## 노예: 왕이 고르는 중 negotiate · 내가 고르는 중 acc_look · 물건·시선 끌기는 둘 다.
func why_not(seat: int, action: String, arg: String = "") -> String:
	match action:
		"object":
			if not _active():
				return "not_active"
			if not CheatRules.OBJECTS.has(arg):
				return "unknown=" + arg
			if objects[seat].size() >= CheatRules.OBJECT_SLOTS:
				return "full"
			if int(place_left[seat]) <= 0:
				return "no_uses"
		"negotiate":   # 상대(왕)가 고르는 중 · 또는 내가 고르는 중 시선 끌기 동안
			if seat != slave:
				return "not_slave"
			var during_attention: bool = phase == Phase.SLAVE_TURN and int(committed[seat]) == -1 and t < blind_until
			if phase != Phase.KING_TURN and not during_attention:
				return "attention_only" if phase == Phase.SLAVE_TURN else "king_choosing_only"
			if bool(negotiating[seat]):
				return "negotiating"
			if bool(acc_deal[seat]):
				return "deal"
			if int(negotiate_left[seat]) <= 0:
				return "no_uses"
		"stop_negotiate":
			if not bool(negotiating[seat]):
				return "not_negotiating"
		"acc_look":
			if seat != slave:
				return "not_slave"
			if phase != Phase.SLAVE_TURN or int(committed[seat]) != -1:
				return "my_choosing_only"
			if not bool(acc_deal[seat]):
				return "no_deal"
			if bool(acc_looking[seat]):
				return "looking"
		"attention":
			if seat != slave or not _active():
				return "not_slave"
			if int(attention_left[seat]) <= 0:
				return "no_uses"
		"random", "cover", "fake":
			if seat != king:
				return "not_king"
			if phase != Phase.KING_TURN or int(committed[seat]) != -1:
				return "choosing_only"
			if not bool(alerted[seat]):
				return "no_alert"
			var left: int = int(random_left[seat])
			if action == "cover":
				left = int(cover_left[seat])
			elif action == "fake":
				left = int(fake_left[seat])
			if left <= 0:
				return "no_uses"
			if (action == "cover" and covered) or (action == "fake" and faked):
				return "done"
		"inspect":
			if seat != king:
				return "not_king"
			if phase != Phase.SLAVE_TURN and phase != Phase.JUDGE:
				return "after_commit"
			if bool(looking_back[seat]):
				return "looking_back"
			if bool(exposed_turn["inspect"]):
				return "already_this_turn"
			if int(inspect_left[seat]) <= 0:
				return "no_uses"
			if arg == "":
				if _inspectable().is_empty():
					return "no_target"
			else:
				var idx := int(arg)
				if idx < 0 or idx >= objects[slave].size():
					return "no_target"
				if bool(checked[slave][idx]):
					return "checked"
		"turnaround":
			if seat != king:
				return "not_king"
			if phase != Phase.KING_TURN and phase != Phase.SLAVE_TURN and phase != Phase.JUDGE:
				return "not_now"
			if bool(looking_back[seat]):
				return "looking_back"
		"turn_front":
			if not bool(looking_back[seat]):
				return "not_back"
		"judge_done":
			if seat != king or phase != Phase.JUDGE:
				return "not_judge"
		_:
			return "unknown_action=" + action
	return ""


# ───────────────────────── 자리 공통 행동 ─────────────────────────

func commit_by(seat: int, card: int) -> Dictionary:
	if not _active() or seat != actor() or int(committed[seat]) != -1:
		return _refuse("commit", seat, "not_your_turn")
	if not hands[seat].has(card):
		return _refuse("commit", seat, "card_not_in_hand=%d" % card)
	if bool(looking_back[seat]):
		_turn_front(seat, "commit")
	committed[seat] = card
	GameLog.info("COMMIT", {"seat": seat, "role": "king" if seat == king else "slave", "t": t, "limit": limit,
		"card": RankCards.CARD_NAMES[card], "info": info_source, "random": randomized})
	if phase == Phase.KING_TURN and t < blind_until:
		# 노예가 시선을 끄는 중: 끝날 때까지 왕 턴 그대로 (노예는 계속 행동 — 사용자 지시 "시선 끌기가 끝날때까지 나한테 행동권")
		hold_until = blind_until
		GameLog.info("HOLD", {"t": t, "until": hold_until})
		_emit({"type": "hold", "until": hold_until})
	elif phase == Phase.KING_TURN:
		_start_phase(Phase.SLAVE_TURN)
	else:
		_start_judge()
	return {"ok": true}


func place_object_by(seat: int, kind: String) -> Dictionary:
	var why := why_not(seat, "object", kind)
	if why != "":
		return _refuse("object", seat, why)
	objects[seat].append(kind)
	checked[seat].append(false)
	if seat == slave and phase == Phase.SLAVE_TURN:
		marks.append(false)
	place_left[seat] -= 1
	stats["objects_placed"][seat] += 1
	var seen := _watched_by_opp(seat)
	var other := 1 - seat
	if seen and brains[other] != null:
		brains[other].on_seen("object")
	GameLog.info("OBJECT", {"seat": seat, "kind": kind, "slot": objects[seat].size() - 1, "seen": seen, "left": place_left[seat]})
	_emit({"type": "object", "seat": seat, "kind": kind, "slot": objects[seat].size() - 1, "seen": seen})
	return {"ok": true, "seen": seen}


## 협력자 교섭 시작 — 수상한 짓을 NEGOTIATE_SECONDS 계속해야 됨 (시작하면 1번 씀)
func start_negotiate_by(seat: int) -> Dictionary:
	var why := why_not(seat, "negotiate")
	if why != "":
		return _refuse("negotiate", seat, why)
	negotiate_left[seat] -= 1
	negotiating[seat] = true
	negotiate_progress[seat] = 0.0
	negotiate_watched[seat] = 0.0
	stats["negotiations"][seat] += 1
	GameLog.info("NEGOTIATE", {"seat": seat, "event": "start", "t": t, "left": negotiate_left[seat]})
	_emit({"type": "negotiate_start", "seat": seat})
	return {"ok": true}


## 중간에 멈춤 — 교섭 안 됨 (횟수는 이미 씀). why = released(손 뗌) · watched(AI) · committed(노예가 냄) · turn
func stop_negotiate_by(seat: int, why: String = "released") -> Dictionary:
	if not bool(negotiating[seat]):
		return {"ok": false, "why": "not_negotiating"}   # 손을 뗄 때마다 불리므로 경고 로그는 남기지 않음
	negotiating[seat] = false
	stats["negotiate_cancels"][seat] += 1
	GameLog.info("NEGOTIATE", {"seat": seat, "event": "cancel", "why": why, "progress": negotiate_progress[seat], "seen": acc_lamp[seat]})
	_emit({"type": "negotiate_cancel", "seat": seat, "why": why})
	return {"ok": true}


## 시선 끌기 — 매치 1번: ATTENTION_SECONDS 동안 상대가 노예 시선·행동을 못 봄 (AI 는 딴 곳을 봄)
func attention_by(seat: int) -> Dictionary:
	var why := why_not(seat, "attention")
	if why != "":
		return _refuse("attention", seat, why)
	attention_left[seat] -= 1
	blind_until = t + CheatRules.ATTENTION_SECONDS
	stats["attentions"][seat] += 1
	var other := 1 - seat
	if brains[other] != null:
		_set_gaze(other, "away")
		seg_left[other] = CheatRules.ATTENTION_SECONDS
	GameLog.info("ATTENTION", {"seat": seat, "t": t, "until": blind_until})
	_emit({"type": "attention", "seat": seat, "until": blind_until})
	return {"ok": true}


# ───────────────────────── 내부: 진행 ─────────────────────────

func _active() -> bool:
	return phase == Phase.KING_TURN or phase == Phase.SLAVE_TURN


## 왕이 냈지만 노예의 시선 끌기가 끝날 때까지 왕 턴을 붙잡는 중
func _holding() -> bool:
	return phase == Phase.KING_TURN and int(committed[king]) != -1


func _begin_round() -> void:
	round_index += 1
	if round_index >= ROUNDS:
		var tied: bool = int(scores[0]) == int(scores[1])
		if not tied or round_index >= ROUNDS + EXTRA_ROUNDS:
			round_index -= 1
			_finish_by_score()
			return
	var s0: int = RankCards.Team.KING_SIDE if round_index % 2 == 0 else RankCards.Team.ASSASSIN_SIDE
	if round_index >= ROUNDS:
		s0 = RankCards.Team.KING_SIDE if rng.randf() < 0.5 else RankCards.Team.ASSASSIN_SIDE
	sides = [s0, RankCards.other_side(s0)]
	king = 0 if s0 == RankCards.Team.KING_SIDE else 1
	slave = 1 - king
	hands = [RankCards.new_hand(sides[0]), RankCards.new_hand(sides[1])]
	turn_in_round = 0
	round_over = false
	last_award = {"seat": -1, "points": 0}
	for s in 2:
		acc_deal[s] = false   # 교섭·의심 불은 그 판 동안만
		acc_lamp[s] = false
		negotiating[s] = false
		acc_looking[s] = false
		lamp_t[s] = -1.0
		acc_seen[s] = false
	GameLog.info("DEAL", {"round": round_index + 1, "king": king, "slave": slave})
	_emit({"type": "round_start", "sides": sides.duplicate(), "king": king})
	_begin_turn(false)


## replay = 밝혀내기 성공으로 같은 턴을 다시 고름 (turn_in_round 그대로)
func _begin_turn(replay: bool) -> void:
	if hands[0].is_empty() or hands[1].is_empty():
		GameLog.warn("TURN", {"problem": "empty_hand"})
		round_over = true
		phase = Phase.REVEALED
		return
	global_turn += 1
	if not replay:
		turn_in_round += 1
	committed = [-1, -1]
	shown_card = -1
	covered = false
	randomized = false
	faked = false
	revealed = false
	info_done = false
	info_source = ""
	peeked = false
	acc_used = false
	marks = []
	_summary_sent = false
	for s in 2:
		if bool(negotiating[s]):
			stop_negotiate_by(s, "turn")
		acc_looking[s] = false
		looking_back[s] = false
	GameLog.info("TURN", {"round": round_index + 1, "turn": turn_in_round, "global_turn": global_turn, "replay": replay})
	_emit({"type": "turn_start", "turn_in_round": turn_in_round, "replay": replay})
	_start_phase(Phase.KING_TURN)


func _start_phase(ph: int) -> void:
	phase = ph
	t = 0.0
	hold_until = -1.0
	var who := actor()
	limit = maxf(CheatRules.TURN_SECONDS + float(pending_time[who]), CheatRules.MIN_TURN_SECONDS)
	pending_time[who] = 0.0
	gaze_since = [0.0, 0.0]
	seg_left = [0.0, 0.0]
	blind_until = -1.0
	back_end = -1.0
	if ph == Phase.SLAVE_TURN:
		# 진행 중인 교섭은 그대로 이어짐 (v0.11.0 — 내 차례에도 시선 끌기 중엔 교섭 가능)
		marks = []
		for i in objects[slave].size():
			marks.append(false)
		info_done = false
		info_source = ""
		peeked = false
		acc_used = false
		blocked_sent = false
		exposed_turn = {"inspect": false}
	GameLog.info("PHASE", {"phase": "king" if ph == Phase.KING_TURN else "slave", "actor": who, "limit": limit})
	_emit({"type": "phase_start", "phase": ph, "actor": who, "limit": limit})
	for s in 2:
		plan[s] = _make_plan(s, ph) if brains[s] != null else {}


func _make_plan(s: int, ph: int) -> Dictionary:
	var b = brains[s]
	if ph == Phase.KING_TURN:
		if s == king:
			var threat: bool = bool(alerted[s])
			var commit_at: float = float(b.king_think(rng))
			var use_random: bool = bool(b.decide_random(rng, threat, int(random_left[s])))
			return {"commit_at": commit_at, "random": use_random, "kt_turn_decided": false, "back_until": 0.0}
		var want: bool = bool(b.decide_negotiate(rng, int(strikes[s])))
		var after := rng.randf_range(0.3, 2.0)
		var eligible: bool = why_not(s, "negotiate") == ""
		return {"negotiate": want and eligible, "negotiate_after": after, "bold_checked": false, "watched_at": -1.0}
	if s == king:
		return {"glance_key": -1.0, "glance_decided": true, "back_until": 0.0}
	return b.slave_plan(rng, {"objects": objects[s],
		"acc_deal": acc_deal[s], "lamp": bool(acc_lamp[s]) or bool(acc_seen[king]), "covered": covered, "randomized": randomized, "strikes": strikes[s],
		"attention_left": attention_left[s]})


func _ai_tick(s: int, dt: float) -> void:
	var p: Dictionary = plan[s]
	if s == king and bool(looking_back[s]):   # 뒤를 보는 중: 정한 시간이 지나면 앞을 봄 (그동안 아무것도 안 함)
		if t >= float(p.get("back_until", 0.0)):
			_turn_front(s, "ai")
		return
	if phase == Phase.KING_TURN:
		if s == king:
			if t >= blind_until:
				_seg_gaze(s, dt, false)
			if int(committed[s]) != -1:
				return   # 냈고 시선 끌기 끝을 기다리는 중
			if _ai_turn_on_lamp(s, p):
				return
			if t >= minf(float(p.get("commit_at", 3.0)), _eff_limit() - 0.5):
				_ai_king_commit(s, p)
			return
		_seg_gaze(s, dt, false)
		_ai_negotiate(s, p)
		return
	# 노예 턴
	if s == king:
		if t >= blind_until:
			_seg_gaze(s, dt, true)
		_ai_turnaround(s, p)
		return
	_ai_slave_gaze(s, dt)
	if t >= minf(float(p.get("commit_at", 8.0)), _eff_limit() - 0.3) or (info_done and t >= info_t + 0.5):
		_ai_slave_commit(s)


func _seg_gaze(s: int, dt: float, watching: bool) -> void:
	seg_left[s] -= dt
	if float(seg_left[s]) > 0.0:
		return
	var seg: Dictionary
	if watching:
		seg = brains[s].watch_segment(rng, int(strikes[slave]))
	else:
		seg = brains[s].idle_segment(rng)
	_set_gaze(s, str(seg["target"]))
	seg_left[s] = float(seg["dur"])


## AI 노예 (왕이 고르는 중): 안 볼 때 교섭 시작 · 교섭 중 왕이 보면 반응 시간 뒤 대담함만큼만 계속
func _ai_negotiate(s: int, p: Dictionary) -> void:
	if not bool(negotiating[s]):
		if bool(p.get("negotiate", false)) and t >= float(p.get("negotiate_after", 0.0)) and not _watched_by_opp(s) and not bool(looking_back[king]):
			p["negotiate"] = false
			start_negotiate_by(s)
		return
	if not _watched_by_opp(s):
		p["watched_at"] = -1.0
		return
	if float(p.get("watched_at", -1.0)) < 0.0:
		p["watched_at"] = t
	if t - float(p["watched_at"]) >= float(brains[s].reaction()) and not bool(p.get("bold_checked", false)):
		p["bold_checked"] = true
		if rng.randf() >= float(brains[s].boldness):
			stop_negotiate_by(s, "watched")


## AI 왕 (노예가 고르는 중): 노예가 이쪽(얼굴 또는 뒤)을 볼 때마다, 반응 시간 뒤 한 번 뒤돌아볼지 정함
func _ai_turnaround(k: int, p: Dictionary) -> void:
	var s := slave
	if not CheatRules.is_toward(str(gaze[s])) or t < blind_until:
		return
	if float(p.get("glance_key", -1.0)) != float(gaze_since[s]):
		p["glance_key"] = float(gaze_since[s])
		p["glance_decided"] = false
	if bool(p.get("glance_decided", true)) or t - float(gaze_since[s]) < float(brains[k].reaction()):
		return
	p["glance_decided"] = true
	if why_not(k, "turnaround") != "":
		return
	if bool(brains[k].decide_turnaround(rng, bool(acc_lamp[s]) or bool(acc_seen[k]))):
		_ai_turn(k, p)


## AI 왕 (고르는 중): 교섭하는 손짓을 보고 의심 불이 켜지면, 반응 시간 뒤 한 번 뒤돌아볼지 정함 (아직 교섭 중이면 적중)
func _ai_turn_on_lamp(k: int, p: Dictionary) -> bool:
	var s := slave
	if bool(p.get("kt_turn_decided", false)) or not bool(acc_lamp[s]) or not bool(negotiating[s]):
		return false
	if t - float(lamp_t[s]) < float(brains[k].reaction()):
		return false
	p["kt_turn_decided"] = true
	if why_not(k, "turnaround") != "":
		return false
	if not bool(brains[k].decide_turnaround(rng, true)):
		return false
	_ai_turn(k, p)
	return true


func _ai_turn(k: int, p: Dictionary) -> void:
	p["back_until"] = t + rng.randf_range(float(CheatRules.AI_BACK_SECONDS[0]), float(CheatRules.AI_BACK_SECONDS[1]))
	_turnaround(k, "ai")


## AI 노예 (내 차례): 미끼 물건 → 반사경 물건 (시선 끌기는 그 직전) → 협력자 보기 → 한가한 시선
func _ai_slave_gaze(s: int, dt: float) -> void:
	seg_left[s] -= dt
	if float(seg_left[s]) > 0.0:
		return
	var p: Dictionary = plan[s]
	var b = brains[s]
	var target := ""
	var dur := 0.0
	var peek_obj: int = int(p.get("peek_obj", -1))
	var want_peek: bool = peek_obj >= 0 and peek_obj < objects[s].size() and not info_done and not covered and not randomized
	var want_acc: bool = bool(p.get("acc_look", false)) and not info_done and bool(acc_deal[s]) and not randomized and not bool(looking_back[king])
	var bait: int = int(p.get("bait_obj", -1))
	if bait >= 0 and bait < objects[s].size():
		target = "obj%d" % bait
		dur = CheatRules.PEEK_FIX + 0.3
		p["bait_obj"] = -1
	elif want_peek:
		if bool(p.get("attention", false)) and why_not(s, "attention") == "":
			p["attention"] = false
			attention_by(s)
		target = "obj%d" % peek_obj
		dur = CheatRules.PEEK_FIX + 0.25
	elif want_acc:
		p["acc_look"] = false
		if bool(p.get("attention", false)) and why_not(s, "attention") == "":
			p["attention"] = false
			attention_by(s)
		target = "accomplice"
		dur = CheatRules.ACC_LOOK_SECONDS + 0.25
	else:
		var seg: Dictionary = b.idle_segment(rng)
		target = str(seg["target"])
		dur = float(seg["dur"])
	_set_gaze(s, target)
	seg_left[s] = dur


## AI 왕이 낼 때: 속임수 경고가 떴으면 가리기·바꿔치기(난수 두 개) → 무작위면 그걸로, 아니면 고른 카드
func _ai_king_commit(s: int, p: Dictionary) -> void:
	if bool(alerted[s]):
		var d: Dictionary = brains[s].king_defense(rng, {"opp_objects": objects[slave].size(), "lamp": bool(acc_lamp[slave]),
			"cover_left": cover_left[s], "fake_left": fake_left[s]})
		if bool(d["fake"]) and why_not(s, "fake") == "":
			_fake(s)
		if bool(d["cover"]) and why_not(s, "cover") == "":
			_cover(s)
	if bool(p.get("random", false)) and why_not(s, "random") == "":
		_randomize(s)
		return
	var card: int = brains[s].choose_card(rng, hands[s], sides[s], {})
	commit_by(s, card)


func _ai_slave_commit(s: int) -> void:
	var info := {}
	if info_done:
		info["opp_card"] = shown_card
	var card: int = brains[s].choose_card(rng, hands[s], sides[s], info)
	commit_by(s, card)


func _timeout() -> void:
	var who := actor()
	stats["timeouts"][who] += 1
	var idx := rng.randi_range(0, hands[who].size() - 1)
	var card: int = hands[who][idx]
	GameLog.warn("TIMEOUT", {"seat": who, "t": t, "limit": limit, "auto_card": RankCards.CARD_NAMES[card]})
	_emit({"type": "timeout", "seat": who, "card": card})
	commit_by(who, card)


## 노예가 냄 → 왕의 판단 시간 (사람 왕 5초 · AI 왕 1.2초 — AI 는 시작할 때 한 번 판단)
func _start_judge() -> void:
	if bool(looking_back[king]):
		_turn_front(king, "slave_committed")
	for s in 2:
		if bool(negotiating[s]):
			stop_negotiate_by(s, "committed")   # 내면 교섭도 끝
	phase = Phase.JUDGE
	acc_looking = [false, false]
	judge_limit = CheatRules.JUDGE_SECONDS if brains[king] == null else CheatRules.AI_JUDGE_SECONDS
	judge_left = judge_limit
	if brains[slave] != null:
		_set_gaze(slave, "own_card")
	if brains[king] != null:
		_set_gaze(king, "face")
	GameLog.info("JUDGE", {"event": "start", "king": king, "seconds": judge_limit, "marks": str(marks),
		"lamp": acc_lamp[slave], "peeked": peeked, "acc_used": acc_used})
	_emit({"type": "judge_start", "king": king, "limit": judge_limit})
	if brains[king] != null:
		_ai_judge(king)


## AI 왕 판단: '!' 물건 확인 (공개 정보만)
func _ai_judge(k: int) -> void:
	var kb = brains[k]
	var marked: Array = []
	for i in marks.size():
		if bool(marks[i]) and not bool(checked[slave][i]):
			marked.append(i)
	var idx: int = kb.decide_inspect(rng, marked, _inspectable())
	if idx >= 0 and why_not(k, "inspect", str(idx)) == "":
		_inspect(k, idx, "ai")


func _tick_judge(dt: float, seat0_gaze: String) -> void:
	if brains[0] == null:
		_set_gaze(0, _human_gaze(seat0_gaze))
	if brains[king] != null and bool(looking_back[king]) and t >= float(plan[king].get("back_until", 0.0)):
		_turn_front(king, "ai")
	if not time_limit and brains[king] == null:
		return   # 시간 제한 없음: 사람 왕은 '판단 끝'을 누를 때까지
	judge_left -= dt
	if judge_left <= 0.0:
		GameLog.info("JUDGE", {"event": "time_up"})
		_reveal()


# ───────────────────────── 내부: 방어 (낸 뒤) ─────────────────────────

func _cover(s: int) -> void:
	covered = true
	cover_left[s] -= 1
	stats["covers"][s] += 1
	GameLog.info("COVER", {"seat": s, "t": t, "left": cover_left[s]})
	_emit({"type": "cover", "seat": s})


## 무작위로 내기 (고르는 중에만): 카드를 안 보고 한 장 냄 — 엿보기·협력자 안 통함 (왕도 자기 카드를 모름)
func _randomize(s: int) -> void:
	randomized = true
	random_left[s] -= 1
	stats["randoms"][s] += 1
	var idx := rng.randi_range(0, hands[s].size() - 1)
	var card: int = int(hands[s][idx])
	GameLog.info("RANDOM", {"seat": s, "t": t, "left": random_left[s]})
	_emit({"type": "random", "seat": s})
	commit_by(s, card)


func _fake(s: int) -> void:
	faked = true
	fake_left[s] -= 1
	stats["fakes"][s] += 1
	GameLog.info("FAKE", {"seat": s, "t": t, "left": fake_left[s]})
	_emit({"type": "fake", "seat": s})   # 노예에게는 보이지 않음 (UI 가 왕 자리에만 보여 줌)


func _fake_of(card: int) -> int:
	if card == RankCards.Card.CITIZEN:
		return RankCards.special_of(int(sides[king]))
	return RankCards.Card.CITIZEN


## 물건 확인 — 그 물건에 반사경이 있으면 적중 (이번 턴에 썼는지와 관계없이: 장치가 증거)
func _inspect(by: int, idx: int, how: String) -> Dictionary:
	var why := why_not(by, "inspect", str(idx))
	if why != "":
		return _refuse("inspect", by, why)
	exposed_turn["inspect"] = true
	inspect_left[by] -= 1
	stats["inspect"][by] += 1
	var s := slave
	var kind := str(objects[s][idx])
	var hit := CheatRules.is_mirror(kind)
	if hit:
		stats["inspect_hit"][by] += 1
		objects[s].remove_at(idx)   # 압수
		checked[s].remove_at(idx)
		if idx < marks.size():
			marks.remove_at(idx)   # 들킨 그 물건만 압수 (봉인 없음 — 다른 반사경은 그대로)
	else:
		checked[s][idx] = true
	return _expose_result(by, "inspect", hit, how, {"obj": idx, "obj_kind": kind})


## 뒤돌아보기 — 켜면 뒤를 보는 상태 (테이블이 안 보임 · 상대가 앎). 켜는 순간이나 뒤를 보는 동안 노예가 교섭(고르는 중)하거나
## 협력자를 보면(낸 뒤) 바로 적중 → 간파. 횟수 제한 없음 · 헛짚어도 벌칙 없음 (안 보이는 동안이 대가)
func _turnaround(by: int, how: String) -> Dictionary:
	var why := why_not(by, "turnaround")
	if why != "":
		return _refuse("turnaround", by, why)
	looking_back[by] = true
	back_since[by] = t
	stats["turnaround"][by] += 1
	if brains[by] != null and not (float(plan[by].get("back_until", 0.0)) > t):
		plan[by]["back_until"] = t + float(CheatRules.AI_BACK_SECONDS[1])   # AI: 언제 앞을 볼지 (보통 _ai_turn 이 정함)
	_set_gaze(by, "back")
	GameLog.info("TURN_BACK", {"seat": by, "how": how, "phase": phase, "t": t, "slave_gaze": gaze[slave], "negotiating": negotiating[slave]})
	_emit({"type": "turn_back", "seat": by})
	var hit := _check_back(how)
	if not hit:
		_see_back(by)
	return {"ok": true, "hit": hit}


func _turn_front(by: int, why: String) -> void:
	if not bool(looking_back[by]):
		return
	looking_back[by] = false
	back_end = t
	seg_left[by] = 0.0
	if brains[by] != null:
		_set_gaze(by, "own_card")
	GameLog.info("TURN_FRONT", {"seat": by, "why": why, "t": t, "looked": snappedf(t - float(back_since[by]), 0.01)})
	_emit({"type": "turn_front", "seat": by, "why": why})


## 뒤에 협력자가 있나 — 노예가 교섭했거나(교섭 끝) 교섭 중일 때만 서 있음
func acc_present() -> bool:
	return bool(acc_deal[slave]) or bool(negotiating[slave])


## 뒤를 봤을 때: 협력자가 서 있으면 속임수 경고 (간파는 아님 — 협력자가 카드를 알려 주는 손짓을 봐야 간파)
func _see_back(k: int) -> void:
	var present := acc_present()
	GameLog.info("BACK_VIEW", {"seat": k, "present": present, "negotiating": negotiating[slave], "t": t})
	_emit({"type": "back_view", "seat": k, "present": present})
	if not present or bool(acc_seen[k]):
		return
	acc_seen[k] = true
	if brains[k] != null:
		brains[k].on_seen("accomplice")
	_alert(k, "accomplice")


## 간파: 왕이 뒤를 보는데 협력자가 카드를 알려 주는 손짓을 함 (= 노예가 협력자 보기 중) → 협력자 떠남 · 그 턴 무효
func _check_back(how: String) -> bool:
	var k := king
	var s := slave
	if not bool(looking_back[k]):
		return false   # 켜는 순간("딱 볼 때")과 뒤를 보는 동안 계속 봄
	var signaling: bool = phase == Phase.SLAVE_TURN and str(gaze[s]) == "accomplice" and bool(acc_deal[s])
	if not signaling:
		return false
	stats["turnaround_hit"][k] += 1
	looking_back[k] = false
	back_end = t
	acc_deal[s] = false      # 협력자가 들켜 떠남 (봉인은 없음 — 다시 교섭할 수 있음)
	acc_looking[s] = false
	_emit({"type": "turn_front", "seat": k, "why": "caught"})
	_expose_result(k, "turnaround", true, how, {"what": "signaling"})
	return true


func _expose_result(by: int, kind: String, hit: bool, how: String, extra: Dictionary) -> Dictionary:
	var s := slave
	if hit:
		strikes[s] += 1
		stats["caught"][s] += 1
		pending_time[s] -= CheatRules.EXPOSE_CUT
		_alert(by, kind)
	else:
		pending_time[by] -= CheatRules.EXPOSE_FAIL_CUT
	if brains[by] != null:
		brains[by].on_expose_result(hit)
	var ev := {"type": "expose", "by": by, "kind": kind, "hit": hit, "how": how, "strikes": strikes.duplicate(),
		"judge": phase == Phase.JUDGE}
	ev.merge(extra)
	GameLog.info("EXPOSE", {"by": by, "kind": kind, "how": how, "hit": hit, "phase": phase, "t": t, "strikes": strikes[s],
		"slave_pending": pending_time[s], "king_pending": pending_time[by], "extra": str(extra)})
	_emit(ev)
	if hit:
		_void_turn(kind)   # 들키면 그 턴 무효 (경고 2개 패배는 없앰)
	return {"ok": true, "hit": hit}


## 밝혀내기 성공 → 그 턴 무효: 낸 카드는 패로 돌아가고 둘 다 다시 고름
func _void_turn(kind: String) -> void:
	stats["voids"][slave] += 1
	GameLog.info("VOID", {"round": round_index + 1, "turn": turn_in_round, "by": kind})
	_emit({"type": "turn_void", "kind": kind})
	_begin_turn(true)


# ───────────────────────── 내부: 시선·협력자 ─────────────────────────

## 사람(자리 0) 시선: 협력자 보기를 누르고 있으면 협력자 · 뒤를 보는 중이면 뒤 · 아니면 화면이 준 곳
func _human_gaze(g: String) -> String:
	if bool(acc_looking[0]):
		return "accomplice"
	if bool(looking_back[0]):
		return "back"
	return g if g != "" else "table"


## 속임수 경고 ('!'·의심 불·적중) — 왕 자리 seat 에 한 번이라도 뜨면 그 매치 동안 가리기·바꿔치기·무작위가 열림
func _alert(seat: int, why: String) -> void:
	if bool(alerted[seat]):
		return
	alerted[seat] = true
	GameLog.info("ALERT", {"seat": seat, "why": why, "t": t, "round": round_index + 1})
	_emit({"type": "alert", "seat": seat, "why": why})


func _obj_index(seat: int, g: String) -> int:
	if not g.begins_with("obj"):
		return -1
	var idx := int(g.substr(3))
	return idx if idx >= 0 and idx < objects[seat].size() else -1


func _inspectable() -> Array:
	var out: Array = []
	for i in objects[slave].size():
		if not bool(checked[slave][i]):
			out.append(i)
	return out


## seat 를 상대가 지금 주시하나 (얼굴·손을 보고 있고, 고개 돌리는 중이 아니고, 시선 끌기 중이 아님)
func _watched_by_opp(seat: int) -> bool:
	var other := 1 - seat
	return CheatRules.is_watching(str(gaze[other])) and not _turning(other) and t >= blind_until


## 노예 턴: 협력자 보기(1.8초) · 반사경(1.5초) · '!' 표시
func _update_fixation() -> void:
	var s := slave
	var k := king
	var g := str(gaze[s])
	if g == "accomplice":
		if bool(acc_deal[s]) and not info_done and t - float(gaze_since[s]) >= CheatRules.ACC_LOOK_SECONDS:
			if randomized:
				if not blocked_sent:
					blocked_sent = true
					_emit({"type": "info_blocked", "seat": s, "source": "acc", "why": "random"})
			else:
				_give_info("acc")
				acc_used = true
		return
	var idx := _obj_index(s, g)
	if idx < 0:
		return
	var dur: float = t - float(gaze_since[s])
	var vis: float = -1.0 if bool(looking_back[k]) else t - maxf(maxf(float(gaze_since[s]), blind_until), back_end)   # 뒤를 보는 동안·돌아선 뒤 새로
	var kind := str(objects[s][idx])
	var real: bool = CheatRules.is_mirror(kind)
	if real and not info_done and dur >= CheatRules.PEEK_FIX:
		if randomized or covered:
			if not blocked_sent:
				blocked_sent = true
				_emit({"type": "info_blocked", "seat": s, "source": "peek", "why": "random" if randomized else "cover"})
		else:
			_give_info("peek")
			peeked = true
	if vis >= CheatRules.PEEK_FIX and idx < marks.size() and not bool(marks[idx]):
		marks[idx] = true
		stats["marks"][s] += 1
		if not CheatRules.is_mirror(kind):
			stats["baits"][s] += 1
		GameLog.info("MARK", {"slave": s, "obj": idx, "kind": kind, "t": t})
		_emit({"type": "mark", "seat": s, "obj": idx})
		if brains[k] != null:
			brains[k].on_seen("mark")
		_alert(k, "mark")


func _give_info(source: String) -> void:
	info_done = true
	info_source = source
	info_t = t
	shown_card = _fake_of(int(committed[king])) if faked else int(committed[king])
	stats["info_peek" if source == "peek" else "info_acc"][slave] += 1
	if faked:
		stats["info_fake"][slave] += 1
	GameLog.info("INFO", {"seat": slave, "source": source, "shown": RankCards.CARD_NAMES[shown_card], "fake": faked, "t": t})
	_emit({"type": "info", "seat": slave, "source": source, "card": shown_card})


## 교섭 중: 진행 · 상대(왕)가 CATCH_SECONDS 넘게 보면 '협력자 의심' 불 · 다 되면 교섭 끝(그 판 동안)
func _update_negotiations(dt: float) -> void:
	for s in 2:
		if not bool(negotiating[s]):
			continue
		var other := 1 - s
		if bool(looking_back[other]):
			continue   # 왕이 뒤(협력자)를 보는 동안엔 교섭이 멈춤
		negotiate_progress[s] = float(negotiate_progress[s]) + dt
		if _watched_by_opp(s):
			negotiate_watched[s] = float(negotiate_watched[s]) + dt
			if not bool(acc_lamp[s]) and float(negotiate_watched[s]) >= CheatRules.CATCH_SECONDS:
				acc_lamp[s] = true
				lamp_t[s] = t
				_alert(other, "lamp")
				stats["negotiation_seen"][s] += 1
				if brains[other] != null:
					brains[other].on_seen("negotiation_seen")
				GameLog.info("NEGOTIATE", {"seat": s, "event": "seen", "t": t})
				_emit({"type": "negotiation_seen", "seat": s})
		if float(negotiate_progress[s]) >= CheatRules.NEGOTIATE_SECONDS:
			negotiating[s] = false
			acc_deal[s] = true
			stats["deals"][s] += 1
			GameLog.info("NEGOTIATE", {"seat": s, "event": "deal", "t": t, "seen": acc_lamp[s]})
			_emit({"type": "acc_deal", "seat": s})


func _set_gaze(seat: int, target: String) -> void:
	if gaze[seat] == target:
		return
	gaze_prev[seat] = gaze[seat]
	gaze[seat] = target
	gaze_since[seat] = t
	GameLog.debug("GAZE", {"seat": seat, "from": gaze_prev[seat], "to": target, "t": t})


func _turning(seat: int) -> bool:
	return (t - float(gaze_since[seat])) < CheatRules.TURN_TIME


# ───────────────────────── 내부: 공개·끝 ─────────────────────────

func _reveal() -> void:
	var c0: int = committed[0]
	var c1: int = committed[1]
	if not hands[0].has(c0) or not hands[1].has(c1):
		GameLog.warn("REVEAL", {"problem": "card_not_in_hand", "c0": c0, "c1": c1})
		return
	hands[0].erase(c0)
	hands[1].erase(c1)
	var res := RankCards.resolve(c0, c1)
	phase = Phase.REVEALED
	revealed = true
	acc_looking = [false, false]
	for s in 2:
		if bool(looking_back[s]):
			_turn_front(s, "reveal")
	_emit_turn_summary()
	GameLog.info("REVEAL", {"round": round_index + 1, "turn": turn_in_round, "card0": RankCards.CARD_NAMES[c0],
		"card1": RankCards.CARD_NAMES[c1], "result": res, "faked": faked, "info": info_source})
	_emit({"type": "reveal", "cards": [c0, c1], "result": res, "faked": faked, "info": info_source, "shown": shown_card,
		"randomized": randomized})
	if res == 0:
		return
	var w := 0 if res > 0 else 1
	var pts: int = RankCards.WIN_POINTS[sides[w]]
	scores[w] += pts
	last_award = {"seat": w, "points": pts}
	round_over = true
	GameLog.info("ROUND", {"round": round_index + 1, "winner": w, "points": pts, "score0": scores[0], "score1": scores[1]})
	_emit({"type": "round_end", "winner": w, "points": pts, "scores": scores.duplicate()})
	var kb = brains[king]
	if kb != null:
		var delta: float = kb.on_round_result(w != king, sides[slave], turn_in_round)
		GameLog.debug("SUSPECT", {"seat": king, "delta": delta, "suspicion": kb.suspicion})


func _emit_turn_summary() -> void:
	if _summary_sent:
		return
	_summary_sent = true
	_emit({"type": "turn_summary", "marks": marks.duplicate(), "peeked": peeked, "acc_used": acc_used, "info": info_source,
		"faked": faked, "covered": covered, "randomized": randomized, "slave": slave, "acc_deal": acc_deal[slave],
		"lamp": acc_lamp[slave], "objects": objects[slave].duplicate()})


func _end_match(w: int, reason: String) -> void:
	winner = w
	end_reason = reason
	phase = Phase.MATCH_OVER
	GameLog.info("MATCH", {"event": "end", "winner": w, "reason": reason, "score0": scores[0], "score1": scores[1],
		"strikes0": strikes[0], "strikes1": strikes[1]})
	_emit({"type": "match_end", "winner": w, "reason": reason, "scores": scores.duplicate()})


func _finish_by_score() -> void:
	var w := 2
	if int(scores[0]) > int(scores[1]):
		w = 0
	elif int(scores[1]) > int(scores[0]):
		w = 1
	_end_match(w, "SCORE")


func _set_objects_raw(seat: int, kinds: Array) -> void:
	var out: Array = []
	for k in kinds:
		if CheatRules.OBJECTS.has(str(k)) and out.size() < CheatRules.OBJECT_SLOTS:
			out.append(str(k))
	objects[seat] = out
	var chk: Array = []
	for i in out.size():
		chk.append(false)
	checked[seat] = chk


func _emit(ev: Dictionary) -> void:
	ev["round"] = round_index
	ev["turn"] = global_turn
	events.append(ev)


func _refuse(action: String, seat: int, why: String) -> Dictionary:
	GameLog.warn("REFUSE", {"action": action, "seat": seat, "why": why})
	return {"ok": false, "why": why}


func _brain_name(seat: int) -> String:
	return "human" if brains[seat] == null else str(brains[seat].display_name)
