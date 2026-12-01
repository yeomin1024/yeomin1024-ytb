# soxl-hoebok-2026-12-01 업로드 시트

버전: v0.3 — 2026-12-01 — 대본 v3·새 음성(3:42.8): 2번 챕터 시각·이름 · 소개 3줄(2013) · 알려 드립니다(SOXX 100원·SOXL 300원) · 6번 언어별 제목·설명 9개 = v3 챕터·소개·예시로 고침 (Claude 번역) · 외국어 자막 9개 v3 44문장 (subs_tool check 오류 0 · build = 음성 문장 시각).
이전 v0.2 — 2026-12-01 — 6번 언어별 제목·설명 9개 (`subs/loc_*.json` — 하위 에이전트 번역 · subs_tool check 오류 0) · 자막 SRT 9개 (`subs_tool build` = 음성 문장 시각).
이전 v0.1 — 2026-12-01 — 첫 판 (사용자 지시 "썸네일 이걸로하고 업로드 준비해" · "설명도 저번에 올린 규칙대로 해야돼 계속 진행해"). 앞 SOXL 편 `stock/source/soxl-gaejja-bandeung-2026-11-29/upload.md` v0.5 꼴 (설명란 첫 3줄·챕터 이름·해시태그·태그 = 검색 낱말 — `stock/result/related/soxl-hoebok-2026-12-01.md` SOXL 57 · 레버리지 21 · ETF 14 · 서학개미 · 3배 · 장기투자) · 규칙 45(롱폼 설명란 = 소개 + 챕터 + 출처 + 알려 드립니다 + 해시태그 2개) · 규칙 46(외국어 9개).
기준 파일: 대본 `soxl-hoebok-2026-12-01.txt` v3 (사용자 뼈대 그대로 · 44문장) · 음성 `narration.mp3` 3:42.8 (같은 문장 16 = 앞 음성 + 바뀐 28 = patch — `calc/splice_audio.py`) · 자막 `soxl-hoebok-2026-12-01.srt` (align-audio · 45자막) · 계산 `calc/soxx_vs_soxl.py` v1.1 · `calc/recovery_cases.py` v1.7 · `calc/scene_data.py` v1.0 · 근거 `research.md` v1.0 ('설명란에 꼭') · 완성 영상 `stock/out/soxl-hoebok-2026-12-01/final_1080p.mp4` 3:43.5 (git 밖).

> 업로드 채널 = 부자백서 (`stock/youtube_channel.json` UCJ1gjiL7VuAhMQSfAhxAefg) — 도구는 키의 채널이 다르면 물음.
> 연구·교육용 콘텐츠 — 투자 상담이나 권유가 아님.

## 1. 제목 (`package.json` title — 사용자 문구)

```
주식시장 6.3%면 복구 SOXL은 659%? 지금 레버리지가 최악인 이유
```

## 2. 설명란 (그대로 복사 — 시각 = 음성에 맞춘 SRT 기준)

```
SOXL(반도체 3배 레버리지 ETF)은 6월 고점에서 -89.7%까지 떨어졌다가 하루 만에 +39.9% 반등했습니다. 11월 말 기준 주식시장(S&P500)은 6.3%만 오르면 고점을 되찾지만, 6월 고점에 산 SOXL은 659%가 올라야 본전입니다.
같은 반도체 지수를 1배로 따라가는 SOXX와 SOXL을 실제 종가로 비교해, 3배 레버리지가 하루 기준이라 오르내릴 때마다 깎이는 구조와 지금 같은 변동성 장세에서 왜 더 불리한지 정리했습니다.
레버리지 ETF가 통했던 2013년과 올해를 비교하고, 변동성 장세에서 레버리지 투자로 절대 하지 말아야 할 것 세 가지를 짚었습니다.

■ 챕터
0:00 SOXL 659% 올라야 본전, 거의 복구 불가능?
0:33 SOXL 3배 레버리지 ETF의 함정: 하루만 3배
1:45 지금 반도체 변동성: 크게 움직이는 날이 평소의 3배
2:32 레버리지 ETF가 통하는 때: 2013 vs 올해
3:03 변동성 장세에서 레버리지 투자로 절대 하지 말아야 할 것

■ 출처
- 주가: Yahoo Finance 일별 수정 종가 (SPY·SOXX·SOXL — 달러 · 2026년 11월 30일 미국 장 마감 기준)
- 12월 9일 일정: 미국 연방준비제도(Federal Reserve) 회의 일정 · 브로드컴 투자자 정보 공지

■ 알려 드립니다
본전 = 1년(252거래일) 최고 종가에 산 경우입니다. 주식시장(S&P500 ETF SPY)은 2026년 10월 6일, SOXL은 6월 22일 고점 기준이며, 평단은 사람마다 다릅니다.
SOXL은 ICE 반도체 지수를 하루 3배로, SOXX는 같은 지수를 1배로 따라갑니다. '고점의 절반 정도'는 운용 보수·비용을 넣지 않고 지수가 매일 고르게 오르는 가장 좋은 경우로 계산했습니다.
SOXX 100원·SOXL 300원 예시는 이해를 돕는 계산이며 실제 가격이 아닙니다. '하루 3% 넘게 움직인 날'은 SOXX 종가 기준이고, 평소 평균은 2011~2025년입니다.
매매 수수료·환율·세금은 계산에 넣지 않았습니다. 원화로 투자하면 환율 손익이 더해집니다.
과거 자료로 본 것이라 앞으로도 꼭 같다는 보장은 없습니다.
이 영상은 투자 권유가 아니며, 특정 종목을 사거나 팔라는 뜻이 아닙니다. 투자 판단과 책임은 본인에게 있습니다.

#SOXL #레버리지ETF
```

