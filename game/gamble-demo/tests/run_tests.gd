# VERSION: v0.11.0 — 2026-11-29 — 뒤돌아보면 교섭한 노예일 때만 협력자(경고·교섭 멈춤) · 간파 = 협력자 보기 중 손짓 → 협력자 떠남 · 시선 끌기 중 왕이 내도 붙잡음 · 노예 턴 시선 끌기 중 교섭 · 경고 2개 패배·봉인 없앰 — 웹판 tests/core.test.js v0.11.0-web.1 과 같은 시험
# 이전 VERSION: v0.10.0 — 2026-11-29 — 방어(가리기·바꿔치기·무작위) = 고르는 중 + 속임수 경고 뒤 · 뒤돌아보기 = 켜고 끄는 상태(횟수 제한 없음 · 뒤를 보는 동안 테이블 안 보임 · 그동안 교섭·협력자 보기 = 간파) · 경고 · AI 행동 켜기·끄기 — 웹판 tests/core.test.js v0.10.0-web.1 과 같은 시험
# 이전 VERSION: v0.9.0 — 2026-11-29 — 협력자 교섭·의심 불·협력자 보기·뒤돌아보기 시험 (부르기·몸 수색 시험은 지움) · 무작위는 고르는 중에만 · 가리기·바꿔치기 매치당 1번 — 웹판 tests/core.test.js v0.9.0-web.1 과 같은 시험
# 이전 VERSION: v0.8.2 — 2026-11-29 — 시험 더함: 턴 시간 제한 끄기 (사람 차례·판단은 기다림, AI 는 제 속도)
# 이전 VERSION: v0.8.0 — 2026-11-26 — 30초 턴 · 방어는 낸 뒤에만 · '!' 표시·게이지 · 협력자 부르기(주시 → 가능성)·이어폰 정보 · 물건 확인/몸 수색 · 성공 시 그 턴 무효 · 횟수 제한 시험
# 이전 VERSION: v0.6.0 — 2026-11-26 — 판단 시간(노예가 낸 뒤 밝혀내기·일찍 공개·AI 왕 1.2초) · 버튼 활성 조건 = 실제 규칙 시험
# 이전 VERSION: v0.5.0 — 2026-11-26 — 왕 턴/노예 턴 · 시선 고정 엿보기·협력자 · 가능성 불(진짜·미끼) · 가리기·무작위·바꿔치기 · 밝혀내기 · 시선 끌기 · 제스처 시험
#
# 실행 (저장소 맨 위에서):
#   godot --headless --path game/gamble-demo --script res://tests/run_tests.gd
# 실패가 하나라도 있으면 종료 코드 1. (같은 시험을 웹판 core.js 로 먼저 돌려 127개 통과 확인 — node game/gamble-web/tests/core.test.js)
extends SceneTree

const RankCards = preload("res://core/rank_cards.gd")
const CheatRules = preload("res://core/cheat_rules.gd")
const AiBrain = preload("res://core/ai_brain.gd")
const GambleMatch = preload("res://core/match.gd")
const GameLog = preload("res://core/game_log.gd")

const DT := 0.05

var _passes := 0
var _fails := 0


func _initialize() -> void:
	GameLog.level = GameLog.Level.ERROR   # 시험 중 거절(REFUSE) 경고는 일부러 내는 것이라 숨김
	var tests: Array = [
		["rules_table", _t_rules_table],
		["phases", _t_phases],
		["defense_while_choosing", _t_defense_while_choosing],
		["defense_once_per_match", _t_defense_once_per_match],
		["alerts", _t_alerts],
		["objects", _t_objects],
		["peek_gauge", _t_peek_gauge],
		["marks_regardless", _t_marks_regardless],
		["negotiate", _t_negotiate],
		["attention_holds_turn", _t_attention_holds_turn],
		["negotiate_ai_seen_by_human_king", _t_negotiate_ai_seen_by_human_king],
		["attention_hides_negotiation", _t_attention_hides_negotiation],
		["acc_look", _t_acc_look],
		["turnaround_after_commit", _t_turnaround_after_commit],
		["turnaround_while_choosing", _t_turnaround_while_choosing],
		["back_blinds_table", _t_back_blinds_table],
		["ai_turnaround", _t_ai_turnaround],
		["ai_allow", _t_ai_allow],
		["inspect", _t_inspect],
		["defenses", _t_defenses],
		["attention", _t_attention],
		["ai_judge", _t_ai_judge],
		["no_strike_loss_no_seal", _t_no_strike_loss_no_seal],
		["judge", _t_judge],
		["buttons_match_rules", _t_buttons_match_rules],
		["ai_ignores_hidden_card", _t_ai_ignores_hidden_card],
		["timeout", _t_timeout],
		["no_time_limit", _t_no_time_limit],
		["tiebreak", _t_tiebreak],
		["determinism", _t_determinism],
		["auto_match_sane", _t_auto_match_sane],
	]
	var t0 := Time.get_ticks_msec()
	for t in tests:
		var before := _fails
		var fn: Callable = t[1]
		fn.call()
		print("[TEST] name=%s result=%s" % [t[0], "PASS" if _fails == before else "FAIL"])
	print("[TEST] checks_passed=%d checks_failed=%d ms=%d" % [_passes, _fails, Time.get_ticks_msec() - t0])
	quit(1 if _fails > 0 else 0)


# ───────────────────────── 도우미 ─────────────────────────

func _check(cond: bool, msg: String) -> void:
	if cond:
		_passes += 1
	else:
		_fails += 1
		printerr("  FAIL: " + msg)


func _brain(kind: String):
	var b = AiBrain.new()
	b.configure(kind)
	return b


func _hm(p_seed: int, ai, objs = null):
	var m = GambleMatch.new()
	m.setup(p_seed, null, ai)
	if objs != null:
		m.set_objects(0, objs)
	return m


