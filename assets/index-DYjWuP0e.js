(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Ep={万:"萬",与:"與",东:"東",两:"兩",个:"個",为:"為",么:"麼",乐:"樂",于:"於",云:"雲",亚:"亞",仅:"僅",从:"從",们:"們",众:"眾",会:"會",传:"傳",伤:"傷",体:"體",侧:"側",倾:"傾",储:"儲",关:"關",养:"養",内:"內",写:"寫",冯:"馮",冲:"衝",决:"決",冻:"凍",减:"減",几:"幾",击:"擊",刚:"剛",剧:"劇",务:"務",动:"動",势:"勢",区:"區",医:"醫",单:"單",卫:"衛",却:"卻",历:"歷",压:"壓",参:"參",双:"雙",发:"發",变:"變",号:"號",后:"後",吗:"嗎",听:"聽",启:"啓",员:"員",团:"團",园:"園",围:"圍",国:"國",图:"圖",圆:"圓",场:"場",块:"塊",墙:"牆",声:"聲",壳:"殼",处:"處",备:"備",复:"復",头:"頭",奥:"奧",学:"學",宁:"寧",实:"實",宫:"宮",对:"對",寻:"尋",导:"導",将:"將",尔:"爾",尘:"塵",尽:"盡",层:"層",属:"屬",峡:"峽",帜:"幟",带:"帶",帧:"幀",帮:"幫",并:"並",广:"廣",应:"應",开:"開",张:"張",弯:"彎",强:"強",当:"當",录:"錄",径:"徑",态:"態",恒:"恆",悬:"懸",战:"戰",户:"戶",护:"護",拟:"擬",拥:"擁",择:"擇",换:"換",摇:"搖",数:"數",断:"斷",无:"無",时:"時",显:"顯",暂:"暫",术:"術",机:"機",杆:"桿",条:"條",来:"來",极:"極",构:"構",标:"標",样:"樣",档:"檔",桥:"橋",梦:"夢",检:"檢",椭:"橢",横:"橫",欢:"歡",残:"殘",气:"氣",汇:"匯",汤:"湯",沉:"沈",浅:"淺",测:"測",浏:"瀏",浓:"濃",涡:"渦",温:"溫",湾:"灣",滚:"滾",满:"滿",灯:"燈",点:"點",炽:"熾",热:"熱",牵:"牽",状:"狀",独:"獨",狭:"狹",猎:"獵",环:"環",现:"現",电:"電",画:"畫",盐:"鹽",监:"監",盘:"盤",着:"著",砾:"礫",确:"確",离:"離",种:"種",积:"積",称:"稱",简:"簡",类:"類",红:"紅",约:"約",纬:"緯",纹:"紋",线:"線",组:"組",细:"細",织:"織",绍:"紹",经:"經",结:"結",绕:"繞",络:"絡",统:"統",继:"繼",续:"續",维:"維",绿:"綠",缀:"綴",缘:"緣",缝:"縫",缩:"縮",网:"網",罗:"羅",脉:"脈",脚:"腳",舱:"艙",艺:"藝",节:"節",范:"範",蓝:"藍",虚:"虛",装:"裝",见:"見",观:"觀",规:"規",视:"視",览:"覽",触:"觸",认:"認",让:"讓",记:"記",许:"許",设:"設",访:"訪",试:"試",语:"語",说:"說",请:"請",谁:"誰",调:"調",质:"質",贯:"貫",资:"資",赶:"趕",踪:"蹤",车:"車",轨:"軌",转:"轉",轮:"輪",软:"軟",轴:"軸",轻:"輕",载:"載",较:"較",辆:"輛",辙:"轍",边:"邊",达:"達",过:"過",运:"運",还:"還",这:"這",进:"進",远:"遠",连:"連",迹:"跡",选:"選",递:"遞",遥:"遙",邻:"鄰",释:"釋",钮:"鈕",铁:"鐵",铜:"銅",银:"銀",铺:"鋪",锁:"鎖",错:"錯",键:"鍵",镀:"鍍",长:"長",门:"門",闭:"閉",问:"問",间:"間",阋:"鬩",阔:"闊",阳:"陽",阴:"陰",际:"際",陆:"陸",陨:"隕",随:"隨",隐:"隱",雾:"霧",静:"靜",页:"頁",顶:"頂",项:"項",颗:"顆",风:"風",飞:"飛",饮:"飲",马:"馬",驱:"驅",驳:"駁",驶:"駛",驾:"駕",验:"驗",鸟:"鳥",鹊:"鵲",鹰:"鷹",黄:"黃"},uu=["zh-CN","zh-TW","en","es","fr","de","ja","ko"];function Tp(i){for(const e of i){if(/^zh(-|$)/i.test(e))return/-Hant|-TW|-HK|-MO/i.test(e)?"zh-TW":"zh-CN";const t=e.toLowerCase().split("-")[0];if(uu.includes(t))return t}return"en"}function wp(){let i;try{i=localStorage.getItem("picopako.language")}catch{}const e=globalThis.navigator?.languages||[globalThis.navigator?.language||"zh-CN"];return Tp([new URLSearchParams(globalThis.location?.search).get("lang"),i,...e].filter(Boolean))}const wi=wp(),Uo=uu.indexOf(wi)-2,kr=new Map;function Rl(i){for(const e of i.trim().split(`
`)){const[t,...n]=e.split("|");if(n.length!==6)throw Error("Translation columns: "+t);kr.set(t,n[Uo]||n[0])}}Rl(`
星海漫游|Starflight|Viaje estelar|Voyage stellaire|Sternenreise|星の旅|우주 여행
天宫空间站|Tiangong|Tiangong|Tiangong|Tiangong|天宮宇宙ステーション|톈궁 우주정거장
地球|Earth|Tierra|Terre|Erde|地球|지구
月球|Moon|Luna|Lune|Mond|月|달
太阳|Sun|Sol|Soleil|Sonne|太陽|태양
水星|Mercury|Mercurio|Mercure|Merkur|水星|수성
金星|Venus|Venus|Vénus|Venus|金星|금성
火星|Mars|Marte|Mars|Mars|火星|화성
小行星带|Asteroid belt|Cinturón de asteroides|Ceinture d’astéroïdes|Asteroidengürtel|小惑星帯|소행성대
木星|Jupiter|Júpiter|Jupiter|Jupiter|木星|목성
土星|Saturn|Saturno|Saturne|Saturn|土星|토성
天王星|Uranus|Urano|Uranus|Uranus|天王星|천왕성
海王星|Neptune|Neptuno|Neptune|Neptun|海王星|해왕성
冥王星|Pluto|Plutón|Pluton|Pluto|冥王星|명왕성
木卫一|Io|Ío|Io|Io|イオ|이오
木卫二|Europa|Europa|Europe|Europa|エウロパ|유로파
木卫三|Ganymede|Ganímedes|Ganymède|Ganymed|ガニメデ|가니메데
木卫四|Callisto|Calisto|Callisto|Kallisto|カリスト|칼리스토
土卫六|Titan|Titán|Titan|Titan|タイタン|타이탄
谷神星|Ceres|Ceres|Cérès|Ceres|ケレス|세레스
妊神星|Haumea|Haumea|Hauméa|Haumea|ハウメア|하우메아
鸟神星|Makemake|Makemake|Makémaké|Makemake|マケマケ|마케마케
阋神星|Eris|Eris|Éris|Eris|エリス|에리스
旅行者 1 号|Voyager 1|Voyager 1|Voyager 1|Voyager 1|ボイジャー1号|보이저 1호
三体星|Trisolaris|Trisolaris|Trisolaris|Trisolaris|三体星|삼체성
智子实验场|Sophon lab|Laboratorio de sofones|Labo des sophons|Sophon-Labor|智子実験場|지자 실험장
南门二|Alpha Centauri|Alfa Centauri|Alpha du Centaure|Alpha Centauri|ケンタウルス座α星|센타우루스자리 알파
比邻星|Proxima Centauri|Próxima Centauri|Proxima du Centaure|Proxima Centauri|プロキシマ|프록시마
天狼星|Sirius|Sirio|Sirius|Sirius|シリウス|시리우스
织女星|Vega|Vega|Véga|Wega|ベガ|베가
银河系|Milky Way|Vía Láctea|Voie lactée|Milchstraße|天の川銀河|은하수
人马座 A*|Sagittarius A*|Sagitario A*|Sagittaire A*|Sagittarius A*|いて座A*|궁수자리 A*
仙女座星系|Andromeda|Andrómeda|Andromède|Andromeda|アンドロメダ銀河|안드로메다은하
涡状星系|Whirlpool Galaxy|Galaxia del Remolino|Galaxie du Tourbillon|Whirlpool-Galaxie|子持ち銀河|소용돌이은하
草帽星系|Sombrero Galaxy|Galaxia del Sombrero|Galaxie du Sombrero|Sombrerogalaxie|ソンブレロ銀河|솜브레로은하
风车星系|Pinwheel Galaxy|Galaxia del Molinete|Galaxie du Moulinet|Feuerradgalaxie|回転花火銀河|바람개비은하
宇宙的尽头|Beyond the horizon|El confín del universo|Aux confins de l’Univers|Am Rand des Universums|宇宙の果て|우주의 끝
星图导航|Star map|Mapa estelar|Carte du ciel|Sternkarte|星図|별지도
自动漫游|Guided tour|Visita guiada|Visite guidée|Rundflug|自動ツアー|자동 여행
继续漫游|Resume tour|Reanudar|Reprendre|Weiterreisen|ツアー再開|여행 재개
继续第 |Resume #|Seguir #|Reprendre #|Weiter ab #|再開 #|재개 #
 站| | | | | 地点| 지점
金唱片|Golden Record|Disco de oro|Disque d’or|Goldene Schallplatte|ゴールデンレコード|골든 레코드
智能|Smart|Inteligente|Intelligent|Intelligent|スマート|스마트
太阳系|Solar System|Sistema solar|Système solaire|Sonnensystem|太陽系|태양계
近地轨道|Earth orbit|Órbita terrestre|Orbite terrestre|Erdorbit|地球周回軌道|지구 궤도
卫星与矮行星|Moons & dwarfs|Lunas y enanos|Lunes et naines|Monde und Zwerge|衛星と準惑星|위성과 왜행성
星际航程|Interstellar|Interestelar|Interstellaire|Interstellar|恒星間航行|성간 비행
银河与河外|Galaxies|Galaxias|Galaxies|Galaxien|銀河|은하
星际漫游|Star tour|Viaje estelar|Voyage stellaire|Sternenreise|星空ツアー|우주 여행
行程目录|Itinerary|Itinerario|Itinéraire|Reiseplan|行程表|여행 일정
主菜单|Main menu|Menú|Menu|Hauptmenü|メインメニュー|메인 메뉴
本站介绍|About this stop|Esta parada|Cette étape|Diese Station|この地点|현재 지점
操作帮助|Controls|Controles|Commandes|Steuerung|操作方法|조작법
飞行设置|Flight settings|Ajustes de vuelo|Réglages du vol|Flugeinstellungen|飛行設定|비행 설정
飞往目标|Fly there|Ir al destino|Y aller|Anfliegen|ここへ飛ぶ|목표로 이동
对准目标|Face target|Orientar|Viser|Ausrichten|目標を見る|목표 보기
飞往|Fly to |Volar a |Vers |Flug zu |移動 |비행
按住推进|Hold to fly|Mantén pulsado|Maintenir|Halten|長押しで進む|길게 눌러 이동
选站|Stops|Paradas|Étapes|Stationen|地点選択|지점 선택
暂停|Pause|Pausa|Pause|Pause|一時停止|일시 정지
继续|Resume|Continuar|Reprendre|Weiter|再開|계속
完成|Finish|Finalizar|Terminer|Beenden|完了|완료
下一站|Next|Siguiente|Étape suivante|Weiter|次の地点|다음 지점
翻掌打开控制面，选择继续或自由飞行|Palm up for the menu. Choose Resume or Free flight.|Palma arriba. Elige Continuar o Vuelo libre.|Levez la paume. Choisissez Continuer ou Vol libre.|Handfläche hoch. Weiter oder Freiflug wählen.|手のひらを上にして再開か自由飛行を選択。|손바닥을 위로 올려 계속 또는 자유 비행을 선택하세요.
确认退出漫游？|Leave the tour?|¿Salir del recorrido?|Quitter la visite ?|Tour verlassen?|ツアーを終了しますか？|여행을 종료할까요?
自由飞行|Free flight|Vuelo libre|Vol libre|Freiflug|自由飛行|자유 비행
重游本站|Replay stop|Repetir|Revoir|Erneut besuchen|再訪|다시 보기
上一页|Previous|Anterior|Précédent|Zurück|前へ|이전
下一页|Next|Siguiente|Suivant|Weiter|次へ|다음
从天宫出发|Start at Tiangong|Desde Tiangong|Départ Tiangong|Ab Tiangong|天宮から出発|톈궁에서 출발
月面着陆|Moon landing|Alunizaje|Alunissage|Mondlandung|月面着陸|달 착륙
月面路标|Lunar routes|Rutas lunares|Routes lunaires|Mondrouten|月面案内|달 길잡이
自由选址|Pick a site|Elegir lugar|Choisir un lieu|Ort wählen|地点を選ぶ|지점 선택
在此着陆|Land here|Aterrizar|Atterrir ici|Hier landen|ここに着陸|여기에 착륙
随机选址|Random site|Al azar|Au hasard|Zufälliger Ort|ランダム|무작위
返回月轨|Lunar orbit|Órbita lunar|Orbite lunaire|Mondorbit|月周回へ|달 궤도
回到着陆点|Back to lander|Volver al módulo|Retour au module|Zum Lander|着陸点へ|착륙점으로
阿波罗|Apollo|Apolo|Apollo|Apollo|アポロ|아폴로
玉兔二号|Yutu 2|Yutu 2|Yutu 2|Yutu 2|玉兎2号|위투 2호
玉兔号|Yutu|Yutu|Yutu|Yutu|玉兎号|위투호
天和核心舱|Tianhe cabin|Cabina Tianhe|Module Tianhe|Tianhe-Modul|天和コアモジュール|톈허 핵심 모듈
进入天和核心舱|Enter Tianhe|Entrar en Tianhe|Entrer dans Tianhe|Tianhe betreten|天和に入る|톈허 진입
返回舱外|Exit cabin|Salir|Sortir|Ausstieg|船外へ|선외로
自转与公转|Spin & orbit|Rotación y órbita|Rotation et orbite|Rotation und Umlauf|自転と公転|자전 및 공전
暂停运转|Freeze orbits|Pausar órbitas|Figer les orbites|Anhalten|運行停止|운행 정지
继续运转|Resume orbits|Reanudar órbitas|Relancer|Fortsetzen|運行再開|운행 재개
恢复 1×|Reset 1×|Volver a 1×|Rétablir 1×|Zurück auf 1×|1倍に戻す|1배로
开启声音|Sound on|Activar audio|Activer le son|Ton an|音声オン|소리 켜기
关闭声音|Mute|Silenciar|Couper le son|Ton aus|消音|음소거
悬停|Hover|En reposo|En attente|Schweben|静止|정지
加速|Accelerating|Acelerando|Accélération|Beschleunigung|加速|가속
减速|Braking|Frenando|Freinage|Bremsen|減速|감속
推进|Thrust|Impulso|Poussée|Schub|推進|추진
着陆中|Landing|Aterrizando|Alunissage|Landung|着陸中|착륙 중
前往途中|En route|En vuelo|En route|Unterwegs|移動中|이동 중
到站观景|At destination|En destino|À destination|Am Ziel|到着|도착
已暂停|Paused|En pausa|En pause|Angehalten|停止中|일시 정지
按下摇杆继续|Click stick to resume|Pulsa el stick|Appuyer sur le stick|Stick drücken|スティック押込で再開|스틱을 눌러 재개
左手捏合继续|Pinch left to resume|Pellizco izquierdo|Pincer à gauche|Links kneifen|左手でつまんで再開|왼손을 오므려 재개
旅程已中断|Tour interrupted|Viaje interrumpido|Visite interrompue|Reise unterbrochen|ツアー中断|여행 중단
`);Rl(`
天宫出舱|Outside Tiangong|Exterior de Tiangong|Sortie de Tiangong|Außenbord|天宮の船外|톈궁 선외
月海与地球|Lunar seas|Mares lunares|Mers lunaires|Mondmeere|月の海と地球|달의 바다
静海|Sea of Tranquility|Mar de la Tranquilidad|Mer de la Tranquillité|Meer der Ruhe|静かの海|고요의 바다
雨海|Sea of Rains|Mar de las Lluvias|Mer des Pluies|Regenmeer|雨の海|비의 바다
回望 · 月面地出|Earthrise|Salida de la Tierra|Lever de Terre|Erdaufgang|地球の出|지구돋이
太阳活动区|Solar activity|Actividad solar|Activité solaire|Sonnenaktivität|太陽活動|태양 활동
俯瞰太阳系|Above the planets|Sistema desde arriba|Vue des orbites|Über den Planeten|太陽系を俯瞰|태양계 조망
火星峡谷|Martian canyons|Cañones de Marte|Canyons de Mars|Marsschluchten|火星の峡谷|화성 협곡
木星风暴|Jupiter’s storm|Tormenta de Júpiter|Tempête de Jupiter|Jupiters Sturm|木星の嵐|목성의 폭풍
土星环缝|Saturn’s rings|Anillos de Saturno|Anneaux de Saturne|Saturnringe|土星の環|토성의 고리
穿越冰环|Through the rings|Entre los anillos|Dans les anneaux|Durch die Ringe|氷の環を抜けて|얼음 고리 통과
回望 · 暗淡蓝点|Pale Blue Dot|Un punto azul pálido|Un point bleu pâle|Blassblauer Punkt|淡い青い点|창백한 푸른 점
三颗太阳|Three suns|Tres soles|Trois soleils|Drei Sonnen|三つの太陽|세 개의 태양
寻找太阳|Find the Sun|Busca el Sol|Repérer le Soleil|Sonne finden|太陽を探す|태양 찾기
银心黑洞|Galactic black hole|Agujero negro|Trou noir central|Schwarzes Loch|銀河中心のブラックホール|은하 중심 블랙홀
深入旋臂|Into the spiral|En la espiral|Dans la spirale|Im Spiralarm|渦巻腕の中へ|나선팔 내부
下一站 · |Next stop · |Próxima parada · |Prochaine étape · |Nächster Halt · |次の地点 · |다음 지점 ·
进入全空间|Enter VR|Entrar en RV|Entrer en VR|VR starten|VRに入る|VR 입장
退出全空间|Exit VR|Salir de RV|Quitter la VR|VR verlassen|VRを終了|VR 종료
回正|Recenter|Centrar|Recentrer|Zentrieren|正面に戻す|중심 재설정
收起|Close|Cerrar|Fermer|Schließen|閉じる|닫기
点选|Select|Elegir|Choisir|Auswahl|選択|선택
手柄|Controller|Mando|Manette|Controller|コントローラー|컨트롤러
手势|Hands|Manos|Mains|Hände|ハンド|손
操作指南|Flight manual|Manual de vuelo|Guide de vol|Flughandbuch|操作ガイド|비행 안내
自由探索|Explore|Explorar|Explorer|Erkunden|自由探索|자유 탐사
目标档案|Destination|Destino|Destination|Ziel|目的地|목적지
当前位置|Location|Ubicación|Position|Standort|現在地|현재 위치
近看|Close view · |Acercarse · |Gros plan · |Nahansicht · |接近 · |근접 ·
静海 · 阿波罗 11 号|Apollo 11|Apolo 11|Apollo 11|Apollo 11|アポロ11号|아폴로 11호
雨海 · 玉兔号|Yutu rover|Róver Yutu|Rover Yutu|Yutu-Rover|月面車「玉兎」|위투 탐사차
按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看|Left stick moves, right turns. Click to pause or resume. Trigger flies or selects. A/X menu, B/Y info.|Izquierdo mueve, derecho gira. Pulsa para pausar o seguir. Gatillo para volar o elegir. A/X menú, B/Y info.|Gauche pour avancer, droite pour tourner. Appui pour pause ou reprise. Gâchette pour voler ou choisir.|Links bewegen, rechts drehen. Stick drücken für Pause oder Fortsetzung. Abzug zum Fliegen oder Wählen.|左で移動、右で旋回。押し込みで一時停止・再開。トリガーで飛行・決定。A/X メニュー、B/Y 詳細。|왼쪽 이동, 오른쪽 회전. 스틱 클릭으로 일시 정지 및 재개. 트리거로 비행 및 선택. A/X 메뉴, B/Y 정보.
翻掌一秒开星图 · 抬右手指向飞行 · 双手抬起加速 · 左捏选取|Palm up 1 s for map. Point right index to fly. Raise both to boost. Left pinch selects.|Palma arriba 1 s. Apunta con el índice derecho. Ambas manos aceleran. Pinza izquierda elige.|Paume levée 1 s. Visez de l’index droit. Levez les deux mains pour accélérer. Pince gauche pour choisir.|Handfläche hoch 1 s. Rechts zeigen zum Fliegen. Beide Hände hoch zum Beschleunigen. Links kneifen zur Auswahl.|手のひらを上に1秒で地図。右の人差し指で飛行、両手を上げて加速。左ピンチで選択。|손바닥을 위로 1초. 오른손 검지로 비행, 두 손을 들면 가속, 왼손 집기로 선택.
任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。|Start anywhere. Use A/X or turn your palm up for tour controls. Thrust to interrupt, click a stick to resume.|Elige una parada. A/X o palma arriba abre el menú. Pulsa el stick para continuar.|Choisissez une étape. A/X ou paume en haut pour le menu. Appui sur le stick pour reprendre.|Station wählen. A/X oder Handfläche nach oben für das Menü. Stick drücken zum Fortsetzen.|好きな地点を選択。A/Xか手のひらを上にしてメニュー。移動で中断、スティック押込で再開。|원하는 지점에서 시작하세요. A/X 또는 손바닥으로 메뉴를 열고 스틱을 눌러 재개합니다.
按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。|Drag with trigger or pinch. Use −/+ to fine-tune. Orbits pause in transit.|Arrastra con el gatillo o los dedos. Ajusta con −/+.|Glissez avec la gâchette ou pincez. Affinez avec −/+.|Abzug halten oder kneifen und ziehen. Mit −/+ fein einstellen.|トリガーかピンチでドラッグ。−/+ で微調整。移動中は公転停止。|트리거나 손가락으로 끌고 −/+로 조정하세요. 이동 중에는 공전이 멈춥니다.
扳机确认|Trigger to select|Gatillo para elegir|Gâchette pour choisir|Abzug zur Auswahl|トリガーで決定|트리거로 선택
停留 1 秒|Hold 1 s|Mantén 1 s|Fixer 1 s|1 s halten|1秒注視|1초 응시
移出 1 秒收起|Look away 1 s to close|Mira fuera 1 s|Écartez 1 s|1 s wegsehen|1秒外すと閉じる|1초 벗어나면 닫힘
开启标注|Show labels|Ver nombres|Afficher les noms|Namen zeigen|ラベル表示|이름 표시
关闭标注|Hide labels|Ocultar nombres|Masquer les noms|Namen aus|ラベル非表示|이름 숨기기
显示身体|Show suit|Ver traje|Voir la tenue|Anzug zeigen|身体を表示|몸 표시
隐藏身体|Hide suit|Ocultar traje|Masquer la tenue|Anzug aus|身体を隠す|몸 숨기기
背景音乐与音效|Audio|Audio|Son|Ton|音声|오디오
天体标注|Labels|Nombres|Noms|Namen|ラベル|이름
切换第一人称身体显隐|Toggle suit|Mostrar u ocultar traje|Afficher ou masquer la tenue|Anzug umschalten|身体の表示切替|몸 표시 전환
中止航行|Stop|Detener|Arrêter|Stopp|中止|중지
停止航行|Stop flight|Detener|Arrêter|Stopp|飛行中止|비행 중지
从轨道看|Orbital view|Desde la órbita|Vue orbitale|Orbitansicht|軌道から見る|궤도에서 보기
展开 / 收回智子|Unfold / fold|Desplegar / plegar|Déployer / replier|Entfalten / falten|展開・収納|펼치기 / 접기
展开 / 收回|Unfold / fold|Desplegar / plegar|Déployer / replier|Entfalten / falten|展開・収納|펼치기 / 접기
查看金唱片 · 模拟通信|Record & radio|Disco y radio|Disque et radio|Platte und Funk|レコード・通信|레코드와 교신
近看唱片|View record|Ver disco|Voir le disque|Platte ansehen|レコードを見る|레코드 보기
模拟通信|Radio|Radio|Radio|Funk|通信|교신
靠近光子环|Photon ring|Anillo de fotones|Anneau de photons|Photonenring|光子リング|광자 고리
俯瞰吸积盘|Above the disk|Sobre el disco|Survol du disque|Über der Scheibe|円盤を俯瞰|원반 조망
推力|Thrust|Impulso|Poussée|Schub|推力|추력
背包|Jetpack|Mochila|Propulseur|Jetpack|ジェットパック|제트팩
在控制面选择继续或换站，推进即可自由飞行|Click a stick to resume. Thrust for free flight.|Pulsa para seguir. Impulsa para volar libremente.|Appuyez pour reprendre. Propulsez pour voler librement.|Stick drücken zum Fortsetzen. Schub für freien Flug.|押し込みで再開。推進で自由飛行。|스틱을 눌러 재개하고 추진하면 자유 비행합니다.
`);const Ap=`
The cyan ring marks Tianhe’s hatch above Earth.|El aro turquesa señala la entrada de Tianhe.|L’anneau turquoise marque le sas de Tianhe.|Der türkise Ring markiert die Luke von Tianhe.|青緑の光の環が天和の入口です。|청록색 고리가 톈허의 입구입니다.
Plants on the left, hoses on the right. The crew sleeps beyond the hatch.|Plantas a la izquierda, mangueras a la derecha. Al fondo se duerme.|Plantes à gauche, tuyaux à droite. Les couchettes sont derrière le sas.|Links Pflanzen, rechts Schläuche. Hinter der Luke wird geschlafen.|左は植物、右はホース。ハッチの奥は居住区です。|왼쪽에는 식물, 오른쪽에는 호스가 있고 문 너머는 생활 공간입니다.
The dark seas are frozen lava plains. Find Earth beyond the Moon.|Los mares oscuros son llanuras de lava solidificada. Busca la Tierra.|Ces mers sombres sont des plaines de lave solidifiée. Cherchez la Terre.|Die dunklen Meere sind erstarrte Lava. Wo ist die Erde?|月の海は固まった溶岩の平原。地球を探しましょう。|검은 바다는 용암이 굳은 평원입니다. 지구를 찾아보세요.
In 1969 humans first walked here. Look below Eagle’s ladder.|Aquí pisamos la Luna en 1969. Mira bajo la escalera del Eagle.|Les premiers pas datent de 1969. Regardez au pied de l’échelle.|1969 betraten Menschen hier den Mond. Schau unter die Leiter.|1969年、人類が初めて月面に降りました。はしごの下に注目。|1969년 인류가 첫발을 내디딘 곳입니다. 사다리 밑을 보세요.
Follow the tracks to Yutu, the rover delivered by Chang’e 3.|Sigue las huellas hasta Yutu. Llegó con Chang’e 3.|Suivez les traces de Yutu, déposé par Chang’e 3.|Die Spuren führen zu Yutu, dem Rover von Chang’e 3.|車輪の跡をたどると、嫦娥3号が運んだ玉兎がいます。|바퀴 자국을 따라 창어 3호가 내려놓은 위투를 찾아보세요.
An imagined Earthrise. At this site Earth normally hangs high in the sky.|Salida imaginaria. Aquí la Tierra suele estar alta en el cielo.|Lever de Terre imaginé. Ici la Terre reste normalement haute dans le ciel.|Ein inszenierter Erdaufgang. Hier steht die Erde meist hoch am Himmel.|想像上の地球の出です。実際には地球は高い位置に見えます。|상상으로 그린 장면입니다. 여기서 지구는 보통 높이 떠 있습니다.
Dark spots are cooler. Watch plasma rise along magnetic arches.|Las manchas son más frías. El plasma sigue arcos magnéticos.|Les taches sont plus froides. Le plasma suit les arcs magnétiques.|Flecken sind kühler. Plasma steigt entlang der Magnetbögen auf.|黒点は周囲より低温です。縁で噴き上がるプラズマに注目。|흑점은 주변보다 차갑습니다. 가장자리의 플라스마를 보세요.
Trace the orbits outward. The small loop around Earth is the Moon’s path.|El pequeño círculo alrededor de la Tierra es la órbita lunar.|Le petit cercle autour de la Terre est l’orbite de la Lune.|Der kleine Ring um die Erde ist die Mondbahn.|地球を囲む小さな輪が月の軌道です。|지구를 둘러싼 작은 원은 달의 궤도입니다.
Without much atmosphere, ancient impact craters survive.|La tenue atmósfera conserva antiguos cráteres.|Les cratères anciens subsistent sous une atmosphère ténue.|Die alten Krater bleiben in der dünnen Atmosphäre erhalten.|大気が薄く、古いクレーターが残っています。|대기가 희박해 오래된 충돌구가 남아 있습니다.
These clouds hide a world that spins opposite to Earth.|Bajo las nubes, Venus gira en sentido opuesto a la Tierra.|Sous ces nuages, Vénus tourne en sens inverse de la Terre.|Unter den Wolken dreht sich Venus andersherum als die Erde.|雲の下では金星が地球と逆向きに自転しています。|구름 아래 금성은 지구와 반대로 자전합니다.
Remember this blue ocean. From Voyager it will be a single speck.|Recuerda este océano. Desde Voyager será un punto.|Retenez ce bleu. Depuis Voyager, ce sera un point.|Präge dir das Blau ein. Von Voyager aus bleibt nur ein Punkt.|海の青を覚えてください。遠くからは一点に見えます。|푸른 바다를 기억하세요. 보이저에서는 점 하나로 보입니다.
Valles Marineris stretches thousands of kilometres near the equator.|Valles Marineris se extiende miles de kilómetros cerca del ecuador.|Valles Marineris s’étend sur des milliers de kilomètres.|Valles Marineris erstreckt sich über Tausende Kilometer.|赤道近くのマリネリス峡谷は数千キロにわたります。|적도 근처 마리네리스 협곡은 수천 km에 달합니다.
These early Solar System fragments are shown closer together.|Estos restos primitivos se muestran más juntos de lo real.|Ces débris anciens sont rapprochés pour la visite.|Die frühen Bruchstücke sind hier dichter zusammengerückt.|太陽系初期の岩石を実際より密に描いています。|초기 태양계 잔해를 실제보다 촘촘하게 배치했습니다.
The Great Red Spot is a storm that has lasted for centuries.|La Gran Mancha Roja es una tormenta que dura siglos.|La Grande Tache rouge est une tempête vieille de plusieurs siècles.|Der Große Rote Fleck ist ein jahrhundertealter Sturm.|大赤斑は何世紀も続く嵐です。|대적점은 수백 년간 이어진 폭풍입니다.
Find the dark arc in the rings. It is the Cassini Division.|El arco oscuro entre los anillos es la división de Cassini.|L’arc sombre est la division de Cassini.|Der dunkle Bogen ist die Cassinische Teilung.|環の暗い弧がカッシーニの間隙です。|고리 사이 어두운 틈은 카시니 간극입니다.
Watch icy fragments slip past at different speeds.|Los fragmentos de hielo pasan a distintas velocidades.|Les blocs de glace défilent à des vitesses différentes.|Eisbrocken ziehen unterschiedlich schnell vorbei.|氷の粒がさまざまな速さで通り過ぎます。|얼음 조각들이 저마다 다른 속도로 스쳐 갑니다.
Uranus spins almost on its side. One season lasts over 20 years.|Urano gira de lado. Una estación dura más de 20 años.|Uranus tourne sur le flanc. Une saison dépasse 20 ans.|Uranus dreht sich fast liegend. Eine Jahreszeit dauert über 20 Jahre.|横倒しの天王星では一つの季節が20年以上続きます。|누운 듯 자전하는 천왕성의 한 계절은 20년이 넘습니다.
Neptune’s blue clouds race in winds faster than sound.|En Neptuno los vientos pueden superar la velocidad del sonido.|Les vents de Neptune peuvent dépasser la vitesse du son.|Auf Neptun wehen Winde schneller als der Schall.|海王星では音速を超える風が吹きます。|해왕성에서는 음속보다 빠른 바람이 붑니다.
Find Pluto’s heart. Nitrogen ice covers the left lobe.|Busca el corazón de Plutón. A la izquierda hay hielo de nitrógeno.|Le cœur de Pluton est couvert à gauche de glace d’azote.|Links im Herzen Plutos liegt eine Ebene aus Stickstoffeis.|ハートの左側に窒素の氷原が広がります。|명왕성 하트 왼쪽에는 질소 얼음 평원이 펼쳐집니다.
Launched in 1977, Voyager points its dish back home.|Desde 1977, Voyager viaja con su antena dirigida a casa.|Lancée en 1977, Voyager pointe son antenne vers la Terre.|Voyager startete 1977. Die Antenne zeigt zur Erde.|1977年に旅立った探査機のアンテナは地球を向いています。|1977년 출발한 보이저의 안테나는 지구를 향합니다.
The cover shows how to play Earth’s sounds and greetings.|La cubierta explica cómo escuchar los saludos de la Tierra.|La pochette explique comment écouter les sons de la Terre.|Die Hülle erklärt, wie man die Grüße der Erde abspielt.|カバーには地球の音や挨拶の再生方法があります。|덮개에는 지구의 소리와 인사를 재생하는 법이 있습니다.
That speck in the sunbeam is Earth, seen by Voyager in 1990.|Ese punto en el rayo de luz es la Tierra. Voyager, 1990.|Ce point dans le rayon de soleil est la Terre. Voyager, 1990.|Der Punkt im Lichtstrahl ist die Erde. Voyager, 1990.|光の筋に浮かぶ点が地球です。1990年の写真です。|빛줄기 속 작은 점이 1990년 보이저가 본 지구입니다.
Three fictional suns tug at one another. Can you predict the next turn?|Tres soles ficticios se atraen. ¿Puedes prever el siguiente giro?|Trois soleils fictifs s’attirent. Devinez le prochain virage.|Drei fiktive Sonnen ziehen einander an. Wohin geht es jetzt?|架空の三つの太陽が引き合います。次の動きを予想してみましょう。|가상의 태양 셋이 서로 끌어당깁니다. 다음 방향을 맞혀 보세요.
Light runs along the ridges below the polar laboratory.|La luz recorre las montañas bajo el laboratorio polar.|La lumière parcourt les crêtes sous le laboratoire polaire.|Licht läuft über die Berge unter dem Polarlabor.|極地の実験場の下を光の網が走ります。|극지 실험장 아래 산등성이를 빛이 따라갑니다.
The proton unfolds into a lattice covering the sky.|El protón se despliega en una red que cubre el cielo.|Le proton se déploie en un réseau couvrant le ciel.|Das Proton entfaltet sich zu einem Netz am Himmel.|陽子が展開し、光の網が空を覆います。|양성자가 펼쳐지며 빛의 그물이 하늘을 덮습니다.
The gold beacon marks our Sun in the Orion Arm.|La baliza dorada marca el Sol en el brazo de Orión.|La balise dorée situe le Soleil dans le bras d’Orion.|Das goldene Signal markiert die Sonne im Orionarm.|金の光がオリオン腕にある太陽の位置です。|금빛 표식이 오리온팔에 있는 태양입니다.
Gravity bends light from behind the disk into arcs around the shadow.|La gravedad curva la luz del disco en arcos alrededor de la sombra.|La gravité courbe la lumière du disque autour de l’ombre.|Die Schwerkraft lenkt das Licht der Scheibe um den Schatten.|円盤の裏側の光が重力で曲がり、弧を描きます。|중력이 원반 뒷면의 빛을 휘어 그림자 둘레에 호를 만듭니다.
Light takes about 2.5 million years to reach Earth from here.|La luz tarda unos 2,5 millones de años en llegar a la Tierra.|La lumière met 2,5 millions d’années à atteindre la Terre.|Licht braucht von hier 2,5 Millionen Jahre bis zur Erde.|ここから地球まで光で約250万年です。|이곳의 빛이 지구에 오려면 약 250만 년이 걸립니다.
Follow an arm to the small companion galaxy.|Sigue un brazo hasta la pequeña galaxia vecina.|Suivez un bras vers la petite galaxie voisine.|Folge dem Arm zur kleinen Begleitgalaxie.|腕の先に小さな伴銀河を探しましょう。|나선팔을 따라 작은 동반 은하를 찾아보세요.
Young blue stars surround us inside the spiral arm.|Nos rodean estrellas azules jóvenes en la espiral.|De jeunes étoiles bleues entourent notre vaisseau.|Junge blaue Sterne umgeben uns im Spiralarm.|若い青い星が周囲を囲みます。|젊고 푸른 별들이 우리를 둘러쌉니다.
A dark dust lane gives this galaxy its hat shape.|Una banda de polvo dibuja la forma de un sombrero.|Une bande de poussière dessine un chapeau.|Ein dunkles Staubband verleiht der Galaxie ihre Hutform.|暗い塵の帯が帽子の形を作ります。|어두운 먼지 띠가 모자 모양을 만듭니다.
The observable horizon is not a wall. Imagine three possible geometries.|El horizonte observable no es un muro. Imagina tres geometrías.|L’horizon observable n’est pas un mur. Imaginons trois géométries.|Der sichtbare Horizont ist keine Wand. Drei mögliche Formen folgen.|観測の限界は壁ではありません。三つの仮説を見てみましょう。|관측의 끝은 벽이 아닙니다. 세 가지 가설을 살펴봅니다.
Hypothesis 1 · The cosmic web extends without end.|Hipótesis 1 · Una red cósmica infinita.|Hypothèse 1 · Une toile cosmique infinie.|Hypothese 1 · Ein unendliches kosmisches Netz.|仮説1 · 宇宙の網は無限に続きます。|가설 1 · 우주 그물은 끝없이 이어집니다.
Hypothesis 2 · Finite but edgeless, like the surface of a sphere.|Hipótesis 2 · Finito y sin bordes, como la superficie de una esfera.|Hypothèse 2 · Fini sans bord, comme la surface d’une sphère.|Hypothese 2 · Endlich und randlos wie eine Kugeloberfläche.|仮説2 · 球面のように有限でも端はありません。|가설 2 · 구면처럼 유한하지만 끝이 없습니다.
Hypothesis 3 · Light loops through space. One galaxy appears many times.|Hipótesis 3 · La luz da vueltas. Una galaxia aparece varias veces.|Hypothèse 3 · La lumière fait le tour. Une galaxie apparaît plusieurs fois.|Hypothese 3 · Licht kehrt zurück. Eine Galaxie erscheint mehrfach.|仮説3 · 光が巡り、同じ銀河が何度も見えます。|가설 3 · 빛이 되돌아와 같은 은하가 여러 번 보입니다.
`.trim().split(`
`).map(i=>i.split("|"));function yf(i,e){return Uo<0?et(e):Ap[i][Uo]}Rl(`
距目标中心|Distance|Distancia|Distance|Entfernung|中心距離|중심 거리
距中心|Distance|Distancia|Distance|Entfernung|中心距離|중심 거리
距表面|Altitude|Altitud|Altitude|Höhe|高度|고도
轨道高度|Orbit altitude|Altitud orbital|Altitude orbitale|Bahnhöhe|軌道高度|궤도 고도
参考半径|Radius|Radio|Rayon|Radius|半径|반지름
百万光年|Mly|Mal|Mal|Mio. Lj|百万光年|백만 광년
光年|ly|al|al|Lj|光年|광년
光日|light-days|días luz|jours-lumière|Lichttage|光日|광일
万公里|×10⁴ km|×10⁴ km|×10⁴ km|×10⁴ km|万km|만 km
空间站|Station|Estación|Station|Station|宇宙基地|우주정거장
行星|Planet|Planeta|Planète|Planet|惑星|행성
卫星|Moon|Satélite|Satellite|Mond|衛星|위성
恒星|Star|Estrella|Étoile|Stern|恒星|항성
岩石群|Asteroids|Asteroides|Astéroïdes|Asteroiden|小惑星群|소행성군
矮行星|Dwarf planet|Planeta enano|Planète naine|Zwergplanet|準惑星|왜행성
探测器|Probe|Sonda|Sonde|Sonde|探査機|탐사선
科幻场景|Fiction|Ficción|Fiction|Fiktion|フィクション|공상 과학
棒旋星系|Barred spiral|Espiral barrada|Spirale barrée|Balkenspirale|棒渦巻銀河|막대나선은하
超大质量黑洞|Black hole|Agujero negro|Trou noir|Schwarzes Loch|ブラックホール|블랙홀
空间形态想象|Hypotheses|Hipótesis|Hypothèses|Hypothesen|仮説|가설
地月公转|Earth & Moon|Tierra y Luna|Terre et Lune|Erde und Mond|地球と月|지구와 달
台风与雷暴|Typhoon|Tifón|Typhon|Taifun|台風と雷|태풍과 번개
极地极光|Aurora|Aurora|Aurore|Polarlicht|オーロラ|오로라
银河与猎户臂|Orion Arm|Brazo de Orión|Bras d’Orion|Orionarm|オリオン腕|오리온팔
天宫|Tiangong|Tiangong|Tiangong|Tiangong|天宮|톈궁
月面漫游|Moonwalk|Paseo lunar|Marche lunaire|Mondtour|月面探索|달 탐사
历史任务 · 模拟重建|Historic sites|Lugares históricos|Sites historiques|Historische Orte|着陸地点|착륙지
点选月图上的任意位置，或选择下方的任务路标。|Tap the map or choose a landing site.|Toca el mapa o elige un lugar.|Touchez la carte ou choisissez un site.|Karte antippen oder Ort wählen.|地図か着陸地点を選択してください。|지도 또는 착륙지를 선택하세요.
选址|Site|Lugar|Site|Ort|場所|위치
个地点|places|lugares|lieux|Orte|地点|지점
全屏|Fullscreen|Pantalla completa|Plein écran|Vollbild|全画面|전체 화면
切换第一 / 第三人称|Change view|Cambiar vista|Changer de vue|Ansicht wechseln|視点変更|시점 전환
飞行|Fly|Volar|Voler|Fliegen|飛行|비행
升降|Up/down|Altura|Altitude|Höhe|昇降|상하
拖动转向|Drag to turn|Arrastra para girar|Glisser pour tourner|Ziehen zum Drehen|ドラッグで旋回|드래그로 회전
滚轮调速|Scroll for speed|Rueda para velocidad|Molette pour la vitesse|Mausrad für Tempo|ホイールで加減速|휠로 속도 조절
星图|Map|Mapa|Carte|Karte|星図|지도
`);for(const[i,e]of Object.entries({太阳活动:"太阳活动区",穿入土星环:"穿越冰环",大红斑风暴:"木星风暴",三日共舞:"三颗太阳",回望暗淡蓝点:"回望 · 暗淡蓝点",月面地出:"回望 · 月面地出",深入涡状星系:"深入旋臂",进入智子实验场:"智子实验场",旅行者金唱片:"金唱片",在此着陆:"在此着陆",全空间:"进入全空间"}))kr.set(i,kr.get(e));Rl(`
太阳 · 猎户臂|Sun · Orion Arm|Sol · Brazo de Orión|Soleil · Bras d’Orion|Sonne · Orionarm|太陽 · オリオン腕|태양 · 오리온팔
月面探测|Lunar survey|Exploración lunar|Exploration lunaire|Monderkundung|月面探査|달 탐사
当前地点|You are here|Estás aquí|Vous êtes ici|Hier bist du|現在地|현재 위치
点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。|Open lunar routes for bearings and distances. Craters depend on location.|Consulta las rutas para ver rumbos y distancias. Los cráteres dependen del lugar.|Les itinéraires indiquent cap et distance. Les cratères dépendent du lieu.|Die Mondrouten zeigen Kurs und Entfernung. Die Krater hängen vom Ort ab.|月面案内に方位と距離を表示します。地形は座標で決まります。|달 길잡이에서 방향과 거리를 확인하세요. 지형은 좌표에 따라 달라집니다.
左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。|The cover shows how to play the record and a pulsar map. The gold-plated copper disc carries greetings in 55 languages.|La funda muestra cómo reproducir el disco y un mapa de púlsares. El disco de cobre bañado en oro lleva saludos en 55 idiomas.|La pochette montre le mode de lecture et une carte de pulsars. Le disque de cuivre doré porte des salutations en 55 langues.|Auf der Hülle stehen eine Abspielanleitung und eine Pulsarkarte. Die vergoldete Kupferplatte enthält Grüße in 55 Sprachen.|左のカバーには再生方法とパルサー地図が刻まれています。右の金めっき銅盤には55言語の挨拶が入っています。|왼쪽 덮개에는 재생법과 펄서 지도가 새겨져 있습니다. 오른쪽 금도금 구리 음반에는 55개 언어의 인사말이 담겨 있습니다.
金唱片封套和唱片|Record and cover|Disco y funda|Disque et pochette|Platte und Hülle|レコードとカバー|음반과 덮개
靠近唱片|Approach record|Acercarse al disco|Approcher du disque|Zur Platte|レコードに接近|음반 접근
发送遥测请求 · 模拟|Request simulated telemetry|Simular telemetría|Simuler la télémétrie|Telemetrie simulieren|模擬通信を送信|모의 원격 측정 요청
上行信号已发送 · 等待模拟回波…|Waiting for simulated reply…|Esperando respuesta simulada…|En attente du signal simulé…|Warte auf simulierte Antwort…|模擬応答を待っています…|모의 응답 대기 중…
收到模拟遥测 · 日心速度 17 km/s · 相距|Simulated data · 17 km/s · Range|Simulación · 17 km/s · Distancia|Simulation · 17 km/s · Distance|Simulation · 17 km/s · Abstand|模擬データ · 17 km/s · 距離|모의 데이터 · 17 km/s · 거리
指向目的地推进，向上抬升，向下接近月面。|Point up to rise or down to descend. |Apunta arriba para subir o abajo para bajar. |Visez vers le haut ou le bas pour changer d’altitude. |Nach oben oder unten zielen, um die Höhe zu ändern. |上下に向けて高度を調整。|위아래로 조준해 고도를 조절하세요.
掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right icon for 1 s|Palma arriba o mira el icono inferior derecho 1 s|Paume vers le haut ou regardez en bas à droite 1 s|Handfläche nach oben oder 1 s nach rechts unten schauen|手のひらを上に向けるか右下の印を1秒注視|손바닥을 펴거나 오른쪽 아래 아이콘을 1초간 응시
当前浏览器不支持全屏|Fullscreen unavailable|Pantalla completa no disponible|Plein écran indisponible|Vollbild nicht verfügbar|全画面非対応|전체 화면 미지원
正在接入天宫空间站…|Connecting to Tiangong…|Conectando con Tiangong…|Connexion à Tiangong…|Verbindung mit Tiangong…|天宮に接続中…|톈궁 연결 중…
连接中…|Connecting…|Conectando…|Connexion…|Verbinde…|接続中…|연결 중…
重试全空间|Retry VR|Reintentar RV|Relancer la RV|VR erneut starten|VRを再試行|VR 재시도
左捏选取|Pinch left to select|Pellizco izq. para elegir|Pince gauche pour choisir|Links zum Auswählen kneifen|左ピンチで選択|왼손 집기로 선택
抬右手指向飞行|Point right to fly|Apunta con la derecha|Pointez à droite|Rechts zeigen|右手で指して飛行|오른손으로 가리켜 비행
翻掌导航|Palm up for map|Palma arriba|Paume levée|Handfläche hoch|手のひらで地図|손바닥으로 지도
扳机前进|Trigger flies|Gatillo para volar|Gâchette pour voler|Abzug zum Fliegen|トリガーで前進|트리거로 전진
查看|Info|Información|Infos|Info|詳細|정보
导航|Map|Mapa|Carte|Karte|地図|지도
滑杆|Slider|Deslizador|Curseur|Regler|スライダー|슬라이더
速度|Speed|Velocidad|Vitesse|Tempo|速度|속도
互动|Interact|Interactuar|Interagir|Interagieren|操作|상호작용
头瞄|Head|Cabeza|Tête|Kopf|頭部|머리
注视|Gaze|Mirada|Regard|Blick|視線|시선
返回天宫空间站|Return to Tiangong|Volver a Tiangong|Retour à Tiangong|Zurück zu Tiangong|天宮に戻る|톈궁으로 돌아가기
查看影像与软件来源|Credits|Créditos|Crédits|Quellen|クレジット|출처
关闭|Close|Cerrar|Fermer|Schließen|閉じる|닫기
切换视角|Change view|Cambiar vista|Changer de vue|Ansicht wechseln|視点変更|시점 전환
自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。|Orbits pause in transit. Set thrust separately on the main screen.|Las órbitas se pausan en vuelo automático. Ajusta el impulso en la pantalla principal.|Les orbites sont figées en vol automatique. La poussée se règle sur l’écran principal.|Im Autopilot ruhen die Umlaufbahnen. Schub im Hauptbild einstellen.|自動航行中は軌道が停止します。推力はメイン画面で調整できます。|자동 비행 중에는 궤도가 멈춥니다. 추진력은 메인 화면에서 조절하세요.
点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。|Choose a destination. Set orbit speed in flight settings.|Elige un destino. Ajusta la velocidad orbital en los ajustes de vuelo.|Choisissez une destination. Réglez la vitesse orbitale dans les réglages du vol.|Wähle ein Ziel. Das Umlauftempo steht in den Flugeinstellungen.|天体を選んで説明を表示。飛行設定で公転速度を調整。|천체를 선택하세요. 비행 설정에서 공전 속도를 조절하세요.
点选任意地点查看完整介绍、距离和飞行选项。|Select a place for details, distance and flight options.|Elige un lugar para ver detalles, distancia y opciones.|Sélectionnez un lieu pour voir les détails et la distance.|Wähle ein Ziel für Infos, Entfernung und Flugoptionen.|地点を選んで詳細と距離を表示。|장소를 선택해 설명과 거리를 확인하세요.
选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。|Pick a mission or choose your own landing site.|Elige una misión o tu propio lugar de alunizaje.|Choisissez une mission ou votre propre site.|Wähle eine Mission oder einen eigenen Landeplatz.|ミッションか着陸地点を選択。|임무 또는 착륙 지점을 고르세요.
先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。|Pick a point, then confirm. Dots mark past missions.|Elige un punto y confirma. Los puntos indican misiones anteriores.|Choisissez un point et confirmez. Les points indiquent les missions passées.|Punkt wählen und bestätigen. Leuchtpunkte zeigen Missionen.|地点を選んで着陸。光点は過去の着陸地点です。|지점을 고르고 확인하세요. 빛나는 점은 과거 착륙지입니다.
扳机确认   ·   A / X 导航|Trigger selects · A/X map|Gatillo · A/X mapa|Gâchette · A/X carte|Abzug · A/X Karte|トリガー決定 · A/X 地図|트리거 확인 · A/X 지도
翻掌导航   ·   抬右手推进|Palm up · Point to fly|Palma arriba · Apunta|Paume levée · Visez|Hand hoch · Zeigen|手のひら · 指差し飛行|손바닥 지도 · 검지 비행
选择「飞往目标」启航   ·   从星图选择其他目的地|Select a flight or return to the map|Elige un vuelo o vuelve al mapa|Choisissez un vol ou revenez à la carte|Flug wählen oder zur Karte zurückkehren|出発するか地図に戻る|출발하거나 지도로 돌아가기
高度|Altitude|Altitud|Altitude|Höhe|高度|고도
跟飞|Escort|Escolta|Suivi|Begleitflug|追従|동행
身后|Behind|Detrás|Derrière|Hinten|後方|뒤
距目标|Range|Distancia|Distance|Entfernung|距離|거리
自由着陆点|Custom site|Sitio libre|Site libre|Eigene Landestelle|自由着陸地点|자유 착륙지
自由着陆 · 选择月面路标前往历史任务现场|Open lunar routes to visit past missions.|Abre las rutas para visitar misiones pasadas.|Ouvrez les itinéraires pour visiter les missions passées.|Öffne die Mondrouten für frühere Missionen.|月面案内から過去の着陸地点へ。|달 길잡이에서 과거 임무를 확인하세요.
已收回实验装置|Experiment reset|Experimento reiniciado|Expérience réinitialisée|Experiment zurückgesetzt|実験をリセット|실험 초기화
抬头看 · 智子正从天顶向全球展开|Look up to see the lattice unfold.|Mira arriba para ver la red desplegarse.|Levez les yeux pour voir le réseau se déployer.|Schau nach oben, das Gitter entfaltet sich.|上空で格子が広がっています。|하늘에 펼쳐지는 격자를 보세요.
处任务现场|sites|lugares|sites|Orte|地点|지점
从当前位置出发|from here|desde aquí|d’ici|von hier|現在地から|여기서 출발
按方位飞往任务现场|routes|rutas|itinéraires|Routen|ルート|경로
任务重建|Reconstruction|Reconstrucción|Reconstitution|Rekonstruktion|再現|재현
年任务现场|mission|misión|mission|Mission|ミッション|임무
重置为 1×|Reset 1×|Restablecer 1×|Rétablir 1×|Zurück auf 1×|1×に戻す|1× 복원
自转与公转倍率|Orbit rate|Velocidad orbital|Vitesse orbitale|Umlauftempo|公転速度|공전 속도
速度倍率|Speed|Velocidad|Vitesse|Tempo|速度|속도
降低倍率|Slower|Más lento|Ralentir|Langsamer|減速|감속
提高倍率|Faster|Más rápido|Accélérer|Schneller|加速|가속
`);const Rp={"。从星图选地点看介绍，抵达后再开面板进入近景。":"",虹湾:"Sinus Iridum","冯·卡门撞击坑":"Von Kármán",风暴洋:"Oceanus Procellarum","弗拉·毛罗高地":"Fra Mauro",哈德利月溪:"Hadley Rille",笛卡尔高地:"Descartes","陶拉斯－利特罗谷":"Taurus–Littrow"," 号":""};for(const[i,e]of Object.entries(Rp))kr.set(i,e);const nh=Object.fromEntries(`
io|Volcanoes erupt across this moon of Jupiter.|En esta luna de Júpiter abundan los volcanes activos.|De nombreux volcans sont actifs sur cette lune de Jupiter.|Auf diesem Jupitermond brechen viele Vulkane aus.|木星の衛星で、多くの火山が噴火しています。|화산 활동이 활발한 목성의 위성입니다.
europa|Ice may hide a salty ocean.|Bajo el hielo podría haber un océano salado.|La glace pourrait cacher un océan salé.|Unter dem Eis könnte ein salziger Ozean liegen.|氷の下には塩水の海があるかもしれません。|얼음 아래에 소금물 바다가 있을 수 있습니다.
ganymede|The largest moon in the Solar System has its own magnetic field.|La mayor luna del sistema solar tiene campo magnético propio.|La plus grande lune du Système solaire a son propre champ magnétique.|Der größte Mond des Sonnensystems hat ein eigenes Magnetfeld.|太陽系最大の衛星で、独自の磁場を持ちます。|태양계 최대의 위성으로 자체 자기장이 있습니다.
callisto|Ancient impact craters cover this moon.|Los antiguos cráteres cubren esta luna.|De vieux cratères couvrent cette lune.|Alte Einschlagkrater bedecken den Mond.|古い衝突クレーターが地表を覆います。|오래된 충돌구가 표면을 덮고 있습니다.
titan|Lakes of liquid methane lie beneath the orange haze.|Bajo la bruma naranja hay lagos de metano líquido.|Sous la brume orange se trouvent des lacs de méthane.|Unter dem orangen Dunst liegen Methanseen.|橙色の霞の下に液体メタンの湖があります。|주황색 안개 아래 액체 메탄 호수가 있습니다.
ceres|A dwarf planet in the asteroid belt.|Un planeta enano del cinturón de asteroides.|Une planète naine de la ceinture d’astéroïdes.|Ein Zwergplanet im Asteroidengürtel.|小惑星帯にある準惑星です。|소행성대에 있는 왜행성입니다.
haumea|Rapid spin stretches this dwarf planet into an ellipsoid.|Su rápida rotación le da forma elipsoidal.|Sa rotation rapide lui donne une forme allongée.|Die schnelle Rotation verformt den Zwergplaneten zum Ellipsoid.|高速の自転で楕円体に変形しています。|빠른 자전으로 타원체 모양이 되었습니다.
makemake|Frozen methane covers this reddish dwarf planet.|Metano helado cubre este mundo rojizo.|Du méthane gelé couvre ce monde rougeâtre.|Gefrorenes Methan bedeckt diese rötliche Welt.|赤みを帯びた地表はメタンの氷で覆われています。|붉은 표면을 메탄 얼음이 덮고 있습니다.
eris|This dwarf planet is more massive than Pluto.|Tiene más masa que Plutón.|Sa masse dépasse celle de Pluton.|Dieser Zwergplanet hat mehr Masse als Pluto.|冥王星より質量の大きな準惑星です。|명왕성보다 질량이 큰 왜행성입니다.
alpha|A star in the Alpha Centauri binary. The triple-star encounter is fictional.|Una estrella de la binaria Alfa Centauri. El encuentro es ficticio.|Une étoile du couple Alpha du Centaure. La scène est fictive.|Ein Stern im Doppelstern Alpha Centauri. Die Szene ist fiktiv.|ケンタウルス座α連星の主星。三つの太陽の場面は創作です。|센타우루스자리 알파 쌍성의 주성으로 세 태양 장면은 허구입니다.
beta|The smaller star of the Alpha Centauri binary.|La estrella menor de la binaria Alfa Centauri.|La plus petite étoile du couple Alpha du Centaure.|Der kleinere Stern im Doppelstern Alpha Centauri.|ケンタウルス座α連星の小さい方の星です。|센타우루스자리 알파 쌍성 중 작은 별입니다.
proxima|The nearest star to our Sun is a red dwarf.|La estrella más cercana al Sol es una enana roja.|L’étoile la plus proche du Soleil est une naine rouge.|Der sonnennächste Stern ist ein Roter Zwerg.|太陽に最も近い恒星で、赤色矮星です。|태양에 가장 가까운 별은 적색 왜성입니다.
sirius|A bright binary star in Canis Major.|Una estrella binaria brillante en Can Mayor.|Une étoile double brillante du Grand Chien.|Ein heller Doppelstern im Großen Hund.|おおいぬ座の明るい連星です。|큰개자리의 밝은 쌍성입니다.
vega|A blue-white star in Lyra.|Una estrella blancoazulada de la Lira.|Une étoile bleu-blanc de la Lyre.|Ein blauweißer Stern in der Leier.|こと座にある青白い恒星です。|거문고자리의 청백색 별입니다.
heic0602a|A face-on spiral galaxy with asymmetric arms.|Una galaxia espiral vista de frente con brazos asimétricos.|Une spirale vue de face aux bras asymétriques.|Eine Spiralgalaxie mit ungleichen Armen in Aufsicht.|非対称な腕を正面から見られる渦巻銀河です。|비대칭 나선팔을 정면에서 볼 수 있는 은하입니다.
ce4|On the far side, Yutu 2 needs a relay to reach Earth.|En la cara oculta, Yutu 2 usa un satélite de enlace.|Sur la face cachée, Yutu 2 utilise un satellite relais.|Auf der Rückseite braucht Yutu 2 einen Relaissatelliten.|月の裏で玉兎2号は中継衛星を使います。|달 뒷면의 위투 2호는 중계 위성을 이용합니다.
a12|The crew recovered parts of Surveyor 3.|La tripulación recuperó piezas de Surveyor 3.|L’équipage a rapporté des pièces de Surveyor 3.|Die Besatzung barg Teile von Surveyor 3.|飛行士はサーベイヤー3号の部品を回収しました。|승무원은 서베이어 3호 부품을 회수했습니다.
a14|A two-wheeled cart carried tools and rocks.|Un carro de dos ruedas llevó herramientas y rocas.|Un chariot à deux roues transportait outils et roches.|Ein Handwagen transportierte Geräte und Steine.|二輪の手押し車で機材と岩石を運びました。|두 바퀴 수레로 도구와 암석을 옮겼습니다.
a15|The first crewed lunar rover explored Hadley Rille.|El primer róver tripulado exploró la grieta Hadley.|Le premier rover habité a exploré la rainure de Hadley.|Das erste bemannte Mondauto erkundete die Hadley-Rille.|初の有人月面車がハドレー谷を調査しました。|최초의 유인 월면차가 해들리 계곡을 탐사했습니다.
a16|The crew collected rocks in the lunar highlands.|La tripulación recogió rocas en las tierras altas.|L’équipage a recueilli des roches sur les hauts plateaux.|Die Besatzung sammelte Gestein im Mondhochland.|月の高地で岩石を採取しました。|달 고지대에서 암석을 채취했습니다.
a17|Geologist Harrison Schmitt found orange soil here.|Aquí el geólogo Harrison Schmitt encontró suelo naranja.|Le géologue Harrison Schmitt a trouvé ici un sol orange.|Geologe Harrison Schmitt fand hier orangefarbenen Boden.|地質学者シュミットがオレンジ色の土を見つけました。|지질학자 슈미트가 주황색 토양을 발견했습니다.
`.trim().split(`
`).map(i=>{const[e,...t]=i.split("|");return[e,t[Uo]]})),Cp=new RegExp([...kr.keys()].sort((i,e)=>e.length-i.length).map(i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"gu");function et(i){return!i||wi==="zh-CN"||!/[一-鿿]/u.test(i)?i:wi==="zh-TW"?i.replace(/[一-鿿]/gu,e=>Ep[e]||e):kr.get(i)??i.replace(Cp,e=>kr.get(e))}function Cl(i){if(wi==="zh-CN")return;const e=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(;e.nextNode();){const t=e.currentNode;t.nodeValue=et(t.nodeValue)}for(const t of["aria-label","alt"])for(const n of i.querySelectorAll("["+t+"]"))n.setAttribute(t,et(n.getAttribute(t)))}const Pl="180",Mf=0,Jc=1,Sf=2,hu=1,bf=2,vi=3,Ji=0,Gt=1,Yt=2,Ei=0,zr=1,Ss=2,Zc=3,Kc=4,Ef=5,lr=100,Tf=101,wf=102,Af=103,Rf=104,Cf=200,Pf=201,Lf=202,Df=203,Io=204,No=205,Uf=206,If=207,Nf=208,Ff=209,zf=210,Of=211,Bf=212,kf=213,Vf=214,Fo=0,zo=1,Oo=2,Vr=3,Bo=4,ko=5,Vo=6,Ho=7,fu=0,Hf=1,Gf=2,Gi=0,Wf=1,Xf=2,qf=3,Yf=4,jf=5,Jf=6,Zf=7,du=300,Hr=301,Gr=302,Go=303,Wo=304,La=306,Zi=1e3,ur=1001,ga=1002,Cn=1003,Kf=1004,ta=1005,bn=1006,Eo=1007,Hi=1008,ui=1009,pu=1010,mu=1011,bs=1012,Ll=1013,fr=1014,oi=1015,qr=1016,Dl=1017,Ul=1018,Es=1020,gu=35902,vu=35899,xu=1021,_u=1022,zn=1023,Ts=1026,ws=1027,Da=1028,Il=1029,yu=1030,Nl=1031,Fl=1033,ra=33776,sa=33777,aa=33778,oa=33779,Xo=35840,qo=35841,Yo=35842,jo=35843,Jo=36196,Zo=37492,Ko=37496,$o=37808,Qo=37809,el=37810,tl=37811,nl=37812,il=37813,rl=37814,sl=37815,al=37816,ol=37817,ll=37818,cl=37819,ul=37820,hl=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,vl=36285,xl=36286,$f=3200,Qf=3201,Mu=0,ed=1,ki="",dn="srgb",Wr="srgb-linear",va="linear",Tt="srgb",Lr=7680,$c=519,td=512,nd=513,id=514,Su=515,rd=516,sd=517,ad=518,od=519,_l=35044,Is=35048,Qc="300 es",li=2e3,xa=2001;class Yr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ih=1234567;const la=Math.PI/180,_a=180/Math.PI;function Wi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function bu(i,e){return(i%e+e)%e}function Pp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Lp(i,e,t){return i!==e?(t-i)/(e-i):0}function ca(i,e,t){return(1-t)*i+t*e}function Dp(i,e,t,n){return ca(i,e,1-Math.exp(-t*n))}function Up(i,e=1){return e-Math.abs(bu(i,e*2)-e)}function Ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Np(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zp(i,e){return i+Math.random()*(e-i)}function Op(i){return i*(.5-Math.random())}function Bp(i){i!==void 0&&(ih=i);let e=ih+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kp(i){return i*la}function Vp(i){return i*_a}function Hp(i){return(i&i-1)===0&&i!==0}function Gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xp(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),f=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),h=s((n-e)/2),v=a((n-e)/2);switch(r){case"XYX":i.set(o*f,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*f,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*f,o*c);break;case"XZX":i.set(o*f,l*v,l*h,o*c);break;case"YXY":i.set(l*h,o*f,l*v,o*c);break;case"ZYZ":i.set(l*v,l*h,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ve={DEG2RAD:la,RAD2DEG:_a,generateUUID:Wi,clamp:ot,euclideanModulo:bu,mapLinear:Pp,inverseLerp:Lp,lerp:ca,damp:Dp,pingpong:Up,smoothstep:Ip,smootherstep:Np,randInt:Fp,randFloat:zp,randFloatSpread:Op,seededRandom:Bp,degToRad:kp,radToDeg:Vp,isPowerOfTwo:Hp,ceilPowerOfTwo:Gp,floorPowerOfTwo:Wp,setQuaternionFromProperEuler:Xp,normalize:wt,denormalize:si};class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class En{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],f=n[r+2],u=n[r+3];const d=s[a+0],h=s[a+1],v=s[a+2],m=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=h,e[t+2]=v,e[t+3]=m;return}if(u!==m||l!==d||c!==h||f!==v){let x=1-o;const p=l*d+c*h+f*v+u*m,M=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){const S=Math.sqrt(g),E=Math.atan2(S,p*M);x=Math.sin(x*E)/S,o=Math.sin(o*E)/S}const _=o*M;if(l=l*x+d*_,c=c*x+h*_,f=f*x+v*_,u=u*x+m*_,x===1-o){const S=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=S,c*=S,f*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],f=n[r+3],u=s[a],d=s[a+1],h=s[a+2],v=s[a+3];return e[t]=o*v+f*u+l*h-c*d,e[t+1]=l*v+f*d+c*u-o*h,e[t+2]=c*v+f*h+o*d-l*u,e[t+3]=f*v-o*u-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(r/2),u=o(s/2),d=l(n/2),h=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=d*f*u+c*h*v,this._y=c*h*u-d*f*v,this._z=c*f*v+d*h*u,this._w=c*f*u-d*h*v;break;case"YXZ":this._x=d*f*u+c*h*v,this._y=c*h*u-d*f*v,this._z=c*f*v-d*h*u,this._w=c*f*u+d*h*v;break;case"ZXY":this._x=d*f*u-c*h*v,this._y=c*h*u+d*f*v,this._z=c*f*v+d*h*u,this._w=c*f*u-d*h*v;break;case"ZYX":this._x=d*f*u-c*h*v,this._y=c*h*u+d*f*v,this._z=c*f*v-d*h*u,this._w=c*f*u+d*h*v;break;case"YZX":this._x=d*f*u+c*h*v,this._y=c*h*u+d*f*v,this._z=c*f*v-d*h*u,this._w=c*f*u-d*h*v;break;case"XZY":this._x=d*f*u-c*h*v,this._y=c*h*u-d*f*v,this._z=c*f*v+d*h*u,this._w=c*f*u+d*h*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=n+o+u;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(n>o&&n>u){const h=2*Math.sqrt(1+n-o-u);this._w=(f-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>u){const h=2*Math.sqrt(1+o-n-u);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+f)/h}else{const h=2*Math.sqrt(1+u-n-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-n*c,this._z=s*f+a*c+n*l-r*o,this._w=a*f-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const h=1-t;return this._w=h*a+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,o),u=Math.sin((1-t)*f)/c,d=Math.sin(t*f)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),f=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*f,this.y=n+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rc=new U,rh=new En;class rt{constructor(e,t,n,r,s,a,o,l,c){rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],d=n[2],h=n[5],v=n[8],m=r[0],x=r[3],p=r[6],M=r[1],g=r[4],_=r[7],S=r[2],E=r[5],C=r[8];return s[0]=a*m+o*M+l*S,s[3]=a*x+o*g+l*E,s[6]=a*p+o*_+l*C,s[1]=c*m+f*M+u*S,s[4]=c*x+f*g+u*E,s[7]=c*p+f*_+u*C,s[2]=d*m+h*M+v*S,s[5]=d*x+h*g+v*E,s[8]=d*p+h*_+v*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-n*s*f+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,d=o*l-f*s,h=c*s-a*l,v=t*u+n*d+r*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/v;return e[0]=u*m,e[1]=(r*c-f*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(f*t-r*l)*m,e[5]=(r*s-o*t)*m,e[6]=h*m,e[7]=(n*l-c*t)*m,e[8]=(a*t-n*s)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(sc.makeScale(e,t)),this}rotate(e){return this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sc=new rt;function ld(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){const i=ya("canvas");return i.style.display="block",i}const sh={};function Ma(i){i in sh||(sh[i]=!0,console.warn(i))}function qp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const ah=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){const i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Tt&&(r.r=Xi(r.r),r.g=Xi(r.g),r.b=Xi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(r.r=_s(r.r),r.g=_s(r.g),r.b=_s(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ki?va:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ma("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ma("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:e,whitePoint:n,transfer:va,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const gt=Yp();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $r;class ud{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$r===void 0&&($r=ya("canvas")),$r.width=e.width,$r.height=e.height;const r=$r.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=$r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ya("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Xi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jp=0;class zl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ac(r[a].image)):s.push(ac(r[a]))}else s=ac(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ud.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jp=0;const oc=new U;class Zt extends Yr{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,n=ur,r=ur,s=bn,a=Hi,o=zn,l=ui,c=Zt.DEFAULT_ANISOTROPY,f=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Wi(),this.name="",this.source=new zl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=du;Zt.DEFAULT_ANISOTROPY=1;class Ot{constructor(e=0,t=0,n=0,r=1){Ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],h=l[5],v=l[9],m=l[2],x=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-m)<.01&&Math.abs(v-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+m)<.1&&Math.abs(v+x)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,_=(h+1)/2,S=(p+1)/2,E=(f+d)/4,C=(u+m)/4,R=(v+x)/4;return g>_&&g>S?g<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(g),r=E/n,s=C/n):_>S?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=E/r,s=R/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=C/s,r=R/s),this.set(n,r,s,t),this}let M=Math.sqrt((x-v)*(x-v)+(u-m)*(u-m)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(x-v)/M,this.y=(u-m)/M,this.z=(d-f)/M,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hd extends Yr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Zt(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new zl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dr extends hd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Eu extends Zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fd extends Zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gr{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(s,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),Wa.subVectors(this.max,ks),Qr.subVectors(e.a,ks),es.subVectors(e.b,ks),ts.subVectors(e.c,ks),er.subVectors(es,Qr),tr.subVectors(ts,es),Mr.subVectors(Qr,ts);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Mr.z,Mr.y,er.z,0,-er.x,tr.z,0,-tr.x,Mr.z,0,-Mr.x,-er.y,er.x,0,-tr.y,tr.x,0,-Mr.y,Mr.x,0];return!lc(t,Qr,es,ts,Wa)||(t=[1,0,0,0,1,0,0,0,1],!lc(t,Qr,es,ts,Wa))?!1:(Xa.crossVectors(er,tr),t=[Xa.x,Xa.y,Xa.z],lc(t,Qr,es,ts,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ii=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,Ga=new gr,Qr=new U,es=new U,ts=new U,er=new U,tr=new U,Mr=new U,ks=new U,Wa=new U,Xa=new U,Sr=new U;function lc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Sr.fromArray(i,s);const o=r.x*Math.abs(Sr.x)+r.y*Math.abs(Sr.y)+r.z*Math.abs(Sr.z),l=e.dot(Sr),c=t.dot(Sr),f=n.dot(Sr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Zp=new gr,Vs=new U,cc=new U;class vr{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);const t=Vs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Vs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(cc)),this.expandByPoint(Vs.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ni=new U,uc=new U,qa=new U,nr=new U,hc=new U,Ya=new U,fc=new U;class Ol{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),nr.copy(this.origin).sub(uc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=nr.dot(this.direction),l=-nr.dot(qa),c=nr.lengthSq(),f=Math.abs(1-a*a);let u,d,h,v;if(f>0)if(u=a*l-o,d=a*o-l,v=s*f,u>=0)if(d>=-v)if(d<=v){const m=1/f;u*=m,d*=m,h=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),h=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),h=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(uc).addScaledVector(qa,d),h}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);const n=Ni.dot(this.direction),r=Ni.dot(Ni)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,r,s){hc.subVectors(t,e),Ya.subVectors(n,e),fc.crossVectors(hc,Ya);let a=this.direction.dot(fc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;nr.subVectors(this.origin,e);const l=o*this.direction.dot(Ya.crossVectors(nr,Ya));if(l<0)return null;const c=o*this.direction.dot(hc.cross(nr));if(c<0||l+c>a)return null;const f=-o*nr.dot(fc);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _t{constructor(e,t,n,r,s,a,o,l,c,f,u,d,h,v,m,x){_t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,f,u,d,h,v,m,x)}set(e,t,n,r,s,a,o,l,c,f,u,d,h,v,m,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=d,p[3]=h,p[7]=v,p[11]=m,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _t().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/ns.setFromMatrixColumn(e,0).length(),s=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*f,h=a*u,v=o*f,m=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=h+v*c,t[5]=d-m*c,t[9]=-o*l,t[2]=m-d*c,t[6]=v+h*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*f,h=l*u,v=c*f,m=c*u;t[0]=d+m*o,t[4]=v*o-h,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=h*o-v,t[6]=m+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*f,h=l*u,v=c*f,m=c*u;t[0]=d-m*o,t[4]=-a*u,t[8]=v+h*o,t[1]=h+v*o,t[5]=a*f,t[9]=m-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*f,h=a*u,v=o*f,m=o*u;t[0]=l*f,t[4]=v*c-h,t[8]=d*c+m,t[1]=l*u,t[5]=m*c+d,t[9]=h*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,h=a*c,v=o*l,m=o*c;t[0]=l*f,t[4]=m-d*u,t[8]=v*u+h,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=h*u+v,t[10]=d-m*u}else if(e.order==="XZY"){const d=a*l,h=a*c,v=o*l,m=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+m,t[5]=a*f,t[9]=h*u-v,t[2]=v*u-h,t[6]=o*f,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kp,e,$p)}lookAt(e,t,n){const r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ir.crossVectors(n,Dn),ir.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ir.crossVectors(n,Dn)),ir.normalize(),ja.crossVectors(Dn,ir),r[0]=ir.x,r[4]=ja.x,r[8]=Dn.x,r[1]=ir.y,r[5]=ja.y,r[9]=Dn.y,r[2]=ir.z,r[6]=ja.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],d=n[9],h=n[13],v=n[2],m=n[6],x=n[10],p=n[14],M=n[3],g=n[7],_=n[11],S=n[15],E=r[0],C=r[4],R=r[8],y=r[12],b=r[1],T=r[5],L=r[9],z=r[13],G=r[2],V=r[6],W=r[10],j=r[14],I=r[3],J=r[7],te=r[11],ue=r[15];return s[0]=a*E+o*b+l*G+c*I,s[4]=a*C+o*T+l*V+c*J,s[8]=a*R+o*L+l*W+c*te,s[12]=a*y+o*z+l*j+c*ue,s[1]=f*E+u*b+d*G+h*I,s[5]=f*C+u*T+d*V+h*J,s[9]=f*R+u*L+d*W+h*te,s[13]=f*y+u*z+d*j+h*ue,s[2]=v*E+m*b+x*G+p*I,s[6]=v*C+m*T+x*V+p*J,s[10]=v*R+m*L+x*W+p*te,s[14]=v*y+m*z+x*j+p*ue,s[3]=M*E+g*b+_*G+S*I,s[7]=M*C+g*T+_*V+S*J,s[11]=M*R+g*L+_*W+S*te,s[15]=M*y+g*z+_*j+S*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],h=e[14],v=e[3],m=e[7],x=e[11],p=e[15];return v*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*h-n*l*h)+m*(+t*l*h-t*c*d+s*a*d-r*a*h+r*c*f-s*l*f)+x*(+t*c*u-t*o*h-s*a*u+n*a*h+s*o*f-n*c*f)+p*(-r*o*f-t*l*u+t*o*d+r*a*u-n*a*d+n*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],h=e[11],v=e[12],m=e[13],x=e[14],p=e[15],M=u*x*c-m*d*c+m*l*h-o*x*h-u*l*p+o*d*p,g=v*d*c-f*x*c-v*l*h+a*x*h+f*l*p-a*d*p,_=f*m*c-v*u*c+v*o*h-a*m*h-f*o*p+a*u*p,S=v*u*l-f*m*l-v*o*d+a*m*d+f*o*x-a*u*x,E=t*M+n*g+r*_+s*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=M*C,e[1]=(m*d*s-u*x*s-m*r*h+n*x*h+u*r*p-n*d*p)*C,e[2]=(o*x*s-m*l*s+m*r*c-n*x*c-o*r*p+n*l*p)*C,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*h-n*l*h)*C,e[4]=g*C,e[5]=(f*x*s-v*d*s+v*r*h-t*x*h-f*r*p+t*d*p)*C,e[6]=(v*l*s-a*x*s-v*r*c+t*x*c+a*r*p-t*l*p)*C,e[7]=(a*d*s-f*l*s+f*r*c-t*d*c-a*r*h+t*l*h)*C,e[8]=_*C,e[9]=(v*u*s-f*m*s-v*n*h+t*m*h+f*n*p-t*u*p)*C,e[10]=(a*m*s-v*o*s+v*n*c-t*m*c-a*n*p+t*o*p)*C,e[11]=(f*o*s-a*u*s-f*n*c+t*u*c+a*n*h-t*o*h)*C,e[12]=S*C,e[13]=(f*m*r-v*u*r+v*n*d-t*m*d-f*n*x+t*u*x)*C,e[14]=(v*o*r-a*m*r-v*n*l+t*m*l+a*n*x-t*o*x)*C,e[15]=(a*u*r-f*o*r+f*n*l-t*u*l-a*n*d+t*o*d)*C,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+n,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,u=o+o,d=s*c,h=s*f,v=s*u,m=a*f,x=a*u,p=o*u,M=l*c,g=l*f,_=l*u,S=n.x,E=n.y,C=n.z;return r[0]=(1-(m+p))*S,r[1]=(h+_)*S,r[2]=(v-g)*S,r[3]=0,r[4]=(h-_)*E,r[5]=(1-(d+p))*E,r[6]=(x+M)*E,r[7]=0,r[8]=(v+g)*C,r[9]=(x-M)*C,r[10]=(1-(d+m))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=ns.set(r[0],r[1],r[2]).length();const a=ns.set(r[4],r[5],r[6]).length(),o=ns.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ei.copy(this);const c=1/s,f=1/a,u=1/o;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=f,ei.elements[5]*=f,ei.elements[6]*=f,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=li,l=!1){const c=this.elements,f=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r);let v,m;if(l)v=s/(a-s),m=a*s/(a-s);else if(o===li)v=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===xa)v=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=li,l=!1){const c=this.elements,f=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r);let v,m;if(l)v=1/(a-s),m=a/(a-s);else if(o===li)v=-2/(a-s),m=-(a+s)/(a-s);else if(o===xa)v=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ns=new U,ei=new _t,Kp=new U(0,0,0),$p=new U(1,1,1),ir=new U,ja=new U,Dn=new U,lh=new _t,ch=new En;class Bn{constructor(e=0,t=0,n=0,r=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Tu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qp=0;const uh=new U,is=new En,Fi=new _t,Ja=new U,Hs=new U,em=new U,tm=new En,hh=new U(1,0,0),fh=new U(0,1,0),dh=new U(0,0,1),ph={type:"added"},nm={type:"removed"},rs={type:"childadded",child:null},dc={type:"childremoved",child:null};class Ut extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ut.DEFAULT_UP.clone();const e=new U,t=new Bn,n=new En,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new rt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(hh,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(dh,e)}translateOnAxis(e,t){return uh.copy(e).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hh,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Hs,Ja,this.up):Fi.lookAt(Ja,Hs,this.up),this.quaternion.setFromRotationMatrix(Fi),r&&(Fi.extractRotation(r.matrixWorld),is.setFromRotationMatrix(Fi),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ph),rs.child=e,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nm),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ph),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),h=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Ut.DEFAULT_UP=new U(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new U,zi=new U,pc=new U,Oi=new U,ss=new U,as=new U,mh=new U,mc=new U,gc=new U,vc=new U,xc=new Ot,_c=new Ot,yc=new Ot;class Fn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ti.subVectors(e,t),r.cross(ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ti.subVectors(r,t),zi.subVectors(n,t),pc.subVectors(e,t);const a=ti.dot(ti),o=ti.dot(zi),l=ti.dot(pc),c=zi.dot(zi),f=zi.dot(pc),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,h=(c*l-o*f)*d,v=(a*f-o*l)*d;return s.set(1-h-v,v,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return xc.setScalar(0),_c.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xc,s.x),a.addScaledVector(_c,s.y),a.addScaledVector(yc,s.z),a}static isFrontFacing(e,t,n,r){return ti.subVectors(n,t),zi.subVectors(e,t),ti.cross(zi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ti.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Fn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;ss.subVectors(r,n),as.subVectors(s,n),mc.subVectors(e,n);const l=ss.dot(mc),c=as.dot(mc);if(l<=0&&c<=0)return t.copy(n);gc.subVectors(e,r);const f=ss.dot(gc),u=as.dot(gc);if(f>=0&&u<=f)return t.copy(r);const d=l*u-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(ss,a);vc.subVectors(e,s);const h=ss.dot(vc),v=as.dot(vc);if(v>=0&&h<=v)return t.copy(s);const m=h*c-l*v;if(m<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(as,o);const x=f*v-h*u;if(x<=0&&u-f>=0&&h-v>=0)return mh.subVectors(s,r),o=(u-f)/(u-f+(h-v)),t.copy(r).addScaledVector(mh,o);const p=1/(x+m+d);return a=m*p,o=d*p,t.copy(n).addScaledVector(ss,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Za={h:0,s:0,l:0};function Mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gt.workingColorSpace){if(e=bu(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Mc(a,s,e+1/3),this.g=Mc(a,s,e),this.b=Mc(a,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=dn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const n=dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return gt.workingToColorSpace(hn.copy(this),e),Math.round(ot(hn.r*255,0,255))*65536+Math.round(ot(hn.g*255,0,255))*256+Math.round(ot(hn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(hn.copy(this),t);const n=hn.r,r=hn.g,s=hn.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=dn){gt.workingToColorSpace(hn.copy(this),e);const t=hn.r,n=hn.g,r=hn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(Za);const n=ca(rr.h,Za.h,t),r=ca(rr.s,Za.s,t),s=ca(rr.l,Za.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Je;Je.NAMES=dd;let im=0;class $i extends Yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=zr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=No,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zr&&(n.blending=this.blending),this.side!==Ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Io&&(n.blendSrc=this.blendSrc),this.blendDst!==No&&(n.blendDst=this.blendDst),this.blendEquation!==lr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Lt extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vi=rm();function rm(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,s[l]=c|f}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function sm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),Vi.floatView[0]=i;const e=Vi.uint32View[0],t=e>>23&511;return Vi.baseTable[t]+((e&8388607)>>Vi.shiftTable[t])}function am(i){const e=i>>10;return Vi.uint32View[0]=Vi.mantissaTable[Vi.offsetTable[e]+(i&1023)]+Vi.exponentTable[e],Vi.floatView[0]}class pd{static toHalfFloat(e){return sm(e)}static fromHalfFloat(e){return am(e)}}const Wt=new U,Ka=new be;let om=0;class vn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:om++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}}class wu extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Au extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $e extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let lm=0;const Hn=new _t,Sc=new Ut,os=new U,Un=new gr,Gs=new gr,nn=new U;class Rt extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ld(e)?Au:wu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new rt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Un.min,Gs.min),Un.expandByPoint(nn),nn.addVectors(Un.max,Gs.max),Un.expandByPoint(nn)):(Un.expandByPoint(Gs.min),Un.expandByPoint(Gs.max))}Un.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(nn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)nn.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),nn.add(os)),r=Math.max(r,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;const c=new U,f=new U,u=new U,d=new be,h=new be,v=new be,m=new U,x=new U;function p(R,y,b){c.fromBufferAttribute(n,R),f.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),d.fromBufferAttribute(s,R),h.fromBufferAttribute(s,y),v.fromBufferAttribute(s,b),f.sub(c),u.sub(c),h.sub(d),v.sub(d);const T=1/(h.x*v.y-v.x*h.y);isFinite(T)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-h.y).multiplyScalar(T),x.copy(u).multiplyScalar(h.x).addScaledVector(f,-v.x).multiplyScalar(T),o[R].add(m),o[y].add(m),o[b].add(m),l[R].add(x),l[y].add(x),l[b].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,y=M.length;R<y;++R){const b=M[R],T=b.start,L=b.count;for(let z=T,G=T+L;z<G;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const g=new U,_=new U,S=new U,E=new U;function C(R){S.fromBufferAttribute(r,R),E.copy(S);const y=o[R];g.copy(y),g.sub(S.multiplyScalar(S.dot(y))).normalize(),_.crossVectors(E,y);const T=_.dot(l[R])<0?-1:1;a.setXYZW(R,g.x,g.y,g.z,T)}for(let R=0,y=M.length;R<y;++R){const b=M[R],T=b.start,L=b.count;for(let z=T,G=T+L;z<G;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,f=new U,u=new U;if(e)for(let d=0,h=e.count;d<h;d+=3){const v=e.getX(d+0),m=e.getX(d+1),x=e.getX(d+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,x),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),o.add(f),l.add(f),c.add(f),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,u=o.normalized,d=new c.constructor(l.length*f);let h=0,v=0;for(let m=0,x=l.length;m<x;m++){o.isInterleavedBufferAttribute?h=l[m]*o.data.stride+o.offset:h=l[m]*f;for(let p=0;p<f;p++)d[v++]=c[h++]}return new vn(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){const d=c[f],h=e(d,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){const h=c[u];f.push(h.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],u=s[c];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gh=new _t,br=new Ol,$a=new vr,vh=new U,Qa=new U,eo=new U,to=new U,bc=new U,no=new U,xh=new U,io=new U;class Dt extends Ut{constructor(e=new Rt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){no.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=o[l],u=s[l];f!==0&&(bc.fromBufferAttribute(u,e),a?no.addScaledVector(bc,f):no.addScaledVector(bc.sub(t),f))}t.add(no)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),br.copy(e.ray).recast(e.near),!($a.containsPoint(br.origin)===!1&&(br.intersectSphere($a,vh)===null||br.origin.distanceToSquared(vh)>(e.far-e.near)**2))&&(gh.copy(s).invert(),br.copy(e.ray).applyMatrix4(gh),!(n.boundingBox!==null&&br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,m=d.length;v<m;v++){const x=d[v],p=a[x.materialIndex],M=Math.max(x.start,h.start),g=Math.min(o.count,Math.min(x.start+x.count,h.start+h.count));for(let _=M,S=g;_<S;_+=3){const E=o.getX(_),C=o.getX(_+1),R=o.getX(_+2);r=ro(this,p,e,n,c,f,u,E,C,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{const v=Math.max(0,h.start),m=Math.min(o.count,h.start+h.count);for(let x=v,p=m;x<p;x+=3){const M=o.getX(x),g=o.getX(x+1),_=o.getX(x+2);r=ro(this,a,e,n,c,f,u,M,g,_),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,m=d.length;v<m;v++){const x=d[v],p=a[x.materialIndex],M=Math.max(x.start,h.start),g=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let _=M,S=g;_<S;_+=3){const E=_,C=_+1,R=_+2;r=ro(this,p,e,n,c,f,u,E,C,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{const v=Math.max(0,h.start),m=Math.min(l.count,h.start+h.count);for(let x=v,p=m;x<p;x+=3){const M=x,g=x+1,_=x+2;r=ro(this,a,e,n,c,f,u,M,g,_),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}}function cm(i,e,t,n,r,s,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Ji,o),l===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(io);return c<t.near||c>t.far?null:{distance:c,point:io.clone(),object:i}}function ro(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Qa),i.getVertexPosition(l,eo),i.getVertexPosition(c,to);const f=cm(i,e,t,n,Qa,eo,to,xh);if(f){const u=new U;Fn.getBarycoord(xh,Qa,eo,to,u),r&&(f.uv=Fn.getInterpolatedAttribute(r,o,l,c,u,new be)),s&&(f.uv1=Fn.getInterpolatedAttribute(s,o,l,c,u,new be)),a&&(f.normal=Fn.getInterpolatedAttribute(a,o,l,c,u,new U),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new U,materialIndex:0};Fn.getNormal(Qa,eo,to,d.normal),f.face=d,f.barycoord=u}return f}class Qi extends Rt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],f=[],u=[];let d=0,h=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(u,2));function v(m,x,p,M,g,_,S,E,C,R,y){const b=_/C,T=S/R,L=_/2,z=S/2,G=E/2,V=C+1,W=R+1;let j=0,I=0;const J=new U;for(let te=0;te<W;te++){const ue=te*T-z;for(let xe=0;xe<V;xe++){const tt=xe*b-L;J[m]=tt*M,J[x]=ue*g,J[p]=G,c.push(J.x,J.y,J.z),J[m]=0,J[x]=0,J[p]=E>0?1:-1,f.push(J.x,J.y,J.z),u.push(xe/C),u.push(1-te/R),j+=1}}for(let te=0;te<R;te++)for(let ue=0;ue<C;ue++){const xe=d+ue+V*te,tt=d+ue+V*(te+1),ht=d+(ue+1)+V*(te+1),Ye=d+(ue+1)+V*te;l.push(xe,tt,Ye),l.push(tt,ht,Ye),I+=6}o.addGroup(h,I,y),h+=I,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function As(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Sn(i){const e={};for(let t=0;t<i.length;t++){const n=As(i[t]);for(const r in n)e[r]=n[r]}return e}function um(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function md(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const gd={clone:As,merge:Sn};var hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ru extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sr=new U,_h=new be,yh=new be;class Nn extends Ru{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,_h,yh),t.subVectors(yh,_h)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(la*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ls=-90,cs=1;class vd extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Nn(ls,cs,e,t);r.layers=this.layers,this.add(r);const s=new Nn(ls,cs,e,t);s.layers=this.layers,this.add(s);const a=new Nn(ls,cs,e,t);a.layers=this.layers,this.add(a);const o=new Nn(ls,cs,e,t);o.layers=this.layers,this.add(o);const l=new Nn(ls,cs,e,t);l.layers=this.layers,this.add(l);const c=new Nn(ls,cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(u,d,h),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Cu extends Zt{constructor(e=[],t=Hr,n,r,s,a,o,l,c,f){super(e,t,n,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xd extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Qi(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Ei});s.uniforms.tEquirect.value=t;const a=new Dt(r,s),o=t.minFilter;return t.minFilter===Hi&&(t.minFilter=bn),new vd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class kt extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dm={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const m of e.hand.values()){const x=t.getJointPose(m,n),p=this._getHandJoint(c,m);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,v=.005;c.inputState.pinching&&d>h+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class _d extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class yd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const yn=new U;class Sa{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Sa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Bl extends $i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let us;const Ws=new U,hs=new U,fs=new U,ds=new be,Xs=new be,Md=new _t,so=new U,qs=new U,ao=new U,Mh=new be,Ec=new be,Sh=new be;class Pu extends Ut{constructor(e=new Bl){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yd(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new Sa(n,3,0,!1)),us.setAttribute("uv",new Sa(n,2,3,!1))}this.geometry=us,this.material=e,this.center=new be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hs.setFromMatrixScale(this.matrixWorld),Md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-fs.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;oo(so.set(-.5,-.5,0),fs,a,hs,r,s),oo(qs.set(.5,-.5,0),fs,a,hs,r,s),oo(ao.set(.5,.5,0),fs,a,hs,r,s),Mh.set(0,0),Ec.set(1,0),Sh.set(1,1);let o=e.ray.intersectTriangle(so,qs,ao,!1,Ws);if(o===null&&(oo(qs.set(-.5,.5,0),fs,a,hs,r,s),Ec.set(0,1),o=e.ray.intersectTriangle(so,ao,qs,!1,Ws),o===null))return;const l=e.ray.origin.distanceTo(Ws);l<e.near||l>e.far||t.push({distance:l,point:Ws.clone(),uv:Fn.getInterpolation(Ws,so,qs,ao,Mh,Ec,Sh,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function oo(i,e,t,n,r,s){ds.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Xs.x=s*ds.x-r*ds.y,Xs.y=r*ds.x+s*ds.y):Xs.copy(ds),i.copy(e),i.x+=Xs.x,i.y+=Xs.y,i.applyMatrix4(Md)}class Ua extends Zt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Cn,f=Cn,u,d){super(null,a,o,l,c,f,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yl extends vn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ps=new _t,bh=new _t,lo=[],Eh=new gr,pm=new _t,Ys=new Dt,js=new vr;class xr extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,pm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),Eh.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(Eh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),js.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),e.ray.intersectsSphere(js)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ps),bh.multiplyMatrices(n,ps),Ys.matrixWorld=bh,Ys.raycast(e,lo);for(let a=0,o=lo.length;a<o;a++){const l=lo[a];l.instanceId=s,l.object=this,t.push(l)}lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ua(new Float32Array(r*this.count),r,this.count,Da,oi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Tc=new U,mm=new U,gm=new rt;class ar{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Tc.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Tc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gm.getNormalMatrix(e),r=this.coplanarPoint(Tc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Er=new vr,vm=new be(.5,.5),co=new U;class kl{constructor(e=new ar,t=new ar,n=new ar,r=new ar,s=new ar,a=new ar){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],d=s[6],h=s[7],v=s[8],m=s[9],x=s[10],p=s[11],M=s[12],g=s[13],_=s[14],S=s[15];if(r[0].setComponents(c-a,h-f,p-v,S-M).normalize(),r[1].setComponents(c+a,h+f,p+v,S+M).normalize(),r[2].setComponents(c+o,h+u,p+m,S+g).normalize(),r[3].setComponents(c-o,h-u,p-m,S-g).normalize(),n)r[4].setComponents(l,d,x,_).normalize(),r[5].setComponents(c-l,h-d,p-x,S-_).normalize();else if(r[4].setComponents(c-l,h-d,p-x,S-_).normalize(),t===li)r[5].setComponents(c+l,h+d,p+x,S+_).normalize();else if(t===xa)r[5].setComponents(l,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){Er.center.set(0,0,0);const t=vm.distanceTo(e.center);return Er.radius=.7071067811865476+t,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(co.x=r.normal.x>0?e.max.x:e.min.x,co.y=r.normal.y>0?e.max.y:e.min.y,co.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ns extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ml=new U,Sl=new U,Th=new _t,Js=new Ol,uo=new vr,wc=new U,wh=new U;class Lu extends Ut{constructor(e=new Rt,t=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ml.fromBufferAttribute(t,r-1),Sl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ml.distanceTo(Sl);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),uo.radius+=s,e.ray.intersectsSphere(uo)===!1)return;Th.copy(r).invert(),Js.copy(e.ray).applyMatrix4(Th);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){const h=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let m=h,x=v-1;m<x;m+=c){const p=f.getX(m),M=f.getX(m+1),g=ho(this,e,Js,l,p,M,m);g&&t.push(g)}if(this.isLineLoop){const m=f.getX(v-1),x=f.getX(h),p=ho(this,e,Js,l,m,x,v-1);p&&t.push(p)}}else{const h=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let m=h,x=v-1;m<x;m+=c){const p=ho(this,e,Js,l,m,m+1,m);p&&t.push(p)}if(this.isLineLoop){const m=ho(this,e,Js,l,v-1,h,v-1);m&&t.push(m)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ho(i,e,t,n,r,s,a){const o=i.geometry.attributes.position;if(Ml.fromBufferAttribute(o,r),Sl.fromBufferAttribute(o,s),t.distanceSqToSegment(Ml,Sl,wc,wh)>n)return;wc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(wc);if(!(c<e.near||c>e.far))return{distance:c,point:wh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Ah=new U,Rh=new U;class Vl extends Lu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ah.fromBufferAttribute(t,r),Rh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ah.distanceTo(Rh);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ia extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ch=new _t,eu=new Ol,fo=new vr,po=new U;class Hl extends Ut{constructor(e=new Rt,t=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),fo.radius+=s,e.ray.intersectsSphere(fo)===!1)return;Ch.copy(r).invert(),eu.copy(e.ray).applyMatrix4(Ch);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let v=d,m=h;v<m;v++){const x=c.getX(v);po.fromBufferAttribute(u,x),Ph(po,x,l,r,e,t,this)}}else{const d=Math.max(0,a.start),h=Math.min(u.count,a.start+a.count);for(let v=d,m=h;v<m;v++)po.fromBufferAttribute(u,v),Ph(po,v,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ph(i,e,t,n,r,s,a){const o=eu.distanceSqToPoint(i);if(o<t){const l=new U;eu.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Sd extends Zt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Du extends Zt{constructor(e,t,n=fr,r,s,a,o=Cn,l=Cn,c,f=Ts,u=1){if(f!==Ts&&f!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,r,s,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Uu extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Na extends Rt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new U,f=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const h=n+u/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[d]/e+1)/2,f.y=(a[d+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class gn extends Rt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],d=[],h=[];let v=0;const m=[],x=n/2;let p=0;M(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(f),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(h,2));function M(){const _=new U,S=new U;let E=0;const C=(t-e)/n;for(let R=0;R<=s;R++){const y=[],b=R/s,T=b*(t-e)+e;for(let L=0;L<=r;L++){const z=L/r,G=z*l+o,V=Math.sin(G),W=Math.cos(G);S.x=T*V,S.y=-b*n+x,S.z=T*W,u.push(S.x,S.y,S.z),_.set(V,C,W).normalize(),d.push(_.x,_.y,_.z),h.push(z,1-b),y.push(v++)}m.push(y)}for(let R=0;R<r;R++)for(let y=0;y<s;y++){const b=m[y][R],T=m[y+1][R],L=m[y+1][R+1],z=m[y][R+1];(e>0||y!==0)&&(f.push(b,T,z),E+=3),(t>0||y!==s-1)&&(f.push(T,L,z),E+=3)}c.addGroup(p,E,0),p+=E}function g(_){const S=v,E=new be,C=new U;let R=0;const y=_===!0?e:t,b=_===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,x*b,0),d.push(0,b,0),h.push(.5,.5),v++;const T=v;for(let L=0;L<=r;L++){const G=L/r*l+o,V=Math.cos(G),W=Math.sin(G);C.x=y*W,C.y=x*b,C.z=y*V,u.push(C.x,C.y,C.z),d.push(0,b,0),E.x=V*.5+.5,E.y=W*.5*b+.5,h.push(E.x,E.y),v++}for(let L=0;L<r;L++){const z=S+L,G=T+L;_===!0?f.push(G,G+1,z):f.push(G+1,G,z),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gl extends gn{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Gl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fa extends Rt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),c(n),f(),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(s.slice(),3)),this.setAttribute("uv",new $e(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const g=new U,_=new U,S=new U;for(let E=0;E<t.length;E+=3)h(t[E+0],g),h(t[E+1],_),h(t[E+2],S),l(g,_,S,M)}function l(M,g,_,S){const E=S+1,C=[];for(let R=0;R<=E;R++){C[R]=[];const y=M.clone().lerp(_,R/E),b=g.clone().lerp(_,R/E),T=E-R;for(let L=0;L<=T;L++)L===0&&R===E?C[R][L]=y:C[R][L]=y.clone().lerp(b,L/T)}for(let R=0;R<E;R++)for(let y=0;y<2*(E-R)-1;y++){const b=Math.floor(y/2);y%2===0?(d(C[R][b+1]),d(C[R+1][b]),d(C[R][b])):(d(C[R][b+1]),d(C[R+1][b+1]),d(C[R+1][b]))}}function c(M){const g=new U;for(let _=0;_<s.length;_+=3)g.x=s[_+0],g.y=s[_+1],g.z=s[_+2],g.normalize().multiplyScalar(M),s[_+0]=g.x,s[_+1]=g.y,s[_+2]=g.z}function f(){const M=new U;for(let g=0;g<s.length;g+=3){M.x=s[g+0],M.y=s[g+1],M.z=s[g+2];const _=x(M)/2/Math.PI+.5,S=p(M)/Math.PI+.5;a.push(_,1-S)}v(),u()}function u(){for(let M=0;M<a.length;M+=6){const g=a[M+0],_=a[M+2],S=a[M+4],E=Math.max(g,_,S),C=Math.min(g,_,S);E>.9&&C<.1&&(g<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),S<.2&&(a[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function h(M,g){const _=M*3;g.x=e[_+0],g.y=e[_+1],g.z=e[_+2]}function v(){const M=new U,g=new U,_=new U,S=new U,E=new be,C=new be,R=new be;for(let y=0,b=0;y<s.length;y+=9,b+=6){M.set(s[y+0],s[y+1],s[y+2]),g.set(s[y+3],s[y+4],s[y+5]),_.set(s[y+6],s[y+7],s[y+8]),E.set(a[b+0],a[b+1]),C.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),S.copy(M).add(g).add(_).divideScalar(3);const T=x(S);m(E,b+0,M,T),m(C,b+2,g,T),m(R,b+4,_,T)}}function m(M,g,_,S){S<0&&M.x===1&&(a[g]=M.x-1),_.x===0&&_.z===0&&(a[g]=S/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fa(e.vertices,e.indices,e.radius,e.details)}}class Wl extends Fa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Wl(e.radius,e.detail)}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const f=n[r],d=n[r+1]-f,h=(a-f)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new be:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,r=[],s=[],a=[],o=new U,l=new _t;for(let h=0;h<=e;h++){const v=h/e;r[h]=this.getTangentAt(v,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const f=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(ot(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,v))}a[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(ot(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],h*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Iu extends Ci{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*f-h*u+this.aX,c=d*u+h*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bd extends Iu{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Nu(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,f,u){let d=(a-s)/c-(o-s)/(c+f)+(o-a)/f,h=(o-a)/f-(l-a)/(f+u)+(l-o)/u;d*=f,h*=f,r(a,o,d,h)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const mo=new U,Ac=new Nu,Rc=new Nu,Cc=new Nu;class Fu extends Ci{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,f;this.closed||o>0?c=r[(o-1)%s]:(mo.subVectors(r[0],r[1]).add(r[0]),c=mo);const u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(mo.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=mo),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h);m<1e-4&&(m=1),v<1e-4&&(v=m),x<1e-4&&(x=m),Ac.initNonuniformCatmullRom(c.x,u.x,d.x,f.x,v,m,x),Rc.initNonuniformCatmullRom(c.y,u.y,d.y,f.y,v,m,x),Cc.initNonuniformCatmullRom(c.z,u.z,d.z,f.z,v,m,x)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,u.x,d.x,f.x,this.tension),Rc.initCatmullRom(c.y,u.y,d.y,f.y,this.tension),Cc.initCatmullRom(c.z,u.z,d.z,f.z,this.tension));return n.set(Ac.calc(l),Rc.calc(l),Cc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Lh(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function xm(i,e){const t=1-i;return t*t*e}function _m(i,e){return 2*(1-i)*i*e}function ym(i,e){return i*i*e}function ua(i,e,t,n){return xm(i,e)+_m(i,t)+ym(i,n)}function Mm(i,e){const t=1-i;return t*t*t*e}function Sm(i,e){const t=1-i;return 3*t*t*i*e}function bm(i,e){return 3*(1-i)*i*i*e}function Em(i,e){return i*i*i*e}function ha(i,e,t,n,r){return Mm(i,e)+Sm(i,t)+bm(i,n)+Em(i,r)}class Ed extends Ci{constructor(e=new be,t=new be,n=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new be){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ha(e,r.x,s.x,a.x,o.x),ha(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Td extends Ci{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ha(e,r.x,s.x,a.x,o.x),ha(e,r.y,s.y,a.y,o.y),ha(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wd extends Ci{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ad extends Ci{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rd extends Ci{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ua(e,r.x,s.x,a.x),ua(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zu extends Ci{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ua(e,r.x,s.x,a.x),ua(e,r.y,s.y,a.y),ua(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cd extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],f=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Lh(o,l.x,c.x,f.x,u.x),Lh(o,l.y,c.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new be().fromArray(r))}return this}}var Tm=Object.freeze({__proto__:null,ArcCurve:bd,CatmullRomCurve3:Fu,CubicBezierCurve:Ed,CubicBezierCurve3:Td,EllipseCurve:Iu,LineCurve:wd,LineCurve3:Ad,QuadraticBezierCurve:Rd,QuadraticBezierCurve3:zu,SplineCurve:Cd});class Rs extends Fa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Rs(e.radius,e.detail)}}class za extends Rt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],f=1/t,u=new U,d=new be,h=new U,v=new U,m=new U;let x=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:x=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,h.x=p*1,h.y=-x,h.z=p*0,m.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(m.x,m.y,m.z);break;default:x=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,h.x=p*1,h.y=-x,h.z=p*0,v.copy(h),h.x+=m.x,h.y+=m.y,h.z+=m.z,h.normalize(),l.push(h.x,h.y,h.z),m.copy(v)}for(let M=0;M<=t;M++){const g=n+M*f*r,_=Math.sin(g),S=Math.cos(g);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*_,u.y=e[E].y,u.z=e[E].x*S,a.push(u.x,u.y,u.z),d.x=M/t,d.y=E/(e.length-1),o.push(d.x,d.y);const C=l[3*E+0]*_,R=l[3*E+1],y=l[3*E+0]*S;c.push(C,R,y)}}for(let M=0;M<t;M++)for(let g=0;g<e.length-1;g++){const _=g+M*e.length,S=_,E=_+e.length,C=_+e.length+1,R=_+1;s.push(S,E,R),s.push(C,R,E)}this.setIndex(s),this.setAttribute("position",new $e(a,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.points,e.segments,e.phiStart,e.phiLength)}}class rn extends Rt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,f=l+1,u=e/o,d=t/l,h=[],v=[],m=[],x=[];for(let p=0;p<f;p++){const M=p*d-a;for(let g=0;g<c;g++){const _=g*u-s;v.push(_,-M,0),m.push(0,0,1),x.push(g/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const g=M+c*p,_=M+c*(p+1),S=M+1+c*(p+1),E=M+1+c*p;h.push(g,_,E),h.push(_,S,E)}this.setIndex(h),this.setAttribute("position",new $e(v,3)),this.setAttribute("normal",new $e(m,3)),this.setAttribute("uv",new $e(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.width,e.height,e.widthSegments,e.heightSegments)}}class pr extends Rt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],f=[];let u=e;const d=(t-e)/r,h=new U,v=new be;for(let m=0;m<=r;m++){for(let x=0;x<=n;x++){const p=s+x/n*a;h.x=u*Math.cos(p),h.y=u*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),v.x=(h.x/t+1)/2,v.y=(h.y/t+1)/2,f.push(v.x,v.y)}u+=d}for(let m=0;m<r;m++){const x=m*(n+1);for(let p=0;p<n;p++){const M=p+x,g=M,_=M+n+1,S=M+n+2,E=M+1;o.push(g,_,E),o.push(_,S,E)}}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Jn extends Rt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const f=[],u=new U,d=new U,h=[],v=[],m=[],x=[];for(let p=0;p<=n;p++){const M=[],g=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const E=S/t;u.x=-e*Math.cos(r+E*s)*Math.sin(a+g*o),u.y=e*Math.cos(a+g*o),u.z=e*Math.sin(r+E*s)*Math.sin(a+g*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),x.push(E+_,1-g),M.push(c++)}f.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const g=f[p][M+1],_=f[p][M],S=f[p+1][M],E=f[p+1][M+1];(p!==0||a>0)&&h.push(g,_,E),(p!==n-1||l<Math.PI)&&h.push(_,S,E)}this.setIndex(h),this.setAttribute("position",new $e(v,3)),this.setAttribute("normal",new $e(m,3)),this.setAttribute("uv",new $e(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zn extends Rt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],l=[],c=[],f=new U,u=new U,d=new U;for(let h=0;h<=n;h++)for(let v=0;v<=r;v++){const m=v/r*s,x=h/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(m),u.y=(e+t*Math.cos(x))*Math.sin(m),u.z=t*Math.sin(x),o.push(u.x,u.y,u.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),c.push(v/r),c.push(h/n)}for(let h=1;h<=n;h++)for(let v=1;v<=r;v++){const m=(r+1)*h+v-1,x=(r+1)*(h-1)+v-1,p=(r+1)*(h-1)+v,M=(r+1)*h+v;a.push(m,x,M),a.push(x,p,M)}this.setIndex(a),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Xl extends Rt{constructor(e=new zu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new be;let f=new U;const u=[],d=[],h=[],v=[];m(),this.setIndex(v),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(h,2));function m(){for(let g=0;g<t;g++)x(g);x(s===!1?t:0),M(),p()}function x(g){f=e.getPointAt(g/t,f);const _=a.normals[g],S=a.binormals[g];for(let E=0;E<=r;E++){const C=E/r*Math.PI*2,R=Math.sin(C),y=-Math.cos(C);l.x=y*_.x+R*S.x,l.y=y*_.y+R*S.y,l.z=y*_.z+R*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let g=1;g<=t;g++)for(let _=1;_<=r;_++){const S=(r+1)*(g-1)+(_-1),E=(r+1)*g+(_-1),C=(r+1)*g+_,R=(r+1)*(g-1)+_;v.push(S,E,R),v.push(E,C,R)}}function M(){for(let g=0;g<=t;g++)for(let _=0;_<=r;_++)c.x=g/t,c.y=_/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Xl(new Tm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Kt extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pd extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ld extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const wo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Dd{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){const u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){const h=c[u],v=c[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Ud=new Dd;class ql{constructor(e){this.manager=e!==void 0?e:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ql.DEFAULT_MATERIAL_NAME="__DEFAULT";const ms=new WeakMap;class Id extends ql{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=wo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=ms.get(a);u===void 0&&(u=[],ms.set(a,u)),u.push({onLoad:t,onError:r})}return a}const o=ya("img");function l(){f(),t&&t(this);const u=ms.get(this)||[];for(let d=0;d<u.length;d++){const h=u[d];h.onLoad&&h.onLoad(this)}ms.delete(this),s.manager.itemEnd(e)}function c(u){f(),r&&r(u),wo.remove(`image:${e}`);const d=ms.get(this)||[];for(let h=0;h<d.length;h++){const v=d[h];v.onError&&v.onError(u)}ms.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wo.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Ou extends ql{constructor(e){super(e)}load(e,t,n,r){const s=new Zt,a=new Id(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Bu extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ku extends Bu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Pc=new _t,Dh=new U,Uh=new U;class wm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kl,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dh),Uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uh),t.updateMatrixWorld(),Pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Vu extends Ru{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Am extends wm{constructor(){super(new Vu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bl extends Bu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Am}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Nd extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Fd extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Ih(i,e,t,n){const r=Rm(n);switch(t){case xu:return i*e;case Da:return i*e/r.components*r.byteLength;case Il:return i*e/r.components*r.byteLength;case yu:return i*e*2/r.components*r.byteLength;case Nl:return i*e*2/r.components*r.byteLength;case _u:return i*e*3/r.components*r.byteLength;case zn:return i*e*4/r.components*r.byteLength;case Fl:return i*e*4/r.components*r.byteLength;case ra:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:case jo:return Math.max(i,16)*Math.max(e,8)/4;case Xo:case Yo:return Math.max(i,8)*Math.max(e,8)/2;case Jo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fl:case dl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rm(i){switch(i){case ui:case pu:return{byteLength:1,components:1};case bs:case mu:case qr:return{byteLength:2,components:1};case Dl:case Ul:return{byteLength:2,components:4};case fr:case Ll:case oi:return{byteLength:4,components:1};case gu:case vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pl);function zd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Cm(i){const e=new WeakMap;function t(o,l){const c=o.array,f=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const f=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,f);else{u.sort((h,v)=>h.start-v.start);let d=0;for(let h=1;h<u.length;h++){const v=u[d],m=u[h];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,u[d]=m)}u.length=d+1;for(let h=0,v=u.length;h<v;h++){const m=u[h];i.bufferSubData(c,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,e0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,t0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,x0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,S0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,R0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,C0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,B0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Eg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Og=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Kg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$g=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,e1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,r1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,s1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,o1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Um,alphatest_fragment:Im,alphatest_pars_fragment:Nm,aomap_fragment:Fm,aomap_pars_fragment:zm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:km,beginnormal_vertex:Vm,bsdfs:Hm,iridescence_fragment:Gm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:jm,color_fragment:Jm,color_pars_fragment:Zm,color_pars_vertex:Km,color_vertex:$m,common:Qm,cube_uv_reflection_fragment:e0,defaultnormal_vertex:t0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:r0,emissivemap_pars_fragment:s0,colorspace_fragment:a0,colorspace_pars_fragment:o0,envmap_fragment:l0,envmap_common_pars_fragment:c0,envmap_pars_fragment:u0,envmap_pars_vertex:h0,envmap_physical_pars_fragment:S0,envmap_vertex:f0,fog_vertex:d0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:x0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:y0,lights_pars_begin:M0,lights_toon_fragment:b0,lights_toon_pars_fragment:E0,lights_phong_fragment:T0,lights_phong_pars_fragment:w0,lights_physical_fragment:A0,lights_physical_pars_fragment:R0,lights_fragment_begin:C0,lights_fragment_maps:P0,lights_fragment_end:L0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:N0,map_fragment:F0,map_pars_fragment:z0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:V0,morphinstance_vertex:H0,morphcolor_vertex:G0,morphnormal_vertex:W0,morphtarget_pars_vertex:X0,morphtarget_vertex:q0,normal_fragment_begin:Y0,normal_fragment_maps:j0,normal_pars_fragment:J0,normal_pars_vertex:Z0,normal_vertex:K0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:tg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:rg,premultiplied_alpha_fragment:sg,project_vertex:ag,dithering_fragment:og,dithering_pars_fragment:lg,roughnessmap_fragment:cg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:fg,shadowmap_vertex:dg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:vg,skinnormal_vertex:xg,specularmap_fragment:_g,specularmap_pars_fragment:yg,tonemapping_fragment:Mg,tonemapping_pars_fragment:Sg,transmission_fragment:bg,transmission_pars_fragment:Eg,uv_pars_fragment:Tg,uv_pars_vertex:wg,uv_vertex:Ag,worldpos_vertex:Rg,background_vert:Cg,background_frag:Pg,backgroundCube_vert:Lg,backgroundCube_frag:Dg,cube_vert:Ug,cube_frag:Ig,depth_vert:Ng,depth_frag:Fg,distanceRGBA_vert:zg,distanceRGBA_frag:Og,equirect_vert:Bg,equirect_frag:kg,linedashed_vert:Vg,linedashed_frag:Hg,meshbasic_vert:Gg,meshbasic_frag:Wg,meshlambert_vert:Xg,meshlambert_frag:qg,meshmatcap_vert:Yg,meshmatcap_frag:jg,meshnormal_vert:Jg,meshnormal_frag:Zg,meshphong_vert:Kg,meshphong_frag:$g,meshphysical_vert:Qg,meshphysical_frag:e1,meshtoon_vert:t1,meshtoon_frag:n1,points_vert:i1,points_frag:r1,shadow_vert:s1,shadow_frag:a1,sprite_vert:o1,sprite_frag:l1},me={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ni={basic:{uniforms:Sn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Sn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Je(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Sn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Sn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Sn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Je(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Sn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Sn([me.points,me.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Sn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Sn([me.common,me.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Sn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Sn([me.sprite,me.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:Sn([me.common,me.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:Sn([me.lights,me.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ni.physical={uniforms:Sn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const go={r:0,b:0,g:0},Tr=new Bn,c1=new _t;function u1(i,e,t,n,r,s,a){const o=new Je(0);let l=s===!0?0:1,c,f,u=null,d=0,h=null;function v(g){let _=g.isScene===!0?g.background:null;return _&&_.isTexture&&(_=(g.backgroundBlurriness>0?t:e).get(_)),_}function m(g){let _=!1;const S=v(g);S===null?p(o,l):S&&S.isColor&&(p(S,1),_=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(g,_){const S=v(_);S&&(S.isCubeTexture||S.mapping===La)?(f===void 0&&(f=new Dt(new Qi(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:As(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Tr.copy(_.backgroundRotation),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(Tr)),f.material.toneMapped=gt.getTransfer(S.colorSpace)!==Tt,(u!==S||d!==S.version||h!==i.toneMapping)&&(f.material.needsUpdate=!0,u=S,d=S.version,h=i.toneMapping),f.layers.enableAll(),g.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Dt(new rn(2,2),new Ln({name:"BackgroundMaterial",uniforms:As(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=gt.getTransfer(S.colorSpace)!==Tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function p(g,_){g.getRGB(go,md(i)),n.buffers.color.setClear(go.r,go.g,go.b,_,a)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,_=1){o.set(g),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(o,l)},render:m,addToRenderList:x,dispose:M}}function h1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(b,T,L,z,G){let V=!1;const W=u(z,L,T);s!==W&&(s=W,c(s.object)),V=h(b,z,L,G),V&&v(b,z,L,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(b,T,L,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function u(b,T,L){const z=L.wireframe===!0;let G=n[b.id];G===void 0&&(G={},n[b.id]=G);let V=G[T.id];V===void 0&&(V={},G[T.id]=V);let W=V[z];return W===void 0&&(W=d(l()),V[z]=W),W}function d(b){const T=[],L=[],z=[];for(let G=0;G<t;G++)T[G]=0,L[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:z,object:b,attributes:{},index:null}}function h(b,T,L,z){const G=s.attributes,V=T.attributes;let W=0;const j=L.getAttributes();for(const I in j)if(j[I].location>=0){const te=G[I];let ue=V[I];if(ue===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),te===void 0||te.attribute!==ue||ue&&te.data!==ue.data)return!0;W++}return s.attributesNum!==W||s.index!==z}function v(b,T,L,z){const G={},V=T.attributes;let W=0;const j=L.getAttributes();for(const I in j)if(j[I].location>=0){let te=V[I];te===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(te=b.instanceColor));const ue={};ue.attribute=te,te&&te.data&&(ue.data=te.data),G[I]=ue,W++}s.attributes=G,s.attributesNum=W,s.index=z}function m(){const b=s.newAttributes;for(let T=0,L=b.length;T<L;T++)b[T]=0}function x(b){p(b,0)}function p(b,T){const L=s.newAttributes,z=s.enabledAttributes,G=s.attributeDivisors;L[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),G[b]!==T&&(i.vertexAttribDivisor(b,T),G[b]=T)}function M(){const b=s.newAttributes,T=s.enabledAttributes;for(let L=0,z=T.length;L<z;L++)T[L]!==b[L]&&(i.disableVertexAttribArray(L),T[L]=0)}function g(b,T,L,z,G,V,W){W===!0?i.vertexAttribIPointer(b,T,L,G,V):i.vertexAttribPointer(b,T,L,z,G,V)}function _(b,T,L,z){m();const G=z.attributes,V=L.getAttributes(),W=T.defaultAttributeValues;for(const j in V){const I=V[j];if(I.location>=0){let J=G[j];if(J===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){const te=J.normalized,ue=J.itemSize,xe=e.get(J);if(xe===void 0)continue;const tt=xe.buffer,ht=xe.type,Ye=xe.bytesPerElement,X=ht===i.INT||ht===i.UNSIGNED_INT||J.gpuType===Ll;if(J.isInterleavedBufferAttribute){const Q=J.data,ce=Q.stride,ge=J.offset;if(Q.isInstancedInterleavedBuffer){for(let ve=0;ve<I.locationSize;ve++)p(I.location+ve,Q.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ve=0;ve<I.locationSize;ve++)x(I.location+ve);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let ve=0;ve<I.locationSize;ve++)g(I.location+ve,ue/I.locationSize,ht,te,ce*Ye,(ge+ue/I.locationSize*ve)*Ye,X)}else{if(J.isInstancedBufferAttribute){for(let Q=0;Q<I.locationSize;Q++)p(I.location+Q,J.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Q=0;Q<I.locationSize;Q++)x(I.location+Q);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Q=0;Q<I.locationSize;Q++)g(I.location+Q,ue/I.locationSize,ht,te,ue*Ye,ue/I.locationSize*Q*Ye,X)}}else if(W!==void 0){const te=W[j];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(I.location,te);break;case 3:i.vertexAttrib3fv(I.location,te);break;case 4:i.vertexAttrib4fv(I.location,te);break;default:i.vertexAttrib1fv(I.location,te)}}}}M()}function S(){R();for(const b in n){const T=n[b];for(const L in T){const z=T[L];for(const G in z)f(z[G].object),delete z[G];delete T[L]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const T=n[b.id];for(const L in T){const z=T[L];for(const G in z)f(z[G].object),delete z[G];delete T[L]}delete n[b.id]}function C(b){for(const T in n){const L=n[T];if(L[b.id]===void 0)continue;const z=L[b.id];for(const G in z)f(z[G].object),delete z[G];delete L[b.id]}}function R(){y(),a=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:m,enableAttribute:x,disableUnusedAttributes:M}}function f1(i,e,t){let n;function r(c){n=c}function s(c,f){i.drawArrays(n,c,f),t.update(f,n,1)}function a(c,f,u){u!==0&&(i.drawArraysInstanced(n,c,f,u),t.update(f,n,u))}function o(c,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,u);let h=0;for(let v=0;v<u;v++)h+=f[v];t.update(h,n,1)}function l(c,f,u,d){if(u===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let v=0;v<c.length;v++)a(c[v],f[v],d[v]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,f,0,d,0,u);let v=0;for(let m=0;m<u;m++)v+=f[m]*d[m];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function d1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const R=C===qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ui&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==oi&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=v>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:S,maxSamples:E}}function p1(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new ar,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const h=u.length!==0||d||n!==0||r;return r=d,n=u.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){const v=u.clippingPlanes,m=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!r||v===null||v.length===0||s&&!x)s?f(null):c();else{const M=s?0:n,g=M*4;let _=p.clippingState||null;l.value=_,_=f(v,d,g,h);for(let S=0;S!==g;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,d,h,v){const m=u!==null?u.length:0;let x=null;if(m!==0){if(x=l.value,v!==!0||x===null){const p=h+m*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let g=0,_=h;g!==m;++g,_+=4)a.copy(u[g]).applyMatrix4(M,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,x}}function m1(i){let e=new WeakMap;function t(a,o){return o===Go?a.mapping=Hr:o===Wo&&(a.mapping=Gr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Go||o===Wo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new xd(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const xs=4,Nh=[.125,.215,.35,.446,.526,.582],Ur=20,Lc=new Vu,Fh=new Je;let Dc=null,Uc=0,Ic=0,Nc=!1;const Dr=(1+Math.sqrt(5))/2,gs=1/Dr,zh=[new U(-Dr,gs,0),new U(Dr,gs,0),new U(-gs,0,Dr),new U(gs,0,Dr),new U(0,Dr,-gs),new U(0,Dr,gs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],g1=new U;class tu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=g1}=s;Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Uc,Ic),this._renderer.xr.enabled=Nc,e.scissorTest=!1,vo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hr||e.mapping===Gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:qr,format:zn,colorSpace:Wr,depthBuffer:!1},r=Oh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v1(s)),this._blurMaterial=x1(s,e,t)}return r}_compileMaterial(e){const t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Lc)}_sceneToCubeUV(e,t,n,r,s){const l=new Nn(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Fh),u.toneMapping=Gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const m=new Lt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),x=new Dt(new Qi,m);let p=!1;const M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(Fh),p=!0);for(let g=0;g<6;g++){const _=g%3;_===0?(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[g],s.y,s.z)):_===1?(l.up.set(0,0,c[g]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[g],s.z)):(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[g]));const S=this._cubeSize;vo(r,_*S,g>2?S:0,S,S),u.setRenderTarget(r),p&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Hr||e.mapping===Gr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Dt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;vo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Lc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=zh[(r-s-1)%zh.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new Dt(this._lodPlanes[r],c),d=c.uniforms,h=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Ur-1),m=s/v,x=isFinite(s)?1+Math.floor(f*m):Ur;x>Ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ur}`);const p=[];let M=0;for(let C=0;C<Ur;++C){const R=C/m,y=Math.exp(-R*R/2);p.push(y),C===0?M+=y:C<x&&(M+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:g}=this;d.dTheta.value=v,d.mipInt.value=g-n;const _=this._sizeLods[r],S=3*_*(r>g-xs?r-g+xs:0),E=4*(this._cubeSize-_);vo(t,S,E,3*_,2*_),l.setRenderTarget(t),l.render(u,Lc)}}function v1(i){const e=[],t=[],n=[];let r=i;const s=i-xs+1+Nh.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-xs?l=Nh[a-i+xs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],h=6,v=6,m=3,x=2,p=1,M=new Float32Array(m*v*h),g=new Float32Array(x*v*h),_=new Float32Array(p*v*h);for(let E=0;E<h;E++){const C=E%3*2/3-1,R=E>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];M.set(y,m*v*E),g.set(d,x*v*E);const b=[E,E,E,E,E,E];_.set(b,p*v*E)}const S=new Rt;S.setAttribute("position",new vn(M,m)),S.setAttribute("uv",new vn(g,x)),S.setAttribute("faceIndex",new vn(_,p)),e.push(S),r>xs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Oh(i,e,t){const n=new dr(i,e,t);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function x1(i,e,t){const n=new Float32Array(Ur),r=new U(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Bh(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function kh(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Hu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Go||l===Wo,f=l===Hr||l===Gr;if(c||f){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new tu(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const h=o.image;return c&&h&&h.height>0||f&&h&&r(h)?(t===null&&(t=new tu(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function y1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ma("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function M1(i,e,t,n){const r={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",a),delete r[d.id];const h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const h in d)e.update(d[h],i.ARRAY_BUFFER)}function c(u){const d=[],h=u.index,v=u.attributes.position;let m=0;if(h!==null){const M=h.array;m=h.version;for(let g=0,_=M.length;g<_;g+=3){const S=M[g+0],E=M[g+1],C=M[g+2];d.push(S,E,E,C,C,S)}}else if(v!==void 0){const M=v.array;m=v.version;for(let g=0,_=M.length/3-1;g<_;g+=3){const S=g+0,E=g+1,C=g+2;d.push(S,E,E,C,C,S)}}else return;const x=new(ld(d)?Au:wu)(d,1);x.version=m;const p=s.get(u);p&&e.remove(p),s.set(u,x)}function f(u){const d=s.get(u);if(d){const h=u.index;h!==null&&d.version<h.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function S1(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,s,d*a),t.update(h,n,1)}function c(d,h,v){v!==0&&(i.drawElementsInstanced(n,h,s,d*a,v),t.update(h,n,v))}function f(d,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,v);let x=0;for(let p=0;p<v;p++)x+=h[p];t.update(x,n,1)}function u(d,h,v,m){if(v===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)c(d[p]/a,h[p],m[p]);else{x.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,m,0,v);let p=0;for(let M=0;M<v;M++)p+=h[M]*m[M];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function b1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function E1(i,e,t){const n=new WeakMap,r=new Ot;function s(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var h=b;d!==void 0&&d.texture.dispose();const v=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],g=o.morphAttributes.color||[];let _=0;v===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let S=o.attributes.position.count*_,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const C=new Float32Array(S*E*4*u),R=new Eu(C,S,E,u);R.type=oi,R.needsUpdate=!0;const y=_*4;for(let T=0;T<u;T++){const L=p[T],z=M[T],G=g[T],V=S*E*4*T;for(let W=0;W<L.count;W++){const j=W*y;v===!0&&(r.fromBufferAttribute(L,W),C[V+j+0]=r.x,C[V+j+1]=r.y,C[V+j+2]=r.z,C[V+j+3]=0),m===!0&&(r.fromBufferAttribute(z,W),C[V+j+4]=r.x,C[V+j+5]=r.y,C[V+j+6]=r.z,C[V+j+7]=0),x===!0&&(r.fromBufferAttribute(G,W),C[V+j+8]=r.x,C[V+j+9]=r.y,C[V+j+10]=r.z,C[V+j+11]=G.itemSize===4?r.w:1)}}d={count:u,texture:R,size:new be(S,E)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let x=0;x<c.length;x++)v+=c[x];const m=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function T1(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Od=new Zt,Vh=new Du(1,1),Bd=new Eu,kd=new fd,Vd=new Cu,Hh=[],Gh=[],Wh=new Float32Array(16),Xh=new Float32Array(9),qh=new Float32Array(4);function Fs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Hh[r];if(s===void 0&&(s=new Float32Array(r),Hh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yl(i,e){let t=Gh[e];t===void 0&&(t=new Int32Array(e),Gh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function w1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function A1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function R1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function C1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function P1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;qh.set(n),i.uniformMatrix2fv(this.addr,!1,qh),Qt(t,n)}}function L1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Xh.set(n),i.uniformMatrix3fv(this.addr,!1,Xh),Qt(t,n)}}function D1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,n))return;Wh.set(n),i.uniformMatrix4fv(this.addr,!1,Wh),Qt(t,n)}}function U1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function I1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function N1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function F1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function z1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function O1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function B1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function k1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function V1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Vh.compareFunction=Su,s=Vh):s=Od,t.setTexture2D(e||s,r)}function H1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||kd,r)}function G1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Vd,r)}function W1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Bd,r)}function X1(i){switch(i){case 5126:return w1;case 35664:return A1;case 35665:return R1;case 35666:return C1;case 35674:return P1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return U1;case 35667:case 35671:return I1;case 35668:case 35672:return N1;case 35669:case 35673:return F1;case 5125:return z1;case 36294:return O1;case 36295:return B1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return W1}}function q1(i,e){i.uniform1fv(this.addr,e)}function Y1(i,e){const t=Fs(e,this.size,2);i.uniform2fv(this.addr,t)}function j1(i,e){const t=Fs(e,this.size,3);i.uniform3fv(this.addr,t)}function J1(i,e){const t=Fs(e,this.size,4);i.uniform4fv(this.addr,t)}function Z1(i,e){const t=Fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function K1(i,e){const t=Fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $1(i,e){const t=Fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q1(i,e){i.uniform1iv(this.addr,e)}function ev(i,e){i.uniform2iv(this.addr,e)}function tv(i,e){i.uniform3iv(this.addr,e)}function nv(i,e){i.uniform4iv(this.addr,e)}function iv(i,e){i.uniform1uiv(this.addr,e)}function rv(i,e){i.uniform2uiv(this.addr,e)}function sv(i,e){i.uniform3uiv(this.addr,e)}function av(i,e){i.uniform4uiv(this.addr,e)}function ov(i,e,t){const n=this.cache,r=e.length,s=Yl(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Od,s[a])}function lv(i,e,t){const n=this.cache,r=e.length,s=Yl(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||kd,s[a])}function cv(i,e,t){const n=this.cache,r=e.length,s=Yl(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Vd,s[a])}function uv(i,e,t){const n=this.cache,r=e.length,s=Yl(t,r);$t(n,s)||(i.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Bd,s[a])}function hv(i){switch(i){case 5126:return q1;case 35664:return Y1;case 35665:return j1;case 35666:return J1;case 35674:return Z1;case 35675:return K1;case 35676:return $1;case 5124:case 35670:return Q1;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return rv;case 36295:return sv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return uv}}class fv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X1(t.type)}}class dv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hv(t.type)}}class pv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Fc=/(\w+)(\])?(\[|\.)?/g;function Yh(i,e){i.seq.push(e),i.map[e.id]=e}function mv(i,e,t){const n=i.name,r=n.length;for(Fc.lastIndex=0;;){const s=Fc.exec(n),a=Fc.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Yh(t,c===void 0?new fv(o,i,e):new dv(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new pv(o),Yh(t,u)),t=u}}}class Ao{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);mv(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function jh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const gv=37297;let vv=0;function xv(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Jh=new rt;function _v(i){gt._getMatrix(Jh,gt.workingColorSpace,i);const e=`mat3( ${Jh.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case va:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+xv(i.getShaderSource(e),o)}else return s}function yv(i,e){const t=_v(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mv(i,e){let t;switch(e){case Wf:t="Linear";break;case Xf:t="Reinhard";break;case qf:t="Cineon";break;case Yf:t="ACESFilmic";break;case Jf:t="AgX";break;case Zf:t="Neutral";break;case jf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xo=new U;function Sv(){gt.getLuminanceCoefficients(xo);const i=xo.x.toFixed(4),e=xo.y.toFixed(4),t=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function Ev(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function na(i){return i!==""}function Kh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $h(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(wv,Rv)}const Av=new Map;function Rv(i,e){let t=at[e];if(t===void 0){const n=Av.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nu(t)}const Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qh(i){return i.replace(Cv,Pv)}function Pv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ef(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Lv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function Dv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hr:case Gr:e="ENVMAP_TYPE_CUBE";break;case La:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Uv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gr&&(e="ENVMAP_MODE_REFRACTION"),e}function Iv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fu:e="ENVMAP_BLENDING_MULTIPLY";break;case Hf:e="ENVMAP_BLENDING_MIX";break;case Gf:e="ENVMAP_BLENDING_ADD";break}return e}function Nv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fv(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Lv(t),c=Dv(t),f=Uv(t),u=Iv(t),d=Nv(t),h=bv(t),v=Ev(s),m=r.createProgram();let x,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(na).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(na).join(`
`),p.length>0&&(p+=`
`)):(x=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),p=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?at.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,yv("linearToOutputTexel",t.outputColorSpace),Sv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),a=nu(a),a=Kh(a,t),a=$h(a,t),o=nu(o),o=Kh(o,t),o=$h(o,t),a=Qh(a),o=Qh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const g=M+x+a,_=M+p+o,S=jh(r,r.VERTEX_SHADER,g),E=jh(r,r.FRAGMENT_SHADER,_);r.attachShader(m,S),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function C(T){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(m)||"",z=r.getShaderInfoLog(S)||"",G=r.getShaderInfoLog(E)||"",V=L.trim(),W=z.trim(),j=G.trim();let I=!0,J=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,S,E);else{const te=Zh(r,S,"vertex"),ue=Zh(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+V+`
`+te+`
`+ue)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(W===""||j==="")&&(J=!1);J&&(T.diagnostics={runnable:I,programLog:V,vertexShader:{log:W,prefix:x},fragmentShader:{log:j,prefix:p}})}r.deleteShader(S),r.deleteShader(E),R=new Ao(r,m),y=Tv(r,m)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(m,gv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}let zv=0;class Ov{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Bv(e),t.set(e,n)),n}}class Bv{constructor(e){this.id=zv++,this.code=e,this.usedTimes=0}}function kv(i,e,t,n,r,s,a){const o=new Tu,l=new Ov,c=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let h=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,b,T,L,z){const G=L.fog,V=z.geometry,W=y.isMeshStandardMaterial?L.environment:null,j=(y.isMeshStandardMaterial?t:e).get(y.envMap||W),I=j&&j.mapping===La?j.image.height:null,J=v[y.type];y.precision!==null&&(h=r.getMaxPrecision(y.precision),h!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));const te=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ue=te!==void 0?te.length:0;let xe=0;V.morphAttributes.position!==void 0&&(xe=1),V.morphAttributes.normal!==void 0&&(xe=2),V.morphAttributes.color!==void 0&&(xe=3);let tt,ht,Ye,X;if(J){const ft=ni[J];tt=ft.vertexShader,ht=ft.fragmentShader}else tt=y.vertexShader,ht=y.fragmentShader,l.update(y),Ye=l.getVertexShaderID(y),X=l.getFragmentShaderID(y);const Q=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),ge=z.isInstancedMesh===!0,ve=z.isBatchedMesh===!0,Ze=!!y.map,Fe=!!y.matcap,D=!!j,vt=!!y.aoMap,We=!!y.lightMap,Ne=!!y.bumpMap,Ee=!!y.normalMap,ut=!!y.displacementMap,Te=!!y.emissiveMap,nt=!!y.metalnessMap,Vt=!!y.roughnessMap,Nt=y.anisotropy>0,P=y.clearcoat>0,w=y.dispersion>0,B=y.iridescence>0,Y=y.sheen>0,ie=y.transmission>0,q=Nt&&!!y.anisotropyMap,De=P&&!!y.clearcoatMap,le=P&&!!y.clearcoatNormalMap,Re=P&&!!y.clearcoatRoughnessMap,Le=B&&!!y.iridescenceMap,oe=B&&!!y.iridescenceThicknessMap,de=Y&&!!y.sheenColorMap,ze=Y&&!!y.sheenRoughnessMap,Ue=!!y.specularMap,pe=!!y.specularColorMap,Qe=!!y.specularIntensityMap,F=ie&&!!y.transmissionMap,se=ie&&!!y.thicknessMap,he=!!y.gradientMap,ye=!!y.alphaMap,ae=y.alphaTest>0,Z=!!y.alphaHash,we=!!y.extensions;let je=Gi;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(je=i.toneMapping);const Mt={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:tt,fragmentShader:ht,defines:y.defines,customVertexShaderID:Ye,customFragmentShaderID:X,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:ve,batchingColor:ve&&z._colorsTexture!==null,instancing:ge,instancingColor:ge&&z.instanceColor!==null,instancingMorph:ge&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Wr,alphaToCoverage:!!y.alphaToCoverage,map:Ze,matcap:Fe,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:I,aoMap:vt,lightMap:We,bumpMap:Ne,normalMap:Ee,displacementMap:d&&ut,emissiveMap:Te,normalMapObjectSpace:Ee&&y.normalMapType===ed,normalMapTangentSpace:Ee&&y.normalMapType===Mu,metalnessMap:nt,roughnessMap:Vt,anisotropy:Nt,anisotropyMap:q,clearcoat:P,clearcoatMap:De,clearcoatNormalMap:le,clearcoatRoughnessMap:Re,dispersion:w,iridescence:B,iridescenceMap:Le,iridescenceThicknessMap:oe,sheen:Y,sheenColorMap:de,sheenRoughnessMap:ze,specularMap:Ue,specularColorMap:pe,specularIntensityMap:Qe,transmission:ie,transmissionMap:F,thicknessMap:se,gradientMap:he,opaque:y.transparent===!1&&y.blending===zr&&y.alphaToCoverage===!1,alphaMap:ye,alphaTest:ae,alphaHash:Z,combine:y.combine,mapUv:Ze&&m(y.map.channel),aoMapUv:vt&&m(y.aoMap.channel),lightMapUv:We&&m(y.lightMap.channel),bumpMapUv:Ne&&m(y.bumpMap.channel),normalMapUv:Ee&&m(y.normalMap.channel),displacementMapUv:ut&&m(y.displacementMap.channel),emissiveMapUv:Te&&m(y.emissiveMap.channel),metalnessMapUv:nt&&m(y.metalnessMap.channel),roughnessMapUv:Vt&&m(y.roughnessMap.channel),anisotropyMapUv:q&&m(y.anisotropyMap.channel),clearcoatMapUv:De&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:le&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:ze&&m(y.sheenRoughnessMap.channel),specularMapUv:Ue&&m(y.specularMap.channel),specularColorMapUv:pe&&m(y.specularColorMap.channel),specularIntensityMapUv:Qe&&m(y.specularIntensityMap.channel),transmissionMapUv:F&&m(y.transmissionMap.channel),thicknessMapUv:se&&m(y.thicknessMap.channel),alphaMapUv:ye&&m(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ee||Nt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(Ze||ye),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:xe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:Ze&&y.map.isVideoTexture===!0&&gt.getTransfer(y.map.colorSpace)===Tt,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&gt.getTransfer(y.emissiveMap.colorSpace)===Tt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Yt,flipSided:y.side===Gt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:we&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&y.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function p(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const T in y.defines)b.push(T),b.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(M(b,y),g(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){const b=v[y.type];let T;if(b){const L=ni[b];T=gd.clone(L.uniforms)}else T=y.uniforms;return T}function S(y,b){let T;for(let L=0,z=f.length;L<z;L++){const G=f[L];if(G.cacheKey===b){T=G,++T.usedTimes;break}}return T===void 0&&(T=new Fv(i,b,y,s),f.push(T)),T}function E(y){if(--y.usedTimes===0){const b=f.indexOf(y);f[b]=f[f.length-1],f.pop(),y.destroy()}}function C(y){l.remove(y)}function R(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:E,releaseShaderCache:C,programs:f,dispose:R}}function Vv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Hv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function tf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nf(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,h,v,m,x){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:h,groupOrder:v,renderOrder:u.renderOrder,z:m,group:x},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=h,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=m,p.group=x),e++,p}function o(u,d,h,v,m,x){const p=a(u,d,h,v,m,x);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(u,d,h,v,m,x){const p=a(u,d,h,v,m,x);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Hv),n.length>1&&n.sort(d||tf),r.length>1&&r.sort(d||tf)}function f(){for(let u=e,d=i.length;u<d;u++){const h=i[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:f,sort:c}}function Gv(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new nf,i.set(n,[a])):r>=s.length?(a=new nf,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Je};break;case"SpotLight":t={position:new U,direction:new U,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Xv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let qv=0;function Yv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jv(i){const e=new Wv,t=Xv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const r=new U,s=new _t,a=new _t;function o(c){let f=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let h=0,v=0,m=0,x=0,p=0,M=0,g=0,_=0,S=0,E=0,C=0;c.sort(Yv);for(let y=0,b=c.length;y<b;y++){const T=c[y],L=T.color,z=T.intensity,G=T.distance,V=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)f+=L.r*z,u+=L.g*z,d+=L.b*z;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],z);C++}else if(T.isDirectionalLight){const W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const j=T.shadow,I=t.get(T);I.shadowIntensity=j.intensity,I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,n.directionalShadow[h]=I,n.directionalShadowMap[h]=V,n.directionalShadowMatrix[h]=T.shadow.matrix,M++}n.directional[h]=W,h++}else if(T.isSpotLight){const W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(L).multiplyScalar(z),W.distance=G,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[m]=W;const j=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,j.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[m]=j.matrix,T.castShadow){const I=t.get(T);I.shadowIntensity=j.intensity,I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,n.spotShadow[m]=I,n.spotShadowMap[m]=V,_++}m++}else if(T.isRectAreaLight){const W=e.get(T);W.color.copy(L).multiplyScalar(z),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[x]=W,x++}else if(T.isPointLight){const W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){const j=T.shadow,I=t.get(T);I.shadowIntensity=j.intensity,I.shadowBias=j.bias,I.shadowNormalBias=j.normalBias,I.shadowRadius=j.radius,I.shadowMapSize=j.mapSize,I.shadowCameraNear=j.camera.near,I.shadowCameraFar=j.camera.far,n.pointShadow[v]=I,n.pointShadowMap[v]=V,n.pointShadowMatrix[v]=T.shadow.matrix,g++}n.point[v]=W,v++}else if(T.isHemisphereLight){const W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(z),W.groundColor.copy(T.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==h||R.pointLength!==v||R.spotLength!==m||R.rectAreaLength!==x||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==g||R.numSpotShadows!==_||R.numSpotMaps!==S||R.numLightProbes!==C)&&(n.directional.length=h,n.spot.length=m,n.rectArea.length=x,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=_+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,R.directionalLength=h,R.pointLength=v,R.spotLength=m,R.rectAreaLength=x,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=g,R.numSpotShadows=_,R.numSpotMaps=S,R.numLightProbes=C,n.version=qv++)}function l(c,f){let u=0,d=0,h=0,v=0,m=0;const x=f.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const g=c[p];if(g.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(x),u++}else if(g.isSpotLight){const _=n.spot[h];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(x),h++}else if(g.isRectAreaLight){const _=n.rectArea[v];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(x),a.identity(),s.copy(g.matrixWorld),s.premultiply(x),a.extractRotation(s),_.halfWidth.set(g.width*.5,0,0),_.halfHeight.set(0,g.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(g.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(x),d++}else if(g.isHemisphereLight){const _=n.hemi[m];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function rf(i){const e=new jv(i),t=[],n=[];function r(f){c.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Jv(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new rf(i),e.set(r,[o])):s>=a.length?(o=new rf(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $v(i,e,t){let n=new kl;const r=new be,s=new be,a=new Ot,o=new Pd({depthPacking:Qf}),l=new Ld,c={},f=t.maxTextureSize,u={[Ji]:Gt,[Gt]:Ji,[Yt]:Yt},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Zv,fragmentShader:Kv}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const v=new Rt;v.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Dt(v,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hu;let p=this.type;this.render=function(E,C,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ei),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const z=p!==vi&&this.type===vi,G=p===vi&&this.type!==vi;for(let V=0,W=E.length;V<W;V++){const j=E[V],I=j.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const J=I.getFrameExtents();if(r.multiply(J),s.copy(I.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/J.x),r.x=s.x*J.x,I.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/J.y),r.y=s.y*J.y,I.mapSize.y=s.y)),I.map===null||z===!0||G===!0){const ue=this.type!==vi?{minFilter:Cn,magFilter:Cn}:{};I.map!==null&&I.map.dispose(),I.map=new dr(r.x,r.y,ue),I.map.texture.name=j.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const te=I.getViewportCount();for(let ue=0;ue<te;ue++){const xe=I.getViewport(ue);a.set(s.x*xe.x,s.y*xe.y,s.x*xe.z,s.y*xe.w),L.viewport(a),I.updateMatrices(j,ue),n=I.getFrustum(),_(C,R,I.camera,j,this.type)}I.isPointLightShadow!==!0&&this.type===vi&&M(I,R),I.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(y,b,T)};function M(E,C){const R=e.update(m);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new dr(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(C,null,R,d,m,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(C,null,R,h,m,null)}function g(E,C,R,y){let b=null;const T=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)b=T;else if(b=R.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const L=b.uuid,z=C.uuid;let G=c[L];G===void 0&&(G={},c[L]=G);let V=G[z];V===void 0&&(V=b.clone(),G[z]=V,C.addEventListener("dispose",S)),b=V}if(b.visible=C.visible,b.wireframe=C.wireframe,y===vi?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const L=i.properties.get(b);L.light=R}return b}function _(E,C,R,y,b){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===vi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const z=e.update(E),G=E.material;if(Array.isArray(G)){const V=z.groups;for(let W=0,j=V.length;W<j;W++){const I=V[W],J=G[I.materialIndex];if(J&&J.visible){const te=g(E,J,y,b);E.onBeforeShadow(i,E,C,R,z,te,I),i.renderBufferDirect(R,null,z,te,E,I),E.onAfterShadow(i,E,C,R,z,te,I)}}}else if(G.visible){const V=g(E,G,y,b);E.onBeforeShadow(i,E,C,R,z,V,null),i.renderBufferDirect(R,null,z,V,E,null),E.onAfterShadow(i,E,C,R,z,V,null)}}const L=E.children;for(let z=0,G=L.length;z<G;z++)_(L[z],C,R,y,b)}function S(E){E.target.removeEventListener("dispose",S);for(const R in c){const y=c[R],b=E.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const Qv={[Fo]:zo,[Oo]:Vo,[Bo]:Ho,[Vr]:ko,[zo]:Fo,[Vo]:Oo,[Ho]:Bo,[ko]:Vr};function ex(i,e){function t(){let F=!1;const se=new Ot;let he=null;const ye=new Ot(0,0,0,0);return{setMask:function(ae){he!==ae&&!F&&(i.colorMask(ae,ae,ae,ae),he=ae)},setLocked:function(ae){F=ae},setClear:function(ae,Z,we,je,Mt){Mt===!0&&(ae*=je,Z*=je,we*=je),se.set(ae,Z,we,je),ye.equals(se)===!1&&(i.clearColor(ae,Z,we,je),ye.copy(se))},reset:function(){F=!1,he=null,ye.set(-1,0,0,0)}}}function n(){let F=!1,se=!1,he=null,ye=null,ae=null;return{setReversed:function(Z){if(se!==Z){const we=e.get("EXT_clip_control");Z?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),se=Z;const je=ae;ae=null,this.setClear(je)}},getReversed:function(){return se},setTest:function(Z){Z?Q(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(Z){he!==Z&&!F&&(i.depthMask(Z),he=Z)},setFunc:function(Z){if(se&&(Z=Qv[Z]),ye!==Z){switch(Z){case Fo:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Vo:i.depthFunc(i.GREATER);break;case Ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=Z}},setLocked:function(Z){F=Z},setClear:function(Z){ae!==Z&&(se&&(Z=1-Z),i.clearDepth(Z),ae=Z)},reset:function(){F=!1,he=null,ye=null,ae=null,se=!1}}}function r(){let F=!1,se=null,he=null,ye=null,ae=null,Z=null,we=null,je=null,Mt=null;return{setTest:function(ft){F||(ft?Q(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(ft){se!==ft&&!F&&(i.stencilMask(ft),se=ft)},setFunc:function(ft,$n,Tn){(he!==ft||ye!==$n||ae!==Tn)&&(i.stencilFunc(ft,$n,Tn),he=ft,ye=$n,ae=Tn)},setOp:function(ft,$n,Tn){(Z!==ft||we!==$n||je!==Tn)&&(i.stencilOp(ft,$n,Tn),Z=ft,we=$n,je=Tn)},setLocked:function(ft){F=ft},setClear:function(ft){Mt!==ft&&(i.clearStencil(ft),Mt=ft)},reset:function(){F=!1,se=null,he=null,ye=null,ae=null,Z=null,we=null,je=null,Mt=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let f={},u={},d=new WeakMap,h=[],v=null,m=!1,x=null,p=null,M=null,g=null,_=null,S=null,E=null,C=new Je(0,0,0),R=0,y=!1,b=null,T=null,L=null,z=null,G=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(I)[1]),W=j>=1):I.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),W=j>=2);let J=null,te={};const ue=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),tt=new Ot().fromArray(ue),ht=new Ot().fromArray(xe);function Ye(F,se,he,ye){const ae=new Uint8Array(4),Z=i.createTexture();i.bindTexture(F,Z),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<he;we++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(se+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return Z}const X={};X[i.TEXTURE_2D]=Ye(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Vr),Ne(!1),Ee(Jc),Q(i.CULL_FACE),vt(Ei);function Q(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function ce(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function ge(F,se){return u[F]!==se?(i.bindFramebuffer(F,se),u[F]=se,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function ve(F,se){let he=h,ye=!1;if(F){he=d.get(se),he===void 0&&(he=[],d.set(se,he));const ae=F.textures;if(he.length!==ae.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,we=ae.length;Z<we;Z++)he[Z]=i.COLOR_ATTACHMENT0+Z;he.length=ae.length,ye=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,ye=!0);ye&&i.drawBuffers(he)}function Ze(F){return v!==F?(i.useProgram(F),v=F,!0):!1}const Fe={[lr]:i.FUNC_ADD,[Tf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};Fe[Af]=i.MIN,Fe[Rf]=i.MAX;const D={[Cf]:i.ZERO,[Pf]:i.ONE,[Lf]:i.SRC_COLOR,[Io]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Df]:i.ONE_MINUS_SRC_COLOR,[No]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[Vf]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(F,se,he,ye,ae,Z,we,je,Mt,ft){if(F===Ei){m===!0&&(ce(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),F!==Ef){if(F!==x||ft!==y){if((p!==lr||_!==lr)&&(i.blendEquation(i.FUNC_ADD),p=lr,_=lr),ft)switch(F){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,g=null,S=null,E=null,C.set(0,0,0),R=0,x=F,y=ft}return}ae=ae||se,Z=Z||he,we=we||ye,(se!==p||ae!==_)&&(i.blendEquationSeparate(Fe[se],Fe[ae]),p=se,_=ae),(he!==M||ye!==g||Z!==S||we!==E)&&(i.blendFuncSeparate(D[he],D[ye],D[Z],D[we]),M=he,g=ye,S=Z,E=we),(je.equals(C)===!1||Mt!==R)&&(i.blendColor(je.r,je.g,je.b,Mt),C.copy(je),R=Mt),x=F,y=!1}function We(F,se){F.side===Yt?ce(i.CULL_FACE):Q(i.CULL_FACE);let he=F.side===Gt;se&&(he=!he),Ne(he),F.blending===zr&&F.transparent===!1?vt(Ei):vt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const ye=F.stencilWrite;o.setTest(ye),ye&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function Ee(F){F!==Mf?(Q(i.CULL_FACE),F!==T&&(F===Jc?i.cullFace(i.BACK):F===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),T=F}function ut(F){F!==L&&(W&&i.lineWidth(F),L=F)}function Te(F,se,he){F?(Q(i.POLYGON_OFFSET_FILL),(z!==se||G!==he)&&(i.polygonOffset(se,he),z=se,G=he)):ce(i.POLYGON_OFFSET_FILL)}function nt(F){F?Q(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Vt(F){F===void 0&&(F=i.TEXTURE0+V-1),J!==F&&(i.activeTexture(F),J=F)}function Nt(F,se,he){he===void 0&&(J===null?he=i.TEXTURE0+V-1:he=J);let ye=te[he];ye===void 0&&(ye={type:void 0,texture:void 0},te[he]=ye),(ye.type!==F||ye.texture!==se)&&(J!==he&&(i.activeTexture(he),J=he),i.bindTexture(F,se||X[F]),ye.type=F,ye.texture=se)}function P(){const F=te[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(F){tt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),tt.copy(F))}function ze(F){ht.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ht.copy(F))}function Ue(F,se){let he=c.get(se);he===void 0&&(he=new WeakMap,c.set(se,he));let ye=he.get(F);ye===void 0&&(ye=i.getUniformBlockIndex(se,F.name),he.set(F,ye))}function pe(F,se){const ye=c.get(se).get(F);l.get(se)!==ye&&(i.uniformBlockBinding(se,ye,F.__bindingPointIndex),l.set(se,ye))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},J=null,te={},u={},d=new WeakMap,h=[],v=null,m=!1,x=null,p=null,M=null,g=null,_=null,S=null,E=null,C=new Je(0,0,0),R=0,y=!1,b=null,T=null,L=null,z=null,G=null,tt.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:ce,bindFramebuffer:ge,drawBuffers:ve,useProgram:Ze,setBlending:vt,setMaterial:We,setFlipSided:Ne,setCullFace:Ee,setLineWidth:ut,setPolygonOffset:Te,setScissorTest:nt,activeTexture:Vt,bindTexture:Nt,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:B,texImage2D:Le,texImage3D:oe,updateUBOMapping:Ue,uniformBlockBinding:pe,texStorage2D:le,texStorage3D:Re,texSubImage2D:Y,texSubImage3D:ie,compressedTexSubImage2D:q,compressedTexSubImage3D:De,scissor:de,viewport:ze,reset:Qe}}function tx(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,f=new WeakMap;let u;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,w){return h?new OffscreenCanvas(P,w):ya("canvas")}function m(P,w,B){let Y=1;const ie=Nt(P);if((ie.width>B||ie.height>B)&&(Y=B/Math.max(ie.width,ie.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor(Y*ie.width),De=Math.floor(Y*ie.height);u===void 0&&(u=v(q,De));const le=w?v(q,De):u;return le.width=q,le.height=De,le.getContext("2d").drawImage(P,0,0,q,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+q+"x"+De+")."),le}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(P,w,B,Y,ie=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=w;if(w===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),w===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),w===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),w===i.RGBA){const De=ie?va:gt.getTransfer(Y);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=De===Tt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(P,w){let B;return P?w===null||w===fr||w===Es?B=i.DEPTH24_STENCIL8:w===oi?B=i.DEPTH32F_STENCIL8:w===bs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===fr||w===Es?B=i.DEPTH_COMPONENT24:w===oi?B=i.DEPTH_COMPONENT32F:w===bs&&(B=i.DEPTH_COMPONENT16),B}function S(P,w){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==Cn&&P.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){const w=P.target;w.removeEventListener("dispose",E),R(w),w.isVideoTexture&&f.delete(w)}function C(P){const w=P.target;w.removeEventListener("dispose",C),b(w)}function R(P){const w=n.get(P);if(w.__webglInit===void 0)return;const B=P.source,Y=d.get(B);if(Y){const ie=Y[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&y(P),Object.keys(Y).length===0&&d.delete(B)}n.remove(P)}function y(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const B=P.source,Y=d.get(B);delete Y[w.__cacheKey],a.memory.textures--}function b(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let ie=0;ie<w.__webglFramebuffer[Y].length;ie++)i.deleteFramebuffer(w.__webglFramebuffer[Y][ie]);else i.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)i.deleteFramebuffer(w.__webglFramebuffer[Y]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const B=P.textures;for(let Y=0,ie=B.length;Y<ie;Y++){const q=n.get(B[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(B[Y])}n.remove(P)}let T=0;function L(){T=0}function z(){const P=T;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),T+=1,P}function G(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function V(P,w){const B=n.get(P);if(P.isVideoTexture&&nt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,P,w);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function W(P,w){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){X(B,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function j(P,w){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){X(B,P,w);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function I(P,w){const B=n.get(P);if(P.version>0&&B.__version!==P.version){Q(B,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}const J={[Zi]:i.REPEAT,[ur]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},te={[Cn]:i.NEAREST,[Kf]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Eo]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},ue={[td]:i.NEVER,[od]:i.ALWAYS,[nd]:i.LESS,[Su]:i.LEQUAL,[id]:i.EQUAL,[ad]:i.GEQUAL,[rd]:i.GREATER,[sd]:i.NOTEQUAL};function xe(P,w){if(w.type===oi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===bn||w.magFilter===Eo||w.magFilter===ta||w.magFilter===Hi||w.minFilter===bn||w.minFilter===Eo||w.minFilter===ta||w.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,J[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,J[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,J[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,te[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,te[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ue[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Cn||w.minFilter!==ta&&w.minFilter!==Hi||w.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function tt(P,w){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));const Y=w.source;let ie=d.get(Y);ie===void 0&&(ie={},d.set(Y,ie));const q=G(w);if(q!==P.__cacheKey){ie[q]===void 0&&(ie[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ie[q].usedTimes++;const De=ie[P.__cacheKey];De!==void 0&&(ie[P.__cacheKey].usedTimes--,De.usedTimes===0&&y(w)),P.__cacheKey=q,P.__webglTexture=ie[q].texture}return B}function ht(P,w,B){return Math.floor(Math.floor(P/B)/w)}function Ye(P,w,B,Y){const q=P.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,B,Y,w.data);else{q.sort((oe,de)=>oe.start-de.start);let De=0;for(let oe=1;oe<q.length;oe++){const de=q[De],ze=q[oe],Ue=de.start+de.count,pe=ht(ze.start,w.width,4),Qe=ht(de.start,w.width,4);ze.start<=Ue+1&&pe===Qe&&ht(ze.start+ze.count-1,w.width,4)===pe?de.count=Math.max(de.count,ze.start+ze.count-de.start):(++De,q[De]=ze)}q.length=De+1;const le=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let oe=0,de=q.length;oe<de;oe++){const ze=q[oe],Ue=Math.floor(ze.start/4),pe=Math.ceil(ze.count/4),Qe=Ue%w.width,F=Math.floor(Ue/w.width),se=pe,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Qe,F,se,he,B,Y,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function X(P,w,B){let Y=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=i.TEXTURE_3D);const ie=tt(P,w),q=w.source;t.bindTexture(Y,P.__webglTexture,i.TEXTURE0+B);const De=n.get(q);if(q.version!==De.__version||ie===!0){t.activeTexture(i.TEXTURE0+B);const le=gt.getPrimaries(gt.workingColorSpace),Re=w.colorSpace===ki?null:gt.getPrimaries(w.colorSpace),Le=w.colorSpace===ki||le===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let oe=m(w.image,!1,r.maxTextureSize);oe=Vt(w,oe);const de=s.convert(w.format,w.colorSpace),ze=s.convert(w.type);let Ue=g(w.internalFormat,de,ze,w.colorSpace,w.isVideoTexture);xe(Y,w);let pe;const Qe=w.mipmaps,F=w.isVideoTexture!==!0,se=De.__version===void 0||ie===!0,he=q.dataReady,ye=S(w,oe);if(w.isDepthTexture)Ue=_(w.format===ws,w.type),se&&(F?t.texStorage2D(i.TEXTURE_2D,1,Ue,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ue,oe.width,oe.height,0,de,ze,null));else if(w.isDataTexture)if(Qe.length>0){F&&se&&t.texStorage2D(i.TEXTURE_2D,ye,Ue,Qe[0].width,Qe[0].height);for(let ae=0,Z=Qe.length;ae<Z;ae++)pe=Qe[ae],F?he&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,pe.width,pe.height,de,ze,pe.data):t.texImage2D(i.TEXTURE_2D,ae,Ue,pe.width,pe.height,0,de,ze,pe.data);w.generateMipmaps=!1}else F?(se&&t.texStorage2D(i.TEXTURE_2D,ye,Ue,oe.width,oe.height),he&&Ye(w,oe,de,ze)):t.texImage2D(i.TEXTURE_2D,0,Ue,oe.width,oe.height,0,de,ze,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ue,Qe[0].width,Qe[0].height,oe.depth);for(let ae=0,Z=Qe.length;ae<Z;ae++)if(pe=Qe[ae],w.format!==zn)if(de!==null)if(F){if(he)if(w.layerUpdates.size>0){const we=Ih(pe.width,pe.height,w.format,w.type);for(const je of w.layerUpdates){const Mt=pe.data.subarray(je*we/pe.data.BYTES_PER_ELEMENT,(je+1)*we/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,je,pe.width,pe.height,1,de,Mt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,pe.width,pe.height,oe.depth,de,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Ue,pe.width,pe.height,oe.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,pe.width,pe.height,oe.depth,de,ze,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Ue,pe.width,pe.height,oe.depth,0,de,ze,pe.data)}else{F&&se&&t.texStorage2D(i.TEXTURE_2D,ye,Ue,Qe[0].width,Qe[0].height);for(let ae=0,Z=Qe.length;ae<Z;ae++)pe=Qe[ae],w.format!==zn?de!==null?F?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,pe.width,pe.height,de,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Ue,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?he&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,pe.width,pe.height,de,ze,pe.data):t.texImage2D(i.TEXTURE_2D,ae,Ue,pe.width,pe.height,0,de,ze,pe.data)}else if(w.isDataArrayTexture)if(F){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ue,oe.width,oe.height,oe.depth),he)if(w.layerUpdates.size>0){const ae=Ih(oe.width,oe.height,w.format,w.type);for(const Z of w.layerUpdates){const we=oe.data.subarray(Z*ae/oe.data.BYTES_PER_ELEMENT,(Z+1)*ae/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,oe.width,oe.height,1,de,ze,we)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,de,ze,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,oe.width,oe.height,oe.depth,0,de,ze,oe.data);else if(w.isData3DTexture)F?(se&&t.texStorage3D(i.TEXTURE_3D,ye,Ue,oe.width,oe.height,oe.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,de,ze,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,oe.width,oe.height,oe.depth,0,de,ze,oe.data);else if(w.isFramebufferTexture){if(se)if(F)t.texStorage2D(i.TEXTURE_2D,ye,Ue,oe.width,oe.height);else{let ae=oe.width,Z=oe.height;for(let we=0;we<ye;we++)t.texImage2D(i.TEXTURE_2D,we,Ue,ae,Z,0,de,ze,null),ae>>=1,Z>>=1}}else if(Qe.length>0){if(F&&se){const ae=Nt(Qe[0]);t.texStorage2D(i.TEXTURE_2D,ye,Ue,ae.width,ae.height)}for(let ae=0,Z=Qe.length;ae<Z;ae++)pe=Qe[ae],F?he&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,de,ze,pe):t.texImage2D(i.TEXTURE_2D,ae,Ue,de,ze,pe);w.generateMipmaps=!1}else if(F){if(se){const ae=Nt(oe);t.texStorage2D(i.TEXTURE_2D,ye,Ue,ae.width,ae.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,ze,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ue,de,ze,oe);x(w)&&p(Y),De.__version=q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Q(P,w,B){if(w.image.length!==6)return;const Y=tt(P,w),ie=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);const q=n.get(ie);if(ie.version!==q.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);const De=gt.getPrimaries(gt.workingColorSpace),le=w.colorSpace===ki?null:gt.getPrimaries(w.colorSpace),Re=w.colorSpace===ki||De===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const Le=w.isCompressedTexture||w.image[0].isCompressedTexture,oe=w.image[0]&&w.image[0].isDataTexture,de=[];for(let Z=0;Z<6;Z++)!Le&&!oe?de[Z]=m(w.image[Z],!0,r.maxCubemapSize):de[Z]=oe?w.image[Z].image:w.image[Z],de[Z]=Vt(w,de[Z]);const ze=de[0],Ue=s.convert(w.format,w.colorSpace),pe=s.convert(w.type),Qe=g(w.internalFormat,Ue,pe,w.colorSpace),F=w.isVideoTexture!==!0,se=q.__version===void 0||Y===!0,he=ie.dataReady;let ye=S(w,ze);xe(i.TEXTURE_CUBE_MAP,w);let ae;if(Le){F&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Qe,ze.width,ze.height);for(let Z=0;Z<6;Z++){ae=de[Z].mipmaps;for(let we=0;we<ae.length;we++){const je=ae[we];w.format!==zn?Ue!==null?F?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,0,0,je.width,je.height,Ue,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,Qe,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,0,0,je.width,je.height,Ue,pe,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we,Qe,je.width,je.height,0,Ue,pe,je.data)}}}else{if(ae=w.mipmaps,F&&se){ae.length>0&&ye++;const Z=Nt(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Qe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(oe){F?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,de[Z].width,de[Z].height,Ue,pe,de[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Qe,de[Z].width,de[Z].height,0,Ue,pe,de[Z].data);for(let we=0;we<ae.length;we++){const Mt=ae[we].image[Z].image;F?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,0,0,Mt.width,Mt.height,Ue,pe,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,Qe,Mt.width,Mt.height,0,Ue,pe,Mt.data)}}else{F?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ue,pe,de[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Qe,Ue,pe,de[Z]);for(let we=0;we<ae.length;we++){const je=ae[we];F?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,0,0,Ue,pe,je.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we+1,Qe,Ue,pe,je.image[Z])}}}x(w)&&p(i.TEXTURE_CUBE_MAP),q.__version=ie.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ce(P,w,B,Y,ie,q){const De=s.convert(B.format,B.colorSpace),le=s.convert(B.type),Re=g(B.internalFormat,De,le,B.colorSpace),Le=n.get(w),oe=n.get(B);if(oe.__renderTarget=w,!Le.__hasExternalTextures){const de=Math.max(1,w.width>>q),ze=Math.max(1,w.height>>q);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,q,Re,de,ze,w.depth,0,De,le,null):t.texImage2D(ie,q,Re,de,ze,0,De,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ie,oe.__webglTexture,0,ut(w)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ie,oe.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(P,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const Y=w.depthTexture,ie=Y&&Y.isDepthTexture?Y.type:null,q=_(w.stencilBuffer,ie),De=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=ut(w);Te(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,q,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,P)}else{const Y=w.textures;for(let ie=0;ie<Y.length;ie++){const q=Y[ie],De=s.convert(q.format,q.colorSpace),le=s.convert(q.type),Re=g(q.internalFormat,De,le,q.colorSpace),Le=ut(w);B&&Te(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Re,w.width,w.height):Te(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Re,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const ie=Y.__webglTexture,q=ut(w);if(w.depthTexture.format===Ts)Te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(w.depthTexture.format===ws)Te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ze(P){const w=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const Y=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",ie)};Y.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=Y}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Y=P.texture.mipmaps;Y&&Y.length>0?ve(w.__webglFramebuffer[0],P):ve(w.__webglFramebuffer,P)}else if(B){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=i.createRenderbuffer(),ge(w.__webglDepthbuffer[Y],P,!1);else{const ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=w.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,q)}}else{const Y=P.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ge(w.__webglDepthbuffer,P,!1);else{const ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(P,w,B){const Y=n.get(P);w!==void 0&&ce(Y.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ze(P)}function D(P){const w=P.texture,B=n.get(P),Y=n.get(w);P.addEventListener("dispose",C);const ie=P.textures,q=P.isWebGLCubeRenderTarget===!0,De=ie.length>1;if(De||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=w.version,a.memory.textures++),q){B.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[le]=[];for(let Re=0;Re<w.mipmaps.length;Re++)B.__webglFramebuffer[le][Re]=i.createFramebuffer()}else B.__webglFramebuffer[le]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)B.__webglFramebuffer[le]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(De)for(let le=0,Re=ie.length;le<Re;le++){const Le=n.get(ie[le]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Te(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let le=0;le<ie.length;le++){const Re=ie[le];B.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[le]);const Le=s.convert(Re.format,Re.colorSpace),oe=s.convert(Re.type),de=g(Re.internalFormat,Le,oe,Re.colorSpace,P.isXRRenderTarget===!0),ze=ut(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,de,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,B.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),xe(i.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)ce(B.__webglFramebuffer[le][Re],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Re);else ce(B.__webglFramebuffer[le],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);x(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let le=0,Re=ie.length;le<Re;le++){const Le=ie[le],oe=n.get(Le);let de=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,oe.__webglTexture),xe(de,Le),ce(B.__webglFramebuffer,P,Le,i.COLOR_ATTACHMENT0+le,de,0),x(Le)&&p(de)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(le=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Y.__webglTexture),xe(le,w),w.mipmaps&&w.mipmaps.length>0)for(let Re=0;Re<w.mipmaps.length;Re++)ce(B.__webglFramebuffer[Re],P,w,i.COLOR_ATTACHMENT0,le,Re);else ce(B.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,le,0);x(w)&&p(le),t.unbindTexture()}P.depthBuffer&&Ze(P)}function vt(P){const w=P.textures;for(let B=0,Y=w.length;B<Y;B++){const ie=w[B];if(x(ie)){const q=M(P),De=n.get(ie).__webglTexture;t.bindTexture(q,De),p(q),t.unbindTexture()}}}const We=[],Ne=[];function Ee(P){if(P.samples>0){if(Te(P)===!1){const w=P.textures,B=P.width,Y=P.height;let ie=i.COLOR_BUFFER_BIT;const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(P),le=w.length>1;if(le)for(let Le=0;Le<w.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Re=P.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Le=0;Le<w.length;Le++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Le]);const oe=n.get(w[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,ie,i.NEAREST),l===!0&&(We.length=0,Ne.length=0,We.push(i.COLOR_ATTACHMENT0+Le),P.depthBuffer&&P.resolveDepthBuffer===!1&&(We.push(q),Ne.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Le=0;Le<w.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,De.__webglColorRenderbuffer[Le]);const oe=n.get(w[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ut(P){return Math.min(r.maxSamples,P.samples)}function Te(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function nt(P){const w=a.render.frame;f.get(P)!==w&&(f.set(P,w),P.update())}function Vt(P,w){const B=P.colorSpace,Y=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Wr&&B!==ki&&(gt.getTransfer(B)===Tt?(Y!==zn||ie!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function Nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=I,this.rebindTextures=Fe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Te}function Hd(i,e){function t(n,r=ki){let s;const a=gt.getTransfer(r);if(n===ui)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pu)return i.BYTE;if(n===mu)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===fr)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===qr)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===_u)return i.RGB;if(n===zn)return i.RGBA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Da)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===yu)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===ra||n===sa||n===aa||n===oa)if(a===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ra)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ra)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===jo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===Zo||n===Ko)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Jo||n===Zo)return a===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ko)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Qo||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===ul||n===hl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$o)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===dl||n===pl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===fl)return a===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===vl||n===xl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ml)return s.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ix=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class rx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Uu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ln({vertexShader:nx,fragmentShader:ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sx extends Yr{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,d=null,h=null,v=null;const m=typeof XRWebGLBinding<"u",x=new rx,p={},M=t.getContextAttributes();let g=null,_=null;const S=[],E=[],C=new be;let R=null;const y=new Nn;y.viewport=new Ot;const b=new Nn;b.viewport=new Ot;const T=[y,b],L=new Fd;let z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=S[X];return Q===void 0&&(Q=new To,S[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=S[X];return Q===void 0&&(Q=new To,S[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=S[X];return Q===void 0&&(Q=new To,S[X]=Q),Q.getHandSpace()};function V(X){const Q=E.indexOf(X.inputSource);if(Q===-1)return;const ce=S[Q];ce!==void 0&&(ce.update(X.inputSource,X.frame,c||a),ce.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",j);for(let X=0;X<S.length;X++){const Q=E[X];Q!==null&&(E[X]=null,S[X].disconnect(Q))}z=null,G=null,x.reset();for(const X in p)delete p[X];e.setRenderTarget(g),h=null,d=null,u=null,r=null,_=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",W),r.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ge=null,ve=null;M.depth&&(ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=M.stencil?ws:Ts,ge=M.stencil?Es:fr);const Ze={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new dr(d.textureWidth,d.textureHeight,{format:zn,type:ui,depthTexture:new Du(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ce={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new dr(h.framebufferWidth,h.framebufferHeight,{format:zn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ye.setContext(r),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(X){for(let Q=0;Q<X.removed.length;Q++){const ce=X.removed[Q],ge=E.indexOf(ce);ge>=0&&(E[ge]=null,S[ge].disconnect(ce))}for(let Q=0;Q<X.added.length;Q++){const ce=X.added[Q];let ge=E.indexOf(ce);if(ge===-1){for(let Ze=0;Ze<S.length;Ze++)if(Ze>=E.length){E.push(ce),ge=Ze;break}else if(E[Ze]===null){E[Ze]=ce,ge=Ze;break}if(ge===-1)break}const ve=S[ge];ve&&ve.connect(ce)}}const I=new U,J=new U;function te(X,Q,ce){I.setFromMatrixPosition(Q.matrixWorld),J.setFromMatrixPosition(ce.matrixWorld);const ge=I.distanceTo(J),ve=Q.projectionMatrix.elements,Ze=ce.projectionMatrix.elements,Fe=ve[14]/(ve[10]-1),D=ve[14]/(ve[10]+1),vt=(ve[9]+1)/ve[5],We=(ve[9]-1)/ve[5],Ne=(ve[8]-1)/ve[0],Ee=(Ze[8]+1)/Ze[0],ut=Fe*Ne,Te=Fe*Ee,nt=ge/(-Ne+Ee),Vt=nt*-Ne;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Vt),X.translateZ(nt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ve[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Nt=Fe+nt,P=D+nt,w=ut-Vt,B=Te+(ge-Vt),Y=vt*D/P*Nt,ie=We*D/P*Nt;X.projectionMatrix.makePerspective(w,B,Y,ie,Nt,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ue(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let Q=X.near,ce=X.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),L.near=b.near=y.near=Q,L.far=b.far=y.far=ce,(z!==L.near||G!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,G=L.far),L.layers.mask=X.layers.mask|6,y.layers.mask=L.layers.mask&3,b.layers.mask=L.layers.mask&5;const ge=X.parent,ve=L.cameras;ue(L,ge);for(let Ze=0;Ze<ve.length;Ze++)ue(ve[Ze],ge);ve.length===2?te(L,y,b):L.projectionMatrix.copy(y.projectionMatrix),xe(X,L,ge)};function xe(X,Q,ce){ce===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(ce.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=_a*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(X){return p[X]};let tt=null;function ht(X,Q){if(f=Q.getViewerPose(c||a),v=Q,f!==null){const ce=f.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let ge=!1;ce.length!==L.cameras.length&&(L.cameras.length=0,ge=!0);for(let D=0;D<ce.length;D++){const vt=ce[D];let We=null;if(h!==null)We=h.getViewport(vt);else{const Ee=u.getViewSubImage(d,vt);We=Ee.viewport,D===0&&(e.setRenderTargetTextures(_,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(_))}let Ne=T[D];Ne===void 0&&(Ne=new Nn,Ne.layers.enable(D),Ne.viewport=new Ot,T[D]=Ne),Ne.matrix.fromArray(vt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(vt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(We.x,We.y,We.width,We.height),D===0&&(L.matrix.copy(Ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ge===!0&&L.cameras.push(Ne)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){u=n.getBinding();const D=u.getDepthInformation(ce[0]);D&&D.isValid&&D.texture&&x.init(D,r.renderState)}if(ve&&ve.includes("camera-access")&&m){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ce.length;D++){const vt=ce[D].camera;if(vt){let We=p[vt];We||(We=new Uu,p[vt]=We);const Ne=u.getCameraImage(vt);We.sourceTexture=Ne}}}}for(let ce=0;ce<S.length;ce++){const ge=E[ce],ve=S[ce];ge!==null&&ve!==void 0&&ve.update(ge,Q,c||a)}tt&&tt(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),v=null}const Ye=new zd;Ye.setAnimationLoop(ht),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}}const wr=new Bn,ax=new _t;function ox(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,md(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,M,g,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),u(x,p)):p.isMeshPhongMaterial?(s(x,p),f(x,p)):p.isMeshStandardMaterial?(s(x,p),d(x,p),p.isMeshPhysicalMaterial&&h(x,p,_)):p.isMeshMatcapMaterial?(s(x,p),v(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),m(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,M,g):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Gt&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Gt&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const M=e.get(p),g=M.envMap,_=M.envMapRotation;g&&(x.envMap.value=g,wr.copy(_),wr.x*=-1,wr.y*=-1,wr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),x.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(wr)),x.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,M,g){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=g*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function f(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function h(x,p,M){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,p){p.matcap&&(x.matcap.value=p.matcap)}function m(x,p){const M=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function lx(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,g){const _=g.program;n.uniformBlockBinding(M,_)}function c(M,g){let _=r[M.id];_===void 0&&(v(M),_=f(M),r[M.id]=_,M.addEventListener("dispose",x));const S=g.program;n.updateUBOMapping(M,S);const E=e.render.frame;s[M.id]!==E&&(d(M),s[M.id]=E)}function f(M){const g=u();M.__bindingPointIndex=g;const _=i.createBuffer(),S=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const g=r[M.id],_=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let E=0,C=_.length;E<C;E++){const R=Array.isArray(_[E])?_[E]:[_[E]];for(let y=0,b=R.length;y<b;y++){const T=R[y];if(h(T,E,y,S)===!0){const L=T.__offset,z=Array.isArray(T.value)?T.value:[T.value];let G=0;for(let V=0;V<z.length;V++){const W=z[V],j=m(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,L+G,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,g,_,S){const E=M.value,C=g+"_"+_;if(S[C]===void 0)return typeof E=="number"||typeof E=="boolean"?S[C]=E:S[C]=E.clone(),!0;{const R=S[C];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return S[C]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function v(M){const g=M.uniforms;let _=0;const S=16;for(let C=0,R=g.length;C<R;C++){const y=Array.isArray(g[C])?g[C]:[g[C]];for(let b=0,T=y.length;b<T;b++){const L=y[b],z=Array.isArray(L.value)?L.value:[L.value];for(let G=0,V=z.length;G<V;G++){const W=z[G],j=m(W),I=_%S,J=I%j.boundary,te=I+J;_+=J,te!==0&&S-te<j.storage&&(_+=S-te),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=j.storage}}}const E=_%S;return E>0&&(_+=S-E),M.__size=_,M.__cache={},this}function m(M){const g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=48,g.storage=48):M.isMatrix4?(g.boundary=64,g.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),g}function x(M){const g=M.target;g.removeEventListener("dispose",x);const _=a.indexOf(g.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function p(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class Gd{constructor(e={}){const{canvas:t=cd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;const v=new Uint32Array(4),m=new Int32Array(4);let x=null,p=null;const M=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let S=!1;this._outputColorSpace=dn;let E=0,C=0,R=null,y=-1,b=null;const T=new Ot,L=new Ot;let z=null;const G=new Je(0);let V=0,W=t.width,j=t.height,I=1,J=null,te=null;const ue=new Ot(0,0,W,j),xe=new Ot(0,0,W,j);let tt=!1;const ht=new kl;let Ye=!1,X=!1;const Q=new _t,ce=new U,ge=new Ot,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function Fe(){return R===null?I:1}let D=n;function vt(A,N){return t.getContext(A,N)}try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pl}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ae,!1),D===null){const N="webgl2";if(D=vt(N,A),D===null)throw vt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let We,Ne,Ee,ut,Te,nt,Vt,Nt,P,w,B,Y,ie,q,De,le,Re,Le,oe,de,ze,Ue,pe,Qe;function F(){We=new y1(D),We.init(),Ue=new Hd(D,We),Ne=new d1(D,We,e,Ue),Ee=new ex(D,We),Ne.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),ut=new b1(D),Te=new Vv,nt=new tx(D,We,Ee,Te,Ne,Ue,ut),Vt=new m1(_),Nt=new _1(_),P=new Cm(D),pe=new h1(D,P),w=new M1(D,P,ut,pe),B=new T1(D,w,P,ut),oe=new E1(D,Ne,nt),le=new p1(Te),Y=new kv(_,Vt,Nt,We,Ne,pe,le),ie=new ox(_,Te),q=new Gv,De=new Jv(We),Le=new u1(_,Vt,Nt,Ee,B,h,l),Re=new $v(_,B,Ne),Qe=new lx(D,ut,Ne,Ee),de=new f1(D,We,ut),ze=new S1(D,We,ut),ut.programs=Y.programs,_.capabilities=Ne,_.extensions=We,_.properties=Te,_.renderLists=q,_.shadowMap=Re,_.state=Ee,_.info=ut}F();const se=new sx(_,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=We.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=We.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(A){A!==void 0&&(I=A,this.setSize(W,j,!1))},this.getSize=function(A){return A.set(W,j)},this.setSize=function(A,N,k=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,j=N,t.width=Math.floor(A*I),t.height=Math.floor(N*I),k===!0&&(t.style.width=A+"px",t.style.height=N+"px"),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(W*I,j*I).floor()},this.setDrawingBufferSize=function(A,N,k){W=A,j=N,I=k,t.width=Math.floor(A*k),t.height=Math.floor(N*k),this.setViewport(0,0,A,N)},this.getCurrentViewport=function(A){return A.copy(T)},this.getViewport=function(A){return A.copy(ue)},this.setViewport=function(A,N,k,H){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,N,k,H),Ee.viewport(T.copy(ue).multiplyScalar(I).round())},this.getScissor=function(A){return A.copy(xe)},this.setScissor=function(A,N,k,H){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,N,k,H),Ee.scissor(L.copy(xe).multiplyScalar(I).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(A){Ee.setScissorTest(tt=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,k=!0){let H=0;if(A){let O=!1;if(R!==null){const ee=R.texture.format;O=ee===Fl||ee===Nl||ee===Il}if(O){const ee=R.texture.type,fe=ee===ui||ee===fr||ee===bs||ee===Es||ee===Dl||ee===Ul,Ce=Le.getClearColor(),Se=Le.getClearAlpha(),Ge=Ce.r,qe=Ce.g,Oe=Ce.b;fe?(v[0]=Ge,v[1]=qe,v[2]=Oe,v[3]=Se,D.clearBufferuiv(D.COLOR,0,v)):(m[0]=Ge,m[1]=qe,m[2]=Oe,m[3]=Se,D.clearBufferiv(D.COLOR,0,m))}else H|=D.COLOR_BUFFER_BIT}N&&(H|=D.DEPTH_BUFFER_BIT),k&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Le.dispose(),q.dispose(),De.dispose(),Te.dispose(),Vt.dispose(),Nt.dispose(),B.dispose(),pe.dispose(),Qe.dispose(),Y.dispose(),se.dispose(),se.removeEventListener("sessionstart",Tn),se.removeEventListener("sessionend",_r),Vn.stop()};function he(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=ut.autoReset,N=Re.enabled,k=Re.autoUpdate,H=Re.needsUpdate,O=Re.type;F(),ut.autoReset=A,Re.enabled=N,Re.autoUpdate=k,Re.needsUpdate=H,Re.type=O}function ae(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Z(A){const N=A.target;N.removeEventListener("dispose",Z),we(N)}function we(A){je(A),Te.remove(A)}function je(A){const N=Te.get(A).programs;N!==void 0&&(N.forEach(function(k){Y.releaseProgram(k)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,k,H,O,ee){N===null&&(N=ve);const fe=O.isMesh&&O.matrixWorld.determinant()<0,Ce=Ie(A,N,k,H,O);Ee.setMaterial(H,fe);let Se=k.index,Ge=1;if(H.wireframe===!0){if(Se=w.getWireframeAttribute(k),Se===void 0)return;Ge=2}const qe=k.drawRange,Oe=k.attributes.position;let ct=qe.start*Ge,dt=(qe.start+qe.count)*Ge;ee!==null&&(ct=Math.max(ct,ee.start*Ge),dt=Math.min(dt,(ee.start+ee.count)*Ge)),Se!==null?(ct=Math.max(ct,0),dt=Math.min(dt,Se.count)):Oe!=null&&(ct=Math.max(ct,0),dt=Math.min(dt,Oe.count));const Ct=dt-ct;if(Ct<0||Ct===1/0)return;pe.setup(O,H,Ce,k,Se);let Pt,bt=de;if(Se!==null&&(Pt=P.get(Se),bt=ze,bt.setIndex(Pt)),O.isMesh)H.wireframe===!0?(Ee.setLineWidth(H.wireframeLinewidth*Fe()),bt.setMode(D.LINES)):bt.setMode(D.TRIANGLES);else if(O.isLine){let ke=H.linewidth;ke===void 0&&(ke=1),Ee.setLineWidth(ke*Fe()),O.isLineSegments?bt.setMode(D.LINES):O.isLineLoop?bt.setMode(D.LINE_LOOP):bt.setMode(D.LINE_STRIP)}else O.isPoints?bt.setMode(D.POINTS):O.isSprite&&bt.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ma("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))bt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const ke=O._multiDrawStarts,Et=O._multiDrawCounts,it=O._multiDrawCount,en=Se?P.get(Se).bytesPerElement:1,Ui=Te.get(H).currentProgram.getUniforms();for(let an=0;an<it;an++)Ui.setValue(D,"_gl_DrawID",an),bt.render(ke[an]/en,Et[an])}else if(O.isInstancedMesh)bt.renderInstances(ct,Ct,O.count);else if(k.isInstancedBufferGeometry){const ke=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Et=Math.min(k.instanceCount,ke);bt.renderInstances(ct,Ct,Et)}else bt.render(ct,Ct)};function Mt(A,N,k){A.transparent===!0&&A.side===Yt&&A.forceSinglePass===!1?(A.side=Gt,A.needsUpdate=!0,Zr(A,N,k),A.side=Ji,A.needsUpdate=!0,Zr(A,N,k),A.side=Yt):Zr(A,N,k)}this.compile=function(A,N,k=null){k===null&&(k=A),p=De.get(k),p.init(N),g.push(p),k.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==k&&A.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const H=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ee=O.material;if(ee)if(Array.isArray(ee))for(let fe=0;fe<ee.length;fe++){const Ce=ee[fe];Mt(Ce,k,O),H.add(Ce)}else Mt(ee,k,O),H.add(ee)}),p=g.pop(),H},this.compileAsync=function(A,N,k=null){const H=this.compile(A,N,k);return new Promise(O=>{function ee(){if(H.forEach(function(fe){Te.get(fe).currentProgram.isReady()&&H.delete(fe)}),H.size===0){O(A);return}setTimeout(ee,10)}We.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let ft=null;function $n(A){ft&&ft(A)}function Tn(){Vn.stop()}function _r(){Vn.start()}const Vn=new zd;Vn.setAnimationLoop($n),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(A){ft=A,se.setAnimationLoop(A),A===null?Vn.stop():Vn.start()},se.addEventListener("sessionstart",Tn),se.addEventListener("sessionend",_r),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,N,R),p=De.get(A,g.length),p.init(N),g.push(p),Q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ht.setFromProjectionMatrix(Q,li,N.reversedDepth),X=this.localClippingEnabled,Ye=le.init(this.clippingPlanes,X),x=q.get(A,M.length),x.init(),M.push(x),se.enabled===!0&&se.isPresenting===!0){const ee=_.xr.getDepthSensingMesh();ee!==null&&Os(ee,N,-1/0,_.sortObjects)}Os(A,N,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(J,te),Ze=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ze&&Le.addToRenderList(x,A),this.info.render.frame++,Ye===!0&&le.beginShadows();const k=p.state.shadowsArray;Re.render(k,A,N),Ye===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=x.opaque,O=x.transmissive;if(p.setupLights(),N.isArrayCamera){const ee=N.cameras;if(O.length>0)for(let fe=0,Ce=ee.length;fe<Ce;fe++){const Se=ee[fe];Pi(H,O,A,Se)}Ze&&Le.render(A);for(let fe=0,Ce=ee.length;fe<Ce;fe++){const Se=ee[fe];Jr(x,A,Se,Se.viewport)}}else O.length>0&&Pi(H,O,A,N),Ze&&Le.render(A),Jr(x,A,N);R!==null&&C===0&&(nt.updateMultisampleRenderTarget(R),nt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,N),pe.resetDefaultState(),y=-1,b=null,g.pop(),g.length>0?(p=g[g.length-1],Ye===!0&&le.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function Os(A,N,k,H){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)k=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ht.intersectsSprite(A)){H&&ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Q);const fe=B.update(A),Ce=A.material;Ce.visible&&x.push(A,fe,Ce,k,ge.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ht.intersectsObject(A))){const fe=B.update(A),Ce=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ge.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ge.copy(fe.boundingSphere.center)),ge.applyMatrix4(A.matrixWorld).applyMatrix4(Q)),Array.isArray(Ce)){const Se=fe.groups;for(let Ge=0,qe=Se.length;Ge<qe;Ge++){const Oe=Se[Ge],ct=Ce[Oe.materialIndex];ct&&ct.visible&&x.push(A,fe,ct,k,ge.z,Oe)}}else Ce.visible&&x.push(A,fe,Ce,k,ge.z,null)}}const ee=A.children;for(let fe=0,Ce=ee.length;fe<Ce;fe++)Os(ee[fe],N,k,H)}function Jr(A,N,k,H){const O=A.opaque,ee=A.transmissive,fe=A.transparent;p.setupLightsView(k),Ye===!0&&le.setGlobalState(_.clippingPlanes,k),H&&Ee.viewport(T.copy(H)),O.length>0&&Li(O,N,k),ee.length>0&&Li(ee,N,k),fe.length>0&&Li(fe,N,k),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Pi(A,N,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new dr(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?qr:ui,minFilter:Hi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const ee=p.state.transmissionRenderTarget[H.id],fe=H.viewport||T;ee.setSize(fe.z*_.transmissionResolutionScale,fe.w*_.transmissionResolutionScale);const Ce=_.getRenderTarget(),Se=_.getActiveCubeFace(),Ge=_.getActiveMipmapLevel();_.setRenderTarget(ee),_.getClearColor(G),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Ze&&Le.render(k);const qe=_.toneMapping;_.toneMapping=Gi;const Oe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Ye===!0&&le.setGlobalState(_.clippingPlanes,H),Li(A,k,H),nt.updateMultisampleRenderTarget(ee),nt.updateRenderTargetMipmap(ee),We.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let dt=0,Ct=N.length;dt<Ct;dt++){const Pt=N[dt],bt=Pt.object,ke=Pt.geometry,Et=Pt.material,it=Pt.group;if(Et.side===Yt&&bt.layers.test(H.layers)){const en=Et.side;Et.side=Gt,Et.needsUpdate=!0,Ha(bt,k,H,ke,Et,it),Et.side=en,Et.needsUpdate=!0,ct=!0}}ct===!0&&(nt.updateMultisampleRenderTarget(ee),nt.updateRenderTargetMipmap(ee))}_.setRenderTarget(Ce,Se,Ge),_.setClearColor(G,V),Oe!==void 0&&(H.viewport=Oe),_.toneMapping=qe}function Li(A,N,k){const H=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ee=A.length;O<ee;O++){const fe=A[O],Ce=fe.object,Se=fe.geometry,Ge=fe.group;let qe=fe.material;qe.allowOverride===!0&&H!==null&&(qe=H),Ce.layers.test(k.layers)&&Ha(Ce,N,k,Se,qe,Ge)}}function Ha(A,N,k,H,O,ee){A.onBeforeRender(_,N,k,H,O,ee),A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(_,N,k,H,A,ee),O.transparent===!0&&O.side===Yt&&O.forceSinglePass===!1?(O.side=Gt,O.needsUpdate=!0,_.renderBufferDirect(k,N,H,O,A,ee),O.side=Ji,O.needsUpdate=!0,_.renderBufferDirect(k,N,H,O,A,ee),O.side=Yt):_.renderBufferDirect(k,N,H,O,A,ee),A.onAfterRender(_,N,k,H,O,ee)}function Zr(A,N,k){N.isScene!==!0&&(N=ve);const H=Te.get(A),O=p.state.lights,ee=p.state.shadowsArray,fe=O.state.version,Ce=Y.getParameters(A,O.state,ee,N,k),Se=Y.getProgramCacheKey(Ce);let Ge=H.programs;H.environment=A.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(A.isMeshStandardMaterial?Nt:Vt).get(A.envMap||H.environment),H.envMapRotation=H.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Z),Ge=new Map,H.programs=Ge);let qe=Ge.get(Se);if(qe!==void 0){if(H.currentProgram===qe&&H.lightsStateVersion===fe)return Me(A,Ce),qe}else Ce.uniforms=Y.getUniforms(A),A.onBeforeCompile(Ce,_),qe=Y.acquireProgram(Ce,Se),Ge.set(Se,qe),H.uniforms=Ce.uniforms;const Oe=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Oe.clippingPlanes=le.uniform),Me(A,Ce),H.needsLights=Ke(A),H.lightsStateVersion=fe,H.needsLights&&(Oe.ambientLightColor.value=O.state.ambient,Oe.lightProbe.value=O.state.probe,Oe.directionalLights.value=O.state.directional,Oe.directionalLightShadows.value=O.state.directionalShadow,Oe.spotLights.value=O.state.spot,Oe.spotLightShadows.value=O.state.spotShadow,Oe.rectAreaLights.value=O.state.rectArea,Oe.ltc_1.value=O.state.rectAreaLTC1,Oe.ltc_2.value=O.state.rectAreaLTC2,Oe.pointLights.value=O.state.point,Oe.pointLightShadows.value=O.state.pointShadow,Oe.hemisphereLights.value=O.state.hemi,Oe.directionalShadowMap.value=O.state.directionalShadowMap,Oe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Oe.spotShadowMap.value=O.state.spotShadowMap,Oe.spotLightMatrix.value=O.state.spotLightMatrix,Oe.spotLightMap.value=O.state.spotLightMap,Oe.pointShadowMap.value=O.state.pointShadowMap,Oe.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=qe,H.uniformsList=null,qe}function _e(A){if(A.uniformsList===null){const N=A.currentProgram.getUniforms();A.uniformsList=Ao.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function Me(A,N){const k=Te.get(A);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function Ie(A,N,k,H,O){N.isScene!==!0&&(N=ve),nt.resetTextureUnits();const ee=N.fog,fe=H.isMeshStandardMaterial?N.environment:null,Ce=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Wr,Se=(H.isMeshStandardMaterial?Nt:Vt).get(H.envMap||fe),Ge=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,qe=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Oe=!!k.morphAttributes.position,ct=!!k.morphAttributes.normal,dt=!!k.morphAttributes.color;let Ct=Gi;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ct=_.toneMapping);const Pt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,bt=Pt!==void 0?Pt.length:0,ke=Te.get(H),Et=p.state.lights;if(Ye===!0&&(X===!0||A!==b)){const tn=A===b&&H.id===y;le.setState(H,A,tn)}let it=!1;H.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Et.state.version||ke.outputColorSpace!==Ce||O.isBatchedMesh&&ke.batching===!1||!O.isBatchedMesh&&ke.batching===!0||O.isBatchedMesh&&ke.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&ke.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&ke.instancing===!1||!O.isInstancedMesh&&ke.instancing===!0||O.isSkinnedMesh&&ke.skinning===!1||!O.isSkinnedMesh&&ke.skinning===!0||O.isInstancedMesh&&ke.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&ke.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&ke.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&ke.instancingMorph===!1&&O.morphTexture!==null||ke.envMap!==Se||H.fog===!0&&ke.fog!==ee||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==le.numPlanes||ke.numIntersection!==le.numIntersection)||ke.vertexAlphas!==Ge||ke.vertexTangents!==qe||ke.morphTargets!==Oe||ke.morphNormals!==ct||ke.morphColors!==dt||ke.toneMapping!==Ct||ke.morphTargetsCount!==bt)&&(it=!0):(it=!0,ke.__version=H.version);let en=ke.currentProgram;it===!0&&(en=Zr(H,N,O));let Ui=!1,an=!1,fi=!1;const pt=en.getUniforms(),_n=ke.uniforms;if(Ee.useProgram(en.program)&&(Ui=!0,an=!0,fi=!0),H.id!==y&&(y=H.id,an=!0),Ui||b!==A){Ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(D,"projectionMatrix",A.projectionMatrix),pt.setValue(D,"viewMatrix",A.matrixWorldInverse);const jt=pt.map.cameraPosition;jt!==void 0&&jt.setValue(D,ce.setFromMatrixPosition(A.matrixWorld)),Ne.logarithmicDepthBuffer&&pt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&pt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,an=!0,fi=!0)}if(O.isSkinnedMesh){pt.setOptional(D,O,"bindMatrix"),pt.setOptional(D,O,"bindMatrixInverse");const tn=O.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),pt.setValue(D,"boneTexture",tn.boneTexture,nt))}O.isBatchedMesh&&(pt.setOptional(D,O,"batchingTexture"),pt.setValue(D,"batchingTexture",O._matricesTexture,nt),pt.setOptional(D,O,"batchingIdTexture"),pt.setValue(D,"batchingIdTexture",O._indirectTexture,nt),pt.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&pt.setValue(D,"batchingColorTexture",O._colorsTexture,nt));const wn=k.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&oe.update(O,k,en),(an||ke.receiveShadow!==O.receiveShadow)&&(ke.receiveShadow=O.receiveShadow,pt.setValue(D,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(_n.envMap.value=Se,_n.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(_n.envMapIntensity.value=N.environmentIntensity),an&&(pt.setValue(D,"toneMappingExposure",_.toneMappingExposure),ke.needsLights&&re(_n,fi),ee&&H.fog===!0&&ie.refreshFogUniforms(_n,ee),ie.refreshMaterialUniforms(_n,H,I,j,p.state.transmissionRenderTarget[A.id]),Ao.upload(D,_e(ke),_n,nt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ao.upload(D,_e(ke),_n,nt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&pt.setValue(D,"center",O.center),pt.setValue(D,"modelViewMatrix",O.modelViewMatrix),pt.setValue(D,"normalMatrix",O.normalMatrix),pt.setValue(D,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const tn=H.uniformsGroups;for(let jt=0,Kr=tn.length;jt<Kr;jt++){const di=tn[jt];Qe.update(di,en),Qe.bind(di,en)}}return en}function re(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function Ke(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,N,k){const H=Te.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Te.get(A.texture).__webglTexture=N,Te.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:k,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){const k=Te.get(A);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};const St=D.createFramebuffer();this.setRenderTarget=function(A,N=0,k=0){R=A,E=N,C=k;let H=!0,O=null,ee=!1,fe=!1;if(A){const Se=Te.get(A);if(Se.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(Se.__webglFramebuffer===void 0)nt.setupRenderTarget(A);else if(Se.__hasExternalTextures)nt.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Oe=A.depthTexture;if(Se.__boundDepthTexture!==Oe){if(Oe!==null&&Te.has(Oe)&&(A.width!==Oe.image.width||A.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(A)}}const Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(fe=!0);const qe=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[N])?O=qe[N][k]:O=qe[N],ee=!0):A.samples>0&&nt.useMultisampledRTT(A)===!1?O=Te.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?O=qe[k]:O=qe,T.copy(A.viewport),L.copy(A.scissor),z=A.scissorTest}else T.copy(ue).multiplyScalar(I).floor(),L.copy(xe).multiplyScalar(I).floor(),z=tt;if(k!==0&&(O=St),Ee.bindFramebuffer(D.FRAMEBUFFER,O)&&H&&Ee.drawBuffers(A,O),Ee.viewport(T),Ee.scissor(L),Ee.setScissorTest(z),ee){const Se=Te.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,k)}else if(fe){const Se=N;for(let Ge=0;Ge<A.textures.length;Ge++){const qe=Te.get(A.textures[Ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ge,qe.__webglTexture,k,Se)}}else if(A!==null&&k!==0){const Se=Te.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,k)}y=-1},this.readRenderTargetPixels=function(A,N,k,H,O,ee,fe,Ce=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){Ee.bindFramebuffer(D.FRAMEBUFFER,Se);try{const Ge=A.textures[Ce],qe=Ge.format,Oe=Ge.type;if(!Ne.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-H&&k>=0&&k<=A.height-O&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(N,k,H,O,Ue.convert(qe),Ue.convert(Oe),ee))}finally{const Ge=R!==null?Te.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,N,k,H,O,ee,fe,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se)if(N>=0&&N<=A.width-H&&k>=0&&k<=A.height-O){Ee.bindFramebuffer(D.FRAMEBUFFER,Se);const Ge=A.textures[Ce],qe=Ge.format,Oe=Ge.type;if(!Ne.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.bufferData(D.PIXEL_PACK_BUFFER,ee.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(N,k,H,O,Ue.convert(qe),Ue.convert(Oe),0);const dt=R!==null?Te.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(D.FRAMEBUFFER,dt);const Ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await qp(D,Ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ct),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ee),D.deleteBuffer(ct),D.deleteSync(Ct),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,k=0){const H=Math.pow(2,-k),O=Math.floor(A.image.width*H),ee=Math.floor(A.image.height*H),fe=N!==null?N.x:0,Ce=N!==null?N.y:0;nt.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,fe,Ce,O,ee),Ee.unbindTexture()};const Di=D.createFramebuffer(),xn=D.createFramebuffer();this.copyTextureToTexture=function(A,N,k=null,H=null,O=0,ee=null){ee===null&&(O!==0?(Ma("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=O,O=0):ee=0);let fe,Ce,Se,Ge,qe,Oe,ct,dt,Ct;const Pt=A.isCompressedTexture?A.mipmaps[ee]:A.image;if(k!==null)fe=k.max.x-k.min.x,Ce=k.max.y-k.min.y,Se=k.isBox3?k.max.z-k.min.z:1,Ge=k.min.x,qe=k.min.y,Oe=k.isBox3?k.min.z:0;else{const wn=Math.pow(2,-O);fe=Math.floor(Pt.width*wn),Ce=Math.floor(Pt.height*wn),A.isDataArrayTexture?Se=Pt.depth:A.isData3DTexture?Se=Math.floor(Pt.depth*wn):Se=1,Ge=0,qe=0,Oe=0}H!==null?(ct=H.x,dt=H.y,Ct=H.z):(ct=0,dt=0,Ct=0);const bt=Ue.convert(N.format),ke=Ue.convert(N.type);let Et;N.isData3DTexture?(nt.setTexture3D(N,0),Et=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(nt.setTexture2DArray(N,0),Et=D.TEXTURE_2D_ARRAY):(nt.setTexture2D(N,0),Et=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const it=D.getParameter(D.UNPACK_ROW_LENGTH),en=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ui=D.getParameter(D.UNPACK_SKIP_PIXELS),an=D.getParameter(D.UNPACK_SKIP_ROWS),fi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),D.pixelStorei(D.UNPACK_SKIP_ROWS,qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);const pt=A.isDataArrayTexture||A.isData3DTexture,_n=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){const wn=Te.get(A),tn=Te.get(N),jt=Te.get(wn.__renderTarget),Kr=Te.get(tn.__renderTarget);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,jt.__webglFramebuffer),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let di=0;di<Se;di++)pt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Te.get(A).__webglTexture,O,Oe+di),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,ee,Ct+di)),D.blitFramebuffer(Ge,qe,fe,Ce,ct,dt,fe,Ce,D.DEPTH_BUFFER_BIT,D.NEAREST);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||Te.has(A)){const wn=Te.get(A),tn=Te.get(N);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,Di),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,xn);for(let jt=0;jt<Se;jt++)pt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,O,Oe+jt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,O),_n?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,ee,Ct+jt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,ee),O!==0?D.blitFramebuffer(Ge,qe,fe,Ce,ct,dt,fe,Ce,D.COLOR_BUFFER_BIT,D.NEAREST):_n?D.copyTexSubImage3D(Et,ee,ct,dt,Ct+jt,Ge,qe,fe,Ce):D.copyTexSubImage2D(Et,ee,ct,dt,Ge,qe,fe,Ce);Ee.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _n?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Et,ee,ct,dt,Ct,fe,Ce,Se,bt,ke,Pt.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Et,ee,ct,dt,Ct,fe,Ce,Se,bt,Pt.data):D.texSubImage3D(Et,ee,ct,dt,Ct,fe,Ce,Se,bt,ke,Pt):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ee,ct,dt,fe,Ce,bt,ke,Pt.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ee,ct,dt,Pt.width,Pt.height,bt,Pt.data):D.texSubImage2D(D.TEXTURE_2D,ee,ct,dt,fe,Ce,bt,ke,Pt);D.pixelStorei(D.UNPACK_ROW_LENGTH,it),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,en),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ui),D.pixelStorei(D.UNPACK_SKIP_ROWS,an),D.pixelStorei(D.UNPACK_SKIP_IMAGES,fi),ee===0&&N.generateMipmaps&&D.generateMipmap(Et),Ee.unbindTexture()},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?nt.setTextureCube(A,0):A.isData3DTexture?nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?nt.setTexture2DArray(A,0):nt.setTexture2D(A,0),Ee.unbindTexture()},this.resetState=function(){E=0,C=0,R=null,Ee.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}const cx=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Yf,AddEquation:lr,AddOperation:Gf,AdditiveBlending:Ss,AgXToneMapping:Jf,AlphaFormat:xu,AlwaysCompare:od,AlwaysDepth:zo,AlwaysStencilFunc:$c,ArcCurve:bd,ArrayCamera:Fd,BackSide:Gt,BasicDepthPacking:$f,Box3:gr,BoxGeometry:Qi,BufferAttribute:vn,BufferGeometry:Rt,ByteType:pu,Cache:wo,Camera:Ru,CanvasTexture:Sd,CatmullRomCurve3:Fu,CineonToneMapping:qf,CircleGeometry:Na,ClampToEdgeWrapping:ur,Color:Je,ColorManagement:gt,ConeGeometry:Gl,ConstantAlphaFactor:kf,ConstantColorFactor:Of,CubeCamera:vd,CubeReflectionMapping:Hr,CubeRefractionMapping:Gr,CubeTexture:Cu,CubeUVReflectionMapping:La,CubicBezierCurve:Ed,CubicBezierCurve3:Td,CullFaceBack:Jc,CullFaceFront:Sf,CullFaceNone:Mf,Curve:Ci,CustomBlending:Ef,CustomToneMapping:jf,CylinderGeometry:gn,Data3DTexture:fd,DataArrayTexture:Eu,DataTexture:Ua,DataUtils:pd,DefaultLoadingManager:Ud,DepthFormat:Ts,DepthStencilFormat:ws,DepthTexture:Du,DirectionalLight:bl,DodecahedronGeometry:Wl,DoubleSide:Yt,DstAlphaFactor:Uf,DstColorFactor:Nf,DynamicDrawUsage:Is,EllipseCurve:Iu,EqualCompare:id,EqualDepth:Bo,EquirectangularReflectionMapping:Go,EquirectangularRefractionMapping:Wo,Euler:Bn,EventDispatcher:Yr,ExternalTexture:Uu,Float32BufferAttribute:$e,FloatType:oi,FrontSide:Ji,Frustum:kl,GLSL3:Qc,GreaterCompare:rd,GreaterDepth:Vo,GreaterEqualCompare:ad,GreaterEqualDepth:ko,Group:kt,HalfFloatType:qr,HemisphereLight:ku,IcosahedronGeometry:Rs,ImageLoader:Id,ImageUtils:ud,InstancedBufferAttribute:yl,InstancedBufferGeometry:Nd,InstancedMesh:xr,IntType:Ll,InterleavedBuffer:yd,InterleavedBufferAttribute:Sa,KeepStencilOp:Lr,LatheGeometry:za,Layers:Tu,LessCompare:nd,LessDepth:Oo,LessEqualCompare:Su,LessEqualDepth:Vr,Light:Bu,Line:Lu,LineBasicMaterial:Ns,LineCurve:wd,LineCurve3:Ad,LineSegments:Vl,LinearFilter:bn,LinearMipmapLinearFilter:Hi,LinearMipmapNearestFilter:Eo,LinearSRGBColorSpace:Wr,LinearToneMapping:Wf,LinearTransfer:va,Loader:ql,LoadingManager:Dd,Material:$i,MathUtils:Ve,Matrix3:rt,Matrix4:_t,MaxEquation:Rf,Mesh:Dt,MeshBasicMaterial:Lt,MeshDepthMaterial:Pd,MeshDistanceMaterial:Ld,MeshStandardMaterial:Kt,MinEquation:Af,MirroredRepeatWrapping:ga,MixOperation:Hf,MultiplyBlending:Kc,MultiplyOperation:fu,NearestFilter:Cn,NearestMipmapLinearFilter:ta,NearestMipmapNearestFilter:Kf,NeutralToneMapping:Zf,NeverCompare:td,NeverDepth:Fo,NoBlending:Ei,NoColorSpace:ki,NoToneMapping:Gi,NormalBlending:zr,NotEqualCompare:sd,NotEqualDepth:Ho,Object3D:Ut,ObjectSpaceNormalMap:ed,OneFactor:Pf,OneMinusConstantAlphaFactor:Vf,OneMinusConstantColorFactor:Bf,OneMinusDstAlphaFactor:If,OneMinusDstColorFactor:Ff,OneMinusSrcAlphaFactor:No,OneMinusSrcColorFactor:Df,OrthographicCamera:Vu,PCFShadowMap:hu,PCFSoftShadowMap:bf,PMREMGenerator:tu,PerspectiveCamera:Nn,Plane:ar,PlaneGeometry:rn,Points:Hl,PointsMaterial:Ia,PolyhedronGeometry:Fa,QuadraticBezierCurve:Rd,QuadraticBezierCurve3:zu,Quaternion:En,RED_GREEN_RGTC2_Format:vl,RED_RGTC1_Format:ml,REVISION:Pl,RGBADepthPacking:Qf,RGBAFormat:zn,RGBAIntegerFormat:Fl,RGBA_ASTC_10x10_Format:cl,RGBA_ASTC_10x5_Format:al,RGBA_ASTC_10x6_Format:ol,RGBA_ASTC_10x8_Format:ll,RGBA_ASTC_12x10_Format:ul,RGBA_ASTC_12x12_Format:hl,RGBA_ASTC_4x4_Format:$o,RGBA_ASTC_5x4_Format:Qo,RGBA_ASTC_5x5_Format:el,RGBA_ASTC_6x5_Format:tl,RGBA_ASTC_6x6_Format:nl,RGBA_ASTC_8x5_Format:il,RGBA_ASTC_8x6_Format:rl,RGBA_ASTC_8x8_Format:sl,RGBA_BPTC_Format:fl,RGBA_ETC2_EAC_Format:Ko,RGBA_PVRTC_2BPPV1_Format:jo,RGBA_PVRTC_4BPPV1_Format:Yo,RGBA_S3TC_DXT1_Format:sa,RGBA_S3TC_DXT3_Format:aa,RGBA_S3TC_DXT5_Format:oa,RGBFormat:_u,RGB_BPTC_SIGNED_Format:dl,RGB_BPTC_UNSIGNED_Format:pl,RGB_ETC1_Format:Jo,RGB_ETC2_Format:Zo,RGB_PVRTC_2BPPV1_Format:qo,RGB_PVRTC_4BPPV1_Format:Xo,RGB_S3TC_DXT1_Format:ra,RGFormat:yu,RGIntegerFormat:Nl,Ray:Ol,RedFormat:Da,RedIntegerFormat:Il,ReinhardToneMapping:Xf,RenderTarget:hd,RepeatWrapping:Zi,ReverseSubtractEquation:wf,RingGeometry:pr,SIGNED_RED_GREEN_RGTC2_Format:xl,SIGNED_RED_RGTC1_Format:gl,SRGBColorSpace:dn,SRGBTransfer:Tt,Scene:_d,ShaderChunk:at,ShaderLib:ni,ShaderMaterial:Ln,ShortType:mu,Source:zl,Sphere:vr,SphereGeometry:Jn,SplineCurve:Cd,Sprite:Pu,SpriteMaterial:Bl,SrcAlphaFactor:Io,SrcAlphaSaturateFactor:zf,SrcColorFactor:Lf,StaticDrawUsage:_l,SubtractEquation:Tf,SubtractiveBlending:Zc,TangentSpaceNormalMap:Mu,Texture:Zt,TextureLoader:Ou,TorusGeometry:Zn,Triangle:Fn,TubeGeometry:Xl,UVMapping:du,Uint16BufferAttribute:wu,Uint32BufferAttribute:Au,UniformsLib:me,UniformsUtils:gd,UnsignedByteType:ui,UnsignedInt101111Type:vu,UnsignedInt248Type:Es,UnsignedInt5999Type:gu,UnsignedIntType:fr,UnsignedShort4444Type:Dl,UnsignedShort5551Type:Ul,UnsignedShortType:bs,VSMShadowMap:vi,Vector2:be,Vector3:U,Vector4:Ot,WebGLCoordinateSystem:li,WebGLCubeRenderTarget:xd,WebGLRenderTarget:dr,WebGLRenderer:Gd,WebGLUtils:Hd,WebGPUCoordinateSystem:xa,WebXRController:To,ZeroFactor:Cf,createCanvasElement:cd},Symbol.toStringTag,{value:"Module"}));function ux(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Rt;let c=0;for(let f=0;f<i.length;++f){const u=i[f];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in u.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(u.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in u.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(u.morphAttributes[h])}if(e){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,f),c+=h}}if(t){let f=0;const u=[];for(let d=0;d<i.length;++d){const h=i[d].index;for(let v=0;v<h.count;++v)u.push(h.getX(v)+f);f+=i[d].attributes.position.count}l.setIndex(u)}for(const f in s){const u=sf(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(const f in a){const u=a[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){const h=[];for(let m=0;m<a[f].length;++m)h.push(a[f][m][d]);const v=sf(h);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(v)}}return l}function sf(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){const f=i[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const a=new e(s),o=new vn(a,t,n);let l=0;for(let c=0;c<i.length;++c){const f=i[c];if(f.isInterleavedBufferAttribute){const u=l/t;for(let d=0,h=f.count;d<h;d++)for(let v=0;v<t;v++){const m=f.getComponent(d,v);o.setComponent(d+u,v,m)}}else a.set(f.array,l);l+=f.count*t}return r!==void 0&&(o.gpuType=r),o}function hx(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let a=0;const o=Object.keys(i.attributes),l={},c={},f=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let M=0,g=o.length;M<g;M++){const _=o[M],S=i.attributes[_];l[_]=new S.constructor(new S.array.constructor(S.count*S.itemSize),S.itemSize,S.normalized);const E=i.morphAttributes[_];E&&(c[_]||(c[_]=[]),E.forEach((C,R)=>{const y=new C.array.constructor(C.count*C.itemSize);c[_][R]=new C.constructor(y,C.itemSize,C.normalized)}))}const h=e*.5,v=Math.log10(1/e),m=Math.pow(10,v),x=h*m;for(let M=0;M<s;M++){const g=n?n.getX(M):M;let _="";for(let S=0,E=o.length;S<E;S++){const C=o[S],R=i.getAttribute(C),y=R.itemSize;for(let b=0;b<y;b++)_+=`${~~(R[u[b]](g)*m+x)},`}if(_ in t)f.push(t[_]);else{for(let S=0,E=o.length;S<E;S++){const C=o[S],R=i.getAttribute(C),y=i.morphAttributes[C],b=R.itemSize,T=l[C],L=c[C];for(let z=0;z<b;z++){const G=u[z],V=d[z];if(T[V](a,R[G](g)),y)for(let W=0,j=y.length;W<j;W++)L[W][V](a,y[W][G](g))}}t[_]=a,f.push(a),a++}}const p=i.clone();for(const M in i.attributes){const g=l[M];if(p.setAttribute(M,new g.constructor(g.array.slice(0,a*g.itemSize),g.itemSize,g.normalized)),M in c)for(let _=0;_<c[M].length;_++){const S=c[M][_];p.morphAttributes[M][_]=new S.constructor(S.array.slice(0,a*S.itemSize),S.itemSize,S.normalized)}}return p.setIndex(f),p}const Zs=new U;function Gn(i,e,t,n,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Zs.copy(e),Zs[n]=0,Zs.normalize();const c=.5*a/(a+o),f=1-Zs.angleTo(i)/l;return Math.sign(Zs[t])===1?f*c:o/(a+o)+c+c*(1-f)}class Gu extends Qi{constructor(e=1,t=1,n=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new U,c=new U,f=new U(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,v=u.length/6,m=new U,x=.5/a;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[p+0]=f.x*Math.sign(l.x)+c.x*s,u[p+1]=f.y*Math.sign(l.y)+c.y*s,u[p+2]=f.z*Math.sign(l.z)+c.z*s,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/v)){case 0:m.set(1,0,0),h[M+0]=Gn(m,c,"z","y",s,n),h[M+1]=1-Gn(m,c,"y","z",s,t);break;case 1:m.set(-1,0,0),h[M+0]=1-Gn(m,c,"z","y",s,n),h[M+1]=1-Gn(m,c,"y","z",s,t);break;case 2:m.set(0,1,0),h[M+0]=1-Gn(m,c,"x","z",s,e),h[M+1]=Gn(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),h[M+0]=1-Gn(m,c,"x","z",s,e),h[M+1]=1-Gn(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),h[M+0]=1-Gn(m,c,"x","y",s,e),h[M+1]=1-Gn(m,c,"y","x",s,t);break;case 5:m.set(0,0,-1),h[M+0]=Gn(m,c,"x","y",s,e),h[M+1]=1-Gn(m,c,"y","x",s,t);break}}static fromJSON(e){return new Gu(e.width,e.height,e.depth,e.segments,e.radius)}}const $=(...i)=>new U(...i),Ro=1495978707e-1,It=946073e7,ba=299792.458,mn=44e5,Wu=i=>mn*i**.43,Ht=[],ne={},El=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let Oa=0;function yt(i,e,t,n,r,s,a=3.05){const o={id:i,name:e,kind:t,r:n,p:r,info:s,section:Oa,view:a,delta:$()};return Ht.push(o),ne[i]=o,r}yt("station","天宫空间站","空间站",.022,$(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const Wd=yt("earth","地球","行星",6371,$(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");yt("moon","月球","卫星",1737,Wd.clone().add($(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");Oa++;const Xd=yt("sun","太阳","恒星",696340,Wd.clone().add($(-.48,0,-1).setLength(mn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function kn(i,e,t=0){return $(Math.cos(e),t,Math.sin(e)).setLength(Wu(i)).add(Xd)}yt("mercury","水星","行星",2440,kn(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");yt("venus","金星","行星",6052,kn(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");yt("mars","火星","行星",3390,kn(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");yt("belt","小行星带","岩石群",.6,kn(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const jl=yt("jupiter","木星","行星",69911,kn(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),fx=yt("saturn","土星","行星",58232,kn(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);yt("uranus","天王星","行星",25362,kn(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");yt("neptune","海王星","行星",24622,kn(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");Oa++;function Ba(i,e,t,n,r,s,a,o){yt(i,e,"卫星",t,$(s,a,1).setLength(r).add(n),o)}Ba("io","木卫一",1822,jl,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");Ba("europa","木卫二",1561,jl,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");Ba("ganymede","木卫三",2634,jl,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");Ba("callisto","木卫四",2410,jl,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");Ba("titan","土卫六",2575,fx,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");yt("ceres","谷神星","矮行星",470,kn(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");yt("pluto","冥王星","矮行星",1188,kn(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");yt("haumea","妊神星","矮行星",800,kn(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");yt("makemake","鸟神星","矮行星",715,kn(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");yt("eris","阋神星","矮行星",1163,kn(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");Oa++;yt("voyager","旅行者 1 号","探测器",.003,$(.31,.52,-1).setLength(ba*86400).add(Xd),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const qd=yt("tris","三体星","行星",8440,$(-.53,.13,-1).setLength(4.37*It),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");yt("tri","智子实验场","科幻场景",.012,qd.clone().add($(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[i,e,t,n,r,s]of[["alpha","南门二 A",85e4,-.55,.29,-1],["beta","南门二 B",6e5,.47,.3,-1],["proxima","比邻星",107e3,.17,.42,-1]])yt(i,e,"恒星",t,$(n,r,s).multiplyScalar(t*17).add(qd),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");yt("sirius","天狼星","恒星",119e4,$(.82,.47,-1).setLength(8.6*It),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");yt("vega","织女星","恒星",164e4,$(-.19,.38,1).setLength(25*It),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");Oa++;const Yd=$(-26e3*It,0,0);yt("milky","银河系","棒旋星系",5e4*It,Yd,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);yt("hole","人马座 A*","超大质量黑洞",127e5,Yd,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",9.1);yt("m31","仙女座星系","M31",105e3*It,$(.52,-.23,-1).setLength(25e5*It),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");yt("heic0506a","涡状星系","M51",38e3*It,$(-.34,.26,-1).setLength(23e6*It),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");yt("opo0328a","草帽星系","M104",25e3*It,$(.87,.12,.44).setLength(29e6*It),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");yt("heic0602a","风车星系","M101",85e3*It,$(-.67,-.32,.98).setLength(21e6*It),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");yt("horizon","宇宙的尽头","空间形态想象",1e6*It,$(.05,.03,-1).setLength(46e9*It),"可观测宇宙的视界由光传播的时间决定。它并非已发现的实体边界。这里用三种几何模型想象视界之外，距离仅作演示。");function Yn(i){for(const[e,t]of[[It*1e6,"百万光年"],[It,"光年"],[ba*86400,"光日"],[Ro,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(i>=e*.99999||e===.001)return(i/e).toLocaleString("en-US",{maximumFractionDigits:i/e<10?2:1})+" "+t}const Xe=15001320,He=9543342,Ft=1516082,pn=13144133,fa=14495780;function sn(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const r=new Sd(n);return r.colorSpace=dn,r.anisotropy=4,r}const Cs=i=>new Lt({color:i});function Ai(){const i=new Map,e=new kt;function t(c,f,u,d,h,v=0,m=0,x=0){const p=c.index?c.toNonIndexed():c;p.rotateX(v).rotateY(m).rotateZ(x).translate(u,d,h),i.has(f)||i.set(f,[]),i.get(f).push(p)}const n=(c,f,u,d,...h)=>t(new Qi(f,u,d),c,...h),r=(c,f,u,d,h,...v)=>t(new Gu(f,u,d,2,h),c,...v),s=(c,f,u,...d)=>t(new gn(f,f,u,24),c,...d),a=(c,f,u,d,...h)=>t(new Jn(1,24,16).scale(f,u,d),c,...h);function o(c,f,u,d){const h=$(...u),v=$(...d),m=v.clone().sub(h),x=new gn(f,f,m.length(),8);x.applyQuaternion(new En().setFromUnitVectors($(0,1),m.normalize())),t(x,c,...h.lerp(v,.5))}function l(){for(const[c,f]of i){const u=c.isMaterial?c:new Kt({color:c,roughness:c===pn?.31:.59,metalness:c===pn?.45:.16});e.add(new Dt(ux(f),u))}return e}return{put:t,box:n,pad:r,cyl:s,ball:a,rod:o,end:l}}const At=Math.PI/2;function Xu(i,e,t,n){i.fillStyle="#eb2119",i.fillRect(e,t,n,n*2/3),i.fillStyle="#ffdf41";for(const[r,s,a]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){i.beginPath();for(let o=0;o<10;o++){let l=o*Math.PI/5-At,c=n*a*(o%2?.42:1);i.lineTo(e+r*n+Math.cos(l)*c,t+s*n+Math.sin(l)*c)}i.fill()}}function dx(){const{box:i,cyl:e,ball:t,rod:n,put:r,end:s}=Ai(),a=new Kt({map:sn(256,512,d=>{d.fillStyle="#8590b7",d.fillRect(0,0,256,512);for(let h=0;h<12;h++)for(let v=0;v<40;v++)d.fillStyle=["#243874","#263992","#1b2861","#304783"][(h*17+v*3)%4],d.fillRect(h*21+2,v*12.7+2,20.4,11.8);d.fillStyle="#c7b68c";for(let h=1;h<5;h++)d.fillRect(0,h*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),o=new Lt({map:sn(512,128,d=>{d.fillStyle="#e5e5e4",d.fillRect(0,0,512,128),Xu(d,8,11,156),d.fillStyle="#161c35",d.font="bold 59px sans-serif",d.fillText("中国空间站",189,72),d.font="21px sans-serif",d.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),l=Cs(6811647);function c(d,h,v,m=Xe){e(m,h,v,d,0,0,0,0,At);for(let x of[-1,1])for(let p of[.07,.24,.46])e(p===.24?Ft:He,h+.04,.085,d+x*(v/2-p),0,0,0,0,At);for(let x=0;x<12;x++){const p=x*Math.PI/6;i(He,v,.035,.045,d,h*Math.cos(p),h*Math.sin(p),p)}}const f=(d,h,v,m)=>r(new gn(h,h,v,56,1,!0),d,0,0,m,At);f(Xe,2.12,17.5,-3.06);for(const d of[-1,1])c(d*2.01,1.56,.44);for(const d of[-1,1]){c(d*6.25,1.63,8),c(d*11.12,1.36,1.8,pn),c(d*13.1,1.03,2.3),c(d*15.1,.65,1.7,Ft),e(Ft,.4,5,d*17,0,0,0,0,At);for(let h=0;h<7;h++)i(h%3?Xe:He,.88,.14,1.52,d*(2.8+h),1.56,0),i(h%2?13817563:Xe,.94,1.1,.13,d*(2.7+h),.07,1.6),i(pn,.07,.07,1.2,d*(3+h),1.9,.3),n(He,.045,[d*(2.5+h),1.6,0],[d*(3+h),1.9,.3]);r(new rn(3.8,.95),o,d*6.1,.12,1.7);for(const h of[-1,1]){const v=d*17.3;for(let m=0;m<3;m++){let x=h*(3.94+5.8*m);i(a,4.15,5.68,.07,v,x,0);for(const p of[-1,1])i(He,.047,5.76,.095,v+p*2.08,x,0);i(pn,4.2,.065,.1,v,x+h*2.87,0)}i(He,.15,18,.15,v,h*9.7,-.12),i(pn,.46,1.3,.55,v,h*.6,0),t(l,.095,.095,.095,v,h*18.47,.11)}e(He,.23,2,d*9,2.2,0),t(Xe,.84,.22,.84,d*9,3.24,0,.61)}for(const[d,h,v,m]of[[-5.6,1.6,8,Xe],[-11,2.07,5.4,Xe],[-14.2,1.55,1.3,pn],[-17,1.1,4,He],[2.5,1,2,pn],[4.4,1.26,2.3,Xe],[6.7,1.05,2.5,Ft],[8.4,.98,1,Xe]]){d<-12?e(m,h,v,0,0,d,At):d>5.6&&f(m,h,v,d);for(let x of[-.47,-.39,.4,.47])f(He,d<5.6&&d>-12?2.16:h+.07,.105,d+v*x)}for(const d of[-1,1]){for(const h of[-17,4.5])i(He,5.4,.09,.12,d*4.6,0,h),i(a,4.6,1.77,.05,d*4.2,0,h,.5);for(let h=0;h<2;h++)i(a,4.3,.08,3.56,d*(4.6+h*4.46),0,-11);e(He,.22,8,d*8,0,-11,0,0,At),n(Xe,.15,[d*1.58,1.48,-4],[d*3,3,-6]),n(Xe,.15,[d*3,3,-6],[d*7,2,-7])}for(let d=0;d<3;d++)r(new Zn(.91+d*.133,.058,8,48),d===1?l:He,0,0,9.02);r(new pr(.855,1.18,64),He,0,0,9.01),r(new pr(.87,2.12,64),Xe,0,0,5.697);const u=new Kt({color:7504540,side:Gt});f(u,.875,3.38,7.335);for(let d=0;d<7;d++)r(new Zn(.852,.024,8,64),d%3?Ft:l,0,0,8.89-d*.49);for(let d=0;d<8;d++){const h=d*Math.PI/4;i(d%2?Cs(13891327):He,.033,.048,3.22,.836*Math.cos(h),.836*Math.sin(h),7.33,0,0,h)}for(let d=0;d<4;d++){const h=d*At;i(l,.44,.09,.06,1.48*Math.cos(h),1.48*Math.sin(h),9.06,0,0,h)}return s()}function px(){const{pad:i,cyl:e,ball:t,rod:n,box:r,end:s}=Ai(),a=Cs(7928575),o=new Lt({map:sn(192,128,l=>Xu(l,0,0,192))});i(Xe,.54,.64,.37,.14,0,.1,0),t(Xe,.26,.265,.265,0,.57,0),t(Ft,.255,.215,.24,0,.57,-.065),t(pn,.249,.195,.24,0,.57,-.081),e(He,.235,.07,0,.36,0),i(Ft,.54,.7,.28,.055,0,.07,.21),i(Xe,.495,.65,.26,.05,0,.08,.265),i(He,.4,.27,.04,.015,0,.212,.399),r(o,.25,.16,.012,0,.225,.426);for(let l=0;l<5;l++)r(Ft,.29,.014,.012,0,-.055-l*.026,.401);for(const l of[-1,1]){t(Xe,.146,.155,.16,l*.29,.24,0),n(Xe,.115,[.31*l,.23,0],[.457*l,-.06,-.08]),n(fa,.119,[.34*l,.17,-.017],[.36*l,.13,-.028]),t(He,.111,.108,.11,.46*l,-.06,-.08),n(Xe,.104,[.46*l,-.06,-.08],[.59*l,-.15,-.305]),t(Xe,.09,.092,.145,l*.6,-.16,-.34),i(Xe,.24,.46,.25,.096,.148*l,-.336,0,0,0,l*.12),t(He,.116,.12,.12,l*.18,-.534,.025),i(Xe,.212,.37,.21,.067,.2*l,-.67,.135,-.55,0,l*.1),e(fa,.11,.045,l*.2,-.71,.16,-.55),i(Xe,.216,.19,.34,.045,l*.22,-.85,.17,-.5),i(Ft,.22,.05,.35,.015,l*.22,-.94,.202,-.5),e(He,.077,.53,.302*l,.04,.25),e(Ft,.085,.125,.302*l,-.187,.25),e(a,.089,.03,.302*l,-.237,.25),r(a,.048,.022,.03,.173*l,-.164,.405);for(let c=0;c<5;c++)e(12830407,.125,.018,l*.149,-.32-c*.035,0)}return s()}function mx(i){const{put:e,box:t,cyl:n,rod:r,end:s}=Ai(),a=11765828,o=2435129;for(let u=0;u<24;u++){const d=u*Math.PI/12,h=Math.cos(d),v=Math.sin(d),m=x=>[x*h,.82+.523*x*x*.205-.852*x*v,.852*x*x*.205+.523*x*v];r(He,.009,m(.16),m(.9)),r(He,.009,m(.9),m(1.84)),u%6===3&&r(He,.025,m(1.8),[0,1.69,1.53]),t(u%3?a:o,.216,.39,.076,.93*h,.038,.93*v,0,At-d);for(let x=0;x<3;x++)t(He,.17,.015,.02,.975*h,.22-x*.06,.975*v,0,At-d);n(He,.006,.01,.224*h,.05+.224*v,1.119,At)}e(new Zn(1.84,.026,8,88),He,0,1.183,.592,1.02-At);for(let u=0;u<4;u++)n(u%2?pn:o,.094-u*.01,.085,0,1.747+u*.046,1.624+u*.073,1.02);for(let u of[-1,1]){for(let d=0;d<3;d++){const h=(v,m)=>[u*(.83+v*.21),.19*Math.sin(m*2.094),.19*Math.cos(m*2.094)];for(let v=0;v<11;v++)r(He,.012,h(v,d),h(v+1,d)),r(a,.011,h(v,d),h(v+1,d+1));t(o,.24,.23,.31,u*3.54,.27-d*.195,.24),n(He,.09,.17,u*3.54,.27-d*.195,.45,At),n(397353,.073,.018,u*3.54,.27-d*.195,.54,At)}for(let d=0;d<9;d++)t(d%2?He:a,.14,.022,.012,u*.345,-.155+d*.048,1.077);for(let d=0;d<4;d++)r(d%2?He:pn,.007,[u*.46,.19-d*.027,1.02],[u*.675,-.26,.78])}for(let u=0;u<3;u++){const d=-2.98-u*.49;n(o,.189,.46,d,0,0,0,0,At);for(let h=0;h<10;h++)t(He,.442,.025,.55,d,0,0,h*.314)}for(let u=0;u<32;u++){const d=(h,v)=>[-.7-h*.262,.23+h*.127+v*.074,-h*.0625];r(He,.009,d(u,1),d(u+1,1)),r(He,.007,d(u,u%2),d(u+1,1-u%2))}const l=[];for(let u=0;u<24;u++)l.push(new be(u*.08,(u*.08)**2*.205));e(new za(l,72),new Kt({color:Xe,side:Yt}),0,.82,0,1.02),n(Ft,.92,.67,0,.05,0),n(pn,.96,.12,0,.36,0),n(pn,.96,.08,0,-.28,0),t(Ft,.93,.55,.52,0,.04,.805),n(pn,.232,.07,0,.05,1.08,At);const c=new Na(.214,64),f=c.attributes.uv;for(let u=0;u<f.count;u++)f.setXY(u,.238+(f.getX(u)-.5)*.456,.51+(f.getY(u)-.5)*.807);e(c,new Lt({map:i}),0,.05,1.119);for(let u of[-1,1]){r(Xe,.032,[u*1.4,1.13,.54],[0,1.69,1.53]),r(He,.016,[u*.53,-.19,0],[u*4,-3.55,.5]);for(let d=0;d<3;d++)r(He,.018,[u*.8,.21*Math.cos(d*2),.19*Math.sin(d*2)],[u*3.14,0,0]);for(let d=0;d<12;d++)r(He,.013,[u*(.92+.18*d),-.13,0],[u*(1.13+.18*d),.13,0])}n(pn,.115,.26,0,1.69,1.53,1.02);for(let u=0;u<15;u++)n(Ft,.21,.079,-2.73-.098*u,0,0,0,0,At);for(let u=0;u<3;u++)t(pn,.31,.25,.56,2.82+u*.32,0,0);return r(He,.025,[-.7,.23,0],[-9.1,4.3,-2]),s()}function gx(){const{box:i,pad:e,cyl:t,ball:n,rod:r,end:s}=Ai(),a=Cs(5369087);e(Xe,.46,.54,.31,.1,0,-.455,.1),e(He,.43,.58,.24,.046,0,-.45,.31);for(const R of[-1,1])t(Xe,.079,.49,.236*R,-.47,.32),t(Ft,.06,.062,.236*R,-.742,.32);e(Ft,.39,.2,.145,.04,0,-.36,-.075),e(He,.36,.165,.135,.023,0,-.36,-.097),e(Ft,.228,.15,.092,.019,0,-.335,-.14);for(let R=0;R<6;R++)i(a,.021,.006,.034,(R-2.5)*.031,-.257,-.15);for(const R of[-1,1]){t(Ft,.029,.038,R*.154,-.275,-.118),t(a,.025,.012,R*.154,-.252,-.118),n(Xe,.115,.12,.12,R*.235,-.275,.049),r(Xe,.105,[R*.111,-.625,.06],[R*.174,-1.014,-.163]);for(let y=0;y<6;y++)t(y===4?fa:He,.109,.015,R*(.14+y*.005),-.82-y*.03,-.045-y*.016,.52);n(Ft,.1,.123,.118,R*.175,-1.022,-.17),e(Xe,.215,.17,.162,.047,R*.174,-1.02,-.222,.24),r(Xe,.097,[R*.176,-1.06,-.163],[R*.21,-1.38,-.46]),t(fa,.1,.044,R*.202,-1.31,-.399,.74),e(Xe,.218,.204,.348,.063,R*.216,-1.445,-.525,.34),e(Ft,.227,.057,.354,.018,R*.216,-1.547,-.542,.34);for(let y=0;y<4;y++)i(He,.14,.014,.014,R*.216,-1.324-y*.008,-.54-y*.023)}const o=s(),l=new gn(1,1,1,16),c=new xr(l,new Kt({roughness:.7}),12);c.frustumCulled=!1,c.instanceMatrix.setUsage(Is),o.add(c);const f=[-1,1].map(R=>{const{pad:y,ball:b,end:T}=Ai();y(Xe,.104,.083,.12,.037,0,0,0),y(Ft,.082,.013,.064,.006,0,.043,0);for(let z=0;z<4;z++)b(Xe,.014,.028,.052,.023*(z-1.5),-.006,-.078+.007*Math.abs(z-1.5));b(Xe,.026,.026,.047,-R*.05,-.01,-.024,.2,R*.5);const L=T();return o.add(L),L}),u=new Ut,d=new Je,h=$(0,1),v=$(),m=$(),x=$(),p=$(),M=$();let g=0;function _(R,y,b,T){u.position.lerpVectors(R,y,.5),u.quaternion.setFromUnitVectors(h,v.subVectors(y,R).normalize()),u.scale.set(b,R.distanceTo(y)+.012,b),u.updateMatrix(),c.setMatrixAt(g,u.matrix),c.setColorAt(g++,d.setHex(T))}const S=$(),E=new En;o.userData.pose=(R,y,b,T,L)=>{L?o.quaternion.copy(L):Math.hypot(y.x,y.z)>.15?o.rotation.set(0,Math.atan2(-y.x,-y.z),0,"YXZ"):o.rotation.x=0;const z=v.copy(y).applyQuaternion(E.copy(o.quaternion).invert()),G=Ve.smoothstep(-z.y,.32,.99);S.set(0,0,.155+.25*G).applyQuaternion(o.quaternion),o.position.copy(R).add(S),o.rotateX(.085+T*.045);for(const V of o.children)V.isMesh&&V!==c&&(V.visible=z.y<-.18);o.updateMatrixWorld(!0),g=0;for(let V=0;V<2;V++){const W=V===0?-1:1,j=b?.children[V];p.set(W*.235,-.27,.048),f[V].visible=!j?.visible,j?.visible?(m.copy(j.userData.wrist),o.worldToLocal(j.localToWorld(m))):(m.set((.42+.135*G)*W,-.6+T*.028,-.28+.125*G),f[V].position.copy(m),f[V].position.z-=.04,f[V].rotation.set(-.18,W*.32,W*-.46)),m.z>-.08&&m.y>-.19&&m.set(.36*W,-.38,-.12),x.lerpVectors(p,m,.51);const J=Math.sqrt(Math.max(0,.31**2-.25*p.distanceToSquared(m)));x.y-=J*.88,x.x+=J*.46*W,_(p,x,.083,Xe),_(p,M.lerpVectors(p,x,.3),.085,He),_(M.lerpVectors(p,x,.35),C.lerpVectors(p,x,.43),.086,665e4),_(x,m,.069,Xe),_(M.lerpVectors(x,m,.79),m,.075,Ft),_(M.lerpVectors(x,m,.82),C.lerpVectors(x,m,.88),.076,fa)}c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=!0};const C=$();return o}function vx(i){const e=sn(2048,2048,n=>{function r(c,f,u,d,h){n.fillStyle=h,n.fillRect(c,f,u,d)}function s(c,f,u,d,h){n.fillStyle=h,n.font="bold "+d+"px system-ui",n.fillText(c,f,u)}function a(c,f,u,d){for(let h=0;h<d;h++){r(c,f+9*h,u,6,"#63717e"),r(c,f+9*h,u,2,"#2a3544");for(let v=32;v<u;v+=44)r(c+v,f+9*h,4,6,"#acb9bf")}}function o(c,f,u,d){r(c,f,u,d,"#71808c"),r(c+2,f+3,u-4,d-5,"#faf9f5");const h=n.createLinearGradient(0,f,0,f+d);for(const[v,m]of[[0,"#aebbc5"],[.05,"#f5f5ef"],[.88,"#dfe4e6"],[1,"#a9b5c2"]])h.addColorStop(v,m);r(c+4,f+6,u-8,d-9,h);for(const v of[c+12,c+u-12])for(const m of[f+13,f+d-14])n.beginPath(),n.arc(v,m,4,0,Math.PI*2),n.fillStyle="#869298",n.fill(),r(v-2,m-1,5,2,"#40505b")}const l=["环境控制","热控系统","在轨维护","空间材料","生物培养","科学载荷","应急设备","通信系统","饮水装置","医监医保","食品储存","乘组用品"];for(let c=0;c<16;c++){if(n.save(),n.translate(c%4*512,Math.floor(c/4)*512),r(0,0,512,512,"#647684"),c<12){o(2,2,508,508);const f=c===6?"#c43d29":c>7?"#167d84":"#215b96";if(r(21,23,470,52,f),s("TH  "+(c+1).toString().padStart(2,"0")+"   /   "+l[c],31,60,28,"white"),c%3===0)for(let u=0;u<3;u++)o(19,88+u*121,306,115),a(45,114+u*121,110,6),r(188,133+u*121,85,20,"#536778"),r(192,136+u*121,77,9,"#aec4d3");else if(c%3===1){r(32,96,291,337,"#8a959e");for(let u=0;u<4;u++)for(let d=0;d<3;d++){const h=44+u*69,v=116+d*102;r(h,v,55,69,"#1e3043"),r(h+9,v+14,38,14,d===2?"#e6a13b":"#68ecc6"),s("K"+(d*4+u+1),h+9,v+55,18,"#dcecf6")}}else{o(19,91,306,346),r(55,130,214,172,"#f6f6ef"),s("操作规程",73,165,22,f);for(let u=0;u<8;u++)r(75,179+u*14,164-u%3*20,4,"#94a2ad");a(60,337,211,7)}o(337,91,154,348),a(359,122,106,9);for(let u=0;u<2;u++){const d=263+u*102;r(355,d,118,50,"#4a5a69"),r(363,d+8,102,16,"#adbabe"),s(u?"备用":"电源",396,d-8,17,"#314763")}for(let u=0;u<53;u++)r(346+u*2.4,456,u%3===0?3:1,25,"#354656");s("CSS  /  "+(c+21)+"B",31,485,18,"#536377")}else if(c<14){for(let f=0;f<3;f++){o(2+f*170,2,168,508);for(const u of[41,370])a(20+f*170,u,131,11);r(32+f*170,223,106,56,"#a0acb8"),r(44+f*170,234,82,23,"#4d5e6d"),r(44+f*170,247,82,16,"#dbe3e5")}if(c===13)for(let f=0;f<32;f++)r(0,f*16,512,7,"#72879d70")}else if(c===14){r(0,0,512,512,"#dddace");for(let f=0;f<512;f+=12)r(f,0,1,512,"#c9c6ba"),r(0,f,512,2,"#e9e6d8");r(74,105,364,306,"#f6f4ed"),r(82,113,348,290,"#2d5481"),r(88,121,336,273,"#f6f4ed"),s("天和   /   TIANHE",116,190,32,"#1e4774"),s("在轨物资",116,273,56,"#1e4774");for(let f=0;f<69;f++)r(118+f*4,300,f%3===0?5:2,60,"#26394d")}else{r(0,0,512,512,"#d1dae2");for(let f=0;f<6;f++)for(let u=0;u<14;u++){const d=u*36+5,h=f*79+24;r(d,h,32,66,"#1d2c3a"),r(d+2,h+2,28,56,"#455361"),s(String.fromCharCode(65+(f*14+u)%26),d+7,h+36,18,"white")}}n.restore()}}),t=new Lt({map:e});return(n,r,s,...a)=>{const o=new rn(r,s),l=o.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,(n%4+.008+.984*l.getX(c))/4,(3-Math.floor(n/4)+.008+.984*l.getY(c))/4);i(o,t,...a)}}function xx(){const{box:i,put:e,rod:t,cyl:n,pad:r,end:s}=Ai(),a=2118806,o=Cs(14875391),l=Cs(3931608),c=new Lt({map:sn(512,320,g=>{g.fillStyle="#062241",g.fillRect(0,0,512,320),g.fillStyle="#1484c1",g.fillRect(0,0,512,52),g.fillStyle="white",g.font="bold 27px sans-serif",g.fillText("天和  /  TIANGONG    ·    01",18,36);for(let _=0;_<6;_++){g.fillStyle=_%2?"#17456a":"#123657",g.fillRect(10,66+40*_,490,36),g.fillStyle="#62ffe3",g.font="23px monospace",g.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][_],24,92+40*_);for(let S=0;S<60;S++)g.fillRect(251+3.8*S,82+40*_+9*Math.sin(.26*S+_),3,3)}})}),f=new Lt({map:sn(512,100,g=>{g.fillStyle="#132d54",g.fillRect(0,0,512,100),Xu(g,15,12,110),g.fillStyle="white",g.font="bold 42px sans-serif",g.fillText("天和   TIANHE",160,65)})}),u=vx(e),d=14840878,h=5990523,v=14210503,m=new Lt({map:sn(768,480,g=>{g.fillStyle="#092438",g.fillRect(0,0,768,480),g.fillStyle="#17799e",g.fillRect(0,0,768,60),g.font="bold 30px sans-serif",g.fillStyle="#fff",g.fillText("轨道跟踪     /     TIANHE     +  410 km",26,42);for(let _=0;_<23;_++)for(let S=0;S<11;S++)g.fillStyle="#16526c",g.fillRect(22+32*_,80+32*S,30,30);for(let _=0;_<720;_++){const S=240-126*Math.sin(_*.012);g.fillStyle="#ffca60",g.fillRect(22+_,S,4,5),g.fillStyle="#7bdcd0",g.fillRect(22+_,240-126*Math.sin(_*.012+1.7),3,4)}g.fillStyle="white",g.fillRect(367,337,19,19),g.fillText("遥测正常        7.67 km/s       41.5°",26,460)})}),x=(g,_,...S)=>e(new Xl(new Fu(S.map(E=>$(...E))),22,_,6,!1),g,0,0,0);for(const g of[-1,1]){i(h,.08,3.28,18,g*1.74,0,-3),i(h,3.46,.08,18,0,g*1.61,-3);for(const _ of[-1,1]){i(He,.52,.54,18,g*1.49,_*1.37,-3,0,0,Math.PI/4);for(let S=0;S<3;S++){const E=g*(1.19+S*.064),C=_*(1.14-S*.054);t([a,Xe,h][S],.023,[E,C,6],[E,C,-12])}}for(let _=0;_<10;_++){const S=5-_*1.69,E=_<2?0:_<5?1:2,C=_===1&&g===1||_===3&&g>0||_===6&&g<0||_===9,R=g<0?_===2||_===8:_===4||_===6;for(let y=0;y<3;y++){const b=(y-1)*.76;for(let T=0;T<2;T++){const L=S+(T-.5)*.807;i(Xe,.14,.738,.795,g*1.59,b,L),u(4*E+(_+y+2*T+(g===1?1:0))%4,.783,.722,g*1.517,b,L,0,-g*At);for(const z of[-1,1])i(He,.084,.037,.035,g*1.476,b+z*.095,L+.29);i(a,.04,.224,.04,g*1.424,b,L+.29)}if(y===1){i(He,.11,.235,.38,g*1.462,b+.095,S-.4),i(Ft,.04,.2,.34,g*1.392,b+.095,S-.4);for(let T=0;T<4;T++)i(T===3?l:d,.033,.029,.043,g*1.363,b+.155,S-.5+T*.068),n(He,.02,.04,g*1.355,b+.058,S-.5+T*.068,0,0,At)}}i(13095897,2.16,.07,1.61,0,g*1.535,S),u(g>0?12:13,2.14,1.626,0,g*1.496,S,g*At);for(const y of[-1,1]){i(y>0?o:a,.158,.06,1.59,g*1.07,y*1.394,S,0,0,-g*y*.6),i(Xe,.115,.1,.065,g*1.19,y*1.15,S-.58),t(a,.023,[g*.88,y*1.356,S-.5],[g*.88,y*1.356,S+.5]);for(const b of[-1,1])t(He,.025,[g*.88,y*1.355,S+b*.49],[g*.88,y*1.5,S+b*.49])}if(C)for(let y=0;y<(_===3?2:1);y++){const b=-.78+y*.625;r(v,.39,.6,.8,.055,g*1.298,b,S),u(14,.63,.44,g*1.1,b,S,0,-g*At),u(14,.304,.38,g*1.3,b,S+.401);for(const T of[-1,1])i(Xe,.42,.61,.055,g*1.298,b,S+.265*T);i(a,.032,.08,.38,g*1.081,b+.22,S)}if(g<0&&_===3){r(Xe,.415,.77,1.18,.044,-1.303,-.23,S),i(1520715,.061,.56,1.03,-1.091,-.21,S),i(o,.23,.034,1.03,-1.015,.065,S);for(const y of[-1,1])i(He,.25,.61,.033,-1.01,-.216,S+y*.517);for(let y=0;y<5;y++){const b=S+(y-2)*.187;n(a,.079,.115,-.976,-.419,b);for(let T=0;T<4;T++){const L=T*1.571+y,z=[-.977+Math.cos(L)*.05,-.175+.067*Math.sin(y*3+T),b+.07*Math.sin(L)];t(7316295,.007,[-.976,-.36,b],z),e(new Jn(1,8,5).scale(.055,.014,.033),T%2?9357407:5746025,...z,0,L,.53)}}i(Xe,.258,.063,1.08,-1.01,-.51,S),i(a,.026,.039,1.07,-.884,-.356,S)}if(R){const y=-g*.83;i(Ft,.62,.423,.046,g*1.192,.102,S,0,y),e(new rn(.58,.373),g>0?m:c,g*1.173,.105,S+.019,0,y),i(He,.61,.034,.362,g*1.051,-.124,S+.13,0,y),u(15,.551,.22,g*1.042,-.104,S+.131,-At,y),x(Ft,.012,[g*1.29,-.12,S+.2],[g*1.305,-.38,S+.42],[g*1.22,-.48,S+.21],[g*1.397,.06,S-.42])}if(_%3!==0)for(let y=0;y<3;y++)x([h,Xe,d][y],.014,[g*1.32,1.07,S+.805],[g*(1.21+y*.05),.89-y*.08,S+.29],[g*(1.22+y*.06),.72-y*.084,S-.17],[g*1.45,.906-y*.074,S-.58]);if(_===2&&g>0||_===7&&g<0){r(Xe,.19,.63,.88,.028,g*1.395,.2,S);for(let y=0;y<3;y++){const b=S+.235*(y-1);n(h,.085,.17,g*1.276,.26,b,0,0,At),n([a,d,He][y],.078,.1,g*1.181,.26,b,0,0,At),x(y===1?a:v,.033,[g*1.13,.26,b],[g*1.03,.18,b],[g*1.07,-.33-y*.07,b-.18],[g*1.43,-.57,b-.22])}}if(_===7&&g<0){r(6390955,.31,1.72,1.27,.117,-1.316,-.104,S),r(Xe,.18,.38,.79,.08,-1.17,.467,S);for(let y=0;y<7;y++)r(12964315,.18,.149,.83,.045,-1.15,.169-y*.157,S);for(const y of[-1,1])i(a,.04,1.3,.062,-1.042,-.246,S+y*.313),i(d,.039,.095,.113,-1.02,-.15,S+y*.313)}if(_===4&&g<0||_===7&&g>0){r(Xe,.55,.063,.98,.019,g*1.236,-.36,S);for(let y=0;y<4;y++){const b=S+(y-1.5)*.207;n(He,.074,.24,g*1.21,-.2,b),n(y%2?a:d,.078,.039,g*1.21,-.065,b),n(Xe,.075,.097,g*1.21,-.195,b)}t(a,.015,[g*1.103,-.17,S-.46],[g*1.103,-.17,S+.46])}}}for(const g of[5.68,-3.2,-11.6]){for(const _ of[-1,1])i(Xe,.64,3.2,.18,_*1.41,0,g),i(Xe,2.42,.57,.18,0,_*1.37,g);for(let _=0;_<4;_++)e(new Zn(1.05+_*.075,.061,8,56),[a,Xe,He,Xe][_],0,0,g);for(let _=0;_<24;_++){const S=_*Math.PI/12,E=Math.cos(S),C=Math.sin(S);n(h,.035,.17,1.136*E,1.136*C,g+.063,At),n(Xe,.019,.025,1.136*E,1.136*C,g+.154,At),_%3===1&&(i(He,.095,.139,.151,1.024*E,1.024*C,g+.071,0,0,S),i(d,.058,.109,.074,1.017*E,1.017*C,g+.175,0,0,S))}for(const _ of[-1,1]){e(new Zn(.932,.028,6,19,.66),a,0,0,g+.216,0,0,_===1?-.33:Math.PI-.33);for(const S of[-.297,.297])t(He,.022,[.89*_,S,g+.216],[1.06*_,S,g+.08]);for(let S=0;S<3;S++)i(S===2?l:o,.065,.09,.04,_*(1.07+S*.093),.74,g+.11)}e(new rn(1.13,.219),f,0,1.285,g+.16)}n(He,1.7,.08,0,0,-11.81,At),n(a,.7,.09,0,0,-11.7,At),n(Ft,.6,.1,0,0,-11.64,At),e(new rn(.78,.48),m,0,0,-11.565);for(let g=0;g<2;g++){const _=g?-5.61:.54;for(const S of[-1,1]){const E=S*.24;i(h,.32,.078,.52,E,-1.442,_),x(a,.034,[E-.13,-1.4,_],[E-.12,-1.27,_],[E+.12,-1.27,_],[E+.13,-1.4,_])}}const p=s(),M=new Dt(new Jn(.014,8,6),l);return p.add(M),p.userData.tick=g=>{const _=g*.052%1*720;M.position.set((_-362)*.78/768,.126*Math.sin(_*.012),-11.549)},p}function _x(i,e){const t=new kt,{put:n,ball:r,rod:s,end:a}=Ai(),o=new Kt({color:14805225,roughness:.32,metalness:.28,side:Yt}),l=new Kt({color:[1787220,4078674,3355992][e],metalness:.27,roughness:.65,side:Yt}),c=new Kt({color:11968888,metalness:.48,roughness:.4}),f=new Lt({color:i});function u(m,x){n(new za(m.map(([p,M])=>new be(p,M)),48).scale(1,.96,.81),x,0,0,0)}u([[.001,.012],[.12,.016],[.115,.045],[.084,.206],[.067,.271],[.089,.323],[.065,.35],[.033,.355]],l),u([[.042,.335],[.126,.313],[.113,.337],[.063,.369],[.045,.375],[.027,.386]],o);for(const[m,x]of[[.116,.036],[.119,.318],[.074,.349],[.052,.365]])n(new Zn(m,.0025,6,48).scale(1,.81,1),c,0,x*.96,0,Math.PI/2);for(const m of[-1,1]){const x=new rn(1,1,8,22),p=x.attributes.position;for(let _=0;_<p.count;_++){const S=p.getY(_)+.5,E=p.getX(_)+.5,C=.079+.046*(1-S)**2+.012*S**4,R=.13+E*1.29+.18*(1-S);p.setXYZ(_,m*C*Math.sin(R),.018+.299*S+.036*E*(1-S),C*.82*Math.cos(R))}x.computeVertexNormals(),n(x,o,0,0,0);const M=[m*.128,.215,.033],g=[m*.065,.236,.145];s(l,.025,[m*.091,.316,0],M),s(o,.019,M,g),r(o,.022,.013,.037,...g,0,-m*.54);for(let _=0;_<3;_++)s(c,.004,[m*(.048+_*.009),.237,.164],[m*(.03+_*.012),.248,.194]);s(c,.003,[m*.028,.042,.098],[m*.012,.29,.069])}r(c,.022,.029,.011,0,.292,.082),r(f,.013,.021,.007,0,.293,.091),t.add(a());const d=Ai();d.ball(o,.074,.094,.071,0,0,0),d.ball(660774,.061,.064,.042,0,-.003,.044);for(const m of[-1,1])d.ball(f,.016,.0035,.004,m*.025,.003,.082,0,0,m*.13),d.ball(c,.008,.039,.023,m*.071,-.002,.002),d.ball(o,.016,.041,.034,m*.063,.006,-.008,0,0,-m*.21);d.ball(c,.009,.031,.009,0,.063,.057),d.ball(f,.0035,.014,.005,0,.059,.066);const h=d.end();h.position.y=.417,t.add(h);const v=new Je(i);return t.userData.animate=(m,x)=>{const p=m*.73+e*2.1;t.position.y=-.47+.003*Math.sin(p),h.rotation.set(.21-.41*x+.019*Math.sin(p),.08*Math.sin(p*.42),0),f.color.copy(v).multiplyScalar(.8+.12*Math.sin(p)+x*.65)},t}const yx=["猜想一 · 无限延伸　穿过星系织成的网，更远处也许还有同样的星空。","猜想二 · 有限无边　想象沿球面前进，不遇到墙，也能绕回原处。","猜想三 · 周期空间　如果相对的面相连，远方也许是同一星系的多重影像。"];let da;function jd(){da||(da=new Image,da.src="./maps/pale-blue-dot.jpg")}function Mx(i,e){const t=new kt;i.add(t);let n=0,r;if(e==="pale"){jd();const a=sn(1584,1568,()=>{}),o=new Dt(new rn(10.1,10),new Lt({map:a}));t.add(o),o.position.set(0,.64,-11);const l=new Dt(new pr(.13,.142,64),new Lt({transparent:!0,color:16768926}));l.position.set(.95,.44,-10.97),t.add(l);const c=sn(1024,92,d=>{d.fillStyle="white",d.font="500 31px system-ui",d.textAlign="center",d.fillText("VOYAGER 1    /    1990.02.14     ·     NASA / JPL-Caltech",512,60)}),f=new Dt(new rn(6.9,.62),new Lt({map:c,transparent:!0}));f.position.set(0,4.49,-10.98),t.add(f);let u=!1;r=d=>{!u&&da.naturalWidth&&(a.image.getContext("2d").drawImage(da,0,0,1584,1568),a.needsUpdate=!0,u=!0),l.visible=u&&d<9,l.material.opacity=Math.min(1,Math.max(0,(d-1)*.8),Math.max(0,9-d)),l.scale.setScalar(1+2.2*Math.exp(-d*.85)),t.scale.setScalar(.99)}}else{let c=function(R,y,b){const T=new Rt;T.setAttribute("position",new $e(R,3)),T.setAttribute("color",new $e(y,3));const L=new Hl(T,new Ia({map:l,size:b,vertexColors:!0,blending:Ss,transparent:!0,depthWrite:!1}));return t.add(L),L};var s=c;let a=3432;const o=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,l=sn(64,64,R=>{const y=R.createRadialGradient(32,32,0,32,32,32);for(const[b,T]of[[0,1],[.09,.91],[.2,.4],[.45,.1],[1,0]])y.addColorStop(b,"rgba(255,255,255,"+T+")");R.fillStyle=y,R.fillRect(0,0,64,64)}),f=[],u=[],d=[],h=[],v=Array.from({length:382},()=>$(o()-.5,o()-.5,o()-.5).multiplyScalar(110)).filter(R=>R.length()<55);v.push($(0,1,-31),$(-9,5,-38),$(7,-5,-40),$(12,9,-45),$(-6,-8,-25));for(const R of v){const y=v.slice().sort((b,T)=>b.distanceToSquared(R)-T.distanceToSquared(R));for(const b of y.slice(1,5)){const T=o();for(let L=0;L<54;L++){const z=o(),G=.12+o()**3*2.7,V=R.clone().lerp(b,z);V.y+=Math.sin(Math.PI*z)*.087*R.distanceTo(b),V.addScaledVector($(o()-.5,o()-.5,o()-.5),G),f.push(...V),u.push(.25+.57*T,.35+.21*T,1-.46*T)}}d.push(...R),h.push(1,.55,.18)}const m=c(f,u,.43),x=c(d,h,3.3),p=[],M=[],g=[],_=[];for(let R=0;R<34e3;R++){const y=R%24,b=o()*Math.PI*2,T=$(Math.cos(b),Math.sin(b),0).multiplyScalar(8+o()**5*.42);T.applyAxisAngle($(0,1,0),y*Math.PI/24).applyAxisAngle($(0,0,1),.49),p.push(...T),M.push(.21+.72*Math.abs(Math.cos(b)),.78,.99)}const S=c(p,M,.126),E=Array.from({length:850},(R,y)=>{const b=o()**1.55*2.2,T=b*3.2+y%2*Math.PI+o()*.53;return $(b*Math.cos(T),b*Math.sin(T),.14*(o()-.5)).applyAxisAngle($(1,0,0),.93)});for(let R=-2;R<=2;R++)for(let y=-1;y<=1;y++)for(let b=-2;b<=1;b++)for(const T of E){g.push(T.x+R*8,T.y+y*6,T.z+b*9);const L=T.length()*.45;_.push(1-.65*L,.64,.34+.66*L)}const C=c(g,_,.16);r=R=>{const y=R%34,b=Ve.smoothstep(y,11,13)*(1-Ve.smoothstep(y,21,23)),T=Ve.smoothstep(y,21,23)*(1-Ve.smoothstep(y,32,34));for(const L of[m,x])L.position.z=6+Math.sin(R*.1)*9,L.rotation.y=R*.026,L.material.opacity=.08+.92*(1-b-T);S.visible=b>0,S.material.opacity=b,S.position.set(0,.9,-23),S.rotation.set(.14+R*.06,R*.19,R*.04),C.visible=T>0,C.material.opacity=T,C.position.set(0,0,-17+(y-21)*.83),C.rotation.z=.32}}return{mode:e,update(a){return n+=a,r(n),n%34<4?-1:Math.floor((n%34-2)/10)},dispose(){t.removeFromParent(),t.traverse(a=>{a.geometry?.dispose(),a.material?.map?.dispose(),a.material?.dispose()})}}}function Sx(){const i=new AudioContext,e=i.createGain(),t=i.createGain(),n=i.createDelay(2),r=i.createGain(),s=i.createBiquadFilter();t.gain.value=0,t.connect(i.destination),e.connect(t),n.delayTime.value=.63,s.frequency.value=1850,r.gain.value=.36,e.connect(n).connect(s).connect(r),r.connect(t),r.connect(n);function a(_,S,E,C,R,y="sine",b=_){const T=i.createOscillator(),L=i.createGain();T.type=y,T.frequency.setValueAtTime(_,S),T.frequency.exponentialRampToValueAtTime(b,S+C),L.gain.setValueAtTime(1e-5,S),L.gain.exponentialRampToValueAtTime(R,S+E),L.gain.exponentialRampToValueAtTime(1e-5,S+C),T.connect(L).connect(e),T.start(S),T.stop(S+C+.1)}const o=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],l=_=>110*2**(_/12);let c=0,f=0;function u(){if(!(i.state!=="running"||document.hidden))for(f<i.currentTime&&(f=i.currentTime+.03);f<i.currentTime+1.8;){const _=o[c%4];for(const[S,E]of _.entries())for(const C of[.997,1.003])a(l(E)*C,f,1.9+S*.23,19,.051/(1+S*.63));for(let S=0;S<4;S++){const E=_[2+(S*2+c)%3]+(S===1?12:0),C=f+[.13,2.52,4.2,6.72][S];a(l(E),C,.085,6,.036),a(l(E)*2.005,C,.033,2.2,.008)}f+=8.4,c++}}const d=i.createBuffer(1,i.sampleRate*3,i.sampleRate),h=d.getChannelData(0);for(let _=0;_<h.length;_++)h[_]=Math.random()*2-1;const v=i.createBufferSource(),m=i.createBiquadFilter(),x=i.createGain();v.buffer=d,v.loop=!0,x.gain.value=0,v.connect(m).connect(x).connect(t),v.start();const p=i.createOscillator(),M=i.createGain();p.frequency.value=54.9,M.gain.value=0,p.connect(M).connect(t),p.start(),i.onstatechange=u,setInterval(u,750);let g=-1;return{enable(_){_&&(i.resume().then(u),u()),t.gain.setTargetAtTime(_?.85:0,i.currentTime,.09)},update(_,S){const E=i.currentTime;E-g<.06||(g=E,x.gain.setTargetAtTime(.54*_,E,.18),m.frequency.setTargetAtTime(135+_*1210,E,.2),M.gain.setTargetAtTime(S*.12,E,.32))},cue(_){const S=i.currentTime+.01;if(_==="launch"&&a(72,S,.14,2.35,.15,"sine",303),_==="click"&&a(660,S,.009,.24,.043,"sine",875),_==="touchdown"&&a(125,S,.023,.88,.16,"sine",40),_==="ping")for(const[E,C]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])a(C,S+E,.013,.26,.094);if(_==="arrive")for(const[E,C]of[330,494,660].entries())a(C,S+E*.17,.058,2.3,.066)}}}const qi=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。沿着两排车辙回望，可以看到着陆器和放车坡道。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([i,e,t,n,r,s,a,o],l)=>({id:i,name:e,kind:t,lat:r,lon:s,year:n,relief:a,info:o,seed:362+l*31,china:i.startsWith("ce"),rover:l>=5,coords:Math.abs(r).toFixed(3)+"°"+(r<0?"S":"N")+"  "+Math.abs(s).toFixed(3)+"°"+(s<0?"W":"E")})),mt=Math.PI,pa=Ve.clamp,Ir=Ve.smoothstep;function Jl(i,e){i=pa(i,-90,90),e=pa(e,-180,180);const t=Math.imul(Math.round((i+90)*1e4),73856093)^Math.imul(Math.round((e+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:i,lon:e,seed:t,relief:1.4+(t>>>0)%310/100,coords:Math.abs(i).toFixed(3)+"°"+(i<0?"S":"N")+"  "+Math.abs(e).toFixed(3)+"°"+(e<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function Jd(i,e){const t=i.lat*mt/180,n=e.lat*mt/180,r=(e.lon-i.lon)*mt/180,s=Math.sin(r)*Math.cos(n),a=Math.cos(t)*Math.sin(n)-Math.sin(t)*Math.cos(n)*Math.cos(r),o=1737*Math.atan2(Math.hypot(a,s),Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(r)),l=(360+Math.atan2(s,a)*180/mt)%360,f=(wi.startsWith("zh")?["北","东北","东","东南","南","西南","西","西北"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round(l/45)%8];return{km:o,deg:l,text:o<.001?et("当前地点"):f+" "+Math.round(l)%360+"° · "+(o<1?Math.round(o*1e3)+" m":o.toFixed(1)+" km")}}const zt=12040377,An=1645602,fn=15591900,Bi=7502211;function bx(i,e){const{box:t,rod:n,ball:r,cyl:s,put:a,end:o}=Ai(),l=sn(256,256,p=>{p.fillStyle="#cd872a",p.fillRect(0,0,256,256);for(let M=0;M<3100;M++){const g=e()*256,_=e()*256,S=2+e()*28;p.fillStyle=e()<.5?"#ffea8366":"#5e210756",p.beginPath(),p.moveTo(g,_),p.lineTo(g+e()*S,_+e()*S),p.lineTo(g-S,_+3),p.fill()}});l.wrapS=l.wrapT=Zi,l.repeat.set(3,2);const c=new Kt({map:l,bumpMap:l,bumpScale:.055,metalness:.24,roughness:.49}),f=new Kt({map:sn(512,256,p=>{p.fillStyle="#bac1cb",p.fillRect(0,0,512,256);for(let M=0;M<512;M+=32)for(let g=0;g<256;g+=32)p.fillStyle=e()<.5?"#152855":"#243970",p.fillRect(M+1,g+1,31,31),p.fillStyle="#779ade",p.fillRect(M+16,g,1,32)}),roughness:.38,side:Yt}),u=new Lt({side:Yt,map:sn(384,240,p=>{p.fillStyle=i.china?"#eb2020":"#b42131",p.fillRect(0,0,384,240);function M(g,_,S,E=0){p.beginPath();for(let C=0;C<10;C++){const R=C*mt/5+E,y=C%2?S*.39:S;p.lineTo(g+Math.sin(R)*y,_-Math.cos(R)*y)}p.fill()}if(i.china){p.fillStyle="#ffe950",M(64,60,36);for(const[g,_]of[[128,24],[154,48],[154,84],[128,108]])M(g,_,12,Math.atan2(64-g,_-60))}else{p.fillStyle="white";for(let g=1;g<13;g+=2)p.fillRect(0,240*g/13,384,240/13);p.fillStyle="#18386c",p.fillRect(0,0,159,130),p.fillStyle="white";for(let g=0;g<9;g++)for(let _=0;_<6-g%2;_++)M(13+26*_+13*(g%2),7+14.4*g,5.6)}})});function d(p,M,g,_){n(zt,.022,[p,M-.77,g],[p,M,g]),a(new Jn(_,24,8,0,2*mt,0,1.25).scale(1,.43,1),fn,p,M,g,-2.36),r(Bi,_*.75,_*.08,_*.75,p,M+.09*_,g+.09*_,.79);for(let S=0;S<3;S++){const E=S*2*mt/3;n(An,.009,[p+_*.79*Math.cos(E),M+_*.6*Math.sin(E),g-_*.6*Math.sin(E)],[p,M+_*.64,g+_*.64])}r(c,.055,.05,.055,p,M+_*.64,g+_*.64)}const h=i.china,v=h?1.05:2.08,m=h?1.32:2.35;a(new gn(v,v,h?1.04:1.72,8),c,0,m,0,0,mt/8);for(const p of[-1,1])for(const M of[-1,1]){const g=p*v*1.5,_=M*v*1.5;s(c,h?.24:.46,.1,g,.068,_),s(Bi,h?.13:.31,.07,g,.15,_),n(zt,.068,[g,.18,_],[g*.42,m+.28,_*.42]),n(c,.105,[g*.8,m*.32,_*.8],[g*.5,m,_*.5]);for(const S of[0,1])n(An,.045,[g,.19,_],[S?0:g*.55,m*.68,S?_*.55:0]);t(An,.13,m*.67,.13,p*.65*v,m,M*.65*v)}if(a(new gn(.21*v,.43*v,m*.41,24),Bi,0,m*.49,0),h){t(zt,1.92,.12,1.92,0,1.89,0);for(const p of[-1,1]){t(An,1.56,.055,1.39,1.83*p,1.89,0,.25),t(f,1.49,.059,1.34,1.83*p,1.9,0,.25);for(const M of[-.55,.55])n(zt,.026,[.8*p,1.21,M],[2*p,1.83,M]);n(zt,.022,[.79*p,1.89,-.68],[.79*p,2.83,-.68]),t(zt,.28,.075,3.82,.44*p,.73,2.64,.395);for(let M=0;M<21;M++)t(Bi,.31,.05,.035,.44*p,1.48-M*.068,1.02+M*.164,.395)}t(fn,.53,.48,.68,-.44,2.13,0),d(.45,2.68,-.13,.44),t(u,.53,.32,.01,0,1.64,.975)}else{a(new gn(1.85,2.17,.26,8),An,0,3.26,0,0,mt/8),t(Bi,2.3,2.1,2.6,0,4.48,-.36),a(new gn(1.43,1.43,1.75,8),zt,0,4.64,.74,mt/2,0,mt/8);for(const g of[-1,1]){t(An,.99,1.53,1.75,1.37*g,4.46,-.69),r(g<0?c:zt,.53,.74,.69,1.54*g,4.8,.35),t(An,.8,.61,.14,g*.72,5.01,1.64,0,0,-g*.34),t(2046027,.61,.43,.15,g*.72,5.01,1.655,0,0,-g*.34),t(Bi,.62,.9,.66,g*.93,5.48,-.48);for(const _ of[-.95,.56])s(An,.11,.37,g*1.91,4.27,_);n(zt,.021,[g*.72,5.43,0],[g*.72,6.98,0]),n(fn,.025,[g*.52,6.83,0],[g*.92,6.83,0]),n(zt,.037,[g*.27,3.38,2.11],[g*.27,.28,3.58])}for(let g=0;g<6;g++)t(An,.033,1.57,.045,-1.36+g*.54,2.38,1.93),t(zt,.28,.114,.12,-.74+g*.296,5.56,1.42);for(const g of[-1,1]){for(let _=0;_<4;_++)t(zt,.024,.91,.04,g*(1.2+_*.11),4.41,.96);n(fn,.024,[g*.54,3.51,2.39],[g*.54,4.06,2.39]),n(fn,.024,[g*.54,4.06,2.39],[g*.54,4.28,1.61]),n(zt,.039,[g*.6,3.51,2.39],[g*.6,3.02,1.91])}t(An,1.01,1.14,.14,0,4.05,1.675),t(fn,.93,1.06,.14,0,4.05,1.68),t(u,.56,.32,.025,0,4.17,1.77),t(zt,1.34,.12,1.06,0,3.46,2.01);for(let g=0;g<10;g++)t(zt,.53,.044,.095,0,.43+g*.305,3.5-g*.145);d(-.75,6.35,-.48,.57);const p=new rn(1.52,.94,32,6),M=p.attributes.position;for(let g=0;g<M.count;g++)M.setZ(g,.067*Math.sin(14*M.getX(g)+M.getY(g)*3)+.04*Math.cos(M.getX(g)*8));a(p,u,5.49,1.91,3),s(zt,.022,2.48,4.72,1.24,3),t(zt,1.57,.025,.025,5.49,2.39,3),t(fn,.85,.08,.63,-3.8,.41,5,.7);for(let g=0;g<10;g++)for(let _=0;_<6;_++)t(11720427,.06,.04,.062,-4.16+.08*g,.61-.062*_,4.85+.074*_,.7);for(const g of[-1,1])n(zt,.026,[-3.8+g*.34,0,5.29],[-3.8+g*.34,.46,4.93])}if(i.id==="a12"){for(let g=0;g<3;g++){const _=g*mt*2/3,S=Math.cos(_),E=Math.sin(_);s(fn,.28,.09,8+S*1.9,.05,-7+E*1.9),n(fn,.05,[8+1.9*S,.1,-7+1.9*E],[8,1.48,-7]),n(fn,.038,[8+1.9*S,.1,-7+1.9*E],[8,.71,-7])}t(fn,1.05,.58,.92,8,1.04,-7),s(fn,.052,2.07,8,2.02,-7),d(8+.41,1.93,-7,.47),t(f,1.97,.08,1.06,8,3.04,-7,.75)}if(i.id==="a14"){for(const p of[-1,1])s(An,.26,.134,6.4+.48*p,.263,5,0,0,mt/2),s(zt,.17,.14,6.4+.48*p,.263,5,0,0,mt/2),n(zt,.022,[6.4+.41*p,.34,5],[6.4+.28*p,.89,6.28]);t(zt,.58,.04,.04,6.4,.89,6.28),t(fn,.94,.26,1.16,6.4,.52,5);for(let p=0;p<4;p++)s(Bi,.07,.72,6.08+p*.17,.91,4.57);t(c,.61,.34,.51,6.48,.79,5.11)}if(h||i.rover){const p=h?4:6.7,M=h?5.4:6.5,g=h?.58:.92,_=h?3:2;for(const S of[-1,1])for(let E=0;E<_;E++){const C=(E/(_-1)-.5)*(h?1.03:2.26),R=h?.165:.39;s(An,R,.19,p+g*S,R,M+C,0,0,mt/2),s(h?c:Bi,R*.65,.2,p+g*S,R,M+C,0,0,mt/2);for(let y=0;y<18;y++){const b=y*mt/9;t(zt,.205,.02,.024,p+g*S,R+R*Math.cos(b),M+C+R*Math.sin(b),b)}n(zt,.032,[p+g*S,R,M+C],[p,.48,M+C*.61])}if(t(c,g*1.58,.36,h?1.38:2.65,p,.5,M),h){for(const S of[-1,1])t(f,.71,.038,1.28,p+.86*S,.72,M,0,0,.12*S),t(An,.71,.025,1.29,p+.86*S,.687,M,0,0,.12*S);t(fn,.85,.055,1.29,p,.71,M),t(u,.39,.23,.01,p,.5,M+.695),s(zt,.038,.72,p,1.03,M+.38),t(fn,.4,.16,.18,p,1.41,M+.38);for(const S of[-1,1])s(An,.064,.11,p+S*.116,1.41,M+.51,mt/2);d(p-.2,1.12,M-.37,.24)}else{for(const S of[-1,1])t(fn,.55,.64,.1,p+S*.39,1,M-.34,-.21);d(p+.58,1.71,M+.9,.42),s(Bi,.023,2,p-.62,1.37,M+.94)}}const x=o();for(const p of x.children)p.castShadow=p.receiveShadow=!0;return x}function Ex(i){const e=Ai();if(!i.china)for(let t=0;t<39;t++){const n=t/38,r=n<.47?n*10:4.7+(n-.47)*5,s=3.84+Math.sin(n*mt)*1.65+(t%2?.11:-.11)+Math.max(n-.48,0)*11,a=n<.47?-.33:-1.12;for(let o=0;o<9;o++)e.box(4802372,.023,.006,.119,r+(o-4)*.032*Math.cos(a),.006,s-(o-4)*.032*Math.sin(a),0,a)}if(i.rover||i.china){const t=i.china?4:6.7,n=i.china?5.4:6.5;for(let r=0;r<104;r++){const s=r/104,a=s*mt,o=t*.5;for(const l of[-1,1]){const c=o+l*(i.china?.58:.92);e.box(5460562,.185,.007,.038,o-c*Math.cos(a),.008,n-1+c*Math.sin(a),0,a)}}}return e.end()}function Tx(i,e,t){const n=Array.from({length:37},()=>{const m=t()*mt*2,x=2+t()**2*28,p=22+x+t()*114;return[p*Math.sin(m),p*Math.cos(m),x]});if(e.custom){n.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let m=0;m<22;m++){const x=t()*2*mt,p=1.9+5*t(),M=13+p+t()*47;n.push([Math.sin(x)*M,Math.cos(x)*M,p])}}function r(m,x){const p=Math.hypot(m,x);if(!e.custom&&p<14)return 0;let M=.28*Math.sin(m*.43+x*.16)*Math.sin(x*.25)+.082*Math.sin(m*1.18-x*1.31);M+=e.relief*.47*Math.sin(m*.082)*Math.cos(x*.046);for(const[E,C,R]of n){const y=((m-E)**2+(x-C)**2)/(R*R);y<2.25&&(M+=R*(.075*Math.exp(-12*(y-1)**2)-.24*(1-Ir(y,0,1))))}const g=Math.atan2(m,x),_=e.seed,S=1.7+.58*Math.sin(7*g+_)+.32*Math.cos(g*21)+.13*Math.cos(g*49+_)+.06*Math.cos(133*g);return M*(e.custom?Ir(p,2,6):Ir(p,14,32))+e.relief*S*3.7*Ir(p,75+17*Math.sin(8*g),212+16*Math.sin(19*g))}const s=new rn(520,520,244,244).rotateX(-mt/2),a=s.attributes.position,o=[];for(let m=0;m<a.count;m++){const x=a.getX(m),p=a.getZ(m),M=r(x,p);a.setY(m,M),s.attributes.uv.setXY(m,x/8,p/8);const g=(e.id==="a16"?1:.82)*(.89+.14*t()+.08*Math.sin(.43*x)*Math.cos(.25*p));o.push(g,g*.968,g*.95)}s.setAttribute("color",new $e(o,3)),s.computeVertexNormals();const l=sn(768,768,(m,x,p)=>{const M=m.createImageData(x,p);for(let g=0;g<M.data.length;g+=4){const _=132+68*t()+31*t();M.data.set([_,_,_,255],g)}m.putImageData(M,0,0);for(let g=0;g<14e3;g++){const _=t()*x,S=t()*p,E=.4+t()**8*5;m.fillStyle="#25252859",m.beginPath(),m.ellipse(_+E*.61,S,E*1.24,E*.68,-.3,0,2*mt),m.fill(),m.fillStyle="#e3dfda6b",m.beginPath(),m.arc(_,S,E*.71,0,2*mt),m.fill()}});l.wrapT=l.wrapS=Zi;const c=new Kt({vertexColors:!0,map:l,bumpMap:l,bumpScale:.026,roughness:1});if(e.id==="a17"){const m=new Dt(new Na(1.2,29),new Kt({map:l,color:11626561}));m.rotation.x=-mt/2,m.position.set(-5.6,.003,2.7),m.scale.y=.57,m.receiveShadow=!0,i.add(m)}const f=new Dt(s,c);f.receiveShadow=!0,i.add(f);const u=new Wl(1,1),d=new xr(u,new Kt({roughness:1,flatShading:!0}),3400),h=new Ut,v=new Je;for(let m=0;m<d.count;m++){const x=t()*mt*2,p=1+t()**2*103,M=Math.cos(x)*p,g=Math.sin(x)*p,_=.018+t()**7*(p<11?.14:p<21?.42:1.56);h.position.set(M,r(M,g)-_*.18,g),h.scale.set(_*(1+t()*.88),_*.77,_),h.rotation.set(t(),t()*6,t()*.7),h.updateMatrix(),d.setMatrixAt(m,h.matrix),d.setColorAt(m,v.setScalar(.082+t()*.27))}return d.castShadow=d.receiveShadow=!0,i.add(d),r}function wx(i,e,t,n){let r=t.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=new kt;i.add(a);const o=Tx(a,t,s);t.custom||a.add(bx(t,s),Ex(t));const l=new bl(16774631,3.48);l.position.set(-33,17,13),l.castShadow=!0;const c=l.shadow;c.mapSize.setScalar(n?1024:2048),Object.assign(c.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),c.camera.updateProjectionMatrix(),c.bias=-15e-5,c.normalBias=.023,c.autoUpdate=!1,c.needsUpdate=!0,e.shadowMap.enabled=!0,a.add(l,l.target,new ku(10859222,12893618,.39));const f=new kt;i.add(f);const u=[];for(let E=0;E<3e3;E++)u.push(...$().setFromSphericalCoords(2700,Math.acos(s()),s()*mt*2));const d=new Rt;d.setAttribute("position",new $e(u,3)),f.add(new Hl(d,new Ia({color:8489121,size:1.1,sizeAttenuation:!1})));const h=Math.asin(Math.cos(t.lat*mt/180)*Math.cos(t.lon*mt/180));let v;if(h>0){const E=new Ou().load("./maps/2k_earth_daymap.jpg");E.colorSpace=dn,v=new Dt(new Jn(28,48,32),new Kt({map:E,emissiveMap:E,emissive:7638718})),v.position.set(.35*Math.cos(h),Math.sin(h),-.94*Math.cos(h)).setLength(1580),v.rotation.set(.46,-.74,-.3),f.add(v)}const m=$(),x=$(),p=t.custom?0:t.china?10.9:t.rover?17:14,M={site:t,location:t,altitude:0,speed:0,descent:0,eye:m,reset:g,update:_,dispose:S};M.earthrise=E=>{if(!v)return;const C=-.04+.32*Ir(E,0,9);v.position.set(-.24,Math.sin(C),-Math.cos(C)).setLength(1580),v.scale.setScalar(1.52)};function g(){v&&(v.scale.setScalar(1),v.position.set(.35*Math.cos(h),Math.sin(h),-.94*Math.cos(h)).setLength(1580)),M.descent=4,m.set(t.custom?0:t.china?1.8:t.rover?2.93:1.74,8,p+14),_(0,$(),1)}function _(E,C,R){if(x.copy(m),C.lengthSq()&&(M.descent=0),M.descent){M.descent=Math.max(0,M.descent-E);const G=Ir(M.descent,0,4);m.z=p+14*G,m.y=1.64+(t.custom?22:6.36)*G}else{if(M.guided&&C.lengthSq()===0){const W=Ir(M.guided,4,10);m.z=p-(t.china?2.25:5.7)*W,m.x=t.china?1.8+1.06*W:1.74-1.96*W}m.addScaledVector(C,E*pa(R*1.9,.06,18)/Math.max(1,C.length()));const G=Math.hypot(m.x,m.z);G>108&&(m.x*=108/G,m.z*=108/G);const V=t.china?1.46:2.41;if(!t.custom&&m.y<(t.china?3.2:6.6)&&Math.hypot(m.x,m.z)<V){const W=Math.atan2(m.z,m.x);m.x=Math.cos(W)*V,m.z=Math.sin(W)*V}m.y=pa(m.y,o(m.x,m.z)+1.64,52)}const y=t.lat*mt/180,b=Math.hypot(m.x,m.z-p)/1737e3,T=Math.atan2(m.x,p-m.z),L=Math.asin(pa(Math.sin(y)*Math.cos(b)+Math.cos(y)*Math.sin(b)*Math.cos(T),-1,1)),z=t.lon+Math.atan2(Math.sin(T)*Math.sin(b)*Math.cos(y),Math.cos(b)-Math.sin(y)*Math.sin(L))*180/mt;M.location={lat:L*180/mt,lon:(z+540)%360-180},M.altitude=m.y-o(m.x,m.z),M.speed=E?x.distanceTo(m)/E/1e3:0,a.position.copy(m).negate(),a.updateMatrixWorld(),c.updateMatrices(l)}function S(){const E=new Set;for(const C of[a,f])C.removeFromParent(),C.traverse(R=>{R.geometry?.dispose(),R.material&&E.add(R.material)});for(const C of E)C.map?.dispose(),C.dispose();c.dispose(),e.shadowMap.enabled=!1}return g(),M}const cn={rate:1,time:0};let zc=1;const Rn={get value(){return cn.rate||zc},get label(){return Number(this.value.toPrecision(4))+"×"},get fraction(){return(Math.log10(this.value)+2)/4},set(i){cn.rate=zc=10**(Math.max(0,Math.min(1,i))*4-2)},nudge(i){this.set(this.fraction+i/400)},pause(){cn.rate=cn.rate?0:zc}},Ea=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],af=$(0,1,0),Zd=[];function Zl(i,e,t){for(const[n,r]of i.entries()){const s=ne[r],a=ne[e].p,o=s.p.clone().sub(a);s.orbit={center:a,offset:o,angle:0,omega:2*Math.PI/t[n]},Zd.push(s)}}Zl(Ea,"sun",[45,67,98,130,178,242,311,402]);Zl(["station","moon"],"earth",[1/0,32]);Zl(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);Zl(["titan"],"saturn",[65]);const Kd=["alpha","beta","proxima"].map(i=>ne[i]),$d=Kd.reduce((i,e)=>i.add(e.p),$()).divideScalar(3),Ax=ne.tris.p.clone().sub($d),Rx=ne.tri.p.clone().sub(ne.tris.p),Ks=[$(-.88,.24,-.15),$(.76,-.35,.29),$(.21,.61,-.06)],_o=[$(-.12,-.62,.04),$(.43,.43,-.11),$(-.82,.32,.14)],of=[1,.81,.48],yo=$();function Qd(i){const e=Math.ceil(i*49),t=i*.83/(e||1);for(let n=0;n<e;n++){for(let r=0;r<3;r++){_o[r].addScaledVector(Ks[r],-.32*t);for(let s=0;s<r;s++){yo.subVectors(Ks[s],Ks[r]);const a=t*.61/(.087+yo.lengthSq())**1.5;_o[r].addScaledVector(yo,a*of[s]),_o[s].addScaledVector(yo,-a*of[r])}}for(let r=0;r<3;r++)Ks[r].addScaledVector(_o[r],t)}for(let n=0;n<3;n++){const r=Ks[n],s=[136e5,129e5,46e5][n];Kd[n].p.set(.52*Math.tanh(r.x),.369+.178*Math.tanh(r.y),-1+.13*Math.tanh(r.z)).multiplyScalar(s).add(ne.tris.p)}}Qd(0);function Cx(i){const e=cn.time+=i*cn.rate;for(const t of Zd){const n=t.orbit;n.angle=e*n.omega,t.p.copy(n.offset).applyAxisAngle(af,n.angle).add(n.center)}ne.tris.p.copy(Ax).multiplyScalar(.93+.07*Math.cos(e*.05)).applyAxisAngle(af,e*.008).add($d),ne.tri.p.copy(ne.tris.p).add(Rx),Qd(i*cn.rate)}const Ps=new En().setFromEuler(new Bn(.4,-.51,.3,"ZYX")),Tl=$(0,0,1).applyQuaternion(Ps),jr={landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>$(0,0,ne.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>$(0,0,ne.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>$(0,0,ne.earth.r*1.36)],aurora:["极地极光","earth",()=>$(0,0,ne.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>Tl.clone().multiplyScalar(.003)],system:["俯瞰太阳系","sun",()=>$(0,7.5,3.6).multiplyScalar(mn)],earthMoon:["地月公转","earth",()=>$(0,89500,24e3)],rings:["穿入土星环","saturn",()=>$(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*ne.saturn.r).applyAxisAngle($(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>$(-.21,.046,.085).multiplyScalar(ne.heic0506a.r)],outside:["从轨道看","tris"],suns:["三日共舞","tris",()=>$(0,0,ne.tris.r*9.5)],pale:["回望暗淡蓝点","voyager",()=>$(0,0,.008)],rise:["月面地出","moon",()=>$(0,0,ne.moon.r*1.008)],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>$(0,0,ne.hole.r*5.1)],disk:["俯瞰吸积盘","hole",()=>$(0,4.3,6.3).multiplyScalar(ne.hole.r)],home:["返回舱外","station"]};for(const i of qi)jr[i.id]=[i.name,"moon",()=>$(0,0,ne.moon.r*1.008)];for(const i of["sun","earth","moon","saturn","jupiter","tris"])jr[i]=["近看"+ne[i].name,i,()=>$(0,0,ne[i].r*1.055)];function ia(i,e=t=>t.d){const t=(s,a,o)=>{const l=Math.max(0,Math.min(1,(s-a)/(o-a)));return 1-l*l*(3-2*l)};if(i===ne.earth||i===ne.moon){const s=i===ne.earth,a=s?ne.moon:ne.earth;return 1-(s?.922:.72)*t(e(a),a.r*3.2,a.r*3.2+12500)}if(i!==ne.sun)return 1;let n=0,r=1;for(const s of Ea){const a=ne[s],o=t(e(a),Math.max(76e3,a.r*6),Math.max(76e4,a.r*18));o>n&&(n=o,r=Math.min(1,.015*Math.sqrt(mn*e(i))/i.r))}return 1-(1-r)*n}const ep=[["station","天宫出舱","欢迎登上星际航班。","从地球的蓝色边缘出发。前方亮着青色灯环的地方是天和舱门。"],["station","天和核心舱","穿过对接口，我们要进入航天员的家。","左侧是植物培养架，右侧是软管接头。穿过圆形舱门就是生活区。","cabin",9],["moon","月海与地球","跨过地月之间的黑暗，下一站是月球轨道。","深色的月海是凝固的熔岩平原。找找月球旁那颗蓝色的地球。"],["moon","静海 · 阿波罗 11 号","我们将降落在静海。1969 年，人类在这里第一次踏上月球。","沿金色登月舱的舷梯向下看，第一批靴印就留在这一带。","a11",13],["moon","雨海 · 玉兔号","飞越月海，前往嫦娥三号的着陆点。","沿两排车辙找找玉兔号。它从嫦娥三号的坡道驶上月面。","ce3",13],["moon","回望 · 月面地出","留在雨海，望向远处的山脊。","想象地球从山后升起。这是艺术演示，雨海的地球通常悬在高处。","rise",11],["sun","太阳活动区","朝太阳靠近。明亮的光球上，有些地方比周围暗。","黑子比周围冷。看太阳边缘，炽热的气体沿磁场拱起又落下。","activeSun",10],["sun","俯瞰太阳系","我们正在离开黄道面，把太阳系收入眼底。","沿轨道由内向外看。绕着地球转的小圆环是月球的轨道。","system"],["mercury","水星","从最靠近太阳的行星开始。","陨石撞击留下的环形山，在水星稀薄的大气下保存了很久。"],["venus","金星","前方的金色世界有一层厚厚的云。","我们看到的是云顶。金星的自转方向与地球相反。"],["earth","地球","离开金星，回到我们最熟悉的蓝色星球。","看白云下的海洋。等我们追上旅行者，整颗地球会缩成一个光点。"],["mars","火星峡谷","下一站是火星。红色的尘埃下藏着一道巨大的伤痕。","赤道附近的水手峡谷横跨数千公里。"],["belt","小行星带","穿过火星与木星之间的岩石群。","这些碎块来自太阳系形成的早期。这里为游览放大了岩石的密度。"],["jupiter","木星风暴","前方的气态巨行星能装下一千多个地球。","云带间的红色漩涡是一场持续了数百年的巨大风暴。"],["saturn","土星环缝","远看像一整张唱片的土星环，其实有无数条细环。","注意环上那条深色弧线，它叫卡西尼环缝。"],["saturn","穿越冰环","现在降低高度，看看光环由什么组成。","近处的冰岩和远处的细粒以不同速度掠过。","rings"],["uranus","天王星","接下来是一颗几乎躺着自转的冰巨星。","沿细环观察它倾斜的自转轴。天王星的一个季节长达二十多年。"],["neptune","海王星","现在抵达八大行星中最外侧的一颗。","蓝色云层之下是剧烈的大气运动，风速可超过音速。"],["pluto","冥王星","越过海王星，进入柯伊伯带。","在这颗矮行星上找找心形的汤博区，左半边是广阔的氮冰平原。"],["voyager","旅行者 1 号","加速追赶一艘在 1977 年离开地球的飞船。","我们已与旅行者并肩飞行。它的高增益天线仍朝向遥远的家园。"],["voyager","金唱片","随船出发的还有地球上的声音、音乐和问候。","唱片封套上刻着播放说明。谁会是下一位听众？",!0],["voyager","回望 · 暗淡蓝点","让我们调出旅行者 1 号在 1990 年拍下的照片。","光束里那个不到一个像素的蓝点，就是地球。我们都曾在那里。","pale",13],["tris","三颗太阳","进入虚构的三体世界。先停在远处，看看三颗恒星如何相互牵引。","它们交替靠近、分离。试着追踪其中一颗，猜猜它下一次转向。","suns",15],["tris","三体星","向下靠近三体星，寻找极地上空的实验场。","光网沿山脊延伸，观测者正在同步磁环。"],["tri","智子实验场","前方是质子展开实验。请留意中央的发光球。","抬头看，光网正在越过天顶，包裹整颗三体星。","lab",13],["milky","寻找太阳","回望银河系。刚刚启程的地方，已经小到只剩一个光点。","金色信标指向猎户臂上的太阳。下一站就在银河系的明亮中心。"],["hole","银心黑洞","我们正驶向人马座 A*。留意星光如何绕过中央的阴影。","吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。",!1,10],["m31","仙女座星系","从仙女座出发的光，要走约两百五十万年才能到达地球。","穿过明亮的蓝色星环，我们已来到银河系之外。"],["heic0506a","涡状星系","下一站是一对相互牵引的星系。","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","深入旋臂","现在穿进旋臂，蓝色区域聚集着年轻的恒星。","向身后看，星团已将我们包围。","arm"],["opo0328a","草帽星系","接下来，从侧面接近一个星系。","那条狭长的尘埃带遮住了部分星光，勾勒出草帽的轮廓。"],["horizon","宇宙的尽头","我们能看到的最远处，会是宇宙的边缘吗？","光来得及抵达的范围是观测边界。接下来是三种空间形态的猜想。",!1,34]],Bt=ep.map(([i,,,e,t=!1,n=7],r)=>[i,yf(r,e),t,n]),Xr=ep.map(([,i,e])=>[et(i),wi.startsWith("zh")?et(e):et("下一站 · ")+et(i)]);function tp(i){return i>It?Number((i/It).toPrecision(3))+" 光年/s":i>ba?Number((i/ba).toPrecision(3)).toLocaleString("en-US")+" c":i<1?(i*1e3).toFixed(1)+" m/s":Yn(i)+"/s"}const $s=$(),Px=new En;function np(i,e){return $s.copy(i).normalize().applyQuaternion(Px.copy(e).invert()),{angle:Math.atan2($s.x,$s.y),behind:$s.z>0,aligned:$s.z<-.988}}function ip(i){return i.route?i.route.p<.5?"加速":"减速":i.speed?"推进":"悬停"}function Lx(i){const e=sn(1024,232,()=>{});e.generateMipmaps=!1,e.minFilter=bn;const t=e.image.getContext("2d"),n=new kt;i.add(n);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new Dt(new rn(1.12,.254),new Lt({...r,map:e}));s.position.set(0,-.62,-1.62),s.rotation.x=-.365,s.renderOrder=8090;const a=new Dt(new Gl(.023,.07,4),new Lt({...r,color:16761451}));a.renderOrder=8091,n.add(s,a);let o="",l=0;return function(f,u,d,h,v,m,x,p){if(n.visible=u.active&&!u.menu&&(v>=0||!!p||u.source!=="controller"&&!!d.route),!n.visible)return;n.position.copy(u.head),n.quaternion.copy(u.orientation);const{angle:M,behind:g,aligned:_}=np(h.delta,u.orientation),E=h.id==="voyager"&&v>=0&&Bt[v][2]===!0?Ve.clamp(-h.delta.z*1e3-1.119+u.head.z,.48,1.62):1.62;if(s.position.set(0,-.62,-1.62).multiplyScalar(E/1.62),s.scale.setScalar((v>=0?1.22:1)*E/1.62),a.visible=!_&&v<0&&!p,a.rotation.z=-M,a.position.set(.53*Math.sin(M),.37*Math.cos(M),-1.35),f<l)return;l=f+.16;const C=(Math.round(Math.atan2(u.look.x,-u.look.z)*180/Math.PI)+360)%360,R=p?"星际漫游  ·  旅程已中断":v>=0?"星际漫游   "+String(v+1).padStart(2,"0")+" / "+Bt.length+"     "+Xr[v][0]+"   ·   "+(m?"已暂停":d.route?"前往途中":"到站观景"):h.name+(g?" · 身后":"")+"    "+C+"°   "+(m?"暂停":ip(d))+"  "+tp(m?0:d.speed),y=p||(v>=0?m?u.source==="controller"?"在控制面选择继续或换站，推进即可自由飞行":"翻掌打开控制面，选择继续或自由飞行":x:d.route?"距目标 "+Yn(h.d):u.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"抬右手指向飞行  ·  左捏选取  ·  翻掌导航"),b=et(R),T=x===y?y:et(y),L=b+T;if(L===o)return;o=L,t.clearRect(0,0,1024,232),t.font="500 46px system-ui";const z=t.measureText(T).width>944,G=z?0:28;if(t.fillStyle="#03142358",t.beginPath(),t.roundRect(0,G,1024,232-2*G,32),t.fill(),t.shadowBlur=6,t.shadowColor="#000",t.shadowOffsetY=2,t.textAlign="center",t.fillStyle="#9fffe7",t.font="600 39px system-ui",t.fillText(b,512,G+56,954),t.fillStyle="#f5fbff",t.font="500 46px system-ui",z){let V=Math.ceil(T.length/2);for(let W=V-3;W<=V+3;W++)if("。！？，、 ".includes(T[W])){V=W+1;break}"。！？，、".includes(T[V])&&V++,t.fillText(T.slice(0,V),512,127,952),t.fillText(T.slice(V),512,188,952)}else t.fillText(T,512,155,952);t.shadowBlur=0,t.shadowOffsetY=0,e.needsUpdate=!0}}function Dx(i){const e=2*Math.min(i,1-i);return e<=0?0:.5*Math.exp(2-2/e)}const ys=i=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(i.kind),Ux=Tl.clone().multiplyScalar(.00902),Oc=Ps.clone().invert();function lf(i,e,t,n,r){const s=e.x*e.x+e.y*e.y,a=i.x*e.x+i.y*e.y,o=i.x*i.x+i.y*i.y-t*t,l=a*a-s*o;if(l<0||s<1e-12&&o>0)return 1/0;let c=s<1e-12?-1/0:(-a-Math.sqrt(l))/s,f=s<1e-12?1/0:(-a+Math.sqrt(l))/s;if(Math.abs(e.z)<1e-9){if(i.z<n||i.z>r)return 1/0}else{const u=(n-i.z)/e.z,d=(r-i.z)/e.z;c=Math.max(c,Math.min(u,d)),f=Math.min(f,Math.max(u,d))}return c>=0&&c<=f?Math.max(0,c-5e-5):1/0}const Ix=ne.voyager.p.clone().sub(ne.sun.p).setLength(17);class Nx{stationLocal=$();anchor=ne.station;offset=$(0,0,this.anchor.r*this.anchor.view);heading=$(0,0,-1);speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}tick(e){ne.voyager.p.addScaledVector(Ix,e),this.route||Cx(e),this.locate()}locate(){let e=1/0;for(const n of Ht){n.delta.subVectors(n.p,this.anchor.p).sub(this.offset),n.d=n.delta.length();let r=ys(n)?n.d-n.r:n.d;n.id==="milky"&&n.d<n.r*.75||r<e&&(e=r,this.nearest=n)}const t=this.stationLocal.copy(ne.station.delta).negate().applyQuaternion(Oc);if(this.cabin=t.z<.00902&&t.z>-.0118&&Math.hypot(t.x,t.y)<(t.z>.00568?86e-5:.0015),this.nearest.section===4&&this.nearest!==ne.hole&&(e=Math.max(e,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,e*.26)*this.throttle,this.nearest===ne.saturn){const n=ne.saturn,r=Math.abs(n.delta.x*-.188+n.delta.y*.927+n.delta.z*.325)/n.r,s=Math.hypot(n.delta.x,n.delta.y,n.delta.z)/n.r;s>1.14&&s<2.39&&(this.stepSpeed*=.061+.939*Ve.smoothstep(r,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(e,t=!1){const n=t?.custom?$(0,0,e.r*1.008):jr[t]?.[2]?.()??(t===!0?$(0,5e-5,.00169):$(0,0,e.r*e.view)),r=e.id==="moon"&&!t?e.orbit.angle:0;if(r&&n.applyAxisAngle($(0,1,0),r),t==="undock"||t==="cabin"&&e.d<.15){const y=t==="undock";y&&n.copy(Tl).multiplyScalar(.022);const b=this.stationLocal.clone(),T=b.distanceTo($(0,0,y?.022:.003));this.route={target:e,detail:t,end:n,from:b,dock:!0,yaw:Math.atan2(n.x,n.z),p:0,duration:Ve.clamp(T*92+2.5,3,7),length:T};return}const s=e.d,a=y=>ys(y)||y===ne.station&&e===y&&s>.026&&t!=="cabin",o=Math.max(s,n.length()),l=Math.min(o,Math.max(5e-4,this.nearest.d*.19)),c=e.delta.clone().add(n),f=c.clone().multiplyScalar(.5),u=$(),d=(y,b)=>{const T=y.clone().normalize(),L=y.length();for(const z of Ht){if(!a(z))continue;const G=b?$().subVectors(z.p,e.p).sub(n):z.delta.clone(),V=z.r*(z.id==="haumea"?1.4:1.002);if(G.addScaledVector(T,-Ve.clamp(G.dot(T),0,L)).length()<V*.999999)return!1}return!0},h=c.clone().normalize(),v=$().crossVectors(h,Math.abs(h.y)<.9?$(0,1,0):$(1,0,0)).normalize();for(let y=0;y<256&&(u.subVectors(f,c),!(d(f,!1)&&d(u,!0)));y++){const b=o*.035*1.77**Math.floor(y/32);f.copy(c).multiplyScalar(.5).addScaledVector(v.clone().applyAxisAngle(h,y*2.4),b)}u.subVectors(f,c);const m=f.length(),x=u.length(),p=f.normalize(),M=u.normalize().negate();let g=Math.min(m,x)*.91;for(const y of Ht)if(a(y)){const b=y.delta.clone().addScaledVector(p,-m).length()-y.r*(y.id==="haumea"?1.4:1.002);g=Math.min(g,Math.max(0,b*.97))}const _=[0];for(let y=0;y<80;y++){const b=(y+.5)/80;_.push(_[y]+2*g/80*$().lerpVectors(p,M,b).length())}const S=m-g,E=x-g,C=S+_[80]+E,R=Math.log10(1+C/Math.min(l,n.length()));this.route={detail:t,yaw:r,target:e,end:n,origin:this.anchor,from:this.offset.clone(),u:p,v:M,arc:_,cut:g,first:S,last:E,length:C,duration:Ve.clamp(3.1+R*.36,3.1,10.5),p:0}}cruise(e){const t=this.route;t.p=Math.min(1,t.p+e/t.duration);const n=Dx(t.p),r=(t.p<.5?n:1-n)*t.length,s=(t.p>=.5?n:1-n)*t.length;if(t.dock){this.anchor=t.target;const o=Ve.smoothstep(t.p,0,1),l=t.detail==="undock",c=Ve.smoothstep(t.p,0,l?.32:.52),f=Math.hypot(t.from.x,t.from.y)>65e-5&&!l,u=Ve.lerp(t.from.z,l?.022:.003,o),d=f?Ve.lerp(Ve.lerp(t.from.z,Math.min(.013,t.from.z),c),.003,Ve.smoothstep(t.p,.52,1)):u;this.offset.set(t.from.x*(1-c),t.from.y*(1-c),d).applyQuaternion(Ps),this.heading.copy(Tl).multiplyScalar(l?1:-1)}else if(s<=t.last||t.p===1)this.anchor=t.target,this.offset.copy(t.end).addScaledVector(t.v,-s),this.heading.copy(t.v);else if(this.anchor=t.origin,this.offset.copy(t.from).addScaledVector(t.u,Math.min(r,t.first)),this.heading.copy(t.u),r>t.first){const o=r-t.first;let l=0;for(;l<79&&t.arc[l+1]<o;)l++;const c=(l+(o-t.arc[l])/(t.arc[l+1]-t.arc[l]||1))/80;this.offset.addScaledVector(t.u,t.cut*c*(2-c)).addScaledVector(t.v,t.cut*c*c),this.heading.lerp(t.v,c).normalize()}const a=2*Math.min(t.p,1-t.p);if(this.speed=a>0?4*n*t.length/(t.duration*a*a):0,this.locate(),t.p===1)return this.route=null,this.speed=0,t.target}move(e,t,n){if(e.lengthSq()===0){this.speed=0;return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const r=this.stepSpeed*(n?12:1)*Math.min(1,e.length()),s=e.normalize();this.heading.copy(s);let a=Math.min(r*t,It*2e7);for(const o of Ht){if(!ys(o))continue;const l=o.delta.dot(s);if(l<=0)continue;const c=o.r*(o.id==="hole"?1.18:o.id==="haumea"?1.4:1.002),f=o.delta.lengthSq()-l*l;f<c*c&&(a=Math.min(a,Math.max(0,l-Math.sqrt(c*c-f))))}if(!this.cabin&&this.anchor===ne.station){const o=Ux.clone().sub(this.offset),l=o.dot(s);if(l>0&&this.stationLocal.z>.00902&&o.addScaledVector(s,-Math.min(a,l)).length()<75e-5)return this.offset.addScaledVector(s,Math.min(a,Math.max(0,l-75e-5))),this.speed=0,this.locate(),"board";const c=s.clone().applyQuaternion(Oc);a=Math.min(a,lf(this.stationLocal,c,.0022,-.0137,.0058),lf(this.stationLocal,c,.00118,.0057,.00902))}if(this.offset.addScaledVector(s,a),this.cabin&&this.anchor===ne.station){this.offset.applyQuaternion(Oc),this.offset.x=Ve.clamp(this.offset.x,-735e-6,735e-6),this.offset.y=Ve.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z);const o=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568)),c=(this.offset.z>.0054?62e-5:75e-5+6e-4*Ve.smoothstep(o,24e-5,95e-5))/Math.hypot(this.offset.x,this.offset.y);c<1&&(this.offset.x*=c,this.offset.y*=c),this.offset.applyQuaternion(Ps)}this.speed=a/(t||1),this.locate()}}const Fx=Math.sqrt(27)/2;function zx(i=768,e=512){const t=new Uint16Array(i*e*4),n=pd.toHalfFloat,r=4*Math.PI/(e-1),s=r/4;for(let o=0;o<i;o++){const l=2*o/(i-1)-1,c=Fx*Math.exp(4*l*Math.abs(l));let f=0,u=1,d=4*Math.PI,h=0,v=0;for(let m=0;m<e;m++){const x=m*r;if(t[(m*i+o)*4]=n(f),!(x>=d))for(let p=0;p<4;p++){const M=1.5*f*f/c-f,g=f+s*u/2,_=u+s*M/2,S=1.5*g*g/c-g,E=f+s*_/2,C=u+s*S/2,R=1.5*E*E/c-E,y=f+s*C,b=u+s*R,T=1.5*y*y/c-y,L=f;f+=s*(u+2*_+2*C+b)/6,u+=s*(M+2*S+2*R+T)/6;const z=Math.atan2(f*Math.sqrt(Math.max(0,1-f/c)),u);for(;v<e&&v*Math.PI/2/(e-1)<=z;){const G=(v*Math.PI/2/(e-1)-h)/Math.max(1e-10,z-h);t[(v*i+o)*4+1]=n(x+s*(p+G)),v++}if(h=z,f<0||f>c){f=f<0?0:c,d=x+s*(p+(f-L)/Math.max(1e-10,Math.abs(u*s))*Math.sign(u));break}}}for(let m=0;m<e;m++)t[(m*i+o)*4+2]=n(d)}const a=new Ua(t,i,e,zn,qr);return a.minFilter=a.magFilter=bn,a.needsUpdate=!0,a}const Ox=`
  uniform sampler2D paths,sky,noise;
  uniform vec3 origin;
  uniform float unit;
  const float pi=3.141592654;
  const float critical=2.598076211;
  vec3 lookup(float x,float y){
    vec2 size=vec2(textureSize(paths,0));
    return textureLod(paths,(vec2(x,y)*(size-1.)+.5)/size,0.).rgb;
  }
  vec3 background(vec3 dir){
    vec3 ray=vec3(-dir.z,.84*dir.x+.543*dir.y,.543*dir.x-.84*dir.y);
    ray.xy=mat2(.969,.247,-.247,.969)*ray.xy;
    ray.xz=mat2(.916,.401,-.401,.916)*ray.xz;
    vec2 uv=vec2(.5+atan(ray.z,ray.x)/(2.*pi),.5+asin(clamp(ray.y,-1.,1.))/pi);
    vec3 stars=textureLod(sky,uv,0.).rgb;
    float fog=exp(-abs(ray.y)*11.);
    return stars*(3.+fog*55.)*vec3(.9,.91,1.)+.002*fog;
  }
  vec3 ring(vec3 point,float r,float beam,float lod){
    float phase=time*.54/pow(max(.7,r*.55),1.5);
    float a=atan(point.z,point.x);
    vec2 uv=vec2(a/(2.*pi)-phase*.16,r*.084);
    float cloud=textureLod(noise,uv,lod+1.).g;
    float strands=textureLod(noise,vec2(uv.x*2.,r*.64+cloud*.044),lod).r;
    float grain=textureLod(noise,vec2(uv.x*6.,r*1.75+.06*strands),lod).g;
    float phaseR=r*83.+7.*cloud+sin(a*3.-phase)*2.6+1.3*strands;
    float detail=1.-smoothstep(.2,2.5,lod);
    float stream=.86+.25*detail*sin(phaseR)+.15*detail*cos(phaseR*2.32);
    float inner=smoothstep(1.21,1.47,r);
    float veins=textureLod(noise,vec2(uv.x*4.,r*.184+cloud*.083),lod).g;
    stream*=.34+2.1*veins+detail*.44*grain;
    float outer=1.-smoothstep(2.72,4.85,r);
    float hot=pow(2.34/max(1.54,r),1.53);
    float flux=inner*outer*hot*beam*stream*(.28+1.85*cloud+.56*strands+1.1*grain);
    vec3 color=mix(vec3(1.,.43,.18),vec3(1.,.90,.75),smoothstep(.05,1.45,flux));
    return color*flux*1.88;
  }
  void paintSurface(){
    // Each fragment launches a ray from its actual eye position. The world disk
    // has a fixed normal, even when flying across it or looking backwards.
    vec3 eye=(cameraPosition-origin)/unit;
    float d=length(eye);
    vec3 axis=eye/d,ray=normalize(-E);
    float c=clamp(dot(-axis,ray),-1.,1.);
    vec3 proj=ray+axis*c;
    float sn=length(proj);
    if((c<0.&&d>12.)||sn*d>12.)discard;
    vec3 tangent=proj/max(sn,.000001);
    float b=max(.05,critical*d*sn*inversesqrt(1.-1./(d*critical)));
    float lb=log(b/critical);
    float x=.5+.25*sign(lb)*sqrt(abs(lb));
    vec3 path=lookup(x,acos(abs(c))*2./pi);
    float start=c>=0.?path.g:path.b-path.g;
    float limit=path.b-start;
    vec3 normal=normalize(vec3(-.615,.79,.086));
    float side=dot(axis,normal);
    float across=dot(tangent,normal);
    float angle=atan(abs(side),-sign(side)*across);
    vec3 crossing=cos(angle)*axis+sin(angle)*tangent;
    float beam=clamp(1.+.28*dot(cross(tangent,axis),normal),.64,1.38);
    float rim=b/critical;
    float width=max(.001,fwidth(rim));
    float escape=c<0.?1.:smoothstep(1.-width*.55,1.+width*.55,rim);
    vec3 skyRay=cos(limit)*axis+sin(limit)*tangent;
    vec3 col=background(skyRay)*escape;
    float lod=clamp(log2(max(1.,width*118.)),0.,3.);
    for(int j=0;j<3;j++){
      if(angle>=limit)break;
      float q=lookup(x,(start+angle)/(4.*pi)).r;
      float r=rim/max(.0001,q);
      if(r>1.21&&r<4.85)col+=ring(crossing,r,beam,lod+float(j)*.64);
      crossing=-crossing;
      angle+=pi;
    }
    float photon=abs(rim-1.);
    vec3 warm=vec3(1.,.76,.47);
    col+=warm*(.07*exp(-photon*4.)+.75*exp(-photon/max(width,.004)));
    // Compact optical glow around the high-luminance band, without a
    // fullscreen postprocess for each eye.
    float height=abs(dot(proj,normal)+side*.32)*d;
    float haze=exp(-height*3.6)+.2*exp(-height*1.4);
    col+=warm*beam*.18*haze*exp(-.48*rim);
    col+=warm*(exp(-abs(rim-1.22)*5.)*.13+.54*haze*exp(-.82*rim))*smoothstep(.35,1.7,rim);
    // Captured rays never reveal the sky or far disk. Keep foreground
    // emission where the ray meets the disk before falling in.
    col=vec3(1.)-exp(-1.16*col);
    gl_FragColor=vec4(col,1.-smoothstep(7.9,11.9,c>0.?d*sn:d));
    #include <colorspace_fragment>
  }`,Bx=`
  mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  // Elliptical differential rotation. Advect the interior independently of
  // the rim so the source map does not wind into a singular spiral over time.
  vec2 vortex(vec2 q,vec2 center,vec2 axes,float speed){
    vec2 p=(q-center)/axes;
    float r=length(p);
    if(r>1.7)return q;
    float a=time*speed+1.6*sin(4.1*r-time*.59)+.21*sin(10.*r+time);
    return center+spin(a)*p*axes;
  }
  vec3 redStorm(vec2 q,vec3 base){
    vec2 center=vec2(.647,.358),axes=vec2(.022,.035);
    vec2 p=(q-center)/axes;
    float r=length(p);
    if(r<1.68){
      vec2 flow=vortex(q,center,axes,.49);
      float cloud=turbulence(vec3((flow-center)*230.,time*.14));
      vec3 scarlet=texture2D(day,flow+.0013*(cloud-.5)).rgb;
      float a=atan(p.y,p.x)-time*.42;
      float curl=sin(a*4.-r*27.+9.*cloud);
      float stream=smoothstep(.53,.89,r);
      scarlet=scarlet*(.66+.74*cloud+.19*curl)+vec3(.26,.117,.037)*pow(max(0.,curl),3.)*stream;
      scarlet+=vec3(.13,.027,.003)*(1.-smoothstep(.08,.4,r));
      base=mix(base,scarlet,1.-smoothstep(.84,1.49,r));
    }
    return base;
  }
  vec3 cyclone(vec3 lit,vec2 uv,vec2 center,float scale,float seed,float light){
    vec2 p=(uv-center)*vec2(1.9,1.)/scale;
    float d=length(p);
    if(d>1.35)return lit;
    float a=atan(p.y,p.x)-time*.36*sign(center.y-.5);
    vec2 flow=spin(a-5.1*sqrt(d))*vec2(d,0.);
    float cloudsFine=turbulence(vec3(flow*16.,seed+time*.075));
    float arms=.5+.5*sin(4.*a-19.*sqrt(d)+3.*cloudsFine);
    float wall=exp(-pow(abs(d-.155)*12.,2.));
    float cover=(1.-smoothstep(.25,1.27,d))*(.53+.51*arms+.65*(cloudsFine-.48))+wall*.62;
    float eye=smoothstep(.046,.124,d);
    vec3 white=vec3(.92,.97,1.)*(.44+.71*cloudsFine+.11*wall+.14*arms)*max(.21,light*1.45);
    lit=mix(lit,vec3(.009,.052,.124),1.-smoothstep(.07,.3,d));
    lit=mix(lit,white,eye*clamp(cover,0.,1.));
    // Separate short return strokes illuminate a localized cloud bank.
    float t=time*.54+seed;
    vec2 strike=.42*vec2(cos(floor(t)*2.4),sin(floor(t)*2.4));
    vec2 q=p-strike;
    float phase=fract(t);
    float flash=exp(-49.*phase)+.75*exp(-87.*abs(phase-.083))+.45*exp(-72.*abs(phase-.167));
    float bolt=abs(q.x+.057*sin(41.*q.y)+.026*sin(129.*q.y)+.017*sin(284.*q.y));
    lit+=vec3(.62,.75,1.)*flash*(exp(-12.*length(q))*2.3+exp(-190.*bolt)*(1.-smoothstep(.095,.24,abs(q.y)))*3.);
    return lit;
  }
`,rp={transparent:!0,depthWrite:!1,blending:Ss},kx=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function Vx(i,e){return new Ln({...rp,side:Yt,forceSinglePass:!0,uniforms:{time:i},vertexShader:kx+e+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function Hx(i,e){const t=Vx(e,`
    attribute vec3 polar;
    void main(){
      float a=polar.x,h=polar.y,k=polar.z;
      float tide=a*7.+time*.35;
      float lat=.305+.047*sin(tide)+.014*sin(22.*a-time*.42)+.006*cos(59.*a+time)+.024*abs(k);
      float wave=.5+.5*cos(13.*a-time*.42);
      float ray=.5+.5*sin(197.*a+3.*sin(18.*a)+time*1.3);
      float r=1.003+h*(.015+.041*wave+.009*ray);
      vec3 p=r*vec3(cos(a)*sin(lat),sign(k)*cos(lat),sin(a)*sin(lat));
      emission=mix(vec3(.027,1.,.57),vec3(.54,.19,1.),smoothstep(.23,.81,h));
      opacity=(.32+.5*ray+.29*wave)*pow(1.-h,1.75)*(.54+.42*sin(4.*a-time*.4));
    `),n=new Rt,r=[],s=[];for(const o of[-2,-1,1,2])for(let l=0;l<=800;l++){const c=r.length/3;for(let f=0;f<=3;f++){const u=c+f;l&&f&&s.push(u-5,u-4,u-1,u-1,u-4,u),r.push(l*Math.PI/400,f/3,o)}}n.setAttribute("position",new $e(r,3)),n.setAttribute("polar",n.attributes.position),n.setIndex(s);const a=new Dt(n,t);return a.frustumCulled=!1,i.add(a),a}function Gx(i,e){const t=new Uint8Array(262144);let n=295;for(let o=0;o<t.length;o++)t[o]=(n=Math.imul(n,1664525)+1013904223)>>>24;const r=new Ua(t,256,256);r.wrapS=r.wrapT=Zi,r.magFilter=r.minFilter=bn,r.needsUpdate=!0;const s=new Ln({...rp,uniforms:{time:e,noise:{value:r},samples:{value:9}},vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    uniform float time;
    varying vec3 entry,localEye;
    varying float age,seed;
    void main(){
      float i=float(gl_InstanceID);
      float t=time*(.101+.034*fract(i*.642))+i*.38197;
      age=fract(t);
      seed=i*72.71+floor(t)*4.84;
      float a=i*2.39996+floor(t)*1.76;
      float tilt=i<6.?.33+.11*sin(seed):1.28*cos(seed);
      vec3 rise=vec3(cos(a)*cos(tilt),sin(a)*cos(tilt),sin(tilt));
      vec3 tangent=vec3(-sin(a),cos(a),0.);
      mat3 basis=mat3(tangent,rise,cross(tangent,rise));
      float size=(i<4.?.93:.49)*(.75+.38*fract(seed*.18));
      vec3 halfSize=vec3(.54,.385,.245)*size;
      vec3 center=rise*(.945+halfSize.y);
      vec3 eye=-(modelViewMatrix[3].xyz*mat3(modelViewMatrix))/dot(modelViewMatrix[0].xyz,modelViewMatrix[0].xyz);
      localEye=((eye-center)*basis)/halfSize;
      entry=position*2.;
      vec3 p=center+basis*(entry*halfSize);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    uniform int samples;
    uniform sampler2D noise;
    varying vec3 entry,localEye;
    varying float age,seed;
    vec3 smoke(vec3 p){
      vec2 q=p.xy+vec2(p.z*.62,p.z*.89);
      vec3 f=texture2D(noise,(q+.5)/256.).rgb*.51;
      q=mat2(1.62,-1.33,1.33,1.62)*q;
      f+=texture2D(noise,(q+.5)/256.).gbr*.27;
      f+=texture2D(noise,(q*2.25+.5)/256.).bgr*.145;
      return f+texture2D(noise,(q*5.6+.5)/256.).rgb*.075;
    }
    void main(){
      vec3 ray=normalize(entry-localEye);
      vec3 leave=(sign(ray)-entry)/(ray+vec3(.000001));
      float stepSize=min(leave.x,min(leave.y,leave.z))/float(samples);
      float build=smoothstep(.0,.24,age);
      float blast=smoothstep(.195,.46,age);
      float fall=smoothstep(.48,1.,age);
      float top=.1+.2*build+.49*blast-.67*fall;
      float span=.24+.23*blast+.16*fall;
      float kick=.39*sin(seed+.7);
      float life=build*(1.-smoothstep(.62,1.,age));
      vec3 color=vec3(0.);
      for(int k=0;k<samples;k++){
        vec3 p=entry+ray*stepSize*(float(k)+.5);
        p.y=p.y*.5+.5;
        vec3 n=smoke(vec3(p.x*8.+seed,p.y*11.-age*8.,p.z*3.)+age*vec3(1.,0.,-2.));
        float x=p.x-kick*p.y+.34*(n.x-.5)+.082*sin(9.*p.y+seed+age*6.);
        float y=p.y+.218*(n.y-.5);
        float z=p.z+.41*(n.z-.5)+.11*sin(p.y*9.+seed);
        float dist=length(vec2(x/span,(y-.055)/top));
        float shell=abs(dist-1.);
        float wave=(1.-smoothstep(.026,.35,shell))*(.72+.38*sin(5.*x+seed+age*8.));
        float crest=length(vec2(x/(.62*span),(y-top)/.193));
        float cap=(1.-smoothstep(.26,1.26,crest))*blast*(1.-fall);
        float jet=(1.-smoothstep(.035,.31,abs(x)))*(1.-smoothstep(.03,top+.03,y));
        float energy=(wave*(.48+.52*y)+cap*.75+jet*(.19+1.48*exp(-abs(age-.28)*16.)));
        energy*=(1.-smoothstep(.73,.998,abs(p.x)))*max(0.,.76-z*z*1.62)*smoothstep(.01,.1,p.y)*(1.-smoothstep(.82,.995,p.y));
        float glow=energy*(.25+1.55*smoothstep(.24,.77,n.z))*(1.-.46*fall);
        color+=vec3(1.,.115,.011)*glow+vec3(.32,.46,.078)*glow*glow;
        color+=vec3(1.,.85,.41)*smoothstep(.81,1.45,glow);
      }
      gl_FragColor=vec4(color*stepSize*1.68,life);
      #include <logdepthbuf_fragment>
    }`}),a=new xr(new Qi(1,1,1),s,16);return a.frustumCulled=!1,i.add(a),a}function iu(i){const e={value:1};return i.traverse(t=>{const n=t.material;!n||!n.depthTest||(n.onBeforeCompile=r=>{r.uniforms.kmPerUnit=e,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),e}const ii=Ve.smoothstep,Bc=$(),_i=$(),Qs=new Ut,cf=new Je;function qu(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const kc=new Map;function Wx(i,e){const t=i*13+e;if(kc.has(t))return kc.get(t);const n=new Rs(1,i),r=n.attributes.position,s=$(),a=qu(71+e),o=[];for(let f=0;f<12;f++)o.push([$().setFromSphericalCoords(1,Math.acos(2*a()-1),a()*6.283),.08+a()*.32]);const l=[];for(let f=0;f<r.count;f++){s.fromBufferAttribute(r,f);const{x:u,y:d,z:h}=s;let v=1+.097*Math.sin(4*u+3*h+e)*Math.cos(2*d-1)+.067*Math.sin(6*d-5*h);v+=.028*Math.sin(12*u+4*h)*Math.cos(7*d+e)+.014*Math.cos(24*h+13*u);for(const[x,p]of o){const M=s.distanceTo(x)/p;M<1.28&&(v+=p*(.07*(1-ii(Math.abs(M-1),0,.29))-.24*(1-ii(M,.26,1))))}const m=Math.max(.26,.76+(v-1)*1.82+.08*Math.sin(22*d+10*h));l.push(m,m,m),r.setXYZ(f,...s.multiplyScalar(v))}n.setAttribute("color",new $e(l,3)),n.deleteAttribute("normal");const c=hx(n,1e-4);return c.computeVertexNormals(),kc.set(t,c),c}function sp(i,e,t,n){const r=[],s=new Kt({vertexColors:!0,roughness:t?.55:.94,metalness:t?.14:.04,bumpMap:n,bumpScale:t?.12:.18});for(const a of[3,10])for(let o=0;o<3;o++){const l=new xr(Wx(a,o),s,a===3?e:56);l.frustumCulled=!1,l.instanceMatrix.setUsage(Is),i.add(l),r.push(l)}return{clear(){for(const a of r)a.count=0},draw(a,o,l,c,f,u,d){const h=r[a%3+(f>u*.026?3:0)];if(h.count>=h.instanceMatrix.count)return;const v=a*.75487766%1;Qs.position.set(o,l,c),Qs.quaternion.copy(d),Qs.scale.set(f*(.76+.36*v),f*(.55+.45*(a*.317%1)),f*.92),Qs.updateMatrix(),h.setMatrixAt(h.count,Qs.matrix),cf.setHex(t?[13753314,9149356,16771788,12506079][a%4]:[11835261,9538438,7628385,13678237][a%4]),h.setColorAt(h.count++,cf.multiplyScalar(.66+.38*v))},flush(){for(const a of r)(a.visible=a.count>0)&&(a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0)}}}function ap(i){return new En().setFromEuler(new Bn(i()*6,i()*6,i()*6))}function Xx(i,e,t,n){const r=qu(129),s=new kt,a=[],o=[],l=[],c=sp(s,590,!0,n);for(let u=0;u<41e3;u++){const d=r()*6.283,h=1.18+r()*1.12;if(h>1.93&&h<2.01||Math.sin(h*122)>.83&&r()<.8)continue;const v=$(h*Math.cos(d),h*Math.sin(d),(r()+r()-1)*.055);a.push(...v),o.push(.94,.87,.75),u<19200&&l.push({p:v,size:.0014+.013*r()**6,q:ap(r)})}const f=t(s,a,o,2.7);return i.add(s),()=>{_i.copy(e.delta).multiplyScalar(-1/e.r).applyAxisAngle(Bc.set(0,0,1),-.2).applyAxisAngle(Bc.set(1,0,0),1.24);const u=Math.hypot(_i.x,_i.y),d=Math.hypot(_i.z,Math.max(0,1.18-u,u-2.3)),h=1-ii(d,.035,.45);if(s.visible=h>0,i.material.uniforms.strength.value=1-h*.98,!!s.visible){f.material.opacity=.84*h,s.rotation.z=cn.time*.006,_i.applyAxisAngle(Bc.set(0,0,1),-s.rotation.z),c.clear();for(let v=0;v<l.length;v++){const{p:m,size:x,q:p}=l[v],M=m.distanceToSquared(_i);if(M>.48||M>x*x*42e3)continue;const g=Math.sqrt(M),_=h*(1-ii(g,.36,.69))*ii(g/x,1.05,2.6);_>.01&&c.draw(v,m.x,m.y,m.z,x*_,g,p)}c.flush()}}}const ru=Wu(2.1),op=Wu(3.28);function qx(i){const e=Math.hypot(i.x,i.z);return Math.hypot(i.y,Math.max(0,ru-e,e-op))}function Yx(i,e,t){const n=qu(837),r=[],s=[],a=new kt;i.add(a);for(let h=0;h<16200;h++){const v=6.283*n(),m=(ru+n()*(op-ru))/mn;r.push(Math.cos(v)*m,(n()+n()-1)*.103,Math.sin(v)*m),s.push(.83,.68,.53)}const o=e(a,r,s,2.85),l=iu(a),c=[];function f(h,v){const m=new kt,x=[],p=sp(m,240,!1,t);for(let g=0;g<520;g++){const _=$(n()*2-1,n()*2-1,n()*2-1);x.push({p:_,q:ap(n),r:.002+.039*n()**5})}i.add(m);const M=Math.min(1e3,1060/h);m.scale.setScalar(h*M),iu(m).value=1/M,c[v]={group:m,field:p,seeds:x,radius:h}}const u=[18e5,9e4,4200,210,11],d=h=>h-2*Math.floor((h+1)*.5);return(h,v)=>{const m=ne.sun,x=m.d/mn;if(a.visible=x<32,!a.visible){for(const g of c)g&&(g.group.visible=!1);return}const p=1260/Math.max(3,x);a.scale.setScalar(p),a.position.copy(m.delta).multiplyScalar(p/mn),l.value=mn/p;const M=qx(m.delta);o.material.opacity=(.14+.57*h+.66*(1-ii(M,13e4,19e5)))*(1-ii(x,17,32));for(let g=0;g<u.length;g++){const _=u[g],S=(1-ii(M,1e5+_*.09,32e4+_*.47))*(1-ii(v/_,.35,2.5))*(1-h);if(S<=0){c[g]&&(c[g].group.visible=!1);continue}c[g]||f(_,g);const{field:E,group:C,seeds:R}=c[g];C.visible=!0,_i.copy(m.delta).divideScalar(_),E.clear();for(let y=0;y<R.length;y++){const{p:b,r:T,q:L}=R[y],z=d(_i.x+b.x),G=d(_i.y+b.y),V=d(_i.z+b.z),W=z*z+G*G+V*V;if(W>1)continue;const j=Math.sqrt(W),I=(1-ii(j,.63,1))*ii(j/T,1.2,3.6),J=g===u.length-1?1:.48;I>.02&&E.draw(y,z,G,V,T*I*S*J,j,L)}E.flush()}}}const jx=new Ou,Vc=new Map,Jx={"8k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},su=new Map;function uf(i){for(const e of i||[])su.get(e)?.()}function ai(i){if(!Vc.has(i)){const e=Jx[i],t="./maps/"+i,n=e?new Zt:jx.load(t);if(e){let r=!1,s=!1;const a=c=>{n.image&&n.dispose(),n.image=c,n.needsUpdate=!0},o=()=>{if(r=!0,!s)return;su.delete(n);const c=new Image;c.fetchPriority="low",c.onload=()=>a(c),c.src=t};su.set(n,o);const l=new Image;l.fetchPriority="high",l.onload=()=>{a(l),s=!0,r&&o()},l.onerror=()=>{s=!0,o()},l.src="./maps/preview/"+e+".webp"}n.colorSpace=dn,n.wrapS=Zi,n.anisotropy=4,Vc.set(i,n)}return Vc.get(i)}const Xn=i=>ai("2k_"+i+".jpg"),Ls=new Jn(1,112,72),Ta=new rn(2,2),Pn={transparent:!0,depthWrite:!1,blending:Ss},wa={value:0};function Xt(i,e,t){const n=new Dt(e,t);return i.add(n),n}const Zx=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;
varying vec3 N,E;
void main(){
  vUv=uv;
  vec4 world=modelMatrix*vec4(position,1.);
  N=normalize(mat3(modelMatrix)*normal);
  E=cameraPosition-world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
  #include <logdepthbuf_vertex>
}`;function Yi(i,e,t={}){return new Ln({uniforms:{time:wa,...i},vertexShader:Zx,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${e}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...t})}const lp=sn(256,256,i=>{const e=i.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([t,n])=>e.addColorStop(t,"rgba(255,255,255,"+n+")")),i.fillStyle=e,i.fillRect(0,0,256,256)});function hr(i,e,t,n=1){const r=new Pu(new Bl({...Pn,map:lp,color:e,opacity:n}));return r.scale.setScalar(t),i.add(r),r}function ka(i=837){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function yi(i,e,t,n){const r=new Rt;r.setAttribute("position",new $e(e,3)),r.setAttribute("color",new $e(t,3));const s=new Hl(r,new Ia({...Pn,vertexColors:!0,map:lp,size:n,sizeAttenuation:!1}));return i.add(s),s}function Kx(i){i.background=new Je(132368);const e=new kt;i.add(e);const t=Xt(e,Ls,new Lt({map:Xn("stars_milky_way"),side:Gt,depthWrite:!1,color:11255803}));t.scale.setScalar(4900),t.rotation.set(.16,1.1,-.48),t.renderOrder=-100;const n=ka(),r=[],s=[];for(let a=0;a<17500;a++){r.push(...$().setFromSphericalCoords(4250,Math.acos(2*n()-1),n()*6.283));let o=.15+Math.pow(n(),6)*1.8;s.push(o*(.55+n()*.55),o*.85,o*(.65+n()*.8))}yi(e,r,s,3.25),yi(e,r.slice(0,651),s.slice(0,651),7);for(const[a,o,l,c,f,u,d]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const h=Xt(e,Ta,Yi({pic:{value:ai(a+".jpg")},opacity:{value:d}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,Pn));h.position.set(o,l,c).setLength(3e3),h.lookAt(0,0,0),h.scale.set(f*3e3,u*3e3,1),h.renderOrder=-4}return e.renderOrder=-100,e.traverse(a=>{a.material&&(a.material.transparent=!1,a.material.depthTest=!1,a.material.depthWrite=!1)}),e}const cp=`
  float hash3(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);
  }
  float rockNoise(vec3 p){
    vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    vec3 e=vec3(1,0,0);
    return mix(mix(mix(hash3(i),hash3(i+e),f.x),mix(hash3(i+e.yxy),hash3(i+e+e.yxy),f.x),f.y),
      mix(mix(hash3(i+e.yyx),hash3(i+e+e.yyx),f.x),mix(hash3(i+e.yzz+vec3(0,1,1)),hash3(i+1.),f.x),f.y),f.z);
  }
  float turbulence(vec3 q){
    return .52*rockNoise(q)+.27*rockNoise(2.37*q)+.14*rockNoise(5.2*q)+.07*rockNoise(q*15.);
  }
  float crater(vec2 p){
    p+=vec2(.27*sin(p.y*1.7),.34*sin(p.x*1.9));
    vec2 cell=floor(p),s=fract(p)-.5;
    float seed=hash3(vec3(cell,13));
    s+=vec2(seed-.5,hash3(vec3(cell,4))-.5)*.26;
    float d=length(s)/(.075+.226*seed);
    float rim=1.-smoothstep(.01,.21,abs(d-.91));
    return step(.32,hash3(vec3(cell,1)))*(rim*(.31-s.x*1.6)+(1.-smoothstep(.50,.96,d))*(-.29+2.8*s.x));
  }
`;function $x(i){const e=[];for(const a of Ea){const o=ne[a].orbit,l=Math.hypot(o.offset.x,o.offset.z)/mn;for(let c=0;c<192;c++)for(const f of[c,c+1]){const u=f*Math.PI/96;e.push(l*Math.cos(u),o.offset.y/mn,l*Math.sin(u))}}const t=new Rt;t.setAttribute("position",new $e(e,3));const n=new Vl(t,new Ns({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));i.add(n);const r=new pr(.991,1.01,128),s=new Dt(r,new Lt({side:Yt,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,i.add(s),s}function Qx(i,e,t){const{id:n}=e,r=n==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let a;n==="tris"?a=Xn("mercury"):n==="jupiter"?a=ai("jupiter-opal.jpg"):r?a=t?Xn("earth_daymap"):ai("8k_earth_daymap.jpg"):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(n)?a=ai(n+".webp"):a=Xn({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[n]||n);const o=Yi({polarNight:{value:!1},nearby:{value:0},moon:{value:n==="moon"},tris:{value:n==="tris"},day:{value:a},night:{value:r?Xn("earth_nightmap"):null},clouds:{value:r?t?Xn("earth_clouds"):ai("clouds.webp"):null},tint:{value:new Je(s[n]||16777215)},earth:{value:r},saturn:{value:n==="saturn"},jupiter:{value:n==="jupiter"}},`
    ${cp}
    uniform bool moon,tris; uniform float nearby;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${Bx}
    uniform vec3 tint;
    void paintSurface(){
      vec3 n=normalize(N),eye=normalize(E);
      vec3 light=normalize(vec3(-.83,.6,polarNight?-.71:.52));
      float sun=dot(n,light);
      float fresnel=1.-max(0.,dot(n,eye));
      vec2 uv=vUv;

      if(jupiter){
        uv.y=clamp(.5+(uv.y-.5)*1.116,.005,.995);
        vec2 p=(uv-vec2(.647,.358))/vec2(.022,.035);
        float drift=.0034*sin(time*.73+uv.y*95.)+.0016*sin(uv.y*210.-time*.4);
        uv.x+=drift*smoothstep(1.,1.75,length(p));
      }
      vec3 albedo=texture2D(day,uv).rgb*tint;
      if(jupiter){
        albedo=redStorm(uv,albedo);
        float relief=texture2D(day,uv+vec2(.00035,-.0006)).g;
        albedo=max(vec3(0.),albedo*1.2+(albedo.g-relief)*.46);
      }
      vec3 atmosphere=vec3(0.);
      if(earth){
        vec2 wind=vec2(time*.00031,0.);
        float cloud=texture2D(clouds,uv+wind).r;
        float shadow=texture2D(clouds,uv+wind+vec2(-.0007,.0008)).r;
        albedo=albedo*vec3(.85,1.17,1.5)*(1.-.38*shadow);
        float ocean=smoothstep(.01,.09,albedo.b-albedo.r);
        float spec=pow(max(0.,dot(reflect(-light,n),eye)),48.);
        albedo+=ocean*spec*vec3(.82,.88,.93);
        albedo=mix(albedo,vec3(1.03),min(1.,cloud*1.18));
        atmosphere+=vec3(.035,.24,.64)*pow(fresnel,2.8)+vec3(.52,1.32,1.75)*pow(fresnel,13.);
        atmosphere*=smoothstep(-.42,.32,sun);
        atmosphere+=texture2D(night,uv).rgb*(1.-smoothstep(-.27,.1,sun))*1.6;
      }else{
        atmosphere=vec3(.08,.12,.2)*pow(fresnel,4.)*max(0.,sun);
      }
      if(saturn){
        vec3 axis=normalize(vec3(-.18,.92,.34));
        float d=-dot(n,axis)/dot(light,axis);
        float r=length(n+light*d);
        if(d>0.&&r>1.23&&r<2.26)sun*=.36;
      }
      vec3 lit=albedo*(vec3(.023,.033,.057)+1.32*pow(max(0.,sun),.73))+atmosphere;
      if(tris){
        vec2 grid=abs(fract(uv*vec2(118.,57.))-.5);
        float signal=pow(1.-min(grid.x,grid.y),35.);
        float island=smoothstep(.39,.64,turbulence(normalize(N)*12.));
        float node=1.-smoothstep(.02,.115,length(grid));
        lit=vec3(.005,.027,.065)+albedo*vec3(.21,.7,.83)+
          vec3(.04,1.,.85)*island*(signal*.56+node*2.)+vec3(.1,.48,1.)*pow(fresnel,2.1);
        lit+=vec3(1.,.34,.055)*pow(.5+.5*sin(uv.x*80.+time*1.7+uv.y*33.),12.)*signal;
      }
      if(nearby>.001){
        vec3 q=normalize(N);
        vec3 local=vec3(cos(uv.x*6.283),sin(uv.x*6.283),uv.y*3.1416);
        float f=turbulence(local*342.);
        if(earth){
          float height=turbulence(local*92.+f*1.6);
          float shore=smoothstep(.016,.112,albedo.b-albedo.r);
          float w=texture2D(clouds,uv+vec2(time*.00031,0.)).r;
          vec3 water=vec3(.008,.046,.088)*(.2+f)*(.6+.4*sin(q.y*4300.+time+f*39.));
          vec2 detailUV=uv*23.+.0016*vec2(f,height);
          float banks=texture2D(clouds,detailUV).r;
          float wisps=texture2D(clouds,uv*71.+.003*height).r;
          float cover=smoothstep(.27,.87,1.15*sqrt(w)+.30*sqrt(banks)+.18*sqrt(wisps)+.57*(f-.53));
          float foam=smoothstep(.52,.91,height+.29*banks+.2*f);
          vec3 ground=mix(max(vec3(.007,.027,.05),albedo*(1.-.84*w))*(.42+.9*height),vec3(.004,.052,.143)+water,shore);
          vec3 layer=mix(ground,vec3(.87,.92,1.)*(.51+.58*f+.33*foam),cover);
          lit=mix(lit,layer*max(.02,sun)*1.43+atmosphere,.88*nearby);

        }else if(moon){
          float pits=crater(uv*vec2(124.,62.)+f*.21)+.57*crater(uv*vec2(598.,299.))+.33*crater(uv*vec2(1812.,906.));
          lit*=max(.17,1.+nearby*(pits+(f-.5)*1.1));
        }else if(jupiter||saturn){
          vec3 bands=local*vec3(76.,76.,285.);
          float billow=turbulence(bands+turbulence(local*37.)*12.+vec3(time*.19,f*2.,0.));
          lit*=1.+nearby*(billow-.46)*1.23;
          lit+=nearby*vec3(1.,.89,.69)*smoothstep(.55,.83,billow)*max(.08,sun)*.54;
        }
      }
      if(earth){
        lit=cyclone(lit,uv,vec2(.903,.605),.048,1.,sun);
        lit=cyclone(lit,uv,vec2(.332,.591),.037,4.31,sun);
        lit=cyclone(lit,uv,vec2(.748,.404),.042,7.6,sun);
      }
      gl_FragColor=vec4(max(vec3(0.),lit),1.);
      #include <colorspace_fragment>
    }`);o.transparent=!1,o.depthTest=!0,o.depthWrite=!0,o.blending=Ei,i.userData.maps=[a,o.uniforms.night.value,o.uniforms.clouds.value].filter(Boolean);const l=Xt(i,Ls,o);l.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[n]??.75,n==="jupiter"&&(l.rotation.x=-.205,l.scale.y=.935),n==="haumea"&&l.scale.set(1.38,.65,.84),r&&(l.rotation.x=1.03,Xt(i,Ls,Yi({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...Pn,side:Gt})).scale.setScalar(1.021));let c;if(["saturn","uranus","haumea"].includes(n)){const v=n==="saturn",m=v?1.18:1.72,x=v?2.3:1.86,p=new pr(m,x,240,1),M=p.attributes.position;for(let _=0;_<M.count;_++)p.attributes.uv.setXY(_,(Math.hypot(M.getX(_),M.getY(_))-m)/(x-m),.5);const g=Xt(i,p,Yi({rings:{value:ai("2k_saturn_ring_alpha.png")},strength:{value:v?1:.42}},`
      uniform sampler2D rings;
      uniform float strength; uniform mat4 modelMatrix;
      void paintSurface(){
        vec4 c=texture2D(rings,vUv);
        vec3 pos=cameraPosition-E;
        vec3 l=normalize(vec3(-.83,.6,.52));
        vec3 p=(pos-modelMatrix[3].xyz)/length(modelMatrix[0].xyz);
        float shadow=dot(p,l)<0.?smoothstep(.92,1.04,length(cross(p,l))):1.;
        gl_FragColor=vec4(c.rgb*1.45*(.2+.8*shadow),c.a*strength);
        #include <colorspace_fragment>
      }`,{transparent:!0,side:Yt,depthWrite:!1}));g.rotation.x=-1.24,v&&(c=Xx(g,e,yi,Xn("moon"))),i.rotation.z=n==="uranus"?1.33:.2}const f=n==="tris"?s_(i):null,u=r?Hx(l,wa):null,d=l.rotation.x,h=l.rotation.y;i.userData.tick=()=>{if(o.uniforms.nearby.value=1-Ve.smoothstep(e.d/e.r,1.035,1.68),l.rotation.y=h+cn.time*(n==="jupiter"?.022:r?.014:n==="moon"?.003:.011),l.rotation.x=d,u&&(u.visible=e.d/e.r<7,o.uniforms.polarNight.value=i.userData.focus?.[1]>.8),i.userData.focus){const[v,m]=i.userData.focus;l.rotation.set((m-.5)*Math.PI,(.25-v)*Math.PI*2,0)}c?.(),f?.(wa.value)}}let pi;function e_(){if(pi)return pi;const i=ka(412),e=Float32Array.from({length:2048},()=>.09+.82*i()),t=new Uint8Array(256*256);for(let n=0;n<256;n++)for(let r=0;r<256;r++){let s=5,a=5;for(let o=(n>>3)-1;o<=(n>>3)+1;o++)for(let l=(r>>3)-1;l<=(r>>3)+1;l++){const c=((o&31)*32+(l&31))*2,f=(l+e[c]-r/8)**2+(o+e[c+1]-n/8)**2;a=Math.min(a,Math.max(s,f)),s=Math.min(s,f)}t[n*256+r]=255*Math.min(1,(Math.sqrt(a)-Math.sqrt(s))*2.8)}return pi=new Ua(t,256,256,Da),pi.generateMipmaps=!0,pi.wrapS=pi.wrapT=Zi,pi.minFilter=Hi,pi.magFilter=bn,pi.needsUpdate=!0,pi}function t_(i,e){const t=e.id==="sun",n={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[e.id]||16741912;hr(i,n,6.8,1);const r=hr(i,16768940,19,.59),s=t?ai("sun-detail.jpg"):Xn("sun");t&&(s.anisotropy=1,s.wrapT=ga,i.userData.maps=[s]);const a=Array.from({length:11},()=>new Ot),o=Xt(i,Ls,Yi({spots:{value:a},cells:{value:t?e_():null},closeUp:{value:0},pic:{value:s},tint:{value:new Je(n)},solar:{value:t}},`
    uniform sampler2D pic;
    ${cp}
    uniform vec4 spots[11];uniform sampler2D cells;uniform float closeUp;uniform vec3 tint;
    uniform bool solar;
    // Irregular umbra and radially stretched penumbral fibrils. Filter the
    // thin strands when the whole penumbra occupies only a handful of pixels.
    float spot(vec2 q,float seed,float pixel){
      float r=length(q);
      if(r>1.5)return 1.;
      float a=atan(q.y,q.x);
      float edge=.064*sin(a*3.+seed)+.043*sin(7.*a+seed*.7)+.03*cos(a*13.-time*.16);
      float f=rockNoise(vec3(q*5.,seed+time*.064));
      vec2 spoke=normalize(q+.025*(f-.5)+vec2(.0001));
      float rays=rockNoise(vec3(spoke*65.,r*8.-time*.13));
      rays=mix(rays,rockNoise(vec3(spoke*139.,r*11.-time*.21)),.4);
      float band=(r+edge+.16*(f-.5))*(1.+.14*q.y);
      float fibril=(rays-.5)*(1.-smoothstep(.035,.25,pixel));
      float pen=.052+.27*band+fibril*.51;
      float core=smoothstep(.42-pixel,.54+pixel,band+.18*fibril);
      float light=mix(.004+.011*f,pen,core);
      return mix(light,1.,smoothstep(.89-pixel,1.07+pixel,band+.27*fibril));
    }
    void paintSurface(){
      vec2 uv=vUv;
      float mu=clamp(dot(normalize(N),normalize(E)),0.,1.);
      vec3 convection=texture2D(pic,uv).rgb;
      if(!solar){
        gl_FragColor=vec4(tint*(.34+convection.g)*(.53+.47*mu),1.);
      }else{
        vec2 q=uv+vec2(sin(uv.y*49.+time*.21),cos(uv.x*66.-time*.13))*.00087;
        float medium=texture2D(pic,vec2(q.x*3.+.001*time,.5+.31*sin(q.y*8.+q.x*4.))).g;
        float grains=texture2D(pic,vec2(q.x*10.+medium*.0025,.5+.29*sin(q.y*25.+q.x*7.))).g;
        float flux=clamp(.47*convection.g+.31*medium+.38*grains,0.,1.);
        if(closeUp>.001){
          vec2 flow=texture2D(pic,uv*14.+vec2(.002,-.004)*time).rg;
          vec2 cell=uv*vec2(257.,129.)+.06*flow+.018*vec2(grains,medium);
          float granule=texture2D(cells,cell).r;
          float plasma=texture2D(pic,uv*4.+.043*flow+time*.001).g;
          float ridge=texture2D(cells,cell*.41+flow*.1).r;
          flux=mix(flux,.055+.27*granule+.46*plasma+.12*ridge+.21*grains,closeUp);
        }
        float activity=pow(convection.g,3.);
        float dark=1.,blaze=0.;
        float pixel=length(fwidth(uv));
        for(int k=0;k<11;k++){
          float i=float(k);
          vec2 center=spots[k].xy;
          float seed=spots[k].z,age=spots[k].w;
          vec2 d=uv-center;
          d.x=fract(d.x+.5)-.5;
          if(dot(d,d)<.0025){
            float life=smoothstep(.015,.24,age)*(1.-smoothstep(.69,1.,age));
            float radius=(k==0?.0085:.007+.008*fract(i*.339+.61))*(.58+.42*life);
            float a=.51*sin(seed);
            vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*(d*vec2(1.87,1.))/radius;
            float px=min(.26,pixel/radius);
            float cluster=spot(p,seed,px)*spot((p-vec2(1.57,.37))/.63,seed+3.,px);
            cluster*=spot((p+vec2(.64,.82))/.38,seed+1.,px)*spot((p-vec2(2.01,-.37))/.31,seed+2.,px);
            dark*=mix(1.,cluster,life);
            // Paired flare ribbons brighten rapidly, separate and then decay.
            float t=(age-.46)*18.;
            float burst=smoothstep(-.23,.02,t)*exp(-max(t,0.)*1.32);
            vec2 v=p-vec2(.81,.06);
            float braid=rockNoise(vec3(v*6.,seed+time*.6));
            float curl=v.y+.27*sin(v.x*2.+seed)+.19*sin(v.x*4.+seed)+.26*(braid-.5)+.08*(grains-.4);
            float ribbons=abs(abs(curl)-(.24+.23*clamp(t,0.,2.)));
            float kern=exp(-abs(v.x)*.94);
            blaze+=burst*(exp(-ribbons*12.)*kern*(7.+braid*18.)+
              exp(-length(v)*1.41)*1.35+exp(-.68*length(v))*.81);
          }
        }
        vec3 c=mix(vec3(.43,.023,.001),vec3(1.5,.54,.042),smoothstep(.06,.73,flux));
        c+=vec3(.98,.77,.35)*(activity*.88+smoothstep(.65,1.,flux));
        c=mix(c,vec3(1.28,.78,.24)*(.29+.95*flux)*(.59+flux),closeUp*.76);
        c*=dark*(.38+.62*pow(mu,.67));
        c+=vec3(1.,.57,.21)*blaze+vec3(.32,.62,1.)*max(0.,blaze-1.07);
        c+=vec3(1.,.49,.12)*pow(1.-mu,11.)*(.48+medium);
        gl_FragColor=vec4(c,1.);
      }
      #include <colorspace_fragment>
    }`));if(!t){i.userData.tick=f=>{o.rotation.y=f*.005,r.visible=e.d>38*e.r};return}const l=Xt(i,Ta,Yi({pic:{value:Xn("sun")}},`
    uniform sampler2D pic;
    void paintSurface(){
      vec2 p=(vUv-.5)*3.8;
      float r=length(p);
      if(r<.99||r>1.88)discard;
      float a=atan(p.y,p.x)/6.2831853+.5;
      float h=max(0.,r-1.);
      float f=texture2D(pic,vec2(3.*a+.004*time,.41+.22*h)).g;
      float n=texture2D(pic,vec2(a+.004*f,.54-h*.07+sin(time*.3)*.02)).g;
      float rays=.31+.95*n+1.4*f;
      float energy=exp(-h*12.)*rays*.62+exp(-h*4.5)*rays*rays*.067+exp(-h*58.)*1.07;
      gl_FragColor=vec4(1.,.36+.17*exp(-h*20.),.092,min(1.,energy)*smoothstep(.99,1.,r)*(1.-smoothstep(1.58,1.88,r)));
    }`,Pn)),c=Gx(i,wa);i.userData.tick=f=>{for(let d=0;d<a.length;d++){const h=f*(.041+.025*(.37*d%1))+d*.287,v=Math.floor(h),m=d*5+v;a[d].set(d?(.15+d*.141+v*.381)%1:.25+.003*Math.sin(m),d?.49+.131*Math.sin(m):.503+.001*Math.cos(m),m,h-v)}const u=i.position.length()<i.scale.x*19;r.visible=!u,o.material.uniforms.closeUp.value=1-Ve.smoothstep(e.d/e.r,1.05,1.7),o.rotation.y=.14*Math.sin(cn.time*.026)+cn.time*.004,l.lookAt(0,0,0),l.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-(e.r*ia(e)/e.d)**2))),c.material.uniforms.samples.value=e.d/e.r<1.65?5:9,c.visible=u,c.rotation.y=o.rotation.y}}function n_(i){const e={value:1},t=Xt(i,Ls,Yi({paths:{value:zx()},noise:{value:Xn("sun")},sky:{value:Xn("stars_milky_way")},origin:{value:i.position},unit:e},Ox,{transparent:!0,side:Gt,depthWrite:!1}));t.scale.setScalar(12.1),t.renderOrder=80,i.userData.tick=()=>{e.value=i.scale.x;const n=Math.min(12.1*e.value,3200);t.scale.setScalar(n/e.value),t.position.copy(i.position).multiplyScalar((n/(12.1*e.value)-1)/e.value)}}function i_(i){const e=new kt,t=$(),n={value:0},r=ka(97241),s=new Ut;i.add(e);function a(){for(const[o,l]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const c={pic:{value:ai(o+".jpg")},eye:{value:t},fade:n,tilt:{value:o==="m31"}},f=new Ln({...Pn,side:Gt,uniforms:c,vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        uniform vec3 eye;
        varying vec2 st;
        varying vec3 tint;
        varying float visibility;
        void main(){
          vec3 center=instanceMatrix[3].xyz;
          float span=instanceMatrix[2].z;
          vec3 p=mod(center-eye+span*.5,span)-span*.5;
          float d=length(p)/span;
          visibility=(1.-smoothstep(.35,.50,d))*smoothstep(.13,.265,d);
          st=uv;
          tint=instanceColor;
          vec3 n=normalize(p);
          vec3 side=normalize(cross(vec3(0.,1.,0.),n));
          vec3 up=cross(n,side);
          vec2 q=mat2(instanceMatrix)*position.xy;
          vec3 world=normalize(p*8./span+side*q.x+up*q.y)*4120.;
          gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <logdepthbuf_pars_fragment>
        uniform sampler2D pic;
        uniform bool tilt;
        uniform float fade;
        varying vec2 st;
        varying vec3 tint;
        varying float visibility;
        void main(){
          vec2 p=2.*st-1.;
          float mask=1.-smoothstep(.47,.96,length(p));
          if(tilt)mask*=1.-smoothstep(.18,.49,abs(p.x*.83+p.y*.56));
          vec3 c=max(texture2D(pic,st).rgb-.003,vec3(0.));
          float lum=dot(c,vec3(.26,.64,.1));
          gl_FragColor=vec4(c*tint*1.38,fade*visibility*mask*smoothstep(.002,.045,lum));
          #include <colorspace_fragment>
          #include <logdepthbuf_fragment>
        }`}),u=new xr(Ta,f,128);u.frustumCulled=!1;for(let d=0;d<u.count;d++){const h=d<25?320:d<65?880:2400,v=(d<25?.055:d<65?.027:.014)*(.5+r()*.75);s.position.set(r()*h,r()*h,r()*h),s.rotation.z=r()*6.28,s.scale.set(v,v*l*(.38+.62*r()),h),s.updateMatrix(),u.setMatrixAt(d,s.matrix),u.setColorAt(d,new Je().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}e.add(u)}}return o=>{const l=ne.sun,c=Math.log1p(l.d/2e9),f=Ve.smoothstep(c,.012,1.8);e.visible=f>0,e.visible&&(e.children.length||a(),t.copy(l.delta).multiplyScalar(-c*1.14/l.d),n.value=f*(.59+.14*o))}}function r_(i,e){const t=ka(369),n=[],r=[];if(e.id==="milky"){for(let h=0;h<54e3;h++){const v=t()**.84,m=h%4*Math.PI/2+(v-.52)*5.6+(t()+t()-1)*(.57+.22/v)+.085*Math.sin(48*v+h%4),x=(t()+t()-1)*(.046+.2*Math.exp(-12*v));n.push(v*Math.cos(m),v*Math.sin(m),x);const p=new Je(v<.21?16768933:t()<.09?16742297:t()<.33?13626111:7970810);r.push(...p.multiplyScalar(.35+t()*.8))}yi(i,n,r,3.3),yi(i,n.slice(0,21e3),r.slice(0,21e3),17).material.opacity=.085,hr(i,16766626,.79,1.45),hr(i,16772520,.24,1.3);const c=hr(i,16757061,.092,2);c.position.x=.52;const f=Xt(i,new Zn(.026,.0024,6,36),new Lt({color:16760131}));f.position.x=.52;const u=sn(512,88,h=>{h.fillStyle="#ffdc88",h.font="bold 54px system-ui",h.textAlign="center",h.fillText(et("太阳 · 猎户臂"),256,64,478)}),d=new Pu(new Bl({map:u,transparent:!0,depthWrite:!1}));i.add(d),d.scale.set(.42,.073,1),d.position.set(.52,.111,.05),i.rotation.x=-.79,i.userData.tick=()=>{const h=ne.sun.d/It,v=Math.max(i.userData.approach||0,Ve.smoothstep(Math.log10(1+h),1.1,4.63));c.visible=f.visible=v>.34,d.visible=v>.52&&!i.userData.quiet;for(const m of i.children)m.isPoints&&(m.material.opacity=(m.material.size>5?.19:1.7)*v);for(const m of i.children)m.isSprite&&m!==d&&m!==c&&(m.visible=v>.12)};return}const s=ai(e.id+".jpg"),a=Xt(i,Ta,Yi({mixPhoto:{value:1},pic:{value:s},andromeda:{value:e.id==="m31"}},`
    uniform sampler2D pic;
    uniform float mixPhoto; uniform bool andromeda;
    void paintSurface(){
      vec2 p=abs(vUv*2.-1.);
      float alpha=(1.-smoothstep(.44,1.,length(p*.89)))*(1.-smoothstep(.65,1.,max(p.x,p.y)));
      vec2 q=2.*vUv-1.;
      if(andromeda)alpha*=1.-smoothstep(.2,.49,abs(q.x*.83+q.y*.56));
      vec3 rgb=texture2D(pic,vUv).rgb;
      float lum=dot(rgb,vec3(.23,.68,.09));
      float reveal=smoothstep(.002,.043,lum);
      rgb=max(vec3(0.),rgb-.002);
      gl_FragColor=vec4(rgb*2.1,alpha*mixPhoto*mix(.12,1.,reveal));
      #include <colorspace_fragment>
    }`,{...Pn,side:Yt})),o={m31:1,heic0506a:.694,heic0602a:.782,opo0328a:.56}[e.id];a.scale.set(1.32,1.32*o,1);const l=()=>{const c=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});c.canvas.width=c.canvas.height=256,c.drawImage(s.image,0,0,256,256);const f=c.getImageData(0,0,256,256).data;for(let M=0;M<196e3;M++){const g=t(),_=t(),S=4*((g*256|0)+(_*256|0)*256),E=Math.hypot(g-.5,_-.5);E>.47||t()<Math.max(0,(E-.3)*5.9)||e.id==="m31"&&Math.abs((g-.5)*.83-(_-.5)*.56)>.19||f[S+1]<t()*265+15||(n.push((g-.5)*2.64,(.5-_)*2.64*o,(t()+t()-1)*.14),r.push(f[S]/255,f[S+1]/255,f[S+2]/220))}const u=yi(i,n,r,3.2),d=yi(i,n.slice(0,18e3),r.slice(0,18e3),20),h=yi(i,n.slice(0,4200),r.slice(0,4200),7),v=Math.min(1350,n.length/3),m=new Nd().copy(Ta);m.instanceCount=v;const x=(M,g,_)=>m.setAttribute(M,new yl(new Float32Array(g),_));x("center",n.slice(0,v*3),3),x("tint",r.slice(0,v*3),3),x("radius",Array.from({length:v},()=>24e-5+.001*t()**6),1);const p=Xt(i,m,new Ln({...Pn,uniforms:{gain:{value:0}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec3 center,tint;
      attribute float radius;
      varying vec2 point;
      varying vec3 hue;
      void main(){
        point=position.xy;hue=tint;
        vec4 view=modelViewMatrix*vec4(center,1.);
        view.xy+=point*radius*length(modelMatrix[0].xyz)*3.;
        gl_Position=projectionMatrix*view;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec2 point;
      varying vec3 hue;
      uniform float gain;
      void main(){
        float r=length(point);
        float edge=clamp(fwidth(r),.008,.34);
        float intensity=1.-smoothstep(.29-edge,.33+edge,r)+.49*exp(-r*r*6.);
        gl_FragColor=vec4(hue*1.8,gain*intensity);
        #include <logdepthbuf_fragment>
      }`}));p.frustumCulled=!1,i.userData.tick=()=>{const M=1-Ve.smoothstep(i.position.length()/i.scale.x,.82,2.21);a.material.uniforms.mixPhoto.value=1-M,a.visible=M<1,u.material.opacity=.68+M*1.7,d.material.opacity=.045+.23*M,d.material.size=18+65*M,h.material.opacity=M*1.65,p.visible=M>.01,p.material.uniforms.gain.value=M}};s.image?l():s.onUpdate=()=>{s.onUpdate=null,l()}}function s_(i){const e={value:0},t={value:0},n=Xt(i,Ls,Yi({amount:e,exterior:t},`
    uniform float amount,exterior;
    float ridge(float x,float width){
      return 1.-smoothstep(width,width+max(.0002,fwidth(x)),abs(x));
    }
    vec3 tile(vec2 uv){
      vec2 pitch=vec2(1.,1.73205);
      vec2 a=mod(uv,pitch)-pitch*.5;
      vec2 b=mod(uv-pitch*.5,pitch)-pitch*.5;
      vec2 q=dot(a,a)<dot(b,b)?a:b;
      vec2 cell=uv-q;
      float seed=fract(sin(dot(floor(cell*3.+.5),vec2(38.3,14.75)))*4178.);
      return vec3(q,seed);
    }
    void paintSurface(){
      vec3 n=normalize(N);
      float theta=acos(clamp(n.y,-1.,1.));
      float az=atan(n.z,n.x);
      float arc=theta*mix(10.,1.83,exterior);
      float front=3.36*amount*amount;
      float curtain=1.-smoothstep(front-.035,front+.023,theta);
      if(curtain<.001)discard;
      // The folds radiate from the polar launch site. A travelling gold
      // contact line writes a finer network behind it as it reaches the far pole.
      float gate=exp(-abs(front-theta)*58.);
      vec2 chart=vec2(cos(az),sin(az))*arc;
      vec3 h=tile(chart*3.55);
      vec2 p=abs(h.xy);
      float edge=.5-max(p.x,dot(p,vec2(.5,.866025)));
      float cell=ridge(edge,.009)*.76+ridge(edge-.041,.004)*.36;
      float pin=ridge(length(p)-.091,.012);
      float vein=ridge(min(p.x,abs(dot(p,vec2(.866,-.5)))),.009);
      float spark=pow(.5+.5*cos(arc*8.-time*2.+h.z*3.4),12.);
      float meridian=abs(sin(12.*az+.23*sin(arc*1.72-time*.26)));
      float spoke=exp(-meridian*42.)+.21*exp(-meridian*4.);
      float wave=arc*6.+.64*sin(az*12.+.58*time)+.36*sin(az*24.-time*.7);
      float hoop=ridge(abs(fract(wave*.15915)-.5),.007);
      float light=pow(.5+.5*cos(az*32.+2.3*sin(az*7.+arc*.7)+time*.74),5.);
      float shafts=light*(.35+.65*pow(.5+.5*cos(arc*5.-time),3.));
      vec3 teal=vec3(.09,.86,1.),gold=vec3(1.,.54,.135);
      vec3 silk=mix(vec3(.11,.075,.42),vec3(.021,.41,.6),.5+.5*sin(wave+time*.3));
      vec3 c=silk*(.43+.57*shafts)+teal*(cell*.67+spoke*.75+shafts*.6);
      c+=gold*(gate*2.+hoop*.72+pin*.71+spark*(vein+1.4*cell+.21));
      c+=vec3(.69,.23,.98)*.14*pow(.5+.5*cos(az*130.+wave*.5),5.);
      gl_FragColor=vec4(c,curtain*mix(.9,.42,exterior));
    }`,{...Pn,side:Yt}));return n.material.forceSinglePass=!0,n.scale.setScalar(1.083),r=>{const s=ne.tri.obj?.userData.start;n.visible=s!=null&&r>s+1.1,t.value=Ve.smoothstep(ne.tris.d/ne.tris.r,1.1,1.7),n.visible&&(e.value=Math.min(1,(r-s-1.1)/5.6))}}function a_(i){const e=ka(417),t=hr(i,2581724,3,.46);t.position.z=-.9;const n=new xr(new gn(.04,.115,1,5),new Kt({color:2373208,metalness:.5}),320),r=new Ut,s=[],a=[];for(let S=0;S<320;S++){const E=(e()-.5)*9,C=-.85-e()*4,R=.24+e()**2*1.1;r.position.set(E,R*.5-.69,C),r.scale.set(.47,R,.47),r.updateMatrix(),n.setMatrixAt(S,r.matrix);for(let y=0;y<6;y++)s.push(E,R-.67-y*.031,C+.024),a.push(.05,.72,.98)}i.add(n),yi(i,s,a,4);const o=new Kt({color:1848393,metalness:.56,roughness:.31}),l=new Lt({color:4517604}),c=new Lt({color:16759654}),f=Xt(i,new gn(1.51,1.68,.14,48),o);f.position.y=-.53;const u=[];for(let S=0;S<3;S++){const E=_x([6291444,16757856,12295679][S],S);E.position.set((S-1)*.79,-.46,S===1?-.68:.36),E.scale.setScalar(S===1?1.83:1.64),i.add(E),u.push(E)}for(let S=0;S<9;S++){const E=Xt(i,new Zn(.22+.144*S,.003,5,88),S%4?l:c);E.rotation.x=1.571,E.position.y=-.454}const d=Xt(i,new gn(.213,.34,.21,12),o);d.position.y=-.36;const h=Xt(i,new gn(.018,.107,.51,32,1,!0),new Lt({...Pn,color:3604479,opacity:.19}));h.position.y=.003;const v=new kt;i.add(v),v.position.set(0,.19,.26);for(let S=0;S<4;S++){const E=Xt(v,new Zn(.19+S*.035,.004,6,72),S%2?l:c);E.rotation.set(S*1.18,.8+S*.66,0),Xt(E,new Jn(.018,10,8),c).position.x=.19+S*.035}const m=Xt(i,new Rs(.081,2),c);m.position.copy(v.position),hr(m,16748604,.85,1.5);const x=Xt(m,new Rs(.133,1),new Lt({...Pn,color:5700844,wireframe:!0})),p=[],M=[];for(let S=0;S<64;S++){const E=S*2.4;for(let C=0;C<32;C++)for(const R of[C,C+1]){const y=R/32,b=.018+y*y*(1.4+Math.sin(E)*.84);p.push(b*Math.cos(E+y*2),y*4.6,b*Math.sin(E+y*2)),M.push(.31+y*.29,.81,1)}}const g=new Rt;g.setAttribute("position",new $e(p,3)),g.setAttribute("color",new $e(M,3));const _=new Vl(g,new Ns({...Pn,vertexColors:!0}));i.add(_),_.position.set(0,.19,.26),i.userData.tick=S=>{const E=S-(i.userData.start??1/0),C=Ve.smoothstep(E,0,2.2);u.forEach((R,y)=>{R.rotation.y=(1-y)*.74+.018*Math.sin(S*.38+y),R.userData.animate(S,C)}),v.rotation.set(S*.51,S*.62,S*.19),v.scale.setScalar(1+Math.sin(C*Math.PI)*.69-C*.77),m.rotation.y=S*.5,x.rotation.x=S,m.position.y=.19+2*C*C,m.scale.setScalar(1-C*.975),_.visible=C>0,_.scale.setScalar(.02+.98*C),_.rotation.y=S*.42,_.material.opacity=(.16+.7*Math.sin(C*Math.PI))*C}}function o_(i){const e=["alpha","beta","proxima"].map((r,s)=>{const o=new Rt,l=new Je([16768141,16750675,16731447][s]),c=new vn(new Float32Array(276),3).setUsage(Is),f=[];for(let d=0;d<92;d++)f.push(...l.clone().multiplyScalar((1-d/92)**1.5));o.setAttribute("color",new $e(f,3)),o.setAttribute("position",c);const u=new Lu(o,new Ns({...Pn,vertexColors:!0,opacity:.87}));return u.frustumCulled=!1,i.add(u),{star:ne[r],line:u,vertices:c,past:Array.from({length:92},()=>$()),count:0}});let t=-1/0;const n=$();return()=>{const r=ne.tris,s=r.d<2e6,a=s&&cn.time-t>=.035;for(const o of e){const{star:l,line:c,past:f,vertices:u}=o;if(c.visible=s,!s){o.count=0;continue}a&&(f.unshift(f.pop().subVectors(l.p,r.p)),o.count=Math.min(o.count+1,f.length-1));for(let d=0;d<=o.count;d++)n.copy(d?f[d-1]:l.delta),d&&n.add(r.delta),n.setLength(1250+14*Math.log1p(n.length())),u.setXYZ(d,n.x,n.y,n.z);u.needsUpdate=!0,c.geometry.setDrawRange(0,o.count+1)}a&&(t=cn.time)}}function l_(i,e,t,n=i){const r=Kx(i),s=i_(i),a=o_(i),o=new bl(16773852,3.45);o.position.set(-4,6,4);const l=new bl(8960767,2);l.position.set(3,-4,-1),i.add(new ku(13492223,6257579,1.17),o,l,e);const c=gx(),f=$();n.add(c);const u=px();e.add(u),u.scale.setScalar(.39);const d=[-1,1].map(I=>{const J=hr(u,4574975,.5,1);return J.position.set(I*.3,-.34,.26),J}),h=new Rt,v=new Float32Array(1080);h.setAttribute("position",new vn(v,3).setUsage(Is));const m=new Vl(h,new Ns({...Pn,color:10079999,opacity:.4}));m.frustumCulled=!1,i.add(m);const x=$(0,0,-1),p=new kt;i.add(p);const M=$x(p),g=M.clone();i.add(g);let _=0,S=0,E=null;const C=$(),R=$(),y=Yx(i,yi,Xn("moon"));function b(I){const J=new kt;if(I.id==="station"){const te=dx(),ue=xx();te.quaternion.copy(Ps),ue.quaternion.setFromRotationMatrix(new _t().lookAt($(0,0,1).applyQuaternion(Ps),$(),$(0,1,0))),J.add(te,ue),J.userData.tick=xe=>{ue.visible=I.d<.11,ue.visible&&ue.userData.tick(xe)}}else I.id==="voyager"?J.add(mx(ai("record.jpg"))):I.id==="tri"?a_(J):I.id==="hole"?n_(J):I.id==="horizon"?J.name="Observable horizon":I.id==="belt"?J.name="Main belt waypoint":I.section===4?r_(J,I):I.kind==="恒星"?t_(J,I):Qx(J,I,t);I.section<3&&(J.userData.kmPerUnit=iu(J)),I.obj=J,i.add(J)}const T=new Map;let L=!1;function z(I,J){let{d:te,r:ue,id:xe}=I;const tt=_>0&&(Ea.includes(xe)||xe==="moon"||xe==="sun"),ht=E?.presentation&&E.target===ne.tris&&(xe==="alpha"||xe==="beta"||xe==="proxima"),Ye=ht||E?.target===I||!(_>.02&&!tt&&I.section<3)&&!(xe==="milky"&&ne.sun.d<It*12)&&(tt||(ue/te>.0012||I.kind==="恒星"&&ue/te>14e-5)&&!(xe==="milky"&&te<ue*.06));if(I.section===4&&xe!=="hole"&&ue/te<.074&&E?.target!==I||!Ye){I.obj&&(I.obj.visible=!1);return}I.obj||b(I);const X=I.obj;if(X.visible=!0,ue/te>.06&&uf(X.userData.maps),X.userData.maps)for(const ge of X.userData.maps)T.set(ge,J);const Q=Math.min(1e3,(1250+14*Math.log1p(te))/Math.max(te,ue));X.position.copy(I.delta).multiplyScalar(Q);const ce=I.section<3?ia(I):1;if(X.scale.setScalar(Q*(xe==="station"||xe==="voyager"?.001:ue*ce)),xe==="moon"&&X.scale.multiplyScalar(1+.7*S),tt){const ge={sun:.21,jupiter:.16,saturn:.105,earth:.076,moon:.03,venus:.074,mercury:.047,mars:.059,neptune:.109,uranus:.111}[xe];X.scale.lerp(C.setScalar(ge*p.scale.x),_),X.position.lerp(R.copy(I.delta).multiplyScalar(p.scale.x/mn),_),xe==="moon"&&(R.subVectors(I.p,ne.earth.p),R.y=0,X.position.addScaledVector(R.normalize(),.177*p.scale.x*_))}if(ht){const ge=Ve.smoothstep(E.p,.14,1),ve=R.subVectors(I.p,ne.tris.p);ve.z-=E.end.length();const Ze=1250+14*Math.log1p(ve.length());X.position.copy(ve).setLength(Ze),X.scale.setScalar(Ze*ue*ge/ve.length()),X.visible=ge>0}else if(E?.target===I&&E.presentation){const{direction:ge,start:ve,end:Ze}=E.presentation,Fe=Ve.smoothstep(E.p,.08,1),D=Ve.lerp(ve,Ze,Fe*Fe),vt=Math.min(te,Math.max(ue,ue/D)),We=Math.min(1e3*vt,1250+14*Math.log1p(vt));X.position.copy(ge).multiplyScalar(We),X.scale.setScalar(We*D*(xe==="station"||xe==="voyager"?.001/ue:1))}else if(E?.target===I&&E.disc){const ge=E.disc,ve=Ve.smoothstep(E.p,0,1),Ze=Math.log(ge.initial/te)/ge.logDistance,Fe=Number.isFinite(Ze)&&Math.abs(ge.logDistance)>.2?Ve.clamp(Ze,0,1):ve;ge.last=Math.max(ge.last,.72*Fe+.28*ve),X.scale.setScalar(X.position.length()*ge.start*Math.exp(ge.logAngle*ge.last))}ht&&!X.visible||(X.userData.kmPerUnit&&(X.userData.kmPerUnit.value=te/Math.max(1e-9,X.position.length()),I.angularRadius=X.scale.x*(xe==="station"?ue*1e3:1)/X.position.length()),X.userData.approach=E?.target===I&&E.presentation?Ve.smoothstep(E.p,.08,.46):0,X.userData.quiet=L,X.userData.tick?.(J))}let G=0,V;function W(I,J,te){if(te){if(te.diagram=_,te.moonBoost=S,te.guided&&!te.dock&&J!=="system"&&I.id!=="belt"&&I.id!=="horizon"&&I.d>te.end.length()*5){const ue=tt=>$().subVectors(tt.p,I.p).sub(te.end).length(),xe=I.r*ia(I,ue)/te.end.length();te.presentation={direction:te.end.clone().normalize().negate(),start:Math.min(xe,I.r/I.d),end:xe}}if(I.section<3&&(Ea.includes(I.id)||I.id==="moon"||I.id==="sun")&&J!=="system"){const ue=ht=>$().subVectors(ht.p,I.p).sub(te.end).length(),xe=I.obj?.visible&&I.angularRadius||ia(I)*I.r/I.d,tt=ia(I,ue)*I.r/te.end.length();te.disc={initial:I.d,start:xe,logAngle:Math.log(tt/xe),logDistance:Math.log(I.d/te.end.length()),last:0}}}V&&(V.userData.focus=null),I.obj||b(I),V=I.obj,V.userData.focus={typhoon:[.903,.605],aurora:[.865,.879],storm:[.647,.373]}[J],uf(I.obj.userData.maps)}function j(I,J,te){c.visible=!e.userData.hideBody&&!I.menu&&(I.active||!e.userData.suit),c.visible&&c.userData.pose(I.active?I.head:e.position,I.active?I.look:e.getWorldDirection(f),I.active?J:null,te,I.active?I.suitRotation:null)}return{draw:z,prepare:W,pose:j,update(I,J,te,ue,xe,tt,ht,Ye=0,X=null){if(E=X,L=J.active&&J.source==="controller",j(J,te,xe),m.visible=tt>.012,m.visible){G=(G+ue*(.14+tt*1.46))%1,m.quaternion.setFromUnitVectors(x,ht),m.material.opacity=tt*(J.active?.37:.68);for(let Fe=0;Fe<180;Fe++){const D=Fe*2.4,vt=(Fe*.61803+G)%1,We=1.4+Fe*.3781%1*4.5;for(let Ne=0;Ne<2;Ne++){const Ee=Fe*6+Ne*3;v[Ee]=Math.cos(D)*We,v[Ee+1]=Math.sin(D)*We,v[Ee+2]=vt*19-15+Ne*(.04+tt*1.85)}}h.attributes.position.needsUpdate=!0}for(const[Fe,D]of T)I-D>(t?4:12)&&(Fe.dispose(),T.delete(Fe));wa.value=I;const Q=ne.sun.d/mn;a(),s(tt),r.visible=!0;const ce=ne.sun.d>It*9e4;if(r.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*Ve.smoothstep(ne.sun.d/It,1e3,38e3)),r.userData.far!==ce){r.userData.far=ce,r.children[0].visible=!ce;for(const Fe of r.children.slice(1))Fe.isPoints?Fe.material.opacity=ce?.32:1:Fe.visible=!ce}if(_=Ve.smoothstep(Math.abs(ne.sun.delta.y)/mn,.32,2.9)*(1-Ve.smoothstep(Q,16,38)),_>0)for(const Fe of Ht)Fe.section===2&&(_*=Ve.smoothstep(Fe.d/Fe.r,10,90));const ge=ne.earth,ve=ne.moon.orbit.offset;if(S=Ve.smoothstep(ge.d,48e3,79e3)*(1-Ve.smoothstep(ge.d,25e4,42e4))*Ve.smoothstep(Math.abs(ge.delta.y),29e3,7e4),E){const Fe=Ve.smoothstep(E.p,0,1);_=E.diagram*(1-Fe)+(E.detail==="system"?Fe:0),S=E.moonBoost*(1-Fe)+(E.detail==="earthMoon"?Fe:0)}if(g.visible=S>.01,g.visible){const Fe=(1250+14*Math.log1p(ge.d))/ge.d;g.position.copy(ge.delta),g.position.y+=ve.y,g.position.multiplyScalar(Fe),g.scale.setScalar(Math.hypot(ve.x,ve.z)*Fe)}y(_,Ye),p.visible=_>.01,p.visible&&(p.scale.setScalar(1260/Math.max(Q,3)),M.position.subVectors(ne.earth.p,ne.sun.p).divideScalar(mn),M.position.y+=ne.moon.orbit.offset.y/mn,M.scale.setScalar(.186),p.position.copy(ne.sun.delta).multiplyScalar(p.scale.x/mn));const Ze=Math.min(1,e.aspect/1.26);u.position.set(-1.42*e.aspect,-.85+.026*Math.sin(I*1.4),-3.6),u.scale.setScalar(.39*Ze),u.rotation.set(-.35-xe*.44,.6,-.32+.045*Math.sin(I*.97)),u.visible=!J.active&&e.userData.suit&&!e.userData.cabin&&!xe,d.forEach(Fe=>{Fe.scale.set(.38,.52+xe*.82,1),Fe.material.opacity=.72+xe*.95})}}}const c_=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((i,e)=>(e?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(t=>i+"-"+t));function u_(){const i=new kt,e=new Jn(1,10,8),t=new Kt({roughness:.68}),n=[0,1].map(()=>{const h=new xr(e,t,32);return h.frustumCulled=!1,h.instanceMatrix.setUsage(Is),i.add(h),h}),r=new Je,s=new Ut,a=new U(0,1,0),o=new U,l=o.clone(),c=o.clone(),f=o.clone(),u=o.clone();function d(h,v,m,x,p){for(const g of n)g.visible=!1;for(const g of x||m){let C=function(R,y,b,T){s.scale.set(y,b,T),s.updateMatrix(),S.setMatrixAt(E,s.matrix),S.setColorAt(E++,r.setHex(R))};var M=C;const _=x?g.s:g;if(!x&&!_.hand)continue;const S=n[_.handedness==="left"?0:1];let E=0;if(_.hand){const R=T=>{const L=_.hand.get(T);return L&&h.getJointPose(L,v)?.transform.position},y=R("wrist"),b=R("middle-finger-phalanx-proximal");if(!y||!b)continue;f.copy(y),u.subVectors(b,f).normalize();for(const T of c_){o.copy(f);for(let L=0;L<T.length;L++){const z=R(T[L]);if(!z)break;l.copy(z);const G=L<2?.019:.0115;s.position.lerpVectors(o,l,.5),s.quaternion.setFromUnitVectors(a,c.subVectors(l,o).normalize()),C(L===T.length-1?6385798:14936559,G,o.distanceTo(l)*.5+.009,G),o.copy(l)}}}else{const R=_.gripSpace&&h.getPose(_.gripSpace,v)?.transform;if(!R)continue;s.position.copy(R.position),s.quaternion.copy(R.orientation),C(14476780,.05,.065,.052),u.set(0,.6,-.8).applyQuaternion(s.quaternion),f.copy(s.position).addScaledVector(u,-.053)}p&&f.distanceToSquared(p)<.2**2||(s.quaternion.setFromUnitVectors(a,u),s.position.copy(f).addScaledVector(u,-.065),C(15265268,.058,.105,.058),s.position.copy(f),C(3820381,.055,.026,.055),s.position.addScaledVector(u,-.024),C(6583948,.054,.013,.054),S.userData.wrist||(S.userData.wrist=new U),S.userData.wrist.copy(f),S.count=E,S.visible=!0,S.instanceMatrix.needsUpdate=S.instanceColor.needsUpdate=!0)}}return{group:i,draw:d}}const Mo=new U,vs=new U,Hc=new En;function h_(i,e,t,n=0){if(Hc.copy(i.quaternion).invert(),vs.subVectors(e,i.position).applyQuaternion(Hc),Mo.copy(t).applyQuaternion(Hc),Mo.z>=-.001||vs.z<=0)return 1/0;const r=-vs.z/Mo.z;return vs.addScaledVector(Mo,r),Math.abs(vs.x)<=i.scale.x/2+n&&Math.abs(vs.y)<=i.scale.y/2+n?r:1/0}function f_(i){const e=new i.Vector3,t=new i.Vector3;let n=null,r=null;function s(){n=r=null}function a(o,l,c,f,u){let d=!1,h=!1;for(const v of f){if(!v.hand)continue;const m=S=>{const E=v.hand.get(S);return E&&l.getJointPose(E,c)?.transform.position},x=m("wrist"),p=m("index-finger-phalanx-proximal"),M=m("index-finger-tip");if(!x||!p||!M)continue;const g=v.handedness==="right"?n:r;if(!(p.y>u.y-(g==null?.32:.39))||Math.hypot(p.x-u.x,p.z-u.z)<.16)continue;if(v.handedness==="left"){h=!0;continue}if(v.handedness!=="right")continue;const _=Math.hypot(x.x-p.x,x.y-p.y,x.z-p.z);e.subVectors(M,p),_>.03&&_<.16&&e.length()>_*(g==null?.56:.45)&&(e.normalize(),n==null?t.copy(e):t.lerp(e,.48).normalize(),d=!0)}return d?(n??=o,h?r??=o:r=null,o-n<180?null:{direction:t,boost:r!=null&&o-r>=180}):(s(),null)}return{sample:a,reset:s}}function up(i){return i.targetRayMode==="tracked-pointer"&&!i.hand&&(i.gamepad||i.gripSpace)&&!i.profiles?.some(e=>e.includes("hand-select")||e.includes("hand-track"))}function d_(){const i=new Map;let e=null;function t(){i.clear(),e=null}function n(r,s,a,o,l=null,c=null){const f=[];for(const h of i.keys())o.includes(h)||i.delete(h);for(const h of o){if(!up(h))continue;const v=s.getPose(h.targetRaySpace,a)?.transform;if(!v){i.delete(h);continue}const m=h.gripSpace&&s.getPose(h.gripSpace,a)?.transform||v,{position:x,orientation:p}=m;let M=i.get(h);M||(M={p:x,q:p,last:-1/0},i.set(h,M));const g=Math.hypot(x.x-M.p.x,x.y-M.p.y,x.z-M.p.z),_=Math.abs(p.x*M.q.x+p.y*M.q.y+p.z*M.q.z+p.w*M.q.w),S=c&&x.y>c.y-.49&&Math.hypot(x.x-c.x,x.z-c.z)>.12,E=r-M.last<2800||h===e&&S,C=E?g>.008||_<.9998:g>.035||_<.996,R=h.gamepad?.buttons||[],y=h.gamepad?.axes||[],b=h===l||R.some(L=>L.pressed||L.value>.15),T=b||R.some(L=>L.touched)||y.some(L=>Math.abs(L)>.18);if((C||T)&&(M.last=r,M.p=x,M.q=p),E||C||T){const L=R[0]?.pressed||h===l?5:R[5]?.pressed?4:h===e?3:b?2:1;f.push({s:h,ray:v,buttons:R,axes:y,priority:L})}}let u=null;for(const h of f)(!u||h.priority>u.priority||h.priority===u.priority&&h.s===e)&&(u=h);const d=e!==(u?.s??null);return e=u?.s??null,{pointer:u,active:f,changed:d}}return{sample:n,reset:t}}const p_=1e3,m_=.73,g_=.075,v_=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],x_=i=>i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z);function __(i,e,t){if(!e.hand||e.handedness!=="left"&&e.handedness!=="right")return null;let n;try{n=v_.map(R=>{const y=e.hand.get(R);return y?i.getJointPose?.(y,t)?.transform.position:null})}catch{return null}if(!n.every(x_))return null;const[r,s,a,o,l,c]=n,f=a.x-o.x,u=a.y-o.y,d=a.z-o.z,h=s.x-r.x,v=s.y-r.y,m=s.z-r.z,x=Math.hypot(f,u,d),p=Math.hypot(h,v,m);if(x<.025||x>.16||p<.025||p>.19)return null;const M=u*m-d*v,g=d*h-f*m,_=f*v-u*h,S=Math.hypot(M,g,_);if(S<x*p*.45)return null;const E=g/S*(e.handedness==="left"?-1:1),C=(R,y)=>{const b=R.x-y.x,T=R.y-y.y,L=R.z-y.z;return(b*h+T*v+L*m)/p>=p*.37};return{normalY:E,openFingers:C(l,s)&&C(c,a),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function y_(){let i=null,e=null,t=0,n=null;const r=()=>{i=null,e=null,n=null,t=0};function s(a,o,l,c,f){let u=null,d=null,h=!1;const v=f.position,m=f.matrix,x=-(m?.[8]??0),p=-(m?.[10]??1),M=Math.hypot(x,p);for(const _ of c){const S=__(o,_,l);if(!S)continue;h=!0;const{point:E,normalY:C,openFingers:R}=S,y=E.x-v.x,b=E.z-v.z,T=E.y-v.y,L=M<.2||(y*x+b*p)/M>.1,z=R&&C>=m_&&T>=-.67&&T<=.24&&L&&Math.hypot(y,b)<1.05;_.handedness===n&&!z&&(n=null),!(_.handedness===n||!z)&&(!u||_===i)&&(u=_,d=E)}if(!u)return i=null,e=null,{tracked:h,progress:0,anchor:null,open:!1};(i!==u||!e||a<t||Math.hypot(d.x-e.x,d.y-e.y,d.z-e.z)>g_)&&(i=u,e=d,t=a);const g=Math.max(0,Math.min(1,(a-t)/p_));return g===1?(n=u.handedness,i=null,e=null,{tracked:h,progress:g,anchor:d,open:!0}):{tracked:h,progress:g,anchor:d,open:!1}}return{reset:r,sample:s}}function hf(){let i=null,e=0,t=!1;return(n,r,s=!1)=>{(i!==n||r<e)&&(i=n,e=r,t=!1);const a=i==null?0:Math.min(1,(r-e)/1e3),o=i!=null&&!t&&(s||a===1);return o&&(t=!0),{progress:a,fire:o}}}function Gc(i,e){return Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)}function M_(i,e,t,n){const r=d=>{const h=e.hand.get(d);return h&&i.getJointPose(h,t)?.transform.position},s=r("thumb-tip"),a=r("index-finger-tip"),o=r("index-finger-metacarpal"),l=r("pinky-finger-metacarpal"),c=r("wrist"),f=r("middle-finger-phalanx-proximal"),u=c&&f?Gc(c,f):o&&l?Gc(o,l):0;return!!(s&&a&&u>.025&&Gc(s,a)/u<(n?.46:.28))}const mi=i=>et(i.split("|")[0]),Ar=Math.PI*2,ff=i=>Math.abs(i)>.18?i:0;function S_(i,e,t,n,r){const[s,a,o]=r.colors,l=new i.Group,c=new i.PerspectiveCamera(60,1,.045,n.far);c.layers.mask=n.layers.mask,l.add(c),r.gloves&&l.add(r.gloves.group),l.renderOrder=1e4;const f=()=>new i.Vector3,u=f(),d=f(),h=f(),v=f(),m=f();let x;const p=new i.Quaternion,M=new i.Vector3(0,1,0),g=new i.Quaternion,_=f().set(1,0,0),S=y_(),E=hf(),C=hf(),R=new Map,y=d_();let b=null;const T={head:f(),look:f(),suitRotation:p,stickFlight:!1,orientation:new i.Quaternion,rayOrigin:f(),rayDirection:f(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:Ha,draw:Zr};T.openMenu=()=>{x&&Li(x)};let L,z=!1,G=0,V=!0,W=!1,j=!1,I=!1,J=!1,te=!1,ue=-1,xe=-1/0,tt,ht,Ye,X=null,Q;const ce=document.createElement("button");ce.type="button",ce.className="pico-enter";const ge=mi("进入全空间|Enter VR");ce.textContent=ge,ce.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${a};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${o};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`,ce.title=mi("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),ce.setAttribute("aria-label",ge+" · "+ce.title),ce.onpointerdown=_e=>_e.stopPropagation(),ce.onclick=async _e=>{if(_e.stopPropagation(),z||L)return;z=!0,ce.textContent=mi("连接中…|Connecting…");let Me;try{if(Me=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:e.backend?.isWebGPUBackend?["webgpu"]:[]}),L=Me,L.supportedFrameRates?.includes(90)&&L.updateTargetFrameRate?.(90).catch(()=>{}),tt=e.xr.enabled,ht=e.autoClear,L.addEventListener("end",D,{once:!0}),L.addEventListener("visibilitychange",Fe),L.addEventListener("selectstart",vt),e.xr.enabled=!0,e.xr.setReferenceSpaceType("local"),e.xr.setFramebufferScaleFactor(r.resolution??.72),await e.xr.setSession(L),e.xr.setFoveation?.(.65),L!==Me)return;Ye=e.xr.getReferenceSpace(),Ye.addEventListener?.("reset",Fe),V=!0,T.turn=T.pitch=0,G=0,t.add(l),T.active=!0,ce.style.display="none",r.enter?.()}catch(Ie){console.warn("PICO XR",Ie),Me&&await Me.end().catch(()=>{}),ce.style.display="block",ce.textContent=mi("重试全空间|Retry VR")}finally{z=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(_e=>{_e&&document.body.append(ce)}).catch(()=>{});const ve=f_(i);function Ze(){ve.reset(),R.clear(),T.x=T.y=T.drive=T.steer=T.thrust=0,T.action=T.pressed=T.grip=!1,j=!0,T.primaryHeld=W=te=J=!1,X=null,E(null,0),C(null,0),S.reset()}function Fe(){y.reset(),b=null,Ze(),V=!0,T.menu=!1,T.source="head",r.release?.()}function D(){L.removeEventListener("visibilitychange",Fe),L.removeEventListener("selectstart",vt),Ye?.removeEventListener?.("reset",Fe),Ye=L=null,T.active=!1,Fe(),l.removeFromParent(),e.xr.enabled=tt,e.autoClear=ht,ce.textContent=ge,ce.style.display="block",r.leave?.()}function vt(_e){const Me=_e.inputSource;if(!(!T.active||!Ye||L.visibilityState!=="visible")){if(up(Me)){b=Me;return}Me.hand||T.source==="controller"||(X=_e.frame.getPose(Me.targetRaySpace,Ye)?.transform,J=!0)}}function We(_e,Me,Ie){const re=new i.Mesh(_e,new i.MeshBasicMaterial({color:Me,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:i.DoubleSide}));return re.frustumCulled=!1,re.renderOrder=1e4+Ie,l.add(re),re}function Ne(_e,Me,Ie,re,Ke){const St=document.createElement("canvas");St.width=_e,St.height=Me;const Di=We(new i.PlaneGeometry(Ie,re),16777215,Ke),xn=new i.CanvasTexture(St);return xn.colorSpace=i.SRGBColorSpace,xn.generateMipmaps=!1,xn.minFilter=i.LinearFilter,Di.material.map=xn,{m:Di,c:St.getContext("2d"),map:xn}}function Ee(_e,Me,Ie,re,Ke){_e.add(Me),Me.position.set(Ie,re,Ke)}const ut=new i.Group,Te=new i.Group;l.add(ut,Te),ut.renderOrder=Te.renderOrder=1e4;const nt=We(new i.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);nt.rotation.x=Math.PI/2,Ee(ut,nt,0,0,0);const Vt=We(new i.TorusGeometry(.083,.004,6,48),a,2);Ee(ut,Vt,0,0,.024);const Nt=Ne(256,256,.145,.145,3);Ee(ut,Nt.m,0,0,.027);const P=!!r.atlas,w=P?912:640,B=P?560:0,Y=1152+B,ie=Y*1.08/1152,q=w*1.08/1152,De=Ne(Y,w,ie,q,1);Ee(Te,De.m,0,0,0);const le=Ne(192,192,.058,.058,9),Re=new i.Line(new i.BufferGeometry().setFromPoints([f(),f()]),new i.LineBasicMaterial({color:a,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));Re.frustumCulled=!1,Re.renderOrder=10008,l.add(Re);const Le=f(),oe=f();T.placeCursor=_e=>{if(le.m.position.copy(Le).addScaledVector(oe,_e),le.m.scale.setScalar(Math.max(.55,_e*.53)),Re.visible){const Me=Re.geometry.attributes.position;Me.setXYZ(0,...Le),Me.setXYZ(1,...le.m.position),Me.needsUpdate=!0}};const de=Ne(192,192,.14,.14,10),ze=Ne(192,192,.068,.068,8);ut.visible=Te.visible=le.m.visible=de.m.visible=ze.m.visible=!1;function Ue(_e,Me){const Ie=_e.c;Ie.translate(Me/2,Me/2),Ie.scale(Me/100,Me/100),Ie.lineJoin=Ie.lineCap="round",Ie.lineWidth=4,Ie.strokeStyle=o,Ie.shadowColor=a,Ie.shadowBlur=14,Ie.stroke(new Path2D(r.icon)),_e.map.needsUpdate=!0}Ue(Nt,256),Ue(ze,192);function pe(_e,Me){const Ie=Math.round(Me*60);if(_e.last===Ie)return;_e.last=Ie;const re=_e.c;re.clearRect(0,0,192,192),re.beginPath(),re.arc(96,96,76,0,Ar),re.strokeStyle=s,re.lineWidth=18,re.stroke(),re.strokeStyle=o,re.lineWidth=5,re.stroke(),re.beginPath(),re.arc(96,96,76,-Math.PI/2,Ar*Me-Math.PI/2),re.strokeStyle=a,re.lineWidth=14,re.stroke(),_e===le&&(re.beginPath(),re.arc(96,96,14,0,Ar),re.fillStyle=o,re.fill(),re.strokeStyle=s,re.lineWidth=5,re.stroke()),_e.map.needsUpdate=!0}const Qe=P?9:3,se=[...r.actions,...Array(Qe-3).fill(["",()=>{}]),["回正|Recenter",()=>{T.turn=T.pitch=0,V=!0,Pi()}],["收起|Close",Pi],["退出全空间|Exit VR",()=>L?.end()]].map(([_e,Me],Ie)=>({text:mi(_e),run:Me,x:B+36+Ie%3*364,y:P?[106,246,520,660][Math.floor(Ie/3)]:Ie<3?116:372,w:352,h:P?122:136}));let he="",ye=!1,ae=!1,Z=!1;const we=B+212,je=728,Mt=B+176,ft=91;function $n(_e){const Me=r.page?.();if(Me)for(const[A,[N,k]]of Me.actions.entries())se[A].text=N,se[A].run=k;ye=!!Me?.chart,ae=Me?.slider!=null,ze.m.visible=!ye;const Ie=String(Me?.chart?.image.naturalWidth)+_e+T.source+(Me?.object?.id??"")+(Me?.range??"")+(Me?.title??"")+(Me?.hint??"")+se.map(A=>A.text).join();if(he===Ie)return;he=Ie;const re=De.c;re.clearRect(0,0,Y,w);function Ke(A,N,k,H,O,ee,fe){re.beginPath(),re.roundRect(A,N,k,H,O),re.fillStyle=ee,re.fill(),re.lineWidth=4,re.strokeStyle=fe,re.stroke()}function St(A,N,k,H,O,ee){re.fillStyle=O,re.font="600 "+H+"px system-ui,sans-serif",re.textAlign="center",re.textBaseline="middle",re.fillText(et(A),N,k,ee)}if(Ke(6,6,Y-12,w-12,r.sides===4?12:58,s,a),St(Me?.title||mi(r.title),B+576,61,46,o,1e3),P){Ke(28,28,525,w-56,34,"#102d40","#245062");const A=Me.object;St(Me.article?"目标档案":"当前位置",290,87,32,a,438);const N=Me.color,k=re.createRadialGradient(256,173,7,293,224,109);k.addColorStop(0,"#ffffff"),k.addColorStop(.33,N),k.addColorStop(1,"#061522"),re.fillStyle=k,re.beginPath(),re.arc(290,219,90,0,Ar),re.fill(),re.strokeStyle=a,re.lineWidth=3,re.beginPath(),re.ellipse(290,219,163,47,-.34,0,Ar),re.stroke(),St(A.name,290,366,55,o,468),St(A.kind+"   ·   "+Me.range,290,429,32,a,466),re.textAlign="left",re.textBaseline="middle",re.fillStyle=o,re.font="34px system-ui,sans-serif";let H="",O=508;for(const ee of et(A.info))re.measureText(H+ee).width>446&&(re.fillText(H,70,O),H="",O+=49),H+=ee;re.fillText(H,70,O),St(T.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   抬右手推进",290,828,30,a,452)}if(Me?.chart){const{image:A,sites:N,point:k}=Me.chart;A.naturalWidth&&re.drawImage(A,Mt,ft,800,400);for(const H of[...N,k])re.beginPath(),re.arc(Mt+400+H.lon*800/360,ft+200-H.lat*400/180,H===k?15:6,0,Ar),re.fillStyle=a,re.strokeStyle="#ffcc68",re.lineWidth=5,H===k?re.stroke():re.fill()}if(ae){for(const[N,k]of[[0,B+36],[2,B+980]])Ke(k,106,136,122,28,N===_e?a:s,a),St(se[N].text,k+68,167,55,N===_e?s:o,110);Ke(we,146,je,9,5,"#244d61","#244d61");const A=Me.slider*je;re.fillStyle=a,re.fillRect(we,146,A,9),re.beginPath(),re.arc(we+A,150,_e===1?21:16,0,Ar),re.fill();for(const[N,k]of["0.01×","0.1×","1×","10×","100×"].entries())St(k,we+N*je/4,205,27,o,105)}for(const[A,N]of se.entries()){if(ae&&A<3||ye&&A<6||!N.text)continue;Ke(N.x,N.y,N.w,N.h,r.sides===4?8:36,A===_e?a:s,A===_e?o:a);const k=N.text.split(`
`);St(k[0],N.x+N.w/2,N.y+N.h/2-(k[1]?21:0),41,A===_e?s:o,320),k[1]&&St(k[1],N.x+N.w/2,N.y+N.h/2+25,28,A===_e?s:a,329)}const Di={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[T.source];ye||St(mi(Di)+"  ·  "+mi(T.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),B+543,w/2,33,a,300),ye||St(mi("移出 1 秒收起|Aim away 1 s to hide"),B+901,w/2,29,a,358);const xn=et(Me?.hint)||mi(T.source==="controller"&&r.controllerHint||r.hint);if(Me?.article)St("选择「飞往目标」启航   ·   从星图选择其他目的地",B+576,w-72,31,a,1030);else if(xn.length<=34)St(xn,B+576,w-72,31,o,1050);else{const A=Math.ceil(xn.length/2);St(xn.slice(0,A),B+576,w-92,29,o,1050),St(xn.slice(A),B+576,w-52,29,o,1050)}De.map.needsUpdate=!0}const Tn=new i.Quaternion,_r=f(),Vn=f();function Os(_e,Me){if(Tn.copy(_e.quaternion).invert(),_r.copy(Me.position).sub(_e.position).applyQuaternion(Tn),Vn.set(0,0,-1).applyQuaternion(Me.orientation).applyQuaternion(Tn),Vn.z>=-.001||_r.z<=0)return-2;if(h.copy(_r).addScaledVector(Vn,-_r.z/Vn.z),_e===ut)return h.lengthSq()<.0225?6:-2;const Ie=(h.x/ie+.5)*Y,re=(.5-h.y/q)*w;return Ie<0||re<0||Ie>Y||re>w?-2:ae&&(Z||re>=106&&re<=228)?(T.fraction=Math.max(0,Math.min(1,(Ie-we)/je)),Z||Ie>=we-32&&Ie<=we+je+32?1:Ie>=B+36&&Ie<=B+172?0:Ie>=B+980&&Ie<=B+1116?2:-1):ye&&re<512?(T.mapX=(Ie-Mt)/800,T.mapY=(re-ft)/400,T.mapX>=0&&T.mapX<=1&&T.mapY>=0&&T.mapY<=1?0:-1):se.findIndex(Ke=>Ke.text&&Ie>=Ke.x&&Ie<=Ke.x+Ke.w&&re>=Ke.y&&re<=Ke.y+Ke.h)}function Jr(_e,Me,Ie,re,Ke){_e.quaternion.copy(Me.orientation),_e.position.set(Ie,re,Ke).applyQuaternion(_e.quaternion).add(u)}function Pi(){T.menu=!1,Z=!1,j=!0,E(null,0),C(null,0),ue=-1}function Li(_e){Pi(),T.menu=!0,r.menuOpen?.(),Jr(Te,_e,0,0,-1.25),r.release?.()}function Ha(_e,Me=e.xr.getFrame()){if(!T.active||!Me||!Ye)return!1;const Ie=Me.getViewerPose(Ye)?.transform;if(!Ie||L.visibilityState!=="visible")return Fe(),!1;u.copy(Ie.position),x=Ie,T.dt=G?Math.min(.05,Math.max(0,(_e-G)/1e3)):0,(_e-G>550||G>_e)&&(Ze(),r.release?.()),G=_e,V&&(v.copy(u),Jr(ut,Ie,.87,-.56,-1.26),ut.quaternion.setFromUnitVectors(d.set(0,0,1),h.subVectors(u,ut.position).normalize()),V=!1);const re=Array.from(L.inputSources),{pointer:Ke,active:St,changed:Di}=y.sample(_e,Me,Ye,re,b,u);r.gloves?.draw(Me,Ye,re,Ke?St:null,u);const xn=!!Ke&&b===Ke.s;b=null,Di&&(Ze(),j=!Ke,r.release?.());let A={},N,k=!1,H=!1,O=!1,ee=!1,fe=!1,Ce=!1,Se=!1,Ge=0,qe=0,Oe=0,ct=0;const dt=T.menu?Te:ut;if(Ke){ee=!!Ke.buttons[0]?.pressed||xn,fe=!!Ke.buttons[5]?.pressed;for(const{s:on,buttons:yr,axes:Bs}of St)if(Se||=!!yr[3]?.pressed,O||=!!yr[4]?.pressed,Ce||=!!yr[1]?.pressed,Bs.length>=2){const eh=ff(Bs[Bs.length-2]),th=-ff(Bs[Bs.length-1]);on.handedness==="right"?(Oe=eh,ct=th):(Ge=eh,qe=th)}}else for(const on of re)if(on.hand){const yr=M_(Me,on,Ye,R.get(on));R.set(on,yr),on.handedness==="left"?H||=yr:k||=yr}else on.targetRayMode==="gaze"&&(N=Me.getPose(on.targetRaySpace,Ye)?.transform);H||k?S.reset():Ke||(A=S.sample(_e,Me,Ye,re,Ie));const Ct=H||k||fe||ee||J,Pt=Ct&&!W,bt=(H||fe)&&!T.primaryHeld;T.primaryHeld=H||fe,W=Ct,!Ct&&!Ce&&!Ge&&!qe&&(j=!1);const ke=O&&!te;te=O;const Et=Ke?.ray||X||N||Ie;T.source=Ke?"controller":X?"select":N?"gaze":"head",Ct||(Z=!1);const it=Ke&&!T.menu?-2:Os(dt,Et),en=it!==-2,Ui=(Pt||J)&&(!j||Di&&!!Ke);X=null,J=!1;const an=E(!Ke&&it>=0?T.source+it:null,_e,Ui);ke?T.menu?Pi():Li(Ie):T.menu?C(en?null:"away",_e).fire?Pi():Z&&it===1?se[1].run():it>=0&&(Ke?Ui:an.fire)&&(Z=ae&&it===1&&Ct,r.feedback?.(),xe=_e,se[it].run(),it<Qe&&r.dismiss?.()&&Pi(),j=!0):A.open?Li(Ie):an.fire&&Li(Et);const fi=dt===(T.menu?Te:ut)&&en;if(ue=fi?it:-1,ut.visible=!T.menu&&!Ke,Te.visible=T.menu,Vt.scale.setScalar(1+.05*Math.sin(_e*.003)),Nt.m.position.z=.031+.006*Math.sin(_e*.003),ze.m.visible=T.menu,T.menu&&($n(ue),Jr(ze.m,Ie,0,0,-1.16),ze.m.rotateZ(.14*Math.sin(_e*.004)),ze.m.scale.setScalar(1+.1*Math.sin(_e*.005)+(_e-xe<230?.2:0))),T.trackingLabel=!T.menu&&!en&&!A.anchor&&!ke,Re.visible=!!Ke,Le.copy(Et.position),oe.set(0,0,-1).applyQuaternion(Et.orientation),le.m.visible=fi||T.menu||!!Ke,le.m.visible){const on=fi?h.applyQuaternion(dt.quaternion).add(dt.position).distanceTo(Et.position):T.menu?1.24:3;T.placeCursor(on),le.m.quaternion.copy(Ie.orientation),pe(le,fi?an.progress:0)}de.m.visible=!T.menu&&!!A.anchor,de.m.visible&&(de.m.position.copy(A.anchor),de.m.position.y+=.055,de.m.quaternion.copy(Ie.orientation),pe(de,A.progress));const pt=!T.menu&&!j&&!en&&!A.anchor&&!ke;T.quick=pt&&Se&&!I,I=Se;const _n=on=>Math.sign(on)*Math.pow(Math.max(0,(Math.abs(on)-.18)/.82),1.45);if(pt&&Ke){const on=Math.min(T.dt,.03333333333333333);T.turn-=_n(Oe)*on*.79,T.pitch=i.MathUtils.clamp(T.pitch+_n(ct)*on*.62,-1.48,1.48)}n.getWorldDirection(m);const wn=Math.atan2(-m.x,-m.z)+T.turn;p.setFromAxisAngle(M,wn).multiply(g.setFromAxisAngle(_,T.pitch)),l.quaternion.copy(p),l.position.copy(n.position).sub(h.copy(v).applyQuaternion(p)),T.orientation.copy(Ie.orientation).premultiply(p),T.head.copy(u).applyQuaternion(p).add(l.position),T.look.set(0,0,-1).applyQuaternion(T.orientation),T.rayOrigin.copy(Le).applyQuaternion(p).add(l.position),T.rayDirection.copy(oe).applyQuaternion(p),d.copy(oe),T.aim=Math.atan2(d.x,-d.z)-T.turn,T.aim=Math.atan2(Math.sin(T.aim),Math.cos(T.aim)),T.elevation=d.y,T.action=pt&&(H||fe||T.source==="select"),T.pressed=!ee&&pt&&(bt||T.source==="select");const tn=pt&&!Ke&&!k&&!H&&!r.guided?.()&&T.source!=="select";tn||ve.reset();const jt=tn&&ve.sample(_e,Me,Ye,re,u);jt&&T.rayDirection.copy(jt.direction).applyQuaternion(p),T.grip=pt&&(Ce||!!jt?.boost),T.stickFlight=pt&&!!Ke&&!ee,T.steer=pt&&!ee?Ge:0,T.thrust=pt?ee||jt?1:qe:0;const Kr=Math.cos(T.aim),di=Math.sin(T.aim);return T.x=T.steer*Kr+T.thrust*di,T.y=T.thrust*Kr-T.steer*di,T.drive=T.steer||(T.thrust?Math.sign(T.aim)*Math.min(1,Math.max(0,Math.abs(T.aim)-.09)*1.6):0),Q=e.getRenderTarget(),e.xr.enabled=!1,r.input?.(T),!0}function Zr(){if(!T.active)return;if(l.updateMatrixWorld(!0),e.getRenderTarget()!==Q&&e.setRenderTarget(Q),e.xr.enabled=!0,e.autoClear=!0,!e.reversedDepthBuffer||!e.backend?.isWebGLBackend){e.render(t,c);return}const _e=e.xr,Me=_e.cameraAutoUpdate;_e.updateCamera(c);for(const Ie of _e.getCamera().cameras){const{near:re,far:Ke,projectionMatrix:St}=Ie;St.elements[10]=re/(Ke-re),St.elements[14]=re*Ke/(Ke-re),Ie.projectionMatrixInverse.copy(St).invert()}_e.cameraAutoUpdate=!1;try{e.render(t,c)}finally{_e.cameraAutoUpdate=Me}}return T}const K=i=>document.getElementById(i);document.documentElement.lang=wi;document.title=et(document.title);Cl(K("hud"));Cl(K("panel"));Cl(K("startup"));if(!wi.startsWith("zh")){for(const i of Ht){const e=Bt.findIndex(([t])=>t===i.id);i.info=nh[i.id]||Bt[e][1]}for(const i of qi)i.info=nh[i.id]||Bt.find(e=>e[2]===i.id)[1]}const Pe=new Nx,Kl=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),ji=new Gd({logarithmicDepthBuffer:!0,antialias:!Kl,powerPreference:"high-performance",alpha:!1});document.body.prepend(ji.domElement);const Aa=ji.domElement,On=new _d,lt=new Nn(60,1,.036,6e3);lt.rotation.order="YXZ";lt.userData.suit=!0;let Co=Math.min(devicePixelRatio,Kl?1:1.6);function $l(){ji.xr.isPresenting||(ji.setPixelRatio(Co),ji.setSize(innerWidth,innerHeight),lt.aspect=innerWidth/innerHeight,lt.fov=lt.aspect<1?82:60,lt.updateProjectionMatrix())}$l();window.addEventListener("resize",$l);const mr=new kt;On.add(mr);const Po=l_(mr,lt,Kl,On);On.background=mr.background;let Be=null,qn=null,au=-1;const b_=Lx(On);let Or=!0,Nr=null,Ql=!1,Si,wl=!1,st=ne.station,or=0;const E_={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},ec=i=>E_[i.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][i.section],cr=new Set;function Ds(){cr.clear(),Nr=null,Ql=!1}window.addEventListener("blur",Ds);document.addEventListener("visibilitychange",Ds);function Br(i){const e=K("power");e.value=String(i),e.style.setProperty("--level",(3+Number(e.value))/7*100+"%"),Pe.throttle=10**e.value,Pe.locate(),K("factor").textContent="×"+Number(Pe.throttle.toPrecision(2))}K("less").onclick=()=>Br(Number(K("power").value)-.5);K("more").onclick=()=>Br(Number(K("power").value)+.5);K("power").oninput=i=>Br(i.target.value);Aa.onwheel=i=>Br(Number(K("power").value)-Math.sign(i.deltaY)*.18);Aa.onpointerdown=i=>{if(!K("panel").hidden){Ri();return}Nr=[i.clientX,i.clientY],Aa.setPointerCapture(i.pointerId)};Aa.onpointermove=i=>{Nr&&(lt.rotation.y-=(i.clientX-Nr[0])*.004,lt.rotation.x=Ve.clamp(lt.rotation.x-(i.clientY-Nr[1])*.004,-1.57079,1.57079),Nr=[i.clientX,i.clientY])};Aa.onlostpointercapture=()=>Nr=null;K("fly").onpointerdown=i=>{Ql=!0,i.currentTarget.setPointerCapture(i.pointerId)};K("fly").onlostpointercapture=()=>Ql=!1;window.onkeydown=i=>{if(i.code==="Escape"){Ri(),Ti();return}i.target.id==="orbitRate"||i.repeat||(i.code==="KeyR"&&K("panel").hidden&&gp(),i.code==="KeyM"&&(K("panel").hidden?Va():Ri()),i.code==="KeyH"&&(K("hud").hidden=!K("hud").hidden),i.code==="KeyF"&&(wl=!wl,yp()),i.code==="KeyV"&&hp(),i.code==="Space"&&(Ti(),i.preventDefault()),i.code==="Home"&&Kn(ne.station),K("panel").hidden&&cr.add(i.code))};window.onkeyup=i=>cr.delete(i.code);const Yu=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+i+"</svg>",ju={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function zs(i,e,t,n=!1){const r=document.createElement("button");r.id=i,r.title=et(e),r.setAttribute("aria-label",et(e)),r.innerHTML=Yu(ju[i]),r.onclick=t,r.classList.toggle("active",n),K("tools").append(r)}function hp(){lt.userData.suit=!lt.userData.suit,K("suit").classList.toggle("active",lt.userData.suit)}function fp(){Or=!Or,K("labels").classList.toggle("active",Or)}zs("labels","天体标注",fp,!0);zs("suit","切换第一 / 第三人称 (V)",hp,!0);zs("sound","背景音乐与音效",dp,!0);zs("settings","飞行设置",()=>{Ki(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`);const i=document.createElement("select");i.id="languages",i.setAttribute("aria-label","Language");for(const[n,r]of["简体中文","繁體中文","English","Español","Français","Deutsch","日本語","한국어"].entries())i.add(new Option(r,uu[n]));i.value=wi,i.onchange=()=>{try{localStorage.setItem("picopako.language",i.value)}catch{}const n=new URL(location.href);n.searchParams.set("lang",i.value),location.replace(n)},K("content").prepend(i);const e=K("orbitRate");function t(){e.value=Rn.fraction,e.style.setProperty("--level",e.value*100+"%"),K("rateValue").value=(cn.rate?"":et("暂停")+" · ")+Rn.label,e.setAttribute("aria-valuetext",K("rateValue").value),K("freeze").textContent=et(cn.rate?"暂停运转":"继续运转")}e.oninput=()=>{Rn.set(+e.value),t()},K("freeze").onclick=()=>{Rn.pause(),t()},K("normalRate").onclick=()=>{Rn.set(.5),t()},K("slower").onclick=()=>{Rn.nudge(-1),t()},K("faster").onclick=()=>{Rn.nudge(1),t()},t(),K("body").onclick=()=>{lt.userData.hideBody=!lt.userData.hideBody,Ri()}});zs("help","操作指南",R_);zs("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Ca("当前浏览器不支持全屏")));K("atlas").innerHTML=Yu(ju.map)+et("星图导航");K("atlas").onclick=Va;K("here").onclick=()=>Be?Ki("<small>"+Be.site.coords+"</small><h2>"+Be.site.name+"</h2><p>"+Be.site.info+"</p>"+Ju(Pa(st))):Ku(st);K("stop").onclick=Ti;K("close").onclick=Ri;let jn,Fr=!0;function tc(){!Fr||!window.AudioContext||(jn||(jn=Sx()),jn.enable(!0))}function dp(){Fr=!Fr,Fr?tc():jn?.enable(!1),K("sound").classList.toggle("active",Fr)}window.addEventListener("pointerdown",i=>{i.target.closest("#sound")||tc()},{capture:!0,once:!0});window.addEventListener("keydown",tc,{once:!0});document.addEventListener("visibilitychange",()=>jn?.enable(!document.hidden&&Fr));document.addEventListener("click",i=>{i.target.closest("button")&&jn?.cue("click")});function Ki(i){Ds(),K("panel").hidden=!1,K("content").innerHTML=i,Cl(K("content")),K("panel").scrollTop=0;for(const e of document.querySelectorAll("[data-stop]"))e.onclick=()=>Ra(e.dataset.stop)}function Ri(){K("panel").hidden=!0}function Ra(i){if(i==="landing")return w_();if(i==="rise"&&Be?.site.id==="ce3"){bi(Bt.findIndex(n=>n[2]==="rise"));return}if(i==="reset"){Ri(),Be.reset(),lt.rotation.set(0,0,0),Ae.turn=Ae.pitch=0;return}const[,e,t]=jr[i];Kn(ne[e],t?i:!1)}function Ju(i){return'<div class="quick">'+i.map(e=>'<button data-stop="'+e+'">'+jr[e][0]+"</button>").join("")+"</div>"}let Mi=Jl(14,36);const Wc=new Image;function T_(){return Wc.src||(Wc.src="./maps/2k_moon.jpg"),{image:Wc,point:Mi,sites:qi}}function pp(){Mi=Jl(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function w_(){Ki('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+qi.map((t,n)=>'<button data-pin="'+n+'" aria-label="'+t.name+'" style="left:'+(50+t.lon/3.6)+"%;top:"+(50-t.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(Be?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+qi.map((t,n)=>'<button class="mission" data-site="'+t.id+'"><b>'+t.name+"</b>　"+t.kind+"<small>"+(Be?Jd(Be.location,t).text:t.year+"　 ·　 "+t.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=Va;const i=document.querySelector(".lunarMap");function e(){i.style.setProperty("--u",50+Mi.lon/3.6+"%"),i.style.setProperty("--v",50-Mi.lat/1.8+"%"),K("coordinates").textContent=et("选址　"+Mi.coords)}e(),i.onclick=t=>{if(t.target!==i)return;const n=i.getBoundingClientRect();Mi=Jl(90-180*(t.clientY-n.top)/n.height,360*(t.clientX-n.left)/n.width-180),e()},K("randomPoint").onclick=()=>{pp(),e()},K("choosePoint").onclick=()=>ma(Mi),qi.forEach((t,n)=>{document.querySelector('[data-pin="'+n+'"]').onclick=()=>ma(t),document.querySelector('[data-site="'+t.id+'"]').onclick=()=>ma(t)})}function ma(i){Kn(ne.moon,i.custom?i:i.id)}let ri=null,Xc=!1;const Lo=new Dt(new Jn(460,32,20),new Lt({color:66317,transparent:!0,side:Gt,depthWrite:!1}));Lo.renderOrder=92;function A_(i,e){const t=new kt;On.add(t,Lo);const n=i?wx(t,ji,i,Kl):Mx(t,e),r=i?165:e==="pale"?140:680,s=mr.children.filter(l=>l.isLight).map(l=>[l,l.intensity]);if(!i)for(const l of t.children)l.renderOrder=100;function a(l){const c=Ve.smoothstep(l,.37,1);if(t.visible=c>0,t.position.z=-r*(1-c)**2,t.position.y=i?-65*(1-c)**3:0,i)for(const[f,u]of s)f.intensity=u*(1-c);Lo.material.opacity=Ve.smoothstep(l,.43,.82),i||n.update(0),e==="pale"&&(K("aim").hidden=!0)}function o(l){for(const[c,f]of s)c.intensity=f;return l?n.dispose():On.add(...t.children.slice()),On.remove(t,Lo),ri=null,K("aim").hidden=!1,n}return a(0),{approach:a,finish:o,site:i}}function Zu(){ri?.finish(!0),!(!Be&&!qn)&&(qn?.dispose(),qn=null,au=-1,K("aim").hidden=!1,Be?.dispose(),Be=null,mr.visible=!0,On.background=mr.background,Us="")}function Va(){let i='<small>STAR ATLAS</small><h2>星图导航</h2><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+Ju(["landing","cabin","system","earthMoon","rings","lab","arm","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[e,t]of El.entries()){i+="<h3>"+t+"</h3>";for(const n of Ht.filter(r=>r.section===e))i+='<button class="row" data-id="'+n.id+'"><i class="orb" style="--dot:'+ec(n)+'"></i>'+n.name+"<span>"+Yn(n.d)+"</span> ›</button>"}Ki(i),K("guidebook").onclick=mp;for(const e of document.querySelectorAll(".row"))e.onclick=()=>Ku(ne[e.dataset.id])}function Ku(i){Ki('<button class="back">‹ 星图导航</button><small>'+i.kind+"</small><h2>"+i.name+"</h2><p>"+i.info+"</p>"+Ju(Pa(i))+"<h3>距目标中心</h3>"+Yn(i.d)+(ys(i)?"<h3>参考半径</h3>"+Yn(i.r):"")+'<button id="go" class="primary">'+Yu(ju.map)+"飞往"+i.name+'</button><button id="look" class="secondary">对准目标</button>'),document.querySelector(".back").onclick=Va,K("go").onclick=()=>Kn(i),K("look").onclick=()=>{Ti(),Zu(),Ri(),Si=i,lt.lookAt(i.delta),Or=!0,K("labels").classList.add("active")}}function R_(){if(!wi.startsWith("zh")){Ki('<small>STARFLIGHT</small><h2>操作指南</h2><h3>自动漫游</h3><p>R · 继续漫游　 M · 星图导航　 V · 切换视角　 F · FPS</p><h3>自由飞行</h3><p>W A S D · 飞行　 Q E · 升降　 Shift · 加速　 Space · 中止航行</p><h3>手柄</h3><p>按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看</p><h3>手势</h3><p>翻掌一秒开星图 · 抬右手指向飞行 · 双手抬起加速 · 左捏选取</p><button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank">查看影像与软件来源</a></p>'),K("home").onclick=()=>Kn(ne.station);return}Ki(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发。中断后按 R、点击「继续漫游」、按下摇杆或空手左捏可续游。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>抬右手沿食指方向飞行，双手抬起加速，放下右手悬停。空手漫游时通过控制面确认退出。左手捏合选取标注。翻掌或注视右下角徽记一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),K("home").onclick=()=>Kn(ne.station)}let df;function Ca(i){K("message").textContent=et(i),K("message").hidden=!1,clearTimeout(df),df=setTimeout(()=>K("message").hidden=!0,4e3)}let xt=-1,ci=!1,Ms=0,qt=0,Rr=0,hi=!1,Al=0;const So=Math.ceil(Bt.length/5);try{const i=localStorage.getItem("starflight.route8");qt=Number(i)||0,hi=i!=null&&!!Bt[qt]}catch{}(!Number.isInteger(qt)||!Bt[qt])&&(qt=0);function C_(i){qt=i;try{localStorage.setItem("starflight.route8",String(i))}catch{}}function bi(i){Ri(),xt=i-1,ic()}function mp(){Ki("<small>STARFLIGHT   /   "+Bt.length+' STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+(qt+1)+" 站 · "+Xr[qt][0]+"</button>"+Xr.map(([i],e)=>'<button class="row" data-leg="'+e+'">'+String(e+1).padStart(2,"0")+"　"+i+"<span>›</span></button>").join("")),K("resumeTour").onclick=()=>bi(qt);for(const i of document.querySelectorAll("[data-leg]"))i.onclick=()=>bi(+i.dataset.leg)}function $u(){K("tour").textContent=et(hi?"继续漫游 · "+(qt+1):"自动漫游")}function gp(){if(xt>=0){nc();return}if(hi){bi(qt);return}st===ne.station&&!Pe.cabin&&!Pe.route&&Ra("cabin")}$u();function vp(){xt>=0&&(hi=!0,Al=or+6,Be&&(Be.guided=0)),$u(),xt=-1,ci=!1,Ms=0,K("journey").hidden=!0,K("tour").hidden=!1}function nc(){ci=!ci,K("pause").textContent=et(ci?"继续":"暂停")}function ic(){if(xt+1===Bt.length){Ti(),hi=!1,qt=0,Al=0,$u();try{localStorage.removeItem("starflight.route8")}catch{}return}ci&&nc();const[i,e,t]=Bt[++xt];C_(xt),hi=!1,Al=0;const n=ne[i];K("journey").hidden=!1,K("tour").hidden=!0,K("stage").textContent=xt+1+" / "+Bt.length+"　"+Xr[xt][0],K("caption").textContent=Xr[xt][1],K("skip").textContent=et(xt===Bt.length-1?"完成":"下一站"),K("pause").textContent=et("暂停"),Ms=0,t==="rise"&&Be?.site.id==="ce3"&&!Pe.route?(K("caption").textContent=e,Be.guided=0,Be.rise=0,Be.earthrise(0),Ms=Bt[xt][3],K("special").replaceChildren(),Us=""):xt===0&&st===n&&n.d<.08&&!Pe.route&&!Pe.cabin?(K("special").replaceChildren(),Us="",Si=n,Ms=6,K("caption").textContent=e):Kn(n,t,!0)}K("tour").onclick=()=>bi(hi?qt:0);K("legs").onclick=mp;K("pause").onclick=nc;K("leaveTour").onclick=Ti;K("skip").onclick=ic;function Ti(){ri?.finish(!0),vp(),Pe.route=null,Pe.speed=0,K("path").hidden=!0}function Kn(i,e=!1,t=!1){t||vp(),i===ne.voyager&&jd(),Zu(),Ri(),Ds(),Si=i,jn?.cue("launch");const n=Pe.cabin&&e!=="cabin",r=e==="cabin"&&(i.d>=.15||Pe.stationLocal.z<.00902&&!Pe.cabin),s=n||r?[i,e,t]:null;s&&(i=ne.station,e=n?"undock":!1),Pe.goto(i,e);const a=Pe.route;a.next=s,a.guided=t,a.startView=lt.quaternion.clone(),Ae.active&&(t||a.dock||e==="disk"||i.id==="hole"||e==="cabin"||e==="pale"||i.id==="horizon"||i.id==="tris")&&(lt.rotation.y+=Ae.turn,Ae.turn=0,a.yaw=Math.atan2(a.end.x,a.end.z),a.pitchDelta=-Math.asin(a.end.y/a.end.length())-Ae.pitch+(i===ne.tris?.123:0)),a.startYaw=lt.rotation.y;const o=e?.custom?e:qi.find(l=>l.id===(e==="rise"?"ce3":e));(o||e==="pale"||i===ne.horizon)&&(ri=A_(o,e==="pale"?"pale":"horizon"),a.duration=Math.max(5.8,a.duration)),Po.prepare(i,e,Pe.route),o&&(i.obj.userData.focus=[.5+o.lon/360,.5+o.lat/180]),K("path").hidden=t,K("target").textContent=et("飞往 "+(o?.name||i.name)),K("special").replaceChildren(),Us=""}function ou(i){if(i.id==="tri"){const e=i.obj.userData;e.start=e.start==null?or:null,Ca(e.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(i.id==="voyager"){if(Ae.active){Kn(i,!0);return}Ki('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),K("zoom").onclick=()=>Kn(i,!0),K("ping").onclick=()=>_p(K("answer"))}}let xp="";function _p(i){const e=n=>{xp=n,i?i.textContent=et(n):Ca(n)};e("上行信号已发送 · 等待模拟回波…");const t=Yn(ne.voyager.d);jn?.cue("ping"),setTimeout(()=>e("收到模拟遥测 · 日心速度 17 km/s · 相距 "+t),1450)}let lu="",Us="";function yp(){const i=st,e=Be?.site;if(e?(K("region").textContent=et(e.custom?"月球  /  自由探索":e.year+"  /  "+e.kind+" · 任务重建"),K("place").textContent=et(e.name),K("meta").textContent=et(e.coords+" · 高度 "+Be.altitude.toFixed(1)+" m"+(wl?" · "+lu:""))):(K("region").textContent=et(El[i.section]+"  /  "+i.kind),K("place").textContent=et(Pe.cabin?"天和核心舱":i.name),K("meta").textContent=et((i.id==="station"?"轨道高度 "+Yn(ne.earth.d-ne.earth.r):ys(i)?"距表面 "+Yn(Math.max(0,i.d-i.r)):"距中心 "+Yn(i.d))+(wl?" · "+lu:""))),!Pe.route){const t=xt<0&&!Pe.speed?e?.id||(Pe.cabin?"home":i.id):"";if(Us!==t){if(Us=t,K("special").replaceChildren(),t)for(const n of Pa(i)){const r=document.createElement("button");r.textContent=et(e&&n==="landing"?"月面路标":jr[n][0]),r.onclick=()=>Ra(n),K("special").append(r)}if(t==="voyager"||t==="tri"){const n=document.createElement("button");if(n.textContent=et(t==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信"),n.onclick=()=>ou(i),K("special").append(n),t==="tri"){const r=document.createElement("button");r.textContent=et("从轨道看"),r.onclick=()=>Ra("outside"),K("special").append(r)}}}}}let ln="main",Qu=0,cu=!1,xi=null,qc=0,Cr=0;const gi=i=>()=>{ln=i},pf=i=>()=>{Qu=Ht.indexOf(i),ln="info"},Mn=i=>()=>{cu=!0,i()},Jt=i=>i==="landing"?["月面着陆",gi("landing")]:[jr[i][0],Mn(()=>Ra(i))],Pa=i=>({station:[Pe.cabin?"home":"cabin"],voyager:["pale"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:Be?["landing","reset","orbit",...Be.site.id==="ce3"?["rise"]:[]]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["suns","lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"]})[i.id]||[];function P_(){const i=Ht[Qu],e=h=>Array.from({length:9},(v,m)=>h[m]||["",()=>{}]),t=["主菜单",gi("main")],n=["星图导航",gi("groups")],r=["操作帮助",gi("help")],s=["飞行设置",gi("settings")],a=Be?Jt("orbit"):["本站介绍",pf(st)],o=st.id==="tri"?[["展开 / 收回",Mn(()=>ou(st))],Jt("outside")]:st.id==="voyager"?[["近看唱片",Mn(()=>ou(st))],["模拟通信",()=>_p()],Jt("pale")]:Pa(st).map(Jt),l=Ae.source==="controller",c=l?"按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看":"翻掌一秒开星图 · 抬右手指向飞行 · 双手抬起加速 · 左捏选取",f=(h,v,m,x=!1)=>{const p=x?i:Be?.site||st;return{title:h,hint:v,actions:e(m),article:x,object:p,color:ec(p.coords?ne.moon:p),range:p.coords||Yn(p.d)}},u=["自动漫游",()=>{Rr=Math.floor(qt/5),ln="journey"}],d=hi?["继续漫游 · "+(qt+1),Mn(()=>bi(qt))]:u;if(ln==="journey"){const h=Rr*5,m=Xr.slice(h,h+5).map(([x],p)=>[h+p+1+" · "+x,Mn(()=>bi(h+p))]);for(;m.length<5;)m.push(["",()=>{}]);return f("星际漫游  /  行程目录   "+(Rr+1)+" / "+So,"任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。",[[hi||qt?"继续第 "+(qt+1)+" 站":"从天宫出发",Mn(()=>bi(qt))],...m,["上一页",()=>Rr=(Rr+So-1)%So],t,["下一页",()=>Rr=(Rr+1)%So]])}if(ln==="chart"){const h=T_();return{...f("自由选址  /  "+Mi.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{Mi=Jl(90-Ae.mapY*180,Ae.mapX*360-180)}],null,null,null,null,null,["在此着陆",Mn(()=>ma(Mi))],["随机选址",pp],["月面路标",gi("landing")]]),chart:h}}if(ln==="landing")return f(Be?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...qi.map(h=>[h.name+(Be?`
`+Jd(Be.location,h).text:""),Mn(()=>ma(h))]),["自由选址",gi("chart")]]);if(ln==="groups")return f("星图导航   /   "+Ht.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...El.map((h,v)=>[h,()=>{qc=v,Cr=0,ln="catalog"}]),Jt("system"),Jt("galaxy"),Jt("core"),t]);if(ln==="catalog"){const h=Ht.filter(v=>v.section===qc);return f(El[qc]+"  /  "+(1+Cr/6)+" · "+Math.ceil(h.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...e(h.slice(Cr,Cr+6).map(v=>[v.name,pf(v)])).slice(0,6),n,h.length>6?[Cr?"上一页":"下一页",()=>{Cr=Cr?0:6}]:r,t])}return ln==="info"?f(i.name+"  /  "+i.kind+"  ·  "+Yn(i.d),i.info,[["飞往目标",Mn(()=>Kn(i))],n,t,...i===st?o:Pa(i).map(Jt)],!0):ln==="settings"?{...f("自转与公转   "+(cn.rate?"":"暂停 · ")+Rn.label,"按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。",[["−",()=>Rn.nudge(-1)],["滑杆",()=>Rn.set(Ae.fraction)],["+",()=>Rn.nudge(1)],[cn.rate?"暂停运转":"继续运转",()=>Rn.pause()],["恢复 1×",()=>Rn.set(.5)],t,["推力 ÷ 10",()=>Br(Number(K("power").value)-1)],["背包 ×"+Number(Pe.throttle.toPrecision(2))+`
重置为 1×`,()=>Br(0)],["推力 × 10",()=>Br(Number(K("power").value)+1)]]),slider:Rn.fraction}:ln==="help"?f("操作帮助  /  "+(l?"手柄":"手势"),c+"。从星图选地点看介绍，抵达后再开面板进入近景。",[n,u,s,[lt.userData.hideBody?"显示身体":"隐藏身体",()=>lt.userData.hideBody=!lt.userData.hideBody],[Or?"关闭标注":"开启标注",fp],t,[Fr?"关闭声音":"开启声音",dp],Jt("rings"),Jt("lab")]):ln==="leave"&&xt>=0?f("自由飞行","确认退出漫游？",[["继续漫游",gi("main")],null,null,null,null,null,["自由飞行",Mn(Ti)]]):xt>=0?f("自动漫游  "+(xt+1)+" / "+Bt.length,Bt[xt][1],[[ci?"继续":"暂停",Mn(nc)],[xt===Bt.length-1?"完成":"下一站",Mn(ic)],["自由飞行",l?Mn(Ti):gi("leave")],["行程目录",u[1]],["重游本站",Mn(()=>bi(xt))],s,n,a,r]):Be?f("月面漫游  /  "+Be.site.kind+" · "+(Be.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+c,[n,["月面路标",gi("landing")],Jt("orbit"),Jt("reset"),r,s,d,u,Be.site.id==="ce3"?Jt("rise"):Jt("system")]):f("星图导航  /  "+(Pe.cabin?"天和核心舱":st.name),st.id==="voyager"&&xp||c,[n,a,r,o[0]||Jt("system"),o[1]||Jt("galaxy"),st.id==="milky"?Jt("arm"):st.id==="moon"?Jt("earthMoon"):Jt("landing"),Pe.route?["停止航行",Mn(Ti)]:d,s,[lt.userData.hideBody?"显示身体":"隐藏身体",()=>lt.userData.hideBody=!lt.userData.hideBody]])}const Do=u_(),Ae=S_(cx,ji,On,lt,{title:"星海漫游",atlas:!0,gloves:Do,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"抬右手指向飞行 · 左捏选取",actions:[["星图",Va],["速度",()=>{}],["互动",()=>{}]],guided:()=>xt>=0,page:P_,feedback:()=>jn?.cue("click"),menuOpen:()=>{ln="main"},dismiss:()=>{const i=cu;return cu=!1,i},enter:()=>{tc(),Ri(),Ds(),ln="main",lt.rotation.set(0,0,0),K("hud").hidden=!0},leave:()=>{K("hud").hidden=!1,$l()},release:Ds,resolution:.81}),Mp=[];for(let i=-12;i<=12;i++){const e=document.createElement("i");i%3===0&&(e.className="major"),K("ticks").append(e),Mp.push(e)}for(const i of Ht){const e=document.createElement("button");e.style.setProperty("--dot",ec(i)),e.innerHTML="<i></i>"+et(i.name)+"<small></small>",e.onclick=()=>Ku(i),e.hidden=!0,i.tag=e,K("markers").append(e)}function L_(i){const e=sn(512,104,n=>{n.fillStyle="#05121ecc",n.beginPath(),n.roundRect(0,0,512,104,32),n.fill(),n.fillStyle=ec(i),n.beginPath(),n.arc(47,52,12,0,Math.PI*2),n.fill(),n.fillStyle="white",n.font="600 57px system-ui",n.textBaseline="middle",n.fillText(et(i.name),84,52,411)}),t=new Dt(new rn(1,1),new Lt({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.scale.set(.68,.14,1),t.renderOrder=8e3,On.add(t),i.sprite=t}const ea=$(),In=$(),Pr=[],mf=new En;function gf(){const i=xi;Pr.length=0,xi=null;let e=1/0,t=1/0;for(const r of Ht)r.wasShown=r.show,r.show=!1;const n=Ae.active&&Ae.source==="controller";if(!qn&&!Be&&n&&Ae.trackingLabel&&!Pe.cabin){for(const r of Ht){if(!r.obj?.visible||r.id==="milky"&&ne.sun.d<It*18e3)continue;In.subVectors(r.obj.position,Ae.rayOrigin);const s=r.obj.scale.x*(r.id==="station"||r.id==="voyager"?r.r*1e3:1),a=In.dot(Ae.rayDirection),o=In.lengthSq()-a*a;if(a<=0||o>s*s)continue;const l=a-Math.sqrt(s*s-o),c=l*r.d/r.obj.position.length();l>0&&c<t&&(xi=r,e=l,t=c)}xi&&(e=Math.min(3,e))}if(xt<0&&!qn&&!Be&&!n&&Or&&!Pe.cabin&&!Pe.speed&&!Pe.route&&ne.voyager.d>.0025){const r=ne.sun.d>It*14e3,s=r?[Si,st,ne.hole,...Ht]:[Si,st,ne.moon,ne.sun,ne.earth,...Ht];mf.copy(lt.quaternion).invert();for(const a of s)if(!(!a||a.show||!a.d||Pr.length>=3)&&!(r&&a.id==="sun")&&!(a===st&&a.d/a.r<1.45)&&!(st===ne.station&&a!==st&&a.r/a.d<.04)&&!((st.id==="tri"||st.id==="voyager")&&a!==st)&&!(a===st&&st.id==="tri")&&!(Math.abs(ne.sun.delta.y)>14e5&&ne.sun.d<8e7&&a!==ne.sun)&&!(a!==st&&a!==Si&&(r&&a.section<4&&a.id!=="sun"||a.id==="milky"&&a.d<a.r*.7||a.d>It*1e3&&st.section<4&&!r||a.section===3&&a.id!=="voyager"&&ne.sun.d<Ro*60||a.section===2&&a.kind==="卫星"&&a.d>Ro*.3||a.d>Ro*6&&a.r/a.d<1e-6&&st.section<3&&a.id!=="voyager"||a.id==="station"&&a.d>1e4))&&(In.copy(a.delta).normalize(),!Ht.some(o=>o!==a&&ys(o)&&o.obj?.visible&&o.d<a.d&&o.delta.dot(In)>o.d*Math.sqrt(Math.max(0,1-(o.angularRadius??o.r/o.d)**2)))))if(Ae.active){if(a!==Si&&a!==st&&In.dot(Ae.look)<.98||(a===st&&(In.y+=.37),In.normalize(),Ae.menu||In.dot(Ae.look)<(a.wasShown?.28:.37))||Pr.some(c=>c.dot(In)>(a.wasShown?.976:.97)))continue;a.sprite||L_(a);const o=a.sprite;o.position.copy(In).multiplyScalar(3).add(Ae.head),o.lookAt(Ae.head);const l=h_(o,Ae.rayOrigin,Ae.rayDirection,a===i?.009:0);Ae.trackingLabel&&l<e&&(xi=a,e=l),a.show=!0,Pr.push(In.clone())}else{if(ea.copy(In).applyQuaternion(mf),ea.z>=0)continue;ea.applyMatrix4(lt.projectionMatrix);let o=innerWidth*(.5+ea.x*.5)+21,l=innerHeight*(.5-ea.y*.5)-48;(a===st||a.d<a.r*5)&&(o+=Math.min(106,innerWidth*.095),l-=Math.min(innerHeight*.185,innerHeight*a.r/a.d*.45));const c=innerWidth<690?113:184;if(o<26||l<88||o>innerWidth-40||l>innerHeight-(innerWidth<690?219:165)||(o=Math.min(o,innerWidth-c),Pr.some(d=>Math.abs(d.x-o)<202&&Math.abs(d.y-l)<55))||Pr.length>=(innerWidth<690?3:6))continue;Pr.push({x:o,y:l}),a.show=!0,a.tag.style.transform="translate("+o.toFixed(1)+"px,"+l.toFixed(1)+"px)";const f=a.tag.lastChild,u=et(Yn(a.d));f.textContent!==u&&(f.textContent=u)}}xi&&Ae.placeCursor(e);for(const r of Ht)r.sprite&&(r.sprite.visible=Ae.active&&r.show,r.sprite.material.color.setHex(r===xi?8781789:16777215)),Ae.active||(r.tag.hidden=!r.show)}let vf=0,xf=0,_f=0,Yc=0,bo=0,jc=0;const D_=$(0,1,0),Wn=$();function Sp(){const i=Pe.speed;K("speed").textContent=et(tp(ci?0:i));const e=Si||st,{angle:t,behind:n,aligned:r}=np(Pe.route?.presentation?.direction||e.delta,lt.quaternion),s=K("pointer");s.hidden=!!ri||!!qn||!!Be||r||!Or,s.hidden||(s.style.left=50+30*Math.sin(t)+"%",s.style.top=49-24*Math.cos(t)+"%",s.firstElementChild.style.transform="rotate("+(t-Math.PI/2)+"rad)",s.lastElementChild.textContent=et(e.name+(n?" · 身后":""))),K("state").textContent=et(Be?.descent?"着陆中":ci?"暂停":!Pe.route&&!i&&st.id==="voyager"?"跟飞":ip(Pe));const a=(-lt.rotation.y*180/Math.PI%360+360)%360;K("bearing").textContent=String(Math.round(a)%360).padStart(3,"0")+"°",Mp.forEach((o,l)=>o.style.left=50+(l-12-a%15/5)*5+"%"),Pe.route&&(document.querySelector("progress").value=Pe.route.p),yp()}function bp(i,e){if(Ae.active&&!Ae.begin(i,e))return;const t=Math.min(.05,Math.max(0,(i-vf)/1e3));if(vf=i,or+=t,bo++,i-Yc>=1200){const l=bo*1e3/(i-Yc);lu=Math.round(l)+" FPS",!Ae.active&&l<49&&bo>10&&Co>.8&&!document.hidden?++jc>=2&&(Co=Math.max(.8,Co*.85),$l(),jc=0):jc=0,Yc=i,bo=0}if(Ae.active)Ae.stickFlight?Wn.set(Ae.steer,0,-Ae.thrust).applyQuaternion(Ae.suitRotation):Wn.copy(Ae.rayDirection).multiplyScalar(Ae.thrust),gf(),xt>=0&&Ae.source!=="controller"&&Wn.setScalar(0),Ae.quick||Ae.pressed&&Ae.source!=="controller"&&hi&&!xi?(gp(),Wn.setScalar(0)):Ae.pressed&&(xi||Ae.source==="controller")&&(Qu=Ht.indexOf(xi||st),Wn.setScalar(0),Ae.openMenu(),ln=Be?"main":"info");else{const l=c=>Number(cr.has("Key"+c));Wn.set(l("D")-l("A"),0,l("S")-l("W")-Number(Ql)).applyQuaternion(lt.quaternion),Wn.y+=l("E")-l("Q")}Xc&&(Wn.lengthSq()?Wn.setScalar(0):Xc=!1),Wn.lengthSq()&&((Pe.route||xt>=0)&&Ti(),qn&&Zu());const n=!Ae.menu&&!ci&&K("panel").hidden&&(Ae.active||!document.hidden),r=Ae.active?Ae.menu&&ln==="settings":!K("panel").hidden&&!!K("orbitRate");if(!Be&&(n||r&&!ci&&!Pe.route)&&Pe.tick(t),n&&xt>=0&&!Pe.route&&(Ms-=t)<=0&&ic(),Pe.route&&n){const l=Pe.route,{detail:c,yaw:f,startYaw:u}=l,d=l.p,h=Pe.cruise(t);if(ri?.approach(l.p),h&&l.next){Kn(...l.next),Ae.active&&Ae.draw();return}if(Ae.active){const v=l.dock?.53:1;l.pitchDelta&&(Ae.pitch+=l.pitchDelta*(Ve.smoothstep(l.p,0,v)-Ve.smoothstep(d,0,v)));const m=Math.atan2(Math.sin(f-u),Math.cos(f-u));lt.rotation.set(0,u+m*Ve.smoothstep(l.p,0,v),0)}if(!Ae.active){const v=h||Pe.route.target,m=l.presentation?l.presentation.direction:v.delta,x=new En().setFromRotationMatrix(new _t().lookAt($(),m,D_));v===ne.tris&&x.multiply(new En().setFromAxisAngle($(1,0,0),.123)),l.presentation?lt.quaternion.slerpQuaternions(l.startView,x,Ve.smoothstep(l.p,0,.52)):lt.quaternion.slerp(x,h?1:1-Math.exp(-t*6))}if(h){jn?.cue("arrive"),st=h,Si=h,xt>=0&&(K("caption").textContent=Bt[xt][1],Ms=Bt[xt][3],h===ne.tri&&(h.obj.userData.start=or)),K("path").hidden=!0,(c==="pale"||h===ne.horizon)&&(qn=ri.finish(!1),K("aim").hidden=!0,mr.visible=!1,On.background=new Je(66317));const v=c?.custom?c:qi.find(m=>m.id===(c==="rise"?"ce3":c));v&&(Be=ri.finish(!1),mr.visible=!1,On.background=new Je(66054),c==="rise"&&(Be.descent=0,Be.eye.set(2.86,1.64,8.65),Be.rise=0,Be.earthrise(0)),Ae.active||(lt.rotation.x=c==="rise"?.08:v.custom?-.31:v.china?-.063:.045),!Ae.active&&xt<0&&Ca(v.custom?"自由着陆 · 选择月面路标前往历史任务现场":v.kind+" · "+v.year+" 年任务现场"))}}else if(Be){const l=Be.descent;n&&xt>=0&&Be.rise==null&&(Be.guided=(Be.guided||0)+t),n&&Be.rise!=null&&Be.earthrise(Be.rise+=t),n&&Be.update(t,Wn,Pe.throttle*(Ae.grip||cr.has("ShiftLeft")||cr.has("ShiftRight")?4:1)),l&&!Be.descent&&Be.altitude<1.7&&jn?.cue("touchdown"),Pe.speed=Be.speed}else n&&Pe.move(Wn,t,Ae.grip||cr.has("ShiftLeft")||cr.has("ShiftRight"))==="board"&&(Xc=!0,Kn(ne.station,"cabin"));if(qn){const l=qn.update(n?t:0);if(qn.mode==="horizon"&&l!==au){au=l;const c=l<0?Bt.at(-1)[1]:yf(Bt.length+l,yx[l]);xt>=0?K("caption").textContent=c:Ca(c)}}!Be&&!Pe.route&&Pe.speed>0&&st.d>st.r*5&&st!==Pe.nearest&&(st=Pe.nearest);const s=Number(n&&Pe.speed>0),a=!n||Pe.route?.dock?0:Pe.route?Math.sin(Pe.route.p*Math.PI)**2*(ri?1-Ve.smoothstep(Pe.route.p,.32,.67):1):s*(.26+.74*Math.min(1,Math.log1p(Pe.speed/ba)*.25));if(jn?.update(a,Ve.smoothstep(ne.hole.r/ne.hole.d,.012,.22)),Do.group.visible=!lt.userData.hideBody&&!Ae.menu,lt.userData.cabin=Pe.cabin,!Be&&!qn){Po.update(or,Ae,Do.group,t,s,a,Pe.heading,Pe.speed,Pe.route);for(const l of Ht)Po.draw(l,or);if(ri?.site){const l=ne.moon.obj;l.position.y-=l.scale.x*2.1*Ve.smoothstep(Pe.route.p,.25,.61)}ri&&Pe.route?.detail==="pale"&&(ne.voyager.obj.position.y-=10*Ve.smoothstep(Pe.route.p,.12,.74))}else Po.pose(Ae,Do.group,s);!Ae.active&&i-xf>45&&(gf(),xf=i),!Ae.active&&i-_f>90&&(Sp(),_f=i);const o=hi&&or<Al&&!Pe.route?(Ae.source==="controller"?"按下摇杆继续":"左手捏合继续")+" · "+Xr[qt][0]:"";b_(or,Ae,Pe,Si||st,xt,ci,K("caption").textContent,o),Ae.active?Ae.draw():ji.render(On,lt)}Sp();bp(performance.now());K("startup").hidden=!0;K("hud").hidden=!1;ji.setAnimationLoop(bp);
