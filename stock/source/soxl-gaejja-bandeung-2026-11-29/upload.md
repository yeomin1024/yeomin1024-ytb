# soxl-gaejja-bandeung-2026-11-29 업로드 시트

버전: v0.5 — 2026-12-01 — 설명란 첫 3줄·챕터 이름·해시태그·태그 2개를 검색 낱말로 (사용자 지시 "챕터랑 설명 알고리즘이 잘 이해하도록 관련 단어 사용해서 적은거 맞아? 아닌거 같아서 다시 알려줘봐" — `tools/related_titles.py` 최근 6개월 관련 롱폼 80편).
이전 v0.4 — 2026-11-30 — 새 음성(발음 사전 v1.8 · Kaggle 15:29) + 5장 앞 3초 경고 화면 → 5장 챕터 8:18 → 8:22 (2번 · 6번 9개 언어) · 7번 화면 경고문.
이전 v0.3 — 2026-11-30 — 6번 언어별 제목·설명 9개 언어 · 7번 자막 올리기 = 언어별 · 언어별 썸네일 9개 (규칙 46).
이전 v0.2 — 2026-11-30 — 음성(Kaggle 609.4초) 뒤: 2번 설명란 챕터 시각 = 실제 음성 (srt_tool upload ✅) · 7번 자막 = 맞춘 SRT (사용자 지시 "음성 올렸어 확인하고 영상 완성해 업로드 준비하고").
이전 v0.1 — 2026-11-30 — 첫 초안 (사용자 지시 "이미지 올렸어 확인해 업로드 준비하고"). 제목·썸네일 문구 = `package.json` 그대로 (다른 세션이 다듬는 중 — 바뀌면 1번·7번만 고침) · 챕터 시각 = **음성 전 어림** (장면 파일 `ch03_data.js`·`ch45_data.js` 문장 시각) → 음성이 오면 3번 명령으로 다시 · 6번 언어별은 최종 렌더 뒤 (`stock/guides/quick_board.md` 규칙 46).
기준 파일: 대본 `soxl-gaejja-bandeung-2026-11-29.txt` v42 (120문장 · 끝인사 없음 — `package.json` closing_thanks false) · 계산 `calc/gaejja_check.py` v1.18 → `calc/gaejja_check_2026-11-27.json` · `calc/avgo_earnings.py` v1.0 · 근거 `research.md` v1.9 (5번 '설명란에 꼭') · 오디오 `narration.mp3` (tts_narration v1.19.1 · Kaggle 2026-11-30 13:13 · 609.4초) · SRT = align-audio.

> 업로드 채널 = 주식 채널(STOCK LAB) — 도구는 키의 채널이 다르면 멈춤.
> 연구·교육용 콘텐츠 — 투자 상담이나 권유가 아님.

## 1. 제목 (`package.json` title — 바뀌면 여기도)

```
SOXL -90% 폭락 후 40% 반등해도 더 폭락한다? 진짜 반등과 다른 3가지
```

## 2. 설명란 (그대로 복사 — 시각 = 음성에 맞춘 SRT 기준)

```
SOXL(반도체 3배 레버리지 ETF)이 5개월 만에 -89.7% 폭락한 뒤, 11월 23일 하루 +39.9% 반등했습니다. 이 반등은 진짜 반등일까요, 서학개미를 꼬시는 가짜 반등일까요?
지난 10년 SOXL 폭락(2020·2022·2024~25)의 바닥과 큰 반등 아홉 번을 실제 종가로 따라가, 진짜 반등과 가짜 반등을 가른 '주요 악재 해소'를 확인했습니다.
지금 SOXL 반등이 어느 쪽에 가까운지(AI 반도체 의심·금리·유가), 엔비디아 실적 뒤 흐름과 12월 금리 결정·브로드컴·마이크론 실적 일정에 맞춘 대응 방법까지 정리했습니다.

■ 챕터
0:00 SOXL -90% 폭락 뒤 하루 39.9% 반등, 진짜일까?
0:33 가장 비슷한 2022년: 금리·유가 상승과 SOXL 폭락
2:55 SOXL 진짜 반등은 언제였나 (2020·2022·2025 바닥)
4:07 진짜 반등과 가짜 반등을 가른 것: 주요 악재 해소
6:07 지금 SOXL 반등은 어느 쪽? AI 반도체 의심·금리·유가
8:22 SOXL 대응 방법과 12월 금리 결정·실적 일정

■ 출처
- 주가·지수·금리·유가: Yahoo Finance 일별 종가 (달러 · 2026년 11월 27일 미국 장 마감 기준)
- 과거 사건(미국 중앙은행 금리 결정·물가 발표·반도체 수출 규제·관세 유예): Yahoo Finance · CNN 기사
- 전문가 의견: 모건스탠리(CNBC 2026년 11월 9일 보도) · 골드만삭스(보도 요약)
- 경제 지표·금리 결정 일정: 미국 연방준비제도(Federal Reserve) 회의 일정 · 경제 지표 일정
- 브로드컴 2025년 12월 실적 발표 뒤 주가: Yahoo Finance 일별 종가

■ 알려 드립니다
폭락 = 직전 252거래일 최고 종가보다 70% 넘게 하락. 큰 반등 = 그 하락에서 그때까지 가장 낮은 종가보다 30% 넘게 오른 날. 가짜 반등 = 그 뒤 그 저점을 종가로 다시 깬 경우입니다.
3배 상품은 날마다 세 배로 움직여, 지수가 오르내리다 제자리여도 값이 깎일 수 있습니다. 영상의 SOXL 숫자는 실제 종가라 이 효과가 이미 들어 있습니다.
영상 속 '반도체 지수'는 필라델피아 반도체 지수(^SOX)로, SOXL이 따라가는 지수와 같지 않습니다. 운용 보수·매매 수수료·환율·세금은 계산에 넣지 않았습니다.
과거 아홉 번의 사례로 본 것이라 앞으로도 꼭 같다는 보장은 없습니다.
이 영상은 투자 권유가 아니며, 특정 종목을 사거나 팔라는 뜻이 아닙니다. 투자 판단과 책임은 본인에게 있습니다.

#SOXL #레버리지ETF
```