## seconds 만큼 (DT 단위) 흘림 — 단계가 바뀌면 멈춤
func _run(m, seconds: float, gaze: String) -> void:
	var ph: int = int(m.phase)
	for i in ceili(seconds / DT):
		m.tick(DT, gaze)
		if int(m.phase) != ph:
			return


func _run_until(m, cond: Callable, gaze: String, seconds: float = 40.0) -> bool:
	for i in int(seconds / DT):
		if bool(cond.call()):
			return true
		m.tick(DT, gaze)
	return bool(cond.call())


## 2판(사람 = 노예 측)을 시작해 노예 턴까지
func _start_slave(m) -> void:
	m.round_index = 0
	m.start()
	_run_until(m, func(): return int(m.phase) == GambleMatch.Phase.SLAVE_TURN, "table")


## 2판(사람 = 노예 측) 왕 턴 — AI 왕은 오래 고르게 (교섭 시험용)
func _start_king_choosing(m) -> void:
	m.round_index = 0
	m.start()
	m.plan[m.king]["commit_at"] = 30.0
	m.plan[m.king]["random"] = false


func _first(m, type_name: String) -> Dictionary:
	for ev in m.events:
		if str(ev["type"]) == type_name:
			return ev
	return {}


# ───────────────────────── 시험 ─────────────────────────

func _t_rules_table() -> void:
	var king: int = RankCards.Card.KING
	var cit: int = RankCards.Card.CITIZEN
	var asn: int = RankCards.Card.ASSASSIN
	_check(RankCards.resolve(king, cit) == 1 and RankCards.resolve(cit, asn) == 1 and RankCards.resolve(asn, king) == 1, "왕 > 시민 > 암살자 > 왕")
	_check(RankCards.resolve(cit, cit) == 0, "시민 = 시민")
	_check(CheatRules.is_mirror("lighter") and not CheatRules.is_mirror("lighter_plain") and not CheatRules.is_mirror("glass"), "반사경 여부")
	_check(CheatRules.TURN_SECONDS == 30.0, "턴 30초")


func _t_phases() -> void:
	var m = _hm(1, _brain("inert"))
	m.start()
	_check(int(m.king) == 0 and int(m.phase) == GambleMatch.Phase.KING_TURN and m.actor() == 0 and float(m.limit) == 30.0, "1판: 사람 왕 턴 30초")
	m.commit(int(m.hands[0][0]))
	_check(int(m.phase) == GambleMatch.Phase.SLAVE_TURN and m.actor() == 1, "그다음 AI 노예 턴")
	_run(m, 15.0, "table")
	_check(int(m.phase) == GambleMatch.Phase.JUDGE, "AI 노예가 냄 → 판단 시간")
	_run(m, 5.1, "table")
	_check(int(m.phase) == GambleMatch.Phase.REVEALED, "판단 시간이 끝나면 공개")
	var m2 = _hm(2, _brain("inert"))
	m2.round_index = 0
	m2.start()
	_check(int(m2.king) == 1 and int(m2.phase) == GambleMatch.Phase.KING_TURN and m2.actor() == 1, "2판: AI 왕 턴")
	_run(m2, 7.0, "table")
	_check(int(m2.phase) == GambleMatch.Phase.SLAVE_TURN and m2.actor() == 0 and int(m2.committed[1]) != -1, "그다음 사람 노예 턴")


func _t_defense_while_choosing() -> void:
	var m = _hm(3, _brain("inert"), ["lighter"])
	m.start()
	_check(_all_why(m, ["cover", "fake", "random"], "no_alert"), "속임수 경고 전엔 가리기·바꿔치기·무작위 잠김")
	_check(str(m.why_not(0, "inspect")) == "after_commit" and str(m.why_not(0, "turnaround")) == "", "고르는 중: 물건 확인 ✗ · 뒤돌아보기 ○")
	m.alerted[0] = true
	_check(_all_why(m, ["cover", "fake", "random"], ""), "경고가 뜬 뒤엔 열림")
	_check(bool(m.cover()["ok"]) and bool(m.fake()["ok"]) and bool(m.covered) and bool(m.faked) and int(m.phase) == GambleMatch.Phase.KING_TURN,
		"고르는 중 가리기·바꿔치기 (카드는 아직)")
	m.commit(int(m.hands[0][0]))
	_check(_all_why(m, ["cover", "fake", "random"], "choosing_only") and bool(m.covered) and bool(m.faked), "낸 뒤엔 못 함 · 준비한 건 그대로")
	var m2 = _hm(30, _brain("inert"), [])
	m2.start()
	m2.alerted[0] = true
	_check(bool(m2.play_random()["ok"]) and bool(m2.randomized) and int(m2.phase) == GambleMatch.Phase.SLAVE_TURN and m2.hands[0].has(int(m2.committed[0])),
		"무작위 = 고르는 중 아무 카드나 냄")


func _all_why(m, actions: Array, want: String) -> bool:
	for a in actions:
		if str(m.why_not(0, str(a))) != want:
			return false
	return true


func _t_defense_once_per_match() -> void:
	var m = _hm(31, _brain("inert"), [])
	m.start()
	m.alerted[0] = true
	_check(bool(m.cover()["ok"]) and bool(m.fake()["ok"]), "1번째 가리기·바꿔치기")
	m.commit(int(m.hands[0][0]))
	m._void_turn("test")
	_check(str(m.why_not(0, "cover")) == "no_uses" and str(m.why_not(0, "fake")) == "no_uses", "매치당 1번씩만")
	_check(CheatRules.COVERS_PER_MATCH == 1 and CheatRules.FAKES_PER_MATCH == 1, "값 1·1")


