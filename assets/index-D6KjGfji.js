(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))h(l);new MutationObserver(l=>{for(const d of l)if(d.type==="childList")for(const b of d.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&h(b)}).observe(document,{childList:!0,subtree:!0});function n(l){const d={};return l.integrity&&(d.integrity=l.integrity),l.referrerPolicy&&(d.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?d.credentials="include":l.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function h(l){if(l.ep)return;l.ep=!0;const d=n(l);fetch(l.href,d)}})();const u={gameTitle:"아이실드 21 : 택티컬 풋볼 매니저",shortTitle:"아이실드 21",heroHeadline:"0.1초를 꺾는 광속의 필드.",heroDescription:"신규 🏆 토너먼트 모드(4개 컵·8/16강 대진표·이변 트로피) · 전 42팀 누구나 우승 도전하는 ⚖️ 공정 밸런스(11v11 대등 정규화) & 언더독 투혼 · 네이티브 4K 3D HD-2D 7대 구장 · 완전 무계정 WebRTC P2P 온라인 1:1 PvP · Madden NFL급 패스·수비 디테일 · 15챕터 만화 스토리(★45) · 42팀 871명 감독 커리어를 한 번에 담았습니다.",latestVersion:"v0.7.2",dmgDirectUrl:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.2/Eyeshield21-TacticalManager-0.7.2-arm64.dmg",dmgFilename:"Eyeshield21-TacticalManager-0.7.2-arm64.dmg",winSetupUrl:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.2/Eyeshield21-TacticalManager-Setup-0.7.2-x64.exe",winSetupFilename:"Eyeshield21-TacticalManager-Setup-0.7.2-x64.exe",apkDirectUrl:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.2/Eyeshield21-TacticalManager-0.7.2-android.apk",apkFilename:"Eyeshield21-TacticalManager-0.7.2-android.apk",gatekeeperCmd:'xattr -cr "/Applications/EYESHIELD 21.app"',legalNotice:"© Riichiro Inagaki, Yusuke Murata / SHUEISHA, TV TOKYO, NAS, GALLOP"},xe=[{id:"tournament-underdog-v072",pillLabel:"NEW v0.7.2 · 토너먼트 & 공정 밸런스",pillTone:"gold",title:"🏆 4대 컵 토너먼트 & 42팀 누구나 우승하는 공정 밸런스",description:"봄 도쿄 8강·관동 챔피언십 8강·크리스마스 볼 16강·전 42팀 오픈 그랑프리 16강 시각 브래킷 대진표와 트로피 히스토리를 신설했습니다. ⚖️ 공정 밸런스 ON 시 전 42팀의 11v11 유닛 평균을 대등하게 정규화(약팀 승률 0%→50%)하고, 원작 서열 모드에서도 약팀 유저에게 「🔥 언더독 투혼」 실력 보상과 다이너스티 1.65× 유스 성장을 부여합니다."},{id:"online-pvp-webrtc",pillLabel:"NEW · 무계정 온라인 1:1 PvP",pillTone:"crimson",title:"가입·서버 0원 WebRTC P2P 실시간 대전",description:"방 코드(ES21-XXXX)와 1클릭 초대 링크(?room=XXXX)로 웹·Win·Mac·Android 어디서나 즉시 친구와 대결하고, 서버리스 빠른 대전으로 자동 매칭도 가능합니다. 블라인드 작전 선택, 수비 라우트 완전 비공개, S/A/B 티어 & ⚖️ 공정 밸런스, 15초 재접속 유예 및 상호 리매치를 지원합니다."},{id:"real-ball-physics-v061",pillLabel:"NEW v0.6.1 · 리얼 볼 물리",pillTone:"gold",title:"온사이드 땅 맞추기 · 바운드 루즈볼 & 공중 팁볼 추격",description:"킥오프·온사이드 시 차징 전부터 3D 땅 위 조준선과 10야드 의무선이 상시 표시되어, 파워·방향(±195px)으로 원하는 빈 땅을 노려 불규칙 바운드 쟁탈전을 유도합니다. AI 킥오프/펀트도 넓은 랜덤 구역에 떨어져 직접 주우러 뛰어가며, 손끝 스친 패스는 공중 팁볼(TIP DROP)로 솟아오릅니다."},{id:"hd2d-4k-collisions",pillLabel:"NEW · 4K 3D HD-2D & 물리 충돌",pillTone:"crimson",title:"네이티브 4K 7대 구장 · 3D 비/눈 날씨 & 4대 충돌 모션",description:"Three.js 4K PBR 7대 구장 디오라마(데이몬 교정 황금 길·도쿄 돔·오죠 백색성채 등)와 우천·설원 컨트롤 핸디캡, 강태클 포물선 넉백 텀블링·태클 런지 표면별 스프레이·OL vs DL 숄더 클래시·YAC 몸싸움 씨름 모션을 4K로 구현하며 클래식 2D 전환도 즉시 지원합니다."},{id:"sakuga-cutin-112",pillLabel:"사쿠가 연출 · 112종 완비",pillTone:"gold",title:"정발 리마스터 대사 & 0.1초 광속 카운터",description:"대원씨아이 정발 단행본 명대사로 112종 필살기 컷인을 전면 리마스터했습니다. 라이벌 돌파 시 발동하는 0.1초 광속 방향 카운터, 히라라·쿠마부쿠로 실시간 중계석, 하프타임 라커룸 작전 미팅과 함께 6성향 전술 이해도 AI가 살아 숨 쉬는 경기를 만듭니다."},{id:"canon-story-dynasty",pillLabel:"스토리 ★45 · 감독 커리어",pillTone:"default",title:"1~37권 15챕터 만화 스토리 & 42팀 871명 다이너스티",description:"봄 대회 코이가하마전부터 관동대회·크리스마스 볼·유스 월드컵까지 15챕터 만화 스토리와, 졸업·신입 스카우트·히루마 협박 수첩 영입·1:1 비기 전수·커스텀 올스타 팀 3슬롯을 지원하는 42팀 871명 풀 다이너스티를 즐길 수 있습니다."},{id:"hybrid-soundtrack",pillLabel:"오디오 · 원작 25곡 오프라인 내장",pillTone:"crimson",title:"무보컬 원작 BGM 16곡 자동 전환 & 엔드게임 5대 모드",description:"팀·상황별 자동 크로스페이드되는 원작 사운드트랙 25곡을 오프라인 내장했습니다. S/A/B 랭크 클러치 12선, 2,000km 데스마치 서바이벌, 일일 전술 챌린지, 112종 도감 & 30종 업적, 기기 간 세이브 파일/코드 연동까지 완벽 지원합니다."}],F=[{id:"trailer-v061-1080p",title:"v0.6.1 공식 4K HD-2D · 온라인 1:1 PvP 대표 트레일러 (16:9 풀HD)",subtitle:"4K 3D HD-2D 황금 길 · 온사이드 킥 파워/방향 땅 맞추기 & 루즈볼 추격 · 오죠 우천 팁볼 · 도쿄 돔 설원전 · 무계정 WebRTC 온라인 1:1 실플레이",duration:"00:27",aspect:"16/9",tag:"NEW v0.6.1",localSrc:"./media/trailer_v061_1080p.mp4",poster:"./media/poster_v061_trailer.jpg",publishedAt:"2026. 12. 14."},{id:"shorts-v061-9x16",title:"v0.6.1 핵심 업그레이드 세로 쇼츠 프리뷰 (9:16)",subtitle:"4K 3D HD-2D 구장 대격변, 온사이드 10야드선 땅 맞추기, 공중 팁볼 추격 & 가입 0원 온라인 1:1 PvP를 22초 세로 영상으로 압축!",duration:"00:22",aspect:"9/16",tag:"NEW 쇼츠",localSrc:"./media/shorts_v061_9x16.mp4",poster:"./media/poster_v061_shorts.jpg",publishedAt:"2026. 12. 14."},{id:"trailer-1080p",title:"[클래식] 초기 대표 트레일러 (16:9 풀HD · YouTube)",subtitle:"초직관 5키(Q·E·A·S·D) 11 vs 11 실플레이 · 정발 112종 컷인 · 1~37권 전면 개편 스토리 15챕터 & 크리스마스 볼 터치다운",duration:"00:31",aspect:"16/9",tag:"클래식 영상",localSrc:"./media/trailer_31s_1080p.mp4",youtubeId:"pjWFmug5nX4",poster:"./media/poster_opening.jpg",publishedAt:"2026. 11. 27."},{id:"shorts-01-controls",title:"쇼츠 01 · 초직관 5키(Q·E·A·S·D) 조작 & 실전 룰 가이드",subtitle:"방향키 이동 · E 전력질주 · Q 전환 · A+방향키 필살기 · S/W 패스 · 4번 안에 10야드 & 터치다운 해설",duration:"00:23",aspect:"9/16",tag:"조작 가이드",localSrc:"./media/shorts_01_controls.mp4",youtubeId:"tlSvGGNCX68",poster:"./media/poster_shorts_01.jpg",publishedAt:"2026. 11. 27."},{id:"shorts-02-specials",title:"쇼츠 02 · 대원씨아이 정발 고증 필살기 한글 컷인 112종",subtitle:"데빌 배트 고스트 · 데빌 레이저 불릿 · 트라이던트 태클 · 극한의 임펄스 · 데빌 4 디멘션 & 도감 수집 해설",duration:"00:25",aspect:"9/16",tag:"필살기 도감",localSrc:"./media/shorts_02_specials.mp4",youtubeId:"HlBl9BNSO1M",poster:"./media/poster_shorts_02.jpg",publishedAt:"2026. 11. 27."},{id:"shorts-03-story-manager",title:"쇼츠 03 · 정발 1~37권 전면 개편 스토리 15챕터 & 42팀 감독 커리어",subtitle:"네모칸 리터칭 만화 컷 & 히루마 코칭, 2,000km 데스마치, 42팀 871명 로스터·멘토링·다이너스티 해설",duration:"00:23",aspect:"9/16",tag:"스토리·감독",localSrc:"./media/shorts_03_story_manager.mp4",youtubeId:"2XPdru2YZPI",poster:"./media/poster_shorts_03.jpg",publishedAt:"2026. 11. 27."}],be=[{id:"windows-exe",platformKey:"windows",platformLabel:"Windows EXE",badge:"WINDOWS 64-BIT",title:"Windows 설치형 · 포터블 (.exe)",version:"v0.7.2",sizeText:"Setup 175 MB · Portable 162 MB",summary:"v0.7.2 신규 🏆 토너먼트 모드(4개 컵·8/16강 대진표·트로피) & 전 42팀 약팀 우승 ⚖️ 공정 밸런스·언더독 투혼(471/471 테스트 통과) + Madden NFL급 패스·수비 + 온라인 1:1 PvP + 4K HD-2D 7대 구장이 담긴 Windows PC용 실행 파일 2종입니다.",image:"./media/shot_gameplay.jpg",actionLabel:"설치형 받기",actionHref:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.2/Eyeshield21-TacticalManager-Setup-0.7.2-x64.exe",downloadFilename:"Eyeshield21-TacticalManager-Setup-0.7.2-x64.exe",secondaryAction:{label:"포터블 받기",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.2/Eyeshield21-TacticalManager-Portable-0.7.2-x64.exe",downloadFilename:"Eyeshield21-TacticalManager-Portable-0.7.2-x64.exe"},external:!1,requirement:"Windows 10 / 11 (x64)"},{id:"macos-dmg",platformKey:"macos",platformLabel:"macOS DMG",badge:"MACOS APPLE SILICON",title:"macOS 설치용 앱 (DMG)",version:"v0.7.2",sizeText:"176 MB",summary:"v0.7.2 🏆 토너먼트 모드(4개 컵·8/16강 브래킷) & 전 42팀 ⚖️ 공정 밸런스·언더독 투혼 + Madden급 패스 미터·3종 캐치·4단 수비 셸 위장 + 네이티브 4K HD-2D 7대 구장이 완비된 macOS(M1~M4) 전용 패키지입니다.",image:"./media/shot_onside_aim.jpg",actionLabel:"DMG 받기",actionHref:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.2/Eyeshield21-TacticalManager-0.7.2-arm64.dmg",downloadFilename:"Eyeshield21-TacticalManager-0.7.2-arm64.dmg",external:!1,requirement:"macOS 12+ (Apple Silicon)"},{id:"android-apk",platformKey:"android",platformLabel:"Android APK",badge:"ANDROID MOBILE",title:"Android 모바일 앱 (.apk)",version:"v0.7.2",sizeText:"62 MB",summary:"v0.7.2 모바일 반응형 🏆 토너먼트 대진표 · 42팀 ⚖️ 공정 밸런스 & 언더독 투혼 · 공중 3종 캐치 전용 버튼 + 온라인 1:1 PvP + 4K HD-2D 7대 구장 및 원작 25곡 OST가 내장된 서명 APK(versionCode 58)입니다.",image:"./media/shot_pvp_online.jpg",actionLabel:"APK 받기",actionHref:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.2/Eyeshield21-TacticalManager-0.7.2-android.apk",downloadFilename:"Eyeshield21-TacticalManager-0.7.2-android.apk",external:!1,requirement:"Android 7.0+ (서명 APK)"},{id:"web-build",platformKey:"web",platformLabel:"Web 브라우저",badge:"WEB PREVIEW",title:"웹 브라우저 실시간 플레이",version:"v0.7.2",sizeText:"즉시 실행 (토너먼트 · 온라인 1:1 · 세이브 연동)",summary:"원하는 42개 팀 중 아무 팀으로 토너먼트 우승 도전 & ⚖️ 공정 밸런스! v0.7.2 토너먼트 모드·언더독 투혼·온라인 1:1 PvP·4K HD-2D 7대 구장 최신 빌드를 설치 없이 바로 플레이하세요.",image:"./media/shot_td.jpg",actionLabel:"웹으로 실행",actionHref:"./play/",external:!0,requirement:"Chrome · Safari · Edge · 모바일 지원"}],q=[{id:"tournament-champion-v072",title:"v0.7.2 신규 🏆 토너먼트 모드 — 4대 컵 시각 브래킷 & 언더독 우승",caption:"42개 전 학교 + 커스텀 올스타로 8강·16강 브래킷 우승 도전! 이변(🔥 UPSET!) 감지, ⚖️ 공정 밸런스, 트로피 히스토리 완비",image:"./media/shot_tournament_v072.jpg"},{id:"underdog-live-v072",title:"v0.7.2 약팀 「🔥 언더독 투혼」 실전 경기 (하시라타니 vs 테이코쿠)",caption:"OVR 열세 팀으로 강호에 맞설 때 퍼펙트 패스·히트스틱 성공 시 게이지·모멘텀 자이언트 킬러 보너스와 트렌치 투혼 발동",image:"./media/shot_underdog_v072.jpg"},{id:"onside-aim-v061",title:"v0.6.1 온사이드 킥 파워·방향 땅 맞추기 (4K 데이몬 노을)",caption:"10야드 의무선(10YD LINE)과 11~14YD 황금 지점을 보며 ↑↓ 방향·파워로 원하는 사이드라인 빈 땅을 때려 루즈볼 쟁탈전을 유도",image:"./media/shot_onside_aim.jpg"},{id:"online-pvp-v060",title:"완전 무계정 WebRTC P2P 실시간 온라인 1:1 PvP 로비",caption:"회원가입·서버 없이 방 코드(ES21-XXXX) & 1클릭 링크 초대, 서버리스 빠른 대전, S/A/B 팀 티어 & ⚖️ 공정 밸런스 지원",image:"./media/shot_pvp_online.jpg"},{id:"hd2d-golden-path",title:"네이티브 4K 3D HD-2D 데이몬 교정 & 황금 길 발광 패스 루트",caption:"4096×2048 PBR 잔디·3D GPU 벡터 야드라인·GLSL 샤프 픽셀 셰이더와 볼류메트릭 노을 갓레이가 어우러진 4K 필드",image:"./media/shot_gameplay.jpg"},{id:"rain-tipped-v061",title:"오죠 성채 3D 폭우 & 공중 팁볼(TIP DROP) 다이빙 추격",caption:"빗길 컨트롤 핸디캡과 함께 손끝에 맞고 공중으로 솟은 팁볼을 땅에 닿기 전 전력질주로 낚아채는 긴박한 수비·공격 공방",image:"./media/shot_collision_rain.jpg"},{id:"snow-kickoff-v061",title:"도쿄 돔 크리스마스 볼 3D 설원 & 사전 3D 킥오프 조준선",caption:"1,280개 다중 심도 3D 눈송이와 사이드라인 적설 위에서 차징 전부터 땅 위 조준선으로 좌·우 풀코너를 노리는 4K 킥오프",image:"./media/shot_td.jpg"},{id:"cutin-d4d",title:"성야의 오의 · 데빌 4 디멘션 (112종 사쿠가 한글 컷인)",caption:"원작 정발판 호흡 그대로 다듬은 112종 필살기 대사와 만화 집중선·번개 레일 사쿠가 컷인 연출",image:"./media/shot_cutin_d4d.jpg"}],V=[{version:"v0.7.2",date:"2026. 12. 20.",isLatest:!0,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 175 MB / DMG 176 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.2/Eyeshield21-TacticalManager-0.7.2-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.7.2-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.2/Eyeshield21-TacticalManager-Setup-0.7.2-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.7.2-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.2/Eyeshield21-TacticalManager-Portable-0.7.2-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.7.2-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.2/Eyeshield21-TacticalManager-0.7.2-android.apk",filename:"Eyeshield21-TacticalManager-0.7.2-android.apk"}],highlights:["신규 「🏆 토너먼트 모드」 전면 신설 (TournamentEngine.ts · TournamentView.ts): 봄 도쿄대회 8강 · 관동대회 챔피언십 8강 · 크리스마스 볼 전국 16강 · 전 42팀 오픈 그랑프리 16강 4대 컵, 42개 학교 + 커스텀 올스타 3슬롯 출전, 시드 배정/완전 랜덤 추첨, 시각 브래킷 대진표(YOU/NEXT/🔥 UPSET!/OT), AI 라운드 자동 시뮬, 우승 트로피 히스토리 및 SaveManager 중도 세이브 체크포인트 완벽 연동","전 42팀 누구나 우승하는 「⚖️ 공정 밸런스」 11v11 유닛 정규화 (MatchEngine.ts · Physics.ts): 공정 밸런스 ON 시 양 팀 11인 공격·수비 유닛 평균(OVR 82 · 40야드 4.68s · 벤치 110kg · 체중 88kg · 신장 179cm · 티어·게이지·필살기 비용)을 팀 내부 에이스 서열과 포지션 개성은 유지한 채 대등하게 정규화 — 24경기 약팀 vs 강팀 실측 결과 승률 0.0%(-61.1점) → 50.0%(+1.2점, 평균 23.0 vs 21.8점) 달성","원작 서열 모드에서도 즐거운 「🔥 언더독 투혼 (Giant-Killer Momentum)」 & 다이너스티 약팀 육성 보너스: 원작 서열·신체 고증·티어 C/D 상한을 100% 유지하면서 약팀 하한선을 런타임 소프트 보정하고, 유저가 전력 열세(OVR -4 이상) 팀으로 퍼펙트 패스·히트스틱 성공 시 게이지·드라이브 모멘텀·트렌치 투혼 보상 지급(관전 AI는 0), 다이너스티 약팀 유스 성장 배수 1.65×/1.35× 적용","빠른 풀게임 · 온라인 1:1 PvP 공정 밸런스 연동 & 풀 QA 완료: 빠른 풀게임에도 ⚖️ 공정 밸런스 토글 추가, 36개 테스트 파일 471/471 유닛 테스트 100% 통과, 데스크톱 1280×800 및 모바일 390×844 Metal GPU 실기 검증 콘솔 오류 0건"]},{version:"v0.7.1",date:"2026. 12. 20.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 175 MB / DMG 176 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.1/Eyeshield21-TacticalManager-0.7.1-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.7.1-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.1/Eyeshield21-TacticalManager-Setup-0.7.1-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.7.1-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.1/Eyeshield21-TacticalManager-Portable-0.7.1-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.7.1-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.1/Eyeshield21-TacticalManager-0.7.1-android.apk",filename:"Eyeshield21-TacticalManager-0.7.1-android.apk"}],highlights:["심층 실기 16건 버그(P0 3건 · P1 8건 · P2 5건) 전량 해결: 온라인 PvP 프리 스냅 호스트 작전/타겟 비공개 마스킹, 패스 미터 퍼펙트 스윗스팟 확대(전 QB 160~210ms)·불릿 물리 역전 해소, [S] 점프캐치 공중 클래시 부활 & [E] 스프린트 오발 차단","모바일·2P·온라인 UX 및 조작감 대폭 개선: 모바일 390×844 전용 공중 3종 캐치 버튼(점프/안전/RAC) 신설, 패스 리드 시 QB 풋워크 고정 & 0.14초 리드 버퍼, 온라인 게스트 공격 타겟 HUD 정상화, 패스 미터·캐치 배지 네임플레이트 겹침 제거 & 조작 가이드 모달 최신화","Wear & Tear · 4단 수비 셸 위장 정교화: Wear & Tear 체크포인트 세이브/로드 복원 및 Q4 누적 곡선 현실화(경기당 평균 0.7 WORN / 0.5 HEAVY), 수비 셸 4단 순환(기본→커버2→프레스→블리츠) & 하드 카운트 파훼 연동","관전(SPECTATOR) AI 완전 대칭화 & 42팀 원작 승률 밸런스 보정: 홈/원정 비대칭 작전 호출·적응 페널티 제거(득점 편차 -5.1점→-0.5점), 팀 재팬·테이코쿠·오죠·데이몬·하쿠슈·반도 원작 서열 정교화 · 464/464 테스트 통과 · 콘솔 오류 0건"]},{version:"v0.7.0",date:"2026. 12. 19.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 175 MB / DMG 176 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.0/Eyeshield21-TacticalManager-0.7.0-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.7.0-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.0/Eyeshield21-TacticalManager-Setup-0.7.0-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.7.0-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.0/Eyeshield21-TacticalManager-Portable-0.7.0-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.7.0-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.7.0/Eyeshield21-TacticalManager-0.7.0-android.apk",filename:"Eyeshield21-TacticalManager-0.7.0-android.apk"}],highlights:["Madden NFL 26/27 급 4구간 리뱀프드 패스 미터 & 구종 물리 분화 (PassingHud.ts · Physics.ts): Cyan(로브/터치) → Blue/Gold(스윗스팟 0.74× 정밀) → Yellow(과충전 +35% 오차) → Red(압박 확대 오버스로우!!), BULLET 강속구 드롭/단신 QB 시야 쳐내기 vs LOB 언더니스 돌파·50/50 점프볼 이점 구현","크로스바디·백풋 방향 각도 물리 & 프리폼 리드 패스(Pass Leading): QB 이동 방향과 목표 각도 내적에 따라 정방향/크로스바디/백풋(-12% 탄속 + 산포 페널티) 차등 적용(원작 QB DNA 반영), 패스 시 방향키로 최대 ±22px 빈 공간 리드 & 백숄더 패스 가능","공중 3종 캐치 컨트롤 ([E] RAC · [D] 안전포구 · [S] 점프캐치): 공중 비행 중 [E] 질주 가속(+18%), [D] 드롭/쳐내기 -48% & 사이드라인 토탭 안전 포구, [S] 하이포인트 점프 경합(+15)을 직관적으로 선택","수비 방향 스위치 스틱 · 프리-스냅 커버리지 셸 위장([F]) · BOOM Tech 히트스틱 스윗스팟 & Wear & Tear 누적 피로: 457/457 테스트 통과 · 20경기 실측 합산 49.9점 · 패스 성공률 60.75% · 인터셉트율 9.35% · WebGL 경고 0건"]},{version:"v0.6.3",date:"2026. 12. 18.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 175 MB / DMG 176 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.3/Eyeshield21-TacticalManager-0.6.3-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.6.3-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.3/Eyeshield21-TacticalManager-Setup-0.6.3-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.6.3-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.3/Eyeshield21-TacticalManager-Portable-0.6.3-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.6.3-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.3/Eyeshield21-TacticalManager-0.6.3-android.apk",filename:"Eyeshield21-TacticalManager-0.6.3-android.apk"}],highlights:["실전 둔탁 충돌 사운드 4종 리마스터 & 신설 (sfx_body_bump.mp3 + sfx_trench_hit/tackle/tackle_heavy): 45~350Hz 흉부·어깨 패드 저역/중저역(85~91%) + WebAudio WaveShaper 소프트 새추레이션 + 체중·속도별 실시간 피치 변조 + 태클 순간 BGM 압박 덕킹 & 온라인 1:1 게스트 동기화","태클·색 결정적 순간 PLAY_OVER 히트스톱(45~95ms) 정상 작동: 기존 PLAY_OVER 전환 틱에서 스킵되던 임팩트 멈춤을 복원해, 경기 타이머 지연 없이 두 선수가 접촉 순간 3~6프레임 꽉 맞붙어 짓눌린 뒤 밀려나는 묵직한 타격감 구현","체중·속도 기반 비탄성 물리 몸싸움 반동 (resolveEntitySeparation): 달리다 헤비급 라인맨·수비수와 충돌 시 체중 반비례 감속·어깨 마찰·직립 스쿼시/틸트 반동·둔탁한 패드 접촉음 및 유저 충돌 전용 카메라 킥·진동 발생 (BROKEN TACKLE 돌파음도 중량 패드음으로 교체)","저중심 짓눌림 넉백 & 저주파 카메라 바디 펀치: 붕 뜨는 낙법 대신 낮은 포물선·강한 잔디 슬라이드·지면 2차 충돌 카메라 쿵(impactKickY) 적용, 뷰포트 순간 내향 압축(scale 0.992) & 컨트롤러 저주파 중량 모터 진동 강화 · 442/442 테스트 & WebGL 경고 0건 통과"]},{version:"v0.6.2",date:"2026. 12. 18.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 175 MB / DMG 176 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.2/Eyeshield21-TacticalManager-0.6.2-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.6.2-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.2/Eyeshield21-TacticalManager-Setup-0.6.2-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.6.2-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.2/Eyeshield21-TacticalManager-Portable-0.6.2-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.6.2-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.2/Eyeshield21-TacticalManager-0.6.2-android.apk",filename:"Eyeshield21-TacticalManager-0.6.2-android.apk"}],highlights:["P0 치명적 승패·온라인 재접속 버그 완전 해결: 단일 권위 판정(MatchOutcome) 도입으로 스토리·일반전 패배 시 승리 호외/에필로그/다음 장 오열림 제거, 온라인 9초 통신 단절 후 재연결 복구 및 유예 만료 시 양측 동시 기권승 방지(명시 기권 외 공통 무효 처리)","리얼 미식축구 밸런스 대격변 (20경기 텔레메트리 실측): 평균 합산 점수 183.95점 → 61.90점(약 31:31), 경기당 컷인 98.4회 → 21.35회, 딥킥 리턴 TD 37.7% → 5.83%, 킥오프 포구 전 루즈볼 0.24% → 14.72%, 크라이스트 크로스 반복률 64.8% → 14.8%, 자연 펀트 5회 → 26회로 3다운·펀트 전략전 부활","온사이드 실전 경합(0/252 → 58/180 · 32.2%) & 온라인 공정성/입력 완비: READY부터 실제 핸즈팀 포메이션 배치(순간이동 제거), 킥오프 포구 직후 0.28초 백토스 잠금(오발 12/12 → 0/60), 호스트·게스트 동일 작전표, 블라인드 평문 격리, 공정 룰 변경 시 READY 초기화, 챌린지 1P 전용 안내","완성도 폴리싱 6건 & 439/439 테스트 통과: Classic 2D ↔ 3D HD-2D 10회 전환 WebGL 경고 0건, 1280px 음소거 버튼 노출 & 모바일 390px 필살기 비용 2줄 래핑(잘림 0px), 1장 튜토리얼·15장 단독 승리·일일 날씨·게스트 하프타임 대사·패스 방해 야드 정수 반올림 완비"]},{version:"v0.6.1",date:"2026. 12. 14.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 175 MB / DMG 176 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.1/Eyeshield21-TacticalManager-0.6.1-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.6.1-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.1/Eyeshield21-TacticalManager-Setup-0.6.1-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.6.1-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.1/Eyeshield21-TacticalManager-Portable-0.6.1-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.6.1-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.1/Eyeshield21-TacticalManager-0.6.1-android.apk",filename:"Eyeshield21-TacticalManager-0.6.1-android.apk"}],highlights:['유저 킥오프 & 온사이드 킥 정밀 "땅 맞추기" 완성: 온사이드 선택 시 자동 발사 대신 조준(READY) 진입, 차징 전부터 3D/2D 땅 위 조준선·10야드 의무선(10YD LINE)·11~14YD 황금 지점 상시 표시, ±195px 풀 폭 방향 조준 + 10야드 미달 ILLEGAL TOUCHING 고증 규칙 반영',"AI 킥오프·펀트 넓은 랜덤 낙하 & 바닥 바운드 루즈볼 직접 줍기: AI 킥오프가 유저 정면으로 직송되던 문제를 해소하고 ±175px 좌우 코너·스퀴브 바운드 확대, AI 펀트도 좌우 랜덤 코너 + 미포구 시 라이브 바운드 펀트(리턴 회수 vs PUNT DOWNED vs 터치백) 구현","패스 바닥 낙하(INCOMPLETE) 현실화 & 공중 팁볼(TIPPED BALL!) 추격: 빗나간 패스의 100% 자동 인터셉트 완화 및 지면 스킵 바운드 추가, 손끝 맞고 튕긴 패스가 0.62~0.84초 공중으로 솟아 TIP DROP 지점에서 다이빙 낚아채기 가능한 팁볼 물리 도입","Codex 6.3 Astra (Medium) 2차 전체 전수 감사·수정: 온라인 킥오프 READY 15초 자동 발사(P0 소프트락 해결), 게스트 각도 보간·스냅샷 검증, 펀트·세이프티·체크포인트·로컬 2P·AI 투구 합법성·오디오/세이브 검증 전면 보강 (32/32 스위트 · 412/412 테스트 통과)"]},{version:"v0.6.0",date:"2026. 12. 14.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 175 MB / DMG 176 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.0/Eyeshield21-TacticalManager-0.6.0-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.6.0-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.0/Eyeshield21-TacticalManager-Setup-0.6.0-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.6.0-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.0/Eyeshield21-TacticalManager-Portable-0.6.0-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.6.0-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.6.0/Eyeshield21-TacticalManager-0.6.0-android.apk",filename:"Eyeshield21-TacticalManager-0.6.0-android.apk"}],highlights:["완전 무계정 WebRTC P2P 실시간 온라인 1:1 PvP 출시: 회원가입·별도 서버·유지비 없이 방 코드(ES21-XXXX) & 1클릭 초대 링크(?room=XXXX) 친구 대전과 서버리스 빠른 대전(Quick Match)을 웹·PC·모바일 크로스플레이로 지원","블라인드 작전 선택(15초 샷클록) & 수비 화면 공격 라우트 완전 은닉 + ⚖️ 공정 PvP 밸런스(S/A/B 팀 티어 배지 · 필살기 소모량/쿨타임 평준화) + 30Hz 권위 스냅샷 & 60fps 게스트 보간 · 18종 SFX 동기화","호스트·게스트 전 페이즈 100% 대칭 조작(코인토스·킥오프·프리-스냅·25초 플레이클록·YAC 몸싸움·0.1초 카운터·하프타임·리매치·15초 재접속 유예) 및 Codex 6.3 Medium 전수 감사(P0 9건·P1 15건 해결, 359/359 테스트 통과 · 실제 Nostr WebRTC 2창 4K GPU 검증)"]},{version:"v0.5.3",date:"2026. 12. 14.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 174 MB / DMG 176 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.3/Eyeshield21-TacticalManager-0.5.3-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.5.3-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.3/Eyeshield21-TacticalManager-Setup-0.5.3-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.5.3-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.3/Eyeshield21-TacticalManager-Portable-0.5.3-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.5.3-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.3/Eyeshield21-TacticalManager-0.5.3-android.apk",filename:"Eyeshield21-TacticalManager-0.5.3-android.apk"}],highlights:["4대 미식축구 물리 충돌 모션 전면 구현: 강태클·히트스틱·색·팬케이크·불러시·필살기 피격 시 공중 포물선 넉백·바운스·텀블링 회전 + 태클러 돌진 런지 기울기 & 슬라이딩 팔로스루","구장·날씨별 표면 슬라이딩 스프레이(TURF_SPRAY): 데이몬/텍사스 흙먼지 · 돔/구장 잔디 파편 · 우천 물보라 · 설원 눈보라가 방향성 있게 분출되며 빗길/눈길에서는 더 길게 미끄러짐","라인맨(OL vs DL) 정면 숄더 클래시(낮은 패드 반동 + 헬멧 스파크 + 흙먼지) & YAC 몸싸움(DRAG) 역위상 씨름 진동·힘겨루기 기울기 구현 + Codex 6.3 Medium 감사 8건 반영(347/347 테스트 통과)"]},{version:"v0.5.2",date:"2026. 12. 14.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 174 MB / DMG 176 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.2/Eyeshield21-TacticalManager-0.5.2-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.5.2-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.2/Eyeshield21-TacticalManager-Setup-0.5.2-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.5.2-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.2/Eyeshield21-TacticalManager-Portable-0.5.2-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.5.2-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.2/Eyeshield21-TacticalManager-0.5.2-android.apk",filename:"Eyeshield21-TacticalManager-0.5.2-android.apk"}],highlights:["네이티브 4K UHD 렌더링 파이프라인 전면 업그레이드: 3D WebGL 캔버스와 2D HUD 오버레이(1P 배지·OPEN·미니맵·컷인) 모두 최대 3840×2453 4K 해상도로 동적 스케일링 — 기존 720p/1440px 업스케일 흐림 완벽 제거","4K PBR 잔디/흙/눈 텍스처(4096×2048, anisotropy 16) + 순수 3D GPU 벡터 야드라인·해시마크 메시 + 2K 전광판(2048×512) + 4K 그림자 맵(4096×4096) + GLSL fwidth 4K 샤프 픽셀아트 셰이더","환경 설정 > 그래픽 설정에 실시간 화질 프리셋(✨ 4K 울트라 / 💎 2K QHD / ⚡ HD 절전) 추가 및 Codex 6.3 Medium 감사 6건 반영(가로·세로 모바일 VRAM 보호, 클래식 2D 전환 시 버퍼 즉시 해제, 344/344 테스트 통과)"]},{version:"v0.5.1",date:"2026. 12. 14.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 174 MB / DMG 176 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.1/Eyeshield21-TacticalManager-0.5.1-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.5.1-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.1/Eyeshield21-TacticalManager-Setup-0.5.1-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.5.1-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.1/Eyeshield21-TacticalManager-Portable-0.5.1-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.5.1-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.1/Eyeshield21-TacticalManager-0.5.1-android.apk",filename:"Eyeshield21-TacticalManager-0.5.1-android.apk"}],highlights:["3D 골대 고증 전면 교정: 데이몬 교정·텍사스 황야는 원작 고교 구장 고증의 수직 일자 H형 골대, 도쿄 돔·관동·오죠·도쿄·뉴욕 등 프로 구장은 매끈한 곡선 베지어 구즈넥 Y형 골대로 어색한 전방 꺾임 완벽 해소","날씨별 체감 컨트롤 핸디캡 구현 (340/340 테스트 통과): 우천(RAIN) 빗길 방향전환 접지력 -26%·급선회 미끄럼 +38%(💧 물보라 팝업)·젖은 공 패스 분산 +9.5px & 차지 +15%·FG 게이지 +18% / 설원(SNOW) 눈길 최고속도 -9%·접지력 -42%(관성 드리프트)·체력 소모 +32%·강풍 패스 분산 +11.5px·FG 게이지 +25% / 야간(NIGHT) 롱패스 시야 +3.5px·킥 +8%","데빌 배트 고스트의 무감속 컷백으로 빗길·설원 미끄럼을 돌파하는 원작 감성 카운터플레이 및 상단 HUD 실시간 날씨 핸디캡 배지·툴팁 표시"]},{version:"v0.5.0",date:"2026. 12. 14.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 174 MB / DMG 176 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.0/Eyeshield21-TacticalManager-0.5.0-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.5.0-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.0/Eyeshield21-TacticalManager-Setup-0.5.0-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.5.0-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.0/Eyeshield21-TacticalManager-Portable-0.5.0-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.5.0-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.5.0/Eyeshield21-TacticalManager-0.5.0-android.apk",filename:"Eyeshield21-TacticalManager-0.5.0-android.apk"}],highlights:["방안 B+ 풀 3D HD-2D 엔진 대격변: Three.js WebGL 원근 기울기 카메라(\\/ 수렴 야드라인)와 7개 전 구장(데이몬 교정 부실·철조망·가을나무 / 도쿄 돔 다층 관중석·XMAS BOWL / 오죠 백색성채 / 텍사스 로데오 협곡·선인장 / 관동 아레나 조명탑 / 도쿄 육상트랙 / 뉴욕 월드컵 네온 스카이라인) 3D 디오라마 및 좌·우 엔드존 3D 골포스트 정위치 구현",'황금 길 & 네온 시안 3D 발광 패스 루트 + HD-2D 조명: 3D 잔디 위를 원근감 있게 뻗어나가는 발광 패스·러닝 루트(노을·주간 구장 "황금 길", 야간·돔 구장 네온 시안 + 선택 타겟 황금 점화), 볼류메트릭 갓레이, 1px 잉크 실루엣 & 림라이트 빌보드 도트, 4방향/긴 노을 실시간 그림자 결합',"전용 3D 비(우천) & 3D 눈(설원) 날씨 시스템: 1,850개 사선 볼류메트릭 3D 빗줄기·젖은 잔디 웅덩이 반사·물방울 파문·원거리 뇌운 섬광 / 1,280개 다중 심도 보케 3D 눈송이·사이드라인 3D 눈더미·벤치/부실 지붕 적설·파우더리 설원 텍스처 전용 구현","안정성 & 호환성 100% 보존: 기존 물리·AI·337/337 테스트 전원 통과, 3D Raycast 몸통/배지 정밀 클릭 지원, 설정창 ✨ HD-2D 3D ↔ 🎮 클래식 2D 즉시 전환 및 WebGL 미지원 환경 자동 2D 폴백 완비"]},{version:"v0.4.2",date:"2026. 12. 13.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 173 MB / DMG 173 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.2/Eyeshield21-TacticalManager-0.4.2-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.4.2-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.2/Eyeshield21-TacticalManager-Setup-0.4.2-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.4.2-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.2/Eyeshield21-TacticalManager-Portable-0.4.2-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.4.2-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.2/Eyeshield21-TacticalManager-0.4.2-android.apk",filename:"Eyeshield21-TacticalManager-0.4.2-android.apk"}],highlights:["전 모듈 종합 QA 정밀 수정 (24건 · 회귀 테스트 26개 추가 → 총 327/327 테스트 통과): 로컬 2P PAT/2점 전환 공격권 통일, PLAY_OVER·코인 토스·하프타임·킥오프 선택·연장 2차전+·상대 골라인 0야드·커스텀 올스타 명단/유니폼 중간 저장·복원 완벽 보강","세이브 무결성 & 보안 강화: 세이브 불러오기 도중 용량 오류 시 기존 데이터 자동 역순 롤백, 손상된 외부 세이브 스키마 검증 강화, 임시 저장 실패 시 경기 유지·오류 안내, 외부 세이브 경기 로그 HTML 이스케이프(XSS 차단)","타격감·리플레이·스피릿 정교화: 히트스톱 종료 프레임 잔여 시간 보정, 진동/흔들림 OFF 시 예약 타이머·장치 진동·캔버스 CSS 리코일 즉시 중단, 리플레이 카메라 반동 초기화, 영입·올스타 선수의 클러치 보너스를 실제 출전 팀 점수 기준으로 교정","입력·모바일 UX 보완: 화면 비율 여백(letterbox)을 반영한 캔버스 클릭 좌표 정밀 보정, 창 전환(blur) 시 P1/P2 대기 입력 초기화, 킥오프 충전 포인터별 리스너 정리 및 터치 오버레이 전역 리스너 누수 방지"]},{version:"v0.4.1",date:"2026. 12. 02.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 173 MB / DMG 173 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.1/Eyeshield21-TacticalManager-0.4.1-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.4.1-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.1/Eyeshield21-TacticalManager-Setup-0.4.1-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.4.1-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.1/Eyeshield21-TacticalManager-Portable-0.4.1-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.4.1-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.1/Eyeshield21-TacticalManager-0.4.1-android.apk",filename:"Eyeshield21-TacticalManager-0.4.1-android.apk"}],highlights:["실제 하드웨어 진동 & 멀티 펄스 햅틱 전면 개편: Android APK에 VIBRATE 권한 정식 추가 및 태클·히트스틱·색·격돌·터치다운별 2~3단 리듬 진동 패턴 적용, 로컬 2P 포함 연결된 모든 게임패드(Xbox/DualSense) 동시 듀얼 럼블 지원","방향성 카메라 반동 · 미세 롤 · 뷰포트 프레임 진동: 충돌 방향대로 화면이 밀리는 방향성 임팩트 킥, 트라우마 쉐이크 강화(18×12.5px + 미세 틸트), 대형 충돌 시 줌 펀치·WCAG 안전 외곽 쇼크 비네트 및 PC/Mac 키보드에서도 손맛이 느껴지는 GPU 캔버스 프레임 리코일 적용","스프라이트 히트플래시 · 스쿼시&스트레치 · 히트스톱 미세 떨림 · 잔디/불꽃 파편: 태클·스티프암·그래플·팬케이크·불러시·킥·스냅·필살기 전 구간에 화이트/골드 충돌 플래시, 탄성 압축 복원, 히트스톱 중 ±2.5px 격투게임식 타격 떨림, 중력 궤적 스파크·잔디 파편 추가","서브베이스 물리 타격음 & 설정 4단계 + 즉시 테스트: 태클·라인 충돌·캐치·킥·60야드 매그넘에 72→28Hz 서브베이스 저음 펀치와 패드 파열음 레이어 보강, 환경 설정에 화면 흔들림 4단계(강하게 140% / 100% / 50% / 끔) 및 💥 진동·타격 테스트 버튼 추가"]},{version:"v0.4.0",date:"2026. 12. 02.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 173 MB / DMG 173 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.0/Eyeshield21-TacticalManager-0.4.0-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.4.0-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.0/Eyeshield21-TacticalManager-Setup-0.4.0-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.4.0-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.0/Eyeshield21-TacticalManager-Portable-0.4.0-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.4.0-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.4.0/Eyeshield21-TacticalManager-0.4.0-android.apk",filename:"Eyeshield21-TacticalManager-0.4.0-android.apk"}],highlights:["하프타임 라커룸 작전 미팅(HALFTIME): Q2 종료 시 전용 도트 라커룸 배경(bg_locker_room.png)과 전반 스탯·MVP·원작 스토리 Q3 교체 예고(무사시 복귀·유키미츠 데뷔 등)를 확인하고 3대 후반 작전(⚡ 광속 속공 · 🛡️ 철벽 수비 · 😈 변칙 트릭)을 선택해 후반 킥오프에 돌입","원작 중계석 라이브 카이론(히라라 & 쿠마부쿠로): TD·빅플레이·턴오버·0.1초 카운터·하프타임 분기점마다 원작 중계진(kumabukuro.png)의 실시간 2단 실황/해설 카이론이 데스크톱·모바일(390px) HUD와 겹침 없이 출력되며, 설정 드로어에서 ON/OFF 영구 저장 지원","0.1초 광속 방향 카운터(REFLEX_COUNTER): 세나 vs 신·아곤·야마토 등 라이벌 돌파 대결 시 분할 화면 슬로우모션 0.10초 방향 카운터가 발동하며, 키보드·WASD·모바일 4방향 터치 버튼으로 완벽 역전 돌파(WHOOSH!! · 0.1s COUNTER!!) 구현","나만의 커스텀 올스타 팀 저장 & 실전 출전: 드림팀 스튜디오에서 팀명·약칭·유니폼 컬러·엠블럼·로스터를 3개 슬롯(CustomAllStarStore)에 저장하고 세이브 파일/코드(.es21save.json / ES21:...)로 연동하며, 빠른 경기에서 커스텀 스코어보드·엔드존 페인트·스프라이트 컬러로 즉시 출전 가능"]},{version:"v0.3.34",date:"2026. 12. 02.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 172 MB / DMG 173 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.34/Eyeshield21-TacticalManager-0.3.34-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.34-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.34/Eyeshield21-TacticalManager-Setup-0.3.34-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.34-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.34/Eyeshield21-TacticalManager-Portable-0.3.34-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.34-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.34/Eyeshield21-TacticalManager-0.3.34-android.apk",filename:"Eyeshield21-TacticalManager-0.3.34-android.apk"}],highlights:["전 모드·전 스크립트 전수 점검 마감: 회피 개인기(evadeSkillTimer) 및 히트스틱 펌블 판정 순서 교정, 연장전·에어리얼 클래시 터치백 정비, 60야드 매그넘 FG_KICK 실시간 바늘 가동·[S] 키 누수 차단·오죠 매그넘 존 활성화, PLAY_OVER 허리업 및 터치 전술 버튼 클릭(pointer-events) 복구 완료","한국 정발판 영문 만화 의성어 전면 통일: 마스코트 클래시(DOOOOM!! · YA-HAAAA!! · KRAKOOM!!), 스토리 15챕터 만화 컷(STEP... · FLASH!! · BOOM!! · DASH!!), 실시간 필드 SFX(YA-HA!! · MAGNUM 60!! · BAM!! · ZAP!!)를 흰색 외곽선+흑색 림 무라타 코믹 스타일로 통일","세이브·다이너스티·UI/UX & 모바일·macOS 완성: SaveManager 실제 스토리 진행도/이어하기 연동, 다이너스티 실시간 canonOverrides 반영, 업데이트 드로어 HTML 서식화, 스쿼드 모달 16열·로컬 2P 키캡 무잘림, 모바일 세로(390×844) 레이아웃 및 macOS Edit 메뉴 정비"]},{version:"v0.3.33",date:"2026. 12. 02.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 172 MB / DMG 173 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.33/Eyeshield21-TacticalManager-0.3.33-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.33-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.33/Eyeshield21-TacticalManager-Setup-0.3.33-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.33-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.33/Eyeshield21-TacticalManager-Portable-0.3.33-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.33-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.33/Eyeshield21-TacticalManager-0.3.33-android.apk",filename:"Eyeshield21-TacticalManager-0.3.33-android.apk"}],highlights:["조작·패스·수비 실전 개편: E+D 타임아웃 오작동 제거(전용 [T] 분리), 라이브 포켓 [1~4] 아이콘 즉시 패스, FC식 수비 [W] 볼호크·[S] 스와트 DB 고정 분리, 공중 1:1 경합(Aerial Clash), 프리스냅 핫루트([H])·데빌즈 블러프·허리업/스파이크·수비 시프트, 쿼터 길이(1:30/2:00/3:00) 및 비정지 컴팩트 컷인 모드 추가","60야드 매그넘·무라타 만화 의성어·타이트 카메라: 무사시 55~60야드 매그넘 존·실시간 풍향/풍속 물리·[A] 오버드라이브, 드라이브 기세(모멘텀) 게이지, 필드 무라타풍 만화 의성어(야하!! 등) 및 상단 리시버 짤림 없는 타이트 필드 카메라 적용","아이실드 21 원작 고증 & 월간 아메풋: 1장 코이가하마전 종료 9초 전 킥오프 연출 정비, 쿠마부쿠로 리코의 경기 후 특집 잡지 「월간 아메풋」(팀별 맞춤 라이벌 감독 코멘트), 다이나스티 상대 구단 훈련 열람 전용화 및 정발 표기 전수 검수 완료"]},{version:"v0.3.32",date:"2026. 12. 01.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 173 MB / DMG 174 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.32/Eyeshield21-TacticalManager-0.3.32-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.32-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.32/Eyeshield21-TacticalManager-Setup-0.3.32-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.32-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.32/Eyeshield21-TacticalManager-Portable-0.3.32-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.32-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.32/Eyeshield21-TacticalManager-0.3.32-android.apk",filename:"Eyeshield21-TacticalManager-0.3.32-android.apk"}],highlights:["통합 세이브·로드 매니저 전면 도입: 자동저장 외에 시합·합숙·영입 직전 분기점을 남길 수 있는 수동 슬롯 3개(SLOT 1~3 + 메모 라벨) 지원","웹 ↔ PC 앱 ↔ 모바일 세이브 완벽 연동: .es21save.json 파일 백업 및 ES21:... 텍스트 복붙 코드로 브라우저 캐시 초기화 대비 및 기기 간 세이브 이동 완비","시합 도중 다운 단위 자동 체크포인트 & 경기 이어하기: 경기 중 종료하거나 [시합 임시저장 후 메인으로]를 눌러도 몰수패 없이 그 쿼터·다운·야드·박스스코어에서 즉시 이어서 플레이"]},{version:"v0.3.31",date:"2026. 12. 01.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 173 MB / DMG 174 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.31/Eyeshield21-TacticalManager-0.3.31-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.31-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.31/Eyeshield21-TacticalManager-Setup-0.3.31-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.31-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.31/Eyeshield21-TacticalManager-Portable-0.3.31-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.31-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.31/Eyeshield21-TacticalManager-0.3.31-android.apk",filename:"Eyeshield21-TacticalManager-0.3.31-android.apk"}],highlights:["피파(FC온라인)식 2단 조작 체계 개편: 가벼운 기본키(방향키+E 질주 · S 짧은패스/스냅 · W 전진로빙패스 · D 러시돌파/킥/강태클 · Q 전환 · A 원버튼 필살기)와 심화 스킬셋(Shift+방향키/패드 우스틱 4방향 개인기: 360° 스핀·허들점프·스탑컷·펌프페이크, A+방향키 비기 4슬롯)을 명확히 분리","3버튼 초간단 작전판 & 슬림 프리스냅·하단 HUD: 매 다운 [1] 런 · [2] 패스 · [3] 변칙/트릭 3버튼 빠른 선택(상세 작전판 펼치기 지원)을 기본 적용하고, 프리스냅 부가 버튼 6개와 하단 4슬롯 버튼을 접이식으로 정돈하여 시야와 접근성 대폭 개선"]},{version:"v0.3.30",date:"2026. 12. 01.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 173 MB / DMG 174 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.30/Eyeshield21-TacticalManager-0.3.30-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.30-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.30/Eyeshield21-TacticalManager-Setup-0.3.30-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.30-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.30/Eyeshield21-TacticalManager-Portable-0.3.30-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.30-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.30/Eyeshield21-TacticalManager-0.3.30-android.apk",filename:"Eyeshield21-TacticalManager-0.3.30-android.apk"}],highlights:["1장(코이가하마전) 2단계 원작 정통 튜토리얼 개편: 데이몬 하천부지 운동장 기초 실습(전력 질주·광속의 세계 → 스핀/다이브 회피 → 패스 1동작씩 단계별 체득) 직후, 봄 도쿄대회 1회전 종료 9초 전(0:3 열세) 도쿄 구장 결승 킥오프 리턴으로 자동 연결되어 6:3 역전극을 완성","전 15챕터 만화 대사·효과음·컷 연출 전면 개편: 메타 설명 태그([IF ...], (속마음), (원작 기준))와 어색한 형용사형 효과음을 전수 제거하고, 와이드 사쿠가 스플래시 컷·속마음 점선 말풍선·물리 의성어·슬림 1줄 인게임 코칭 바로 개편"]},{version:"v0.3.29",date:"2026. 11. 30.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 173 MB / DMG 174 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.29/Eyeshield21-TacticalManager-0.3.29-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.29-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.29/Eyeshield21-TacticalManager-Setup-0.3.29-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.29-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.29/Eyeshield21-TacticalManager-Portable-0.3.29-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.29-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.29/Eyeshield21-TacticalManager-0.3.29-android.apk",filename:"Eyeshield21-TacticalManager-0.3.29-android.apk"}],highlights:["원작 7대 결전 스타디움 도트 시스템: 데이몬 하천부지 교정·도쿄 시민 육상 경기장·오죠 백색 성채·텍사스 로데오 황야·관동대회 메인 스타디움·도쿄 돔 크리스마스 볼·뉴욕 유스 월드컵 구장 7종 도트 아트 및 전용 전광판·카메라 플래시·돔 트러스 차별화 연출 구현","자동 무대 배정 & 직접 선택 지원: 스토리 15챕터·클러치 12종·2,000km 데스마치·연습실·42팀 매치업별 원작 무대 자동 배정 및 빠른 경기·챌린지·설정 드로어 내 7종 구장 수동 선택기 추가"]},{version:"v0.3.28",date:"2026. 11. 30.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Mobile/PC Web",sizeText:"EXE 172 MB / DMG 173 MB / APK 62 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.28/Eyeshield21-TacticalManager-0.3.28-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.28-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.28/Eyeshield21-TacticalManager-Setup-0.3.28-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.28-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.28/Eyeshield21-TacticalManager-Portable-0.3.28-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.28-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.28/Eyeshield21-TacticalManager-0.3.28-android.apk",filename:"Eyeshield21-TacticalManager-0.3.28-android.apk"}],highlights:["모바일 웹 세로·가로 레이아웃 전면 개편: 세로 모드 전용 핸드헬드 게임패드 덱(조이스틱·버튼 하단 짤림 0%) 및 가로 회전 시 경기장 면적 23배 확장 + 좌우 필러박스 여백 컨트롤러 배치로 시야 가림 완전 해소","다이나믹 플로팅 조이스틱 & 전 페이즈 터치 완비: 좌측 엄지 패드 어디를 터치해도 즉시 중심이 잡히는 플로팅 스틱, QB 패스 슬롯(1~4) 전용 행 분리, 수비 히트스틱·볼호크·필드골/펀트·컷인 탭 스킵·전체화면 전환 버튼 추가"]},{version:"v0.3.27",date:"2026. 11. 29.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 174 MB / DMG 174 MB / APK 61 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.27/Eyeshield21-TacticalManager-0.3.27-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.27-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.27/Eyeshield21-TacticalManager-Setup-0.3.27-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.27-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.27/Eyeshield21-TacticalManager-Portable-0.3.27-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.27-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.27/Eyeshield21-TacticalManager-0.3.27-android.apk",filename:"Eyeshield21-TacticalManager-0.3.27-android.apk"}],highlights:["수비 손맛 3종 전면 추가: 러너 강타 시 펌블을 유발하고 헛방 시 휘청이는 히트 스틱(Hit Stick), 공중볼 타이밍 점프 인터셉트 볼 호크(Ball Hawk), 스냅 전 블리츠 위장·후방 2-딥 쉘 및 핀치/스프레드 라인 시프트 도입","상대 감독 AI 작전 패턴 학습 & 수비 허점 강타: 최근 작전 히스토리를 기억해 동일 패턴 반복 시 카운터 포메이션과 진로 선점으로 응수하며, 패턴 유인 후 플레이액션·반대 성향 공격 시 수비 프리즈 보너스 발동","빅플레이 3초 슬로우·줌인 즉석 리플레이 & 드림 매치 관전(CPU vs CPU) · 로컬 2P 대전: 터치다운·결정적 인터셉트·히트 스틱 펌블 직후 0.58x 슬로우 줌인 리플레이(즉시 스킵 가능) 및 42개 팀 AI 관전 모드 · 키보드+패드 비공개 작전 2인 대전 추가"]},{version:"v0.3.26",date:"2026. 11. 29.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 174 MB / DMG 174 MB / APK 61 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.26/Eyeshield21-TacticalManager-0.3.26-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.26-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.26/Eyeshield21-TacticalManager-Setup-0.3.26-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.26-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.26/Eyeshield21-TacticalManager-Portable-0.3.26-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.26-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.26/Eyeshield21-TacticalManager-0.3.26-android.apk",filename:"Eyeshield21-TacticalManager-0.3.26-android.apk"}],highlights:["원작 애니메이션 사운드트랙 25곡(무보컬 BGM 16곡 + OP/ED 9곡) 오프라인 완전 내장: 유튜브 연결 없이 WebAudio로 0초 지연·무광고·컷인 더킹·0.45초 크로스페이드 재생 완비","무보컬 원작 BGM 16곡 팀·상황별 자동 전환: 플레이·스토리 중에는 가사 없는 순수 연주곡 BGM(Deimon I·II, Code Name Eyeshield 21, Oujo I·II, Seibu Wild Gunmans, Agon, Shin Seijuro, Death March, Musashi, Company, Formation 1, Trick 등)이 자동 전환되며, 승리 화면(Run to Win!) 및 OP/ED 보컬 9곡은 주크박스에서 즉시 선택 가능"]},{version:"v0.3.25",date:"2026. 11. 28.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 135 MB / DMG 135 MB / APK 22 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.25/Eyeshield21-TacticalManager-0.3.25-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.25-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.25/Eyeshield21-TacticalManager-Setup-0.3.25-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.25-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.25/Eyeshield21-TacticalManager-Portable-0.3.25-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.25-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.25/Eyeshield21-TacticalManager-0.3.25-android.apk",filename:"Eyeshield21-TacticalManager-0.3.25-android.apk"}],highlights:["무광고 YouTube BGM 전용 임베드 엔진 개편: 애니메이션 OST 12선 전곡을 무광고 임베드 허용 음원(youtube-nocookie)으로 교체하여 데스크톱·웹 모두 경기 진입 즉시 광고 없이 원곡만 재생","수익화 커스텀 YouTube 링크 광고 구간 완벽 음소거 & 브리지: 임베드 제한 커스텀 곡이 일반 페이지로 폴백될 때도 광고 구간(ad-showing)을 즉시 감지해 하드웨어 음소거·루프 방지를 적용하고, 본곡이 시작될 때까지 내장 스포츠 록 BGM으로 자연스럽게 연결"]},{version:"v0.3.24",date:"2026. 11. 28.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 135 MB / DMG 135 MB / APK 22 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.24/Eyeshield21-TacticalManager-0.3.24-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.24-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.24/Eyeshield21-TacticalManager-Setup-0.3.24-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.24-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.24/Eyeshield21-TacticalManager-Portable-0.3.24-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.24-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.24/Eyeshield21-TacticalManager-0.3.24-android.apk",filename:"Eyeshield21-TacticalManager-0.3.24-android.apk"}],highlights:["정밀 감사 62건 전면 수정 — 실전 풋볼 경계·클럭·오버타임 룰 완비: 엔드라인 루스볼 교차(세이프티·터치백) 및 코너 터치다운 vs 아웃 선행 시점 판정, 스크리미지 전진 패스 선 검사, 25초 플레이 클럭(Delay of Game), 상대 4th 다운 FG 블리츠 블록, 연장전 대칭 반격 드라이브 반영","무감속 조작 반응성 · 세이브 무결성 · 고증 연출 & 오디오 복원력 강화: 스냅 직전 감독 모드 전환 즉시 자동 스냅, 방향키→A 역순 주크, Q 전환 무감속 주행, 멀티터치 취소 보호, 손상된 커리어·데스마치·다이너스티 데이터 자동 복구, 871명 전술 이해도 분포 정교화 및 네트워크 장애 시 내장 BGM 자동 폴백 적용"]},{version:"v0.3.23",date:"2026. 11. 27.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 135 MB / DMG 135 MB / APK 22 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.23/Eyeshield21-TacticalManager-0.3.23-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.23-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.23/Eyeshield21-TacticalManager-Setup-0.3.23-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.23-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.23/Eyeshield21-TacticalManager-Portable-0.3.23-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.23-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.23/Eyeshield21-TacticalManager-0.3.23-android.apk",filename:"Eyeshield21-TacticalManager-0.3.23-android.apk"}],highlights:["애니메이션 OST 12선 상황별 완전 자동 BGM 전환: 별도 조작 없이 게임 실행 순간부터 타이틀(Deimon Devil Bats) · 스토리 1~4부(Be Free!/Innocence/flower/Goal) · 일반 경기(Breakthrough) · 라이벌전(BLAZE LINE) · 후반전(Code Name Eyeshield 21) · 데스마치(Dang Dang) · 결승(불꽃의 러닝백) · 승리(Run to Win!)로 자동 전환","커스텀 YouTube BGM 목록 영구 저장 & 자동 순환: 원하는 유튜브 주소를 등록해 두면 다음 실행부터도 알아서 배경음악으로 자동 재생되며, 여러 곡 등록 시 곡 종료·새 경기 진입마다 다음 곡으로 자동 순환(화면을 가리는 팝업 창 제거)"]},{version:"v0.3.22",date:"2026. 11. 27.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 134 MB / DMG 134 MB / APK 22 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.22/Eyeshield21-TacticalManager-0.3.22-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.22-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.22/Eyeshield21-TacticalManager-Setup-0.3.22-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.22-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.22/Eyeshield21-TacticalManager-Portable-0.3.22-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.22-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.22/Eyeshield21-TacticalManager-0.3.22-android.apk",filename:"Eyeshield21-TacticalManager-0.3.22-android.apk"}],highlights:["YouTube 링크 & 애니메이션 OST 인게임 즉시 재생 개편: 설치형 데스크톱 앱(macOS/Windows)에서도 외부 브라우저 없이 인게임 백그라운드 오디오로 곧바로 재생되며, 주소 붙여넣기(Paste)·엔터(Enter) 즉시 재생 및 전체/BGM 볼륨 슬라이더 실시간 제어 지원","아이실드 21 애니메이션 OST 프리셋 12선 전곡 재정비: Breakthrough, Innocence, Dang Dang, BLAZE LINE, 불꽃의 러닝백, Be Free!, Blaze Away, Goal, Run to Win!, flower 등 12곡 모두 즉시 재생·임베드 허용 음원으로 교체"]},{version:"v0.3.21",date:"2026. 11. 27.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 134 MB / DMG 134 MB / APK 22 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.21/Eyeshield21-TacticalManager-0.3.21-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.21-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.21/Eyeshield21-TacticalManager-Setup-0.3.21-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.21-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.21/Eyeshield21-TacticalManager-Portable-0.3.21-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.21-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.21/Eyeshield21-TacticalManager-0.3.21-android.apk",filename:"Eyeshield21-TacticalManager-0.3.21-android.apk"}],highlights:["캐릭터별 전술 이해도(Football IQ) 6성향 필드 AI 도입: 천재 지략가·야생 본능형·노련한 실전파·실전 성장형·단세포 직진형·풋볼 초짜 성향에 따라 트릭/펌프페이크 간파·헛걸음, 예측 추격 각도, 빈 공간 옵션 루트, 기습 블리츠 픽업이 실시간 차등 작동","스토리 진행 & 전술 미팅 훈련 성장 연동: 봄 대회 초짜(세나·몬타·삼돌이 등)가 데스마치·관동대회를 거치며 이해도가 성장하고, 트레이닝 탭의 전술 미팅 버튼으로 허당·초짜 선수의 게임 이해도를 직접 육성 가능"]},{version:"v0.3.20",date:"2026. 11. 27.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 134 MB / DMG 134 MB / APK 22 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.20/Eyeshield21-TacticalManager-0.3.20-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.20-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.20/Eyeshield21-TacticalManager-Setup-0.3.20-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.20-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.20/Eyeshield21-TacticalManager-Portable-0.3.20-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.20-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.20/Eyeshield21-TacticalManager-0.3.20-android.apk",filename:"Eyeshield21-TacticalManager-0.3.20-android.apk"}],highlights:["112종 전 필살기 컷인 대사 전면 개편: 설명충·번역투·판타지 복붙 어조를 제거하고 대원씨아이 정발 단행본 명대사·캐릭터 고유 말투·실전 미식축구 호흡으로 112종 전 컷인 대사 리마스터","사쿠가 컷인 UI 정밀화: 컷인 배너 좌상단 중복 라벨을 소속 팀명(예: 데이몬 데빌 배츠 · 아이실드 21)으로 교정하고 필드를 가리던 하단 중복 대사창을 제거해 배너 가독성과 몰입감 극대화"]},{version:"v0.3.19",date:"2026. 11. 27.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 134 MB / DMG 134 MB / APK 22 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.19/Eyeshield21-TacticalManager-0.3.19-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.19-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.19/Eyeshield21-TacticalManager-Setup-0.3.19-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.19-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.19/Eyeshield21-TacticalManager-Portable-0.3.19-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.19-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.19/Eyeshield21-TacticalManager-0.3.19-android.apk",filename:"Eyeshield21-TacticalManager-0.3.19-android.apk"}],highlights:["고속 스포츠 록 신규 BGM 3종(176 BPM 광속 질주 · 128 BPM 스토리 연대기 · 164 BPM 데스마치 서바이벌, 총 9곡) 추가 및 오디오 설정 내 9곡 즉시 선곡 쥬크박스 · YouTube 애니메이션 명곡 12선 프리셋 연동 지원","필드 스킬 & 컷인 사쿠가 이펙트 대폭 강화: 속도 비례 4~5중 잔상 실루엣·초음속 V-웨이크·스피드 번개·데빌 레이저 이중 나선 탄도·화면 외곽 만화 집중선·카메라 줌 펀치 및 필살기 속성별 전용 서브베이스/레이저/초가속 효과음 레이어링 적용"]},{version:"v0.3.18",date:"2026. 11. 27.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 131 MB / DMG 131 MB / APK 19 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.18/Eyeshield21-TacticalManager-0.3.18-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.18-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.18/Eyeshield21-TacticalManager-Setup-0.3.18-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.18-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.18/Eyeshield21-TacticalManager-Portable-0.3.18-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.18-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.18/Eyeshield21-TacticalManager-0.3.18-android.apk",filename:"Eyeshield21-TacticalManager-0.3.18-android.apk"}],highlights:["스토리 모드 15챕터 한국어 대본 전면 개편: 원작 미독자도 각 경기의 목적·동료 합류 동기·라이벌 관계·다음 대진을 이해할 수 있도록 오프닝·경기 중 컷인·엔딩 전 컷 재집필(유우히·도쿠바리 연승 브리지, 유스 월드컵 팬서 재대결, 37권 대학·실업 3팀 에필로그 수록)","원작 타임라인 전·후반 교체 및 정발 1~37권 고증 패치: 반도전 정체 공개 전 필드 정체 보안(sena_eyeshield), 조쿠토전 불량 삼돌이 임시 출전, NASA전 #20 팬서·세이부전 #11 무사시·신류지전 #16 유키미츠 후반(Q3) 교체 투입, 정발 필살기 표기(극한의 임펄스·크리스 크로스·데빌 배트 다이빙·살인벌 등) 및 원작 결과 진행 옵션 지원"]},{version:"v0.3.17",date:"2026. 11. 26.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 131 MB / DMG 131 MB / APK 19 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.17/Eyeshield21-TacticalManager-0.3.17-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.17-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.17/Eyeshield21-TacticalManager-Setup-0.3.17-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.17-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.17/Eyeshield21-TacticalManager-Portable-0.3.17-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.17-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.17/Eyeshield21-TacticalManager-0.3.17-android.apk",filename:"Eyeshield21-TacticalManager-0.3.17-android.apk"}],highlights:["전 모드 미식축구 정규 룰·물리·AI 정밀 점검 패치: 2점 트라이 중 반칙 시 몰수 대신 야드 증감 후 재시도, 트라이 중 자진 엔드존 태클 0점 종료, 인터셉트 후 펌블 아웃 소유권 유지, 리턴 중 엔드존 탈출 후 후퇴 세이프티 판정, AI 쿼터백 스크리미지선 통과 후 전진패스 차단 및 서든데스 다중 연장전 루프 완성","스토리·모바일 조작·세이브 무결성 보완: Ch.01 4th Down 킥 차단(터치다운 승부 고정), 타키·불량 삼돌이·가오우 챕터별 공용 비기/화자 컷인 정합성 강화, 모바일 터치 공격 시 OL전환 버튼 지원, 유스 월드컵 및 데스마치 세이브 카운팅 보정"]},{version:"v0.3.16",date:"2026. 11. 26.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 131 MB / DMG 131 MB / APK 19 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.16/Eyeshield21-TacticalManager-0.3.16-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.16-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.16/Eyeshield21-TacticalManager-Setup-0.3.16-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.16-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.16/Eyeshield21-TacticalManager-Portable-0.3.16-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.16-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.16/Eyeshield21-TacticalManager-0.3.16-android.apk",filename:"Eyeshield21-TacticalManager-0.3.16-android.apk"}],highlights:["코이가하마 1회전 『0:3 열세 · 최후의 1세트』 원작 고증 튜토리얼 개편 & 대형 히루마 상세 가이드 보드 추가: 길게 4쿼터를 끌지 않고 원작 1권처럼 하츠죠에게 필드골을 허용한 종료 직전 마지막 공격 1세트(Q4 0:45 · 자진 38YD · 게이지 65%)에서 시작해 6:3 역전 터치다운 성공 시 즉시 클리어되며, 68x68 정사각 히루마 도트 초상화와 3칸 대형 설명 카드로 미식축구 규칙(4번 안에 10YD 갱신)과 조작법을 친절하게 안내"]},{version:"v0.3.15",date:"2026. 11. 26.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 131 MB / DMG 131 MB / APK 19 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.15/Eyeshield21-TacticalManager-0.3.15-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.15-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.15/Eyeshield21-TacticalManager-Setup-0.3.15-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.15-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.15/Eyeshield21-TacticalManager-Portable-0.3.15-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.15-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.15/Eyeshield21-TacticalManager-0.3.15-android.apk",filename:"Eyeshield21-TacticalManager-0.3.15-android.apk"}],highlights:["『광속의 세계 (4초 2)』 원작 명대사 & 시공간 감속·빛의 길 연출 강화 + 데빌 배트 다이브 해금 시점 칼고증 보정: Ch.01~03(코이가하마·봄 오죠·조쿠토)은 『광속의 세계』 단독 보유 후 Ch.04 태양 스핑크스전부터 『데빌 배트 다이브』, Ch.06 아미노전부터 『데빌 배트 고스트』를 해금하며, 발동 시 챕터별 원작 정발 명대사(1권 히루마 “필드를 제압해라!”, 3권 세나 “도망친다고? 아니야! 이기는 거야!!” & 신 “4초 4가 음속의 세계라면 4초 2는 광속의 세계”, 초반 세나 “거짓말이 진짜가 되도록!”)와 시계 정지 링·빛의 길 VFX 및 주변 수비 체감 감속 효과를 적용"]},{version:"v0.3.14",date:"2026. 11. 26.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 131 MB / DMG 131 MB / APK 19 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.14/Eyeshield21-TacticalManager-0.3.14-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.14-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.14/Eyeshield21-TacticalManager-Setup-0.3.14-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.14-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.14/Eyeshield21-TacticalManager-Portable-0.3.14-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.14-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.14/Eyeshield21-TacticalManager-0.3.14-android.apk",filename:"Eyeshield21-TacticalManager-0.3.14-android.apk"}],highlights:["스토리 모드 전 15챕터 원작 타임라인 필살기 순차 해금 & 초기 비기 『광속의 세계 (4초 2)』 추가(총 112종): 봄 도쿄 1회전 코이가하마전에서는 아직 배우지 않은 데빌 배트 고스트·데빌 4 디멘션 대신 원작 1권의 『광속의 세계 (4초 2)』만 발동하며, 봄 오죠전(다이브 해금 · 신은 스피어 태클만 사용) → 추계 아미노전(2,000km 데스마치 직후 데빌 배트 고스트 해금) → 쿄신전(허리케인) → 세이부전(데빌 드래곤 플라이) → 신류지전(유키미츠 옵션 루트) → 관동 오죠전(스턴건·백 파이어·트라이던트 태클) → 크리스마스 볼(데빌 4 디멘션) 순으로 엄격히 개방"]},{version:"v0.3.13",date:"2026. 11. 26.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 131 MB / DMG 131 MB / APK 19 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.13/Eyeshield21-TacticalManager-0.3.13-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.13-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.13/Eyeshield21-TacticalManager-Setup-0.3.13-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.13-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.13/Eyeshield21-TacticalManager-Portable-0.3.13-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.13-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.13/Eyeshield21-TacticalManager-0.3.13-android.apk",filename:"Eyeshield21-TacticalManager-0.3.13-android.apk"}],highlights:["스토리 모드 『네모칸(정사각) 도트 리터칭 일러스트 + 좌우 교차 대사창』 개편 & 사카키 도부로쿠 원작 고증 수정: 가로형 스킬 배너 대신 49종 전 등장인물 원작 일러스트를 112x112 정사각형 DS 도트 초상화로 리터칭해 아군(좌)·라이벌(우) 대사창과 나란히 배치하고, 트레이너 사카키 도부로쿠(酒奇 溝六)와 아네자키 마모리의 원작 공식 외형·명칭·미국 해변 데스마치 합류 시점을 정확히 반영"]},{version:"v0.3.12",date:"2026. 11. 26.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 130 MB / DMG 131 MB / APK 18 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.12/Eyeshield21-TacticalManager-0.3.12-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.12-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.12/Eyeshield21-TacticalManager-Setup-0.3.12-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.12-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.12/Eyeshield21-TacticalManager-Portable-0.3.12-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.12-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.12/Eyeshield21-TacticalManager-0.3.12-android.apk",filename:"Eyeshield21-TacticalManager-0.3.12-android.apk"}],highlights:["스토리 모드 『만화 컷 넘김 스토리북』 전면 개편: 원작 미숙지 입문자도 단번에 몰입할 수 있도록 창단 프롤로그·동료 영입 막간(몬타 야구부 탈락·도쿄타워 얼음 테스트·미국 2,000km 데스마치·무사시 1년 전 진실·반도전 정체 고백 등)과 아네자키 마모리·사케모토 도부로쿠·타키 스즈나 등 주역 일러스트 컷인, 말풍선·효과음·내레이션 박스·클릭/스와이프 컷 넘김 UI 및 경기 도중 실시간 드라마 컷인을 전면 추가"]},{version:"v0.3.11",date:"2026. 11. 26.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 130 MB / DMG 131 MB / APK 18 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.11/Eyeshield21-TacticalManager-0.3.11-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.11-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.11/Eyeshield21-TacticalManager-Setup-0.3.11-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.11-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.11/Eyeshield21-TacticalManager-Portable-0.3.11-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.11-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.11/Eyeshield21-TacticalManager-0.3.11-android.apk",filename:"Eyeshield21-TacticalManager-0.3.11-android.apk"}],highlights:["스토리 15챕터 전 구간 히루마 실시간 전술·포지션 코칭 추가(“YA-HA—!! 이번엔 『○○』로 간다!!”): #80 몬타(WR1 콜 포 패스·더블 패스), 불량 삼돌이·코무스비(OL/DL [E+Q] 라인전·불량살법), #37 타키(TE 심 루트·크라이스트 크로스), 세이부전(데빌 드래곤 플라이 2-QB), #11 무사시(60야드 매그넘 필드골·LB), #16 유키미츠(WR2 옵션 루트), 크리스마스 볼(데빌 4 디멘션)까지 동료 합류 및 전술 해금 시점마다 히루마가 스토리 허브·시합 전 브리핑·인게임 상단 HUD에서 단계별로 포지션 조작법과 전술을 직접 코칭"]},{version:"v0.3.10",date:"2026. 11. 26.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 130 MB / DMG 131 MB / APK 18 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.10/Eyeshield21-TacticalManager-0.3.10-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.10-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.10/Eyeshield21-TacticalManager-Setup-0.3.10-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.10-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.10/Eyeshield21-TacticalManager-Portable-0.3.10-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.10-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.10/Eyeshield21-TacticalManager-0.3.10-android.apk",filename:"Eyeshield21-TacticalManager-0.3.10-android.apk"}],highlights:['코이가하마전 3인방(히루마·쿠리타·세나) 고증 튜토리얼 & 동적 로스터 전술 설명 적용: 창단 첫 경기 튜토리얼 대사를 정규 3인+운동부 용병 체제에 맞춰 전면 재작성("빌어먹을 리시버만 있었더라면..." 등)하고, 미영입 동료(몬타·불량 삼돌이·유키미츠·타키·무사시) 전용 작전·포메이션 비기·작전 설명·벤치 코멘트가 실제 합류 챕터에 맞춰 동적으로 해금·표기되도록 개편']},{version:"v0.3.9",date:"2026. 11. 26.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 130 MB / DMG 131 MB / APK 18 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.9/Eyeshield21-TacticalManager-0.3.9-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.9-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.9/Eyeshield21-TacticalManager-Setup-0.3.9-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.9-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.9/Eyeshield21-TacticalManager-Portable-0.3.9-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.9-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.9/Eyeshield21-TacticalManager-0.3.9-android.apk",filename:"Eyeshield21-TacticalManager-0.3.9-android.apk"}],highlights:["공식 홈페이지 조작 가이드 신설 & 인게임 전체 UI·튜토리얼 전면 통일: 포털 홈페이지 내 비주얼 5키 키캡 가이드 섹션 추가, 히루마 6단계 실전 튜토리얼·연습 드릴 6종·일시정지 메뉴·프리스냅 캐릭터변경 버튼·리시버 주행/패스요청(S)·모바일 조이스틱 방향+필살기 비기 발동까지 초직관 5키 기준으로 100% 일원화"]},{version:"v0.3.8",date:"2026. 11. 26.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 130 MB / DMG 131 MB / APK 18 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.8/Eyeshield21-TacticalManager-0.3.8-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.8-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.8/Eyeshield21-TacticalManager-Setup-0.3.8-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.8-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.8/Eyeshield21-TacticalManager-Portable-0.3.8-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.8-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.8/Eyeshield21-TacticalManager-0.3.8-android.apk",filename:"Eyeshield21-TacticalManager-0.3.8-android.apk"}],highlights:["A+방향키 멀티 필살기 & E(달리기) 조합키 개편: 암기 조합을 전면 폐기하고 [Q] 1버튼 즉시 캐릭터/타겟 변경(스냅 전 QB→세나→몬타→쿠리타 순환 및 리시버 콜포패스 포함), [A] 추천 필살기 + [A+←↑→↓] 비기 1~4번 방향키 발동, [E] 달리기 홀드 중 [E+S/D/Q/A]로 로빙·볼보호·전력태클·라인맨전환·오더블이 자연스럽게 변형 발동되는 초직관 5키 조작계 적용"]},{version:"v0.3.7",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 130 MB / DMG 131 MB / APK 18 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.7/Eyeshield21-TacticalManager-0.3.7-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.7-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.7/Eyeshield21-TacticalManager-Setup-0.3.7-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.7-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.7/Eyeshield21-TacticalManager-Portable-0.3.7-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.7-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.7/Eyeshield21-TacticalManager-0.3.7-android.apk",filename:"Eyeshield21-TacticalManager-0.3.7-android.apk"}],highlights:["공수 통합 전환키 [Q] 및 기본키 대칭 통일: 실제 FC 온라인 표준에 맞춰 이동(↑↓←→) · 전력질주(E) · 통합 전환(Q 단독 탭: 공격 타겟/캐리어 전환 ↔ 수비 커서 전환) · 라인맨 전환(Q+E: 공격 OL ↔ 수비 DL) · 피지컬 액션(D: 다이브/격파 ↔ 태클/점프인터셉트) · 필살기/반전(A)을 공수 100% 동일한 손맛으로 통일"]},{version:"v0.3.6",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 130 MB / DMG 131 MB / APK 18 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.6/Eyeshield21-TacticalManager-0.3.6-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.6-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.6/Eyeshield21-TacticalManager-Setup-0.3.6-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.6-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.6/Eyeshield21-TacticalManager-Portable-0.3.6-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.6-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.6/Eyeshield21-TacticalManager-0.3.6-android.apk",filename:"Eyeshield21-TacticalManager-0.3.6-android.apk"}],highlights:["공격(⚡ OFFENSE) vs 수비(🛡 DEFENSE) 상황별 키 안내 전면 분리: 하단 실시간 키캡 바(작전선택 · 프리스냅 · QB패스 · 러너돌파 · 공중볼포구 · OL블로킹 vs 수비포메이션 · 수비프리스냅 · 태클/커버 · 공중볼경합 · DL패스러시), 우측 조작 가이드 서랍(현재 공격/수비 하이라이트), 모바일/터치 버튼 라벨까지 공격·수비 완전 분리"]},{version:"v0.3.5",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 130 MB / DMG 131 MB / APK 18 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.5/Eyeshield21-TacticalManager-0.3.5-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.5-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.5/Eyeshield21-TacticalManager-Setup-0.3.5-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.5-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.5/Eyeshield21-TacticalManager-Portable-0.3.5-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.5-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.5/Eyeshield21-TacticalManager-0.3.5-android.apk",filename:"Eyeshield21-TacticalManager-0.3.5-android.apk"}],highlights:["전 포지션 체력 비례 능력치 하락(OL/DL 블로킹·앵커·클래시, QB 패스 정확도·구속·와인드업, WR/DB 캐치·공중 점프 타점, LB/DB 태클 파워·리치, RB 트럭킹·볼 키핑, K 필드골) 일괄 적용 및 데이몬 정신력(Spirit 91~99) 승부처 저항 연동","11v11 포메이션 폭 & 수비 추격 레인 확장으로 뭉침 현상 해소: 520px 경기장 전체 폭을 활용하도록 OL 간격(48px+ A/B/C 갭)·외곽 WR/CB 간격·백필드 깊이를 넓히고, 수비 추격 스웜 분담(1인 정면 태클 + 컨테인/앨리/딥 엄브렐라 분산) 및 와이드 중계 카메라 뷰 적용"]},{version:"v0.3.4",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 130 MB / DMG 131 MB / APK 18 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.4/Eyeshield21-TacticalManager-0.3.4-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.4-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.4/Eyeshield21-TacticalManager-Setup-0.3.4-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.4-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.4/Eyeshield21-TacticalManager-Portable-0.3.4-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.4-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.4/Eyeshield21-TacticalManager-0.3.4-android.apk",filename:"Eyeshield21-TacticalManager-0.3.4-android.apk"}],highlights:["실전 컷백 딜레이(각도 비례 브레이크) & 무감속 데빌 배트 고스트 고증: 고속 주행 중 65° 이상 급격히 방향을 꺾으면 풋플랜트 감속·컷백 딜레이가 걸리지만, [데빌 배트 고스트 / 제왕의 차지] 발동 중에는 감속 0% 광속 컷백으로 수비수의 발목을 꺾음","러너 체력 고증 곡선 & 연속 캐리 피로: 신(98)·야마토(96)의 철인 체력 대비 세나(84)·아곤(85)의 단거리 소모율 및 연속 볼 캐리 피로를 반영해 런·패스 배분 전술 강화","데이몬 데스마치 정신력(악마의 투혼 Spirit 91~99) 승부처 한계 돌파: 4쿼터·열세·4th Down·레드존 승부처에서 데이몬 전원이 체력 저하 페널티를 최대 78% 무시하고 발이 되살아나는 원작 투혼 보정 적용(반면 연습 안 하는 천재 아곤은 4Q 피로 증폭)"]},{version:"v0.3.3",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 130 MB / DMG 131 MB / APK 18 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.3/Eyeshield21-TacticalManager-0.3.3-arm64.dmg",filename:"Eyeshield21-TacticalManager-0.3.3-arm64.dmg",primary:!0},{label:"Win 설치형",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.3/Eyeshield21-TacticalManager-Setup-0.3.3-x64.exe",filename:"Eyeshield21-TacticalManager-Setup-0.3.3-x64.exe"},{label:"Win 포터블",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.3/Eyeshield21-TacticalManager-Portable-0.3.3-x64.exe",filename:"Eyeshield21-TacticalManager-Portable-0.3.3-x64.exe"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/eyeshield21/releases/download/v0.3.3/Eyeshield21-TacticalManager-0.3.3-android.apk",filename:"Eyeshield21-TacticalManager-0.3.3-android.apk"}],highlights:["야마토 타케루 원작 고증 보정(기본 4.40초 → 제왕의 차지 발동 시 4.20초 광속 돌파): 평상시 직선 주력은 4.4초로 4.2초 세나·신보다 0.2초 느리지만, [제왕의 차지]가 발동되면 무감속 4.2초 광속 영역으로 가속해 세나·신을 추격·격돌하도록 정밀 구현","전체 최상위 주력 계단 완성: 팬서(4.1s) > 세나·신(4.2s) > 봄 신(4.37s) > 야마토(4.4s, 제왕의 차지 시 4.2s+) > 리쿠(4.5s) > 아곤(4.6s) > 카케이(4.7s) > 타카·와트(4.8s) > 잇큐(4.89s) > 몬타(5.0s)"]},{version:"v0.3.2",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"이전 업데이트",downloads:[],highlights:["원작 러너별 0.1초 속도 서열 정밀 구현: 4.10초 팬서(세계 단독 최고속 1위) 언캡 해금 → 4.20초 세나(순간 컷백 가속 1위)·신(파워 겸비)·야마토(밸런스) → 4.50초 리쿠(로데오 스텝) → 4.60초 아곤(0.11초 초동 반응) 순으로 모든 러너의 최고속·가속 개성을 차등화",'만화 고증 "0.1초 차이로 뒤에선 못 잡는다" 추격 물리: 전방 수비수는 대각선 각도(Pursuit Angle)로 사이드라인을 강하게 차단하되, 이미 제쳐진 후방 추격자의 인위적 고무줄 보정을 제거해 4.1초 팬서가 4.2초 세나·신을 제치면 간발의 0.1초 차이로 터치다운하는 원작 구도 재현',"간발의 차 돌파 연출 팝업(⚡ 0.1초 차이 돌파!!) 추가 및 오픈필드 브레이크어웨이 최고속 해방"]},{version:"v0.3.1",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"이전 업데이트",downloads:[],highlights:["인플레이 상시 백토스·횡패스(Lateral Pitch) 도입: 스크리미지 라인 돌파 후나 패스 포구 뒤에도 옆·뒤로 따라붙는 동료([S 토스] 배지)에게 언제든 공을 토스 가능 — 단, 비-QB 선수가 수비 압박 속 장거리 토스 시 불안정한 토스 및 악송구 루즈볼 펌블 위험 발생!","런 속도 곡선 & 수비 오픈필드 추격 밸런스 재조정: 4.2초 광속 에이스와 4.8~5.3초 수비수 간 비현실적 속도 격차 압축, 볼캐리어 질주 피로도 현실화 및 CPU 세컨더리(CB/SS/LB) 추격 스프린트·대각선 사이드라인 차단 각도 강화","동료 피치 서포트 AI 추가: 볼캐리어 돌파 시 오프볼 스킬 동료와 핸드오프 후 QB가 전방 스토크 블로킹 또는 측면 백토스 지원 대형으로 자동 추종"]},{version:"v0.3.0",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"이전 업데이트",downloads:[],highlights:["3단계 히트스톱(Hit-stop) · 트라우마 카메라 셰이크 · 게임패드 듀얼 럼블 & 모바일 진동 도입: 강태클·색·펌블·인터셉트·격돌 승리 순간 45~85ms 정지 타격감과 만화 임팩트 링, 입력 버퍼링, 흔들림/진동 설정 추가","전수 코드 감사 P1 11건 · P2 28건 완결 수정: 2점 컨버전 실패 즉시 종료, 세이프티 프리킥·미스 FG 스팟·하프타임 타임아웃 리셋, 패드/터치 입력 디바이스 분리로 6키 패스 간섭 완전 제거, 패드 리매핑 시 키보드 6키 유지","패스 리스크 & 스탯 정밀화: 압박 롤아웃 딥볼·더블 커버리지 인터셉트 확률 및 유저 수비수 공중 경합 개방, 패스 캐치 후 전진 야드(YAC) 패서·리시버 동시 반영 및 리턴/턴오버 TD 분리 집계","필살기 맥락 가용성 HUD & 세이브 보호: 킥전용/패스전용/공중볼 필살기 맥락 표시·오발동 차단, 전 화면 키 안내 20곳 동적 통일, 쿠키 차단 브라우저 안전 실행 및 데스마치·다이너스티 중도이탈 패배 처리"]},{version:"v0.2.3",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"이전 업데이트",downloads:[],highlights:["FC 온라인식 6키(↑↓←→ + Q·W·E·A·S·D) 기본 조작 도입: 숫자키 없이 방향키로 지향하는 원버튼 패스(S 짧은/총알 · W 로빙), D 태클/불러시/파워드라이브/다이브, E 질주, A 추천 필살기, Q+방향키 비기 슬롯 1~4번 & Q+S/W/D/E 심화 전술 조합 지원","대원씨아이 정발판 전수 고증 감수 반영 & 필살기 111종 확장: 정발 팀명(태양 스핑크스 등)·선수명·대사·반도전 스코어(24-23)·무사시 복귀 시점 교정 및 18개 팀 공식 마스코트 한글명·만화 컷 격돌 연출(영문 스크림 말풍선·테이코쿠 황금+화이트 리터칭) 적용","콘고 아곤 0.11초 신속의 임펄스 초반응 시스템 및 상대 저급 필살기 실시간 카피(모방 발동) AI·컷인 구현","HD-2D 인게임 시인성 전면 개편: 비조작 선수 디밍 대비 강화, 내 조작 선수 1P 골드 비콘·진행 화살표, 볼캐리어 BALL 배지, 패스 타겟 지향선 하이라이트 및 비공식 팬게임 권리 고지 스플래시 추가"]},{version:"v0.2.2",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"이전 업데이트",downloads:[],highlights:["기본 조작 체계를 방향키(↑↓←→) 이동 + 알파벳(Z/X/C/V/Q 등) 스킬·전술 전용 키로 개편","환경 설정 → [조작 키 · 게임패드 설정]에서 프리셋(방향키 기본 · 방향키+ASDF · WASD) 및 키보드 개별 키 자유 리매핑(충돌 자동 스왑·자동 저장) 추가","Xbox/DualSense 게임패드 버튼·어깨버튼 조합(LB+A/B/X/Y)·L-스틱/십자키 이동 방식 및 감도(데드존) 커스터마이징 지원"]},{version:"v0.2.1",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"이전 업데이트",downloads:[],highlights:["전 플랫폼 화면 비율·반응형 전면 개선: 모바일 세로 전용 하단 터치 컨트롤 덱, Android APK/모바일 가로(390~430px 높이) 2열 타이틀·풀스크린 매치 최적화","코인토스·작전선택·일시정지·경기종료 팝업 및 스코어보드/하단 스킬바 모바일 잘림·줄바꿈 오류 완전 해결","Windows/macOS 데스크톱 앱 화면 해상도 자동 맞춤(workAreaSize 기준) 및 홈페이지 최신 버전 단일 다운로드 정리"]},{version:"v0.2.0",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"이전 업데이트",downloads:[],highlights:["스토리 캠페인 완전판 15챕터 확장(조쿠토·타이요·아미노·쿄신·반도·와세다 EX 추가) & 챕터별 ★3 마스터리(총 ★45)","클러치 명승부 시나리오 12종(S/A/B 랭크 평가) + 매일 시드가 바뀌는 일일 전술 챌린지 & 연속 출석 스트릭","엔드게임 로그라이크 [2,000km 데스마치 서바이벌]: 42팀 연전, 매 5스테이지 보스, 컨디션 이월 & 3택1 보급 특전 8종","106종 필살기 수집 도감(경기 발동 시 자동 등록) + 전체 업적 30종 + 감독 커리어 심화(1:1 비기 전수 멘토링·인박스 이벤트 15종 추가·영구결번 명예의 전당·유스 월드컵 올스타 초청전)"]},{version:"v0.1.5",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"이전 업데이트",downloads:[],highlights:["Windows/macOS/Android/Web 전 빌드 내장 실시간 업데이트 확인(UpdateChecker): 타이틀 진입 시 자동 확인 + [업데이트 확인] 메뉴 1클릭 수동 확인","새 버전 출시 시 상단 알림 배너와 OS별 맞춤 설치 파일(DMG/EXE/APK) 직접 다운로드 연결 지원","macOS/Windows 앱 상단 메뉴바(도움말 → 업데이트 확인...) 네이티브 업데이트 체크 다이얼로그 추가"]},{version:"v0.1.4",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"이전 업데이트",downloads:[],highlights:["리턴 플레이(킥오프·온사이드·펀트·인터셉트·펌블) 1st & 10 보장, 엔드존 인터셉트 터치백, Q1/Q3 0초 득점 후 킥오프 등 미식축구 룰 6건 정교화","커버 3·커버 4·존 블리츠 존 뎁스 보정, 포켓 패스러시 3.2초 점진 붕괴, 플리 플리커·크라이스트 크로스·플레이액션 AI 동작 개선","감독 모드(COACH_SIM) 키보드 Z/X/C/V·Q 필살기 활성화 및 킥오프 버튼 2-탭/홀드 차징 조작감 개선"]},{version:"v0.1.3",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"이전 업데이트",downloads:[],highlights:["원작 아이실드 21·NFL 실전 공격·트릭 전술 9종(플리 플리커·훅 앤 래더·데빌 드래곤플라이·크라이스트 크로스·헤일 데빌 메리 등)과 수비 전술 6종(커버 3·커버 4·존 블리츠·오죠 더블 A·에이스 스파이·범프 앤 런) 추가","프리-스냅 제트 모션(M 키 / 화면 버튼)으로 스냅 전 수비 맨투맨·존 판독 지원","작전판 카테고리 필터 탭(전체/런/패스/트릭·특수, 수비 탭) UI 개편"]},{version:"v0.1.2",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"이전 업데이트",downloads:[],highlights:["실제 4.2초 대시 감각에 맞춰 기본 이동·패스 전개 속도를 전반적으로 하향 및 밸런스 재조정 (0.78x)","필살기 카테고리별 고유 동작·VFX 분리 (데빌 4 디멘션 백스텝 후 전방 컷백, 패스·에어리얼·라인맨·차지·블리츠 구분)","아군·상대 AI 모두 상황 판단에 따라 컨텍스트 필살기를 능동 발동하고 웹 포털 내 즉시 플레이(./play/) 지원"]},{version:"v0.1.1",date:"2026. 11. 25.",isLatest:!1,platform:"Win .exe · macOS .dmg · Android .apk · Web",sizeText:"EXE 130 MB / APK 18 MB",downloads:[],highlights:["대원씨아이 정발판 기준 필살기 명칭 교정 (데빌 4 디멘션, 제왕의 차지, 무중력 런, 스파이더 포이즌)","KBO 다이아고딕 Bold & Paperlogy Bold 오프라인 폰트 내장 및 이탤릭 컷인 타이틀 업그레이드","Windows x64(Setup/Portable .exe) 및 Android 가로 모드 터치(.apk) 멀티 플랫폼 패키징 추가"]},{version:"v0.1.0",date:"2026. 11. 24.",isLatest:!1,platform:"macOS ARM64 DMG",sizeText:"130 MB",downloads:[],highlights:["Electron 45 + 커스텀 es21:// 프로토콜 기반 첫 macOS 설치용 DMG 패키지 출시","세나 #21 도트 리터칭 앱 아이콘, 오리지널 BGM·효과음, 원작 스토리 9챕터 수록"]}],Te=[{question:'캐릭터별 "전술 이해도(Football IQ)"와 감독 지휘(AI) 모드는 어떻게 작동하나요?',answer:"모든 선수에게 천재 지략가·야생 본능형·노련한 실전파·실전 성장형·단세포 직진형·풋볼 초짜 6성향 전술 이해도가 부여되어, 경기 중 트릭/펌프페이크 간파·헛걸음, 예측 추격 각도, 빈 공간 옵션 루트, 기습 블리츠 차단이 캐릭터답게 달라집니다. 스토리 진행이나 [스쿼드 · 트레이닝 → 전술 미팅] 훈련으로 이해도를 직접 육성할 수 있으며, 경기 상단 [감독 지휘 (AI)] 토글을 켜면 전 포지션을 AI에게 맡기고 플레이콜에만 집중할 수도 있습니다."},{question:"배경음악(BGM) 변경이나 애니메이션 OST · 유튜브 음악 재생은 어떻게 하나요?",answer:"별도 설정 없이도 게임 실행 순간부터 타이틀·스토리 챕터·일반전(Breakthrough)·라이벌전(BLAZE LINE)·데스마치(Dang Dang)·결승전(불꽃의 러닝백)·승리(Run to Win!) 등 경기 상황에 맞춰 애니메이션 OST 12선이 알아서 자동 재생·전환됩니다. [환경 설정 → 오디오]에 원하는 유튜브 링크를 등록해 두면 다음 실행부터도 자동으로 내 BGM 목록이 순환 재생되며, 오프라인 내장 록 BGM 9곡으로도 언제든 전환할 수 있습니다."},{question:"공격할 때와 수비할 때 조작키가 어떻게 다른가요?",answer:"왼손 5키(Q·E·A·S·D)와 방향키만으로 공수 모두 똑같이 조작합니다! [Q]=캐릭터·타겟 즉시 변경(공격 스냅 전 QB→세나→몬타→쿠리타 순환 / 수비 최단거리 선수 전환), [A]=추천 필살기(프리스냅 반전) + [A+←↑→↓]=비기 1~4번 발동, [E]=달리기(홀드) + E 누른 채 [S]=로빙패스·볼보호·하드카운트 / [D]=전력 다이브·태클·공버리기·타임아웃 / [Q]=라인맨(OL·DL) 전환 / [A]=오더블, [S]=스냅·패스·백토스·패스요청(수비 보조전환), [D]=돌파·점프캐치·페이크(수비 태클·점프인터셉트·헛! 점프)."},{question:'macOS에서 "손상된 앱" 또는 확인되지 않은 개발자 경고가 뜰 때',answer:"개인 빌드(Ad-hoc 서명)로 배포되어 Apple 공증 전에는 보안 경고가 뜰 수 있습니다. Applications 폴더로 옮긴 뒤 터미널에서 아래 명령어를 한 번 실행하면 바로 열립니다."},{question:"Windows SmartScreen 또는 Android 앱 설치 경고가 뜰 때",answer:'개인 개발자 서명 빌드이므로 Windows에서는 "추가 정보 → 실행", Android에서는 설정에서 "출처를 알 수 없는 앱 설치 허용"을 켜면 정상적으로 설치 및 실행됩니다.'}];function y(e,t=18,n=""){return`<svg class="icon ${n}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}const r={home:(e=18)=>y('<path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /><path d="M9.5 20v-6h5v6" />',e),playSolid:(e=16)=>`<svg class="icon" width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20" /></svg>`,film:(e=18)=>y('<rect x="2" y="4" width="20" height="16" rx="2.5" /><path d="M7 4v16" /><path d="M17 4v16" /><path d="M2 12h20" /><path d="M2 8h5" /><path d="M2 16h5" /><path d="M17 8h5" /><path d="M17 16h5" />',e),grid:(e=18)=>y('<rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />',e),download:(e=18)=>y('<path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />',e),sun:(e=17)=>y('<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="M4.93 4.93l1.41 1.41" /><path d="M17.66 17.66l1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="M6.34 17.66l-1.41 1.41" /><path d="M19.07 4.93l-1.41 1.41" />',e),moon:(e=17)=>y('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />',e),monitor:(e=18)=>y('<rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" />',e),smartphone:(e=18)=>y('<rect x="6" y="2" width="12" height="20" rx="2" /><path d="M12 18h.01" />',e),globe:(e=18)=>y('<circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />',e),cube:(e=18)=>y('<path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" /><path d="M12 22V12" /><path d="M20.5 7L12 12 3.5 7" />',e),external:(e=15)=>y('<path d="M15 3h6v6" /><path d="M10 14L21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />',e),close:(e=18)=>y('<path d="M18 6L6 18" /><path d="M6 6l12 12" />',e),arrowLeft:(e=18)=>y('<path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />',e),arrowRight:(e=18)=>y('<path d="M5 12h14" /><path d="M12 5l7 7-7 7" />',e),chevronDown:(e=16)=>y('<path d="M6 9l6 6 6-6" />',e),copy:(e=15)=>y('<rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />',e),check:(e=15)=>y('<path d="M20 6L9 17l-5-5" />',e),menu:(e=20)=>y('<path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" />',e),messageSquare:(e=18)=>y('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />',e),gamepad:(e=18)=>y('<rect x="2" y="6" width="20" height="12" rx="4" /><path d="M6 12h4" /><path d="M8 10v4" /><circle cx="15.5" cy="11" r="0.9" fill="currentColor" /><circle cx="18" cy="13" r="0.9" fill="currentColor" />',e),refresh:(e=15)=>y('<path d="M23 4v6h-6" /><path d="M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10" /><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />',e),share:(e=15)=>y('<circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.59 13.51l6.83 3.98" /><path d="M15.41 6.51l-6.82 3.98" />',e)},ae="darkrabbitkr-oss/eyeshield21",we=`https://api.github.com/repos/${ae}/issues?state=all&per_page=30`,Se=`https://github.com/${ae}/issues/new`,J=`https://github.com/${ae}/issues`,Ae="https://youtu.be/pjWFmug5nX4",pe="dr-es21-board-cache-v1",Pe=6e4,z={notice:{label:"공지",badgeClass:"board-badge-notice"},bug:{label:"버그 제보",badgeClass:"board-badge-bug",prefix:"[버그]",titlePlaceholder:"예: 4쿼터 종료 직전 패스 후 진행이 멈춤",bodyPlaceholder:"발생한 상황, 재현 순서, 사용 중인 기기/환경을 자세히 적어주세요."},typo:{label:"오타 · 고증",badgeClass:"board-badge-typo",prefix:"[오타/고증]",titlePlaceholder:"예: 원작 필살기 이름 또는 팀 로스터 오타 제보",bodyPlaceholder:"오타가 보이는 화면 위치와 올바른 표기를 알려주세요."},feature:{label:"업데이트 희망",badgeClass:"board-badge-feature",prefix:"[업데이트 희망]",titlePlaceholder:"예: 새 작전 플레이 추가 또는 편의 기능 제안",bodyPlaceholder:"추가되길 원하는 기능, 전술, 밸런스 의견을 적어주세요."},feedback:{label:"자유 의견",badgeClass:"board-badge-feedback",prefix:"[의견]",titlePlaceholder:"예: 플레이 소감 및 전체적인 의견",bodyPlaceholder:"게임을 즐기며 느낀 점이나 응원의 메시지를 남겨주세요."}},De=["bug","typo","feature","feedback"];function I(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function me(e){const t=e.trim();return t?I(t).replace(/\r?\n/g,"<br />"):'<span class="board-empty-inline">작성된 본문 내용이 없습니다.</span>'}function ge(e){return e==="darkrabbitkr-oss"?"Darkrabbit (개발자)":e||"익명"}function ue(e){if(!e)return"";const t=/^(\d{4})-(\d{2})-(\d{2})/.exec(e);return t?`${t[1]}. ${t[2]}. ${t[3]}.`:e.slice(0,10)}function We(e){const t=new Set((Array.isArray(e)?e:[]).map(n=>String((n==null?void 0:n.name)??"").trim().toLowerCase()).filter(Boolean));return t.has("notice")?"notice":t.has("bug")?"bug":t.has("typo")?"typo":t.has("feature")?"feature":"feedback"}function ye(e){return[...e].sort((t,n)=>{const h=t.category==="notice"?0:1,l=n.category==="notice"?0:1;if(h!==l)return h-l;const d=t.state==="open"?0:1,b=n.state==="open"?0:1;return d!==b?d-b:n.number-t.number})}async function Be(e=!1){if(!e)try{const d=sessionStorage.getItem(pe);if(d){const b=JSON.parse(d);if(b&&typeof b.fetchedAt=="number"&&Array.isArray(b.issues)&&Date.now()-b.fetchedAt<Pe)return ye(b.issues)}}catch{}const t=await fetch(we,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`GitHub Issues API HTTP ${t.status}`);const n=await t.json(),h=(Array.isArray(n)?n:[]).filter(d=>!d.pull_request&&typeof d.number=="number").map(d=>{var b;return{id:Number(d.id??0),number:Number(d.number??0),title:String(d.title??""),body:String(d.body??""),state:d.state==="closed"?"closed":"open",category:We(d.labels),author:String(((b=d.user)==null?void 0:b.login)??""),createdAt:String(d.created_at??""),comments:Number(d.comments??0)||0,commentsUrl:String(d.comments_url??""),htmlUrl:String(d.html_url??J)}}),l=ye(h);try{sessionStorage.setItem(pe,JSON.stringify({fetchedAt:Date.now(),issues:l}))}catch{}return l}async function Le(e){if(!e)return[];const t=await fetch(e,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`Comments HTTP ${t.status}`);const n=await t.json();return(Array.isArray(n)?n:[]).map(h=>{var l;return{id:Number(h.id??0),author:String(((l=h.user)==null?void 0:l.login)??""),createdAt:String(h.created_at??""),body:String(h.body??"")}})}function Oe(e){const t=z[e.category],n=e.title.trim(),h=n.startsWith("[")||!t.prefix?n:`${t.prefix} ${n}`,l=e.body.trim(),d=[`- 카테고리: ${t.label}`,`- 실행 환경: ${e.platform}`,`- 게임 버전: ${e.latestVersion}`,"","### 상세 내용",l||"(내용을 입력해 주세요)"].join(`
`),b=new URLSearchParams({labels:e.category,title:h,body:d});return`${Se}?${b.toString()}`}function $e(e,t){let n=[],h=!0,l=null,d="all",b="bug";const S=new Set,B=new Map,p=new Set,m=new Map;e.innerHTML=`
    <div class="section-header">
      <div>
        <h2 class="section-title">제보 · 의견 게시판</h2>
        <p class="section-desc">버그·오타 제보, 원작 고증 수정, 업데이트 희망 사항을 자유롭게 남겨주세요. 등록된 글과 반영 상태가 실시간으로 표시됩니다.</p>
      </div>
      <div class="board-header-actions">
        <button class="btn-chip btn-chip-secondary" id="board-refresh-btn" type="button">
          ${r.refresh(14)}
          <span>새로고침</span>
        </button>
        <a class="btn-chip btn-chip-secondary" href="${J}" target="_blank" rel="noopener noreferrer">
          <span>GitHub 전체 보기</span>
          ${r.external(13)}
        </a>
      </div>
    </div>

    <div class="board-grid">
      <div class="board-feed-col">
        <div class="filter-pills" id="board-filters" role="group" aria-label="게시판 카테고리 필터"></div>
        <div class="board-status-banner" id="board-status-banner" hidden></div>
        <div class="board-post-list" id="board-post-list" aria-live="polite"></div>
      </div>

      <aside class="board-composer-col" aria-label="새 제보 작성">
        <div class="board-composer-head">
          <h3>새 제보 · 의견 쓰기</h3>
          <p>작성 후 아래 버튼을 누르면 입력한 내용이 그대로 채워진 GitHub 등록 화면이 열립니다.</p>
        </div>

        <form id="board-composer-form" class="board-form" novalidate>
          <div class="board-field">
            <span class="board-label">카테고리</span>
            <div class="board-cat-pills" id="board-composer-cats" role="radiogroup" aria-label="제보 카테고리 선택">
              ${De.map((c,s)=>`
                  <button
                    type="button"
                    class="board-cat-btn ${s===0?"is-active":""}"
                    data-cat="${c}"
                    role="radio"
                    aria-checked="${s===0?"true":"false"}"
                  >
                    ${z[c].label}
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="board-field">
            <label class="board-label" for="board-platform">실행 환경 <span class="tabular">(${I(t)})</span></label>
            <select id="board-platform" class="board-input board-select">
              <option value="Web (브라우저)">Web (브라우저)</option>
              <option value="Windows (EXE)">Windows (EXE)</option>
              <option value="macOS (DMG)">macOS (DMG)</option>
              <option value="Android (APK)">Android (APK)</option>
              <option value="기타 / 공통">기타 / 공통</option>
            </select>
          </div>

          <div class="board-field">
            <label class="board-label" for="board-title">제목</label>
            <input
              id="board-title"
              class="board-input"
              type="text"
              maxlength="100"
              required
              placeholder="${I(z.bug.titlePlaceholder)}"
            />
          </div>

          <div class="board-field">
            <label class="board-label" for="board-body">상세 내용</label>
            <textarea
              id="board-body"
              class="board-input board-textarea"
              rows="5"
              maxlength="2000"
              placeholder="${I(z.bug.bodyPlaceholder)}"
            ></textarea>
          </div>

          <p class="board-form-error" id="board-form-error" role="alert" hidden></p>

          <button class="btn-primary board-submit-btn" type="submit">
            ${r.messageSquare(16)}
            <span>GitHub에 글 등록하기</span>
            ${r.external(14)}
          </button>
        </form>

        <div class="board-alt-box">
          <strong>GitHub 계정이 없으신가요?</strong>
          <p>로그인 없이 공식 유튜브 영상 댓글로 제보하셔도 확인 후 게임에 반영합니다.</p>
          <a class="btn-chip btn-chip-secondary" href="${Ae}" target="_blank" rel="noopener noreferrer">
            <span>유튜브 댓글로 제보하기 (@Darkrabbit-kr)</span>
            ${r.external(13)}
          </a>
        </div>
      </aside>
    </div>
  `;const f=e.querySelector("#board-filters"),K=e.querySelector("#board-status-banner"),L=e.querySelector("#board-post-list"),A=e.querySelector("#board-refresh-btn"),P=e.querySelector("#board-composer-form"),G=e.querySelector("#board-platform"),M=e.querySelector("#board-title"),O=e.querySelector("#board-body"),C=e.querySelector("#board-form-error"),H=[...e.querySelectorAll("#board-composer-cats .board-cat-btn")];function X(c){return c==="all"?n.length:n.filter(s=>s.category===c).length}function E(){if(!f)return;const c=[{key:"all",label:"전체"},{key:"bug",label:"버그 제보"},{key:"typo",label:"오타 · 고증"},{key:"feature",label:"업데이트 희망"},{key:"feedback",label:"자유 의견"}];f.innerHTML=c.map(s=>`
          <button
            type="button"
            class="filter-btn ${d===s.key?"is-active":""}"
            data-board-filter="${s.key}"
          >
            ${s.label} <span class="tabular">${X(s.key)}</span>
          </button>
        `).join("")}function D(c){if(c.comments===0)return"";if(p.has(c.number))return'<div class="board-comments-state">댓글을 불러오는 중...</div>';const s=m.get(c.number);if(s)return`<div class="board-comments-state">댓글을 불러오지 못했습니다 (${I(s)}). GitHub에서 직접 확인해 주세요.</div>`;const g=B.get(c.number);return!g||g.length===0?"":`
      <div class="board-comments-list">
        <div class="board-comments-heading tabular">댓글 ${g.length}</div>
        ${g.map(k=>`
              <div class="board-comment-item">
                <div class="board-comment-meta">
                  <strong>${I(ge(k.author))}</strong>
                  <span class="tabular">${I(ue(k.createdAt))}</span>
                </div>
                <div class="board-comment-body">${me(k.body)}</div>
              </div>
            `).join("")}
      </div>
    `}function x(){if(!L||!K)return;if(l?(K.hidden=!1,K.innerHTML=`
        <span>게시글 목록을 불러오는 중 일시적인 오류가 발생했습니다 (${I(l)}).</span>
        <a href="${J}" target="_blank" rel="noopener noreferrer">GitHub에서 직접 보기</a>
      `):(K.hidden=!0,K.innerHTML=""),h){L.innerHTML=`
        <div class="board-empty-card">
          <span>게시판 글을 불러오는 중입니다...</span>
        </div>
      `;return}const c=d==="all"?n:n.filter(s=>s.category===d);if(c.length===0){L.innerHTML=`
        <div class="board-empty-card">
          <strong>${d==="all"?"등록된 글이 아직 없습니다.":"선택한 카테고리에 등록된 글이 아직 없습니다."}</strong>
          <p>오른쪽 작성 양식에서 첫 번째 제보나 의견을 남겨보세요!</p>
        </div>
      `;return}L.innerHTML=c.map(s=>{const g=z[s.category],k=S.has(s.number),$=s.category==="notice"?s.state==="closed"?"보관 공지":"필독 공지":s.state==="closed"?"반영 완료":"접수 중",Y=s.state==="closed"?"board-state-closed":s.category==="notice"?"board-state-notice":"board-state-open";return`
          <article class="board-post ${s.category==="notice"?"is-notice":""}" data-issue-number="${s.number}">
            <button
              type="button"
              class="board-post-head"
              data-toggle-issue="${s.number}"
              aria-expanded="${k?"true":"false"}"
            >
              <div class="board-post-main">
                <div class="board-post-badges">
                  <span class="board-badge ${g.badgeClass}">${g.label}</span>
                  <span class="board-state ${Y}">${$}</span>
                  <span class="board-issue-num tabular">#${s.number}</span>
                </div>
                <h3 class="board-post-title">${I(s.title)}</h3>
                <div class="board-post-meta">
                  <span>${I(ge(s.author))}</span>
                  <span aria-hidden="true">·</span>
                  <span class="tabular">${I(ue(s.createdAt))}</span>
                  <span aria-hidden="true">·</span>
                  <span class="tabular">댓글 ${s.comments}</span>
                </div>
              </div>
              <span class="board-chevron ${k?"is-open":""}">${r.chevronDown(16)}</span>
            </button>
            <div class="board-post-body" ${k?"":"hidden"}>
              <div class="board-post-content">${me(s.body)}</div>
              ${D(s)}
              <div class="board-post-actions">
                <a class="btn-chip btn-chip-secondary" href="${I(s.htmlUrl)}" target="_blank" rel="noopener noreferrer">
                  <span>GitHub에서 댓글 달기</span>
                  ${r.external(13)}
                </a>
              </div>
            </div>
          </article>
        `}).join("")}async function W(c){if(!(c.comments===0||B.has(c.number)||p.has(c.number))){p.add(c.number),m.delete(c.number),x();try{const s=await Le(c.commentsUrl);B.set(c.number,s)}catch(s){m.set(c.number,s instanceof Error?s.message:"요청 오류")}finally{p.delete(c.number),x()}}}async function Q(c=!1){h=!0,l=null,A&&(A.disabled=!0),E(),x();try{n=await Be(c)}catch(s){l=s instanceof Error?s.message:"네트워크 오류",n=[]}finally{h=!1,A&&(A.disabled=!1),E(),x()}}f==null||f.addEventListener("click",c=>{const s=c.target.closest("[data-board-filter]");s&&(d=s.dataset.boardFilter||"all",E(),x())}),L==null||L.addEventListener("click",c=>{const s=c.target.closest("[data-toggle-issue]");if(!s)return;const g=Number(s.dataset.toggleIssue);if(Number.isFinite(g))if(S.has(g))S.delete(g),x();else{S.add(g),x();const k=n.find($=>$.number===g);k&&W(k)}}),A==null||A.addEventListener("click",()=>{B.clear(),Q(!0)}),H.forEach(c=>{c.addEventListener("click",()=>{const s=c.dataset.cat;if(!s)return;b=s,H.forEach(k=>{const $=k===c;k.classList.toggle("is-active",$),k.setAttribute("aria-checked",$?"true":"false")});const g=z[s];M&&g.titlePlaceholder&&(M.placeholder=g.titlePlaceholder),O&&g.bodyPlaceholder&&(O.placeholder=g.bodyPlaceholder)})}),P==null||P.addEventListener("submit",c=>{c.preventDefault();const s=(M==null?void 0:M.value.trim())??"",g=(O==null?void 0:O.value.trim())??"",k=(G==null?void 0:G.value)??"Web (브라우저)";if(!s){C&&(C.hidden=!1,C.textContent="제목을 한 줄 이상 입력해 주세요."),M==null||M.focus();return}C&&(C.hidden=!0,C.textContent="");const $=Oe({category:b,platform:k,latestVersion:t,title:s,body:g});P.dataset.lastIssueUrl=$,window.open($,"_blank","noopener,noreferrer")}),Q(!1)}const U="dr-owner-stats",fe="dr-es21-dl-cache-v2",Ie=6e4,Ke="https://api.github.com/repos/darkrabbitkr-oss/eyeshield21/releases?per_page=100";function j(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ge(e){const t=e.toLowerCase();return t.includes("-setup-")&&t.endsWith(".exe")?"Win 설치형":t.includes("-portable-")&&t.endsWith(".exe")?"Win 포터블":t.endsWith(".dmg")?"macOS DMG":t.endsWith(".apk")?"Android APK":e}function Ce(){try{const e=new URL(window.location.href),t=e.searchParams.get("stats");return t==="1"||t==="true"?(localStorage.setItem(U,"1"),e.searchParams.delete("stats"),window.history.replaceState({},"",e.pathname+e.search+e.hash)):(t==="0"||t==="false")&&(localStorage.removeItem(U),e.searchParams.delete("stats"),window.history.replaceState({},"",e.pathname+e.search+e.hash)),localStorage.getItem(U)==="1"}catch{return!1}}function ve(e){try{e?localStorage.setItem(U,"1"):localStorage.removeItem(U)}catch{}}function ke(){try{return localStorage.getItem(U)==="1"}catch{return!1}}async function He(e=!1){if(!e)try{const m=sessionStorage.getItem(fe);if(m){const f=JSON.parse(m);if(f&&typeof f.fetchedAt=="number"&&Date.now()-f.fetchedAt<Ie)return f}}catch{}const t=await fetch(Ke,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`GitHub API HTTP ${t.status}`);const n=await t.json(),h={winSetup:0,winPortable:0,macDmg:0,androidApk:0,other:0},l={winSetup:0,winPortable:0,macDmg:0,androidApk:0,other:0};let d=0,b=0,S=0;const B=(Array.isArray(n)?n:[]).map(m=>{const f=String(m.tag_name??""),K=m.published_at?m.published_at.slice(0,10):"",L=Array.isArray(m.assets)?m.assets:[],A=L.map(H=>Number(H.download_count??0)||0),P=A.length>=2?Math.min(...A):0;let G=0,M=0,O=0;const C=L.map(H=>{const X=String(H.name??""),E=Number(H.download_count??0)||0,D=Math.max(0,E-P),x=E-D;G+=E,M+=D,O+=x,d+=E,b+=D,S+=x;const W=X.toLowerCase();return W.includes("-setup-")&&W.endsWith(".exe")?(h.winSetup+=E,l.winSetup+=D):W.includes("-portable-")&&W.endsWith(".exe")?(h.winPortable+=E,l.winPortable+=D):W.endsWith(".dmg")?(h.macDmg+=E,l.macDmg+=D):W.endsWith(".apk")?(h.androidApk+=E,l.androidApk+=D):(h.other+=E,l.other+=D),{label:Ge(X),name:X,count:E,humanCount:D}});return{tag:f,publishedAt:K,total:G,humanTotal:M,botTotal:O,botSweepPerAsset:P,assets:C}}),p={total:d,humanTotal:b,botTotal:S,byPlatform:h,humanByPlatform:l,releases:B,fetchedAt:Date.now()};try{sessionStorage.setItem(fe,JSON.stringify(p))}catch{}return p}function Re(e){try{return new Date(e).toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return""}}async function ee(e,t,n,h=!1){var l,d,b,S,B;e.hidden=!1,e.innerHTML=`
    <div class="owner-stats-head">
      <div>
        <span class="pill pill-gold">OWNER STATS · 비공개 뷰</span>
        <h3 class="owner-stats-title">실시간 누적 다운로드 현황</h3>
      </div>
      <div class="owner-stats-actions">
        <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
      </div>
    </div>
    <p class="owner-stats-status">GitHub 릴리스 다운로드 집계를 불러오는 중...</p>
  `,(l=e.querySelector("#owner-stats-hide"))==null||l.addEventListener("click",n);try{const p=await He(h);if(!ke())return;t&&(t.textContent=`실유저 다운로드 ${p.humanTotal.toLocaleString("ko-KR")}회 (원본 ${p.total.toLocaleString("ko-KR")})`,t.hidden=!1),e.innerHTML=`
      <div class="owner-stats-head">
        <div>
          <span class="pill pill-gold">OWNER STATS · 본인 브라우저 전용 (Alt+Shift+D)</span>
          <h3 class="owner-stats-title">실시간 누적 다운로드 현황 (일괄 봇 스캔 차감)</h3>
          <p class="owner-stats-meta">GitHub Releases 실측 · 4개 OS 일괄 크롤링(min 공통분 -${p.botTotal.toLocaleString("ko-KR")}회) 제외 실유저 추정 · 갱신 ${j(Re(p.fetchedAt))}</p>
        </div>
        <div class="owner-stats-actions">
          <button class="btn-chip" id="owner-stats-refresh" type="button">${r.download(13)}<span>새로고침</span></button>
          <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
        </div>
      </div>

      <div class="owner-kpi-grid">
        <div class="owner-kpi-cell owner-kpi-total">
          <span class="spec-label">실유저 추정 누적</span>
          <strong class="owner-kpi-val tabular">${p.humanTotal.toLocaleString("ko-KR")}회</strong>
          <span class="owner-kpi-sub tabular">원본 ${p.total.toLocaleString("ko-KR")}회 · 봇 -${p.botTotal.toLocaleString("ko-KR")}</span>
        </div>
        <div class="owner-kpi-cell">
          <span class="spec-label">Win 설치형</span>
          <strong class="owner-kpi-val tabular">${p.humanByPlatform.winSetup.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${p.byPlatform.winSetup.toLocaleString("ko-KR")}</span>
        </div>
        <div class="owner-kpi-cell">
          <span class="spec-label">Win 포터블</span>
          <strong class="owner-kpi-val tabular">${p.humanByPlatform.winPortable.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${p.byPlatform.winPortable.toLocaleString("ko-KR")}</span>
        </div>
        <div class="owner-kpi-cell">
          <span class="spec-label">macOS DMG</span>
          <strong class="owner-kpi-val tabular">${p.humanByPlatform.macDmg.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${p.byPlatform.macDmg.toLocaleString("ko-KR")}</span>
        </div>
        <div class="owner-kpi-cell">
          <span class="spec-label">Android APK</span>
          <strong class="owner-kpi-val tabular">${p.humanByPlatform.androidApk.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${p.byPlatform.androidApk.toLocaleString("ko-KR")}</span>
        </div>
      </div>

      <div class="owner-release-breakdown">
        ${p.releases.map(m=>`
          <div class="owner-rel-row${m.humanTotal>0?" owner-rel-row-active":""}">
            <div class="owner-rel-head">
              <strong class="tabular">${j(m.tag)}</strong>
              <span class="owner-rel-total${m.humanTotal===0?" owner-rel-total-zero":""} tabular">실유저 ${m.humanTotal.toLocaleString("ko-KR")}회</span>
              <span class="owner-rel-raw tabular">(원본 ${m.total.toLocaleString("ko-KR")} · 봇 -${m.botTotal.toLocaleString("ko-KR")})</span>
            </div>
            <div class="owner-rel-chips">
              ${m.assets.map(f=>`<span class="owner-asset-chip${f.humanCount>0?" owner-asset-chip-human":""} tabular" title="${j(f.name)} (GitHub 원본 ${f.count}회, 일괄 봇스캔 -${m.botSweepPerAsset}회)">${j(f.label)} <b>${f.humanCount.toLocaleString("ko-KR")}</b><small>(원본 ${f.count.toLocaleString("ko-KR")})</small></span>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    `,(d=e.querySelector("#owner-stats-refresh"))==null||d.addEventListener("click",()=>{ee(e,t,n,!0)}),(b=e.querySelector("#owner-stats-hide"))==null||b.addEventListener("click",n)}catch(p){const m=p instanceof Error?p.message:"요청 실패";e.innerHTML=`
      <div class="owner-stats-head">
        <div>
          <span class="pill pill-gold">OWNER STATS · 본인 브라우저 전용</span>
          <h3 class="owner-stats-title">다운로드 통계를 불러오지 못했습니다</h3>
          <p class="owner-stats-meta">${j(m)} (잠시 후 새로고침해 주세요)</p>
        </div>
        <div class="owner-stats-actions">
          <button class="btn-chip" id="owner-stats-refresh" type="button">새로고침</button>
          <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
        </div>
      </div>
    `,(S=e.querySelector("#owner-stats-refresh"))==null||S.addEventListener("click",()=>{ee(e,t,n,!0)}),(B=e.querySelector("#owner-stats-hide"))==null||B.addEventListener("click",n)}}const Me="es21-portal-theme";function _e(){try{const e=localStorage.getItem(Me);if(e==="light"||e==="dark")return e}catch{}return"dark"}function Ee(e,t,n=!1){const h=new URLSearchParams({rel:"0",playsinline:"1"});return n&&h.set("autoplay","1"),`<iframe src="https://www.youtube.com/embed/${e}?${h.toString()}" title="${t}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`}function Xe(e){return e.youtubeId?e.aspect==="9/16"?`https://www.youtube.com/shorts/${e.youtubeId}`:`https://youtu.be/${e.youtubeId}`:""}function Ne(e){return e.youtubeId?Ee(e.youtubeId,e.title,!1):`<video controls playsinline preload="metadata" poster="${e.poster}" src="${e.localSrc}"></video>`}function Fe(e){return e==="windows"||e==="macos"?r.monitor(15):e==="android"?r.smartphone(15):e==="web"?r.globe(15):r.cube(15)}function ze(){const e=typeof navigator<"u"?navigator.userAgent:"";return/Android/i.test(e)?{label:"Android APK 받기",href:u.apkDirectUrl,filename:u.apkFilename}:/Windows|Win64|WOW64/i.test(e)?{label:"Windows EXE 받기",href:u.winSetupUrl,filename:u.winSetupFilename}:{label:"macOS DMG 받기",href:u.dmgDirectUrl,filename:u.dmgFilename}}function Z(e,t,n={}){const h=n.secondary?"btn-chip btn-chip-secondary":"btn-chip";if(n.downloadFilename)return`<a class="${h}" href="${t}" download="${n.downloadFilename}">${r.download(13)}<span>${e}</span></a>`;const l=n.external?'target="_blank" rel="noopener noreferrer"':"";return`<a class="${h}" href="${t}" ${l}><span>${e}</span>${r.external(13)}</a>`}function Ue(){var k,$,Y,te,ie,se,le,re,de,ne,oe,ce,he;const e=document.getElementById("app");if(!e)return;let t=_e(),n=F[0].id,h="all",l=null,d=!1,b=!1;const S=ze();document.documentElement.setAttribute("data-theme",t),e.innerHTML=`
    <header class="mobile-bar">
      <a class="mobile-brand" href="#discover">
        <img src="./media/icon.png" alt="아이실드 21 아이콘" />
        <span>${u.shortTitle}</span>
      </a>
      <div class="mobile-actions">
        <button class="icon-btn" id="mobile-theme-btn" type="button" aria-label="테마 전환">
          ${t==="dark"?r.sun(17):r.moon(17)}
        </button>
        <button class="icon-btn" id="mobile-menu-btn" type="button" aria-label="메뉴 열기">
          ${r.menu(19)}
        </button>
      </div>
    </header>

    <div class="portal-shell">
      <aside class="sidebar" id="portal-sidebar" aria-label="주요 탐색">
        <a class="brand-lockup" href="#discover">
          <img class="brand-icon" src="./media/icon.png" alt="아이실드 21 앱 아이콘" />
          <div class="brand-copy">
            <span class="brand-name">${u.shortTitle}</span>
            <span class="brand-tag">택티컬 풋볼 매니저</span>
          </div>
        </a>

        <nav class="nav-group" id="sidebar-nav">
          <a class="nav-link is-active" href="#discover" data-nav="discover">${r.home(17)}<span>홈 · 소개</span></a>
          <a class="nav-link" href="#systems" data-nav="systems">${r.cube(17)}<span>핵심 시스템</span></a>
          <a class="nav-link" href="#controls" data-nav="controls">${r.gamepad(17)}<span>조작 가이드</span></a>
          <a class="nav-link" href="#videos" data-nav="videos">${r.film(17)}<span>영상관</span></a>
          <a class="nav-link" href="#editions" data-nav="editions">${r.monitor(17)}<span>플랫폼</span></a>
          <a class="nav-link" href="#preview" data-nav="preview">${r.grid(17)}<span>미리보기</span></a>
          <a class="nav-link" href="#downloads" data-nav="downloads">${r.download(17)}<span>다운로드</span></a>
          <a class="nav-link" href="#board" data-nav="board">${r.messageSquare(17)}<span>제보 · 게시판</span></a>
        </nav>

        <div class="sidebar-spacer"></div>

        <div class="sidebar-actions">
          <a class="repo-link" href="https://darkrabbitkr-oss.github.io/">
            <span class="theme-btn-left">${r.globe(15)}<span>Darkrabbit 게임 목록</span></span>
            ${r.arrowRight(14)}
          </a>
          <button class="theme-btn" id="theme-toggle-btn" type="button">
            <span class="theme-btn-left">
              <span id="theme-icon-slot">${t==="dark"?r.moon(16):r.sun(16)}</span>
              <span id="theme-label-slot">${t==="dark"?"다크 스타디움":"라이트 데이"}</span>
            </span>
            <span class="pill tabular">${u.latestVersion}</span>
          </button>
        </div>
      </aside>

      <main class="main-content" id="main-content">
        <section id="discover" class="page-section">
          <div class="hero-card">
            <img class="hero-bg-pixel" src="./media/bg_eyeshield21_pixel.png" alt="데이몬 데빌 배츠 픽셀 키비주얼" />
            <div class="hero-scrim"></div>
            <div class="hero-inner">
              <img class="hero-logo-img" src="./media/logo_eyeshield21_emblem.png" alt="아이실드 21 로고" />
              <h1 class="hero-title">${u.heroHeadline}</h1>
              <p class="hero-copy">${u.heroDescription}</p>
              <div class="hero-cta-row">
                <a class="btn-primary" href="./play/" target="_blank" rel="noopener noreferrer">
                  ${r.playSolid(14)}
                  <span>웹에서 바로 플레이</span>
                </a>
                <button class="btn-secondary" id="open-hero-trailer" type="button">
                  ${r.film(15)}
                  <span>소개 영상 · ${F[0].duration}</span>
                </button>
                <a class="btn-secondary" href="#controls">
                  ${r.gamepad(16)}
                  <span>5키 조작 가이드</span>
                </a>
                <button class="btn-secondary" id="hero-share-btn" type="button">
                  <span id="hero-share-icon">${r.share(15)}</span>
                  <span id="hero-share-label">링크 공유</span>
                </button>
              </div>
            </div>
          </div>

          <div class="app-strip">
            <div class="app-strip-top">
              <div class="app-identity">
                <img class="app-icon-lg" src="./media/icon.png" alt="아이실드 21 아이콘" />
                <div class="app-title-stack">
                  <h2>${u.gameTitle}</h2>
                  <div class="app-meta-line">
                    <span class="pill pill-crimson tabular">${u.latestVersion}</span>
                    <span class="pill pill-gold tabular" id="owner-total-pill" hidden></span>
                    <span>4K 3D HD-2D 구장 · 무계정 온라인 1:1 PvP · 리얼 볼 물리 · 정발 리마스터 112종 컷인</span>
                  </div>
                </div>
              </div>
              <a class="btn-primary" href="${S.href}" download="${S.filename}">
                ${r.download(16)}
                <span>${S.label}</span>
              </a>
            </div>

            <div class="specs-bar">
              <div class="spec-cell">
                <span class="spec-label">그래픽 · 온라인 대전</span>
                <span class="spec-value tabular">4K 3D HD-2D · 무계정 1:1 PvP</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">로스터 · 사쿠가 컷인</span>
                <span class="spec-value tabular">42팀 871명 · 112종 컷인</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">스토리 · 오프라인 OST</span>
                <span class="spec-value tabular">15챕터(★45) · 25곡 내장</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">지원 환경 · 품질 검증</span>
                <span class="spec-value">Win · Mac · APK · Web (439 테스트)</span>
              </div>
            </div>
          </div>
        </section>

        <section id="systems" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">핵심 시스템 · 최신 업그레이드</h2>
              <p class="section-desc">완전 무계정 WebRTC 온라인 1:1 PvP, 네이티브 4K 3D HD-2D 7대 구장, v0.6.1 온사이드 땅 맞추기·루즈볼·팁볼 물리, 112종 정발 컷인과 42팀 감독 커리어까지 최신 빌드의 핵심 특징입니다.</p>
            </div>
            <a class="btn-chip" href="#downloads">
              <span>${u.latestVersion} 패치 내역</span>${r.arrowRight(13)}
            </a>
          </div>

          <div class="ctrl-pillar-grid">
            ${xe.map(a=>`
                <article class="ctrl-pillar-card">
                  <div class="ctrl-pillar-head">
                    <span class="${a.pillTone==="crimson"?"pill pill-crimson":a.pillTone==="gold"?"pill pill-gold":"pill"}">${a.pillLabel}</span>
                    <h3>${a.title}</h3>
                  </div>
                  <p>${a.description}</p>
                </article>
              `).join("")}
          </div>
        </section>

        <section id="controls" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">초직관 5키 조작 가이드</h2>
              <p class="section-desc">복잡한 단축키 암기 없이 왼손 5키(Q · E · A · S · D)와 오른손 방향키만으로 공격·수비·필살기 4종을 모두 다룹니다.</p>
            </div>
            <a class="btn-chip" href="./play/" target="_blank" rel="noopener noreferrer">
              <span>웹에서 바로 체험</span>${r.external(13)}
            </a>
          </div>

          <div class="ctrl-guide-deck">
            <div class="ctrl-keycap-board" aria-label="기본 키보드 배치도">
              <div class="ctrl-hand-col">
                <span class="ctrl-hand-label">왼손 5키 (Q · E · A · S · D)</span>
                <div class="keycap-rows">
                  <div class="keycap-row">
                    <div class="keycap-unit is-gold">
                      <kbd>Q</kbd>
                      <span>캐릭터·타겟 변경</span>
                    </div>
                    <div class="keycap-unit is-muted" title="기존 사용자용 모션/로빙 보조">
                      <kbd>W</kbd>
                      <span>모션 보조</span>
                    </div>
                    <div class="keycap-unit is-cobalt">
                      <kbd>E</kbd>
                      <span>달리기 + 조합</span>
                    </div>
                  </div>
                  <div class="keycap-row keycap-row-shift">
                    <div class="keycap-unit is-crimson">
                      <kbd>A</kbd>
                      <span>필살기 · 반전</span>
                    </div>
                    <div class="keycap-unit is-emerald">
                      <kbd>S</kbd>
                      <span>스냅 · 패스</span>
                    </div>
                    <div class="keycap-unit is-orange">
                      <kbd>D</kbd>
                      <span>돌파 · 태클</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="ctrl-hand-col">
                <span class="ctrl-hand-label">오른손 방향키 (이동 · 지향 · 비기 1~4번)</span>
                <div class="arrow-cluster">
                  <div class="arrow-top">
                    <div class="keycap-unit is-arrow"><kbd>↑</kbd><span>A+↑ 비기 2</span></div>
                  </div>
                  <div class="arrow-bottom">
                    <div class="keycap-unit is-arrow"><kbd>←</kbd><span>A+← 비기 1</span></div>
                    <div class="keycap-unit is-arrow"><kbd>↓</kbd><span>A+↓ 궁극기 4</span></div>
                    <div class="keycap-unit is-arrow"><kbd>→</kbd><span>A+→ 비기 3</span></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="ctrl-pillar-grid">
              <article class="ctrl-pillar-card">
                <div class="ctrl-pillar-head">
                  <span class="pill pill-gold">1버튼 즉시 반응</span>
                  <h3><kbd>Q</kbd> 캐릭터 · 타겟 변경</h3>
                </div>
                <p>딜레이 없이 누르는 즉시 조종 캐릭터와 타겟이 바뀝니다. 공격 스냅 전에는 <strong>QB → 세나(RB) → 몬타(WR1) → 쿠리타(C/OL)</strong> 순으로 직접 조종할 선수를 고를 수 있고, 수비 시에는 공과 가장 가까운 수비수로 즉시 전환됩니다.</p>
              </article>

              <article class="ctrl-pillar-card">
                <div class="ctrl-pillar-head">
                  <span class="pill pill-crimson">방향키 멀티 비기</span>
                  <h3><kbd>A</kbd> + <kbd>← ↑ → ↓</kbd> 필살기 1~4</h3>
                </div>
                <p><kbd>A</kbd>만 가볍게 누르면 현재 상황에 맞는 추천 필살기(스냅 전에는 포메이션 반전)가 나가며, <kbd>A</kbd>를 누른 채 방향키 <kbd>←</kbd><kbd>↑</kbd><kbd>→</kbd><kbd>↓</kbd>를 누르면 이동 흔들림 없이 장착된 비기 1~4번을 직접 골라 터뜨립니다.</p>
              </article>

              <article class="ctrl-pillar-card">
                <div class="ctrl-pillar-head">
                  <span class="pill">자연스러운 달리기 변형</span>
                  <h3><kbd>E</kbd> 달리기 중 조합 액션</h3>
                </div>
                <p>평소 <kbd>E</kbd>를 누르고 달리던 손 모양 그대로 조합하며, 킥오프·온사이드 시에는 <kbd>↑/↓</kbd>로 땅 착지 방향을 조준하고 <kbd>S/D</kbd> 차징으로 원하는 지점을 정확히 맞춥니다. 타임아웃은 전용 <kbd>T</kbd>, 수비 볼호크는 <kbd>W</kbd>, 패스 쳐내기는 <kbd>S</kbd>로 분리되어 오작동이 없습니다.</p>
              </article>
            </div>

            <div class="ctrl-side-compare">
              <div class="ctrl-side-box is-offense">
                <div class="ctrl-side-title">
                  <span class="pill pill-gold">⚡ 공격 (OFFENSE)</span>
                  <strong>패스 · 광속 돌파 · 콜 포 패스</strong>
                </div>
                <ul class="ctrl-kv-list">
                  <li><span>스냅 전 캐릭터 직접 선택 / 인플레이 타겟 순환</span><span><kbd>Q</kbd></span></li>
                  <li><span>스냅 · 방향키 지향 패스(홀드=총알) · 백토스 · 패스요청</span><span><kbd>S</kbd></span></li>
                  <li><span>달리며 S = 로빙 롱패스(QB) · 볼보호/슬라이드 · 하드카운트</span><span><kbd>E+S</kbd></span></li>
                  <li><span>돌파 · 태클 격파(연타) · 점프캐치 · 펌프페이크</span><span><kbd>D</kbd></span></li>
                  <li><span>달리며 D = 전력 다이브 돌파 · 공 버리기(QB) · 전용 타임아웃 <kbd>T</kbd></span><span><kbd>E+D</kbd> <kbd>T</kbd></span></li>
                  <li><span>킥오프·온사이드 땅 맞추기 조준(10야드선 · 11~14YD 황금 지점)</span><span><kbd>↑↓</kbd> <kbd>S/D</kbd></span></li>
                </ul>
              </div>

              <div class="ctrl-side-box is-defense">
                <div class="ctrl-side-title">
                  <span class="pill pill-crimson">🛡 수비 (DEFENSE)</span>
                  <strong>커서 전환 · 스트립 태클 · 인터셉트</strong>
                </div>
                <ul class="ctrl-kv-list">
                  <li><span>공과 가장 가까운 수비 캐릭터 즉시 변경 (<kbd>S</kbd> 동일 지원)</span><span><kbd>Q</kbd></span></li>
                  <li><span>전력 추격 · 각도 차단 달리기 (홀드)</span><span><kbd>E</kbd></span></li>
                  <li><span>볼호크 인터셉트 <kbd>W</kbd> · 패스 쳐내기/전환 <kbd>S</kbd> · 공중 팁볼 추격</span><span><kbd>W</kbd> <kbd>S</kbd></span></li>
                  <li><span>달리며 D = 장거리 다이브 태클 · <kbd>Shift+D</kbd> 히트스틱 · <kbd>T</kbd> 타임아웃</span><span><kbd>E+D</kbd> <kbd>T</kbd></span></li>
                  <li><span>수비 라인맨(가오우 등 DL) 패스러셔 직행 전환</span><span><kbd>E+Q</kbd> <kbd>E+S</kbd></span></li>
                  <li><span>추천 수비 필살기(스냅 전 반전) / 수비 비기 1~4번</span><span><kbd>A</kbd> <kbd>A+←↑→↓</kbd></span></li>
                </ul>
              </div>
            </div>

            <div class="ctrl-pad-footnote">
              <span><strong>게임패드 &amp; 모바일 완벽 지원:</strong> Xbox / DualSense 패드 자동 인식 및 개별 리매핑 지원 · 모바일/태블릿에서는 가상 조이스틱 방향 유지 + <code>필살·방향</code> 버튼 탭으로 비기 1~4번을 동일하게 발동할 수 있습니다. (환경 설정에서 클래식 방향키·WASD 프리셋도 언제든 선택 가능)</span>
            </div>
          </div>
        </section>

        <section id="videos" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">트레일러 · 개발 영상관</h2>
              <p class="section-desc">나레이션 없이 실제 경기, 컷인, 오리지널 사운드로 편집한 개발 영상을 바로 감상하세요.</p>
            </div>
          </div>

          <div class="theater-grid">
            <div class="theater-stage">
              <div class="theater-viewport" id="theater-viewport"></div>
              <div class="theater-caption">
                <div>
                  <div class="theater-caption-title" id="theater-title"></div>
                  <div class="theater-caption-sub" id="theater-sub"></div>
                </div>
                <div class="theater-caption-actions">
                  <span class="pill tabular" id="theater-badge"></span>
                  <a class="btn-chip btn-chip-secondary" id="theater-yt-link" href="#" target="_blank" rel="noopener" hidden>
                    <span>YouTube에서 보기</span>${r.external(13)}
                  </a>
                </div>
              </div>
            </div>

            <div class="playlist-col" id="video-playlist"></div>
          </div>
        </section>

        <section id="editions" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">실행 환경별 배포</h2>
              <p class="section-desc">Windows, macOS, Android 설치 파일을 페이지 이동 없이 바로 내려받거나 웹 브라우저에서 실행하세요.</p>
            </div>
            <div class="filter-pills" id="edition-filters" role="group" aria-label="플랫폼 필터">
              <button class="filter-btn is-active" data-filter="all" type="button">전체 <span class="tabular">4</span></button>
              <button class="filter-btn" data-filter="windows" type="button">Windows</button>
              <button class="filter-btn" data-filter="macos" type="button">macOS</button>
              <button class="filter-btn" data-filter="android" type="button">Android</button>
              <button class="filter-btn" data-filter="web" type="button">Web</button>
            </div>
          </div>

          <div class="editions-grid" id="editions-grid"></div>
        </section>

        <section id="preview" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">인게임 스크린샷 미리보기</h2>
              <p class="section-desc">클릭하면 큰 화면으로 실게임 장면을 자세히 살펴볼 수 있습니다.</p>
            </div>
          </div>

          <div class="gallery-grid" id="preview-grid"></div>
        </section>

        <section id="downloads" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">다운로드 및 버전 내역</h2>
              <p class="section-desc">원하는 플랫폼 버튼을 누르면 즉시 파일이 다운로드되며, macOS 보안 해제 가이드를 함께 제공합니다.</p>
            </div>
          </div>

          <div class="owner-stats-panel" id="owner-stats-panel" hidden></div>

          <div class="releases-list" id="releases-list"></div>

          <div class="gatekeeper-box">
            <div>
              <div class="spec-label">macOS 최초 실행 시 보안 경고 해제 명령어</div>
              <div class="gatekeeper-code">${u.gatekeeperCmd}</div>
            </div>
            <button class="btn-copy" id="copy-gatekeeper-btn" type="button">
              <span id="copy-icon-slot">${r.copy(15)}</span>
              <span id="copy-label-slot">명령어 복사</span>
            </button>
          </div>

          <div class="faq-list" id="faq-list"></div>
        </section>

        <section id="board" class="page-section">
          <div id="feedback-board-root"></div>
        </section>

        <section id="global-overview" class="page-section global-overview-section" aria-label="Global Fan Overview">
          <div class="global-card">
            <div class="global-card-head">
              <div>
                <span class="pill pill-gold">GLOBAL · EN / 日本語</span>
                <h2 class="global-card-title">Eyeshield 21: Tactical Football Manager — Free Fan Game</h2>
              </div>
              <div class="global-share-actions">
                <button class="btn-chip" id="global-copy-url-btn" type="button">
                  ${r.share(13)}
                  <span id="global-copy-url-label">포털 주소 복사</span>
                </button>
                <a
                  class="btn-chip btn-chip-secondary"
                  href="https://twitter.com/intent/tweet?text=${encodeURIComponent(`아이실드 21 무료 웹 팬게임 — 4K 3D HD-2D · 무계정 온라인 1:1 PvP · 리얼 볼 물리 · 112종 필살기 컷인 (${u.latestVersion}) #아이실드21 #Eyeshield21`)}&url=${encodeURIComponent("https://darkrabbitkr-oss.github.io/eyeshield21/")}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>X(트위터) 공유</span>${r.external(13)}
                </a>
              </div>
            </div>
            <div class="global-lang-grid">
              <div class="global-lang-col" lang="en">
                <span class="spec-label">ENGLISH OVERVIEW</span>
                <p>
                  <strong>Eyeshield 21: Tactical Football Manager (${u.latestVersion})</strong> is a 100% free,
                  non-commercial fan-made 11v11 real-time American football action &amp; manager game featuring native 4K 3D
                  HD-2D stadiums, zero-account WebRTC P2P online 1v1 PvP, aimable onside/kickoff turf physics, bouncing
                  loose-ball &amp; tipped-pass chases, 42 canon teams (871 players), 112 special move cut-ins, and a
                  15-chapter manga story campaign.
                </p>
              </div>
              <div class="global-lang-col" lang="ja">
                <span class="spec-label">日本語概要</span>
                <p>
                  <strong>アイシールド21 タクティカル・フットボール・マネージャー (${u.latestVersion})</strong>
                  は、インストール不要でブラウザから今すぐ遊べる完全無料の非公式ファンゲームです。4K 3D HD-2D球場、
                  アカウント不要のWebRTCオンライン1vs1対戦、オンサイド狙い撃ち＆ルーズボール・チップボール物理、
                  原作42チーム871選手、必殺技カットイン112種、15章ストーリーを収録しています。
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer class="portal-footer">
          <div class="footer-legal-box" role="note" aria-label="비영리 팬게임 및 저작권 고지">
            <strong class="footer-legal-title">비영리 팬게임 · 원저작권자 권리 귀속 고지</strong>
            <p class="footer-legal-body">
              본 프로젝트는 비영리·비상업 개인 팬게임이며, 『아이실드 21(EYESHIELD 21)』의 캐릭터·스토리·원작 만화 이미지·음원 등 모든 저작권 및 지식재산권은 원작자 이나가키 리이치로(Riichiro Inagaki)·무라타 유스케(Yusuke Murata), 출판사 슈에이샤(SHUEISHA), TV 도쿄(TV TOKYO), NAS, 갤럽(GALLOP) 및 각 원저작권자에게 귀속됩니다. (한국 정발: 대원씨아이) 원저작권자의 요청 시 즉시 배포를 중단·삭제합니다.
            </p>
            <p class="footer-legal-copy">${u.legalNotice}</p>
          </div>
          <div class="footer-bottom-row">
            <span>Darkrabbit Fan Game Archive · Non-Commercial Fan Project</span>
            <div class="footer-links-inline">
              <a href="https://darkrabbitkr-oss.github.io/">Darkrabbit 메인 허브</a>
              <a href="https://darkrabbitkr-oss.github.io/onepiece/">원피스 : 위대한 항해</a>
              <a href="#downloads">최신 빌드 ${u.latestVersion}</a>
            </div>
          </div>
        </footer>
      </main>
    </div>

    <div class="modal-backdrop" id="trailer-modal" hidden role="dialog" aria-modal="true" aria-labelledby="modal-trailer-title">
      <div class="modal-panel">
        <div class="modal-bar">
          <span class="modal-bar-title" id="modal-trailer-title">아이실드 21 공식 소개 영상 (${u.latestVersion}) · ${F[0].duration}</span>
          <button class="modal-close" id="close-trailer-modal" type="button" aria-label="영상 닫기">${r.close(18)}</button>
        </div>
        <div class="modal-video-wrap" id="modal-video-wrap"></div>
      </div>
    </div>

    <div class="modal-backdrop" id="lightbox-modal" hidden role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
      <div class="modal-panel">
        <div class="modal-bar">
          <span class="modal-bar-title" id="lightbox-title">미리보기</span>
          <button class="modal-close" id="close-lightbox-modal" type="button" aria-label="미리보기 닫기">${r.close(18)}</button>
        </div>
        <div class="lightbox-stage">
          <img id="lightbox-img" src="./media/shot_cutin_d4d.jpg" alt="성야의 오의 · 데빌 4 디멘션" />
          <div class="lightbox-foot">
            <div>
              <div class="theater-caption-title" id="lightbox-cap-title"></div>
              <div class="theater-caption-sub" id="lightbox-cap-desc"></div>
            </div>
            <div class="lightbox-nav">
              <button class="lightbox-btn" id="lightbox-prev" type="button" aria-label="이전 이미지">${r.arrowLeft(17)}</button>
              <button class="lightbox-btn" id="lightbox-next" type="button" aria-label="다음 이미지">${r.arrowRight(17)}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;function B(){const a=F.find(w=>w.id===n)||F[0],o=document.getElementById("theater-viewport"),i=document.getElementById("theater-title"),v=document.getElementById("theater-sub"),T=document.getElementById("theater-badge"),R=document.getElementById("theater-yt-link"),N=document.getElementById("video-playlist");!o||!i||!v||!T||!N||(o.classList.toggle("is-vertical",a.aspect==="9/16"&&!a.youtubeId),o.innerHTML=Ne(a),i.textContent=a.title,v.textContent=a.subtitle,T.textContent=`${a.aspect} · ${a.duration}`,R&&(a.youtubeId?(R.href=Xe(a),R.hidden=!1):R.hidden=!0),N.innerHTML=F.map(w=>`
      <button class="video-item ${w.id===a.id?"is-selected":""}" data-video-id="${w.id}" type="button">
        <div class="video-thumb-wrap">
          <img src="${w.poster}" alt="${w.title}" />
          <span class="video-dur-badge tabular">${w.duration}</span>
        </div>
        <div class="video-item-meta">
          <h3>${w.title}</h3>
          <p>${w.subtitle}</p>
        </div>
      </button>
    `).join("")+`
      <div class="playlist-note">
        <strong>개발 영상 업데이트:</strong> 실제 경기 플레이, 원작 필살기 컷인, 신규 빌드 프리뷰 영상이 순차적으로 추가됩니다.
      </div>
    `,N.querySelectorAll("[data-video-id]").forEach(w=>{w.addEventListener("click",()=>{const _=w.dataset.videoId;_&&_!==n&&(n=_,B())})}))}function p(){const a=document.getElementById("editions-grid");if(!a)return;const o=h==="all"?be:be.filter(i=>i.platformKey===h);a.innerHTML=o.map(i=>`
      <article class="edition-card">
        <div class="edition-media">
          <img src="${i.image}" alt="${i.title}" />
          <div class="edition-media-scrim"></div>
          <span class="edition-media-tag">${Fe(i.platformKey)}<span>${i.platformLabel} · ${i.version}</span></span>
        </div>
        <div class="edition-body">
          <h3>${i.title}</h3>
          <p>${i.summary}</p>
          <div class="edition-foot">
            <span class="edition-req">${i.requirement} · ${i.sizeText}</span>
            <div class="edition-actions">
              ${Z(i.actionLabel,i.actionHref,{downloadFilename:i.downloadFilename,external:i.external})}
              ${i.secondaryAction?Z(i.secondaryAction.label,i.secondaryAction.href,{downloadFilename:i.secondaryAction.downloadFilename,external:i.secondaryAction.external,secondary:!0}):""}
            </div>
          </div>
        </div>
      </article>
    `).join("")}function m(){const a=document.getElementById("preview-grid");a&&(a.innerHTML=q.map((o,i)=>`
      <button class="shot-card" type="button" data-shot-idx="${i}">
        <div class="shot-thumb">
          <img src="${o.image}" alt="${o.title}" loading="lazy" />
        </div>
        <div class="shot-meta">
          <h3>${o.title}</h3>
          <p>${o.caption}</p>
        </div>
      </button>
    `).join(""),a.querySelectorAll("[data-shot-idx]").forEach(o=>{o.addEventListener("click",()=>{const i=Number(o.dataset.shotIdx??"0");P(i)})}))}function f(){const a=document.getElementById("releases-list"),o=document.getElementById("faq-list");if(a&&V.length>0){const i=V[0],v=V.slice(1);a.innerHTML=`
        <article class="release-row release-latest">
          <div class="release-head">
            <div class="release-title-group">
              <span class="release-ver tabular">${i.version}</span>
              <span class="pill pill-crimson">최신 · 권장 다운로드</span>
              <span class="release-sub tabular">${i.platform} · ${i.sizeText} · ${i.date}</span>
            </div>
            <div class="release-downloads">
              ${i.downloads.map(T=>Z(T.label,T.href,{downloadFilename:T.filename,secondary:!T.primary})).join("")}
            </div>
          </div>
          <ul class="release-notes">
            ${i.highlights.map(T=>`<li>${T}</li>`).join("")}
          </ul>
        </article>
        ${v.length>0?`
          <details class="past-releases-details">
            <summary>
              <span>이전 업데이트 변경 이력 보기 (${v.length}개 버전)</span>
              ${r.chevronDown(15)}
            </summary>
            <div class="past-releases-list">
              ${v.map(T=>`
                <article class="past-release-row">
                  <div class="release-title-group">
                    <span class="release-ver tabular">${T.version}</span>
                    <span class="release-sub tabular">${T.date}</span>
                  </div>
                  <ul class="release-notes">
                    ${T.highlights.map(R=>`<li>${R}</li>`).join("")}
                  </ul>
                </article>
              `).join("")}
            </div>
          </details>
        `:""}
      `}o&&(o.innerHTML=Te.map((i,v)=>`
        <details class="faq-item" ${v===0?"open":""}>
          <summary>
            <span>${i.question}</span>
            ${r.chevronDown(16)}
          </summary>
          <div class="faq-body">${i.answer}</div>
        </details>
      `).join(""))}function K(a){t=a,document.documentElement.setAttribute("data-theme",a);try{localStorage.setItem(Me,a)}catch{}const o=document.getElementById("theme-icon-slot"),i=document.getElementById("theme-label-slot"),v=document.getElementById("mobile-theme-btn");o&&(o.innerHTML=a==="dark"?r.moon(16):r.sun(16)),i&&(i.textContent=a==="dark"?"다크 스타디움":"라이트 데이"),v&&(v.innerHTML=a==="dark"?r.sun(17):r.moon(17))}function L(){const a=document.getElementById("trailer-modal"),o=document.getElementById("modal-video-wrap");if(!a||!o)return;const i=F[0];i.youtubeId?o.innerHTML=Ee(i.youtubeId,i.title,!0):o.innerHTML=`<video controls autoplay playsinline src="${i.localSrc}" poster="${i.poster}"></video>`,a.hidden=!1}function A(){const a=document.getElementById("trailer-modal"),o=document.getElementById("modal-video-wrap");!a||!o||(a.hidden=!0,o.innerHTML="")}function P(a){const o=document.getElementById("lightbox-modal"),i=document.getElementById("lightbox-img"),v=document.getElementById("lightbox-cap-title"),T=document.getElementById("lightbox-cap-desc"),R=document.getElementById("lightbox-title");if(!o||!i||!v||!T||!R)return;const N=q.length,w=(a%N+N)%N;l=w;const _=q[w];i.src=_.image,i.alt=_.title,R.textContent=`${w+1} / ${N} · ${_.title}`,v.textContent=_.title,T.textContent=_.caption,o.hidden=!1}function G(){const a=document.getElementById("lightbox-modal");a&&(a.hidden=!0),l=null}(k=document.getElementById("theme-toggle-btn"))==null||k.addEventListener("click",()=>{K(t==="dark"?"light":"dark")}),($=document.getElementById("mobile-theme-btn"))==null||$.addEventListener("click",()=>{K(t==="dark"?"light":"dark")});const M=document.getElementById("portal-sidebar");(Y=document.getElementById("mobile-menu-btn"))==null||Y.addEventListener("click",()=>{d=!d,M==null||M.classList.toggle("is-open",d)}),document.querySelectorAll("#sidebar-nav .nav-link").forEach(a=>{a.addEventListener("click",()=>{d=!1,M==null||M.classList.remove("is-open")})}),(te=document.getElementById("open-hero-trailer"))==null||te.addEventListener("click",L),(ie=document.getElementById("close-trailer-modal"))==null||ie.addEventListener("click",A),(se=document.getElementById("trailer-modal"))==null||se.addEventListener("click",a=>{a.target===a.currentTarget&&A()}),(le=document.getElementById("close-lightbox-modal"))==null||le.addEventListener("click",G),(re=document.getElementById("lightbox-modal"))==null||re.addEventListener("click",a=>{a.target===a.currentTarget&&G()}),(de=document.getElementById("lightbox-prev"))==null||de.addEventListener("click",()=>{l!==null&&P(l-1)}),(ne=document.getElementById("lightbox-next"))==null||ne.addEventListener("click",()=>{l!==null&&P(l+1)}),document.addEventListener("keydown",a=>{if(a.altKey&&a.shiftKey&&(a.key==="D"||a.key==="d")){a.preventDefault(),s();return}a.key==="Escape"?(A(),G()):l!==null&&a.key==="ArrowLeft"?P(l-1):l!==null&&a.key==="ArrowRight"&&P(l+1)}),document.querySelectorAll("#edition-filters .filter-btn").forEach(a=>{a.addEventListener("click",()=>{h=a.dataset.filter??"all",document.querySelectorAll("#edition-filters .filter-btn").forEach(i=>{i.classList.toggle("is-active",i===a)}),p()})}),(oe=document.getElementById("copy-gatekeeper-btn"))==null||oe.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(u.gatekeeperCmd),b=!0;const a=document.getElementById("copy-icon-slot"),o=document.getElementById("copy-label-slot");a&&(a.innerHTML=r.check(15)),o&&(o.textContent="복사 완료"),setTimeout(()=>{b&&(b=!1,a&&(a.innerHTML=r.copy(15)),o&&(o.textContent="명령어 복사"))},2e3)}catch{}});const O="https://darkrabbitkr-oss.github.io/eyeshield21/",C="아이실드 21 팬게임 — 무료 웹 바로 플레이 (v0.4.0)",H="설치 없이 웹에서 바로 즐기는 아이실드 21 11 vs 11 실시간 미식축구 팬게임! 15챕터 스토리 · 112종 필살기 · 42팀 871명";async function X(a,o,i){if(typeof navigator<"u"&&typeof navigator.share=="function")try{await navigator.share({title:C,text:H,url:O});return}catch(v){if(v instanceof DOMException&&v.name==="AbortError")return}try{await navigator.clipboard.writeText(O),o&&(o.innerHTML=r.check(15)),a&&(a.textContent="주소 복사 완료!"),setTimeout(()=>{o&&(o.innerHTML=r.share(15)),a&&(a.textContent=i)},2200)}catch{window.prompt("포털 주소를 복사해 공유하세요:",O)}}(ce=document.getElementById("hero-share-btn"))==null||ce.addEventListener("click",()=>{X(document.getElementById("hero-share-label"),document.getElementById("hero-share-icon"),"링크 공유")}),(he=document.getElementById("global-copy-url-btn"))==null||he.addEventListener("click",()=>{X(document.getElementById("global-copy-url-label"),null,"포털 주소 복사")});const E=[...document.querySelectorAll("#sidebar-nav .nav-link")],D=new IntersectionObserver(a=>{for(const o of a)if(o.isIntersecting){const i=o.target.id;E.forEach(v=>v.classList.toggle("is-active",v.dataset.nav===i))}},{rootMargin:"-22% 0px -65% 0px",threshold:.05});["discover","systems","controls","videos","editions","preview","downloads","board"].forEach(a=>{const o=document.getElementById(a);o&&D.observe(o)});const x=document.getElementById("owner-stats-panel"),W=document.getElementById("owner-total-pill");function Q(){ve(!1),x&&(x.hidden=!0,x.innerHTML=""),W&&(W.hidden=!0,W.textContent="")}function c(a=!1){x&&(ve(!0),ee(x,W,Q,a))}function s(){ke()?Q():c(!0)}B(),p(),m(),f();const g=document.getElementById("feedback-board-root");g&&$e(g,u.latestVersion),Ce()&&c(!1)}Ue();