## 3. 챕터 다시 계산하기 (문장 번호 기준 — 오디오·SRT 가 생긴 뒤)

```
python tools/srt_tool.py upload stock/source/soxl-gaejja-bandeung-2026-11-29/soxl-gaejja-bandeung-2026-11-29.txt stock/source/soxl-gaejja-bandeung-2026-11-29/soxl-gaejja-bandeung-2026-11-29.srt --chapters "1=SOXL -90% 폭락 뒤 하루 39.9% 반등, 진짜일까?;7=가장 비슷한 2022년: 금리·유가 상승과 SOXL 폭락;35=SOXL 진짜 반등은 언제였나 (2020·2022·2025 바닥);51=진짜 반등과 가짜 반등을 가른 것: 주요 악재 해소;74=지금 SOXL 반등은 어느 쪽? AI 반도체 의심·금리·유가;100=SOXL 대응 방법과 12월 금리 결정·실적 일정"
```
- 챕터 이름 = 대본의 장 이름 + 검색 낱말 (`guides/production_rules.md` 4번 · 관련 영상 낱말 `stock/result/related/soxl-gaejja-bandeung-2026-11-29.md` — 최근 6개월 롱폼 80편: SOXL 65편 · 레버리지 15편(8채널) · 폭락 14 · 반도체 13 · 반등 6 · 엔비디아 5 · 바닥 4 · 서학개미 4(한 채널 — 채널 효과일 수 있음)) — 답(가짜 쪽)을 챕터에 쓰지 않음 · 낱말은 모두 대본에 나오는 것만.
- 음성 뒤 (2026-11-30 Kaggle 내레이션 15:29 · 610.1초 · align-audio SRT → `gap_cards.py srt` 로 5장 앞 3초 경고 화면만큼 그 뒤 +3초 · 원래 음성 시각 SRT = `<영상ID>.audio.srt`): 문장 7 = 0:33 · 35 = 2:55 · 51 = 4:07 · 74 = 6:07 · 100 = 8:22 · 마지막 자막 끝 10:12.66 — `srt_tool.py upload` ✅ YouTube 챕터 규칙 통과.

## 4. 태그 (25개 — 편 낱말 + `stock/tag_candidates.md` 공통 묶음)

```
SOXL, SOXL 폭락, SOXL 반등, 반도체 3배, 레버리지 ETF, 반도체 ETF, 가짜 반등, 반도체 주식, 필라델피아 반도체 지수, 금리 인상, 브로드컴 실적, 마이크론 실적, 하락장, 미국주식, 미장, 나스닥, ETF, ETF투자, 주식, 주식투자, 주식공부, 주식초보, 서학개미, 투자공부, 반도체 레버리지
```

## 5. 고정 댓글

```
지금 SOXL 반등, 진짜와 가짜 중 어느 쪽에 가깝다고 보시나요? 이유와 함께 댓글로 남겨 주세요.
과거 자료로 만든 연구·교육용 영상이며, 투자 권유가 아닙니다.
```

## 6. 언어별 제목·설명 (9개 언어 — 업로드 도구 localizations · 기본 언어 ko 는 1·2번)