func _t_alerts() -> void:
	var m = _hm(32, _brain("inert"), ["lighter_plain"])
	_start_slave(m)
	_run(m, 1.6, "obj0")
	_check(bool(m.marks[0]) and bool(m.alerted[1]) and not bool(m.alerted[0]) and str(_first(m, "alert").get("why", "")) == "mark",
		"'!' 가 뜨면 (그 왕에게) 경고 → 방어 열림")
	var b = _brain("inert")
	b.acc_rate = 1.0
	var m2 = _hm(33, b, [])
	m2.start()
	_run_until(m2, func(): return bool(m2.negotiating[1]), "table", 10.0)
	_run(m2, 1.0, "face")
	_check(bool(m2.acc_lamp[1]) and bool(m2.alerted[0]) and str(_first(m2, "alert").get("why", "")) == "lamp" and str(m2.why_not(0, "cover")) == "",
		"의심 불이 켜지면 그 자리에서 열림")
	var m3 = _hm(34, _brain("inert"), [])
	m3.round_index = 0
	m3.start()
	_check(not bool(m3.alerted[1]) and str(m3.why_not(1, "random")) == "no_alert", "AI 왕도 경고 전엔 잠김")


func _t_objects() -> void:
	var m = _hm(20, _brain("inert"), ["lighter", "glass", "phone", "cigcase"])
	_check(m.objects[0].size() == CheatRules.OBJECT_SLOTS, "사전 설정은 3개까지")
	var m2 = _hm(21, _brain("inert"), [])
	m2.start()
	_check(not bool(m2.set_objects(0, ["glass"])["ok"]), "시작 뒤엔 사전 설정 불가")
	_check(bool(m2.place_object("lighter")["ok"]) and bool(m2.place_object("lighter_plain")["ok"]), "게임 중 두 번 놓기")
	var r: Dictionary = m2.place_object("glass")
	_check(not bool(r["ok"]) and str(r["why"]) == "no_uses", "게임 중 놓기는 매치 %d번" % CheatRules.PLACES_PER_MATCH)


func _t_peek_gauge() -> void:
	var m = _hm(4, _brain("inert"), ["lighter", "glass"])
	_start_slave(m)
	_run(m, 1.0, "obj0")
	var g: float = m.dwell_progress()
	_check(_first(m, "info").is_empty() and g > 0.5 and g < 0.8, "1초: 카드 안 보임, 게이지 약 0.67")
	_run(m, 0.1, "table")
	_run(m, 1.0, "obj0")
	_check(_first(m, "info").is_empty(), "눈을 떼면 처음부터")
	_run(m, 0.6, "obj0")
	var ev := _first(m, "info")
	_check(not ev.is_empty() and int(ev["card"]) == int(m.committed[m.king]) and str(ev["source"]) == "peek" and bool(m.marks[0]),
		"1.5초 계속 보면 카드 + '!'")


func _t_marks_regardless() -> void:
	var m = _hm(5, _brain("inert"), ["lighter", "glass"])
	_start_slave(m)
	_run(m, 1.6, "obj1")
	_check(bool(m.marks[1]) and not bool(m.marks[0]) and _first(m, "info").is_empty() and int(m.stats["baits"][0]) == 1,
		"미끼 물건도 1.5초면 '!' (카드는 안 보임)")


func _t_negotiate() -> void:
	var w = _brain("inert")
	w.force_watch = "face"
	var m = _hm(6, w, [])
	_start_king_choosing(m)
	_check(int(m.phase) == GambleMatch.Phase.KING_TURN and int(m.slave) == 0 and str(m.why_not(0, "acc_look")) == "my_choosing_only", "왕이 고르는 중 · 협력자 보기는 아직")
	_check(bool(m.start_negotiate()["ok"]) and bool(m.negotiating[0]) and int(m.negotiate_left[0]) == CheatRules.NEGOTIATIONS_PER_MATCH - 1, "교섭 시작 (1번 씀)")
	_run(m, 1.0, "table")
	_check(bool(m.acc_lamp[0]) and not _first(m, "negotiation_seen").is_empty(), "보는 중(돌아보는 0.4초 뒤) 0.5초 → 협력자 의심 불")
	_run(m, 1.6, "table")
	_check(bool(m.acc_deal[0]) and not bool(m.negotiating[0]) and not _first(m, "acc_deal").is_empty(), "2.5초 → 교섭 끝")
	_check(str(m.why_not(0, "negotiate")) == "deal", "그 판엔 다시 안 해도 됨")
	var w2 = _brain("inert")
	w2.force_watch = "away"
	var m2 = _hm(7, w2, [])
	_start_king_choosing(m2)
	m2.start_negotiate()
	_run(m2, 2.6, "table")
	_check(bool(m2.acc_deal[0]) and not bool(m2.acc_lamp[0]), "안 볼 때 → 불 없이 교섭")
	var m3 = _hm(8, w2, [])
	_start_king_choosing(m3)
	m3.start_negotiate()
	_run(m3, 1.0, "table")
	m3.stop_negotiate()
	_check(not bool(m3.acc_deal[0]) and int(m3.negotiate_left[0]) == CheatRules.NEGOTIATIONS_PER_MATCH - 1, "손을 떼면 실패 · 횟수 씀")
	var m4 = _hm(9, w2, [])
	_start_king_choosing(m4)
	m4.start_negotiate()
	_run(m4, 1.0, "table")
	m4.commit_by(int(m4.king), int(m4.hands[m4.king][0]))
	_check(int(m4.phase) == GambleMatch.Phase.SLAVE_TURN and bool(m4.negotiating[0]), "왕이 내도 하던 교섭은 이어짐")
	_run(m4, 1.6, "table")
	_check(bool(m4.acc_deal[0]), "내 차례에 교섭 끝 → 협력자 보기 가능")
	var m5 = _hm(10, w2, [])
	_start_slave(m5)
	_check(str(m5.why_not(0, "negotiate")) == "attention_only", "내 차례엔 시선 끌기 없이 교섭 못 함")
	_check(bool(m5.attention()["ok"]) and bool(m5.start_negotiate()["ok"]), "시선 끌기 뒤엔 교섭 시작")
	_run(m5, 2.6, "table")
	_check(bool(m5.acc_deal[0]) and str(m5.why_not(0, "acc_look")) == "", "교섭 성공 → 협력자 보기")


