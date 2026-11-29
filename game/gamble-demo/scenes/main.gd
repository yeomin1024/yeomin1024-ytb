# VERSION: v0.11.0 — 2026-11-29 — 뒤 화면: 교섭했으면 협력자, 아니면 아무도 없음 · 시선 끌기 중 붙잡음 안내 · 왕이 고르는 중 내 물건 숨김(카드만) · 노예 턴 교섭 버튼(시선 끌기 중) · 키 2 = 교섭됐으면 협력자 보기 · 경고 ●○·봉인 표시 없앰 — 웹판 v0.11.0-web.1 과 같음
# 이전 VERSION: v0.10.0 — 2026-11-29 — 왕: 고르는 중 버튼 = 상대 보기·뒤돌아보기·무작위·가리기·바꿔치기(경고 뒤 열림) · 뒤돌아보기 = 켜고 끄기(W, 고르는 중·낸 뒤·판단 때) — 뒤 화면 · 상대 보기·뒤돌아보기 중엔 마우스가 버튼 위여도 시선 고정 · 설정 '상대 행동 (O)' 창: AI 행동 11가지 켜기·끄기 (user://opp_allow.json) — 웹판 v0.10.0-web.1 과 같음
# 이전 VERSION: v0.9.0 — 2026-11-29 — 왕: [상대 보기](V) 켜고 끄기 · 무작위는 고르는 중 · 상대 클릭 = 뒤돌아보기 · 노예: [협력자 교섭]·[협력자 보기] 누르고 있기(키 2) · 단계마다 그 단계 버튼만 · 의심 칸 = '협력자 의심' 불 — 웹판 v0.9.0-web.1 과 같음
# 이전 VERSION: v0.8.2 — 2026-11-29 — 설정에 '턴 시간 제한 (30초)' 체크 (기본 꺼짐 — 내 차례·내 판단은 내가 고를 때까지) · 꺼져 있으면 "제한 없음"
# 이전 VERSION: v0.8.1 — 2026-11-27 — 매치가 끝나면 행동 버튼을 숨김 (웹판에서 찍어 보고 찾음)
# 이전 VERSION: v0.8.0 — 2026-11-26 — 내가 고를 땐 내 테이블 / 상대가 고를 땐 상대 테이블 · 상대 시선 불빛·게이지·'!' · 협력자 부르기 = 버튼·키 2 누르고 있기 · 밝혀내기 = 물건 클릭(확인)·상대 클릭(몸 수색) · 의심 표시 칸 · 제스처 없앰
# 이전 VERSION: v0.7.0 — 2026-11-26 — 기록 창(채팅식) 없앰 → 가운데 알림·턴 결과 창·테이블 표시 · 점수판·지금 할 일·큰 시간 막대 · 큰 행동 버튼 · 버튼 위에선 시선 유지 · 규칙 창
# 이전 VERSION: v0.6.0 — 2026-11-26 — 기능마다 버튼(노예 열·왕 열, 못 쓰면 흐리게·남은 횟수·단축키) · 판단 시간 안내·타이머·'판단 끝·공개'
# 이전 VERSION: v0.5.0 — 2026-11-26 — 사전 설정(책상 위 물건 3자리) · 왕 턴/노예 턴 · 진영별 키 · 가능성 불 두 개 · 새 이벤트 기록
# 이전 VERSION: v0.4.0 — 2026-11-26 — 키 행동: 라이터 놓기 · 협력자 부르기 · 카드 덮개 · 블러핑 · 안내·기록
#
# 화면 구성 (1280×800):
#   왼쪽 위 점수판 · 가운데 위 '지금 할 일' + 시간 막대 · 오른쪽 위 설정 · 오른쪽 '의심 표시'(내가 왕: 상대 '!'·'협력자 의심' 불 / 내가 노예: 내 상태)
#   왼쪽 큰 행동 버튼 (지금 역할·지금 단계 것만) · 왼쪽 아래 알림 · 공개되면 턴 결과 창
#   테이블: 내가 고르는 중 = 내 테이블(mine — 왕은 [상대 보기]로 상대 테이블), 그 밖 = 상대 테이블(theirs) — scenes/table_view.gd
#   협력자는 왕 뒤에 서 있음 (노예 화면에만 보임 — 왕 눈엔 노예가 협력자를 봐도 왕을 보는 것과 같음)
# 조작: 마우스 = 내 시선 · 카드 클릭 = 내기 · 상대 테이블에서 (내가 낸 뒤) 물건 클릭 = 물건 확인, 상대 클릭 = 뒤돌아보기
#   협력자 교섭(상대가 고르는 중)·협력자 보기(내가 고르는 중) = 버튼이나 키 2 누르고 있기 · 버튼·설정 위에선 시선이 마지막 자리 그대로
# 버튼을 쓸 수 있는지는 core/match.gd why_not() 하나로 판정. 연구·교육용 데모 — 실제 돈과 관계없음.
extends Control

const RankCards = preload("res://core/rank_cards.gd")
const CheatRules = preload("res://core/cheat_rules.gd")
const AiBrain = preload("res://core/ai_brain.gd")
const GambleMatch = preload("res://core/match.gd")
const TableView = preload("res://scenes/table_view.gd")

const OPPONENTS := ["cheater", "watcher", "gambler"]
const OPP_NAMES := {"cheater": "손버릇 나쁜 딜러", "watcher": "눈이 매서운 노인", "gambler": "대담한 도박꾼"}
const SETUP_KINDS := ["", "lighter", "lighter_plain", "cigcase", "cigcase_plain", "glass", "phone"]
const SETUP_NAMES := ["없음", "라이터 (반사경)", "라이터 (빈 것)", "담뱃갑 (반사경)", "담뱃갑 (빈 것)", "술잔", "휴대폰"]
const SETUP_DEFAULT := [1, 4, 0]
## 행동 버튼: [id, 역할, 이름, 단축키, 짧은 설명, 보이는 단계] — 그 단계에 쓸 수 있는 버튼만 보임 (1 = 왕 턴, 2 = 노예 턴, 3 = 판단)
const ACTIONS := [
	["view_opp", "king", "상대 보기 (켜고 끄기)", "V", "상대를 지켜봄 — 수상한 짓을 잡음", [1]],
	["turnaround", "king", "뒤돌아보기 (켜고 끄기)", "W", "뒤의 협력자를 봄 — 그동안 테이블은 안 보임", [1, 2, 3]],
	["random", "king", "무작위로 내기", "R", "안 보고 한 장 — 엿보기·협력자 차단", [1]],
	["cover", "king", "가리기", "C", "낼 카드에 칩 — 반사경 막기", [1]],
	["fake", "king", "바꿔치기", "X", "엿보면 가짜가 보임", [1]],
	["inspect", "king", "물건 확인", "Q", "물건을 클릭 — 반사경이면 적중", [2, 3]],
	["judge_done", "king", "판단 끝 · 공개", "Enter", "바로 카드 공개", [3]],
	["lighter", "slave", "반사경 라이터 놓기", "1", "1.5초 보면 상대 카드", [1, 2]],
	["lighter_plain", "slave", "빈 라이터 놓기", "3", "미끼 — '!' 만 뜸", [1, 2]],
	["negotiate", "slave", "협력자 교섭 (누르고 있기)", "2", "2.5초 — 상대가 보면 의심 불", [1, 2]],
	["acc_look", "slave", "협력자 보기 (누르고 있기)", "2", "1.8초 — 상대가 뒤돌아보면 간파", [2]],
	["attention", "slave", "시선 끌기", "F", "3초간 상대가 내 행동을 못 봄", [1, 2]],
]
const HOLD_IDS := ["negotiate", "acc_look"]
const RULES_BB := "[font_size=20][b]한 턴의 흐름[/b][/font_size]\n" \
	+ "[color=#8cc8ff]왕[/color]이 카드를 고름  →  [color=#ffb35a]노예[/color]가 엿보고 고름  →  왕이 판단  →  공개   · 차례마다 30초(설정에서 끄기)\n" \
	+ "[b]협력자[/b]는 노예가 교섭해야 왕 뒤에 서요. 노예가 협력자를 봐도 왕 눈엔 [b]자기를 보는 것과 똑같아[/b] 보여요.\n\n" \
	+ "[color=#ffb35a][b]노예 (공격)[/b][/color]  반사경 물건을 [b]1.5초[/b] 계속 보면 상대 카드 — 게이지가 차면 상대에게 [color=#ffc81f][b]'!'[/b][/color]\n" \
	+ "   '협력자 교섭' [b]2.5초[/b] 누르고 있기 — [b]왕이 고르는 동안[/b], 또는 [b]내 차례엔 시선 끌기 중에[/b]. 왕이 0.5초 넘게 보면 [color=#ff5a5a]'협력자 의심' 불[/color]\n" \
	+ "   교섭이 되면 그 판 동안 [b]내가 고를 때[/b] '협력자 보기' [b]1.8초[/b] → 왕 카드 · [b]시선 끌기[/b] 중엔 왕이 내도 끝날 때까지 내가 계속 행동\n" \
	+ "[color=#8cc8ff][b]왕 (방어)[/b][/color]  [b]고르는 중[/b]: 상대 보기 · 뒤돌아보기 · [b]속임수 경고('!'·의심 불·뒤의 협력자)가 한 번이라도 뜨면[/b] 무작위로 내기 · 가리기 · 바꿔치기(가리기·바꿔치기는 매치당 1번)\n" \
	+ "   [b]뒤돌아보기[/b](W, 켜고 끄기, 언제나) — 뒤를 보는 동안 테이블이 안 보이고 상대도 그걸 봐요. 교섭한 노예면 협력자가 서 있고, 그때 협력자가 [b]카드를 알려 주는 손짓[/b]을 하면 [color=#ff5a5a]간파[/color]\n" \
	+ "밝혀내기 성공(물건 확인 · 간파): [b]그 턴 무효 → 다시 고름[/b] · 들킨 반사경 물건은 압수 · 간파된 협력자는 떠남(다시 교섭 가능) / 물건 확인 헛짚음: 내 다음 차례 −10초\n\n" \
	+ "카드: 왕 > 시민 > 암살자 > 왕 · 점수: 왕 측 승 +1, 노예 측 승 +4 · 6판 (점수로만 승부)\n" \
	+ "[color=#aaaaaa]마우스 = 내 시선 · 버튼 위에선 시선이 그대로 · 설정 '상대 행동'에서 AI 행동을 하나씩 끌 수 있음 · 연구·교육용 데모, 실제 돈과 무관[/color]"