## 3. 챕터 다시 계산하기 (문장 번호 기준)

```
python3 tools/srt_tool.py upload stock/source/soxl-hoebok-2026-12-01/soxl-hoebok-2026-12-01.txt stock/source/soxl-hoebok-2026-12-01/soxl-hoebok-2026-12-01.srt --chapters "1=SOXL 659% 올라야 본전, 거의 복구 불가능?;7=SOXL 3배 레버리지 ETF의 함정: 하루만 3배;20=지금 반도체 변동성: 크게 움직이는 날이 평소의 3배;29=레버리지 ETF가 통하는 때: 2013 vs 올해;36=변동성 장세에서 레버리지 투자로 절대 하지 말아야 할 것"
```
- 결과 ✅ YouTube 챕터 규칙 통과 (0:00 · 0:33 · 1:45 · 2:32 · 3:03 — 대본 v3 음성 3:42.8).

## 4. 태그 (25개 — 편 낱말 + `stock/tag_candidates.md` 공통 묶음)

```
SOXL, SOXL 폭락, SOXL 본전, SOXX, 반도체 3배, 레버리지 ETF, 3배 레버리지, 레버리지 장기투자, 변동성, 변동성 장세, 반도체 ETF, 반도체 주식, 서학개미, 하락장, 미국주식, 미장, 나스닥, S&P500, ETF, ETF투자, 장기투자, 주식, 주식투자, 주식공부, 주식초보
```

## 5. 고정 댓글

```
지금 같은 변동성 장세에서 레버리지 ETF, 들고 가시나요 아니면 쉬어 가시나요? 이유와 함께 댓글로 남겨 주세요.
과거 자료로 만든 연구·교육용 영상이며, 투자 권유가 아닙니다.
```

## 6. 언어별 제목·설명 (9개 언어 — 업로드 도구 localizations · 기본 언어 ko 는 1·2번)

- 원본 `subs/loc_<언어>.json` (en · hi · id · pt · es-419 · ja · de · vi · tr) — 아래 JSON 은 `tools/upload_pack.py` 가 읽는 칸.
- 자막(CC) = `subs/soxl-hoebok-2026-12-01.<언어>.srt` (대본 `subs/…<언어>.txt` 문장 1:1 — `python3 tools/subs_tool.py check stock soxl-hoebok-2026-12-01` → `build`).