func _t_attention_holds_turn() -> void:
	var w = _brain("inert")
	w.force_watch = "face"
	var m = _hm(28, w, [])
	m.round_index = 0
	m.start()
	m.plan[m.king]["commit_at"] = 1.0
	m.plan[m.king]["random"] = false
	_check(bool(m.attention()["ok"]), "왕이 고르는 중 시선 끌기")
	_run(m, 1.5, "table")
	_check(int(m.committed[m.king]) != -1 and int(m.phase) == GambleMatch.Phase.KING_TURN and float(m.hold_until) > float(m.t) and not _first(m, "hold").is_empty(),
		"왕이 냈어도 시선 끌기가 끝날 때까지 넘어가지 않음")
	_check(bool(m.start_negotiate()["ok"]), "그동안 나는 계속 행동 (교섭)")
	_run(m, 1.6, "table")
	_check(int(m.phase) == GambleMatch.Phase.SLAVE_TURN and bool(m.negotiating[0]), "시선 끌기 끝 → 내 차례 (교섭은 이어짐)")
	var m2 = _hm(29, _brain("inert"), [])
	m2.round_index = 0
	m2.start()
	m2.plan[m2.king]["commit_at"] = 1.0
	_run(m2, 1.2, "table")
	_check(int(m2.phase) == GambleMatch.Phase.SLAVE_TURN and _first(m2, "hold").is_empty(), "시선 끌기 없으면 바로 넘어감")


func _t_negotiate_ai_seen_by_human_king() -> void:
	var b = _brain("inert")
	b.acc_rate = 1.0
	var m = _hm(26, b, [])
	m.start()
	_check(_run_until(m, func(): return bool(m.negotiating[1]), "table", 10.0), "AI 노예: 내가 안 볼 때 교섭 시작")
	_run(m, 1.0, "face")
	_check(bool(m.acc_lamp[1]), "내가 '상대 보기'로 (돌아보기 0.4초 +) 0.5초 → 의심 불")
	_run(m, 1.0, "face")
	_check(not bool(m.negotiating[1]) and not bool(m.acc_deal[1]), "보고 있으면 AI 가 반응 뒤 멈춤 (대담함 0)")


func _t_attention_hides_negotiation() -> void:
	var w = _brain("inert")
	w.force_watch = "face"
	var m = _hm(27, w, [])
	_start_king_choosing(m)
	_check(bool(m.attention()["ok"]) and bool(m.start_negotiate()["ok"]), "시선 끌기 → 교섭")
	_run(m, 2.6, "table")
	_check(bool(m.acc_deal[0]) and not bool(m.acc_lamp[0]), "시선을 끈 3초 동안은 불 안 켜짐")


func _t_acc_look() -> void:
	var m = _hm(25, _brain("inert"), [])
	_start_slave(m)
	_check(str(m.why_not(0, "acc_look")) == "no_deal", "교섭 없으면 못 봄")
	m.acc_deal[0] = true
	_check(bool(m.start_acc_look()["ok"]), "협력자 보기 누름")
	_run(m, 1.0, "table")
	_check(str(m.gaze[0]) == "accomplice" and _first(m, "info").is_empty() and float(m.acc_look_progress()) > 0.5, "1초: 아직 · 시선 = 협력자")
	m.stop_acc_look()
	_run(m, 0.1, "table")
	m.start_acc_look()
	_run(m, 1.0, "table")
	_check(_first(m, "info").is_empty(), "떼면 처음부터")
	_run(m, 0.9, "table")
	var ev := _first(m, "info")
	_check(not ev.is_empty() and str(ev["source"]) == "acc" and int(ev["card"]) == int(m.committed[m.king]), "1.8초 → 왕 카드")
	m.stop_acc_look()
	m.commit(int(m.hands[0][0]))
	_check(int(m.phase) == GambleMatch.Phase.JUDGE and str(m.why_not(0, "acc_look")) == "my_choosing_only", "내면 끝")


func _t_turnaround_after_commit() -> void:
	var m = _hm(11, _brain("inert"))
	m.start()
	m.commit(int(m.hands[0][0]))
	m.acc_deal[1] = true
	m._set_gaze(1, "accomplice")
	var r: Dictionary = m.turnaround()
	_check(bool(r["ok"]) and bool(r["hit"]) and int(m.strikes[1]) == 1 and not bool(m.acc_deal[1]) \
		and int(m.phase) == GambleMatch.Phase.KING_TURN and not bool(m.looking_back[0]), "협력자가 카드를 알려 주는 순간 뒤돌아봄 → 간파 · 협력자 떠남 · 무효")
	_check(bool(m.alerted[0]), "간파 = 경고")
	m.commit(int(m.hands[0][0]))
	_check(str(m.why_not(0, "turnaround")) == "" and str(m.why_not(1, "negotiate")) == "attention_only", "봉인 없음 — 뒤돌아보기도 그대로, 노예는 다시 교섭할 수 있음")
	var m2 = _hm(12, _brain("inert"))
	m2.start()
	m2.commit(int(m2.hands[0][0]))
	m2.acc_deal[1] = true
	m2._set_gaze(1, "face")
	var r2: Dictionary = m2.turnaround()
	_check(bool(r2["ok"]) and not bool(r2["hit"]) and bool(m2.looking_back[0]) and str(m2.gaze[0]) == "back" and not m2.slave_visible() \
		and float(m2.pending_time[0]) == 0.0, "왕(나)만 보고 있었으면 그냥 뒤를 보는 중 · 벌칙 없음")
	_check(str(m2.why_not(0, "inspect")) == "looking_back" and str(m2.why_not(0, "turnaround")) == "looking_back", "뒤를 보는 동안 물건 확인 ✗")
	m2._set_gaze(1, "accomplice")
	m2._check_back("watch")
	_check(int(m2.strikes[1]) == 1 and not bool(m2.acc_deal[1]) and not bool(m2.looking_back[0]), "뒤를 보는 동안 협력자가 손짓하면 바로 간파")
	var m3 = _hm(14, _brain("inert"))
	m3.start()
	m3.commit(int(m3.hands[0][0]))
	for i in 3:
		m3.turnaround()
		_run(m3, 0.2, "table")
		m3.turn_front()
		_run(m3, 0.2, "table")
	_check(int(m3.stats["turnaround"][0]) == 3 and str(m3.why_not(0, "turnaround")) == "" and _first(m3, "expose").is_empty(),
		"횟수 제한 없음 · 헛짚어도 밝혀내기 기록 없음")