const TOAST_SECONDS := 2.8
const TOAST_MAX := 3
const TOAST_COLORS := {"good": Color(0.08, 0.42, 0.2, 0.93), "bad": Color(0.58, 0.08, 0.08, 0.93),
	"warn": Color(0.6, 0.4, 0.04, 0.93), "info": Color(0.1, 0.2, 0.4, 0.93)}
const C_KING := Color(0.55, 0.8, 1.0)
const C_SLAVE := Color(1.0, 0.7, 0.35)
const ACTION_PANEL := Rect2(8, 140, 304, 384)
const SETTINGS_RECT := Rect2(970, 6, 304, 116)
const SUSPECT_RECT := Rect2(970, 130, 304, 200)
const MAX_DT := 0.1   # 프레임이 끊겨도 한 번에 0.1초 넘게 흐르지 않게
const SPOT_SHADER := """
shader_type canvas_item;
uniform vec2 center_px = vec2(640.0, 400.0);
uniform vec2 rect_size = vec2(1280.0, 800.0);
uniform float radius = 210.0;
uniform float dim = 0.62;
void fragment() {
	float d = distance(UV * rect_size, center_px);
	COLOR = vec4(0.0, 0.0, 0.0, dim * smoothstep(radius * 0.55, radius, d));
}
"""

var game = null
var table = null
var opponent_kind := "cheater"
var current_gaze := "table"
var last_game_mouse := Vector2(640, 400)
var clock := 0.0
var pick_mode := false        # '물건 확인' 버튼을 눌러 물건 고르는 중
var holding := ""             # 누르고 있는 버튼 (negotiate · acc_look)
const ALLOW_PATH := "user://opp_allow.json"
var opp_allow := {}           # 상대(AI) 행동 켜기·끄기 — 새 매치에도 이어짐 (false = 끔)
var opts_panel: Panel
var opts_checks: Dictionary = {}

var spot: ColorRect
var spot_mat: ShaderMaterial
var score_text: RichTextLabel
var title_label: Label
var sub_label: Label
var timer_bar: ProgressBar
var timer_label: Label
var timer_fill: Dictionary = {}
var sus_title: Label
var sus_lines: Label
var sus_lamp: Panel
var sus_lamp_label: Label
var _lamp_cache := -1
var call_bar: ProgressBar
var action_header: Label
var action_buttons: Dictionary = {}
var toast_box: Control
var toasts: Array = []
var result_panel: Panel
var result_title: Label
var result_body: RichTextLabel
var result_btn: Button
var result_mode := ""
var setup_panel: Panel
var setup_options: Array = []
var help_panel: Panel
var opp_option: OptionButton
var spot_check: CheckBox
var time_check: CheckBox
var turn_notes: Array = []
var last_reveal: Dictionary = {}
var last_round_end: Dictionary = {}
var last_match_end: Dictionary = {}
var _score_cache := ""
var _timer_cache := ""


func _ready() -> void:
	_build()
	_new_match()


# ───────────────────────── 화면 만들기 ─────────────────────────

func _build() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	table = TableView.new()
	table.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	table.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(table)

	spot = ColorRect.new()
	spot.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	spot.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var sh := Shader.new()
	sh.code = SPOT_SHADER
	spot_mat = ShaderMaterial.new()
	spot_mat.shader = sh
	spot.material = spot_mat
	add_child(spot)

	var layer := CanvasLayer.new()
	layer.layer = 2
	add_child(layer)
	var ui := Control.new()
	ui.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	ui.mouse_filter = Control.MOUSE_FILTER_IGNORE
	layer.add_child(ui)

	_build_top(ui)
	_build_settings(ui)
	_build_suspect(ui)
	_build_actions(ui)
	toast_box = Control.new()
	toast_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	toast_box.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	ui.add_child(toast_box)
	_build_result(ui)
	_build_setup(ui)
	_build_help(ui)
	_build_opts(ui)


func _build_top(ui: Control) -> void:
	var sp := _panel(Rect2(8, 6, 316, 128), Color(0, 0, 0, 0.62))
	ui.add_child(sp)
	score_text = _rich(Vector2(12, 6), Vector2(296, 118), 16)
	sp.add_child(score_text)
	var bp := _panel(Rect2(336, 6, 624, 116), Color(0, 0, 0, 0.62))
	ui.add_child(bp)
	title_label = _label(Vector2(12, 6), Vector2(600, 36), 24, Color.WHITE)
	title_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	bp.add_child(title_label)
	sub_label = _label(Vector2(12, 42), Vector2(600, 26), 15, Color(0.85, 0.85, 0.85))
	sub_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	bp.add_child(sub_label)
	timer_bar = ProgressBar.new()
	timer_bar.position = Vector2(20, 78)
	timer_bar.size = Vector2(500, 22)
	timer_bar.show_percentage = false
	timer_bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
	timer_bar.add_theme_stylebox_override("background", _sb(Color(0.15, 0.15, 0.18), 6))
	for k in ["mine", "theirs", "hurry"]:
		var c := Color(1.0, 0.82, 0.25)
		if k == "theirs":
			c = Color(0.45, 0.55, 0.7)
		elif k == "hurry":
			c = Color(0.95, 0.25, 0.2)
		timer_fill[k] = _sb(c, 6)
	bp.add_child(timer_bar)
	timer_label = _label(Vector2(528, 72), Vector2(90, 32), 20, Color.WHITE)
	bp.add_child(timer_label)


func _build_settings(ui: Control) -> void:
	var p := _panel(SETTINGS_RECT, Color(0, 0, 0, 0.5))
	ui.add_child(p)
	opp_option = OptionButton.new()
	for k in OPPONENTS:
		opp_option.add_item(OPP_NAMES[k])
	opp_option.position = Vector2(8, 6)
	opp_option.size = Vector2(180, 32)
	opp_option.focus_mode = Control.FOCUS_NONE
	p.add_child(opp_option)
	p.add_child(_small_button("새 매치", Vector2(196, 6), Vector2(100, 32), _on_new_match))
	p.add_child(_small_button("규칙 (H)", Vector2(196, 44), Vector2(100, 32), _toggle_help))
	spot_check = CheckBox.new()
	spot_check.text = "시야 제한"
	spot_check.button_pressed = false
	spot_check.position = Vector2(8, 44)
	spot_check.focus_mode = Control.FOCUS_NONE
	p.add_child(spot_check)
	p.add_child(_small_button("상대 행동 (O)", Vector2(196, 80), Vector2(100, 32), _toggle_opts))
	time_check = CheckBox.new()
	time_check.text = "턴 시간 제한 30초"
	time_check.button_pressed = false   # 사용자 지시 2026-11-29 "일단 턴시간 제외해서 내가 선택해야 진행되게" — 기본 꺼짐
	time_check.position = Vector2(8, 78)
	time_check.focus_mode = Control.FOCUS_NONE
	time_check.toggled.connect(_on_time_toggled)
	p.add_child(time_check)


## 오른쪽 '의심 표시' — 내가 왕: 상대의 '!' 수·'협력자 의심' 불 / 내가 노예: 상대가 본 것·협력자 상태
func _build_suspect(ui: Control) -> void:
	var p := _panel(SUSPECT_RECT, Color(0, 0, 0, 0.6))
	ui.add_child(p)
	sus_title = _label(Vector2(12, 6), Vector2(282, 26), 18, Color.WHITE)
	p.add_child(sus_title)
	sus_lamp = _panel(Rect2(12, 40, 26, 26), Color(0.23, 0.17, 0.17), Color(0.36, 0.28, 0.28), 2)   # '협력자 의심' 불
	p.add_child(sus_lamp)
	sus_lamp_label = _label(Vector2(48, 40), Vector2(240, 26), 15, Color(0.95, 0.95, 0.95))
	p.add_child(sus_lamp_label)
	sus_lines = _label(Vector2(12, 84), Vector2(282, 84), 15, Color(0.9, 0.9, 0.9))
	sus_lines.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	p.add_child(sus_lines)
	call_bar = ProgressBar.new()
	call_bar.position = Vector2(12, 172)
	call_bar.size = Vector2(280, 16)
	call_bar.show_percentage = false
	call_bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
	call_bar.add_theme_stylebox_override("background", _sb(Color(0.15, 0.15, 0.18), 5))
	call_bar.add_theme_stylebox_override("fill", _sb(Color(0.4, 0.85, 1.0), 5))
	p.add_child(call_bar)


