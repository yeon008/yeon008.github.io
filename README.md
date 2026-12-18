# 정연정 포트폴리오 웹사이트 (1차 시안)

화이트 갤러리 톤의 원페이지 포트폴리오. 빌드 도구 없이 정적 호스팅에 그대로 올리면 동작합니다.

## 구성

```
portfolio_site/
├── index.html                    # 전체 페이지 (단일 문서)
├── README.md
└── assets/
    ├── css/style.css             # 스타일 (타이포그래픽·반응형·라이트박스·필터)
    ├── css/pretendard.css        # Pretendard v1.3.9 Variable Dynamic Subset @font-face (로컬 자체 호스팅)
    ├── js/app.js                 # 카테고리 필터 · 라이트박스 · 이동 처리
    ├── fonts/                    # 본문 Pretendard 슬라이스(pretendard/) + 제목용 Noto Serif CJK KR Regular·SemiBold 서브셋(OFL) + 라이선스
    ├── favicon.svg
    ├── og-image.jpg              # 링크 미리보기 썸네일 1200×630 (og:image · twitter:image)
    ├── minhwa/                   # 《이어 그린 마음》 4종 (1200px JPG)
    ├── webtoon/                  # 웹툰 콘티·선화 캐릭터 시트 + 도전만화 2편 표지 썸네일(카드용)
    ├── conti/                    # 《후회는 필요 없습니다》 8화 콘티 26쪽 (1000px JPEG · 세로 스크롤 뷰어용)
    ├── sketch/                   # (주)코스모스튜디오 3D 웹툰 소재 스케치 10장 (미우미우 5 · 비비안 웨스트우드 5)
    ├── designhub/                # 미리캔버스 디자인허브 기여 에셋 6점 (AI로 제작 — 다꾸 소품 PNG 4 · 배경 2)
    ├── publishing/               # 1인 출판사 〈과원(GWAWON)〉 로고 (투명 PNG 900×1200 · 04 출판 탭)
    ├── commission/               # 커미션 흑백 선화/톤 8장 (@carmine_CCC, 크롭 없음)
    ├── ai/                       # 크랙 호스트 4인 + 유튜브 썸네일(@yeon008yeon · @museroom00)
    ├── art/                      # 히어로 대표 이미지(일월오봉도) · 울산큰애기 공모전 장려상 수상작
    ├── craft/                    # 감정선 프로젝트 클래스 샘플 4장
    └── resume/                   # 이력서 PDF (2026.12.18)
```

## 미리보기

```bash
cd work/portfolio_site
python3 -m http.server 8000
# http://localhost:8000/index.html
```

## 배포

폴더 전체를 GitHub Pages · Netlify Drop · Cloudflare Pages 등 정적 호스팅에 올리면 됩니다.
외부 의존성(CDN·폰트 요청) 없이 로컬 파일로만 동작합니다.

## 타이포그래피

- 본문·UI·설명·이력: **Pretendard Variable** v1.3.9 다이나믹 서브셋을 `assets/fonts/pretendard/`에 자체 호스팅(외부 CDN 요청 없음). 로드 실패 시 `-apple-system → Apple SD Gothic Neo → Noto Sans KR → Noto Sans CJK KR → Malgun Gothic` 폴백.
- 대제목(Hero 이름·섹션 H2·그룹 H3·채널 카드 제목): **Noto Serif CJK KR SemiBold**(600, OFL) 서브셋 `PortfolioSerif-SemiBold.woff2`. 폴백 `Noto Serif KR → Noto Serif CJK KR → Nanum Myeongjo → AppleMyungjo → Batang`.
- 본문 기준: 16px / 행간 1.7 / `#1F1F1F`, 보조 설명 `#555555`, 메타 `#6E6E6E`, 포인트 골드 `#8F6B2C`(흰 배경 4.9:1).

## 동작 메모