func _t_turnaround_while_choosing() -> void:
	var b = _brain("inert")
	b.acc_rate = 1.0
	var m = _hm(15, b, [])
	m.start()
	_run_until(m, func(): return bool(m.negotiating[1]), "table", 10.0)
	var r: Dictionary = m.turnaround()
	var bv := _first(m, "back_view")
	_check(bool(r["ok"]) and not bool(r["hit"]) and not bv.is_empty() and bool(bv["present"]) and int(m.strikes[1]) == 0 and bool(m.alerted[0]) and bool(m.acc_seen[0]),
		"교섭 중에 뒤돌아봄 → 협력자가 서 있음 = 속임수 경고 (간파는 아님)")
	var p0 := float(m.negotiate_progress[1])
	_run(m, 0.5, "table")
	_check(bool(m.negotiating[1]) and float(m.negotiate_progress[1]) == p0, "왕이 뒤를 보는 동안 교섭이 멈춤")
	var m1 = _hm(20, _brain("inert"), [])
	m1.start()
	m1.turnaround()
	var bv1 := _first(m1, "back_view")
	_check(not bv1.is_empty() and not bool(bv1["present"]) and not bool(m1.alerted[0]), "교섭 안 했으면 뒤에 아무도 없음")
	var m2 = _hm(16, _brain("inert"), [])
	_start_king_choosing(m2)
	m2.start_negotiate()
	m2._turnaround(int(m2.king), "test")
	_check(int(m2.strikes[0]) == 0 and bool(m2.negotiating[0]) and bool(m2.acc_seen[m2.king]) and bool(m2.alerted[m2.king]),
		"AI 왕이 뒤돌아봄 → 내 협력자를 봄 (경고) · 간파는 아님")
	var m3 = _hm(17, _brain("inert"), [])
	m3.start()
	m3.turnaround()
	_run(m3, 0.5, "table")
	_check(bool(m3.looking_back[0]) and int(m3.phase) == GambleMatch.Phase.KING_TURN, "고르는 중 뒤를 보는 상태 유지")
	m3.commit(int(m3.hands[0][0]))
	_check(not bool(m3.looking_back[0]) and int(m3.phase) == GambleMatch.Phase.SLAVE_TURN and str(_first(m3, "turn_front").get("why", "")) == "commit",
		"낼 땐 앞을 봄")
	m3.turnaround()
	_run_until(m3, func(): return int(m3.phase) == GambleMatch.Phase.JUDGE, "table")
	_check(not bool(m3.looking_back[0]) and str(m3.why_not(0, "turnaround")) == "", "노예가 내면 앞을 봄 · 판단 때도 뒤돌아보기 가능")


func _t_back_blinds_table() -> void:
	var m = _hm(18, _brain("inert"), ["lighter"])
	_start_slave(m)
	m._turnaround(int(m.king), "test")
	_run(m, 1.6, "obj0")
	_check(not _first(m, "info").is_empty() and not bool(m.marks[0]), "왕이 뒤를 보는 동안 엿보면 카드 ○ · '!' 안 뜸")
	var m2 = _hm(19, _brain("inert"), ["lighter"])
	_start_slave(m2)
	m2.acc_deal[0] = true
	m2._turnaround(int(m2.king), "test")
	_check(bool(m2.start_acc_look()["ok"]), "버튼은 눌리지만")
	m2.tick(DT, "table")
	_check(int(m2.strikes[0]) == 1 and not bool(m2.acc_deal[0]), "뒤를 보는 왕 앞에서 협력자 보기 → 간파")


func _ai_king_watcher():
	var b = _brain("inert")
	b.expose_rate = 10.0
	b.perception = 1.0
	return b


## AI 왕 뒤돌아보기 — 난수가 Godot·웹에서 달라 시드 여러 개로 비율을 봄
## AI 왕 뒤돌아보기 — 난수가 Godot·웹에서 달라 시드 여러 개로 비율을 봄
func _t_ai_turnaround() -> void:
	var hits := 0
	var wrong := 0
	for p_seed in range(60, 80):
		var m = _hm(p_seed, _ai_king_watcher(), [])
		_start_slave(m)
		m.acc_deal[0] = true
		m.acc_lamp[0] = true
		m.start_acc_look()
		_run(m, 1.7, "table")
		var ev := _first(m, "expose")
		if not ev.is_empty() and bool(ev["hit"]):
			hits += 1
		if not ev.is_empty() and str(ev["kind"]) != "turnaround":
			wrong += 1
	_check(hits >= 14 and wrong == 0, "불이 켜졌으면 AI 왕이 자주 뒤돌아봄 (hit %d/20)" % hits)
	var bait := 0
	for p_seed in range(80, 90):
		var m = _hm(p_seed, _ai_king_watcher(), [])
		_start_slave(m)
		m.acc_deal[0] = true
		m.acc_lamp[0] = true
		_run(m, 1.0, "face")
		if not _first(m, "turn_back").is_empty() and int(m.strikes[0]) == 0:
			bait += 1
	_check(bait >= 7, "왕을 쳐다봐도 똑같이 보임 → 미끼 (헛된 뒤돌아보기 %d/10)" % bait)
	var m3 = _hm(91, _ai_king_watcher(), [])
	_start_slave(m3)
	m3.acc_deal[0] = true
	_run(m3, 1.0, "table")
	_check(_first(m3, "turn_back").is_empty(), "딴 데 보면 뒤돌아보지 않음")
	var w = _ai_king_watcher()
	w.force_watch = "face"
	var m4 = _hm(92, w, [])
	_start_slave(m4)
	m4.acc_lamp[0] = true
	_run(m4, 0.5, "face")
	_run_until(m4, func(): return not bool(m4.looking_back[m4.king]) and not _first(m4, "turn_front").is_empty(), "table", 4.0)
	_check(not _first(m4, "turn_back").is_empty() and not bool(m4.looking_back[m4.king]), "AI 왕은 1~2.5초 뒤 다시 앞을 봄")
	var kt := 0
	for p_seed in range(93, 103):
		var kw = _ai_king_watcher()
		kw.force_watch = "face"
		var k = _hm(p_seed, kw, [])
		_start_king_choosing(k)
		k.start_negotiate()
		_run(k, 1.5, "table")
		if bool(k.acc_seen[k.king]) and int(k.strikes[0]) == 0:
			kt += 1
	_check(kt >= 7, "고르는 중 교섭 손짓을 보면 AI 왕이 뒤돌아봐 협력자를 봄 (%d/10)" % kt)