func _build_actions(ui: Control) -> void:
	var ap := _panel(ACTION_PANEL, Color(0, 0, 0, 0.55))
	ui.add_child(ap)
	action_header = _label(Vector2(12, 6), Vector2(282, 28), 19, Color.WHITE)
	ap.add_child(action_header)
	var hint := _label(Vector2(12, 34), Vector2(282, 18), 12, Color(0.7, 0.7, 0.7))
	hint.text = "버튼 위에선 시선이 그대로 — 엿보다 눌러도 돼요"
	ap.add_child(hint)
	action_buttons.clear()
	for a in ACTIONS:
		var id := str(a[0])
		var base := C_SLAVE if str(a[1]) == "slave" else C_KING
		var b := Button.new()
		b.size = Vector2(288, 48)
		b.focus_mode = Control.FOCUS_NONE
		b.add_theme_stylebox_override("normal", _sb(base.darkened(0.55), 10, base.darkened(0.1), 2))
		b.add_theme_stylebox_override("hover", _sb(base.darkened(0.35), 10, Color.WHITE, 2))
		b.add_theme_stylebox_override("pressed", _sb(base.darkened(0.7), 10, Color.WHITE, 3))
		b.add_theme_stylebox_override("disabled", _sb(Color(0.16, 0.16, 0.18, 0.9), 10, Color(0.3, 0.3, 0.32), 1))
		b.add_theme_stylebox_override("focus", StyleBoxEmpty.new())
		if id in HOLD_IDS:
			b.button_down.connect(_hold_down.bind(id))
			b.button_up.connect(_hold_up)
		else:
			b.pressed.connect(_act.bind(id))
		var tl := _label(Vector2(12, 2), Vector2(214, 26), 17, Color.WHITE)
		tl.text = str(a[2])
		b.add_child(tl)
		var sl := _label(Vector2(12, 26), Vector2(214, 20), 12, Color(0.85, 0.85, 0.85))
		b.add_child(sl)
		var key := str(a[3])
		var chip := _panel(Rect2(232, 8, 48, 32), Color(1, 1, 1, 0.14))
		var kl := _label(Vector2.ZERO, Vector2(48, 32), 16 if key.length() <= 1 else 12, Color.WHITE)
		kl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		kl.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		kl.text = key
		chip.add_child(kl)
		b.add_child(chip)
		ap.add_child(b)
		action_buttons[id] = {"button": b, "sub": sl, "role": str(a[1]), "desc": str(a[4]), "phases": a[5]}


func _build_result(ui: Control) -> void:
	result_panel = _panel(Rect2(340, 128, 600, 304), Color(0.04, 0.04, 0.07, 0.96), Color(1, 1, 1, 0.25), 2)
	result_panel.mouse_filter = Control.MOUSE_FILTER_STOP
	ui.add_child(result_panel)
	result_title = _label(Vector2(20, 12), Vector2(560, 46), 34, Color.WHITE)
	result_title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	result_panel.add_child(result_title)
	result_body = _rich(Vector2(28, 62), Vector2(544, 166), 17)
	result_panel.add_child(result_body)
	result_btn = _big_button("다음 ▶", Vector2(170, 236), Vector2(260, 54), _on_result_btn)
	result_panel.add_child(result_btn)
	result_panel.visible = false


func _build_setup(ui: Control) -> void:
	setup_panel = _panel(Rect2(200, 120, 880, 560), Color(0.04, 0.04, 0.07, 0.97), Color(1, 1, 1, 0.25), 2)
	setup_panel.mouse_filter = Control.MOUSE_FILTER_STOP
	ui.add_child(setup_panel)
	var title := _label(Vector2(24, 12), Vector2(832, 40), 28, Color.WHITE)
	title.text = "게임 준비"
	setup_panel.add_child(title)
	var rules := _rich(Vector2(24, 56), Vector2(832, 300), 16)
	rules.text = RULES_BB
	setup_panel.add_child(rules)
	var ot := _label(Vector2(24, 362), Vector2(832, 28), 18, Color(1.0, 0.9, 0.5))
	ot.text = "책상 위에 둘 물건 (반사경이 든 것과 빈 것은 상대 눈엔 똑같아 보여요 · 확인당하면 반사경은 들킴)"
	setup_panel.add_child(ot)
	setup_options.clear()
	for i in CheatRules.OBJECT_SLOTS:
		var lab := _label(Vector2(24 + i * 280, 396), Vector2(260, 22), 14, Color(0.8, 0.8, 0.8))
		lab.text = "자리 %d" % (i + 1)
		setup_panel.add_child(lab)
		var ob := OptionButton.new()
		for n in SETUP_NAMES:
			ob.add_item(n)
		ob.selected = int(SETUP_DEFAULT[i])
		ob.position = Vector2(24 + i * 280, 420)
		ob.size = Vector2(260, 40)
		ob.focus_mode = Control.FOCUS_NONE
		ob.add_theme_font_size_override("font_size", 17)
		setup_panel.add_child(ob)
		setup_options.append(ob)
	var note := _label(Vector2(24, 466), Vector2(832, 22), 13, Color(0.7, 0.7, 0.7))
	note.text = "게임 중에도 왼쪽 버튼으로 라이터를 %d번 더 놓을 수 있어요" % CheatRules.PLACES_PER_MATCH
	setup_panel.add_child(note)
	setup_panel.add_child(_big_button("시작 ▶", Vector2(330, 494), Vector2(220, 54), _on_setup_start))


func _build_help(ui: Control) -> void:
	help_panel = _panel(Rect2(200, 120, 880, 430), Color(0.04, 0.04, 0.07, 0.97), Color(1, 1, 1, 0.25), 2)
	help_panel.mouse_filter = Control.MOUSE_FILTER_STOP
	ui.add_child(help_panel)
	var title := _label(Vector2(24, 12), Vector2(600, 40), 26, Color.WHITE)
	title.text = "규칙 한눈에 (보는 동안 시간 멈춤)"
	help_panel.add_child(title)
	var rules := _rich(Vector2(24, 56), Vector2(832, 300), 16)
	rules.text = RULES_BB
	help_panel.add_child(rules)
	help_panel.add_child(_big_button("닫기", Vector2(350, 364), Vector2(180, 50), _toggle_help))
	help_panel.visible = false


## 상대 행동 켜기·끄기 창 — 체크 → opp_allow → 지금 AI 에 바로 적용 · user:// 에 저장
func _build_opts(ui: Control) -> void:
	_load_allow()
	opts_panel = _panel(Rect2(200, 110, 880, 480), Color(0.04, 0.04, 0.07, 0.97), Color(1, 1, 1, 0.25), 2)
	opts_panel.mouse_filter = Control.MOUSE_FILTER_STOP
	ui.add_child(opts_panel)
	var title := _label(Vector2(24, 12), Vector2(830, 40), 24, Color.WHITE)
	title.text = "상대 행동 켜기·끄기  (보는 동안 시간 멈춤 · 바로 적용 · 다음 매치에도 그대로)"
	opts_panel.add_child(title)
	var cols := {"both": Vector2(24, 60), "slave": Vector2(24, 150), "king": Vector2(460, 60)}
	var heads := {"both": "공통", "slave": "상대가 노예일 때", "king": "상대가 왕일 때"}
	var head_cols := {"both": Color(1, 0.88, 0.5), "slave": C_SLAVE, "king": C_KING}
	var counts := {"both": 0, "slave": 0, "king": 0}
	for side in ["both", "slave", "king"]:
		var hl := _label(cols[side], Vector2(380, 24), 16, head_cols[side])
		hl.text = heads[side]
		opts_panel.add_child(hl)
	for a in CheatRules.AI_ACTIONS:
		var key := str(a[0])
		var side := str(a[2])
		var cb := CheckBox.new()
		cb.text = str(a[1])
		cb.focus_mode = Control.FOCUS_NONE
		cb.position = cols[side] + Vector2(0, 28 + 34 * int(counts[side]))
		counts[side] = int(counts[side]) + 1
		cb.toggled.connect(_on_allow_toggled.bind(key))
		opts_panel.add_child(cb)
		opts_checks[key] = cb
	var note := _label(Vector2(460, 270), Vector2(390, 60), 13, Color(0.7, 0.7, 0.7))
	note.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	note.text = "끈 행동은 상대 AI 가 하지 않아요. 시험하고 싶은 행동만 남겨 두세요. 사람(나)의 행동엔 영향 없음."
	opts_panel.add_child(note)
	opts_panel.add_child(_small_button("모두 켜기", Vector2(250, 410), Vector2(120, 46), _set_all_allow.bind(true)))
	opts_panel.add_child(_small_button("모두 끄기", Vector2(380, 410), Vector2(120, 46), _set_all_allow.bind(false)))
	opts_panel.add_child(_big_button("닫기", Vector2(510, 410), Vector2(140, 46), _toggle_opts))
	opts_panel.visible = false


func _toggle_opts() -> void:
	opts_panel.visible = not opts_panel.visible
	if opts_panel.visible:
		_sync_opts()