```
{
 "en": {
  "title": "Stock Market Recovers With 6.3%, SOXL Needs 659%? Why Leverage Is at Its Worst Right Now",
  "description": "SOXL (a 3x leveraged semiconductor ETF) fell as much as -89.7% from its June peak, then rebounded +39.9% in a single day. As of late November, the stock market (S&P500) needs to rise only 6.3% to regain its peak, but SOXL bought at the June peak must rise 659% to break even.\nComparing SOXL with SOXX, which tracks the same semiconductor index at 1x, using actual closing prices, we explain how 3x leverage is calculated daily and erodes with every up-and-down move, and why it is even more disadvantageous in a volatile market like now.\nWe compare 2013, when leveraged ETFs worked, with this year, and go over three things you should never do with leveraged investing in a volatile market.\n\n■ Chapters\n0:00 SOXL must rise 659% to break even, almost impossible to recover?\n0:33 The trap of SOXL, a 3x leveraged ETF: 3x for one day only\n1:45 Chip volatility now: big-move days are 3x the usual\n2:32 When leveraged ETFs work: 2013 vs this year\n3:03 What you should never do with leveraged investing in a volatile market\n\n■ Sources\n- Stock prices: Yahoo Finance daily adjusted closing prices (SPY, SOXX, SOXL; USD; as of the US market close on November 30, 2026)\n- December 9 schedule: US Federal Reserve meeting calendar and Broadcom investor relations announcement\n\n■ Please note\nBreak-even = buying at the highest close of the past year (252 trading days). The stock market (S&P500 ETF SPY) is based on its October 6, 2026 peak and SOXL on its June 22 peak; everyone's average cost is different.\nSOXL tracks the ICE Semiconductor Index at 3x daily, and SOXX tracks the same index at 1x. \"About half its peak\" is calculated for the best case, leaving out management fees and costs and assuming the index rises evenly every day.\nThe SOXX KRW 100 / SOXL KRW 300 example is an illustrative calculation, not an actual price. \"Days with moves of more than 3%\" are based on SOXX closing prices, and the usual average covers 2011-2025.\nTrading commissions, exchange rates and taxes are not included in the calculations. If you invest in Korean won, exchange rate gains or losses are added.\nThis is based on past data, so there is no guarantee the future will be the same.\nThis video is not investment advice and is not a recommendation to buy or sell any specific security. Investment decisions and their responsibility are your own.\n\n#SOXL #레버리지ETF"
 },
 "hi": {
  "title": "शेयर बाज़ार 6.3% में रिकवर, SOXL को 659% चाहिए? अभी लीवरेज सबसे बुरा क्यों है",
  "description": "SOXL (सेमीकंडक्टर का 3 गुना लीवरेज ETF) जून के शिखर से -89.7% तक गिरा, फिर एक ही दिन में +39.9% उछल गया। नवंबर के अंत तक शेयर बाज़ार (S&P500) सिर्फ़ 6.3% बढ़कर अपना शिखर वापस पा लेता है, लेकिन जून के शिखर पर खरीदे गए SOXL को बराबरी के लिए 659% बढ़ना होगा।\nउसी सेमीकंडक्टर इंडेक्स को 1 गुना फ़ॉलो करने वाले SOXX और SOXL की असली क्लोज़िंग कीमतों से तुलना करके, हमने समझाया है कि 3 गुना लीवरेज रोज़ के हिसाब से होने के कारण हर उतार-चढ़ाव में कैसे घिसता है, और अभी जैसे उतार-चढ़ाव वाले बाज़ार में यह और ज़्यादा नुकसानदेह क्यों है।\nलीवरेज ETF जब काम आए थे, उस 2013 की तुलना इस साल से की है, और उतार-चढ़ाव वाले बाज़ार में लीवरेज निवेश में बिल्कुल न करने वाली तीन बातें बताई हैं।\n\n■ चैप्टर\n0:00 SOXL को बराबरी के लिए 659% चाहिए, रिकवरी लगभग नामुमकिन?\n0:33 3 गुना लीवरेज ETF SOXL का जाल: 3 गुना सिर्फ़ एक दिन के लिए\n1:45 अभी सेमीकंडक्टर का उतार-चढ़ाव: बड़ी चाल वाले दिन आम दिनों से 3 गुना\n2:32 लीवरेज ETF कब काम करता है: 2013 बनाम इस साल\n3:03 उतार-चढ़ाव वाले बाज़ार में लीवरेज निवेश में क्या बिल्कुल न करें\n\n■ स्रोत\n- शेयर कीमतें: Yahoo Finance की रोज़ की एडजस्टेड क्लोज़िंग कीमतें (SPY, SOXX, SOXL; डॉलर में; 30 नवंबर 2026 को अमेरिकी बाज़ार बंद होने के आधार पर)\n- 9 दिसंबर का कार्यक्रम: अमेरिकी फ़ेडरल रिज़र्व (Federal Reserve) की बैठक का कैलेंडर और ब्रॉडकॉम की निवेशक सूचना\n\n■ ध्यान दें\nबराबरी = पिछले 1 साल (252 ट्रेडिंग दिन) की सबसे ऊँची क्लोज़िंग कीमत पर खरीदने की स्थिति। शेयर बाज़ार (S&P500 ETF SPY) 6 अक्टूबर 2026 और SOXL 22 जून के शिखर पर आधारित है, और औसत खरीद कीमत हर व्यक्ति की अलग होती है।\nSOXL, ICE सेमीकंडक्टर इंडेक्स को रोज़ 3 गुना और SOXX उसी इंडेक्स को 1 गुना फ़ॉलो करता है। \"शिखर का लगभग आधा\" मैनेजमेंट फ़ीस और खर्च जोड़े बिना, इंडेक्स के हर दिन बराबर बढ़ने वाली सबसे अच्छी स्थिति में गिना गया है।\nSOXX KRW 100 / SOXL KRW 300 का उदाहरण समझाने के लिए किया गया हिसाब है, असली कीमत नहीं। \"एक दिन में 3% से ज़्यादा चाल वाले दिन\" SOXX की क्लोज़िंग कीमत पर आधारित हैं, और आम औसत 2011-2025 का है।\nट्रेडिंग कमीशन, विनिमय दर और टैक्स हिसाब में शामिल नहीं हैं। कोरियाई वॉन में निवेश करने पर विनिमय दर का लाभ या नुकसान भी जुड़ता है।\nयह पुराने आँकड़ों पर आधारित है, इसलिए आगे भी ऐसा ही होगा, इसकी कोई गारंटी नहीं है।\nयह वीडियो निवेश की सलाह नहीं है, और किसी खास शेयर को खरीदने या बेचने की सिफ़ारिश नहीं है। निवेश का फ़ैसला और उसकी ज़िम्मेदारी आपकी अपनी है।\n\n#SOXL #레버리지ETF"
 },
 "id": {
  "title": "Pasar Saham Pulih dengan 6,3%, SOXL Butuh 659%? Kenapa Leverage Paling Buruk Sekarang",
  "description": "SOXL (ETF leverage semikonduktor 3 kali lipat) turun hingga -89,7% dari puncak Juni, lalu rebound +39,9% hanya dalam sehari. Per akhir November, pasar saham (S&P500) cukup naik 6,3% untuk kembali ke puncaknya, tetapi SOXL yang dibeli di puncak Juni harus naik 659% untuk balik modal.\nDengan membandingkan SOXL dan SOXX, yang mengikuti indeks semikonduktor yang sama 1 kali lipat, memakai harga penutupan riil, kami merangkum bagaimana leverage 3 kali lipat yang dihitung harian tergerus setiap kali harga naik-turun, dan kenapa ia makin merugikan di pasar yang bergejolak seperti sekarang.\nKami membandingkan 2013, saat ETF leverage berhasil, dengan tahun ini, dan membahas tiga hal yang sama sekali tidak boleh dilakukan dalam investasi leverage di pasar bergejolak.\n\n■ Bab\n0:00 SOXL harus naik 659% untuk balik modal, hampir mustahil pulih?\n0:33 Jebakan SOXL, ETF leverage 3x: 3x hanya untuk satu hari\n1:45 Gejolak semikonduktor sekarang: hari bergerak besar 3x dari biasanya\n2:32 Kapan ETF leverage berhasil: 2013 vs tahun ini\n3:03 Yang sama sekali tidak boleh dilakukan dalam investasi leverage di pasar bergejolak\n\n■ Sumber\n- Harga saham: harga penutupan harian yang disesuaikan dari Yahoo Finance (SPY, SOXX, SOXL; dolar AS; per penutupan pasar AS 30 November 2026)\n- Jadwal 9 Desember: kalender rapat Federal Reserve AS dan pengumuman hubungan investor Broadcom\n\n■ Harap diperhatikan\nBalik modal = kondisi membeli di harga penutupan tertinggi selama 1 tahun (252 hari bursa). Pasar saham (ETF S&P500 SPY) memakai puncak 6 Oktober 2026 dan SOXL puncak 22 Juni; harga rata-rata beli tiap orang berbeda.\nSOXL mengikuti Indeks Semikonduktor ICE 3 kali lipat secara harian, dan SOXX mengikuti indeks yang sama 1 kali lipat. \"Sekitar separuh puncak\" dihitung untuk skenario terbaik, tanpa biaya pengelolaan dan ongkos lain, dengan asumsi indeks naik merata setiap hari.\nContoh SOXX KRW 100 / SOXL KRW 300 adalah perhitungan untuk memudahkan pemahaman, bukan harga sebenarnya. \"Hari dengan gerak lebih dari 3%\" berdasarkan harga penutupan SOXX, dan rata-rata biasanya adalah periode 2011-2025.\nKomisi transaksi, kurs, dan pajak tidak dimasukkan dalam perhitungan. Jika Anda berinvestasi dalam won Korea, untung atau rugi kurs ikut bertambah.\nIni berdasarkan data masa lalu, jadi tidak ada jaminan masa depan akan sama.\nVideo ini bukan ajakan berinvestasi dan bukan rekomendasi untuk membeli atau menjual efek tertentu. Keputusan dan tanggung jawab investasi ada pada Anda sendiri.\n\n#SOXL #레버리지ETF"
 },
 "pt": {
  "title": "Mercado volta com 6,3%, SOXL precisa de 659%? Por que a alavancagem é a pior agora",
  "description": "O SOXL (ETF alavancado de 3 vezes sobre semicondutores) caiu até -89,7% desde o pico de junho e depois subiu +39,9% em um único dia. No fim de novembro, o mercado de ações (S&P500) precisa subir só 6,3% para voltar ao pico, mas quem comprou SOXL no pico de junho precisa de 659% para empatar.\nComparamos, com preços de fechamento reais, o SOXX, que replica o mesmo índice de semicondutores uma vez, e o SOXL, para mostrar como a alavancagem de 3 vezes, por ser diária, encolhe a cada sobe e desce e por que fica ainda mais desvantajosa num mercado volátil como o de agora.\nComparamos 2013, ano em que o ETF alavancado funcionou, com este ano, e mostramos três coisas que você nunca deve fazer com investimento alavancado num mercado volátil.\n\n■ Capítulos\n0:00 SOXL precisa subir 659% para empatar: recuperação quase impossível?\n0:33 A armadilha do SOXL, ETF alavancado 3x: 3x só por um dia\n1:45 A volatilidade dos chips agora: dias de grande movimento são 3x o normal\n2:32 Quando o ETF alavancado funciona: 2013 vs este ano\n3:03 O que nunca fazer com investimento alavancado num mercado volátil\n\n■ Fontes\n- Preços: fechamentos diários ajustados do Yahoo Finance (SPY, SOXX, SOXL, em dólares, com base no fechamento do mercado dos EUA em 30 de novembro de 2026)\n- Agenda de 9 de dezembro: calendário de reuniões do Federal Reserve dos EUA e aviso de relações com investidores da Broadcom\n\n■ Aviso\nEmpatar = ter comprado no maior fechamento de 1 ano (252 pregões). O mercado de ações (ETF do S&P500, SPY) tem como base o pico de 6 de outubro de 2026, e o SOXL, o pico de 22 de junho; o preço médio varia de pessoa para pessoa.\nO SOXL replica o índice de semicondutores ICE 3 vezes ao dia, e o SOXX replica o mesmo índice 1 vez. \"Cerca de metade do pico\" foi calculado sem taxas de administração e custos, no melhor cenário, em que o índice sobe de forma uniforme todos os dias.\nO exemplo do SOXX a 100 wons e do SOXL a 300 wons (moeda coreana) é um cálculo para facilitar o entendimento, não um preço real. \"Dias com movimento de mais de 3%\" usa os fechamentos do SOXX, e a média normal é de 2011 a 2025.\nCorretagem, câmbio e impostos não foram incluídos nos cálculos. Quem investe em wons tem ainda o ganho ou a perda cambial.\nA análise se baseia em dados passados, então não há garantia de que o futuro será igual.\nEste vídeo não é recomendação de investimento e não sugere comprar ou vender nenhum ativo específico. A decisão de investir e a responsabilidade são suas.\n\n#SOXL #레버리지ETF"
 },
 "es-419": {
  "title": "¿La bolsa se recupera con 6.3% y SOXL necesita 659%? Por qué el apalancamiento es lo peor hoy",
  "description": "SOXL (ETF apalancado de 3 veces sobre semiconductores) cayó hasta -89.7% desde su máximo de junio y luego subió +39.9% en un solo día. A fines de noviembre, la bolsa (S&P500) solo necesita subir 6.3% para recuperar su máximo, pero quien compró SOXL en el máximo de junio necesita 659% para salir a mano.\nComparamos con precios de cierre reales SOXX, que sigue el mismo índice de semiconductores una vez, y SOXL, para mostrar cómo el apalancamiento de 3 veces, al ser diario, se desgasta con cada subida y bajada, y por qué es aún más desfavorable en un mercado volátil como el de ahora.\nComparamos 2013, año en que el ETF apalancado funcionó, con este año, y repasamos tres cosas que nunca debes hacer al invertir con apalancamiento en un mercado volátil.\n\n■ Capítulos\n0:00 SOXL necesita subir 659% para recuperar lo invertido: ¿recuperación casi imposible?\n0:33 La trampa de SOXL, ETF apalancado 3x: 3x solo por un día\n1:45 La volatilidad de los chips ahora: los días de gran movimiento son 3x lo normal\n2:32 Cuándo funciona el ETF apalancado: 2013 vs este año\n3:03 Lo que nunca debes hacer al invertir con apalancamiento en un mercado volátil\n\n■ Fuentes\n- Precios: cierres diarios ajustados de Yahoo Finance (SPY, SOXX, SOXL, en dólares, con base en el cierre del mercado de EE. UU. del 30 de noviembre de 2026)\n- Agenda del 9 de diciembre: calendario de reuniones de la Reserva Federal de EE. UU. (Federal Reserve) y aviso de relación con inversionistas de Broadcom\n\n■ Aviso\nSalir a mano = haber comprado en el cierre más alto de 1 año (252 sesiones). La bolsa (ETF del S&P500, SPY) toma como base el máximo del 6 de octubre de 2026, y SOXL, el del 22 de junio; el precio promedio es distinto para cada persona.\nSOXL sigue el índice de semiconductores ICE 3 veces al día, y SOXX sigue el mismo índice 1 vez. \"Cerca de la mitad del máximo\" se calculó sin comisiones de administración ni costos, en el mejor caso, en que el índice sube de manera uniforme todos los días.\nEl ejemplo de SOXX a 100 wones y SOXL a 300 wones (moneda coreana) es un cálculo para facilitar la comprensión, no un precio real. \"Días con movimientos de más de 3%\" usa los cierres de SOXX, y el promedio normal es de 2011 a 2025.\nNo se incluyeron en los cálculos comisiones de compraventa, tipo de cambio ni impuestos. Si inviertes en wones, se suma la ganancia o pérdida cambiaria.\nEl análisis se basa en datos pasados, así que no hay garantía de que el futuro sea igual.\nEste video no es una recomendación de inversión ni sugiere comprar o vender ningún activo específico. La decisión de invertir y la responsabilidad son tuyas.\n\n#SOXL #레버리지ETF"
 },
 "ja": {
  "title": "株式市場は6.3%で回復、SOXLは659%？今レバレッジが最悪な理由",
  "description": "SOXL（半導体3倍レバレッジETF）は6月の高値から-89.7%まで下落した後、1日で+39.9%反発しました。11月末時点で株式市場（S&P500）は6.3%上がれば高値を取り戻しますが、6月の高値で買ったSOXLは659%上がらないと元本に戻りません。\n同じ半導体指数に1倍で連動するSOXXとSOXLを実際の終値で比べ、3倍レバレッジが1日単位のため上下するたびに削られる仕組みと、今のような変動相場でなぜさらに不利なのかをまとめました。\nレバレッジETFが通用した2013年と今年を比べ、変動相場でレバレッジ投資として絶対にしてはいけないことを三つまとめました。\n\n■ チャプター\n0:00 SOXLは659%上がって元本、回復はほぼ不可能?\n0:33 3倍レバレッジETF SOXLの落とし穴:3倍は1日だけ\n1:45 今の半導体の変動:大きく動く日が普段の3倍\n2:32 レバレッジETFが効くとき:2013年vs今年\n3:03 変動相場でレバレッジ投資として絶対にしてはいけないこと\n\n■ 出典\n- 株価：Yahoo Finance 日次調整後終値（SPY・SOXX・SOXL — ドル建て・2026年11月30日 米国市場終値基準）\n- 12月9日の日程：米連邦準備制度（Federal Reserve）会合日程・ブロードコム投資家向け情報のお知らせ\n\n■ お知らせ\n元本 = 1年（252取引日）の最高終値で買った場合です。株式市場（S&P500 ETF SPY）は2026年10月6日、SOXLは6月22日の高値基準で、平均取得単価は人によって異なります。\nSOXLはICE半導体指数に1日3倍で、SOXXは同じ指数に1倍で連動します。「高値の半分ほど」は運用報酬・費用を入れず、指数が毎日均等に上がる最も良い場合で計算しました。\nSOXX 100ウォン・SOXL 300ウォン（韓国ウォン）の例は理解を助けるための計算で、実際の価格ではありません。「1日3%を超えて動いた日」はSOXXの終値基準で、普段の平均は2011〜2025年です。\n売買手数料・為替・税金は計算に入れていません。ウォンで投資する場合は為替損益が加わります。\n過去のデータで見たものなので、今後も必ず同じになる保証はありません。\nこの動画は投資勧誘ではなく、特定の銘柄の売買を勧めるものではありません。投資判断と責任はご自身にあります。\n\n#SOXL #레버리지ETF"
 },
 "de": {
  "title": "Aktienmarkt braucht 6,3 %, SOXL 659 %? Warum Hebel-ETFs gerade am schlechtesten sind",
  "description": "SOXL (3-fach gehebelter Halbleiter-ETF) fiel vom Hoch im Juni um bis zu -89,7 % und erholte sich dann an einem einzigen Tag um +39,9 %. Stand Ende November braucht der Aktienmarkt (S&P500) nur 6,3 %, um sein Hoch zurückzuholen, doch wer SOXL im Juni am Hoch kaufte, braucht 659 %, nur um seinen Einsatz zurückzubekommen.\nWir vergleichen SOXX, das denselben Halbleiterindex einfach abbildet, mit SOXL anhand echter Schlusskurse und zeigen, warum der 3-fache Hebel nur pro Tag gilt und bei jedem Auf und Ab Wert verliert, und warum das in einem schwankungsreichen Markt wie jetzt besonders ungünstig ist.\nWir vergleichen 2013, als Hebel-ETFs funktionierten, mit diesem Jahr und zeigen drei Dinge, die Sie bei Hebel-Investments in einem volatilen Markt auf keinen Fall tun sollten.\n\n■ Kapitel\n0:00 SOXL muss um 659 % steigen, um aufzuholen – Erholung fast unmöglich?\n0:33 Die Falle des 3-fach-Hebel-ETF SOXL: 3-fach nur für einen Tag\n1:45 Chip-Volatilität jetzt: Tage mit großen Bewegungen 3-mal so häufig wie sonst\n2:32 Wann Hebel-ETFs funktionieren: 2013 vs. dieses Jahr\n3:03 Was Sie bei Hebel-Investments in einem volatilen Markt auf keinen Fall tun sollten\n\n■ Quellen\n- Aktienkurse: tägliche bereinigte Schlusskurse von Yahoo Finance (SPY, SOXX, SOXL – in US-Dollar, Stand: US-Börsenschluss am 30. November 2026)\n- Termine am 9. Dezember: Sitzungskalender der US-Notenbank (Federal Reserve) und Investor-Relations-Mitteilung von Broadcom\n\n■ Hinweise\nEinstand = Kauf zum höchsten Schlusskurs der letzten 12 Monate (252 Handelstage). Für den Aktienmarkt (S&P500-ETF SPY) gilt das Hoch vom 6. Oktober 2026, für SOXL das Hoch vom 22. Juni; der durchschnittliche Einstiegskurs ist bei jedem anders.\nSOXL bildet den ICE-Halbleiterindex täglich dreifach ab, SOXX denselben Index einfach. „Etwa die Hälfte des Hochs“ wurde ohne Verwaltungsgebühren und Kosten für den besten Fall berechnet, in dem der Index jeden Tag gleichmäßig steigt.\nDas Beispiel mit SOXX bei 100 Won und SOXL bei 300 Won dient nur der Veranschaulichung und ist kein echter Preis. „Tage mit mehr als 3 % Bewegung“ beziehen sich auf die Schlusskurse von SOXX; der normale Durchschnitt bezieht sich auf 2011–2025.\nHandelsgebühren, Wechselkurse und Steuern sind nicht berücksichtigt. Wer in Won investiert, hat zusätzlich Wechselkursgewinne oder -verluste.\nDie Auswertung beruht auf historischen Daten; es gibt keine Garantie, dass es künftig genauso kommt.\nDieses Video ist keine Anlageempfehlung und keine Aufforderung, bestimmte Wertpapiere zu kaufen oder zu verkaufen. Anlageentscheidungen und Verantwortung liegen bei Ihnen.\n\n#SOXL #레버리지ETF"
 },
 "vi": {
  "title": "Thị trường cần 6,3% để hồi phục, SOXL cần 659%? Vì sao lúc này đòn bẩy tệ nhất",
  "description": "SOXL (ETF đòn bẩy 3 lần ngành bán dẫn) đã giảm tới -89,7% so với đỉnh tháng 6, rồi bật tăng +39,9% chỉ trong một ngày. Tính đến cuối tháng 11, thị trường chứng khoán (S&P500) chỉ cần tăng 6,3% là lấy lại đỉnh, nhưng SOXL mua ở đỉnh tháng 6 phải tăng 659% mới hòa vốn.\nChúng tôi so sánh SOXX, quỹ bám theo cùng chỉ số bán dẫn ở mức 1 lần, với SOXL bằng giá đóng cửa thực tế, để giải thích vì sao đòn bẩy 3 lần chỉ tính theo ngày nên bị bào mòn mỗi lần giá lên xuống, và vì sao điều đó càng bất lợi trong thị trường biến động như hiện nay.\nChúng tôi so sánh năm 2013, khi ETF đòn bẩy hiệu quả, với năm nay, và nêu ba điều tuyệt đối không nên làm khi đầu tư đòn bẩy trong thị trường biến động.\n\n■ Chương\n0:00 SOXL phải tăng 659% mới hòa vốn, gần như không thể hồi phục?\n0:33 Cái bẫy của SOXL, ETF đòn bẩy 3 lần: 3 lần chỉ trong một ngày\n1:45 Biến động bán dẫn hiện nay: ngày biến động mạnh gấp 3 lần bình thường\n2:32 Khi nào ETF đòn bẩy hiệu quả: 2013 so với năm nay\n3:03 Điều tuyệt đối không nên làm khi đầu tư đòn bẩy trong thị trường biến động\n\n■ Nguồn\n- Giá cổ phiếu: giá đóng cửa điều chỉnh hằng ngày của Yahoo Finance (SPY, SOXX, SOXL — tính bằng đô la Mỹ, tính đến khi thị trường Mỹ đóng cửa ngày 30 tháng 11 năm 2026)\n- Lịch ngày 9 tháng 12: lịch họp của Cục Dự trữ Liên bang Mỹ (Federal Reserve) và thông báo quan hệ nhà đầu tư của Broadcom\n\n■ Lưu ý\nHòa vốn = trường hợp mua ở giá đóng cửa cao nhất trong 1 năm (252 phiên giao dịch). Thị trường chứng khoán (ETF S&P500 SPY) tính theo đỉnh ngày 6 tháng 10 năm 2026, SOXL theo đỉnh ngày 22 tháng 6; giá mua trung bình của mỗi người khác nhau.\nSOXL bám theo chỉ số bán dẫn ICE gấp 3 lần mỗi ngày, SOXX bám theo cùng chỉ số đó ở mức 1 lần. \"Khoảng một nửa đỉnh\" được tính theo trường hợp tốt nhất, khi chỉ số tăng đều mỗi ngày, chưa gồm phí quản lý và chi phí.\nVí dụ SOXX 100 won, SOXL 300 won chỉ là phép tính minh họa, không phải giá thực tế. \"Ngày biến động hơn 3% trong một ngày\" dựa trên giá đóng cửa của SOXX; mức trung bình bình thường là giai đoạn 2011–2025.\nChưa tính phí giao dịch, tỷ giá và thuế. Nếu đầu tư bằng đồng won, sẽ có thêm lãi lỗ do tỷ giá.\nĐây là phân tích dựa trên dữ liệu quá khứ, không có gì bảo đảm tương lai sẽ giống như vậy.\nVideo này không phải là lời khuyên đầu tư và không có ý khuyến nghị mua hay bán bất kỳ cổ phiếu nào. Quyết định đầu tư và trách nhiệm thuộc về bạn.\n\n#SOXL #레버리지ETF"
 },
 "tr": {
  "title": "Borsa %6,3 ile toparlanıyor, SOXL %659 mu? Kaldıraç şu an neden en kötü seçenek",
  "description": "SOXL (3 kat kaldıraçlı yarı iletken ETF'si) haziran zirvesinden %-89,7'ye kadar düştü, ardından tek günde %+39,9 yükseldi. Kasım sonu itibarıyla borsa (S&P500) zirvesine dönmek için yalnızca %6,3 yükselmeli, ama haziran zirvesinde SOXL alan biri başa baş için %659 yükselişe muhtaç.\nAynı yarı iletken endeksini 1 kat takip eden SOXX ile SOXL'ı gerçek kapanış fiyatlarıyla karşılaştırarak, 3 kat kaldıracın neden yalnızca günlük olduğunu ve her iniş çıkışta neden eridiğini, bugünkü gibi dalgalı bir piyasada bunun neden daha da dezavantajlı olduğunu özetledik.\nKaldıraçlı ETF'lerin işe yaradığı 2013'ü bu yılla karşılaştırıyor, dalgalı piyasada kaldıraçlı yatırımda kesinlikle yapılmaması gereken üç şeyi anlatıyoruz.\n\n■ Bölümler\n0:00 SOXL başa baş için %659 yükselmeli, toparlanma neredeyse imkânsız mı?\n0:33 3 kat kaldıraçlı ETF SOXL'ın tuzağı: 3 kat sadece bir günlük\n1:45 Şu anki çip oynaklığı: sert hareket eden günler normalin 3 katı\n2:32 Kaldıraçlı ETF ne zaman işe yarar: 2013 ve bu yıl\n3:03 Dalgalı piyasada kaldıraçlı yatırımda kesinlikle yapılmaması gerekenler\n\n■ Kaynaklar\n- Hisse fiyatları: Yahoo Finance günlük düzeltilmiş kapanış fiyatları (SPY, SOXX, SOXL — ABD doları, 30 Kasım 2026 ABD piyasa kapanışı itibarıyla)\n- 9 Aralık takvimi: ABD Merkez Bankası (Federal Reserve) toplantı takvimi ve Broadcom yatırımcı ilişkileri duyurusu\n\n■ Bilgilendirme\nBaşa baş = son 1 yılın (252 işlem günü) en yüksek kapanış fiyatından alım. Borsa (S&P500 ETF'si SPY) için 6 Ekim 2026, SOXL için 22 Haziran zirvesi esas alındı; ortalama maliyet kişiden kişiye değişir.\nSOXL, ICE yarı iletken endeksini günlük 3 kat, SOXX ise aynı endeksi 1 kat takip eder. \"Zirvenin yarısı civarı\", yönetim ücreti ve masraflar hariç, endeksin her gün eşit yükseldiği en iyi senaryoyla hesaplandı.\nSOXX 100 won, SOXL 300 won örneği yalnızca anlamayı kolaylaştıran bir hesaplamadır, gerçek fiyat değildir. \"Günde %3'ten fazla hareket edilen günler\" SOXX kapanış fiyatına göredir; normal ortalama 2011–2025 dönemidir.\nİşlem komisyonu, döviz kuru ve vergiler hesaba katılmadı. Won ile yatırım yapılırsa kur kârı veya zararı da eklenir.\nGeçmiş verilere dayalı bir incelemedir; gelecekte de aynı olacağının garantisi yoktur.\nBu video yatırım tavsiyesi değildir ve belirli bir hisseyi alın ya da satın anlamına gelmez. Yatırım kararı ve sorumluluğu size aittir.\n\n#SOXL #레버리지ETF"
 }
}
```