func _t_ai_allow() -> void:
	var b = _brain("cheater")
	b.set_allowed("peek", false)
	b.set_allowed("bait", false)
	b.set_allowed("attention", false)
	var ok := true
	for i in 40:
		var r := RandomNumberGenerator.new()
		r.seed = i
		var p: Dictionary = b.slave_plan(r, {"objects": ["lighter", "glass"], "acc_deal": true, "lamp": false,
			"covered": false, "randomized": false, "strikes": 0, "attention_left": 1})
		if int(p["peek_obj"]) >= 0 or int(p["bait_obj"]) >= 0 or bool(p["attention"]):
			ok = false
	_check(ok, "엿보기·미끼·시선 끌기 끔 → 계획에 없음")
	var w = _brain("watcher")
	w.set_allowed("watch", false)
	var face := 0
	var rr := RandomNumberGenerator.new()
	rr.seed = 5
	for i in 200:
		var g := str(w.watch_segment(rr, 1)["target"])
		var g2 := str(w.idle_segment(rr)["target"])
		if g == "face" or g == "hands" or g2 == "face":
			face += 1
	_check(face == 0, "지켜보기 끔 → 얼굴·손을 안 봄")
	var k = _ai_king_watcher()
	k.set_allowed("turnaround", false)
	k.set_allowed("inspect", false)
	var m = _hm(94, k, ["lighter"])
	_start_slave(m)
	m.acc_deal[0] = true
	m.acc_lamp[0] = true
	m.start_acc_look()
	_run(m, 1.9, "table")
	m.stop_acc_look()
	_run(m, 1.6, "obj0")
	m.commit(int(m.hands[0][0]))
	_check(_first(m, "turn_back").is_empty() and _first(m, "expose").is_empty() and int(m.strikes[0]) == 0, "뒤돌아보기·물건 확인 끔 → 안 함")
	var g3 = _brain("gambler")
	g3.set_allowed("random", false)
	g3.set_allowed("negotiate", false)
	var any := false
	var r2 := RandomNumberGenerator.new()
	r2.seed = 9
	for i in 100:
		if bool(g3.decide_random(r2, true, 2)) or bool(g3.decide_negotiate(r2, 0)):
			any = true
	_check(not any and CheatRules.AI_ACTIONS.size() == 11, "무작위·교섭 끔 · 행동 11가지")


func _t_inspect() -> void:
	var b = _brain("inert")
	b.objects = ["lighter", "glass"]
	var m = _hm(9, b)
	m.start()
	m.commit(int(m.hands[0][0]))
	var r: Dictionary = m.inspect(0)
	_check(bool(r["ok"]) and bool(r["hit"]) and int(m.strikes[1]) == 1 and m.objects[1] == ["glass"],
		"반사경 물건 확인 → 적중 · 압수 · 봉인")
	_check(int(m.phase) == GambleMatch.Phase.KING_TURN and int(m.turn_in_round) == 1 and m.committed == [-1, -1] and not _first(m, "turn_void").is_empty(),
		"그 턴 무효 → 같은 턴 다시 고름")
	m.commit(int(m.hands[0][0]))
	_check(int(m.phase) == GambleMatch.Phase.SLAVE_TURN and float(m.limit) == 20.0, "노예가 다시 고르는 턴 −10초")
	var b2 = _brain("inert")
	b2.objects = ["lighter", "glass"]
	var m2 = _hm(10, b2)
	m2.start()
	m2.commit(int(m2.hands[0][0]))
	var r2: Dictionary = m2.inspect(1)
	_check(bool(r2["ok"]) and not bool(r2["hit"]) and bool(m2.checked[1][1]) and float(m2.pending_time[0]) == -10.0 and int(m2.phase) == GambleMatch.Phase.SLAVE_TURN,
		"빈 물건 → 헛짚음 · 내 다음 차례 −10초")
	_check(not bool(m2.inspect(0)["ok"]), "물건 확인은 턴마다 한 번")


func _t_defenses() -> void:
	var m = _hm(13, _brain("inert"), ["lighter"])
	_start_slave(m)
	m.acc_deal[0] = true
	m._cover(m.king)
	_run(m, 1.6, "obj0")
	_check(_first(m, "info").is_empty() and str(_first(m, "info_blocked").get("why", "")) == "cover", "가리기 → 반사경 막힘")
	m.start_acc_look()
	_run(m, 1.9, "table")
	_check(str(_first(m, "info").get("source", "")) == "acc", "가리기는 협력자를 못 막음")
	var m2 = _hm(14, _brain("inert"), ["lighter"])
	m2.round_index = 0
	m2.start()
	m2.acc_deal[0] = true
	m2._randomize(m2.king)
	_check(int(m2.phase) == GambleMatch.Phase.SLAVE_TURN and bool(m2.randomized), "AI 왕 무작위 (고르는 중)")
	_run(m2, 1.6, "obj0")
	m2.start_acc_look()
	_run(m2, 2.0, "table")
	_check(_first(m2, "info").is_empty() and m2.hands[m2.king].has(int(m2.committed[m2.king])), "무작위 → 반사경·협력자 둘 다 막힘")
	var m3 = _hm(15, _brain("inert"), ["lighter"])
	_start_slave(m3)
	m3._fake(m3.king)
	_run(m3, 1.6, "obj0")
	var ev := _first(m3, "info")
	var real_card: int = int(m3.committed[m3.king])
	_check(not ev.is_empty() and int(ev["card"]) == m3._fake_of(real_card) and int(ev["card"]) != real_card, "바꿔치기 → 가짜 카드가 보임")