func _sync_opts() -> void:
	for key in opts_checks:
		var cb: CheckBox = opts_checks[key]
		cb.set_pressed_no_signal(bool(opp_allow.get(key, true)))


func _on_allow_toggled(on: bool, key: String) -> void:
	opp_allow[key] = on
	_save_allow()
	if game != null and game.brains[1] != null:
		game.brains[1].set_allowed(key, on)
	_toast("상대 행동 '%s' %s" % [_allow_label(key), "켬" if on else "끔"], "info")


func _set_all_allow(on: bool) -> void:
	for a in CheatRules.AI_ACTIONS:
		var key := str(a[0])
		opp_allow[key] = on
		if game != null and game.brains[1] != null:
			game.brains[1].set_allowed(key, on)
	_save_allow()
	_sync_opts()
	_toast("상대 행동 모두 켬" if on else "상대 행동 모두 끔", "info")


func _allow_label(key: String) -> String:
	for a in CheatRules.AI_ACTIONS:
		if str(a[0]) == key:
			return str(a[1])
	return key


func _apply_allow(brain) -> void:
	var off := PackedStringArray()
	for a in CheatRules.AI_ACTIONS:
		var key := str(a[0])
		brain.allow[key] = bool(opp_allow.get(key, true))
		if not bool(opp_allow.get(key, true)):
			off.append(key)
	print("[AI] event=allow_applied off=%s" % (",".join(off) if not off.is_empty() else "none"))


func _load_allow() -> void:
	opp_allow = {}
	var f := FileAccess.open(ALLOW_PATH, FileAccess.READ)
	if f == null:
		return   # 처음이거나 못 읽음 → 모두 켬
	var data = JSON.parse_string(f.get_as_text())
	if data is Dictionary:
		opp_allow = data


func _save_allow() -> void:
	var f := FileAccess.open(ALLOW_PATH, FileAccess.WRITE)
	if f == null:
		push_warning("[AI] allow 저장 실패: %s (이번 실행에선 그대로 적용)" % ALLOW_PATH)
		return
	f.store_string(JSON.stringify(opp_allow))


# ───────────────────────── 만들기 도우미 ─────────────────────────

func _sb(bg: Color, radius: int = 10, border: Color = Color(0, 0, 0, 0), bw: int = 0) -> StyleBoxFlat:
	var sb := StyleBoxFlat.new()
	sb.bg_color = bg
	sb.set_corner_radius_all(radius)
	if bw > 0:
		sb.border_color = border
		sb.set_border_width_all(bw)
	return sb


func _panel(r: Rect2, bg: Color, border: Color = Color(0, 0, 0, 0), bw: int = 0) -> Panel:
	var p := Panel.new()
	p.position = r.position
	p.size = r.size
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.add_theme_stylebox_override("panel", _sb(bg, 10, border, bw))
	return p


func _label(pos: Vector2, box: Vector2, font_size: int, col: Color) -> Label:
	var l := Label.new()
	l.position = pos
	l.size = box
	l.add_theme_font_size_override("font_size", font_size)
	l.add_theme_color_override("font_color", col)
	l.add_theme_color_override("font_outline_color", Color(0, 0, 0))
	l.add_theme_constant_override("outline_size", 5)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return l


func _rich(pos: Vector2, box: Vector2, font_size: int) -> RichTextLabel:
	var r := RichTextLabel.new()
	r.bbcode_enabled = true
	r.scroll_active = false
	r.position = pos
	r.size = box
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	r.add_theme_font_size_override("normal_font_size", font_size)
	r.add_theme_font_size_override("bold_font_size", font_size)
	return r


func _small_button(text: String, pos: Vector2, box: Vector2, cb: Callable) -> Button:
	var b := Button.new()
	b.text = text
	b.position = pos
	b.size = box
	b.focus_mode = Control.FOCUS_NONE
	b.add_theme_font_size_override("font_size", 14)
	b.pressed.connect(cb)
	return b


func _big_button(text: String, pos: Vector2, box: Vector2, cb: Callable) -> Button:
	var b := _small_button(text, pos, box, cb)
	b.add_theme_font_size_override("font_size", 22)
	b.add_theme_stylebox_override("normal", _sb(Color(0.85, 0.62, 0.12), 12))
	b.add_theme_stylebox_override("hover", _sb(Color(1.0, 0.76, 0.22), 12))
	b.add_theme_stylebox_override("pressed", _sb(Color(0.65, 0.45, 0.08), 12))
	b.add_theme_stylebox_override("focus", StyleBoxEmpty.new())
	b.add_theme_color_override("font_color", Color(0.08, 0.06, 0.02))
	b.add_theme_color_override("font_hover_color", Color(0.08, 0.06, 0.02))
	b.add_theme_color_override("font_pressed_color", Color(0.08, 0.06, 0.02))
	return b


# ───────────────────────── 매치 ─────────────────────────

func _on_new_match() -> void:
	opponent_kind = OPPONENTS[opp_option.selected]
	_new_match()


func _new_match() -> void:
	var brain = AiBrain.new()
	brain.configure(opponent_kind)
	_apply_allow(brain)
	game = GambleMatch.new()
	var s := int(Time.get_unix_time_from_system()) % 1000000
	game.setup(s, null, brain)
	game.set_time_limit(time_check.button_pressed)
	table.game = game
	table.seen_card = -1
	table.seen_source = ""
	table.hide_my_card = false
	table.peek_opp = false
	holding = ""
	turn_notes.clear()
	last_reveal = {}
	last_round_end = {}
	last_match_end = {}
	result_mode = ""
	pick_mode = false
	result_panel.visible = false
	help_panel.visible = false
	_clear_toasts()
	_score_cache = ""
	setup_panel.visible = true
	_drain()


func _on_setup_start() -> void:
	if game == null or int(game.phase) != GambleMatch.Phase.IDLE:
		return
	var kinds: Array = []
	for ob in setup_options:
		var k := str(SETUP_KINDS[int(ob.selected)])
		if k != "":
			kinds.append(k)
	game.set_objects(0, kinds)
	setup_panel.visible = false
	game.start()
	_drain()


func _on_time_toggled(on: bool) -> void:
	if game == null:
		return
	game.set_time_limit(on)
	_toast("턴 시간 제한 켬 — 차례마다 30초" if on else "턴 시간 제한 끔 — 내가 고를 때까지 기다림", "info")


func _toggle_help() -> void:
	help_panel.visible = not help_panel.visible


func _on_result_btn() -> void:
	if game == null:
		return
	if int(game.phase) == GambleMatch.Phase.MATCH_OVER:
		_new_match()
		return
	if int(game.phase) == GambleMatch.Phase.REVEALED:
		result_panel.visible = false
		game.next()
		_drain()


## 지금 보여 줄 테이블: 내가 고르는 중(내 왕 턴·내 노예 턴)이면 내 테이블, 그 밖은 상대 테이블 · 왕은 [상대 보기]로 상대 테이블
func _view() -> String:
	var ph := int(game.phase)
	if bool(game.looking_back[0]):
		return "back"
	if ph == GambleMatch.Phase.KING_TURN and int(game.king) == 0:
		return "theirs" if table.peek_opp else "mine"
	if (ph == GambleMatch.Phase.SLAVE_TURN or ph == GambleMatch.Phase.JUDGE) and int(game.slave) == 0:
		return "mine"
	return "theirs"


func _process(delta: float) -> void:
	if game == null:
		return
	clock += delta
	table.clock = clock
	_update_toasts(delta)
	table.view = _view()
	var mp: Vector2 = get_local_mouse_position()
	var over_ui := _over_ui(mp)
	# 상대 보기(왕이 고르는 중) = 늘 상대를 봄 · 뒤돌아보기 = 늘 뒤 — 마우스가 버튼 위에 있어도
	var forced := ""
	if table.view == "back":
		forced = "back"
	elif table.view == "theirs" and int(game.phase) == GambleMatch.Phase.KING_TURN and int(game.king) == 0:
		forced = "face"
	if not over_ui:
		last_game_mouse = mp
	if forced != "":
		current_gaze = forced
	elif not over_ui:
		current_gaze = table.gaze_target(mp)
	table.my_gaze = current_gaze
	table.hover_index = table.card_at(mp) if _my_card_turn() and not over_ui else -1
	table.hover_pick = _pick_at(mp) if not over_ui else ""
	if not _paused():
		game.tick(minf(delta, MAX_DT), current_gaze)
	_drain()
	spot.visible = spot_check.button_pressed and not setup_panel.visible
	spot_mat.set_shader_parameter("center_px", last_game_mouse)
	spot_mat.set_shader_parameter("rect_size", size)
	_refresh()
	table.queue_redraw()


## 규칙·상대 행동 창을 보는 동안 시간 멈춤
func _paused() -> bool:
	return help_panel.visible or opts_panel.visible


func _over_ui(mp: Vector2) -> bool:
	if setup_panel.visible or help_panel.visible or result_panel.visible or opts_panel.visible:
		return true
	return ACTION_PANEL.has_point(mp) or SETTINGS_RECT.has_point(mp) or SUSPECT_RECT.has_point(mp)


func _my_card_turn() -> bool:
	var ph := int(game.phase)
	return (ph == GambleMatch.Phase.KING_TURN or ph == GambleMatch.Phase.SLAVE_TURN) and game.actor() == 0 and int(game.committed[0]) == -1


