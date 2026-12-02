#!/usr/bin/env python3
# VERSION: v1.0 — 2026-12-02 — 최초. 대본 숫자 출처: S&P500·VIX·10년물 일별(Yahoo) → 1999-05-28·2000-11-06 이후 수익률, 11월 말~12월 초 일별 숫자.
# 연구·교육용 — 투자 조언이 아님. 값은 종가(배당 제외). 사례 두 곳은 사용자가 고름(닮은 날 상위 8곳 중 10년물 5%대 두 곳).
import json, sys, urllib.request, datetime as dt, pandas as pd, logging
logging.basicConfig(level=logging.INFO, format="%(message)s")
def get(sym):
    u=f"https://query1.finance.yahoo.com/v8/finance/chart/{sym}?period1=-600000000&period2=1796000000&interval=1d"
    r=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0"})))["chart"]["result"][0]
    return pd.Series({dt.datetime.fromtimestamp(t,dt.UTC).strftime("%Y-%m-%d"):c for t,c in zip(r["timestamp"],r["indicators"]["quote"][0]["close"]) if c})
g,v,t=get("^GSPC"),get("^VIX"),get("^TNX")
out={"asof":g.index[-1],"cases":{}}
for d in ("1999-05-28","2000-11-06"):
    s=g[d:]; i=g.index.get_loc(d)
    vmax=float(v[:d].iloc[-15:].max())
    out["cases"][d]={"sp":round(float(s.iloc[0]),1),"ten_year":round(float(t[:d].iloc[-1]),2),"vix_max15":round(vmax,1),
        **{f"fwd_{n}d_pct":round(float((s.iloc[n]/s.iloc[0]-1)*100),1) for n in (21,63,126)}}
    logging.info(f"[CASE] date={d} {out['cases'][d]}")
json.dump(out,open(f"{__file__.rsplit('/',1)[0]}/analog_{out['asof']}.json","w"),ensure_ascii=False,indent=1)