func _t_attention() -> void:
	var w = _brain("inert")
	w.perception = 1.0
	w.force_watch = "face"
	var m = _hm(16, w, ["lighter"])
	_start_slave(m)
	_check(bool(m.attention()["ok"]) and str(m.gaze[1]) == "away", "시선 끌기 → 상대가 딴 곳을 봄")
	_run(m, 1.6, "obj0")
	_check(not _first(m, "info").is_empty() and not bool(m.marks[0]), "그동안 엿보면 '!' 가 안 뜸")
	_check(not bool(m.attention()["ok"]), "매치 한 번")


func _t_ai_judge() -> void:
	var k = _brain("inert")
	k.expose_rate = 10.0
	var m = _hm(17, k, ["lighter"])
	_start_slave(m)
	_run(m, 1.6, "obj0")
	m.commit(int(m.hands[0][0]))
	_check(int(m.strikes[0]) == 1 and int(m.phase) == GambleMatch.Phase.KING_TURN and m.objects[0].is_empty(),
		"AI 왕이 판단 때 '!' 반사경 물건을 확인 → 적중 · 무효")
	var m2 = _hm(18, _brain("inert"), ["lighter"])
	_start_slave(m2)
	_run(m2, 1.6, "obj0")
	m2.commit(int(m2.hands[0][0]))
	_check(int(m2.strikes[0]) == 0 and int(m2.phase) == GambleMatch.Phase.JUDGE and float(m2.judge_limit) == CheatRules.AI_JUDGE_SECONDS,
		"확인 확률 0 이면 확인 안 함 · AI 판단 1.2초")
	_run(m2, 1.3, "table")
	_check(int(m2.phase) == GambleMatch.Phase.REVEALED, "AI 판단 끝 → 공개")


func _t_no_strike_loss_no_seal() -> void:
	var k = _brain("inert")
	k.expose_rate = 10.0
	var m = _hm(19, k, ["lighter", "cigcase"])
	_start_slave(m)
	m.strikes[0] = 1
	_run(m, 1.6, "obj0")
	m.commit(int(m.hands[0][0]))
	_check(not m.is_over() and int(m.strikes[0]) == 2 and int(m.phase) == GambleMatch.Phase.KING_TURN and m.objects[0] == ["cigcase"],
		"두 번 들켜도 패배 없음 · 그 턴 무효 · 들킨 물건만 압수")
	_run_until(m, func(): return int(m.phase) == GambleMatch.Phase.SLAVE_TURN, "table")
	_run(m, 1.6, "obj0")
	_check(str(_first(m, "info").get("source", "")) == "peek", "봉인 없음 — 다른 반사경으로 다시 엿볼 수 있음")


func _t_judge() -> void:
	var m = _hm(23, _brain("inert"))
	m.start()
	m.commit(int(m.hands[0][0]))
	_run_until(m, func(): return int(m.phase) == GambleMatch.Phase.JUDGE, "table")
	_check(float(m.judge_limit) == CheatRules.JUDGE_SECONDS and str(m.why_not(0, "inspect")) == "no_target" and str(m.why_not(0, "turnaround")) == "",
		"사람 왕 판단 5초 · 판단 때도 뒤돌아보기 가능")
	_check(bool(m.judge_done()["ok"]) and int(m.phase) == GambleMatch.Phase.REVEALED, "판단 끝 → 공개")


## 화면 버튼이 켜지는 조건(why_not == "")과 실제 행동 결과가 같은지 — 상태 9가지 × 행동 12가지
func _t_buttons_match_rules() -> void:
	var ids := ["lighter", "lighter_plain", "negotiate", "acc_look", "attention", "cover", "random", "fake", "inspect", "turnaround", "turn_front", "judge_done"]
	for st in ["king_turn", "king_turn_alerted", "king_back", "king_slave_turn", "king_slave_turn_back", "king_judge", "slave_king_turn", "slave_slave_turn", "slave_slave_turn_deal", "slave_slave_turn_attention"]:
		var bad := PackedStringArray()
		for id in ids:
			var m = _state(str(st))
			var rule := _rule_of(str(id))
			var predicted: bool = str(m.why_not(0, str(rule[0]), str(rule[1]))) == ""
			var actual := _call_action(m, str(id))
			if predicted != actual:
				bad.append("%s(버튼 %s, 실제 %s)" % [id, predicted, actual])
		_check(bad.is_empty(), "상태 %s: 버튼과 규칙이 다름 %s" % [st, ", ".join(bad)])


func _state(kind: String):
	var b = _brain("inert")
	b.objects = ["lighter", "glass"]
	var m = _hm(40, b, ["lighter"])
	if kind.begins_with("slave"):
		m.round_index = 0
	m.start()
	if kind.begins_with("slave"):
		m.plan[m.king]["commit_at"] = 3.0
	if kind == "king_turn_alerted":
		m.alerted[0] = true
	if kind == "king_back":
		m.turnaround()
	if kind == "king_slave_turn":
		m.commit(int(m.hands[0][0]))
	elif kind == "king_slave_turn_back":
		m.commit(int(m.hands[0][0]))
		m.turnaround()
	elif kind == "king_judge":
		m.commit(int(m.hands[0][0]))
		_run_until(m, func(): return int(m.phase) == GambleMatch.Phase.JUDGE, "table")
	elif kind.begins_with("slave_slave_turn"):
		_run_until(m, func(): return int(m.phase) == GambleMatch.Phase.SLAVE_TURN, "table")
		if kind.ends_with("deal"):
			m.acc_deal[0] = true
		if kind.ends_with("attention"):
			m.blind_until = float(m.t) + 3.0
	return m