## 상대 테이블에서 지금 클릭하면 되는 대상 (물건 확인·뒤돌아보기가 가능할 때만)
func _pick_at(mp: Vector2) -> String:
	if table.view != "theirs":
		return ""
	var tgt: String = table.pick_target(mp)
	if tgt.begins_with("obj"):
		return tgt if str(game.why_not(0, "inspect", tgt.substr(3))) == "" else ""
	if tgt == "turn" and not pick_mode:
		return tgt if str(game.why_not(0, "turnaround")) == "" else ""
	return ""


func _gui_input(event: InputEvent) -> void:
	var mb := event as InputEventMouseButton
	if mb == null or not mb.pressed or mb.button_index != MOUSE_BUTTON_LEFT or game == null:
		return
	if _over_ui(mb.position):
		return
	if table.view == "back":
		_act("turnaround")   # 뒤 화면 클릭 = 앞 보기
		return
	if _my_card_turn() and table.view == "mine":
		var idx: int = table.card_at(mb.position)
		if idx >= 0:
			game.commit(int(game.hands[0][idx]))
			_drain()
		return
	var tgt := _pick_at(mb.position)
	if tgt.begins_with("obj"):
		pick_mode = false
		game.inspect(int(tgt.substr(3)))
		_drain()
	elif tgt == "turn":
		game.turnaround()
		_drain()
	elif pick_mode:
		pick_mode = false
		_toast("물건 확인 취소", "info")


func _unhandled_input(event: InputEvent) -> void:
	var k := event as InputEventKey
	if k == null or k.echo or game == null:
		return
	if k.keycode == KEY_2:
		if k.pressed:
			_hold_down("")
		else:
			_hold_up()
		return
	if not k.pressed:
		return
	if k.keycode == KEY_H or (k.keycode == KEY_ESCAPE and help_panel.visible):
		_toggle_help()
		return
	if k.keycode == KEY_O or (k.keycode == KEY_ESCAPE and opts_panel.visible):
		_toggle_opts()
		return
	if k.keycode == KEY_ESCAPE and pick_mode:
		pick_mode = false
		return
	if k.keycode == KEY_ENTER or k.keycode == KEY_KP_ENTER or k.keycode == KEY_N:
		if setup_panel.visible:
			_on_setup_start()
		elif result_panel.visible:
			_on_result_btn()
		elif int(game.phase) == GambleMatch.Phase.JUDGE:
			_act("judge_done")
		return
	var id := ""
	match k.keycode:
		KEY_1:
			id = "lighter"
		KEY_3:
			id = "lighter_plain"
		KEY_F:
			id = "attention"
		KEY_V:
			id = "view_opp"
		KEY_C:
			id = "cover"
		KEY_R:
			id = "random"
		KEY_X:
			id = "fake"
		KEY_Q:
			id = "inspect"
		KEY_W:
			id = "turnaround"
		_:
			return
	_act(id)


## 누르고 있기: 상대(왕)가 고르는 중 = 협력자 교섭 · 내가 고르는 중 = 협력자 보기 (키 2 는 단계에 맞는 쪽)
func _hold_down(id: String) -> void:
	if game == null or _paused() or holding != "":
		return
	var which := id
	if which == "":
		which = "negotiate" if int(game.phase) == GambleMatch.Phase.KING_TURN or not bool(game.acc_deal[0]) else "acc_look"
	var r: Dictionary = game.start_negotiate() if which == "negotiate" else game.start_acc_look()
	if not bool(r.get("ok", false)):
		_toast("지금은 못 해요 — " + _short_why(which, str(r.get("why", ""))), "info")
	else:
		holding = which
	_drain()


func _hold_up() -> void:
	if game == null or holding == "":
		return
	if holding == "negotiate":
		game.stop_negotiate()
	else:
		game.stop_acc_look()
	holding = ""
	_drain()


## 왕이 고르는 중: 내 카드 ↔ 상대 테이블 (상대를 지켜보는 동안엔 카드를 못 고름 — 다시 눌러 돌아옴)
func _can_view_opp() -> bool:
	return int(game.phase) == GambleMatch.Phase.KING_TURN and int(game.king) == 0 and int(game.committed[0]) == -1


func _toggle_view_opp() -> Dictionary:
	if not _can_view_opp():
		return {"ok": false, "why": "choosing_only" if int(game.king) == 0 else "not_king"}
	table.peek_opp = not table.peek_opp
	print("[VIEW] [t=%.2f] event=peek_opp on=%s" % [float(game.t), table.peek_opp])
	return {"ok": true}


## 버튼·단축키 공통 — 규칙은 core/match.gd
func _act(id: String) -> void:
	if game == null or _paused():
		return
	var r := {}
	match id:
		"view_opp":
			r = _toggle_view_opp()
		"lighter":
			r = game.place_object("lighter")
		"lighter_plain":
			r = game.place_object("lighter_plain")
		"attention":
			r = game.attention()
		"cover":
			r = game.cover()
		"random":
			r = game.play_random()
		"fake":
			r = game.fake()
		"inspect":
			var why := str(game.why_not(0, "inspect"))
			if why != "":
				r = {"ok": false, "why": why}
			elif table.hover_pick.begins_with("obj"):
				r = game.inspect(int(table.hover_pick.substr(3)))
			else:
				pick_mode = true
				_toast("확인할 물건을 클릭하세요 (Esc 취소)", "info")
				return
		"turnaround":
			r = game.turn_front() if bool(game.looking_back[0]) else game.turnaround()
		"judge_done":
			r = game.judge_done()
		_:
			return
	if r.has("ok") and not bool(r["ok"]):
		_toast("지금은 못 해요 — " + _short_why(id, str(r.get("why", ""))), "info")
	_drain()


func _rule_of(id: String) -> Array:
	match id:
		"lighter", "lighter_plain":
			return ["object", id]
	return [id, ""]


func _short_why(id: String, code: String) -> String:
	match code:
		"not_active":
			return "턴 진행 중에만"
		"full":
			return "물건 자리가 꽉 참"
		"no_uses":
			return "남은 횟수 없음"
		"not_slave":
			return "노예일 때만"
		"not_king":
			return "왕일 때만"
		"after_commit":
			return "카드를 낸 뒤에만"
		"done":
			return "이번 턴에 이미 함"
		"already_seen":
			return "상대가 이미 봄"
		"already_this_turn":
			return "이번 턴에 이미 함"
		"no_target":
			return "확인할 물건이 없음"
		"checked":
			return "이미 확인한 물건"
		"not_judge":
			return "판단 시간에만"
		"choosing_only":
			return "카드를 고르는 중에만"
		"no_alert":
			return "속임수 경고('!'·의심 불) 뒤에"
		"looking_back":
			return "뒤를 보는 중엔 못 함"
		"not_now":
			return "지금은 못 함"
		"not_back":
			return "뒤를 보고 있지 않음"
		"attention_only":
			return "내 차례엔 시선 끌기 중에만"
		"king_choosing_only", "slave_choosing_only":
			return "상대가 고르는 중에만"
		"my_choosing_only":
			return "내가 고르는 중에만"
		"no_deal":
			return "교섭이 안 됨 — 상대가 고를 때 교섭"
		"deal":
			return "이미 교섭됨 (이번 판)"
		"negotiating":
			return "교섭 중"
		"looking":
			return "보는 중"
		"not_negotiating":
			return "교섭 중이 아님"
	return code


# ───────────────────────── 알림 ─────────────────────────

func _toast(text: String, kind: String = "info") -> void:
	var col: Color = TOAST_COLORS.get(kind, TOAST_COLORS["info"])
	var p := _panel(Rect2(0, 0, 304, 54), col)
	var l := _label(Vector2(8, 0), Vector2(288, 54), 16, Color.WHITE)
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	l.text = text
	p.add_child(l)
	toast_box.add_child(p)
	toasts.append({"node": p, "age": 0.0})
	while toasts.size() > TOAST_MAX:
		var old: Dictionary = toasts.pop_front()
		(old["node"] as Node).queue_free()
	_layout_toasts()


func _update_toasts(delta: float) -> void:
	var i := 0
	var changed := false
	while i < toasts.size():
		var t: Dictionary = toasts[i]
		t["age"] = float(t["age"]) + delta
		var n: Control = t["node"]
		var left := TOAST_SECONDS - float(t["age"])
		if left <= 0.0:
			n.queue_free()
			toasts.remove_at(i)
			changed = true
			continue
		n.modulate.a = clampf(left / 0.5, 0.0, 1.0)
		i += 1
	if changed:
		_layout_toasts()


## 왼쪽 아래, 최근 것이 맨 위
func _layout_toasts() -> void:
	var n := toasts.size()
	for i in n:
		var node: Control = toasts[i]["node"]
		node.position = Vector2(8, 532 + (n - 1 - i) * 60)


func _clear_toasts() -> void:
	for t in toasts:
		(t["node"] as Node).queue_free()
	toasts.clear()


# ───────────────────────── 이벤트 → 알림·결과 ─────────────────────────

func _drain() -> void:
	for ev in game.pop_events():
		_render(ev)
	var ph := int(game.phase)
	if ph == GambleMatch.Phase.MATCH_OVER and result_mode != "match":
		_show_result("match")
	elif ph == GambleMatch.Phase.REVEALED and result_mode == "":
		_show_result("turn")


