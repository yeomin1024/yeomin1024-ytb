#!/usr/bin/env python3
# VERSION: v2.0 — 2026-12-02 — 시장 전체 상황으로 가장 닮은 날 찾기(금리만 ✗). 사용자 지시 "금리뿐만 아니라 전체적인 주식 시장 상황이랑 가장 잘 맞는 사례 …"
# 이전 v1.0 = 금리·VIX 만. 특징 9개: S&P 1년고점 대비 · 15일 저점에서 반등 폭 · 최근 3일 수익 · VIX 15일 최고·지금 · 10년물 60일 변화 · 10년-3개월 차 · 3개월물 60일 변화 · 반도체 1년고점 대비 · 반도체 15일 반등 · 유가 1년 변화(2000년 이후).
# 룩어헤드 없음: 날짜 t 의 특징은 t 까지 값만. 이후 수익률은 결과 칸에만. 연구·교육용 — 투자 조언 아님.
import json, urllib.request, datetime as dt, logging, sys
import numpy as np, pandas as pd
logging.basicConfig(level=logging.INFO, format="%(message)s")
ROOT = __file__.rsplit("/stock/", 1)[0]
def get(sym):
    u = f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(sym)}?period1=-600000000&period2=1796000000&interval=1d"
    r = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})))["chart"]["result"][0]
    s = pd.Series({dt.datetime.fromtimestamp(t, dt.UTC).strftime("%Y-%m-%d"): c for t, c in zip(r["timestamp"], r["indicators"]["quote"][0]["close"]) if c})
    s.index = pd.to_datetime(s.index); return s
import urllib.parse
def csv(name):
    s = pd.read_csv(f"{ROOT}/stock/result/next_topic/market/{name}.csv", parse_dates=["date"]).set_index("date").close; return s
sp, sox, vix, tnx, irx, oil = (get(x) for x in ("^GSPC", "^SOX", "^VIX", "^TNX", "^IRX", "CL=F"))
def splice(s, n):   # 최근 며칠은 market_data CSV 로 이음
    c = csv(n); c = c[c.index > s.index[-1]]
    return pd.concat([s, c]).sort_index()
sp, sox, vix = splice(sp, "GSPC"), splice(sox, "SOX"), splice(vix, "VIX")
df = pd.concat({"g": sp, "x": sox, "v": vix, "t": tnx, "i": irx, "o": oil}, axis=1, sort=True)
df[["v", "t", "i", "o", "x"]] = df[["v", "t", "i", "o", "x"]].ffill(); df = df.dropna(subset=["g"])
df.loc[df.index[-1], "t"] = 5.05 if df.index[-1] >= pd.Timestamp("2026-12-01") else df.t.iloc[-1]  # 12/1 기사 값(5.05~5.06)
df = df[df.index >= "1994-06-01"].copy()
F = pd.DataFrame(index=df.index)
F["dd"] = df.g / df.g.rolling(252).max() - 1
F["rb"] = df.g / df.g.rolling(15).min() - 1
F["r3"] = df.g / df.g.shift(3) - 1
F["vmax"] = df.v.rolling(15).max(); F["v"] = df.v
F["dt"] = df.t - df.t.shift(60); F["sp"] = df.t - df.i; F["di"] = df.i - df.i.shift(60)
F["xdd"] = df.x / df.x.rolling(252).max() - 1; F["xrb"] = df.x / df.x.rolling(15).min() - 1
F["oy"] = df.o / df.o.shift(250) - 1
W = {"dd": .03, "rb": .03, "r3": .015, "vmax": 6, "v": 4, "dt": .5, "sp": .6, "di": .5, "xdd": .12, "xrb": .12, "oy": .35}  # 표준편차 비슷한 폭
cur = F.iloc[-1]; log = logging.info
log(f"[NOW] date={F.index[-1].date()} " + " ".join(f"{k}={cur[k]:.3f}" for k in W))
use = [k for k in W]
res = {}
for label, keys in (("전체(유가 포함 — 2000년 이후)", use), ("유가 뺀 것(1994년 이후)", [k for k in use if k != "oy"])):
    cand = F[keys].dropna(); cand = cand[cand.index < F.index[-1] - pd.Timedelta(days=60)]  # 지금과 겹치는 최근 두 달 제외
    dist = sum(((cand[k] - cur[k]) / W[k]) ** 2 for k in keys) ** .5 / np.sqrt(len(keys))
    cand = cand.assign(dist=dist).sort_values("dist")
    sel = []
    for k, r in cand.iterrows():
        if all(abs((k - j).days) > 60 for j, _ in sel): sel.append((k, r.dist))
        if len(sel) >= 10: break
    rows = []
    for k, dd_ in sel:
        i = df.index.get_loc(k); fw = lambda n: df.g.iloc[i + n] / df.g.iloc[i] - 1 if i + n < len(df) else np.nan
        mn = df.g.iloc[i + 1:i + 64].min() / df.g.iloc[i] - 1 if i + 64 <= len(df) else np.nan
        rows.append({"date": str(k.date()), "dist": round(dd_, 2), "sp": round(float(df.g.iloc[i])), "1m": fw(21), "3m": fw(63), "6m": fw(126), "min3m": mn,
                     **{k2: round(float(F.loc[k, k2]), 2) for k2 in ("dd", "vmax", "v", "xdd", "oy") if k2 in keys}})
        log(f"[ANALOG:{label[:4]}] " + " ".join(f"{a}={(round(b*100,1) if a in ('1m','3m','6m','min3m') and b==b else b)}" for a, b in rows[-1].items()))
    res[label] = rows
json.dump({"now": {k: float(cur[k]) for k in W}, "asof": str(F.index[-1].date()), "results": res}, open(f"{ROOT}/stock/source/bandoche-bandeung-2026-12-02/calc/analog_v2.json", "w"), ensure_ascii=False, indent=1, default=float)