## 7. 업로드 설정

| 항목 | 값 |
|---|---|
| 공개 상태 | 비공개로 올린 뒤 예약 공개 |
| 썸네일 | `thumbnails/thumbnail_1.jpg` (코드 차트 — 왼쪽 주식시장 · 오른쪽 SOXL · `calc/thumb_chart.py` v2.3) |
| 자막 | `soxl-hoebok-2026-12-01.srt` (align-audio — 44문장 = 자막 45) |
| 자막 올리기 | 언어별 — 한국어 SRT + `subs/` 9개 언어 SRT (자막 10개) |
| 카테고리 | 교육 |
| 동영상 언어 | 한국어 |
| 기본 언어 | ko (1번 제목·2번 설명란 = 한국어 · 언어별은 6번) |
| 언어별 썸네일 | `thumbnails/<언어>/thumbnail_1.jpg` 9개 (업로드 도구는 올리지 않음, 스튜디오에서 언어마다) |
| 시청자층 | 아동용 아님 |
| 유료 프로모션 | 없음 |
| 변경되거나 합성된 콘텐츠 | **예** (내레이션이 AI 음성) |

## 8. 점검

- 설명란 숫자 = 계산 출력만 (89.7% · 39.9% · 6.3% · 659% · 252거래일 — `calc/soxx_vs_soxl.md` · `calc/recovery_cases.md`).
- `research.md` '설명란에 꼭' — 숫자 기준(달러·11월 30일) ✅ · 계산 지수(SOXL·SOXX = ICE 반도체 지수 — 대본 v2 는 필라델피아 지수 대신 SOXX 로 계산) ✅ · 659%·6.3% 기준 고점 ✅ · 100원 예시 ✅ · 수수료·환율·세금 ✅ · 12월 9일 출처 ✅ · 투자 권유 아님 ✅.
- ⚠ 12월 9일 일정 문장(대본 37~38줄): 영상이 12월 9일 뒤 공개되면 대본·영상을 고쳐야 함.
- 업로드 전: 채널 업로드 목록을 읽어 두 번 올리지 않음 · `python3 tools/upload_pack.py check stock soxl-hoebok-2026-12-01`.

## 9. 결과 (업로드 후)

- (아직 없음)