## 이벤트마다 짧은 알림 — 상대가 숨긴 것(바꿔치기·얻은 정보·협력자 교섭)은 공개 전엔 안 보여 줌
func _render(ev: Dictionary) -> void:
	var kind := str(ev["type"])
	match kind:
		"round_start":
			var me_king: bool = int(ev["king"]) == 0
			_toast("%s — 당신은 %s" % [_round_name(int(ev["round"])), "왕 (방어)" if me_king else "노예 (공격)"], "info")
		"turn_start":
			turn_notes.clear()
			last_reveal = {}
			last_round_end = {}
			result_mode = ""
			pick_mode = false
			table.seen_card = -1
			table.seen_source = ""
			table.hide_my_card = false
			table.peek_opp = false
			if bool(ev.get("replay", false)):
				_toast("이번 턴 무효 — 둘 다 다시 고르세요", "warn")
		"phase_start":
			table.peek_opp = false
			var lim := float(ev["limit"])
			if bool(game.time_limit) and lim < CheatRules.TURN_SECONDS - 0.01:
				var mine_turn: bool = int(ev["actor"]) == 0
				_toast("%s 이번 차례 시간 %.0f초 (깎임)" % ["내" if mine_turn else "상대", lim], "bad" if mine_turn else "good")
		"object":
			var n := str(CheatRules.OBJECTS[str(ev["kind"])]["name"])
			if int(ev["seat"]) == 1:
				_toast("상대가 %s%s 책상에 놓았다" % [n, _eul(n)], "warn")
			elif bool(ev["seen"]):
				_toast("%s%s 놓았다 — 상대가 봤다, 의심 ↑" % [n, _eul(n)], "warn")
			else:
				_toast("%s%s 놓았다 (%s)" % [n, _eul(n), "반사경" if CheatRules.is_mirror(str(ev["kind"])) else "빈 것"], "info")
		"negotiate_start":
			if int(ev["seat"]) == 0:
				_toast("협력자에게 몰래 신호 중… (2.5초 누르고 있기)", "info")
		"negotiate_cancel":
			if int(ev["seat"]) == 0 and str(ev["why"]) == "released":
				_toast("손을 뗐다 — 교섭 실패 (횟수는 씀)", "warn")
		"negotiation_seen":
			if int(ev["seat"]) == 0:
				_toast("상대가 봤다! 상대 쪽 '협력자 의심' 불이 켜짐", "bad")
			else:
				_toast("상대가 당신 뒤쪽에 손짓한다 — '협력자 의심' 불!", "warn")
				turn_notes.append("상대가 협력자와 교섭하는 걸 봤다")
		"acc_deal":
			if int(ev["seat"]) == 0:
				_toast("협력자와 교섭 성공! 이번 판 동안 내가 고를 때 '협력자 보기'", "good")
		"alert":
			if int(ev["seat"]) == 0:
				_toast("속임수 경고! 이제 카드를 고를 때 가리기·바꿔치기·무작위를 쓸 수 있어요", "good")
		"turn_back":
			if int(ev["seat"]) == 0:
				_toast("뒤를 본다 — 테이블이 안 보임 (W 로 앞 보기)", "info")
			else:
				_toast("상대가 뒤를 본다 — 지금 협력자 보기를 하면 들킴", "warn")
		"turn_front":
			if int(ev["seat"]) == 1 and str(ev["why"]) == "ai":
				_toast("상대가 다시 앞을 본다", "info")
		"back_view":
			if int(ev["seat"]) == 0:
				_toast("뒤에 누군가 서 있다 — 상대의 협력자! (속임수 경고)" if bool(ev["present"]) else "뒤에 아무도 없다", "good" if bool(ev["present"]) else "info")
			elif bool(ev["present"]):
				_toast("상대가 내 협력자를 봤다 — 교섭은 멈추고, 상대 방어가 열림", "bad")
		"hold":
			if int(game.slave) == 0:
				_toast("왕이 냈지만 시선 끌기 중 — 끝날 때까지 계속 행동할 수 있어요", "good")
			else:
				_toast("상대가 시선을 끌었다 — 끝날 때까지 넘어가지 않음", "warn")
		"attention":
			if int(ev["seat"]) == 0:
				_toast("시선 끌기 — 3초 동안 상대가 못 봄", "good")
			else:
				_toast("상대가 술잔을 쏟았다 — 3초간 상대 시선이 안 보임", "warn")
		"cover":
			if int(ev["seat"]) == 0:
				_toast("가리기 준비 — 낼 카드에 칩 (반사경 차단)", "good")
			else:
				_toast("상대가 칩을 올려 둠 — 반사경 안 통함", "warn")
		"random":
			if int(ev["seat"]) == 0:
				table.hide_my_card = true
				_toast("무작위로 냈다 — 나도 모름, 엿보기·협력자 차단", "good")
			else:
				_toast("상대가 카드를 안 보고 냈다 — 엿볼 수 없음", "warn")
		"fake":
			if int(ev["seat"]) == 0:
				_toast("바꿔치기 준비 — 엿보면 가짜가 보임", "good")
		"info":
			if int(ev["seat"]) == 0:
				var c := str(RankCards.CARD_NAMES[int(ev["card"])])
				table.seen_card = int(ev["card"])
				table.seen_source = str(ev["source"])
				var how := "반사경" if str(ev["source"]) == "peek" else "협력자 신호"
				_toast(("%s: 상대 카드 = %s" if str(ev["source"]) == "peek" else "%s: 상대 카드 = %s — 이제 손을 떼세요") % [how, c], "good")
				turn_notes.append("%s로 본 카드: %s" % [how, c])
		"info_blocked":
			if int(ev["seat"]) == 0:
				var msg := "칩에 가려 안 보인다" if str(ev["why"]) == "cover" else "상대가 무작위로 내서 알 수 없다"
				_toast(msg, "warn")
				turn_notes.append(msg)
		"mark":
			if int(ev["seat"]) == 1:
				_toast("상대 시선이 물건에 머물렀다 — '!'", "warn")
			else:
				_toast("상대가 내 시선을 봤다 — 그 물건에 '!'", "warn")
		"judge_start":
			if int(ev["king"]) == 0:
				if bool(game.time_limit):
					_toast("상대가 냈다 — %.0f초 안에 판단 (물건 클릭)" % float(ev["limit"]), "info")
				else:
					_toast("상대가 냈다 — 판단하고 '판단 끝'을 누르세요", "info")
		"timeout":
			var mine := int(ev["seat"]) == 0
			_toast("%s 시간 초과 — 아무 카드나 냈다" % ("내" if mine else "상대"), "bad" if mine else "info")
			if mine:
				turn_notes.append("시간 초과로 아무 카드나 냄")
		"expose":
			_render_expose(ev)
		"turn_summary":
			_note_summary(ev)
		"reveal":
			last_reveal = ev
		"round_end":
			last_round_end = ev
		"match_end":
			last_match_end = ev


func _render_expose(ev: Dictionary) -> void:
	var by := int(ev["by"])
	var hit := bool(ev["hit"])
	var cut := (" · %s 다음 차례 −%.0f초" % ["내" if by == 0 else "상대", CheatRules.EXPOSE_FAIL_CUT]) if bool(game.time_limit) else ""
	var msg := ""
	var tone := "info"
	if str(ev["kind"]) == "turnaround":
		if by == 0 and hit:
			msg = "뒤돌아보기 적중! 협력자가 카드를 알려 주던 손짓 — 간파 (협력자 떠남) · 그 턴 무효"
			tone = "good"
		elif by == 0:
			msg = "뒤돌아봤지만 아무 일 없음"
			tone = "bad"
		elif hit:
			msg = "들켰다! 협력자가 카드를 알려 주는 손짓을 상대가 봄 — 협력자 떠남 · 그 턴 무효"
			tone = "bad"
		else:
			msg = "상대가 뒤돌아봤다 — 아무것도 못 찾음"
			tone = "good"
	else:
		if by == 0 and hit:
			msg = "물건 확인 적중! 반사경 발견 — 그 물건 압수 · 그 턴 무효"
			tone = "good"
		elif by == 0:
			msg = "물건 확인 헛짚음 — 빈 것" + cut
			tone = "bad"
		elif hit:
			msg = "들켰다! 상대가 물건 확인 — 반사경 압수 · 그 턴 무효"
			tone = "bad"
		else:
			msg = "상대 물건 확인 헛짚음" + cut
			tone = "good"
	_toast(msg, tone)
	turn_notes.append(msg)


func _note_summary(ev: Dictionary) -> void:
	if int(ev["slave"]) == 0:
		return
	var marks: Array = ev["marks"]
	var n_marks := 0
	for m in marks:
		if bool(m):
			n_marks += 1
	var parts := PackedStringArray()
	if bool(ev["peeked"]):
		parts.append("상대는 반사경으로 진짜 엿봤다")
	elif n_marks > 0:
		parts.append("'!' 는 미끼였다")
	if str(ev["info"]) == "acc":
		parts.append("상대는 협력자 신호로 카드를 알았다")
	if parts.is_empty():
		parts.append("상대는 이번 턴 속임수를 안 썼다")
	turn_notes.append(" · ".join(parts))