- 상단 고정 헤더 + 스티키 탭 바 6개: `01 웹툰 · PD / 02 AI 활용 / 03 유튜브 / 04 출판 / 05 민화 · 공예 / 06 이력` — 한 번에 한 탭의 섹션만 표시하고, 첫 로드는 **01 웹툰 · PD** 탭(헤더 메뉴·히어로 버튼도 같은 탭 전환에 연결). 모바일(≤680px)에서는 칩이 3열×2줄 그리드로 놓이고, 헤더+탭바 높이를 JS(`syncStickyOffset`)가 `scroll-padding-top`에 넣어 탭 이동 시 제목이 바 아래로 숨지 않는다
- 탭 칩·히어로 바로가기·링크 카드에 인라인 SVG 라인 아이콘(본문 상단 `<svg class="svg-sprite">`의 `#i-*` 심벌) 사용 — 화이트·아이보리·골드·다크 포인트 톤 유지, 카드 라운딩(12~20px)과 미세한 그림자(elevation)로 앱 감각 추가. 스크롤 시 헤더에 옅은 그림자(`.header.is-stuck`), 탭 전환 시 섹션이 짧게 페이드/슬라이드(`secIn`, reduced-motion 시 해제)
- **히어로 빠른 링크**(`.quicklinks`): 이메일 · YouTube `@yeon008yeon` · `@museroom00` · 크랙(crack.wrtn.ai) · 네이버 도전만화 2편(823699 · 823710) 아이콘 칩
- **외부 링크 위젯 카드**: 01 도전만화 2편(`.extcard` — 표지 썸네일 + 아이콘 배지 + `도전만화에서 보기 ↗`), 02 크랙(`.extcard-wide` — 아이콘 배지 + `크랙 열기 ↗`), 03 유튜브 두 채널(`.linkcard` — 재생 아이콘 배지 + 대표 썸네일 + 구독자/누적 조회 배지 + `채널 보기 ↗` / `대표 영상 ↗`; @museroom00 대표 영상은 페르세포네 OST `Ip2v3MAew2c`)
- **06 이력**: 경력·대외활동 맨 위에 `2026.12 — 메타툰 《불청객의 사정》 5화 작화 계약` 추가(출판사 과원·오드캣미디어는 계속 제외), 사이드바에 `주요 채널 · 링크` 아이콘 링크 블록(이메일 · YouTube 2채널 · 크랙 · 도전만화 2편 · 이력서 PDF)
- `assets/og-image.jpg`(1200×630): 현재 `assets/art/sunmoon.jpg`(좌 흰 달 · 우 붉은 해)로 재생성, 영문 이름을 공식 표기 `JHUNG YEON JHEONG`으로 맞추고 역할 문구를 현재 6탭 기준(`웹툰 PD · 콘티 · AI 콘텐츠 / 유튜브 · 출판 · 민화`)으로 갱신(생성 스크립트 `work/portfolio_build/make_og_image.py`)
- 히어로 eyebrow는 `PORTFOLIO · ARCHIVE 2021 — 2027`(특정 한 해가 아니라 2021~2027 전체 기간 아카이브라는 표기) · 히어로 소개문과 각 탭 `sec-desc`도 2021~2027 흐름으로 연도 표기 · 푸터 `Portfolio Archive · 2021–2027`
- 히어로 아래 별도 INDEX 목차 카드는 탭 바와 중복이라 제거(섹션 영문 표기는 각 섹션 `sec-num`에 유지)
- 《베란다 습관》·《도화를 탐하다》 표기(04 출판 목록) · 01·06 이력에는 출판사 없음
- 작품 이미지 클릭 시 라이트박스(이전·다음, 키보드 ←/→/Esc, 모바일 좌우 스와이프)
- 《후회는 필요 없습니다》 카드의 **콘티 전체 보기 (세로 스크롤)** 버튼: 8화 콘티 26쪽을 간격 0으로 이어 붙인 웹툰형 세로 스크롤 뷰어(확대/원본 크기 전환, 맨 위로, Esc/CLOSE 닫기, 쪽수 표시)
- 코스모스튜디오 소재 스케치 10장(`.mini-grid`): PC 3열·모바일 2열, 4:3 흰 프레임 + `object-fit: contain`으로 도면과 상단 제목이 잘리지 않음
- 01 웹툰: 섹션 머리에 가벼운 실무 요약 한 줄(`.sec-brief`: 도넛피치·메타툰)만 두고, 전체 **실무 요약** 카드는 섹션 하단(코스모스튜디오·아카이브 아래)으로 이동 — 출판사(오드캣미디어·과원)는 04 출판 탭에만 두고 01·06 이력에는 넣지 않음 · 02 AI: 크랙 캐릭터챗·스토리챗 + 미리캔버스 디자인허브 **AI로 제작** 에셋, **확인 지표**는 크랙 대화수 위주 · 03 유튜브: 두 채널 썸네일·채널 링크 + YouTube 스튜디오 확인 지표 · 04 출판: 〈과원〉 로고·출판사 정보 카드 + 오드캣미디어 단행본 출간·유통 목록
- URL 해시로 바로 열기: `#webtoon`, `#ai`, `#youtube`, `#publishing`, `#art`, `#resume` (해당 탭이 열립니다. 해시가 없으면 01 웹툰 · PD)
- Hero 대표 이미지: 《이어 그린 마음》 일월오봉도(`assets/art/sunmoon.jpg`, 좌 흰 달 · 우 붉은 해 정통 배치 교체본 1200×1697) — 같은 그림이 05 민화 · 공예 탭에도 있음
- 01 웹툰 섹션 하단 `개인작 아카이브 (백석대)`: 네이버웹툰 도전만화 《악녀는 사람을 구하면 안 되나요?》(titleId=823699) · 《바다로 가는 길》(titleId=823710) 필 링크 (`target="_blank" rel="noopener"`)