```
{
 "en": {
  "title": "SOXL -90% Crash, 40% One-Day Rebound: Could It Crash Further? 3 Ways It Differs From a Real Rebound",
  "description": "SOXL, which tracks the semiconductor index at 3x daily, crashed 89.7% in 5 months, then rebounded 39.9% in a single day on November 23.\nFollowing SOXL's crashes over the past 10 years and its nine big rebounds with actual closing prices, we sum up what separated real rebounds from fake ones, and which side today is closer to.\n\n■ Chapters\n0:00 SOXL's 39.9% rebound after the crash\n0:33 The most similar year: 2022\n2:55 When was the real rebound?\n4:07 What separated real from fake\n6:07 Which side is today closer to?\n8:22 How to respond\n\n■ Sources\n- Stock prices, indexes, rates and oil: Yahoo Finance daily closing prices (USD, as of the US market close on November 27, 2026)\n- Past events (Fed rate decisions, inflation reports, chip export restrictions, tariff pause): Yahoo Finance and CNN articles\n- Expert views: Morgan Stanley (reported by CNBC on November 9, 2026) and Goldman Sachs (summary of reports)\n- Economic data and rate decision calendar: US Federal Reserve meeting calendar and economic data calendar\n- Broadcom share price after its December 2025 earnings report: Yahoo Finance daily closing prices\n\n■ Please note\nCrash = a drop of more than 70% from the highest close of the previous 252 trading days. Big rebound = a day that closed more than 30% above the lowest close so far in that drop. Fake rebound = a case where that low was later broken again on a closing basis.\nA 3x product moves three times as much every day, so its value can erode even if the index swings up and down and ends where it started. The SOXL numbers in the video are actual closing prices, so this effect is already included.\nThe \"semiconductor index\" in the video is the Philadelphia Semiconductor Index (^SOX), which is not the same as the index SOXL tracks. Management fees, trading commissions, exchange rates and taxes are not included in the calculations.\nThis is based on nine past cases, so there is no guarantee the future will be the same.\nThis video is not investment advice and is not a recommendation to buy or sell any specific security. Investment decisions and their responsibility are your own.\n\n#SOXL #USStocks"
 },
 "hi": {
  "title": "SOXL -90% गिरावट के बाद 40% रिबाउंड, फिर भी और गिरेगा? असली रिबाउंड से 3 फ़र्क़",
  "description": "सेमीकंडक्टर इंडेक्स की रोज़ की चाल को 3 गुना करके चलने वाला SOXL, 5 महीनों में 89.7% गिरने के बाद 23 नवंबर को एक ही दिन में 39.9% उछल गया।\nपिछले 10 सालों में SOXL की बड़ी गिरावटों और नौ बड़े रिबाउंड को असली क्लोज़िंग भाव से परखकर, हमने देखा कि असली और नकली रिबाउंड को किस बात ने अलग किया, और अभी हालात किसके ज़्यादा करीब हैं।\n\n■ चैप्टर\n0:00 SOXL की गिरावट के बाद 39.9% रिबाउंड\n0:33 सबसे मिलता-जुलता साल 2022\n2:55 असली रिबाउंड कब आया\n4:07 असली और नकली को किसने अलग किया\n6:07 अभी हालात किसके करीब हैं\n8:22 अब क्या करें\n\n■ स्रोत\n- शेयर, इंडेक्स, ब्याज दरें, तेल: Yahoo Finance दैनिक क्लोज़िंग भाव (डॉलर · 27 नवंबर 2026 को अमेरिकी बाज़ार बंद होने के आधार पर)\n- पुरानी घटनाएँ (फेड के ब्याज दर फ़ैसले, महँगाई के आँकड़े, सेमीकंडक्टर निर्यात नियम, टैरिफ़ में मोहलत): Yahoo Finance · CNN की रिपोर्ट\n- विशेषज्ञों की राय: मॉर्गन स्टैनली (CNBC, 9 नवंबर 2026 की रिपोर्ट) · गोल्डमैन सैक्स (रिपोर्टों का सार)\n- आर्थिक आँकड़ों और ब्याज दर फ़ैसलों का कैलेंडर: अमेरिकी फ़ेडरल रिज़र्व (Federal Reserve) बैठक कैलेंडर · आर्थिक आँकड़ों का कैलेंडर\n- दिसंबर 2025 में ब्रॉडकॉम के नतीजों के बाद शेयर का भाव: Yahoo Finance दैनिक क्लोज़िंग भाव\n\n■ ज़रूरी सूचना\nबड़ी गिरावट = पिछले 252 ट्रेडिंग दिनों के सबसे ऊँचे क्लोज़िंग भाव से 70% से ज़्यादा गिरावट। बड़ा रिबाउंड = उस गिरावट में, तब तक के सबसे निचले क्लोज़िंग भाव से 30% से ज़्यादा चढ़ने वाला दिन। नकली रिबाउंड = जब बाद में वह निचला स्तर क्लोज़िंग भाव पर फिर टूट जाए।\n3 गुना वाले प्रोडक्ट हर दिन तीन गुना चलते हैं, इसलिए इंडेक्स ऊपर-नीचे होकर वहीं लौट आए, तब भी इनका भाव घट सकता है। वीडियो में SOXL के आँकड़े असली क्लोज़िंग भाव हैं, इसलिए यह असर उनमें पहले से शामिल है।\nवीडियो में 'सेमीकंडक्टर इंडेक्स' का मतलब फ़िलाडेल्फ़िया सेमीकंडक्टर इंडेक्स (^SOX) है, जो SOXL जिस इंडेक्स को फ़ॉलो करता है उससे अलग है। मैनेजमेंट फ़ीस, ट्रेडिंग शुल्क, विनिमय दर और टैक्स गणना में शामिल नहीं हैं।\nयह पिछले नौ मामलों पर आधारित है, इसलिए आगे भी ठीक ऐसा ही होगा, इसकी कोई गारंटी नहीं है।\nयह वीडियो निवेश की सलाह नहीं है, और किसी खास शेयर को खरीदने या बेचने की सिफ़ारिश भी नहीं है। निवेश का फ़ैसला और उसकी ज़िम्मेदारी आपकी अपनी है।\n\n#SOXL #अमेरिकीशेयर"
 },
 "id": {
  "title": "SOXL anjlok 90% lalu rebound 40%, bakal anjlok lagi? 3 beda dengan rebound asli",
  "description": "SOXL, yang mengikuti indeks semikonduktor tiga kali lipat setiap hari, anjlok 89,7% dalam 5 bulan, lalu pada 23 November melonjak 39,9% dalam sehari.\nKami menelusuri kejatuhan SOXL dalam 10 tahun terakhir dan sembilan rebound besarnya dengan harga penutupan riil, lalu merangkum apa yang membedakan rebound asli dan palsu, serta saat ini lebih dekat ke yang mana.\n\n■ Bab\n0:00 SOXL rebound 39,9% setelah anjlok\n0:33 2022, masa yang paling mirip\n2:55 Kapan rebound asli terjadi?\n4:07 Pembeda rebound asli dan palsu\n6:07 Sekarang lebih dekat ke yang mana?\n8:22 Bagaimana menyikapinya?\n\n■ Sumber\n- Harga saham, indeks, suku bunga, harga minyak: harga penutupan harian Yahoo Finance (dolar AS · per penutupan pasar AS 27 November 2026)\n- Peristiwa masa lalu (keputusan suku bunga The Fed, rilis inflasi, pembatasan ekspor chip, penundaan tarif): Yahoo Finance · artikel CNN\n- Pendapat ahli: Morgan Stanley (laporan CNBC 9 November 2026) · Goldman Sachs (ringkasan pemberitaan)\n- Jadwal indikator ekonomi dan keputusan suku bunga: jadwal rapat bank sentral AS (Federal Reserve) · kalender indikator ekonomi\n- Harga saham Broadcom setelah laporan kinerja Desember 2025: harga penutupan harian Yahoo Finance\n\n■ Pemberitahuan\nKejatuhan = turun lebih dari 70% dari harga penutupan tertinggi dalam 252 hari bursa sebelumnya. Rebound besar = hari ketika, dalam penurunan itu, harga naik lebih dari 30% dari harga penutupan terendah hingga saat itu. Rebound palsu = jika setelahnya titik terendah itu kembali tertembus berdasarkan harga penutupan.\nProduk 3x bergerak tiga kali lipat setiap hari, sehingga nilainya bisa tergerus meski indeks naik turun lalu kembali ke posisi semula. Angka SOXL dalam video adalah harga penutupan riil, jadi efek ini sudah termasuk.\n\"Indeks semikonduktor\" dalam video adalah Philadelphia Semiconductor Index (^SOX), yang tidak sama dengan indeks yang diikuti SOXL. Biaya pengelolaan, biaya transaksi, kurs, dan pajak tidak dimasukkan dalam perhitungan.\nIni berdasarkan sembilan kasus masa lalu, jadi tidak ada jaminan ke depannya akan sama.\nVideo ini bukan ajakan berinvestasi dan bukan saran untuk membeli atau menjual saham tertentu. Keputusan dan tanggung jawab investasi ada di tangan Anda.\n\n#SOXL #SahamAS"
 },
 "pt": {
  "title": "SOXL -90% e alta de 40% em um dia: pode despencar mais? 3 diferenças da recuperação verdadeira",
  "description": "O SOXL, que replica três vezes a variação diária do índice de semicondutores, despencou 89,7% em 5 meses e, em 23 de novembro, subiu 39,9% em um único dia.\nAcompanhamos as quedas do SOXL nos últimos 10 anos e suas nove grandes recuperações com preços de fechamento reais, e resumimos o que separou as recuperações verdadeiras das falsas e de qual lado estamos mais perto hoje.\n\n■ Capítulos\n0:00 Alta de 39,9% do SOXL após a queda\n0:33 O ano mais parecido: 2022\n2:55 Quando veio a recuperação verdadeira?\n4:07 O que separou a verdadeira da falsa\n6:07 De qual lado estamos mais perto hoje?\n8:22 Como reagir\n\n■ Fontes\n- Ações, índices, juros e petróleo: preços de fechamento diários do Yahoo Finance (em dólares, com base no fechamento do mercado dos EUA em 27 de novembro de 2026)\n- Eventos passados (decisões de juros do Fed, dados de inflação, restrições à exportação de chips, adiamento de tarifas): reportagens do Yahoo Finance e da CNN\n- Opiniões de especialistas: Morgan Stanley (reportagem da CNBC de 9 de novembro de 2026) e Goldman Sachs (resumo de reportagens)\n- Agenda de indicadores econômicos e decisões de juros: calendário de reuniões do Federal Reserve dos EUA e calendário de indicadores econômicos\n- Ação da Broadcom após o balanço de dezembro de 2025: preços de fechamento diários do Yahoo Finance\n\n■ Aviso\nQueda forte = recuo de mais de 70% em relação ao maior fechamento dos 252 pregões anteriores. Grande recuperação = dia em que o fechamento ficou mais de 30% acima do menor fechamento até então nessa queda. Falsa recuperação = caso em que essa mínima foi rompida de novo depois, no fechamento.\nUm produto de 3 vezes se move o triplo todos os dias, então seu valor pode encolher mesmo que o índice suba e desça e termine no mesmo lugar. Os números do SOXL no vídeo são preços de fechamento reais, então esse efeito já está incluído.\nO \"índice de semicondutores\" do vídeo é o Philadelphia Semiconductor Index (^SOX), que não é o mesmo índice que o SOXL replica. Taxas de administração, corretagem, câmbio e impostos não foram incluídos nos cálculos.\nA análise se baseia em nove casos passados, então não há garantia de que o futuro será igual.\nEste vídeo não é recomendação de investimento e não sugere comprar ou vender nenhum ativo específico. A decisão de investir e a responsabilidade são suas.\n\n#SOXL #AçõesAmericanas"
 },
 "es-419": {
  "title": "SOXL cayó 90% y rebotó 40%: ¿se desplomará más? 3 diferencias con un rebote real",
  "description": "SOXL, que sigue al índice de semiconductores al triple cada día, se desplomó un 89.7% en 5 meses y luego, el 23 de noviembre, rebotó un 39.9% en un solo día.\nSeguimos con precios de cierre reales los desplomes de SOXL de los últimos 10 años y sus nueve rebotes grandes, para ver qué separó los rebotes reales de los falsos y a cuál se parece más el de ahora.\n\n■ Capítulos\n0:00 SOXL rebota 39.9% tras el desplome\n0:33 2022, el caso más parecido\n2:55 ¿Cuándo hubo un rebote real?\n4:07 Lo que separó lo real de lo falso\n6:07 ¿A cuál se parece más el de ahora?\n8:22 ¿Cómo actuar?\n\n■ Fuentes\n- Precios, índices, tasas y petróleo: precios de cierre diarios de Yahoo Finance (en dólares · al cierre del mercado de EE. UU. del 27 de noviembre de 2026)\n- Eventos pasados (decisiones de tasas de la Fed, datos de inflación, restricciones a la exportación de chips, pausa de aranceles): Yahoo Finance · artículos de CNN\n- Opiniones de expertos: Morgan Stanley (nota de CNBC del 9 de noviembre de 2026) · Goldman Sachs (resumen de prensa)\n- Calendario de indicadores económicos y decisiones de tasas: calendario de reuniones de la Reserva Federal (Federal Reserve) · calendario de indicadores económicos\n- Precio de la acción de Broadcom tras sus resultados de diciembre de 2025: precios de cierre diarios de Yahoo Finance\n\n■ Aviso\nDesplome = caída de más del 70% desde el cierre más alto de los 252 días hábiles anteriores. Rebote grande = día en que, dentro de esa caída, el precio sube más del 30% sobre el cierre más bajo hasta ese momento. Rebote falso = cuando después se vuelve a romper ese mínimo al cierre.\nLos productos 3x se mueven el triple cada día, así que pueden perder valor aunque el índice suba y baje y termine donde empezó. Las cifras de SOXL del video son precios de cierre reales, así que ya incluyen este efecto.\nEl \"índice de semiconductores\" del video es el índice de semiconductores de Filadelfia (^SOX), que no es el mismo índice que sigue SOXL. No se incluyeron comisiones de gestión, comisiones de operación, tipo de cambio ni impuestos.\nEsto se basa en nueve casos pasados, así que no hay garantía de que el futuro sea igual.\nEste video no es una recomendación de inversión ni significa que debas comprar o vender ninguna acción en particular. Las decisiones de inversión y su responsabilidad son tuyas.\n\n#SOXL #AccionesDeEEUU"
 },
 "ja": {
  "title": "SOXL -90%暴落後に40%反発、それでもまだ暴落する？本物の反発と違う3つの点",
  "description": "半導体指数の値動きを毎日3倍で追うSOXLは、5カ月で89.7%暴落した後、11月23日に一日で39.9%反発しました。\n過去10年のSOXLの暴落と九回の大きな反発を実際の終値でたどり、本物の反発と偽の反発を分けたもの、そして今はどちらに近いのかを整理しました。\n\n■ チャプター\n0:00 SOXL暴落後の39.9%反発\n0:33 今に最も近い2022年\n2:55 本物の反発はいつだったか\n4:07 本物と偽物を分けたもの\n6:07 今はどちらに近いか\n8:22 どう対応するか\n\n■ 出典\n- 株価・指数・金利・原油価格：Yahoo Finance 日次終値（ドル・2026年11月27日 米国市場終値基準）\n- 過去の出来事（FRBの金利決定・物価統計の発表・半導体輸出規制・関税の猶予）：Yahoo Finance・CNNの記事\n- 専門家の見解：モルガン・スタンレー（CNBC 2026年11月9日報道）・ゴールドマン・サックス（報道の要約）\n- 経済指標・金利決定の日程：米連邦準備制度（Federal Reserve）の会合日程・経済指標の日程\n- ブロードコムの2025年12月決算発表後の株価：Yahoo Finance 日次終値\n\n■ お知らせ\n暴落 = 直前252営業日の最高終値から70%を超える下落。大きな反発 = その下落の中で、それまでの最安終値から30%を超えて上がった日。偽の反発 = その後、その安値を終値で再び割ったケースです。\n3倍型の商品は毎日3倍で動くため、指数が上下して元の水準に戻っても、価格が目減りすることがあります。動画のSOXLの数字は実際の終値なので、この効果はすでに含まれています。\n動画内の「半導体指数」はフィラデルフィア半導体指数（^SOX）で、SOXLが連動する指数と同じではありません。運用報酬・売買手数料・為替・税金は計算に含めていません。\n過去九回の事例から見たものなので、今後も必ず同じになるという保証はありません。\nこの動画は投資の勧誘ではなく、特定の銘柄を買う・売るよう勧めるものではありません。投資の判断と責任はご自身にあります。\n\n#SOXL #米国株"
 },
 "de": {
  "title": "SOXL -90 %, dann 40 % Erholung an einem Tag: Weiterer Absturz? 3 Unterschiede zur echten Erholung",
  "description": "SOXL, das den Halbleiterindex täglich dreifach nachbildet, ist in 5 Monaten um 89,7 % abgestürzt und hat sich am 23. November an einem einzigen Tag um 39,9 % erholt.\nWir verfolgen die Abstürze von SOXL in den letzten 10 Jahren und seine neun großen Erholungen mit echten Schlusskursen und fassen zusammen, was echte von falschen Erholungen unterschied und welcher Seite die heutige Lage näher ist.\n\n■ Kapitel\n0:00 SOXL: 39,9 % Erholung nach dem Absturz\n0:33 Am ähnlichsten: das Jahr 2022\n2:55 Wann kam die echte Erholung?\n4:07 Was echt von falsch unterschied\n6:07 Welcher Seite ist die Lage heute näher?\n8:22 Wie reagieren?\n\n■ Quellen\n- Aktienkurse, Indizes, Zinsen und Öl: tägliche Schlusskurse von Yahoo Finance (in US-Dollar, Stand: US-Börsenschluss am 27. November 2026)\n- Frühere Ereignisse (Zinsentscheide der Fed, Inflationsdaten, Exportbeschränkungen für Halbleiter, Zollaufschub): Artikel von Yahoo Finance und CNN\n- Expertenmeinungen: Morgan Stanley (Bericht von CNBC vom 9. November 2026) und Goldman Sachs (Zusammenfassung von Berichten)\n- Termine für Wirtschaftsdaten und Zinsentscheide: Sitzungskalender der US-Notenbank (Federal Reserve) und Kalender der Wirtschaftsdaten\n- Broadcom-Aktie nach den Quartalszahlen im Dezember 2025: tägliche Schlusskurse von Yahoo Finance\n\n■ Hinweise\nAbsturz = ein Rückgang um mehr als 70 % gegenüber dem höchsten Schlusskurs der vorangegangenen 252 Handelstage. Große Erholung = ein Tag, an dem der Schlusskurs mehr als 30 % über dem bis dahin tiefsten Schlusskurs dieses Rückgangs lag. Falsche Erholung = ein Fall, in dem dieses Tief danach auf Schlusskursbasis erneut unterschritten wurde.\nEin Dreifach-Produkt bewegt sich jeden Tag dreimal so stark, daher kann sein Wert sinken, selbst wenn der Index schwankt und am Ende wieder auf demselben Stand ist. Die SOXL-Zahlen im Video sind echte Schlusskurse, dieser Effekt ist also bereits enthalten.\nDer „Halbleiterindex“ im Video ist der Philadelphia Semiconductor Index (^SOX) und nicht derselbe Index, den SOXL nachbildet. Verwaltungsgebühren, Handelskosten, Wechselkurse und Steuern sind in den Berechnungen nicht berücksichtigt.\nDie Auswertung beruht auf neun früheren Fällen, daher gibt es keine Garantie, dass es künftig genauso kommt.\nDieses Video ist keine Anlageberatung und keine Empfehlung, bestimmte Wertpapiere zu kaufen oder zu verkaufen. Anlageentscheidungen und die Verantwortung dafür liegen bei Ihnen.\n\n#SOXL #USAktien"
 },
 "vi": {
  "title": "SOXL lao dốc 90% rồi bật tăng 40%, liệu còn giảm nữa? 3 điểm khác nhịp hồi thật",
  "description": "SOXL, quỹ bám theo chỉ số bán dẫn với mức gấp ba mỗi ngày, đã lao dốc 89,7% trong 5 tháng, rồi ngày 23 tháng 11 bật tăng 39,9% chỉ trong một ngày.\nChúng tôi theo dõi các đợt lao dốc của SOXL trong 10 năm qua và chín nhịp hồi lớn bằng giá đóng cửa thực tế, để tổng kết điều gì phân biệt nhịp hồi thật và giả, và hiện nay gần với bên nào hơn.\n\n■ Chương\n0:00 SOXL bật tăng 39,9% sau đợt lao dốc\n0:33 Năm 2022, giai đoạn giống nhất\n2:55 Nhịp hồi thật là khi nào?\n4:07 Điều phân biệt thật và giả\n6:07 Hiện nay gần với bên nào hơn?\n8:22 Nên ứng phó thế nào?\n\n■ Nguồn\n- Giá cổ phiếu, chỉ số, lãi suất, giá dầu: giá đóng cửa hằng ngày của Yahoo Finance (USD · tính đến lúc đóng cửa thị trường Mỹ ngày 27 tháng 11 năm 2026)\n- Sự kiện trong quá khứ (quyết định lãi suất của Fed, công bố lạm phát, hạn chế xuất khẩu chip bán dẫn, hoãn thuế quan): Yahoo Finance · bài báo CNN\n- Ý kiến chuyên gia: Morgan Stanley (CNBC đưa tin ngày 9 tháng 11 năm 2026) · Goldman Sachs (tóm tắt tin tức)\n- Lịch chỉ số kinh tế và quyết định lãi suất: lịch họp của Cục Dự trữ Liên bang Mỹ (Federal Reserve) · lịch công bố chỉ số kinh tế\n- Giá cổ phiếu Broadcom sau khi công bố kết quả kinh doanh tháng 12 năm 2025: giá đóng cửa hằng ngày của Yahoo Finance\n\n■ Lưu ý\nLao dốc = giảm hơn 70% so với giá đóng cửa cao nhất trong 252 phiên giao dịch trước đó. Nhịp hồi lớn = ngày mà, trong đợt giảm đó, giá tăng hơn 30% so với giá đóng cửa thấp nhất tính đến lúc ấy. Nhịp hồi giả = trường hợp sau đó giá đóng cửa lại phá đáy ấy.\nSản phẩm 3x biến động gấp ba mỗi ngày, nên giá trị có thể bị bào mòn dù chỉ số lên xuống rồi quay về chỗ cũ. Số liệu SOXL trong video là giá đóng cửa thực tế nên đã bao gồm hiệu ứng này.\n\"Chỉ số bán dẫn\" trong video là chỉ số bán dẫn Philadelphia (^SOX), không giống với chỉ số mà SOXL bám theo. Phí quản lý, phí giao dịch, tỷ giá và thuế không được tính vào.\nĐây là kết quả dựa trên chín trường hợp trong quá khứ, nên không có gì bảo đảm tương lai sẽ giống hệt.\nVideo này không phải lời khuyên đầu tư và không có ý khuyên mua hay bán bất kỳ cổ phiếu cụ thể nào. Quyết định đầu tư và trách nhiệm thuộc về bạn.\n\n#SOXL #CổPhiếuMỹ"
 },
 "tr": {
  "title": "SOXL -%90 çöküşten sonra %40 yükseldi, daha da çöker mi? Gerçek toparlanmadan 3 farkı",
  "description": "Yarı iletken endeksini günlük olarak üç kat takip eden SOXL, 5 ayda %89,7 çöktükten sonra 23 Kasım'da tek günde %39,9 yükseldi.\nSOXL'in son 10 yıldaki çöküşlerini ve dokuz büyük toparlanmasını gerçek kapanış fiyatlarıyla izleyerek, gerçek ve sahte toparlanmayı neyin ayırdığını ve şu an hangisine daha yakın olduğunu özetledik.\n\n■ Bölümler\n0:00 SOXL çöküşünün ardından %39,9 toparlanma\n0:33 En çok benzeyen yıl: 2022\n2:55 Gerçek toparlanma ne zamandı?\n4:07 Gerçeği sahteden ayıran şey\n6:07 Şu an hangisine daha yakın?\n8:22 Nasıl hareket etmeli?\n\n■ Kaynaklar\n- Hisse, endeks, faiz ve petrol: Yahoo Finance günlük kapanış fiyatları (dolar · 27 Kasım 2026 ABD piyasa kapanışı itibarıyla)\n- Geçmiş olaylar (Fed faiz kararları, enflasyon verileri, yarı iletken ihracat kısıtlamaları, gümrük vergisi ertelemesi): Yahoo Finance · CNN haberleri\n- Uzman görüşleri: Morgan Stanley (CNBC, 9 Kasım 2026 haberi) · Goldman Sachs (haber özetleri)\n- Ekonomik veri ve faiz kararı takvimi: ABD Federal Rezerv Sistemi (Federal Reserve) toplantı takvimi · ekonomik veri takvimi\n- Broadcom'un Aralık 2025 bilançosu sonrası hisse fiyatı: Yahoo Finance günlük kapanış fiyatları\n\n■ Bilgilendirme\nÇöküş = önceki 252 işlem gününün en yüksek kapanışından %70'ten fazla düşüş. Büyük toparlanma = bu düşüş sırasında, o güne kadarki en düşük kapanıştan %30'dan fazla yükselinen gün. Sahte toparlanma = sonrasında o en düşük seviyenin kapanış bazında yeniden kırıldığı durum.\n3 kat kaldıraçlı ürünler her gün üç kat hareket ettiği için, endeks inip çıkıp aynı yere dönse bile değer kaybedebilir. Videodaki SOXL rakamları gerçek kapanış fiyatları olduğundan bu etki zaten içlerinde.\nVideodaki 'yarı iletken endeksi', Philadelphia Yarı İletken Endeksi'dir (^SOX) ve SOXL'in takip ettiği endeksle aynı değildir. Yönetim ücreti, işlem komisyonu, döviz kuru ve vergiler hesaba katılmadı.\nGeçmişteki dokuz örneğe dayandığı için gelecekte de aynısının olacağının garantisi yoktur.\nBu video yatırım tavsiyesi değildir ve belirli bir hissenin alınması ya da satılması önerisi değildir. Yatırım kararı ve sorumluluğu size aittir.\n\n#SOXL #ABDHisseleri"
 }
}
```