func _rule_of(id: String) -> Array:
	if id == "lighter" or id == "lighter_plain":
		return ["object", id]
	if id == "inspect":
		return ["inspect", "0"]
	return [id, ""]


func _call_action(m, id: String) -> bool:
	var r: Dictionary = {}
	if id == "lighter" or id == "lighter_plain":
		r = m.place_object(id)
	elif id == "negotiate":
		r = m.start_negotiate()
	elif id == "acc_look":
		r = m.start_acc_look()
	elif id == "attention":
		r = m.attention()
	elif id == "cover":
		r = m.cover()
	elif id == "random":
		r = m.play_random()
	elif id == "fake":
		r = m.fake()
	elif id == "inspect":
		r = m.inspect(0)
	elif id == "turnaround":
		r = m.turnaround()
	elif id == "turn_front":
		r = m.turn_front()
	elif id == "judge_done":
		r = m.judge_done()
	return bool(r.get("ok", false))


## AI 는 사람이 낸 (안 보이는) 카드를 몰래 읽지 않음: 같은 시드면 사람 카드가 달라도 AI 카드가 같음
func _t_ai_ignores_hidden_card() -> void:
	var same := true
	for s in range(100, 140):
		if _ai_card(s, RankCards.Card.KING) != _ai_card(s, RankCards.Card.CITIZEN):
			same = false
	_check(same, "AI 는 숨긴 카드를 모름")


func _ai_card(p_seed: int, my_card: int) -> int:
	var m = _hm(p_seed, _brain("honest"))
	m.start()
	m.commit(my_card)
	_run_until(m, func(): return int(m.phase) == GambleMatch.Phase.REVEALED, "table")
	var ev := _first(m, "reveal")
	return int(ev["cards"][1]) if not ev.is_empty() else -1


func _t_timeout() -> void:
	var m = _hm(24, _brain("inert"))
	m.start()
	_run(m, 30.5, "table")
	_check(not _first(m, "timeout").is_empty() and int(m.phase) == GambleMatch.Phase.SLAVE_TURN, "왕 턴 30초 초과 → 무작위 카드")


func _t_no_time_limit() -> void:
	var m = _hm(50, _brain("inert"))
	m.set_time_limit(false)
	m.start()
	_run(m, 40.0, "table")
	_check(int(m.phase) == GambleMatch.Phase.KING_TURN and _first(m, "timeout").is_empty() and float(m.time_left()) == INF, "제한 없음: 내 왕 턴 40초가 지나도 기다림")
	m.commit(int(m.hands[0][0]))
	_run_until(m, func(): return int(m.phase) == GambleMatch.Phase.JUDGE, "table")
	_check(int(m.phase) == GambleMatch.Phase.JUDGE, "AI 노예는 제 속도로 냄")
	_run(m, 20.0, "table")
	_check(int(m.phase) == GambleMatch.Phase.JUDGE, "제한 없음: 내 판단은 '판단 끝'까지 기다림")
	_check(bool(m.judge_done()["ok"]) and int(m.phase) == GambleMatch.Phase.REVEALED, "판단 끝 → 공개")
	var m2 = _hm(51, _brain("inert"))
	m2.round_index = 0
	m2.set_time_limit(false)
	m2.start()
	_run_until(m2, func(): return int(m2.phase) == GambleMatch.Phase.SLAVE_TURN, "table")
	_run(m2, 40.0, "table")
	_check(int(m2.phase) == GambleMatch.Phase.SLAVE_TURN and _first(m2, "timeout").is_empty(), "제한 없음: 내 노예 턴도 기다림")
	m2.commit(int(m2.hands[0][0]))
	_run(m2, 1.3, "table")
	_check(int(m2.phase) == GambleMatch.Phase.REVEALED, "AI 왕 판단 1.2초는 그대로")
	var m3 = _hm(52, _brain("inert"))
	m3.set_time_limit(false)
	m3.start()
	_run(m3, 10.0, "table")
	m3.set_time_limit(true)
	_run(m3, 21.0, "table")
	_check(not _first(m3, "timeout").is_empty() and int(m3.phase) == GambleMatch.Phase.SLAVE_TURN, "도중에 다시 켜면 30초에 시간 초과")


func _t_tiebreak() -> void:
	var m = GambleMatch.new()
	m.setup(10, _brain("honest"), _brain("honest"))
	m.round_index = GambleMatch.ROUNDS - 1
	m.scores = [3, 3]
	m.round_over = true
	m.phase = GambleMatch.Phase.REVEALED
	m.next()
	_check(int(m.round_index) == GambleMatch.ROUNDS and not m.is_over(), "동점 → 연장")
	m.scores = [5, 4]
	m.round_over = true
	m.phase = GambleMatch.Phase.REVEALED
	m.next()
	_check(m.is_over() and int(m.winner) == 0 and str(m.end_reason) == "SCORE", "연장에서 갈리면 끝")


func _t_determinism() -> void:
	_check(_auto_events(777) == _auto_events(777) and _auto_events(777) != _auto_events(778), "같은 시드 = 같은 매치")


func _auto_events(p_seed: int) -> String:
	var m = GambleMatch.new()
	m.setup(p_seed, _brain("cheater"), _brain("watcher"))
	m.run_auto()
	return str(m.events)


func _t_auto_match_sane() -> void:
	var ok := true
	var caught2 := 0
	for s in range(1, 101):
		var m = GambleMatch.new()
		m.setup(s, _brain("cheater"), _brain("gambler"))
		m.run_auto()
		ok = ok and m.is_over() and str(m.end_reason) == "SCORE"
		caught2 += int(m.strikes[0]) + int(m.strikes[1])
	_check(ok, "AI 대 AI 100판: 끝까지 가고 점수로만 끝남")
	print("[TEST] auto_matches=100 caught_total=%d" % caught2)