func _show_result(mode: String) -> void:
	result_mode = mode
	_clear_toasts()
	var body := PackedStringArray()
	if mode == "match":
		var w := int(last_match_end.get("winner", game.winner))
		var reason := str(last_match_end.get("reason", game.end_reason))
		if w == 0:
			result_title.text = "매치 승리!"
			result_title.add_theme_color_override("font_color", Color(0.45, 1.0, 0.5))
		elif w == 1:
			result_title.text = "매치 패배"
			result_title.add_theme_color_override("font_color", Color(1.0, 0.4, 0.35))
		else:
			result_title.text = "무승부"
			result_title.add_theme_color_override("font_color", Color.WHITE)
		body.append("[center][font_size=22]최종 점수  나 %d : %d 상대[/font_size][/center]" % [int(game.scores[0]), int(game.scores[1])])
		body.append("[center][color=#cccccc]들킨 횟수 — 나 %d번 · 상대 %d번[/color][/center]" % [int(game.strikes[0]), int(game.strikes[1])])
		result_btn.text = "새 매치 ▶"
	else:
		var r := int(last_reveal.get("result", 0))
		if r > 0:
			result_title.text = "이겼다!"
			result_title.add_theme_color_override("font_color", Color(0.45, 1.0, 0.5))
		elif r < 0:
			result_title.text = "졌다"
			result_title.add_theme_color_override("font_color", Color(1.0, 0.4, 0.35))
		else:
			result_title.text = "비김"
			result_title.add_theme_color_override("font_color", Color(0.85, 0.85, 0.85))
		var cards: Array = last_reveal.get("cards", [-1, -1])
		body.append("[center][font_size=22]나 [b]%s[/b]   vs   상대 [b]%s[/b][/font_size][/center]" % [_card_name(int(cards[0])), _card_name(int(cards[1]))])
		if not last_round_end.is_empty():
			var w2 := int(last_round_end["winner"])
			body.append("[center]%s +%d점 → 점수 [b]%d : %d[/b][/center]" % ["내가" if w2 == 0 else "상대가", int(last_round_end["points"]),
				int(last_round_end["scores"][0]), int(last_round_end["scores"][1])])
		else:
			body.append("[center][color=#cccccc]같은 판, 남은 카드로 다음 턴[/color][/center]")
		for note in turn_notes:
			body.append("[center][color=#cccccc]%s[/color][/center]" % str(note))
		var faked := bool(last_reveal.get("faked", false))
		var got := str(last_reveal.get("info", "")) != ""
		if faked and got and int(game.slave) == 0:
			body.append("[center][color=#ff6b6b]속았다 — 본 카드는 바꿔치기한 가짜[/color][/center]")
		elif faked and got:
			body.append("[center][color=#7dff8a]바꿔치기 성공 — 상대는 가짜를 봤다[/color][/center]")
		elif faked and int(game.slave) == 0:
			body.append("[center][color=#cccccc]상대는 바꿔치기를 준비해 두었었다[/color][/center]")
		result_btn.text = "다음 판 ▶" if bool(game.round_over) else "다음 턴 ▶"
	result_body.text = "\n".join(body)
	result_panel.visible = true


# ───────────────────────── 매 프레임 표시 ─────────────────────────

func _refresh() -> void:
	var ph := int(game.phase)
	var me_king: bool = int(game.king) == 0
	_refresh_score(ph, me_king)
	_refresh_banner(ph, me_king)
	_refresh_suspect(ph, me_king)
	_refresh_actions(ph, me_king)


func _refresh_score(ph: int, me_king: bool) -> void:
	var role := "-"
	if ph != GambleMatch.Phase.IDLE:
		role = "[color=#8cc8ff][b]왕 (방어)[/b][/color]" if me_king else "[color=#ffb35a][b]노예 (공격)[/b][/color]"
	var pend := ""
	if bool(game.time_limit) and float(game.pending_time[0]) < 0.0:
		pend = "   [color=#ff6b6b]다음 내 차례 %+.0f초[/color]" % float(game.pending_time[0])
	var txt := "[color=#aaaaaa]%s · 상대: %s[/color]\n[font_size=26]나 [b]%d[/b] : [b]%d[/b] 상대[/font_size]\n당신: %s%s" % [
		_round_name(int(game.round_index)), OPP_NAMES[opponent_kind], int(game.scores[0]), int(game.scores[1]), role, pend]
	if txt != _score_cache:
		_score_cache = txt
		score_text.text = txt


func _refresh_banner(ph: int, me_king: bool) -> void:
	var title := ""
	var sub := ""
	var my_move := false
	match ph:
		GambleMatch.Phase.IDLE:
			title = "책상 위 물건을 고르고 시작하세요"
		GambleMatch.Phase.KING_TURN:
			if bool(game._holding()) and int(game.slave) == 0:
				title = "왕이 냈다 — 시선 끌기가 끝날 때까지 내가 행동"
				sub = "%.1f초 남음 · 협력자 교섭(키 2)·라이터 놓기" % maxf(0.0, float(game.hold_until) - float(game.t))
				my_move = true
			elif bool(game._holding()) and not bool(game.looking_back[0]):
				title = "상대가 시선을 끌었다 — 끝날 때까지 기다림"
				sub = "%.1f초 남음 · 뒤돌아보기(W)는 됨" % maxf(0.0, float(game.hold_until) - float(game.t))
			elif me_king and bool(game.looking_back[0]):
				title = "뒤를 보는 중 — 뒤에 선 사람을 확인하세요"
				sub = "테이블이 안 보여요 · W(또는 화면 클릭)로 앞 보기"
				my_move = true
			elif me_king and table.peek_opp:
				title = "상대를 지켜보는 중 — 수상한 손짓을 잡으세요"
				sub = "0.5초 넘게 보면 '협력자 의심' 불 · 카드를 고르려면 '상대 보기'(V)를 다시"
				my_move = true
			elif me_king:
				title = "내 차례 — 카드를 골라 엎으세요"
				if bool(game.alerted[0]):
					sub = "고르는 중: 가리기·바꿔치기·무작위 · 상대 보기(V) · 뒤돌아보기(W)"
				else:
					sub = "상대 보기(V)·뒤돌아보기(W) · 속임수 경고가 뜨면 가리기·바꿔치기·무작위"
				my_move = true
			elif bool(game.looking_back[1]):
				title = "상대(왕)가 뒤를 본다 — 교섭이 멈춤"
				sub = "교섭했다면 협력자를 들켰어요 · 앞을 볼 때까지 기다리세요"
			else:
				title = "상대(왕)가 고르는 중 — 상대 시선을 보세요"
				sub = "상대가 안 볼 때 '협력자 교섭'을 2.5초 누르고 있기 (키 2)"
		GambleMatch.Phase.SLAVE_TURN:
			if me_king and bool(game.looking_back[0]):
				title = "뒤를 보는 중 — 뒤에 선 사람을 확인하세요"
				sub = "테이블이 안 보여요 · W(또는 화면 클릭)로 앞 보기"
				my_move = true
			elif me_king:
				title = "상대가 고르는 중 — 불빛과 '!' 를 보세요"
				sub = "물건 클릭 = 물건 확인 · 상대 클릭(W) = 뒤돌아보기 — 그동안 테이블은 안 보임"
			elif bool(game.looking_back[1]):
				title = "내 차례 — 상대가 뒤를 보는 중!"
				sub = "반사경은 안 들킴 · 협력자를 보면 바로 간파"
				my_move = true
			else:
				title = "내 차례 — 엿보고 카드를 내세요"
				if bool(game.acc_deal[0]):
					sub = "반사경 %.1f초 보기 · '협력자 보기' %.1f초 누르기 (키 2)" % [CheatRules.PEEK_FIX, CheatRules.ACC_LOOK_SECONDS]
				else:
					sub = "반사경 물건 %.1f초 보기 · 시선 끌기 뒤엔 협력자 교섭도 됨" % CheatRules.PEEK_FIX
				my_move = true
		GambleMatch.Phase.JUDGE:
			if me_king:
				title = "판단하세요 — 상대가 속임수를 썼을까?"
				sub = "뒤를 보는 중 — W 로 앞 보기" if bool(game.looking_back[0]) else "'!' 물건을 클릭해 확인 · 아니면 '판단 끝' · 뒤돌아보기(W)도 됨"
				my_move = true
			else:
				title = "상대가 판단 중…"
		GambleMatch.Phase.REVEALED:
			title = "공개!"
		GambleMatch.Phase.MATCH_OVER:
			title = "매치 끝"
	if pick_mode:
		title = "확인할 물건을 클릭하세요"
		sub = "Esc 취소"
	if title_label.text != title:
		title_label.text = title
		title_label.add_theme_color_override("font_color", Color(1.0, 0.88, 0.35) if my_move else Color(0.92, 0.92, 0.95))
	if sub_label.text != sub:
		sub_label.text = sub
	var active: bool = ph == GambleMatch.Phase.KING_TURN or ph == GambleMatch.Phase.SLAVE_TURN
	var judging: bool = ph == GambleMatch.Phase.JUDGE
	var left := 0.0
	var total := 1.0
	# 시간 제한이 꺼져 있으면 내 차례·내 판단은 막대를 꽉 채우고 '제한 없음' (AI 판단 1.2초는 그대로 셈)
	var untimed: bool = not bool(game.time_limit) and (active or (judging and me_king))
	if untimed:
		left = 1.0
	elif active:
		left = float(game.time_left())
		total = float(game.limit)
	elif judging:
		left = maxf(float(game.judge_left), 0.0)
		total = float(game.judge_limit)
	timer_bar.value = clampf(left / maxf(total, 0.01), 0.0, 1.0) * 100.0 if (active or judging) else 0.0
	timer_label.text = "제한 없음" if untimed else (("%.1f초" % left) if (active or judging) else "")
	var fill := "theirs"
	if my_move:
		fill = "mine" if untimed else ("hurry" if left < 5.0 else "mine")
	if fill != _timer_cache:
		_timer_cache = fill
		timer_bar.add_theme_stylebox_override("fill", timer_fill[fill])