- 원본 `subs/loc_<언어>.json` (하위 에이전트 번역 2026-11-30 · 제목 100자 이하 · 챕터 시각 2번과 같음 · `<`·`>` 없음 · 한글 없음 — 위 JSON 에 옮김).
- 자막(CC) = `subs/soxl-gaejja-bandeung-2026-11-29.<언어>.srt` (대본 `subs/…<언어>.txt` 문장 1:1 — `python3 tools/subs_tool.py check stock soxl-gaejja-bandeung-2026-11-29` 9개 언어 오류 0 · 경고 227 = 읽는 속도만 → `build` = 음성 문장 시각 `tts_narration.json`, subs_tool v1.3.0).

## 7. 업로드 설정

| 항목 | 값 |
|---|---|
| 공개 상태 | 비공개로 올린 뒤 예약 공개 |
| 썸네일 | `thumbnails/thumbnail_4.jpg` (코드 차트 — `calc/thumb_chart.py` v1.11, `package.json` thumb_why) · 1~3 은 json 만 있고 그림 없음 → 실험안은 아직 없음 |
| 자막 | `soxl-gaejja-bandeung-2026-11-29.srt` (오디오 뒤 `align-audio` 로 맞춘 것 — 120문장 = 자막 120) |
| 자막 올리기 | 언어별 — 한국어 SRT + `subs/` 9개 언어 SRT (자막 10개 × 400단위 = 4,000) |
| 카테고리 | 교육 |
| 동영상 언어 | 한국어 |
| 기본 언어 | ko (1번 제목·2번 설명란 = 한국어 · 언어별은 6번) |
| 언어별 썸네일 | `thumbnails/<언어>/thumbnail_4.jpg` 9개 (본안 4 문구 3개만 옮김 — 업로드 도구는 올리지 않음, 스튜디오에서 언어마다) |
| 시청자층 | 아동용 아님 |
| 유료 프로모션 | 없음 |
| 변경되거나 합성된 콘텐츠 | **예** (내레이션이 AI 음성) |
| 화면 경고문 | 5장 앞 3초 화면 (소리 없음 — `card_warn.html` · `package.json` gap_cards · 사용자 지시 2026-11-30 "2번으로 하고 5장으로 넘어가지전 3초간 화면") — '이 영상은 정보 제공을 위한 것이며 투자 권유가 아닙니다. / 투자 판단과 그 결과에 대한 책임은 투자자 본인에게 있습니다.' · 영상 중간 경고문은 없음 · 끼운 뒤 5장 챕터 시각 +3초 |

## 8. 점검

- 설명란 숫자 = 대본·계산 출력에 있는 것만 (89.7% · 39.9% · 252거래일 · 70% · 30% · 아홉 번 — `gaejja_check_2026-11-27.json` · 대본 문장 1·2).
- `research.md` 5번 '설명란에 꼭' 가운데 대본 v42 에 없는 것(한도 5%·지금 절반 2.5%·팔 값 38.50/40.44/42.37달러 예)은 대본 v38~v42 에서 5장이 바뀌어 **넣지 않음** — 대본이 '설명란에 따로'라고 말하는 곳이 없음 (확인: 대본에 '설명란' 낱말 0).
- 업로드 전: 채널 업로드 목록을 읽어 두 번 올리지 않음 · `python3 tools/upload_pack.py check stock soxl-gaejja-bandeung-2026-11-29`.

## 9. 결과 (업로드 후)

- (아직 없음)
