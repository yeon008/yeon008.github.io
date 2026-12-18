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
    ├── webtoon/                  # 웹툰 콘티·선화 캐릭터 시트 (PDF 보드 크롭)
    ├── conti/                    # 《후회는 필요 없습니다》 8화 콘티 26쪽 (1000px JPEG · 세로 스크롤 뷰어용)
    ├── sketch/                   # (주)코스모스튜디오 3D 웹툰 소재 스케치 10장 (미우미우 5 · 비비안 웨스트우드 5)
    ├── designhub/                # 미리캔버스 디자인허브 기여 에셋 6점 (AI로 제작 — 다꾸 소품 PNG 4 · 배경 2)
    ├── commission/               # 커미션 흑백 선화/톤 8장 (@carmine_CCC, 크롭 없음)
    ├── ai/                       # 크랙 호스트 4인 + 유튜브 썸네일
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

- 상단 고정 헤더 + 스티키 탭 바: `01 웹툰 · PD / 02 AI · 유튜브 / 03 민화 · 공예 / 04 이력` — 한 번에 한 탭의 섹션만 표시하고, 첫 로드는 **01 웹툰 · PD** 탭(헤더 메뉴·히어로 버튼도 같은 탭 전환에 연결)
- 히어로 아래 별도 INDEX 목차 카드는 탭 바와 중복이라 제거(섹션 영문 표기는 각 섹션 `sec-num`에 유지)
- 작품 이미지 클릭 시 라이트박스(이전·다음, 키보드 ←/→/Esc, 모바일 좌우 스와이프)
- 《후회는 필요 없습니다》 카드의 **콘티 전체 보기 (세로 스크롤)** 버튼: 8화 콘티 26쪽을 간격 0으로 이어 붙인 웹툰형 세로 스크롤 뷰어(확대/원본 크기 전환, 맨 위로, Esc/CLOSE 닫기, 쪽수 표시)
- 코스모스튜디오 소재 스케치 10장(`.mini-grid`): PC 3열·모바일 2열, 4:3 흰 프레임 + `object-fit: contain`으로 도면과 상단 제목이 잘리지 않음
- 01 웹툰: 섹션 머리에 가벼운 실무 요약 한 줄(`.sec-brief`: 도넛피치·메타툰·오드캣미디어)만 두고, 전체 **실무 요약** 카드는 섹션 하단(코스모스튜디오·아카이브 아래)으로 이동 · 02 AI: **확인 지표** 박스는 섹션 하단으로 이동(2026-12-18 확인값: 크랙 대화수·유튜브 구독자/유효 시청 시간/누적 조회) · 미리캔버스 디자인허브 **AI로 제작** 에셋 그리드
- URL 해시로 바로 열기: `#webtoon`, `#ai`, `#art`, `#resume` (해당 탭이 열림; 해시가 없으면 01 웹툰 · PD)
- Hero 대표 이미지: 《이어 그린 마음》 일월오봉도(`assets/art/sunmoon.jpg`, 좌 흰 달 · 우 붉은 해 정통 배치 교체본 1200×1697) — 같은 그림이 03 민화 · 공예 탭에도 있음
- 01 웹툰 섹션 하단 `개인작 아카이브 (백석대)`: 네이버웹툰 도전만화 《악녀는 사람을 구하면 안 되나요?》(titleId=823699) · 《바다로 가는 길》(titleId=823710) 필 링크 (`target="_blank" rel="noopener"`)