## 의심 표시 — 내가 왕: 상대의 '!' 수 · '협력자 의심' 불 / 내가 노예: 상대에게 보인 것 · 협력자 상태
func _refresh_suspect(ph: int, me_king: bool) -> void:
	if ph == GambleMatch.Phase.IDLE:
		sus_title.text = "의심 표시"
		sus_lamp_label.text = ""
		sus_lines.text = ""
		_set_lamp(false)
		call_bar.visible = false
		return
	var marks_n := 0
	for m in game.marks:
		if bool(m):
			marks_n += 1
	var lamp: bool = bool(game.acc_lamp[int(game.slave)])
	_set_lamp(lamp)
	if me_king:
		sus_title.text = "상대 의심 표시"
		sus_title.add_theme_color_override("font_color", C_KING)
		sus_lamp_label.text = "협력자 의심 — 켜짐!" if lamp else "협력자 의심 — 꺼짐"
		var lines := "엿보기 '!' : 물건 %d개 · 물건 확인 %d번 남음\n%s" % [marks_n, int(game.inspect_left[0]),
			"방어 열림 — 고를 때 가리기·바꿔치기·무작위" if bool(game.alerted[0]) else "방어 잠김 — 속임수 경고가 뜨면 열림"]
		if bool(game.acc_seen[0]):
			lines += "\n뒤에서 상대의 협력자를 봤음"
		sus_lines.text = lines
		call_bar.visible = false
	else:
		sus_title.text = "내 속임수 상태"
		sus_title.add_theme_color_override("font_color", C_SLAVE)
		sus_lamp_label.text = "상대가 교섭을 봤다 — 의심 불 켜짐" if lamp else "상대 의심 불 — 꺼짐 (안 들킴)"
		var acc := "협력자: 교섭 안 됨 (교섭 %d번 남음)" % int(game.negotiate_left[0])
		if bool(game.negotiating[0]) and bool(game.looking_back[1]):
			acc = "협력자: 교섭 멈춤 — 왕이 뒤를 봄"
		elif bool(game.negotiating[0]):
			acc = "협력자: 교섭 중… 손 떼지 마세요"
		elif bool(game.acc_looking[0]):
			acc = "협력자: 신호 보는 중…"
		elif bool(game.acc_deal[0]):
			acc = "협력자: 교섭됨 (이번 판)"
		sus_lines.text = "상대에게 보인 '!' : 물건 %d개\n%s" % [marks_n, acc]
		var k: float = float(game.negotiate_progress[0]) / CheatRules.NEGOTIATE_SECONDS if bool(game.negotiating[0]) else float(game.acc_look_progress())
		call_bar.visible = bool(game.negotiating[0]) or (bool(game.acc_looking[0]) and k >= 0.0)
		call_bar.value = clampf(k, 0.0, 1.0) * 100.0


## '협력자 의심' 불 켜기·끄기 (바뀔 때만 모양을 바꿈)
func _set_lamp(on: bool) -> void:
	var v := 1 if on else 0
	if v == _lamp_cache:
		return
	_lamp_cache = v
	if on:
		sus_lamp.add_theme_stylebox_override("panel", _sb(Color(1.0, 0.23, 0.18), 13, Color(1.0, 0.7, 0.62), 2))
	else:
		sus_lamp.add_theme_stylebox_override("panel", _sb(Color(0.23, 0.17, 0.17), 13, Color(0.36, 0.28, 0.28), 2))


## 행동 버튼: 지금 역할 것만 · 못 쓰면 흐리게 + 까닭 · '!'·협력자 가능성이 있으면 밝혀내기 버튼이 깜빡
func _refresh_actions(ph: int, me_king: bool) -> void:
	var role := "king" if me_king else "slave"
	var head := "내 행동 — 왕 (방어)" if me_king else "내 행동 — 노예 (공격)"
	if ph == GambleMatch.Phase.IDLE:
		head = "내 행동"
	if action_header.text != head:
		action_header.text = head
		action_header.add_theme_color_override("font_color", C_KING if me_king else C_SLAVE)
	var y := 58.0
	for a in ACTIONS:
		var id := str(a[0])
		var e: Dictionary = action_buttons[id]
		var b: Button = e["button"]
		var phases: Array = e["phases"]
		var visible_now: bool = str(e["role"]) == role and phases.has(ph)
		b.visible = visible_now
		if not visible_now:
			continue
		b.position = Vector2(8, y)
		y += 54.0
		var rule := _rule_of(id)
		var why := ""
		if id == "view_opp":
			why = "" if _can_view_opp() else "choosing_only"
		else:
			why = str(game.why_not(0, str(rule[0]), str(rule[1])))
		if (id == "negotiate" and bool(game.negotiating[0])) or (id == "acc_look" and bool(game.acc_looking[0])):
			why = ""   # 누르고 있는 중엔 켜 둠
		if id == "turnaround" and bool(game.looking_back[0]):
			why = ""   # 뒤를 보는 중 = 앞 보기 버튼
		if id == "view_opp" and bool(game.looking_back[0]):
			why = "looking_back"
		b.disabled = why != ""
		var sub := _sub_text(id, str(e["desc"])) if why == "" else _short_why(id, why)
		var sl: Label = e["sub"]
		if sl.text != sub:
			sl.text = sub
		if why != "":
			b.modulate = Color(1, 1, 1, 0.5)
		elif (id == "view_opp" and table.peek_opp) or (id == "turnaround" and bool(game.looking_back[0])) or holding == id:
			b.modulate = Color(1.25, 1.2, 0.85, 1.0)   # 켜져 있음·누르고 있음
		elif _recommended(id):
			var k := 0.5 + 0.5 * sin(clock * 7.0)
			b.modulate = Color(1.0 + 0.35 * k, 1.0 + 0.3 * k, 1.0, 1.0)
		else:
			b.modulate = Color(1, 1, 1, 1)


func _sub_text(id: String, desc: String) -> String:
	match id:
		"view_opp":
			return "지켜보는 중 — 다시 누르면 내 카드" if table.peek_opp else desc
		"lighter", "lighter_plain":
			return "%s · %d번 남음" % [desc, int(game.place_left[0])]
		"negotiate":
			if bool(game.negotiating[0]):
				return "교섭 중 %.0f%% — 손 떼지 마세요" % (clampf(float(game.negotiate_progress[0]) / CheatRules.NEGOTIATE_SECONDS, 0.0, 1.0) * 100.0)
			return "%s · %d번 남음" % [desc, int(game.negotiate_left[0])]
		"acc_look":
			if bool(game.acc_looking[0]):
				if bool(game.info_done):
					return "카드를 알았다 — 손을 떼세요"
				return "보는 중 %.0f%% — 손 떼지 마세요" % (maxf(float(game.acc_look_progress()), 0.0) * 100.0)
			return desc
		"attention":
			return "%s · %d번" % [desc, int(game.attention_left[0])]
		"cover":
			return "%s · %d번 남음" % [desc, int(game.cover_left[0])]
		"random":
			return "%s · %d번 남음" % [desc, int(game.random_left[0])]
		"fake":
			return "%s · %d번 남음" % [desc, int(game.fake_left[0])]
		"inspect":
			return "%s · %d번 남음" % [desc, int(game.inspect_left[0])]
		"turnaround":
			return "뒤를 보는 중 — 다시 누르면 앞 보기" if bool(game.looking_back[0]) else "%s · 제한 없음" % desc
		"judge_done":
			if not bool(game.time_limit):
				return "%s · 누를 때까지 기다림" % desc
			return "%s · %.1f초 남음" % [desc, maxf(float(game.judge_left), 0.0)]
	return desc


func _recommended(id: String) -> bool:
	if id == "inspect":
		for m in game.marks:
			if bool(m):
				return true
		return false
	if id == "turnaround":
		var s := int(game.slave)
		if not bool(game.acc_lamp[s]) or bool(game.looking_back[0]):
			return false
		if int(game.phase) == GambleMatch.Phase.KING_TURN:
			return table.peek_opp and bool(game.negotiating[s])
		return CheatRules.is_toward(str(game.gaze[s])) and bool(game.slave_visible())
	return false


# ───────────────────────── 작은 도우미 ─────────────────────────

func _card_name(card: int) -> String:
	if card < 0:
		return "?"
	return str(RankCards.CARD_NAMES[card])


## 받침 있으면 '을', 없으면 '를'
func _eul(word: String) -> String:
	if word.is_empty():
		return "를"
	var code := word.unicode_at(word.length() - 1)
	if code < 0xAC00 or code > 0xD7A3:
		return "를"
	return "을" if (code - 0xAC00) % 28 != 0 else "를"


func _round_name(idx: int) -> String:
	if idx >= GambleMatch.ROUNDS:
		return "연장 %d판" % (idx - GambleMatch.ROUNDS + 1)
	return "%d/%d판" % [maxi(idx, 0) + 1, GambleMatch.ROUNDS]

