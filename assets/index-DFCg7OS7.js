(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const $d={万:"萬",畅:"暢",与:"與",东:"東",两:"兩",个:"個",为:"為",么:"麼",乐:"樂",习:"習",于:"於",云:"雲",亚:"亞",仅:"僅",从:"從",们:"們",众:"眾",会:"會",传:"傳",伤:"傷",体:"體",侧:"側",倾:"傾",储:"儲",关:"關",养:"養",内:"內",写:"寫",冯:"馮",冲:"衝",决:"決",冻:"凍",减:"減",几:"幾",击:"擊",刚:"剛",剧:"劇",务:"務",动:"動",势:"勢",区:"區",医:"醫",单:"單",卫:"衛",却:"卻",历:"歷",压:"壓",参:"參",双:"雙",发:"發",变:"變",号:"號",后:"後",吗:"嗎",听:"聽",启:"啓",员:"員",团:"團",园:"園",围:"圍",国:"國",图:"圖",圆:"圓",场:"場",块:"塊",墙:"牆",声:"聲",壳:"殼",处:"處",备:"備",复:"復",头:"頭",奥:"奧",学:"學",宁:"寧",实:"實",宫:"宮",对:"對",寻:"尋",导:"導",将:"將",尔:"爾",尘:"塵",尽:"盡",层:"層",属:"屬",峡:"峽",帜:"幟",带:"帶",帧:"幀",帮:"幫",并:"並",广:"廣",应:"應",开:"開",张:"張",弯:"彎",强:"強",当:"當",录:"錄",径:"徑",态:"態",恒:"恆",悬:"懸",战:"戰",户:"戶",护:"護",拟:"擬",拥:"擁",择:"擇",换:"換",摇:"搖",摊:"攤",数:"數",断:"斷",无:"無",时:"時",显:"顯",暂:"暫",术:"術",机:"機",杆:"桿",条:"條",来:"來",极:"極",构:"構",标:"標",样:"樣",档:"檔",桥:"橋",梦:"夢",检:"檢",椭:"橢",横:"橫",欢:"歡",残:"殘",气:"氣",汇:"匯",汤:"湯",沉:"沈",浅:"淺",测:"測",浏:"瀏",浓:"濃",涡:"渦",温:"溫",湾:"灣",滚:"滾",满:"滿",灯:"燈",点:"點",炽:"熾",热:"熱",牵:"牽",状:"狀",独:"獨",狭:"狹",猎:"獵",环:"環",现:"現",电:"電",画:"畫",盐:"鹽",监:"監",盘:"盤",着:"著",砾:"礫",确:"確",离:"離",种:"種",积:"積",称:"稱",简:"簡",类:"類",红:"紅",约:"約",纬:"緯",纹:"紋",线:"線",练:"練",组:"組",细:"細",织:"織",绍:"紹",经:"經",结:"結",绕:"繞",络:"絡",统:"統",继:"繼",续:"續",维:"維",绿:"綠",缀:"綴",缘:"緣",缝:"縫",缩:"縮",网:"網",罗:"羅",脉:"脈",脚:"腳",舱:"艙",艺:"藝",节:"節",范:"範",蓝:"藍",虚:"虛",装:"裝",见:"見",观:"觀",规:"規",视:"視",览:"覽",触:"觸",认:"認",让:"讓",记:"記",讲:"講",许:"許",设:"設",访:"訪",试:"試",语:"語",说:"說",请:"請",谁:"誰",调:"調",质:"質",贯:"貫",资:"資",赶:"趕",踪:"蹤",车:"車",轨:"軌",转:"轉",轮:"輪",软:"軟",轴:"軸",轻:"輕",载:"載",较:"較",辆:"輛",辙:"轍",边:"邊",达:"達",过:"過",运:"運",还:"還",这:"這",进:"進",远:"遠",连:"連",迹:"跡",选:"選",递:"遞",遥:"遙",邻:"鄰",释:"釋",铁:"鐵",铜:"銅",银:"銀",铺:"鋪",锁:"鎖",错:"錯",键:"鍵",镀:"鍍",长:"長",门:"門",闭:"閉",问:"問",间:"間",阋:"鬩",阔:"闊",阳:"陽",阴:"陰",际:"際",陆:"陸",陨:"隕",随:"隨",隐:"隱",雾:"霧",静:"靜",页:"頁",顶:"頂",项:"項",颗:"顆",风:"風",飞:"飛",饮:"飲",马:"馬",驱:"驅",驳:"駁",驶:"駛",驾:"駕",验:"驗",鸟:"鳥",鹊:"鵲",鹰:"鷹",黄:"黃"},pc=["zh-CN","zh-TW","en","es","fr","de","ja","ko"];function _0(n){for(const e of n){if(/^zh(-|$)/i.test(e))return/-Hant|-TW|-HK|-MO/i.test(e)?"zh-TW":"zh-CN";const t=e.toLowerCase().split("-")[0];if(pc.includes(t))return t}return"en"}function y0(){let n;try{n=localStorage.getItem("picopako.language")}catch{}const e=globalThis.navigator?.languages||[globalThis.navigator?.language||"zh-CN"];return _0([new URLSearchParams(globalThis.location?.search).get("lang"),n,...e].filter(Boolean))}const ui=y0(),vl=pc.indexOf(ui)-2,os=new Map;function mc(n){for(const e of n.trim().split(`
`)){const[t,...i]=e.split("|");if(i.length!==6)throw Error("Translation columns: "+t);os.set(t,i[vl]||i[0])}}mc(`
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
上一站|Prev|Anterior|Précédent|Zurück|前の地点|이전 지점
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
选择飞行模式|Choose a flight mode|Elige un modo de vuelo|Choisissez un mode de vol|Flugmodus wählen|飛行モードを選択|비행 모드 선택
指向选项，按扳机确认|Point and press the trigger|Apunta y pulsa el gatillo|Visez et appuyez sur la gâchette|Zielen und Abzug drücken|指してトリガーで決定|가리키고 트리거로 선택
用圆点对准选项，停留一秒或捏合确认|Aim the dot at a choice. Hold 1 s or pinch.|Apunta con el punto. Espera 1 s o pellizca.|Visez avec le point. Attendez 1 s ou pincez.|Mit dem Punkt zielen. 1 s halten oder Finger zusammenführen.|点を合わせ、1秒待つかピンチで決定|점을 맞추고 1초간 유지하거나 손가락을 맞대세요
自由活动|Free flight|Vuelo libre|Vol libre|Freier Flug|自由飛行|자유 비행
跟随讲解游览 32 站|32 stops with a guide|32 paradas con guía|32 étapes commentées|32 geführte Stationen|解説付きで32か所を巡る|해설과 함께 32곳 둘러보기
先练习飞行，再自由探索|Learn to fly, then explore|Aprende a volar y explora|Apprenez à voler, puis explorez|Fliegen üben und erkunden|操作を練習してから探索|비행 연습 후 자유 탐험
飞行教学|Flight lesson|Clase de vuelo|Initiation au vol|Flugtraining|飛行練習|비행 연습
教学完成|Ready to fly|Listo para volar|Prêt au décollage|Flugbereit|練習完了|비행 준비 완료
开始探索|Explore|Explorar|Explorer|Erkunden|探索を始める|탐험 시작
继续练习|Keep practicing|Seguir practicando|Continuer|Weiter üben|練習を続ける|연습 계속
跳过教学|Skip lesson|Omitir clase|Passer|Überspringen|練習をスキップ|연습 건너뛰기
重新练习|Try again|Repetir|Recommencer|Wiederholen|やり直す|다시 연습
指向前方，按住扳机飞行。松开悬停。|Point ahead and hold the trigger to fly. Release to stop.|Apunta y mantén el gatillo para volar. Suelta para parar.|Visez et maintenez la gâchette. Relâchez pour arrêter.|Nach vorn zeigen und Abzug halten. Zum Stoppen loslassen.|前方を指してトリガーを長押し。離すと停止。|앞을 가리키고 트리거를 누르세요. 놓으면 멈춥니다.
按住扳机飞行，同时握住侧键加速。|Hold the trigger and squeeze the grip to boost.|Mantén el gatillo y aprieta el botón lateral para acelerar.|Gardez la gâchette et serrez la poignée pour accélérer.|Abzug halten und Grifftaste zum Beschleunigen drücken.|トリガーを押したままグリップを握って加速。|트리거를 누른 채 그립을 쥐면 가속합니다.
松开扳机，按 A 或 X 打开控制面板。|Release the trigger. Press A or X to open the panel.|Suelta el gatillo. Pulsa A o X para abrir el panel.|Relâchez la gâchette. A ou X ouvre le panneau.|Abzug loslassen. A oder X öffnet das Menü.|トリガーを離し、AかXでパネルを開く。|트리거를 놓고 A 또는 X로 패널을 여세요.
伸直右手食指，指哪飞哪。向下指可下降，收起食指悬停。|Point your right index to fly, even straight down. Curl it to stop.|Apunta con el índice derecho, incluso hacia abajo. Dóblalo para parar.|Volez en pointant l’index droit, même vers le bas. Pliez-le pour arrêter.|Mit dem rechten Zeigefinger fliegen, auch abwärts. Zum Stoppen beugen.|右の人差し指を伸ばして飛行。下に向けると降下、曲げると停止。|오른손 검지를 뻗어 날아가세요. 아래로 향하면 하강하고 구부리면 멈춥니다.
右手保持指向，同时抬起左手加速。|Keep pointing with your right hand. Raise your left to boost.|Sigue apuntando y levanta la izquierda para acelerar.|Continuez à pointer et levez la main gauche pour accélérer.|Rechts weiter zeigen. Linke Hand heben zum Beschleunigen.|右手で指したまま、左手も上げて加速。|오른손으로 계속 가리키며 왼손도 들어 가속하세요.
先悬停，再在胸前摊开手掌，掌心向上保持一秒打开面板。|Stop, then hold an open palm up at chest height for 1 s.|Para y abre la mano a la altura del pecho, palma arriba, durante 1 s.|Arrêtez-vous. Gardez la paume ouverte vers le haut à hauteur de poitrine 1 s.|Anhalten. Offene Hand auf Brusthöhe 1 s mit der Handfläche nach oben halten.|停止後、胸の前で手のひらを上に向けて1秒間開く。|멈춘 뒤 가슴 높이에서 손바닥을 위로 펴고 1초간 유지하세요.
从星图选择目的地，点「飞往目标」即可出发。|Pick a destination on the map and select Fly there.|Elige un destino en el mapa y selecciona Volar allí.|Sur la carte, choisissez une destination puis Volez vers la cible.|Ziel in der Karte wählen und Flug starten.|星図で目的地を選び、目的地へ飛行を押してください。|별자리 지도에서 목적지를 선택하고 비행을 시작하세요.
这里可以循环飞行。要离开，请从星图选择目的地。|Fly here indefinitely. To leave, choose a destination on the map.|Vuela sin fin. Para salir, elige un destino en el mapa.|Volez sans fin. Pour partir, choisissez une destination sur la carte.|Endlos fliegen. Zum Verlassen ein Ziel auf der Karte wählen.|ここでは無限に飛行できます。移動先は星図で選択。|계속 비행할 수 있습니다. 떠나려면 지도에서 목적지를 고르세요.
左摇杆或按住扳机飞行，右摇杆转向，按 A / X 打开控制面。|Fly with the left stick or trigger. Turn with the right stick. Press A / X for the menu.|Vuela con el stick izquierdo o gatillo. Gira con el derecho. Pulsa A / X para el menú.|Volez avec le stick gauche ou la gâchette. Tournez à droite. A / X ouvre le menu.|Links oder Abzug zum Fliegen. Rechts drehen. A / X öffnet das Menü.|左スティックかトリガーで飛行、右で旋回。A / X でメニュー。|왼쪽 스틱이나 트리거로 비행, 오른쪽으로 회전. A / X로 메뉴를 엽니다.
伸直右手食指指向飞行，右手握拳拖动转向，胸前翻掌一秒打开控制面。|Point your right index to fly. Clench right fist and drag to turn. Palm up 1 s for the menu.|Apunta con el índice derecho para volar. Cierra el puño y arrastra para girar. Palma arriba 1 s.|Pointez l’index droit pour voler. Poing droit pour tourner. Paume vers le haut 1 s.|Rechten Zeigefinger zum Fliegen zeigen. Faust ziehen zum Drehen. Handfläche 1 s nach oben.|右手人差し指で飛行、握ってドラッグで旋回。胸の前で手のひらを上に1秒でメニュー。|오른손 검지로 비행, 주먹을 쥐고 끌어 회전. 가슴 앞에서 손바닥을 위로 1초간 펴세요.
转向|Turning|Girando|Virage|Ausrichten|旋回中|회전 중
进入蓝色星环|Enter the blue ring|Entrar en el anillo azul|Entrer dans l’anneau bleu|In den blauen Ring|青い星環に入る|푸른 고리 진입
穿越尘埃带|Cross the dust lane|Cruzar la franja de polvo|Traverser la bande de poussière|Staubband durchqueren|ダストレーンを横断|먼지 띠 통과
星系全景|Galaxy overview|Vista de la galaxia|Vue de la galaxie|Galaxie im Überblick|銀河の全景|은하 전경
加速|Accelerating|Acelerando|Accélération|Beschleunigung|加速|가속
减速|Braking|Frenando|Freinage|Bremsen|減速|감속
推进|Thrust|Impulso|Poussée|Schub|推進|추진
着陆中|Landing|Aterrizando|Alunissage|Landung|着陸中|착륙 중
前往途中|En route|En vuelo|En route|Unterwegs|移動中|이동 중
到站观景|At destination|En destino|À destination|Am Ziel|到着|도착
已暂停|Paused|En pausa|En pause|Angehalten|停止中|일시 정지
按下摇杆继续|Click stick to resume|Pulsa el stick|Appuyer sur le stick|Stick drücken|スティック押込で再開|스틱을 눌러 재개
旅程已中断|Tour interrupted|Viaje interrumpido|Visite interrompue|Reise unterbrochen|ツアー中断|여행 중단
`);mc(`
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
按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达|Left stick moves, right turns. Trigger flies or selects. A/X menu, B/Y info or fly to gold tags.|Izquierdo mueve, derecho gira. Gatillo para volar o elegir. A/X menú, B/Y información o volar a marcas doradas.|Gauche pour avancer, droite pour tourner. Gâchette pour voler ou choisir. A/X menu, B/Y info ou vol vers le repère doré.|Links bewegen, rechts drehen. Abzug fliegt oder wählt. A/X Menü, B/Y Info oder Flug zum goldenen Ziel.|左で移動、右で旋回。トリガーで飛行・選択。A/X メニュー、B/Y 詳細・金色の目印へ移動。|왼쪽 이동, 오른쪽 회전. 트리거로 비행 또는 선택. A/X 메뉴, B/Y 정보 또는 금색 표식으로 이동.
右手握拳拖动转向 · 左捏金色标注直达 · 胸前翻掌一秒开导航|Right fist + drag to turn. Left pinch gold tags to fly. Palm up 1 s for map.|Cierra el puño derecho y arrastra para girar. Izquierda en oro para viajar. Palma arriba 1 s.|Poing droit + glisser pour tourner. Pince gauche sur un repère doré. Paume vers le haut 1 s.|Rechte Faust + ziehen zum Drehen. Links goldene Ziele wählen. Handfläche 1 s nach oben.|右手を握ってドラッグで視点移動、左手で金色の目印を選択。手のひらを上に1秒で星図。|오른손 주먹을 쥐고 끌어 회전, 왼손으로 금색 표식을 집어 이동. 손바닥을 위로 1초간 펴면 별지도.
悬停后翻掌一秒开星图 · 食指向下可下降 · 双手抬起加速 · 左捏选取|Stop, palm up 1 s for map. Point down to descend. Both hands boost. Left pinch selects.|En pausa, palma arriba 1 s para el mapa. Apunta abajo para bajar. Ambas manos aceleran. Pellizca con la izquierda.|À l’arrêt, paume vers le haut 1 s pour la carte. Pointez vers le bas pour descendre. Deux mains pour accélérer. Pincez à gauche.|Im Stand Handfläche 1 s nach oben für die Karte. Nach unten zeigen zum Sinken. Beide Hände für Schub. Links kneifen zum Wählen.|停止して手のひらを上に1秒で星図。下を指して降下、両手で加速、左ピンチで選択。|정지 후 손바닥을 위로 1초간 펴면 별지도. 아래를 가리켜 하강, 양손으로 가속, 왼손으로 선택.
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
直径|Diameter|Diámetro|Diamètre|Durchmesser|直径|지름
重力|Gravity|Gravedad|Gravité|Schwerkraft|重力|중력
自转周期|Rotation|Rotación|Rotation|Rotation|自転周期|자전 주기
温度|Temperature|Temperatura|Température|Temperatur|温度|온도
阳光抵达|Sunlight delay|Luz solar|Lumière solaire|Sonnenlicht|太陽光の到達|햇빛 도달
近看唱片|View record|Ver disco|Voir le disque|Platte ansehen|レコードを見る|레코드 보기
模拟通信|Radio|Radio|Radio|Funk|通信|교신
靠近光子环|Photon ring|Anillo de fotones|Anneau de photons|Photonenring|光子リング|광자 고리
俯瞰吸积盘|Above the disk|Sobre el disco|Survol du disque|Über der Scheibe|円盤を俯瞰|원반 조망
画质|Quality|Calidad|Qualité|Qualität|画質|화질
自动|Auto|Automática|Auto|Automatisch|自動|자동
流畅|Smooth|Fluida|Fluide|Flüssig|軽量|부드럽게
均衡|Balanced|Equilibrada|Équilibrée|Ausgewogen|標準|균형
精细|High|Alta|Élevée|Hoch|高精細|고품질
推力|Thrust|Impulso|Poussée|Schub|推力|추력
背包|Jetpack|Mochila|Propulseur|Jetpack|ジェットパック|제트팩
在控制面选择继续或换站，推进即可自由飞行|Click a stick to resume. Thrust for free flight.|Pulsa para seguir. Impulsa para volar libremente.|Appuyez pour reprendre. Propulsez pour voler librement.|Stick drücken zum Fortsetzen. Schub für freien Flug.|押し込みで再開。推進で自由飛行。|스틱을 눌러 재개하고 추진하면 자유 비행합니다.
`);const M0=`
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
`).map(n=>n.split("|"));function Qd(n,e){return vl<0?Ve(e):M0[n][vl]}mc(`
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
`);for(const[n,e]of Object.entries({太阳活动:"太阳活动区",穿入土星环:"穿越冰环",大红斑风暴:"木星风暴",三日共舞:"三颗太阳",回望暗淡蓝点:"回望 · 暗淡蓝点",月面地出:"回望 · 月面地出",深入涡状星系:"深入旋臂",进入智子实验场:"智子实验场",旅行者金唱片:"金唱片",在此着陆:"在此着陆",全空间:"进入全空间"}))os.set(n,os.get(e));mc(`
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
已到访|Visited|Visitados|Visités|Besucht|訪問済み|방문함
搜索地点|Search places|Buscar lugares|Rechercher|Orte suchen|地点を検索|장소 검색
拍照|Photo|Foto|Photo|Foto|写真撮影|사진 촬영
照片已保存|Photo saved|Foto guardada|Photo enregistrée|Foto gespeichert|写真を保存しました|사진이 저장되었습니다
照片保存失败|Could not save photo|No se pudo guardar la foto|Échec de l’enregistrement|Foto nicht gespeichert|写真を保存できませんでした|사진을 저장하지 못했습니다
剩余|Remaining|Restante|Restant|Verbleibend|残り|남음
速度倍率|Speed|Velocidad|Vitesse|Tempo|速度|속도
降低倍率|Slower|Más lento|Ralentir|Langsamer|減速|감속
提高倍率|Faster|Más rápido|Accélérer|Schneller|加速|가속
`);const S0={"。从星图选地点看介绍，抵达后再开面板进入近景。":"",虹湾:"Sinus Iridum","冯·卡门撞击坑":"Von Kármán",风暴洋:"Oceanus Procellarum","弗拉·毛罗高地":"Fra Mauro",哈德利月溪:"Hadley Rille",笛卡尔高地:"Descartes","陶拉斯－利特罗谷":"Taurus–Littrow"," 号":""};for(const[n,e]of Object.entries(S0))os.set(n,e);const Cf=Object.fromEntries(`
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
`).map(n=>{const[e,...t]=n.split("|");return[e,t[vl]]})),b0=new RegExp([...os.keys()].sort((n,e)=>e.length-n.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"gu");function Ve(n){return!n||ui==="zh-CN"||!/[一-鿿]/u.test(n)?n:ui==="zh-TW"?n.replace(/[一-鿿]/gu,e=>$d[e]||e):os.get(n)??n.replace(b0,e=>os.get(e))}function gc(n){if(ui==="zh-CN")return;const e=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);for(;e.nextNode();){const t=e.currentNode;t.nodeValue=Ve(t.nodeValue)}for(const t of["aria-label","alt"])for(const i of n.querySelectorAll("["+t+"]"))i.setAttribute(t,Ve(i.getAttribute(t)))}const vc="180",ep=0,Zu=1,tp=2,_h=1,np=2,Li=3,cr=0,Kt=1,rn=2,ki=0,ss=1,ur=2,Ju=3,Ku=4,yh=5,Rr=100,ip=101,rp=102,sp=103,ap=104,op=200,Mh=201,lp=202,cp=203,xl=204,Wa=205,up=206,hp=207,fp=208,dp=209,pp=210,mp=211,gp=212,vp=213,xp=214,_l=0,Xa=1,yl=2,Ur=3,Ml=4,Sl=5,bl=6,wl=7,Sh=0,_p=1,yp=2,ar=0,Mp=1,Sp=2,bp=3,wp=4,Ep=5,Tp=6,Ap=7,bh=300,ls=301,cs=302,El=303,Tl=304,lo=306,hr=1e3,Cr=1001,qa=1002,Hn=1003,Rp=1004,Ca=1005,Nn=1006,ll=1007,sr=1008,Mi=1009,wh=1010,Eh=1011,Zs=1012,xc=1013,Nr=1014,vi=1015,vs=1016,_c=1017,yc=1018,Js=1020,Th=35902,Ah=35899,Rh=1021,Ch=1022,Zn=1023,Ks=1026,$s=1027,co=1028,Mc=1029,Ph=1030,Sc=1031,bc=1033,Da=33776,Ia=33777,Ua=33778,Na=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Ll=36196,Dl=37492,Il=37496,Ul=37808,Nl=37809,Fl=37810,zl=37811,Ol=37812,kl=37813,Bl=37814,Vl=37815,Hl=37816,Gl=37817,Wl=37818,Xl=37819,ql=37820,jl=37821,Yl=36492,Zl=36494,Jl=36495,Kl=36283,$l=36284,Ql=36285,ec=36286,Cp=3200,Pp=3201,wc=0,Lp=1,nr="",Rn="srgb",us="srgb-linear",ja="linear",Ot="srgb",Qr=7680,$u=519,Dp=512,Ip=513,Up=514,Lh=515,Np=516,Fp=517,zp=518,Op=519,tc=35044,fr=35048,Qu="300 es",xi=2e3,Ya=2001;class xs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pf=1234567;const Fa=Math.PI/180,Za=180/Math.PI;function Bi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function Dh(n,e){return(n%e+e)%e}function w0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function E0(n,e,t){return n!==e?(t-n)/(e-n):0}function za(n,e,t){return(1-t)*n+t*e}function T0(n,e,t,i){return za(n,e,1-Math.exp(-t*i))}function A0(n,e=1){return e-Math.abs(Dh(n,e*2)-e)}function R0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function C0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function P0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function L0(n,e){return n+Math.random()*(e-n)}function D0(n){return n*(.5-Math.random())}function I0(n){n!==void 0&&(Pf=n);let e=Pf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U0(n){return n*Fa}function N0(n){return n*Za}function F0(n){return(n&n-1)===0&&n!==0}function z0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function O0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function k0(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),h=s((e-i)/2),m=a((e-i)/2),f=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*h,l*m,o*c);break;case"YZY":n.set(l*m,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*m,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const we={DEG2RAD:Fa,RAD2DEG:Za,generateUUID:Bi,clamp:yt,euclideanModulo:Dh,mapLinear:w0,inverseLerp:E0,lerp:za,damp:T0,pingpong:A0,smoothstep:R0,smootherstep:C0,randInt:P0,randFloat:L0,randFloatSpread:D0,seededRandom:I0,degToRad:U0,radToDeg:N0,isPowerOfTwo:F0,ceilPowerOfTwo:z0,floorPowerOfTwo:O0,setQuaternionFromProperEuler:k0,normalize:kt,denormalize:gi};class Re{constructor(e=0,t=0){Re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const m=s[a+0],f=s[a+1],_=s[a+2],S=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=m,e[t+1]=f,e[t+2]=_,e[t+3]=S;return}if(h!==S||l!==m||c!==f||u!==_){let d=1-o;const p=l*m+c*f+u*_+h*S,v=p>=0?1:-1,g=1-p*p;if(g>Number.EPSILON){const M=Math.sqrt(g),b=Math.atan2(M,p*v);d=Math.sin(d*b)/M,o=Math.sin(o*b)/M}const x=o*v;if(l=l*d+m*x,c=c*d+f*x,u=u*d+_*x,h=h*d+S*x,d===1-o){const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],m=s[a+1],f=s[a+2],_=s[a+3];return e[t]=o*_+u*h+l*f-c*m,e[t+1]=l*_+u*m+c*h-o*f,e[t+2]=c*_+u*f+o*m-l*h,e[t+3]=u*_-o*h-l*m-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),m=l(i/2),f=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=m*u*h+c*f*_,this._y=c*f*h-m*u*_,this._z=c*u*_+m*f*h,this._w=c*u*h-m*f*_;break;case"YXZ":this._x=m*u*h+c*f*_,this._y=c*f*h-m*u*_,this._z=c*u*_-m*f*h,this._w=c*u*h+m*f*_;break;case"ZXY":this._x=m*u*h-c*f*_,this._y=c*f*h+m*u*_,this._z=c*u*_+m*f*h,this._w=c*u*h-m*f*_;break;case"ZYX":this._x=m*u*h-c*f*_,this._y=c*f*h+m*u*_,this._z=c*u*_-m*f*h,this._w=c*u*h+m*f*_;break;case"YZX":this._x=m*u*h+c*f*_,this._y=c*f*h+m*u*_,this._z=c*u*_-m*f*h,this._w=c*u*h-m*f*_;break;case"XZY":this._x=m*u*h-c*f*_,this._y=c*f*h-m*u*_,this._z=c*u*_+m*f*h,this._w=c*u*h+m*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],m=i+o+h;if(m>0){const f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,m=Math.sin(t*u)/c;return this._w=a*h+this._w*m,this._x=i*h+this._x*m,this._y=r*h+this._y*m,this._z=s*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qc=new F,Lf=new zn;class vt{constructor(e,t,i,r,s,a,o,l,c){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],f=i[5],_=i[8],S=r[0],d=r[3],p=r[6],v=r[1],g=r[4],x=r[7],M=r[2],b=r[5],T=r[8];return s[0]=a*S+o*v+l*M,s[3]=a*d+o*g+l*b,s[6]=a*p+o*x+l*T,s[1]=c*S+u*v+h*M,s[4]=c*d+u*g+h*b,s[7]=c*p+u*x+h*T,s[2]=m*S+f*v+_*M,s[5]=m*d+f*g+_*b,s[8]=m*p+f*x+_*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,m=o*l-u*s,f=c*s-a*l,_=t*h+i*m+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=h*S,e[1]=(r*c-u*i)*S,e[2]=(o*i-r*a)*S,e[3]=m*S,e[4]=(u*t-r*l)*S,e[5]=(r*s-o*t)*S,e[6]=f*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(eu.makeScale(e,t)),this}rotate(e){return this.premultiply(eu.makeRotation(-e)),this}translate(e,t){return this.premultiply(eu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const eu=new vt;function kp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bp(){const n=Ja("canvas");return n.style.display="block",n}const Df={};function Ka(n){n in Df||(Df[n]=!0,console.warn(n))}function B0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const If=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){const n={enabled:!0,workingColorSpace:us,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ot&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(r.r=Ws(r.r),r.g=Ws(r.g),r.b=Ws(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===nr?ja:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ka("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ka("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[us]:{primaries:e,whitePoint:i,transfer:ja,toXYZ:If,fromXYZ:Uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:If,fromXYZ:Uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}const Ct=V0();function or(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let bs;class Vp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{bs===void 0&&(bs=Ja("canvas")),bs.width=e.width,bs.height=e.height;const r=bs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ja("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=or(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(or(t[i]/255)*255):t[i]=or(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let H0=0;class Ec{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(tu(r[a].image)):s.push(tu(r[a]))}else s=tu(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function tu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let G0=0;const nu=new F;class mn extends xs{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,i=Cr,r=Cr,s=Nn,a=sr,o=Zn,l=Mi,c=mn.DEFAULT_ANISOTROPY,u=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Bi(),this.name="",this.source=new Ec(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case Cr:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case Cr:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=bh;mn.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,t=0,i=0,r=1){Ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],m=l[1],f=l[5],_=l[9],S=l[2],d=l[6],p=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-S)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+S)<.1&&Math.abs(_+d)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,x=(f+1)/2,M=(p+1)/2,b=(u+m)/4,T=(h+S)/4,C=(_+d)/4;return g>x&&g>M?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=b/i,s=T/i):x>M?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=b/r,s=C/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=T/s,r=C/s),this.set(i,r,s,t),this}let v=Math.sqrt((d-_)*(d-_)+(h-S)*(h-S)+(m-u)*(m-u));return Math.abs(v)<.001&&(v=1),this.x=(d-_)/v,this.y=(h-S)/v,this.z=(m-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hp extends xs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new mn(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ec(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fr extends Hp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ih extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gp extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kr{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(s,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),Ao.subVectors(this.max,pa),ws.subVectors(e.a,pa),Es.subVectors(e.b,pa),Ts.subVectors(e.c,pa),Mr.subVectors(Es,ws),Sr.subVectors(Ts,Es),Wr.subVectors(ws,Ts);let t=[0,-Mr.z,Mr.y,0,-Sr.z,Sr.y,0,-Wr.z,Wr.y,Mr.z,0,-Mr.x,Sr.z,0,-Sr.x,Wr.z,0,-Wr.x,-Mr.y,Mr.x,0,-Sr.y,Sr.x,0,-Wr.y,Wr.x,0];return!iu(t,ws,Es,Ts,Ao)||(t=[1,0,0,0,1,0,0,0,1],!iu(t,ws,Es,Ts,Ao))?!1:(Ro.crossVectors(Mr,Sr),t=[Ro.x,Ro.y,Ro.z],iu(t,ws,Es,Ts,Ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new F,new F,new F,new F,new F,new F,new F,new F],hi=new F,To=new kr,ws=new F,Es=new F,Ts=new F,Mr=new F,Sr=new F,Wr=new F,pa=new F,Ao=new F,Ro=new F,Xr=new F;function iu(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Xr.fromArray(n,s);const o=r.x*Math.abs(Xr.x)+r.y*Math.abs(Xr.y)+r.z*Math.abs(Xr.z),l=e.dot(Xr),c=t.dot(Xr),u=i.dot(Xr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const W0=new kr,ma=new F,ru=new F;class Br{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):W0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);const t=ma.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ma,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(ru)),this.expandByPoint(ma.copy(e.center).sub(ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ki=new F,su=new F,Co=new F,br=new F,au=new F,Po=new F,ou=new F;class Tc{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){su.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),br.copy(this.origin).sub(su);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=br.dot(this.direction),l=-br.dot(Co),c=br.lengthSq(),u=Math.abs(1-a*a);let h,m,f,_;if(u>0)if(h=a*l-o,m=a*o-l,_=s*u,h>=0)if(m>=-_)if(m<=_){const S=1/u;h*=S,m*=S,f=h*(h+a*m+2*o)+m*(a*h+m+2*l)+c}else m=s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;else m=-s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;else m<=-_?(h=Math.max(0,-(-a*s+o)),m=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+m*(m+2*l)+c):m<=_?(h=0,m=Math.min(Math.max(-s,-l),s),f=m*(m+2*l)+c):(h=Math.max(0,-(a*s+o)),m=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+m*(m+2*l)+c);else m=a>0?-s:s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(su).addScaledVector(Co,m),f}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);const i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),u>=0?(s=(e.min.y-m.y)*u,a=(e.max.y-m.y)*u):(s=(e.max.y-m.y)*u,a=(e.min.y-m.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-m.z)*h,l=(e.max.z-m.z)*h):(o=(e.max.z-m.z)*h,l=(e.min.z-m.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,r,s){au.subVectors(t,e),Po.subVectors(i,e),ou.crossVectors(au,Po);let a=this.direction.dot(ou),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;br.subVectors(this.origin,e);const l=o*this.direction.dot(Po.crossVectors(br,Po));if(l<0)return null;const c=o*this.direction.dot(au.cross(br));if(c<0||l+c>a)return null;const u=-o*br.dot(ou);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(e,t,i,r,s,a,o,l,c,u,h,m,f,_,S,d){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,m,f,_,S,d)}set(e,t,i,r,s,a,o,l,c,u,h,m,f,_,S,d){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=m,p[3]=f,p[7]=_,p[11]=S,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/As.setFromMatrixColumn(e,0).length(),s=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const m=a*u,f=a*h,_=o*u,S=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=m-S*c,t[9]=-o*l,t[2]=S-m*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){const m=l*u,f=l*h,_=c*u,S=c*h;t[0]=m+S*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-_,t[6]=S+m*o,t[10]=a*l}else if(e.order==="ZXY"){const m=l*u,f=l*h,_=c*u,S=c*h;t[0]=m-S*o,t[4]=-a*h,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*u,t[9]=S-m*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const m=a*u,f=a*h,_=o*u,S=o*h;t[0]=l*u,t[4]=_*c-f,t[8]=m*c+S,t[1]=l*h,t[5]=S*c+m,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const m=a*l,f=a*c,_=o*l,S=o*c;t[0]=l*u,t[4]=S-m*h,t[8]=_*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+_,t[10]=m-S*h}else if(e.order==="XZY"){const m=a*l,f=a*c,_=o*l,S=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=m*h+S,t[5]=a*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=o*u,t[10]=S*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X0,e,q0)}lookAt(e,t,i){const r=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),wr.crossVectors(i,Wn),wr.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),wr.crossVectors(i,Wn)),wr.normalize(),Lo.crossVectors(Wn,wr),r[0]=wr.x,r[4]=Lo.x,r[8]=Wn.x,r[1]=wr.y,r[5]=Lo.y,r[9]=Wn.y,r[2]=wr.z,r[6]=Lo.z,r[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],f=i[13],_=i[2],S=i[6],d=i[10],p=i[14],v=i[3],g=i[7],x=i[11],M=i[15],b=r[0],T=r[4],C=r[8],y=r[12],w=r[1],E=r[5],R=r[9],D=r[13],z=r[2],L=r[6],O=r[10],X=r[14],k=r[3],Q=r[7],oe=r[11],W=r[15];return s[0]=a*b+o*w+l*z+c*k,s[4]=a*T+o*E+l*L+c*Q,s[8]=a*C+o*R+l*O+c*oe,s[12]=a*y+o*D+l*X+c*W,s[1]=u*b+h*w+m*z+f*k,s[5]=u*T+h*E+m*L+f*Q,s[9]=u*C+h*R+m*O+f*oe,s[13]=u*y+h*D+m*X+f*W,s[2]=_*b+S*w+d*z+p*k,s[6]=_*T+S*E+d*L+p*Q,s[10]=_*C+S*R+d*O+p*oe,s[14]=_*y+S*D+d*X+p*W,s[3]=v*b+g*w+x*z+M*k,s[7]=v*T+g*E+x*L+M*Q,s[11]=v*C+g*R+x*O+M*oe,s[15]=v*y+g*D+x*X+M*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],m=e[10],f=e[14],_=e[3],S=e[7],d=e[11],p=e[15];return _*(+s*l*h-r*c*h-s*o*m+i*c*m+r*o*f-i*l*f)+S*(+t*l*f-t*c*m+s*a*m-r*a*f+r*c*u-s*l*u)+d*(+t*c*h-t*o*f-s*a*h+i*a*f+s*o*u-i*c*u)+p*(-r*o*u-t*l*h+t*o*m+r*a*h-i*a*m+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],m=e[10],f=e[11],_=e[12],S=e[13],d=e[14],p=e[15],v=h*d*c-S*m*c+S*l*f-o*d*f-h*l*p+o*m*p,g=_*m*c-u*d*c-_*l*f+a*d*f+u*l*p-a*m*p,x=u*S*c-_*h*c+_*o*f-a*S*f-u*o*p+a*h*p,M=_*h*l-u*S*l-_*o*m+a*S*m+u*o*d-a*h*d,b=t*v+i*g+r*x+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=v*T,e[1]=(S*m*s-h*d*s-S*r*f+i*d*f+h*r*p-i*m*p)*T,e[2]=(o*d*s-S*l*s+S*r*c-i*d*c-o*r*p+i*l*p)*T,e[3]=(h*l*s-o*m*s-h*r*c+i*m*c+o*r*f-i*l*f)*T,e[4]=g*T,e[5]=(u*d*s-_*m*s+_*r*f-t*d*f-u*r*p+t*m*p)*T,e[6]=(_*l*s-a*d*s-_*r*c+t*d*c+a*r*p-t*l*p)*T,e[7]=(a*m*s-u*l*s+u*r*c-t*m*c-a*r*f+t*l*f)*T,e[8]=x*T,e[9]=(_*h*s-u*S*s-_*i*f+t*S*f+u*i*p-t*h*p)*T,e[10]=(a*S*s-_*o*s+_*i*c-t*S*c-a*i*p+t*o*p)*T,e[11]=(u*o*s-a*h*s-u*i*c+t*h*c+a*i*f-t*o*f)*T,e[12]=M*T,e[13]=(u*S*r-_*h*r+_*i*m-t*S*m-u*i*d+t*h*d)*T,e[14]=(_*o*r-a*S*r-_*i*l+t*S*l+a*i*d-t*o*d)*T,e[15]=(a*h*r-u*o*r+u*i*l-t*h*l-a*i*m+t*o*m)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,m=s*c,f=s*u,_=s*h,S=a*u,d=a*h,p=o*h,v=l*c,g=l*u,x=l*h,M=i.x,b=i.y,T=i.z;return r[0]=(1-(S+p))*M,r[1]=(f+x)*M,r[2]=(_-g)*M,r[3]=0,r[4]=(f-x)*b,r[5]=(1-(m+p))*b,r[6]=(d+v)*b,r[7]=0,r[8]=(_+g)*T,r[9]=(d-v)*T,r[10]=(1-(m+S))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=As.set(r[0],r[1],r[2]).length();const a=As.set(r[4],r[5],r[6]).length(),o=As.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],fi.copy(this);const c=1/s,u=1/a,h=1/o;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=xi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),m=(t+e)/(t-e),f=(i+r)/(i-r);let _,S;if(l)_=s/(a-s),S=a*s/(a-s);else if(o===xi)_=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Ya)_=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=xi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),m=-(t+e)/(t-e),f=-(i+r)/(i-r);let _,S;if(l)_=1/(a-s),S=a/(a-s);else if(o===xi)_=-2/(a-s),S=-(a+s)/(a-s);else if(o===Ya)_=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const As=new F,fi=new Dt,X0=new F(0,0,0),q0=new F(1,1,1),wr=new F,Lo=new F,Wn=new F,Nf=new Dt,Ff=new zn;class wn{constructor(e=0,t=0,i=0,r=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],m=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class Uh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let j0=0;const zf=new F,Rs=new zn,$i=new Dt,Do=new F,ga=new F,Y0=new F,Z0=new zn,Of=new F(1,0,0),kf=new F(0,1,0),Bf=new F(0,0,1),Vf={type:"added"},J0={type:"removed"},Cs={type:"childadded",child:null},lu={type:"childremoved",child:null};class Gt extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new F,t=new wn,i=new zn,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new vt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=Gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(kf,e)}rotateZ(e){return this.rotateOnAxis(Bf,e)}translateOnAxis(e,t){return zf.copy(e).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(kf,e)}translateZ(e){return this.translateOnAxis(Bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Do.copy(e):Do.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(ga,Do,this.up):$i.lookAt(Do,ga,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),Rs.setFromRotationMatrix($i),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vf),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),lu.child=e,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vf),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,Y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),m=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Gt.DEFAULT_UP=new F(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new F,Qi=new F,cu=new F,er=new F,Ps=new F,Ls=new F,Hf=new F,uu=new F,hu=new F,fu=new F,du=new Ft,pu=new Ft,mu=new Ft;class Yn{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),di.subVectors(e,t),r.cross(di);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){di.subVectors(r,t),Qi.subVectors(i,t),cu.subVectors(e,t);const a=di.dot(di),o=di.dot(Qi),l=di.dot(cu),c=Qi.dot(Qi),u=Qi.dot(cu),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const m=1/h,f=(c*l-o*u)*m,_=(a*u-o*l)*m;return s.set(1-f-_,_,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(a,er.y),l.addScaledVector(o,er.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return du.setScalar(0),pu.setScalar(0),mu.setScalar(0),du.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,i),mu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(du,s.x),a.addScaledVector(pu,s.y),a.addScaledVector(mu,s.z),a}static isFrontFacing(e,t,i,r){return di.subVectors(i,t),Qi.subVectors(e,t),di.cross(Qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),di.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Yn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ps.subVectors(r,i),Ls.subVectors(s,i),uu.subVectors(e,i);const l=Ps.dot(uu),c=Ls.dot(uu);if(l<=0&&c<=0)return t.copy(i);hu.subVectors(e,r);const u=Ps.dot(hu),h=Ls.dot(hu);if(u>=0&&h<=u)return t.copy(r);const m=l*h-u*c;if(m<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Ps,a);fu.subVectors(e,s);const f=Ps.dot(fu),_=Ls.dot(fu);if(_>=0&&f<=_)return t.copy(s);const S=f*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Ls,o);const d=u*_-f*h;if(d<=0&&h-u>=0&&f-_>=0)return Hf.subVectors(s,r),o=(h-u)/(h-u+(f-_)),t.copy(r).addScaledVector(Hf,o);const p=1/(d+S+m);return a=S*p,o=m*p,t.copy(i).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},Io={h:0,s:0,l:0};function gu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class nt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ct.workingColorSpace){if(e=Dh(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=gu(a,s,e+1/3),this.g=gu(a,s,e),this.b=gu(a,s,e-1/3)}return Ct.colorSpaceToWorking(this,r),this}setStyle(e,t=Rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const i=Wp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return Ct.workingToColorSpace(An.copy(this),e),Math.round(yt(An.r*255,0,255))*65536+Math.round(yt(An.g*255,0,255))*256+Math.round(yt(An.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(An.copy(this),t);const i=An.r,r=An.g,s=An.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Rn){Ct.workingToColorSpace(An.copy(this),e);const t=An.r,i=An.g,r=An.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Er),this.setHSL(Er.h+e,Er.s+t,Er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Er),e.getHSL(Io);const i=za(Er.h,Io.h,t),r=za(Er.s,Io.s,t),s=za(Er.l,Io.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new nt;nt.NAMES=Wp;let K0=0;class Xi extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=ss,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=Wa,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qr,this.stencilZFail=Qr,this.stencilZPass=Qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(i.blending=this.blending),this.side!==cr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xl&&(i.blendSrc=this.blendSrc),this.blendDst!==Wa&&(i.blendDst=this.blendDst),this.blendEquation!==Rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Pt extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ir=$0();function $0(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Q0(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=yt(n,-65504,65504),ir.floatView[0]=n;const e=ir.uint32View[0],t=e>>23&511;return ir.baseTable[t]+((e&8388607)>>ir.shiftTable[t])}function eg(n){const e=n>>10;return ir.uint32View[0]=ir.mantissaTable[ir.offsetTable[e]+(n&1023)]+ir.exponentTable[e],ir.floatView[0]}class Xp{static toHalfFloat(e){return Q0(e)}static fromHalfFloat(e){return eg(e)}}const fn=new F,Uo=new Re;let tg=0;class Mn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tc,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),r=kt(r,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}}class Nh extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Fh extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class st extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ng=0;const ni=new Dt,vu=new Gt,Ds=new F,Xn=new kr,va=new kr,_n=new F;class At extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kp(e)?Fh:Nh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new vt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return vu.lookAt(e),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Br);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];va.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(Xn.min,va.min),Xn.expandByPoint(_n),_n.addVectors(Xn.max,va.max),Xn.expandByPoint(_n)):(Xn.expandByPoint(va.min),Xn.expandByPoint(va.max))}Xn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)_n.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_n));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)_n.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(e,c),_n.add(Ds)),r=Math.max(r,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new F,l[C]=new F;const c=new F,u=new F,h=new F,m=new Re,f=new Re,_=new Re,S=new F,d=new F;function p(C,y,w){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,w),m.fromBufferAttribute(s,C),f.fromBufferAttribute(s,y),_.fromBufferAttribute(s,w),u.sub(c),h.sub(c),f.sub(m),_.sub(m);const E=1/(f.x*_.y-_.x*f.y);isFinite(E)&&(S.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(E),d.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(E),o[C].add(S),o[y].add(S),o[w].add(S),l[C].add(d),l[y].add(d),l[w].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,y=v.length;C<y;++C){const w=v[C],E=w.start,R=w.count;for(let D=E,z=E+R;D<z;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const g=new F,x=new F,M=new F,b=new F;function T(C){M.fromBufferAttribute(r,C),b.copy(M);const y=o[C];g.copy(y),g.sub(M.multiplyScalar(M.dot(y))).normalize(),x.crossVectors(b,y);const E=x.dot(l[C])<0?-1:1;a.setXYZW(C,g.x,g.y,g.z,E)}for(let C=0,y=v.length;C<y;++C){const w=v[C],E=w.start,R=w.count;for(let D=E,z=E+R;D<z;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let m=0,f=e.count;m<f;m+=3){const _=e.getX(m+0),S=e.getX(m+1),d=e.getX(m+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,d),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,d),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let m=0,f=t.count;m<f;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,m=new c.constructor(l.length*u);let f=0,_=0;for(let S=0,d=l.length;S<d;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*u;for(let p=0;p<u;p++)m[_++]=c[f++]}return new Mn(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const m=c[u],f=e(m,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let m=0,f=h.length;m<f;m++)u.push(h[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gf=new Dt,qr=new Tc,No=new Br,Wf=new F,Fo=new F,zo=new F,Oo=new F,xu=new F,ko=new F,Xf=new F,Bo=new F;class Mt extends Gt{constructor(e=new At,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ko.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(xu.fromBufferAttribute(h,e),a?ko.addScaledVector(xu,u):ko.addScaledVector(xu.sub(t),u))}t.add(ko)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),qr.copy(e.ray).recast(e.near),!(No.containsPoint(qr.origin)===!1&&(qr.intersectSphere(No,Wf)===null||qr.origin.distanceToSquared(Wf)>(e.far-e.near)**2))&&(Gf.copy(s).invert(),qr.copy(e.ray).applyMatrix4(Gf),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,m=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=m.length;_<S;_++){const d=m[_],p=a[d.materialIndex],v=Math.max(d.start,f.start),g=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let x=v,M=g;x<M;x+=3){const b=o.getX(x),T=o.getX(x+1),C=o.getX(x+2);r=Vo(this,p,e,i,c,u,h,b,T,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let d=_,p=S;d<p;d+=3){const v=o.getX(d),g=o.getX(d+1),x=o.getX(d+2);r=Vo(this,a,e,i,c,u,h,v,g,x),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=m.length;_<S;_++){const d=m[_],p=a[d.materialIndex],v=Math.max(d.start,f.start),g=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let x=v,M=g;x<M;x+=3){const b=x,T=x+1,C=x+2;r=Vo(this,p,e,i,c,u,h,b,T,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let d=_,p=S;d<p;d+=3){const v=d,g=d+1,x=d+2;r=Vo(this,a,e,i,c,u,h,v,g,x),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}}function ig(n,e,t,i,r,s,a,o){let l;if(e.side===Kt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===cr,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Bo);return c<t.near||c>t.far?null:{distance:c,point:Bo.clone(),object:n}}function Vo(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Fo),n.getVertexPosition(l,zo),n.getVertexPosition(c,Oo);const u=ig(n,e,t,i,Fo,zo,Oo,Xf);if(u){const h=new F;Yn.getBarycoord(Xf,Fo,zo,Oo,h),r&&(u.uv=Yn.getInterpolatedAttribute(r,o,l,c,h,new Re)),s&&(u.uv1=Yn.getInterpolatedAttribute(s,o,l,c,h,new Re)),a&&(u.normal=Yn.getInterpolatedAttribute(a,o,l,c,h,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const m={a:o,b:l,c,normal:new F,materialIndex:0};Yn.getNormal(Fo,zo,Oo,m.normal),u.face=m,u.barycoord=h}return u}class en extends At{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let m=0,f=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function _(S,d,p,v,g,x,M,b,T,C,y){const w=x/T,E=M/C,R=x/2,D=M/2,z=b/2,L=T+1,O=C+1;let X=0,k=0;const Q=new F;for(let oe=0;oe<O;oe++){const W=oe*E-D;for(let Z=0;Z<L;Z++){const te=Z*w-R;Q[S]=te*v,Q[d]=W*g,Q[p]=z,c.push(Q.x,Q.y,Q.z),Q[S]=0,Q[d]=0,Q[p]=b>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Z/T),h.push(1-oe/C),X+=1}}for(let oe=0;oe<C;oe++)for(let W=0;W<T;W++){const Z=m+W+L*oe,te=m+W+L*(oe+1),N=m+(W+1)+L*(oe+1),ne=m+(W+1)+L*oe;l.push(Z,te,ne),l.push(te,N,ne),k+=6}o.addGroup(f,k,y),f+=k,m+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function In(n){const e={};for(let t=0;t<n.length;t++){const i=Qs(n[t]);for(const r in i)e[r]=i[r]}return e}function rg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const jp={clone:Qs,merge:In};var sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sg,this.fragmentShader=ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=rg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class zh extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Tr=new F,qf=new Re,jf=new Re;class Bn extends zh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,qf,jf),t.subVectors(jf,qf)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Is=-90,Us=1;class Yp extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Bn(Is,Us,e,t);r.layers=this.layers,this.add(r);const s=new Bn(Is,Us,e,t);s.layers=this.layers,this.add(s);const a=new Bn(Is,Us,e,t);a.layers=this.layers,this.add(a);const o=new Bn(Is,Us,e,t);o.layers=this.layers,this.add(o);const l=new Bn(Is,Us,e,t);l.layers=this.layers,this.add(l);const c=new Bn(Is,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,m,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Oh extends mn{constructor(e=[],t=ls,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zp extends Fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Oh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new en(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:ki});s.uniforms.tEquirect.value=t;const a=new Mt(r,s),o=t.minFilter;return t.minFilter===sr&&(t.minFilter=Nn),new Yp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class wt extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const og={type:"move"};class cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const d=t.getJointPose(S,i),p=this._getHandJoint(c,S);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&m>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(og)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class kh extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Jp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tc,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dn=new F;class $a{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),r=kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),r=kt(r,this.array),s=kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $a(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ac extends Xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ns;const xa=new F,Fs=new F,zs=new F,Os=new Re,_a=new Re,Kp=new Dt,Ho=new F,ya=new F,Go=new F,Yf=new Re,_u=new Re,Zf=new Re;class Bh extends Gt{constructor(e=new Ac){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new At;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jp(t,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new $a(i,3,0,!1)),Ns.setAttribute("uv",new $a(i,2,3,!1))}this.geometry=Ns,this.material=e,this.center=new Re(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),Kp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-zs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Wo(Ho.set(-.5,-.5,0),zs,a,Fs,r,s),Wo(ya.set(.5,-.5,0),zs,a,Fs,r,s),Wo(Go.set(.5,.5,0),zs,a,Fs,r,s),Yf.set(0,0),_u.set(1,0),Zf.set(1,1);let o=e.ray.intersectTriangle(Ho,ya,Go,!1,xa);if(o===null&&(Wo(ya.set(-.5,.5,0),zs,a,Fs,r,s),_u.set(0,1),o=e.ray.intersectTriangle(Ho,Go,ya,!1,xa),o===null))return;const l=e.ray.origin.distanceTo(xa);l<e.near||l>e.far||t.push({distance:l,point:xa.clone(),uv:Yn.getInterpolation(xa,Ho,ya,Go,Yf,_u,Zf,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Wo(n,e,t,i,r,s){Os.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(_a.x=s*Os.x-r*Os.y,_a.y=r*Os.x+s*Os.y):_a.copy(Os),n.copy(e),n.x+=_a.x,n.y+=_a.y,n.applyMatrix4(Kp)}class uo extends mn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Hn,u=Hn,h,m){super(null,a,o,l,c,u,r,s,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nc extends Mn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ks=new Dt,Jf=new Dt,Xo=[],Kf=new kr,lg=new Dt,Ma=new Mt,Sa=new Br;class dr extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,lg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),Kf.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(Kf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Br),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),Sa.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(i),e.ray.intersectsSphere(Sa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ks),Jf.multiplyMatrices(i,ks),Ma.matrixWorld=Jf,Ma.raycast(e,Xo);for(let a=0,o=Xo.length;a<o;a++){const l=Xo[a];l.instanceId=s,l.object=this,t.push(l)}Xo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new nc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(r*this.count),r,this.count,co,vi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yu=new F,cg=new F,ug=new vt;class Ar{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=yu.subVectors(i,t).cross(cg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(yu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ug.getNormalMatrix(e),r=this.coplanarPoint(yu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jr=new Br,hg=new Re(.5,.5),qo=new F;class Rc{constructor(e=new Ar,t=new Ar,i=new Ar,r=new Ar,s=new Ar,a=new Ar){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],m=s[6],f=s[7],_=s[8],S=s[9],d=s[10],p=s[11],v=s[12],g=s[13],x=s[14],M=s[15];if(r[0].setComponents(c-a,f-u,p-_,M-v).normalize(),r[1].setComponents(c+a,f+u,p+_,M+v).normalize(),r[2].setComponents(c+o,f+h,p+S,M+g).normalize(),r[3].setComponents(c-o,f-h,p-S,M-g).normalize(),i)r[4].setComponents(l,m,d,x).normalize(),r[5].setComponents(c-l,f-m,p-d,M-x).normalize();else if(r[4].setComponents(c-l,f-m,p-d,M-x).normalize(),t===xi)r[5].setComponents(c+l,f+m,p+d,M+x).normalize();else if(t===Ya)r[5].setComponents(l,m,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);const t=hg.distanceTo(e.center);return jr.radius=.7071067811865476+t,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(qo.x=r.normal.x>0?e.max.x:e.min.x,qo.y=r.normal.y>0?e.max.y:e.min.y,qo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _s extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ic=new F,rc=new F,$f=new Dt,ba=new Tc,jo=new Br,Mu=new F,Qf=new F;class Cc extends Gt{constructor(e=new At,t=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ic.fromBufferAttribute(t,r-1),rc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ic.distanceTo(rc);e.setAttribute("lineDistance",new st(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(r),jo.radius+=s,e.ray.intersectsSphere(jo)===!1)return;$f.copy(r).invert(),ba.copy(e.ray).applyMatrix4($f);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,m=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let S=f,d=_-1;S<d;S+=c){const p=u.getX(S),v=u.getX(S+1),g=Yo(this,e,ba,l,p,v,S);g&&t.push(g)}if(this.isLineLoop){const S=u.getX(_-1),d=u.getX(f),p=Yo(this,e,ba,l,S,d,_-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let S=f,d=_-1;S<d;S+=c){const p=Yo(this,e,ba,l,S,S+1,S);p&&t.push(p)}if(this.isLineLoop){const S=Yo(this,e,ba,l,_-1,f,_-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Yo(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(ic.fromBufferAttribute(o,r),rc.fromBufferAttribute(o,s),t.distanceSqToSegment(ic,rc,Mu,Qf)>i)return;Mu.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Mu);if(!(c<e.near||c>e.far))return{distance:c,point:Qf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const ed=new F,td=new F;class Pc extends Cc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)ed.fromBufferAttribute(t,r),td.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ed.distanceTo(td);e.setAttribute("lineDistance",new st(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hs extends Xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const nd=new Dt,eh=new Tc,Zo=new Br,Jo=new F;class ea extends Gt{constructor(e=new At,t=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),Zo.radius+=s,e.ray.intersectsSphere(Zo)===!1)return;nd.copy(r).invert(),eh.copy(e.ray).applyMatrix4(nd);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const m=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=m,S=f;_<S;_++){const d=c.getX(_);Jo.fromBufferAttribute(h,d),id(Jo,d,l,r,e,t,this)}}else{const m=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let _=m,S=f;_<S;_++)Jo.fromBufferAttribute(h,_),id(Jo,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function id(n,e,t,i,r,s,a){const o=eh.distanceSqToPoint(n);if(o<t){const l=new F;eh.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class $p extends mn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vh extends mn{constructor(e,t,i=Nr,r,s,a,o=Hn,l=Hn,c,u=Ks,h=1){if(u!==Ks&&u!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:h};super(m,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ec(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Hh extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xs extends At{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,m=t,f=2*h+m,_=i*2+s,S=r+1,d=new F,p=new F;for(let v=0;v<=_;v++){let g=0,x=0,M=0,b=0;if(v<=i){const y=v/i,w=y*Math.PI/2;x=-u-e*Math.cos(w),M=e*Math.sin(w),b=-e*Math.cos(w),g=y*h}else if(v<=i+s){const y=(v-i)/s;x=-u+y*t,M=e,b=0,g=h+y*m}else{const y=(v-i-s)/i,w=y*Math.PI/2;x=u+e*Math.sin(w),M=e*Math.cos(w),b=e*Math.sin(w),g=h+m+y*h}const T=Math.max(0,Math.min(1,g/f));let C=0;v===0?C=.5/r:v===_&&(C=-.5/r);for(let y=0;y<=r;y++){const w=y/r,E=w*Math.PI*2,R=Math.sin(E),D=Math.cos(E);p.x=-M*D,p.y=x,p.z=M*R,o.push(p.x,p.y,p.z),d.set(-M*D,b,M*R),d.normalize(),l.push(d.x,d.y,d.z),c.push(w+C,T)}if(v>0){const y=(v-1)*S;for(let w=0;w<r;w++){const E=y+w,R=y+w+1,D=v*S+w,z=v*S+w+1;a.push(E,R,D),a.push(R,z,D)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ca extends At{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new F,u=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){const f=i+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[m]/e+1)/2,u.y=(a[m+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bt extends At{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],m=[],f=[];let _=0;const S=[],d=i/2;let p=0;v(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(m,3)),this.setAttribute("uv",new st(f,2));function v(){const x=new F,M=new F;let b=0;const T=(t-e)/i;for(let C=0;C<=s;C++){const y=[],w=C/s,E=w*(t-e)+e;for(let R=0;R<=r;R++){const D=R/r,z=D*l+o,L=Math.sin(z),O=Math.cos(z);M.x=E*L,M.y=-w*i+d,M.z=E*O,h.push(M.x,M.y,M.z),x.set(L,T,O).normalize(),m.push(x.x,x.y,x.z),f.push(D,1-w),y.push(_++)}S.push(y)}for(let C=0;C<r;C++)for(let y=0;y<s;y++){const w=S[y][C],E=S[y+1][C],R=S[y+1][C+1],D=S[y][C+1];(e>0||y!==0)&&(u.push(w,E,D),b+=3),(t>0||y!==s-1)&&(u.push(E,R,D),b+=3)}c.addGroup(p,b,0),p+=b}function g(x){const M=_,b=new Re,T=new F;let C=0;const y=x===!0?e:t,w=x===!0?1:-1;for(let R=1;R<=r;R++)h.push(0,d*w,0),m.push(0,w,0),f.push(.5,.5),_++;const E=_;for(let R=0;R<=r;R++){const z=R/r*l+o,L=Math.cos(z),O=Math.sin(z);T.x=y*O,T.y=d*w,T.z=y*L,h.push(T.x,T.y,T.z),m.push(0,w,0),b.x=L*.5+.5,b.y=O*.5*w+.5,f.push(b.x,b.y),_++}for(let R=0;R<r;R++){const D=M+R,z=E+R;x===!0?u.push(z,z+1,D):u.push(z+1,z,D),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ui extends bt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ui(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ho extends At{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(s.slice(),3)),this.setAttribute("uv",new st(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const g=new F,x=new F,M=new F;for(let b=0;b<t.length;b+=3)f(t[b+0],g),f(t[b+1],x),f(t[b+2],M),l(g,x,M,v)}function l(v,g,x,M){const b=M+1,T=[];for(let C=0;C<=b;C++){T[C]=[];const y=v.clone().lerp(x,C/b),w=g.clone().lerp(x,C/b),E=b-C;for(let R=0;R<=E;R++)R===0&&C===b?T[C][R]=y:T[C][R]=y.clone().lerp(w,R/E)}for(let C=0;C<b;C++)for(let y=0;y<2*(b-C)-1;y++){const w=Math.floor(y/2);y%2===0?(m(T[C][w+1]),m(T[C+1][w]),m(T[C][w])):(m(T[C][w+1]),m(T[C+1][w+1]),m(T[C+1][w]))}}function c(v){const g=new F;for(let x=0;x<s.length;x+=3)g.x=s[x+0],g.y=s[x+1],g.z=s[x+2],g.normalize().multiplyScalar(v),s[x+0]=g.x,s[x+1]=g.y,s[x+2]=g.z}function u(){const v=new F;for(let g=0;g<s.length;g+=3){v.x=s[g+0],v.y=s[g+1],v.z=s[g+2];const x=d(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;a.push(x,1-M)}_(),h()}function h(){for(let v=0;v<a.length;v+=6){const g=a[v+0],x=a[v+2],M=a[v+4],b=Math.max(g,x,M),T=Math.min(g,x,M);b>.9&&T<.1&&(g<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function m(v){s.push(v.x,v.y,v.z)}function f(v,g){const x=v*3;g.x=e[x+0],g.y=e[x+1],g.z=e[x+2]}function _(){const v=new F,g=new F,x=new F,M=new F,b=new Re,T=new Re,C=new Re;for(let y=0,w=0;y<s.length;y+=9,w+=6){v.set(s[y+0],s[y+1],s[y+2]),g.set(s[y+3],s[y+4],s[y+5]),x.set(s[y+6],s[y+7],s[y+8]),b.set(a[w+0],a[w+1]),T.set(a[w+2],a[w+3]),C.set(a[w+4],a[w+5]),M.copy(v).add(g).add(x).divideScalar(3);const E=d(M);S(b,w+0,v,E),S(T,w+2,g,E),S(C,w+4,x,E)}}function S(v,g,x,M){M<0&&v.x===1&&(a[g]=v.x-1),x.x===0&&x.z===0&&(a[g]=M/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.vertices,e.indices,e.radius,e.details)}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],m=i[r+1]-u,f=(a-u)/m;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Re:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new F,r=[],s=[],a=[],o=new F,l=new Dt;for(let f=0;f<=e;f++){const _=f/e;r[f]=this.getTangentAt(_,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),m=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(yt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(yt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],f*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Lc extends wi{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,f=c-this.aY;l=m*u-f*h+this.aX,c=m*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qp extends Lc{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Gh(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let m=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;m*=u,f*=u,r(a,o,m,f)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const Ko=new F,Su=new Gh,bu=new Gh,wu=new Gh;class zr extends wi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Ko.subVectors(r[0],r[1]).add(r[0]),c=Ko);const h=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Ko.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ko),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),f),S=Math.pow(h.distanceToSquared(m),f),d=Math.pow(m.distanceToSquared(u),f);S<1e-4&&(S=1),_<1e-4&&(_=S),d<1e-4&&(d=S),Su.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,_,S,d),bu.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,_,S,d),wu.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,_,S,d)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),bu.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),wu.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return i.set(Su.calc(l),bu.calc(l),wu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function rd(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function fg(n,e){const t=1-n;return t*t*e}function dg(n,e){return 2*(1-n)*n*e}function pg(n,e){return n*n*e}function Oa(n,e,t,i){return fg(n,e)+dg(n,t)+pg(n,i)}function mg(n,e){const t=1-n;return t*t*t*e}function gg(n,e){const t=1-n;return 3*t*t*n*e}function vg(n,e){return 3*(1-n)*n*n*e}function xg(n,e){return n*n*n*e}function ka(n,e,t,i,r){return mg(n,e)+gg(n,t)+vg(n,i)+xg(n,r)}class Wh extends wi{constructor(e=new Re,t=new Re,i=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Re){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ka(e,r.x,s.x,a.x,o.x),ka(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class em extends wi{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ka(e,r.x,s.x,a.x,o.x),ka(e,r.y,s.y,a.y,o.y),ka(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xh extends wi{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tm extends wi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qh extends wi{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Oa(e,r.x,s.x,a.x),Oa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jh extends wi{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Oa(e,r.x,s.x,a.x),Oa(e,r.y,s.y,a.y),Oa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yh extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(rd(o,l.x,c.x,u.x,h.x),rd(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Re().fromArray(r))}return this}}var th=Object.freeze({__proto__:null,ArcCurve:Qp,CatmullRomCurve3:zr,CubicBezierCurve:Wh,CubicBezierCurve3:em,EllipseCurve:Lc,LineCurve:Xh,LineCurve3:tm,QuadraticBezierCurve:qh,QuadraticBezierCurve3:jh,SplineCurve:Yh});class nm extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new th[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new th[r.type]().fromJSON(r))}return this}}class nh extends nm{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Xh(this.currentPoint.clone(),new Re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new qh(this.currentPoint.clone(),new Re(e,t),new Re(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new Wh(this.currentPoint.clone(),new Re(e,t),new Re(i,r),new Re(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Yh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const c=new Lc(e,t,i,r,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Zh extends nh{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new nh().fromJSON(r))}return this}}function _g(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=im(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=wg(n,e,s,t)),n.length>80*t){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let m=t;m<r;m+=t){const f=n[m],_=n[m+1];f<o&&(o=f),_<l&&(l=_),f>u&&(u=f),_>h&&(h=_)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Qa(s,a,t,o,l,c,0),a}function im(n,e,t,i,r){let s;if(r===Ng(n,e,t,i)>0)for(let a=e;a<t;a+=i)s=sd(a/i|0,n[a],n[a+1],s);else for(let a=t-i;a>=e;a-=i)s=sd(a/i|0,n[a],n[a+1],s);return s&&ta(s,s.next)&&(to(s),s=s.next),s}function fs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ta(t,t.next)||$t(t.prev,t,t.next)===0)){if(to(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Qa(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Cg(n,i,r,s);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?Mg(n,i,r,s):yg(n)){e.push(l.i,n.i,c.i),to(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Sg(fs(n),e),Qa(n,e,t,i,r,s,2)):a===2&&bg(n,e,t,i,r,s):Qa(fs(n),e,t,i,r,s,1);break}}}function yg(n){const e=n.prev,t=n,i=n.next;if($t(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(r,s,a),h=Math.min(o,l,c),m=Math.max(r,s,a),f=Math.max(o,l,c);let _=i.next;for(;_!==e;){if(_.x>=u&&_.x<=m&&_.y>=h&&_.y<=f&&Pa(r,o,s,l,a,c,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Mg(n,e,t,i){const r=n.prev,s=n,a=n.next;if($t(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,m=a.y,f=Math.min(o,l,c),_=Math.min(u,h,m),S=Math.max(o,l,c),d=Math.max(u,h,m),p=ih(f,_,e,t,i),v=ih(S,d,e,t,i);let g=n.prevZ,x=n.nextZ;for(;g&&g.z>=p&&x&&x.z<=v;){if(g.x>=f&&g.x<=S&&g.y>=_&&g.y<=d&&g!==r&&g!==a&&Pa(o,u,l,h,c,m,g.x,g.y)&&$t(g.prev,g,g.next)>=0||(g=g.prevZ,x.x>=f&&x.x<=S&&x.y>=_&&x.y<=d&&x!==r&&x!==a&&Pa(o,u,l,h,c,m,x.x,x.y)&&$t(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;g&&g.z>=p;){if(g.x>=f&&g.x<=S&&g.y>=_&&g.y<=d&&g!==r&&g!==a&&Pa(o,u,l,h,c,m,g.x,g.y)&&$t(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=S&&x.y>=_&&x.y<=d&&x!==r&&x!==a&&Pa(o,u,l,h,c,m,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Sg(n,e){let t=n;do{const i=t.prev,r=t.next.next;!ta(i,r)&&sm(i,t,t.next,r)&&eo(i,r)&&eo(r,i)&&(e.push(i.i,t.i,r.i),to(t),to(t.next),t=n=r),t=t.next}while(t!==n);return fs(t)}function bg(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dg(a,o)){let l=am(a,o);a=fs(a,a.next),l=fs(l,l.next),Qa(a,e,t,i,r,s,0),Qa(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function wg(n,e,t,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=im(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Lg(c))}r.sort(Eg);for(let s=0;s<r.length;s++)t=Tg(r[s],t);return t}function Eg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Tg(n,e){const t=Ag(n,e);if(!t)return e;const i=am(t,n);return fs(i,i.next),fs(t,t.next)}function Ag(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,a;if(ta(n,t))return t;do{if(ta(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&rm(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);eo(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Rg(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Rg(n,e){return $t(n.prev,n,e.prev)<0&&$t(e.next,n,n.next)<0}function Cg(n,e,t,i){let r=n;do r.z===0&&(r.z=ih(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Pg(r)}function Pg(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,t*=2}while(e>1);return n}function ih(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Lg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function rm(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Pa(n,e,t,i,r,s,a,o){return!(n===a&&e===o)&&rm(n,e,t,i,r,s,a,o)}function Dg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ig(n,e)&&(eo(n,e)&&eo(e,n)&&Ug(n,e)&&($t(n.prev,n,e.prev)||$t(n,e.prev,e))||ta(n,e)&&$t(n.prev,n,n.next)>0&&$t(e.prev,e,e.next)>0)}function $t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ta(n,e){return n.x===e.x&&n.y===e.y}function sm(n,e,t,i){const r=Qo($t(n,e,t)),s=Qo($t(n,e,i)),a=Qo($t(t,i,n)),o=Qo($t(t,i,e));return!!(r!==s&&a!==o||r===0&&$o(n,t,e)||s===0&&$o(n,i,e)||a===0&&$o(t,n,i)||o===0&&$o(t,e,i))}function $o(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Qo(n){return n>0?1:n<0?-1:0}function Ig(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function eo(n,e){return $t(n.prev,n,n.next)<0?$t(n,e,n.next)>=0&&$t(n,n.prev,e)>=0:$t(n,e,n.prev)<0||$t(n,n.next,e)<0}function Ug(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function am(n,e){const t=rh(n.i,n.x,n.y),i=rh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function sd(n,e,t,i){const r=rh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function to(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ng(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class Fg{static triangulate(e,t,i=2){return _g(e,t,i)}}class qs{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return qs.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];ad(e),od(i,e);let a=e.length;t.forEach(ad);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,od(i,t[l]);const o=Fg.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function ad(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function od(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ds extends ho{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ds(e.radius,e.detail)}}class fo extends At{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=yt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,h=new F,m=new Re,f=new F,_=new F,S=new F;let d=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:d=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-d,f.z=p*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(S.x,S.y,S.z);break;default:d=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-d,f.z=p*0,_.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(_)}for(let v=0;v<=t;v++){const g=i+v*u*r,x=Math.sin(g),M=Math.cos(g);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*x,h.y=e[b].y,h.z=e[b].x*M,a.push(h.x,h.y,h.z),m.x=v/t,m.y=b/(e.length-1),o.push(m.x,m.y);const T=l[3*b+0]*x,C=l[3*b+1],y=l[3*b+0]*M;c.push(T,C,y)}}for(let v=0;v<t;v++)for(let g=0;g<e.length-1;g++){const x=g+v*e.length,M=x,b=x+e.length,T=x+e.length+1,C=x+1;s.push(M,b,C),s.push(T,C,b)}this.setIndex(s),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.points,e.segments,e.phiStart,e.phiLength)}}class no extends ho{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new no(e.radius,e.detail)}}class sn extends At{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,m=t/l,f=[],_=[],S=[],d=[];for(let p=0;p<u;p++){const v=p*m-a;for(let g=0;g<c;g++){const x=g*h-s;_.push(x,-v,0),S.push(0,0,1),d.push(g/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const g=v+c*p,x=v+c*(p+1),M=v+1+c*(p+1),b=v+1+c*p;f.push(g,x,b),f.push(x,M,b)}this.setIndex(f),this.setAttribute("position",new st(_,3)),this.setAttribute("normal",new st(S,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wi extends At{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let h=e;const m=(t-e)/r,f=new F,_=new Re;for(let S=0;S<=r;S++){for(let d=0;d<=i;d++){const p=s+d/i*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}h+=m}for(let S=0;S<r;S++){const d=S*(i+1);for(let p=0;p<i;p++){const v=p+d,g=v,x=v+i+1,M=v+i+2,b=v+1;o.push(g,x,b),o.push(x,M,b)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Dc extends At{constructor(e=new Zh([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(s,3)),this.setAttribute("uv",new st(a,2));function c(u){const h=r.length/3,m=u.extractPoints(t);let f=m.shape;const _=m.holes;qs.isClockWise(f)===!1&&(f=f.reverse());for(let d=0,p=_.length;d<p;d++){const v=_[d];qs.isClockWise(v)===!0&&(_[d]=v.reverse())}const S=qs.triangulateShape(f,_);for(let d=0,p=_.length;d<p;d++){const v=_[d];f=f.concat(v)}for(let d=0,p=f.length;d<p;d++){const v=f[d];r.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let d=0,p=S.length;d<p;d++){const v=S[d],g=v[0]+h,x=v[1]+h,M=v[2]+h;i.push(g,x,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return zg(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=t[e.shapes[r]];i.push(a)}return new Dc(i,e.curveSegments)}}function zg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Tt extends At{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new F,m=new F,f=[],_=[],S=[],d=[];for(let p=0;p<=i;p++){const v=[],g=p/i;let x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){const b=M/t;h.x=-e*Math.cos(r+b*s)*Math.sin(a+g*o),h.y=e*Math.cos(a+g*o),h.z=e*Math.sin(r+b*s)*Math.sin(a+g*o),_.push(h.x,h.y,h.z),m.copy(h).normalize(),S.push(m.x,m.y,m.z),d.push(b+x,1-g),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const g=u[p][v+1],x=u[p][v],M=u[p+1][v],b=u[p+1][v+1];(p!==0||a>0)&&f.push(g,x,b),(p!==i-1||l<Math.PI)&&f.push(x,M,b)}this.setIndex(f),this.setAttribute("position",new st(_,3)),this.setAttribute("normal",new st(S,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class un extends At{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],l=[],c=[],u=new F,h=new F,m=new F;for(let f=0;f<=i;f++)for(let _=0;_<=r;_++){const S=_/r*s,d=f/i*Math.PI*2;h.x=(e+t*Math.cos(d))*Math.cos(S),h.y=(e+t*Math.cos(d))*Math.sin(S),h.z=t*Math.sin(d),o.push(h.x,h.y,h.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),m.subVectors(h,u).normalize(),l.push(m.x,m.y,m.z),c.push(_/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=r;_++){const S=(r+1)*f+_-1,d=(r+1)*(f-1)+_-1,p=(r+1)*(f-1)+_,v=(r+1)*f+_;a.push(S,d,v),a.push(d,p,v)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class pr extends At{constructor(e=new jh(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,l=new F,c=new Re;let u=new F;const h=[],m=[],f=[],_=[];S(),this.setIndex(_),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(m,3)),this.setAttribute("uv",new st(f,2));function S(){for(let g=0;g<t;g++)d(g);d(s===!1?t:0),v(),p()}function d(g){u=e.getPointAt(g/t,u);const x=a.normals[g],M=a.binormals[g];for(let b=0;b<=r;b++){const T=b/r*Math.PI*2,C=Math.sin(T),y=-Math.cos(T);l.x=y*x.x+C*M.x,l.y=y*x.y+C*M.y,l.z=y*x.z+C*M.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let g=1;g<=t;g++)for(let x=1;x<=r;x++){const M=(r+1)*(g-1)+(x-1),b=(r+1)*g+(x-1),T=(r+1)*g+x,C=(r+1)*(g-1)+x;_.push(M,b,C),_.push(b,T,C)}}function v(){for(let g=0;g<=t;g++)for(let x=0;x<=r;x++)c.x=g/t,c.y=x/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new pr(new th[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Bt extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sh extends Xi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new nt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class om extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lm extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ul={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class cm{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){const f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const um=new cm;class Ic{constructor(e){this.manager=e!==void 0?e:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bs=new WeakMap;class hm extends Ic{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ul.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Bs.get(a);h===void 0&&(h=[],Bs.set(a,h)),h.push({onLoad:t,onError:r})}return a}const o=Ja("img");function l(){u(),t&&t(this);const h=Bs.get(this)||[];for(let m=0;m<h.length;m++){const f=h[m];f.onLoad&&f.onLoad(this)}Bs.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),ul.remove(`image:${e}`);const m=Bs.get(this)||[];for(let f=0;f<m.length;f++){const _=m[f];_.onError&&_.onError(h)}Bs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ul.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Jh extends Ic{constructor(e){super(e)}load(e,t,i,r){const s=new mn,a=new hm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Uc extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Kh extends Uc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Eu=new Dt,ld=new F,cd=new F;class fm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rc,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cd),t.updateMatrixWorld(),Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ud=new Dt,wa=new F,Tu=new F;class Og extends fm{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),i.position.copy(wa),Tu.copy(i.position),Tu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Tu),i.updateMatrixWorld(),r.makeTranslation(-wa.x,-wa.y,-wa.z),ud.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud,i.coordinateSystem,i.reversedDepth)}}class dm extends Uc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Og}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class $h extends zh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kg extends fm{constructor(){super(new $h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sc extends Uc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new kg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pm extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class mm extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function hd(n,e,t,i){const r=Bg(i);switch(t){case Rh:return n*e;case co:return n*e/r.components*r.byteLength;case Mc:return n*e/r.components*r.byteLength;case Ph:return n*e*2/r.components*r.byteLength;case Sc:return n*e*2/r.components*r.byteLength;case Ch:return n*e*3/r.components*r.byteLength;case Zn:return n*e*4/r.components*r.byteLength;case bc:return n*e*4/r.components*r.byteLength;case Da:case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Pl:return Math.max(n,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(n,8)*Math.max(e,8)/2;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yl:case Zl:case Jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kl:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ql:case ec:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bg(n){switch(n){case Mi:case wh:return{byteLength:1,components:1};case Zs:case Eh:case vs:return{byteLength:2,components:1};case _c:case yc:return{byteLength:2,components:4};case Nr:case xc:case vi:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vc);function gm(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Vg(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let m=0;for(let f=1;f<h.length;f++){const _=h[m],S=h[f];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++m,h[m]=S)}h.length=m+1;for(let f=0,_=h.length;f<_;f++){const S=h[f];n.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t1=`#ifdef USE_IRIDESCENCE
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
#endif`,n1=`#ifdef USE_BUMPMAP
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
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h1=`#define PI 3.141592653589793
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
} // validated`,f1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d1=`vec3 transformedNormal = objectNormal;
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
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x1="gl_FragColor = linearToOutputTexel( gl_FragColor );",_1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C1=`#ifdef USE_GRADIENTMAP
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
}`,P1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I1=`uniform bool receiveShadow;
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
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,N1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k1=`PhysicalMaterial material;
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
#endif`,B1=`struct PhysicalMaterial {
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
}`,V1=`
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
#endif`,H1=`#if defined( RE_IndirectDiffuse )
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
#endif`,G1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K1=`#if defined( USE_POINTS_UV )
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
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ev=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`#ifdef USE_MORPHTARGETS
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
#endif`,rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uv=`#ifdef USE_NORMALMAP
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
#endif`,hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tv=`float getShadowMask() {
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
}`,Av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,Fv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hv=`uniform sampler2D t2D;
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`#include <common>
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
}`,Yv=`#if DEPTH_PACKING == 3200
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
}`,Zv=`#define DISTANCE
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
}`,Jv=`#define DISTANCE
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`uniform float scale;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,rx=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,ax=`#define MATCAP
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
}`,ox=`#define NORMAL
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
}`,lx=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,ux=`#define PHONG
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
}`,hx=`#define STANDARD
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
}`,fx=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,px=`#define TOON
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
}`,mx=`uniform float size;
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
}`,gx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,xx=`uniform vec3 color;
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
}`,_x=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Hg,alphahash_pars_fragment:Gg,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:jg,aomap_fragment:Yg,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:Kg,begin_vertex:$g,beginnormal_vertex:Qg,bsdfs:e1,iridescence_fragment:t1,bumpmap_pars_fragment:n1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:r1,clipping_planes_pars_vertex:s1,clipping_planes_vertex:a1,color_fragment:o1,color_pars_fragment:l1,color_pars_vertex:c1,color_vertex:u1,common:h1,cube_uv_reflection_fragment:f1,defaultnormal_vertex:d1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:v1,colorspace_fragment:x1,colorspace_pars_fragment:_1,envmap_fragment:y1,envmap_common_pars_fragment:M1,envmap_pars_fragment:S1,envmap_pars_vertex:b1,envmap_physical_pars_fragment:U1,envmap_vertex:w1,fog_vertex:E1,fog_pars_vertex:T1,fog_fragment:A1,fog_pars_fragment:R1,gradientmap_pars_fragment:C1,lightmap_pars_fragment:P1,lights_lambert_fragment:L1,lights_lambert_pars_fragment:D1,lights_pars_begin:I1,lights_toon_fragment:N1,lights_toon_pars_fragment:F1,lights_phong_fragment:z1,lights_phong_pars_fragment:O1,lights_physical_fragment:k1,lights_physical_pars_fragment:B1,lights_fragment_begin:V1,lights_fragment_maps:H1,lights_fragment_end:G1,logdepthbuf_fragment:W1,logdepthbuf_pars_fragment:X1,logdepthbuf_pars_vertex:q1,logdepthbuf_vertex:j1,map_fragment:Y1,map_pars_fragment:Z1,map_particle_fragment:J1,map_particle_pars_fragment:K1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:Q1,morphinstance_vertex:ev,morphcolor_vertex:tv,morphnormal_vertex:nv,morphtarget_pars_vertex:iv,morphtarget_vertex:rv,normal_fragment_begin:sv,normal_fragment_maps:av,normal_pars_fragment:ov,normal_pars_vertex:lv,normal_vertex:cv,normalmap_pars_fragment:uv,clearcoat_normal_fragment_begin:hv,clearcoat_normal_fragment_maps:fv,clearcoat_pars_fragment:dv,iridescence_pars_fragment:pv,opaque_fragment:mv,packing:gv,premultiplied_alpha_fragment:vv,project_vertex:xv,dithering_fragment:_v,dithering_pars_fragment:yv,roughnessmap_fragment:Mv,roughnessmap_pars_fragment:Sv,shadowmap_pars_fragment:bv,shadowmap_pars_vertex:wv,shadowmap_vertex:Ev,shadowmask_pars_fragment:Tv,skinbase_vertex:Av,skinning_pars_vertex:Rv,skinning_vertex:Cv,skinnormal_vertex:Pv,specularmap_fragment:Lv,specularmap_pars_fragment:Dv,tonemapping_fragment:Iv,tonemapping_pars_fragment:Uv,transmission_fragment:Nv,transmission_pars_fragment:Fv,uv_pars_fragment:zv,uv_pars_vertex:Ov,uv_vertex:kv,worldpos_vertex:Bv,background_vert:Vv,background_frag:Hv,backgroundCube_vert:Gv,backgroundCube_frag:Wv,cube_vert:Xv,cube_frag:qv,depth_vert:jv,depth_frag:Yv,distanceRGBA_vert:Zv,distanceRGBA_frag:Jv,equirect_vert:Kv,equirect_frag:$v,linedashed_vert:Qv,linedashed_frag:ex,meshbasic_vert:tx,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:rx,meshmatcap_vert:sx,meshmatcap_frag:ax,meshnormal_vert:ox,meshnormal_frag:lx,meshphong_vert:cx,meshphong_frag:ux,meshphysical_vert:hx,meshphysical_frag:fx,meshtoon_vert:dx,meshtoon_frag:px,points_vert:mx,points_frag:gx,shadow_vert:vx,shadow_frag:xx,sprite_vert:_x,sprite_frag:yx},Ue={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},pi={basic:{uniforms:In([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:In([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new nt(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:In([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:In([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:In([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new nt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:In([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:In([Ue.points,Ue.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:In([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:In([Ue.common,Ue.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:In([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:In([Ue.sprite,Ue.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:In([Ue.common,Ue.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:In([Ue.lights,Ue.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};pi.physical={uniforms:In([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const el={r:0,b:0,g:0},Yr=new wn,Mx=new Dt;function Sx(n,e,t,i,r,s,a){const o=new nt(0);let l=s===!0?0:1,c,u,h=null,m=0,f=null;function _(g){let x=g.isScene===!0?g.background:null;return x&&x.isTexture&&(x=(g.backgroundBlurriness>0?t:e).get(x)),x}function S(g){let x=!1;const M=_(g);M===null?p(o,l):M&&M.isColor&&(p(M,1),x=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(g,x){const M=_(x);M&&(M.isCubeTexture||M.mapping===lo)?(u===void 0&&(u=new Mt(new en(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Qs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Yr.copy(x.backgroundRotation),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(Yr)),u.material.toneMapped=Ct.getTransfer(M.colorSpace)!==Ot,(h!==M||m!==M.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,m=M.version,f=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Mt(new sn(2,2),new En({name:"BackgroundMaterial",uniforms:Qs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(M.colorSpace)!==Ot,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||m!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,m=M.version,f=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function p(g,x){g.getRGB(el,qp(n)),i.buffers.color.setClear(el.r,el.g,el.b,x,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,x=1){o.set(g),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(o,l)},render:S,addToRenderList:d,dispose:v}}function bx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=m(null);let s=r,a=!1;function o(w,E,R,D,z){let L=!1;const O=h(D,R,E);s!==O&&(s=O,c(s.object)),L=f(w,D,R,z),L&&_(w,D,R,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,x(w,E,R,D),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,E,R){const D=R.wireframe===!0;let z=i[w.id];z===void 0&&(z={},i[w.id]=z);let L=z[E.id];L===void 0&&(L={},z[E.id]=L);let O=L[D];return O===void 0&&(O=m(l()),L[D]=O),O}function m(w){const E=[],R=[],D=[];for(let z=0;z<t;z++)E[z]=0,R[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:D,object:w,attributes:{},index:null}}function f(w,E,R,D){const z=s.attributes,L=E.attributes;let O=0;const X=R.getAttributes();for(const k in X)if(X[k].location>=0){const oe=z[k];let W=L[k];if(W===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(W=w.instanceColor)),oe===void 0||oe.attribute!==W||W&&oe.data!==W.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function _(w,E,R,D){const z={},L=E.attributes;let O=0;const X=R.getAttributes();for(const k in X)if(X[k].location>=0){let oe=L[k];oe===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor));const W={};W.attribute=oe,oe&&oe.data&&(W.data=oe.data),z[k]=W,O++}s.attributes=z,s.attributesNum=O,s.index=D}function S(){const w=s.newAttributes;for(let E=0,R=w.length;E<R;E++)w[E]=0}function d(w){p(w,0)}function p(w,E){const R=s.newAttributes,D=s.enabledAttributes,z=s.attributeDivisors;R[w]=1,D[w]===0&&(n.enableVertexAttribArray(w),D[w]=1),z[w]!==E&&(n.vertexAttribDivisor(w,E),z[w]=E)}function v(){const w=s.newAttributes,E=s.enabledAttributes;for(let R=0,D=E.length;R<D;R++)E[R]!==w[R]&&(n.disableVertexAttribArray(R),E[R]=0)}function g(w,E,R,D,z,L,O){O===!0?n.vertexAttribIPointer(w,E,R,z,L):n.vertexAttribPointer(w,E,R,D,z,L)}function x(w,E,R,D){S();const z=D.attributes,L=R.getAttributes(),O=E.defaultAttributeValues;for(const X in L){const k=L[X];if(k.location>=0){let Q=z[X];if(Q===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),Q!==void 0){const oe=Q.normalized,W=Q.itemSize,Z=e.get(Q);if(Z===void 0)continue;const te=Z.buffer,N=Z.type,ne=Z.bytesPerElement,j=N===n.INT||N===n.UNSIGNED_INT||Q.gpuType===xc;if(Q.isInterleavedBufferAttribute){const J=Q.data,ve=J.stride,me=Q.offset;if(J.isInstancedInterleavedBuffer){for(let Ee=0;Ee<k.locationSize;Ee++)p(k.location+Ee,J.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ee=0;Ee<k.locationSize;Ee++)d(k.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Ee=0;Ee<k.locationSize;Ee++)g(k.location+Ee,W/k.locationSize,N,oe,ve*ne,(me+W/k.locationSize*Ee)*ne,j)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)p(k.location+J,Q.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<k.locationSize;J++)d(k.location+J);n.bindBuffer(n.ARRAY_BUFFER,te);for(let J=0;J<k.locationSize;J++)g(k.location+J,W/k.locationSize,N,oe,W*ne,W/k.locationSize*J*ne,j)}}else if(O!==void 0){const oe=O[X];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(k.location,oe);break;case 3:n.vertexAttrib3fv(k.location,oe);break;case 4:n.vertexAttrib4fv(k.location,oe);break;default:n.vertexAttrib1fv(k.location,oe)}}}}v()}function M(){C();for(const w in i){const E=i[w];for(const R in E){const D=E[R];for(const z in D)u(D[z].object),delete D[z];delete E[R]}delete i[w]}}function b(w){if(i[w.id]===void 0)return;const E=i[w.id];for(const R in E){const D=E[R];for(const z in D)u(D[z].object),delete D[z];delete E[R]}delete i[w.id]}function T(w){for(const E in i){const R=i[E];if(R[w.id]===void 0)continue;const D=R[w.id];for(const z in D)u(D[z].object),delete D[z];delete R[w.id]}}function C(){y(),a=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:S,enableAttribute:d,disableUnusedAttributes:v}}function wx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];t.update(f,i,1)}function l(c,u,h,m){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)a(c[_],u[_],m[_]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,m,0,h);let _=0;for(let S=0;S<h;S++)_+=u[S]*m[S];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ex(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==Zn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Mi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==vi&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=_>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:v,maxVaryings:g,maxFragmentUniforms:x,vertexTextures:M,maxSamples:b}}function Tx(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ar,o=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){const f=h.length!==0||m||i!==0||r;return r=m,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,m){t=u(h,m,0)},this.setState=function(h,m,f){const _=h.clippingPlanes,S=h.clipIntersection,d=h.clipShadows,p=n.get(h);if(!r||_===null||_.length===0||s&&!d)s?u(null):c();else{const v=s?0:i,g=v*4;let x=p.clippingState||null;l.value=x,x=u(_,m,g,f);for(let M=0;M!==g;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,m,f,_){const S=h!==null?h.length:0;let d=null;if(S!==0){if(d=l.value,_!==!0||d===null){const p=f+S*4,v=m.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<p)&&(d=new Float32Array(p));for(let g=0,x=f;g!==S;++g,x+=4)a.copy(h[g]).applyMatrix4(v,o),a.normal.toArray(d,x),d[x+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,d}}function Ax(n){let e=new WeakMap;function t(a,o){return o===El?a.mapping=ls:o===Tl&&(a.mapping=cs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===El||o===Tl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Zp(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Gs=4,fd=[.125,.215,.35,.446,.526,.582],ts=20,Au=new $h,dd=new nt;let Ru=null,Cu=0,Pu=0,Lu=!1;const es=(1+Math.sqrt(5))/2,Vs=1/es,pd=[new F(-es,Vs,0),new F(es,Vs,0),new F(-Vs,0,es),new F(Vs,0,es),new F(0,es,-Vs),new F(0,es,Vs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Rx=new F;class ac{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Rx}=s;Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ru,Cu,Pu),this._renderer.xr.enabled=Lu,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:vs,format:Zn,colorSpace:us,depthBuffer:!1},r=md(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=md(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cx(s)),this._blurMaterial=Px(s,e,t)}return r}_compileMaterial(e){const t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Au)}_sceneToCubeUV(e,t,i,r,s){const l=new Bn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,f=h.toneMapping;h.getClearColor(dd),h.toneMapping=ar,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const S=new Pt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),d=new Mt(new en,S);let p=!1;const v=e.background;v?v.isColor&&(S.color.copy(v),e.background=null,p=!0):(S.color.copy(dd),p=!0);for(let g=0;g<6;g++){const x=g%3;x===0?(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[g],s.y,s.z)):x===1?(l.up.set(0,0,c[g]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[g],s.z)):(l.up.set(0,c[g],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[g]));const M=this._cubeSize;tl(r,x*M,g>2?M:0,M,M),h.setRenderTarget(r),p&&h.render(d,l),h.render(e,l)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=f,h.autoClear=m,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===ls||e.mapping===cs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Mt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;tl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Au)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=pd[(r-s-1)%pd.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Mt(this._lodPlanes[r],c),m=c.uniforms,f=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ts-1),S=s/_,d=isFinite(s)?1+Math.floor(u*S):ts;d>ts&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ts}`);const p=[];let v=0;for(let T=0;T<ts;++T){const C=T/S,y=Math.exp(-C*C/2);p.push(y),T===0?v+=y:T<d&&(v+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;m.envMap.value=e.texture,m.samples.value=d,m.weights.value=p,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);const{_lodMax:g}=this;m.dTheta.value=_,m.mipInt.value=g-i;const x=this._sizeLods[r],M=3*x*(r>g-Gs?r-g+Gs:0),b=4*(this._cubeSize-x);tl(t,M,b,3*x,2*x),l.setRenderTarget(t),l.render(h,Au)}}function Cx(n){const e=[],t=[],i=[];let r=n;const s=n-Gs+1+fd.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Gs?l=fd[a-n+Gs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,m=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,S=3,d=2,p=1,v=new Float32Array(S*_*f),g=new Float32Array(d*_*f),x=new Float32Array(p*_*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,C=b>2?0:-1,y=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(y,S*_*b),g.set(m,d*_*b);const w=[b,b,b,b,b,b];x.set(w,p*_*b)}const M=new At;M.setAttribute("position",new Mn(v,S)),M.setAttribute("uv",new Mn(g,d)),M.setAttribute("faceIndex",new Mn(x,p)),e.push(M),r>Gs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function md(n,e,t){const i=new Fr(n,e,t);return i.texture.mapping=lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Px(n,e,t){const i=new Float32Array(ts),r=new F(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function gd(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function vd(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function Lx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===El||l===Tl,u=l===ls||l===cs;if(c||u){let h=e.get(o);const m=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return t===null&&(t=new ac(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new ac(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Dx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ka("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ix(n,e,t,i){const r={},s=new WeakMap;function a(h){const m=h.target;m.index!==null&&e.remove(m.index);for(const _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",a),delete r[m.id];const f=s.get(m);f&&(e.remove(f),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(h,m){return r[m.id]===!0||(m.addEventListener("dispose",a),r[m.id]=!0,t.memory.geometries++),m}function l(h){const m=h.attributes;for(const f in m)e.update(m[f],n.ARRAY_BUFFER)}function c(h){const m=[],f=h.index,_=h.attributes.position;let S=0;if(f!==null){const v=f.array;S=f.version;for(let g=0,x=v.length;g<x;g+=3){const M=v[g+0],b=v[g+1],T=v[g+2];m.push(M,b,b,T,T,M)}}else if(_!==void 0){const v=_.array;S=_.version;for(let g=0,x=v.length/3-1;g<x;g+=3){const M=g+0,b=g+1,T=g+2;m.push(M,b,b,T,T,M)}}else return;const d=new(kp(m)?Fh:Nh)(m,1);d.version=S;const p=s.get(h);p&&e.remove(p),s.set(h,d)}function u(h){const m=s.get(h);if(m){const f=h.index;f!==null&&m.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Ux(n,e,t){let i;function r(m){i=m}let s,a;function o(m){s=m.type,a=m.bytesPerElement}function l(m,f){n.drawElements(i,f,s,m*a),t.update(f,i,1)}function c(m,f,_){_!==0&&(n.drawElementsInstanced(i,f,s,m*a,_),t.update(f,i,_))}function u(m,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,m,0,_);let d=0;for(let p=0;p<_;p++)d+=f[p];t.update(d,i,1)}function h(m,f,_,S){if(_===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<m.length;p++)c(m[p]/a,f[p],S[p]);else{d.multiDrawElementsInstancedWEBGL(i,f,0,s,m,0,S,0,_);let p=0;for(let v=0;v<_;v++)p+=f[v]*S[v];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Nx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Fx(n,e,t){const i=new WeakMap,r=new Ft;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let m=i.get(o);if(m===void 0||m.count!==h){let w=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",w)};var f=w;m!==void 0&&m.texture.dispose();const _=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],g=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),S===!0&&(x=2),d===!0&&(x=3);let M=o.attributes.position.count*x,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const T=new Float32Array(M*b*4*h),C=new Ih(T,M,b,h);C.type=vi,C.needsUpdate=!0;const y=x*4;for(let E=0;E<h;E++){const R=p[E],D=v[E],z=g[E],L=M*b*4*E;for(let O=0;O<R.count;O++){const X=O*y;_===!0&&(r.fromBufferAttribute(R,O),T[L+X+0]=r.x,T[L+X+1]=r.y,T[L+X+2]=r.z,T[L+X+3]=0),S===!0&&(r.fromBufferAttribute(D,O),T[L+X+4]=r.x,T[L+X+5]=r.y,T[L+X+6]=r.z,T[L+X+7]=0),d===!0&&(r.fromBufferAttribute(z,O),T[L+X+8]=r.x,T[L+X+9]=r.y,T[L+X+10]=r.z,T[L+X+11]=z.itemSize===4?r.w:1)}}m={count:h,texture:C,size:new Re(M,b)},i.set(o,m),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let d=0;d<c.length;d++)_+=c[d];const S=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:s}}function zx(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const m=l.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const vm=new mn,xd=new Vh(1,1),xm=new Ih,_m=new Gp,ym=new Oh,_d=[],yd=[],Md=new Float32Array(16),Sd=new Float32Array(9),bd=new Float32Array(4);function ua(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=_d[r];if(s===void 0&&(s=new Float32Array(r),_d[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nc(n,e){let t=yd[e];t===void 0&&(t=new Int32Array(e),yd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ox(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),vn(t,e)}}function Bx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),vn(t,e)}}function Vx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),vn(t,e)}}function Hx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;bd.set(i),n.uniformMatrix2fv(this.addr,!1,bd),vn(t,i)}}function Gx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;Sd.set(i),n.uniformMatrix3fv(this.addr,!1,Sd),vn(t,i)}}function Wx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;Md.set(i),n.uniformMatrix4fv(this.addr,!1,Md),vn(t,i)}}function Xx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function qx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),vn(t,e)}}function jx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),vn(t,e)}}function Yx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),vn(t,e)}}function Zx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Jx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),vn(t,e)}}function Kx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),vn(t,e)}}function $x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),vn(t,e)}}function Qx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(xd.compareFunction=Lh,s=xd):s=vm,t.setTexture2D(e||s,r)}function e2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||_m,r)}function t2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ym,r)}function n2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||xm,r)}function i2(n){switch(n){case 5126:return Ox;case 35664:return kx;case 35665:return Bx;case 35666:return Vx;case 35674:return Hx;case 35675:return Gx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return jx;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return Jx;case 36295:return Kx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}function r2(n,e){n.uniform1fv(this.addr,e)}function s2(n,e){const t=ua(e,this.size,2);n.uniform2fv(this.addr,t)}function a2(n,e){const t=ua(e,this.size,3);n.uniform3fv(this.addr,t)}function o2(n,e){const t=ua(e,this.size,4);n.uniform4fv(this.addr,t)}function l2(n,e){const t=ua(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function c2(n,e){const t=ua(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function u2(n,e){const t=ua(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function h2(n,e){n.uniform1iv(this.addr,e)}function f2(n,e){n.uniform2iv(this.addr,e)}function d2(n,e){n.uniform3iv(this.addr,e)}function p2(n,e){n.uniform4iv(this.addr,e)}function m2(n,e){n.uniform1uiv(this.addr,e)}function g2(n,e){n.uniform2uiv(this.addr,e)}function v2(n,e){n.uniform3uiv(this.addr,e)}function x2(n,e){n.uniform4uiv(this.addr,e)}function _2(n,e,t){const i=this.cache,r=e.length,s=Nc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||vm,s[a])}function y2(n,e,t){const i=this.cache,r=e.length,s=Nc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||_m,s[a])}function M2(n,e,t){const i=this.cache,r=e.length,s=Nc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ym,s[a])}function S2(n,e,t){const i=this.cache,r=e.length,s=Nc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||xm,s[a])}function b2(n){switch(n){case 5126:return r2;case 35664:return s2;case 35665:return a2;case 35666:return o2;case 35674:return l2;case 35675:return c2;case 35676:return u2;case 5124:case 35670:return h2;case 35667:case 35671:return f2;case 35668:case 35672:return d2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return v2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return _2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return S2}}class w2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=i2(t.type)}}class E2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b2(t.type)}}class T2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Du=/(\w+)(\])?(\[|\.)?/g;function wd(n,e){n.seq.push(e),n.map[e.id]=e}function A2(n,e,t){const i=n.name,r=i.length;for(Du.lastIndex=0;;){const s=Du.exec(i),a=Du.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){wd(t,c===void 0?new w2(o,n,e):new E2(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new T2(o),wd(t,h)),t=h}}}class hl{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);A2(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Ed(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const R2=37297;let C2=0;function P2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Td=new vt;function L2(n){Ct._getMatrix(Td,Ct.workingColorSpace,n);const e=`mat3( ${Td.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case ja:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ad(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+P2(n.getShaderSource(e),o)}else return s}function D2(n,e){const t=L2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function I2(n,e){let t;switch(e){case Mp:t="Linear";break;case Sp:t="Reinhard";break;case bp:t="Cineon";break;case wp:t="ACESFilmic";break;case Tp:t="AgX";break;case Ap:t="Neutral";break;case Ep:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nl=new F;function U2(){Ct.getLuminanceCoefficients(nl);const n=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function F2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function z2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function La(n){return n!==""}function Rd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const O2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(n){return n.replace(O2,B2)}const k2=new Map;function B2(n,e){let t=xt[e];if(t===void 0){const i=k2.get(e);if(i!==void 0)t=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}const V2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(n){return n.replace(V2,H2)}function H2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ld(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function G2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===np?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function W2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ls:case cs:e="ENVMAP_TYPE_CUBE";break;case lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function X2(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===cs&&(e="ENVMAP_MODE_REFRACTION"),e}function q2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sh:e="ENVMAP_BLENDING_MULTIPLY";break;case _p:e="ENVMAP_BLENDING_MIX";break;case yp:e="ENVMAP_BLENDING_ADD";break}return e}function j2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Y2(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=G2(t),c=W2(t),u=X2(t),h=q2(t),m=j2(t),f=N2(t),_=F2(s),S=r.createProgram();let d,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(La).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(La).join(`
`),p.length>0&&(p+=`
`)):(d=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?xt.tonemapping_pars_fragment:"",t.toneMapping!==ar?I2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,D2("linearToOutputTexel",t.outputColorSpace),U2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),a=ah(a),a=Rd(a,t),a=Cd(a,t),o=ah(o),o=Rd(o,t),o=Cd(o,t),a=Pd(a),o=Pd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const g=v+d+a,x=v+p+o,M=Ed(r,r.VERTEX_SHADER,g),b=Ed(r,r.FRAGMENT_SHADER,x);r.attachShader(S,M),r.attachShader(S,b),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function T(E){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(S)||"",D=r.getShaderInfoLog(M)||"",z=r.getShaderInfoLog(b)||"",L=R.trim(),O=D.trim(),X=z.trim();let k=!0,Q=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,S,M,b);else{const oe=Ad(r,M,"vertex"),W=Ad(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+oe+`
`+W)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(O===""||X==="")&&(Q=!1);Q&&(E.diagnostics={runnable:k,programLog:L,vertexShader:{log:O,prefix:d},fragmentShader:{log:X,prefix:p}})}r.deleteShader(M),r.deleteShader(b),C=new hl(r,S),y=z2(r,S)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(S,R2)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C2++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=M,this.fragmentShader=b,this}let Z2=0;class J2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new K2(e),t.set(e,i)),i}}class K2{constructor(e){this.id=Z2++,this.code=e,this.usedTimes=0}}function $2(n,e,t,i,r,s,a){const o=new Uh,l=new J2,c=new Set,u=[],h=r.logarithmicDepthBuffer,m=r.vertexTextures;let f=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(y){return c.add(y),y===0?"uv":`uv${y}`}function d(y,w,E,R,D){const z=R.fog,L=D.geometry,O=y.isMeshStandardMaterial?R.environment:null,X=(y.isMeshStandardMaterial?t:e).get(y.envMap||O),k=X&&X.mapping===lo?X.image.height:null,Q=_[y.type];y.precision!==null&&(f=r.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const oe=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=oe!==void 0?oe.length:0;let Z=0;L.morphAttributes.position!==void 0&&(Z=1),L.morphAttributes.normal!==void 0&&(Z=2),L.morphAttributes.color!==void 0&&(Z=3);let te,N,ne,j;if(Q){const Rt=pi[Q];te=Rt.vertexShader,N=Rt.fragmentShader}else te=y.vertexShader,N=y.fragmentShader,l.update(y),ne=l.getVertexShaderID(y),j=l.getFragmentShaderID(y);const J=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),me=D.isInstancedMesh===!0,Ee=D.isBatchedMesh===!0,Y=!!y.map,xe=!!y.matcap,U=!!X,ke=!!y.aoMap,Ce=!!y.lightMap,Fe=!!y.bumpMap,ye=!!y.normalMap,et=!!y.displacementMap,he=!!y.emissiveMap,He=!!y.metalnessMap,pt=!!y.roughnessMap,Et=y.anisotropy>0,I=y.clearcoat>0,A=y.dispersion>0,q=y.iridescence>0,ie=y.sheen>0,de=y.transmission>0,re=Et&&!!y.anisotropyMap,je=I&&!!y.clearcoatMap,Te=I&&!!y.clearcoatNormalMap,qe=I&&!!y.clearcoatRoughnessMap,We=q&&!!y.iridescenceMap,be=q&&!!y.iridescenceThicknessMap,Ne=ie&&!!y.sheenColorMap,it=ie&&!!y.sheenRoughnessMap,Xe=!!y.specularMap,Le=!!y.specularColorMap,$e=!!y.specularIntensityMap,B=de&&!!y.transmissionMap,Se=de&&!!y.thicknessMap,Ae=!!y.gradientMap,Be=!!y.alphaMap,ge=y.alphaTest>0,ae=!!y.alphaHash,De=!!y.extensions;let rt=ar;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(rt=n.toneMapping);const zt={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:te,fragmentShader:N,defines:y.defines,customVertexShaderID:ne,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&D._colorsTexture!==null,instancing:me,instancingColor:me&&D.instanceColor!==null,instancingMorph:me&&D.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:us,alphaToCoverage:!!y.alphaToCoverage,map:Y,matcap:xe,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:k,aoMap:ke,lightMap:Ce,bumpMap:Fe,normalMap:ye,displacementMap:m&&et,emissiveMap:he,normalMapObjectSpace:ye&&y.normalMapType===Lp,normalMapTangentSpace:ye&&y.normalMapType===wc,metalnessMap:He,roughnessMap:pt,anisotropy:Et,anisotropyMap:re,clearcoat:I,clearcoatMap:je,clearcoatNormalMap:Te,clearcoatRoughnessMap:qe,dispersion:A,iridescence:q,iridescenceMap:We,iridescenceThicknessMap:be,sheen:ie,sheenColorMap:Ne,sheenRoughnessMap:it,specularMap:Xe,specularColorMap:Le,specularIntensityMap:$e,transmission:de,transmissionMap:B,thicknessMap:Se,gradientMap:Ae,opaque:y.transparent===!1&&y.blending===ss&&y.alphaToCoverage===!1,alphaMap:Be,alphaTest:ge,alphaHash:ae,combine:y.combine,mapUv:Y&&S(y.map.channel),aoMapUv:ke&&S(y.aoMap.channel),lightMapUv:Ce&&S(y.lightMap.channel),bumpMapUv:Fe&&S(y.bumpMap.channel),normalMapUv:ye&&S(y.normalMap.channel),displacementMapUv:et&&S(y.displacementMap.channel),emissiveMapUv:he&&S(y.emissiveMap.channel),metalnessMapUv:He&&S(y.metalnessMap.channel),roughnessMapUv:pt&&S(y.roughnessMap.channel),anisotropyMapUv:re&&S(y.anisotropyMap.channel),clearcoatMapUv:je&&S(y.clearcoatMap.channel),clearcoatNormalMapUv:Te&&S(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&S(y.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&S(y.iridescenceMap.channel),iridescenceThicknessMapUv:be&&S(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&S(y.sheenColorMap.channel),sheenRoughnessMapUv:it&&S(y.sheenRoughnessMap.channel),specularMapUv:Xe&&S(y.specularMap.channel),specularColorMapUv:Le&&S(y.specularColorMap.channel),specularIntensityMapUv:$e&&S(y.specularIntensityMap.channel),transmissionMapUv:B&&S(y.transmissionMap.channel),thicknessMapUv:Se&&S(y.thicknessMap.channel),alphaMapUv:Be&&S(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ye||Et),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Y||Be),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:D.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Z,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Y&&y.map.isVideoTexture===!0&&Ct.getTransfer(y.map.colorSpace)===Ot,decodeVideoTextureEmissive:he&&y.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(y.emissiveMap.colorSpace)===Ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===rn,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:De&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&y.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function p(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const E in y.defines)w.push(E),w.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(v(w,y),g(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function v(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function g(y,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const w=_[y.type];let E;if(w){const R=pi[w];E=jp.clone(R.uniforms)}else E=y.uniforms;return E}function M(y,w){let E;for(let R=0,D=u.length;R<D;R++){const z=u[R];if(z.cacheKey===w){E=z,++E.usedTimes;break}}return E===void 0&&(E=new Y2(n,w,y,s),u.push(E)),E}function b(y){if(--y.usedTimes===0){const w=u.indexOf(y);u[w]=u[u.length-1],u.pop(),y.destroy()}}function T(y){l.remove(y)}function C(){l.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:C}}function Q2(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function e_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Dd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Id(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,m,f,_,S,d){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:m,material:f,groupOrder:_,renderOrder:h.renderOrder,z:S,group:d},n[e]=p):(p.id=h.id,p.object=h,p.geometry=m,p.material=f,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=S,p.group=d),e++,p}function o(h,m,f,_,S,d){const p=a(h,m,f,_,S,d);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(h,m,f,_,S,d){const p=a(h,m,f,_,S,d);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,m){t.length>1&&t.sort(h||e_),i.length>1&&i.sort(m||Dd),r.length>1&&r.sort(m||Dd)}function u(){for(let h=e,m=n.length;h<m;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function t_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Id,n.set(i,[a])):r>=s.length?(a=new Id,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function n_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new nt};break;case"SpotLight":t={position:new F,direction:new F,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function i_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let r_=0;function s_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function a_(n){const e=new n_,t=i_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new Dt,a=new Dt;function o(c){let u=0,h=0,m=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,_=0,S=0,d=0,p=0,v=0,g=0,x=0,M=0,b=0,T=0;c.sort(s_);for(let y=0,w=c.length;y<w;y++){const E=c[y],R=E.color,D=E.intensity,z=E.distance,L=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=R.r*D,h+=R.g*D,m+=R.b*D;else if(E.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(E.sh.coefficients[O],D);T++}else if(E.isDirectionalLight){const O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const X=E.shadow,k=t.get(E);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=E.shadow.matrix,v++}i.directional[f]=O,f++}else if(E.isSpotLight){const O=e.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(R).multiplyScalar(D),O.distance=z,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,i.spot[S]=O;const X=E.shadow;if(E.map&&(i.spotLightMap[M]=E.map,M++,X.updateMatrices(E),E.castShadow&&b++),i.spotLightMatrix[S]=X.matrix,E.castShadow){const k=t.get(E);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.spotShadow[S]=k,i.spotShadowMap[S]=L,x++}S++}else if(E.isRectAreaLight){const O=e.get(E);O.color.copy(R).multiplyScalar(D),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),i.rectArea[d]=O,d++}else if(E.isPointLight){const O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){const X=E.shadow,k=t.get(E);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,i.pointShadow[_]=k,i.pointShadowMap[_]=L,i.pointShadowMatrix[_]=E.shadow.matrix,g++}i.point[_]=O,_++}else if(E.isHemisphereLight){const O=e.get(E);O.skyColor.copy(E.color).multiplyScalar(D),O.groundColor.copy(E.groundColor).multiplyScalar(D),i.hemi[p]=O,p++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;const C=i.hash;(C.directionalLength!==f||C.pointLength!==_||C.spotLength!==S||C.rectAreaLength!==d||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==g||C.numSpotShadows!==x||C.numSpotMaps!==M||C.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=S,i.rectArea.length=d,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,C.directionalLength=f,C.pointLength=_,C.spotLength=S,C.rectAreaLength=d,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=g,C.numSpotShadows=x,C.numSpotMaps=M,C.numLightProbes=T,i.version=r_++)}function l(c,u){let h=0,m=0,f=0,_=0,S=0;const d=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const g=c[p];if(g.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),h++}else if(g.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),f++}else if(g.isRectAreaLight){const x=i.rectArea[_];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(d),a.identity(),s.copy(g.matrixWorld),s.premultiply(d),a.extractRotation(s),x.halfWidth.set(g.width*.5,0,0),x.halfHeight.set(0,g.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),_++}else if(g.isPointLight){const x=i.point[m];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(d),m++}else if(g.isHemisphereLight){const x=i.hemi[S];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(d),S++}}}return{setup:o,setupView:l,state:i}}function Ud(n){const e=new a_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function o_(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Ud(n),e.set(r,[o])):s>=a.length?(o=new Ud(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`;function u_(n,e,t){let i=new Rc;const r=new Re,s=new Re,a=new Ft,o=new om({depthPacking:Pp}),l=new lm,c={},u=t.maxTextureSize,h={[cr]:Kt,[Kt]:cr,[rn]:rn},m=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),f=m.clone();f.defines.HORIZONTAL_PASS=1;const _=new At;_.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Mt(_,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let p=this.type;this.render=function(b,T,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;const y=n.getRenderTarget(),w=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),R=n.state;R.setBlending(ki),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const D=p!==Li&&this.type===Li,z=p===Li&&this.type!==Li;for(let L=0,O=b.length;L<O;L++){const X=b[L],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const Q=k.getFrameExtents();if(r.multiply(Q),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,k.mapSize.y=s.y)),k.map===null||D===!0||z===!0){const W=this.type!==Li?{minFilter:Hn,magFilter:Hn}:{};k.map!==null&&k.map.dispose(),k.map=new Fr(r.x,r.y,W),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const oe=k.getViewportCount();for(let W=0;W<oe;W++){const Z=k.getViewport(W);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),R.viewport(a),k.updateMatrices(X,W),i=k.getFrustum(),x(T,C,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===Li&&v(k,C),k.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(y,w,E)};function v(b,T){const C=e.update(S);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Fr(r.x,r.y)),m.uniforms.shadow_pass.value=b.map.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(T,null,C,m,S,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(T,null,C,f,S,null)}function g(b,T,C,y){let w=null;const E=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)w=E;else if(w=C.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const R=w.uuid,D=T.uuid;let z=c[R];z===void 0&&(z={},c[R]=z);let L=z[D];L===void 0&&(L=w.clone(),z[D]=L,T.addEventListener("dispose",M)),w=L}if(w.visible=T.visible,w.wireframe=T.wireframe,y===Li?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:h[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const R=n.properties.get(w);R.light=C}return w}function x(b,T,C,y,w){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Li)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const D=e.update(b),z=b.material;if(Array.isArray(z)){const L=D.groups;for(let O=0,X=L.length;O<X;O++){const k=L[O],Q=z[k.materialIndex];if(Q&&Q.visible){const oe=g(b,Q,y,w);b.onBeforeShadow(n,b,T,C,D,oe,k),n.renderBufferDirect(C,null,D,oe,b,k),b.onAfterShadow(n,b,T,C,D,oe,k)}}}else if(z.visible){const L=g(b,z,y,w);b.onBeforeShadow(n,b,T,C,D,L,null),n.renderBufferDirect(C,null,D,L,b,null),b.onAfterShadow(n,b,T,C,D,L,null)}}const R=b.children;for(let D=0,z=R.length;D<z;D++)x(R[D],T,C,y,w)}function M(b){b.target.removeEventListener("dispose",M);for(const C in c){const y=c[C],w=b.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const h_={[_l]:Xa,[yl]:bl,[Ml]:wl,[Ur]:Sl,[Xa]:_l,[bl]:yl,[wl]:Ml,[Sl]:Ur};function f_(n,e){function t(){let B=!1;const Se=new Ft;let Ae=null;const Be=new Ft(0,0,0,0);return{setMask:function(ge){Ae!==ge&&!B&&(n.colorMask(ge,ge,ge,ge),Ae=ge)},setLocked:function(ge){B=ge},setClear:function(ge,ae,De,rt,zt){zt===!0&&(ge*=rt,ae*=rt,De*=rt),Se.set(ge,ae,De,rt),Be.equals(Se)===!1&&(n.clearColor(ge,ae,De,rt),Be.copy(Se))},reset:function(){B=!1,Ae=null,Be.set(-1,0,0,0)}}}function i(){let B=!1,Se=!1,Ae=null,Be=null,ge=null;return{setReversed:function(ae){if(Se!==ae){const De=e.get("EXT_clip_control");ae?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Se=ae;const rt=ge;ge=null,this.setClear(rt)}},getReversed:function(){return Se},setTest:function(ae){ae?J(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(ae){Ae!==ae&&!B&&(n.depthMask(ae),Ae=ae)},setFunc:function(ae){if(Se&&(ae=h_[ae]),Be!==ae){switch(ae){case _l:n.depthFunc(n.NEVER);break;case Xa:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case Ml:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case wl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=ae}},setLocked:function(ae){B=ae},setClear:function(ae){ge!==ae&&(Se&&(ae=1-ae),n.clearDepth(ae),ge=ae)},reset:function(){B=!1,Ae=null,Be=null,ge=null,Se=!1}}}function r(){let B=!1,Se=null,Ae=null,Be=null,ge=null,ae=null,De=null,rt=null,zt=null;return{setTest:function(Rt){B||(Rt?J(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(Rt){Se!==Rt&&!B&&(n.stencilMask(Rt),Se=Rt)},setFunc:function(Rt,On,Qt){(Ae!==Rt||Be!==On||ge!==Qt)&&(n.stencilFunc(Rt,On,Qt),Ae=Rt,Be=On,ge=Qt)},setOp:function(Rt,On,Qt){(ae!==Rt||De!==On||rt!==Qt)&&(n.stencilOp(Rt,On,Qt),ae=Rt,De=On,rt=Qt)},setLocked:function(Rt){B=Rt},setClear:function(Rt){zt!==Rt&&(n.clearStencil(Rt),zt=Rt)},reset:function(){B=!1,Se=null,Ae=null,Be=null,ge=null,ae=null,De=null,rt=null,zt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},m=new WeakMap,f=[],_=null,S=!1,d=null,p=null,v=null,g=null,x=null,M=null,b=null,T=new nt(0,0,0),C=0,y=!1,w=null,E=null,R=null,D=null,z=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,X=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=X>=2);let Q=null,oe={};const W=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),te=new Ft().fromArray(W),N=new Ft().fromArray(Z);function ne(B,Se,Ae,Be){const ge=new Uint8Array(4),ae=n.createTexture();n.bindTexture(B,ae),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<Ae;De++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(Se+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return ae}const j={};j[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(n.DEPTH_TEST),a.setFunc(Ur),Fe(!1),ye(Zu),J(n.CULL_FACE),ke(ki);function J(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function ve(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function me(B,Se){return h[B]!==Se?(n.bindFramebuffer(B,Se),h[B]=Se,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Se),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function Ee(B,Se){let Ae=f,Be=!1;if(B){Ae=m.get(Se),Ae===void 0&&(Ae=[],m.set(Se,Ae));const ge=B.textures;if(Ae.length!==ge.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,De=ge.length;ae<De;ae++)Ae[ae]=n.COLOR_ATTACHMENT0+ae;Ae.length=ge.length,Be=!0}}else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Ae)}function Y(B){return _!==B?(n.useProgram(B),_=B,!0):!1}const xe={[Rr]:n.FUNC_ADD,[ip]:n.FUNC_SUBTRACT,[rp]:n.FUNC_REVERSE_SUBTRACT};xe[sp]=n.MIN,xe[ap]=n.MAX;const U={[op]:n.ZERO,[Mh]:n.ONE,[lp]:n.SRC_COLOR,[xl]:n.SRC_ALPHA,[pp]:n.SRC_ALPHA_SATURATE,[fp]:n.DST_COLOR,[up]:n.DST_ALPHA,[cp]:n.ONE_MINUS_SRC_COLOR,[Wa]:n.ONE_MINUS_SRC_ALPHA,[dp]:n.ONE_MINUS_DST_COLOR,[hp]:n.ONE_MINUS_DST_ALPHA,[mp]:n.CONSTANT_COLOR,[gp]:n.ONE_MINUS_CONSTANT_COLOR,[vp]:n.CONSTANT_ALPHA,[xp]:n.ONE_MINUS_CONSTANT_ALPHA};function ke(B,Se,Ae,Be,ge,ae,De,rt,zt,Rt){if(B===ki){S===!0&&(ve(n.BLEND),S=!1);return}if(S===!1&&(J(n.BLEND),S=!0),B!==yh){if(B!==d||Rt!==y){if((p!==Rr||x!==Rr)&&(n.blendEquation(n.FUNC_ADD),p=Rr,x=Rr),Rt)switch(B){case ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ur:n.blendFunc(n.ONE,n.ONE);break;case Ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ku:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ju:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,g=null,M=null,b=null,T.set(0,0,0),C=0,d=B,y=Rt}return}ge=ge||Se,ae=ae||Ae,De=De||Be,(Se!==p||ge!==x)&&(n.blendEquationSeparate(xe[Se],xe[ge]),p=Se,x=ge),(Ae!==v||Be!==g||ae!==M||De!==b)&&(n.blendFuncSeparate(U[Ae],U[Be],U[ae],U[De]),v=Ae,g=Be,M=ae,b=De),(rt.equals(T)===!1||zt!==C)&&(n.blendColor(rt.r,rt.g,rt.b,zt),T.copy(rt),C=zt),d=B,y=!1}function Ce(B,Se){B.side===rn?ve(n.CULL_FACE):J(n.CULL_FACE);let Ae=B.side===Kt;Se&&(Ae=!Ae),Fe(Ae),B.blending===ss&&B.transparent===!1?ke(ki):ke(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);const Be=B.stencilWrite;o.setTest(Be),Be&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),he(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(B){w!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),w=B)}function ye(B){B!==ep?(J(n.CULL_FACE),B!==E&&(B===Zu?n.cullFace(n.BACK):B===tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),E=B}function et(B){B!==R&&(O&&n.lineWidth(B),R=B)}function he(B,Se,Ae){B?(J(n.POLYGON_OFFSET_FILL),(D!==Se||z!==Ae)&&(n.polygonOffset(Se,Ae),D=Se,z=Ae)):ve(n.POLYGON_OFFSET_FILL)}function He(B){B?J(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function pt(B){B===void 0&&(B=n.TEXTURE0+L-1),Q!==B&&(n.activeTexture(B),Q=B)}function Et(B,Se,Ae){Ae===void 0&&(Q===null?Ae=n.TEXTURE0+L-1:Ae=Q);let Be=oe[Ae];Be===void 0&&(Be={type:void 0,texture:void 0},oe[Ae]=Be),(Be.type!==B||Be.texture!==Se)&&(Q!==Ae&&(n.activeTexture(Ae),Q=Ae),n.bindTexture(B,Se||j[B]),Be.type=B,Be.texture=Se)}function I(){const B=oe[Q];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qe(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function We(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(B){te.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),te.copy(B))}function it(B){N.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),N.copy(B))}function Xe(B,Se){let Ae=c.get(Se);Ae===void 0&&(Ae=new WeakMap,c.set(Se,Ae));let Be=Ae.get(B);Be===void 0&&(Be=n.getUniformBlockIndex(Se,B.name),Ae.set(B,Be))}function Le(B,Se){const Be=c.get(Se).get(B);l.get(Se)!==Be&&(n.uniformBlockBinding(Se,Be,B.__bindingPointIndex),l.set(Se,Be))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,oe={},h={},m=new WeakMap,f=[],_=null,S=!1,d=null,p=null,v=null,g=null,x=null,M=null,b=null,T=new nt(0,0,0),C=0,y=!1,w=null,E=null,R=null,D=null,z=null,te.set(0,0,n.canvas.width,n.canvas.height),N.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:ve,bindFramebuffer:me,drawBuffers:Ee,useProgram:Y,setBlending:ke,setMaterial:Ce,setFlipSided:Fe,setCullFace:ye,setLineWidth:et,setPolygonOffset:he,setScissorTest:He,activeTexture:pt,bindTexture:Et,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:q,texImage2D:We,texImage3D:be,updateUBOMapping:Xe,uniformBlockBinding:Le,texStorage2D:Te,texStorage3D:qe,texSubImage2D:ie,texSubImage3D:de,compressedTexSubImage2D:re,compressedTexSubImage3D:je,scissor:Ne,viewport:it,reset:$e}}function d_(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap;let h;const m=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,A){return f?new OffscreenCanvas(I,A):Ja("canvas")}function S(I,A,q){let ie=1;const de=Et(I);if((de.width>q||de.height>q)&&(ie=q/Math.max(de.width,de.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const re=Math.floor(ie*de.width),je=Math.floor(ie*de.height);h===void 0&&(h=_(re,je));const Te=A?_(re,je):h;return Te.width=re,Te.height=je,Te.getContext("2d").drawImage(I,0,0,re,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+re+"x"+je+")."),Te}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),I;return I}function d(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function g(I,A,q,ie,de=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let re=A;if(A===n.RED&&(q===n.FLOAT&&(re=n.R32F),q===n.HALF_FLOAT&&(re=n.R16F),q===n.UNSIGNED_BYTE&&(re=n.R8)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.R8UI),q===n.UNSIGNED_SHORT&&(re=n.R16UI),q===n.UNSIGNED_INT&&(re=n.R32UI),q===n.BYTE&&(re=n.R8I),q===n.SHORT&&(re=n.R16I),q===n.INT&&(re=n.R32I)),A===n.RG&&(q===n.FLOAT&&(re=n.RG32F),q===n.HALF_FLOAT&&(re=n.RG16F),q===n.UNSIGNED_BYTE&&(re=n.RG8)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.RG8UI),q===n.UNSIGNED_SHORT&&(re=n.RG16UI),q===n.UNSIGNED_INT&&(re=n.RG32UI),q===n.BYTE&&(re=n.RG8I),q===n.SHORT&&(re=n.RG16I),q===n.INT&&(re=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.RGB8UI),q===n.UNSIGNED_SHORT&&(re=n.RGB16UI),q===n.UNSIGNED_INT&&(re=n.RGB32UI),q===n.BYTE&&(re=n.RGB8I),q===n.SHORT&&(re=n.RGB16I),q===n.INT&&(re=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),q===n.UNSIGNED_INT&&(re=n.RGBA32UI),q===n.BYTE&&(re=n.RGBA8I),q===n.SHORT&&(re=n.RGBA16I),q===n.INT&&(re=n.RGBA32I)),A===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),A===n.RGBA){const je=de?ja:Ct.getTransfer(ie);q===n.FLOAT&&(re=n.RGBA32F),q===n.HALF_FLOAT&&(re=n.RGBA16F),q===n.UNSIGNED_BYTE&&(re=je===Ot?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(I,A){let q;return I?A===null||A===Nr||A===Js?q=n.DEPTH24_STENCIL8:A===vi?q=n.DEPTH32F_STENCIL8:A===Zs&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Nr||A===Js?q=n.DEPTH_COMPONENT24:A===vi?q=n.DEPTH_COMPONENT32F:A===Zs&&(q=n.DEPTH_COMPONENT16),q}function M(I,A){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==Hn&&I.minFilter!==Nn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function b(I){const A=I.target;A.removeEventListener("dispose",b),C(A),A.isVideoTexture&&u.delete(A)}function T(I){const A=I.target;A.removeEventListener("dispose",T),w(A)}function C(I){const A=i.get(I);if(A.__webglInit===void 0)return;const q=I.source,ie=m.get(q);if(ie){const de=ie[A.__cacheKey];de.usedTimes--,de.usedTimes===0&&y(I),Object.keys(ie).length===0&&m.delete(q)}i.remove(I)}function y(I){const A=i.get(I);n.deleteTexture(A.__webglTexture);const q=I.source,ie=m.get(q);delete ie[A.__cacheKey],a.memory.textures--}function w(I){const A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(A.__webglFramebuffer[ie]))for(let de=0;de<A.__webglFramebuffer[ie].length;de++)n.deleteFramebuffer(A.__webglFramebuffer[ie][de]);else n.deleteFramebuffer(A.__webglFramebuffer[ie]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ie])}else{if(Array.isArray(A.__webglFramebuffer))for(let ie=0;ie<A.__webglFramebuffer.length;ie++)n.deleteFramebuffer(A.__webglFramebuffer[ie]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ie=0;ie<A.__webglColorRenderbuffer.length;ie++)A.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ie]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const q=I.textures;for(let ie=0,de=q.length;ie<de;ie++){const re=i.get(q[ie]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),a.memory.textures--),i.remove(q[ie])}i.remove(I)}let E=0;function R(){E=0}function D(){const I=E;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),E+=1,I}function z(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function L(I,A){const q=i.get(I);if(I.isVideoTexture&&He(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){const ie=I.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(q,I,A);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function O(I,A){const q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){j(q,I,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function X(I,A){const q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){j(q,I,A);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function k(I,A){const q=i.get(I);if(I.version>0&&q.__version!==I.version){J(q,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}const Q={[hr]:n.REPEAT,[Cr]:n.CLAMP_TO_EDGE,[qa]:n.MIRRORED_REPEAT},oe={[Hn]:n.NEAREST,[Rp]:n.NEAREST_MIPMAP_NEAREST,[Ca]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[ll]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},W={[Dp]:n.NEVER,[Op]:n.ALWAYS,[Ip]:n.LESS,[Lh]:n.LEQUAL,[Up]:n.EQUAL,[zp]:n.GEQUAL,[Np]:n.GREATER,[Fp]:n.NOTEQUAL};function Z(I,A){if(A.type===vi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Nn||A.magFilter===ll||A.magFilter===Ca||A.magFilter===sr||A.minFilter===Nn||A.minFilter===ll||A.minFilter===Ca||A.minFilter===sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Q[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Q[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Q[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,oe[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,oe[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,W[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Hn||A.minFilter!==Ca&&A.minFilter!==sr||A.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function te(I,A){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",b));const ie=A.source;let de=m.get(ie);de===void 0&&(de={},m.set(ie,de));const re=z(A);if(re!==I.__cacheKey){de[re]===void 0&&(de[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),de[re].usedTimes++;const je=de[I.__cacheKey];je!==void 0&&(de[I.__cacheKey].usedTimes--,je.usedTimes===0&&y(A)),I.__cacheKey=re,I.__webglTexture=de[re].texture}return q}function N(I,A,q){return Math.floor(Math.floor(I/q)/A)}function ne(I,A,q,ie){const re=I.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,q,ie,A.data);else{re.sort((be,Ne)=>be.start-Ne.start);let je=0;for(let be=1;be<re.length;be++){const Ne=re[je],it=re[be],Xe=Ne.start+Ne.count,Le=N(it.start,A.width,4),$e=N(Ne.start,A.width,4);it.start<=Xe+1&&Le===$e&&N(it.start+it.count-1,A.width,4)===Le?Ne.count=Math.max(Ne.count,it.start+it.count-Ne.start):(++je,re[je]=it)}re.length=je+1;const Te=n.getParameter(n.UNPACK_ROW_LENGTH),qe=n.getParameter(n.UNPACK_SKIP_PIXELS),We=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let be=0,Ne=re.length;be<Ne;be++){const it=re[be],Xe=Math.floor(it.start/4),Le=Math.ceil(it.count/4),$e=Xe%A.width,B=Math.floor(Xe/A.width),Se=Le,Ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,$e,B,Se,Ae,q,ie,A.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Te),n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,We)}}function j(I,A,q){let ie=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ie=n.TEXTURE_3D);const de=te(I,A),re=A.source;t.bindTexture(ie,I.__webglTexture,n.TEXTURE0+q);const je=i.get(re);if(re.version!==je.__version||de===!0){t.activeTexture(n.TEXTURE0+q);const Te=Ct.getPrimaries(Ct.workingColorSpace),qe=A.colorSpace===nr?null:Ct.getPrimaries(A.colorSpace),We=A.colorSpace===nr||Te===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let be=S(A.image,!1,r.maxTextureSize);be=pt(A,be);const Ne=s.convert(A.format,A.colorSpace),it=s.convert(A.type);let Xe=g(A.internalFormat,Ne,it,A.colorSpace,A.isVideoTexture);Z(ie,A);let Le;const $e=A.mipmaps,B=A.isVideoTexture!==!0,Se=je.__version===void 0||de===!0,Ae=re.dataReady,Be=M(A,be);if(A.isDepthTexture)Xe=x(A.format===$s,A.type),Se&&(B?t.texStorage2D(n.TEXTURE_2D,1,Xe,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,Xe,be.width,be.height,0,Ne,it,null));else if(A.isDataTexture)if($e.length>0){B&&Se&&t.texStorage2D(n.TEXTURE_2D,Be,Xe,$e[0].width,$e[0].height);for(let ge=0,ae=$e.length;ge<ae;ge++)Le=$e[ge],B?Ae&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Le.width,Le.height,Ne,it,Le.data):t.texImage2D(n.TEXTURE_2D,ge,Xe,Le.width,Le.height,0,Ne,it,Le.data);A.generateMipmaps=!1}else B?(Se&&t.texStorage2D(n.TEXTURE_2D,Be,Xe,be.width,be.height),Ae&&ne(A,be,Ne,it)):t.texImage2D(n.TEXTURE_2D,0,Xe,be.width,be.height,0,Ne,it,be.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Xe,$e[0].width,$e[0].height,be.depth);for(let ge=0,ae=$e.length;ge<ae;ge++)if(Le=$e[ge],A.format!==Zn)if(Ne!==null)if(B){if(Ae)if(A.layerUpdates.size>0){const De=hd(Le.width,Le.height,A.format,A.type);for(const rt of A.layerUpdates){const zt=Le.data.subarray(rt*De/Le.data.BYTES_PER_ELEMENT,(rt+1)*De/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,rt,Le.width,Le.height,1,Ne,zt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Le.width,Le.height,be.depth,Ne,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,Xe,Le.width,Le.height,be.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Le.width,Le.height,be.depth,Ne,it,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,Xe,Le.width,Le.height,be.depth,0,Ne,it,Le.data)}else{B&&Se&&t.texStorage2D(n.TEXTURE_2D,Be,Xe,$e[0].width,$e[0].height);for(let ge=0,ae=$e.length;ge<ae;ge++)Le=$e[ge],A.format!==Zn?Ne!==null?B?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,Le.width,Le.height,Ne,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,Xe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Ae&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Le.width,Le.height,Ne,it,Le.data):t.texImage2D(n.TEXTURE_2D,ge,Xe,Le.width,Le.height,0,Ne,it,Le.data)}else if(A.isDataArrayTexture)if(B){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Xe,be.width,be.height,be.depth),Ae)if(A.layerUpdates.size>0){const ge=hd(be.width,be.height,A.format,A.type);for(const ae of A.layerUpdates){const De=be.data.subarray(ae*ge/be.data.BYTES_PER_ELEMENT,(ae+1)*ge/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,be.width,be.height,1,Ne,it,De)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ne,it,be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Xe,be.width,be.height,be.depth,0,Ne,it,be.data);else if(A.isData3DTexture)B?(Se&&t.texStorage3D(n.TEXTURE_3D,Be,Xe,be.width,be.height,be.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ne,it,be.data)):t.texImage3D(n.TEXTURE_3D,0,Xe,be.width,be.height,be.depth,0,Ne,it,be.data);else if(A.isFramebufferTexture){if(Se)if(B)t.texStorage2D(n.TEXTURE_2D,Be,Xe,be.width,be.height);else{let ge=be.width,ae=be.height;for(let De=0;De<Be;De++)t.texImage2D(n.TEXTURE_2D,De,Xe,ge,ae,0,Ne,it,null),ge>>=1,ae>>=1}}else if($e.length>0){if(B&&Se){const ge=Et($e[0]);t.texStorage2D(n.TEXTURE_2D,Be,Xe,ge.width,ge.height)}for(let ge=0,ae=$e.length;ge<ae;ge++)Le=$e[ge],B?Ae&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Ne,it,Le):t.texImage2D(n.TEXTURE_2D,ge,Xe,Ne,it,Le);A.generateMipmaps=!1}else if(B){if(Se){const ge=Et(be);t.texStorage2D(n.TEXTURE_2D,Be,Xe,ge.width,ge.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,it,be)}else t.texImage2D(n.TEXTURE_2D,0,Xe,Ne,it,be);d(A)&&p(ie),je.__version=re.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function J(I,A,q){if(A.image.length!==6)return;const ie=te(I,A),de=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+q);const re=i.get(de);if(de.version!==re.__version||ie===!0){t.activeTexture(n.TEXTURE0+q);const je=Ct.getPrimaries(Ct.workingColorSpace),Te=A.colorSpace===nr?null:Ct.getPrimaries(A.colorSpace),qe=A.colorSpace===nr||je===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);const We=A.isCompressedTexture||A.image[0].isCompressedTexture,be=A.image[0]&&A.image[0].isDataTexture,Ne=[];for(let ae=0;ae<6;ae++)!We&&!be?Ne[ae]=S(A.image[ae],!0,r.maxCubemapSize):Ne[ae]=be?A.image[ae].image:A.image[ae],Ne[ae]=pt(A,Ne[ae]);const it=Ne[0],Xe=s.convert(A.format,A.colorSpace),Le=s.convert(A.type),$e=g(A.internalFormat,Xe,Le,A.colorSpace),B=A.isVideoTexture!==!0,Se=re.__version===void 0||ie===!0,Ae=de.dataReady;let Be=M(A,it);Z(n.TEXTURE_CUBE_MAP,A);let ge;if(We){B&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,$e,it.width,it.height);for(let ae=0;ae<6;ae++){ge=Ne[ae].mipmaps;for(let De=0;De<ge.length;De++){const rt=ge[De];A.format!==Zn?Xe!==null?B?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,rt.width,rt.height,Xe,rt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,$e,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,rt.width,rt.height,Xe,Le,rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,$e,rt.width,rt.height,0,Xe,Le,rt.data)}}}else{if(ge=A.mipmaps,B&&Se){ge.length>0&&Be++;const ae=Et(Ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,$e,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(be){B?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ne[ae].width,Ne[ae].height,Xe,Le,Ne[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,$e,Ne[ae].width,Ne[ae].height,0,Xe,Le,Ne[ae].data);for(let De=0;De<ge.length;De++){const zt=ge[De].image[ae].image;B?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,zt.width,zt.height,Xe,Le,zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,$e,zt.width,zt.height,0,Xe,Le,zt.data)}}else{B?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Xe,Le,Ne[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,$e,Xe,Le,Ne[ae]);for(let De=0;De<ge.length;De++){const rt=ge[De];B?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,Xe,Le,rt.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,$e,Xe,Le,rt.image[ae])}}}d(A)&&p(n.TEXTURE_CUBE_MAP),re.__version=de.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ve(I,A,q,ie,de,re){const je=s.convert(q.format,q.colorSpace),Te=s.convert(q.type),qe=g(q.internalFormat,je,Te,q.colorSpace),We=i.get(A),be=i.get(q);if(be.__renderTarget=A,!We.__hasExternalTextures){const Ne=Math.max(1,A.width>>re),it=Math.max(1,A.height>>re);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,re,qe,Ne,it,A.depth,0,je,Te,null):t.texImage2D(de,re,qe,Ne,it,0,je,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),he(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,de,be.__webglTexture,0,et(A)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,de,be.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(I,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){const ie=A.depthTexture,de=ie&&ie.isDepthTexture?ie.type:null,re=x(A.stencilBuffer,de),je=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=et(A);he(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,re,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,re,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,re,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,je,n.RENDERBUFFER,I)}else{const ie=A.textures;for(let de=0;de<ie.length;de++){const re=ie[de],je=s.convert(re.format,re.colorSpace),Te=s.convert(re.type),qe=g(re.internalFormat,je,Te,re.colorSpace),We=et(A);q&&he(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,qe,A.width,A.height):he(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,qe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,qe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=i.get(A.depthTexture);ie.__renderTarget=A,(!ie.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);const de=ie.__webglTexture,re=et(A);if(A.depthTexture.format===Ks)he(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(A.depthTexture.format===$s)he(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Y(I){const A=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const ie=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ie){const de=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ie.removeEventListener("dispose",de)};ie.addEventListener("dispose",de),A.__depthDisposeCallback=de}A.__boundDepthTexture=ie}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const ie=I.texture.mipmaps;ie&&ie.length>0?Ee(A.__webglFramebuffer[0],I):Ee(A.__webglFramebuffer,I)}else if(q){A.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ie]),A.__webglDepthbuffer[ie]===void 0)A.__webglDepthbuffer[ie]=n.createRenderbuffer(),me(A.__webglDepthbuffer[ie],I,!1);else{const de=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=A.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,re)}}else{const ie=I.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),me(A.__webglDepthbuffer,I,!1);else{const de=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,re)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(I,A,q){const ie=i.get(I);A!==void 0&&ve(ie.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Y(I)}function U(I){const A=I.texture,q=i.get(I),ie=i.get(A);I.addEventListener("dispose",T);const de=I.textures,re=I.isWebGLCubeRenderTarget===!0,je=de.length>1;if(je||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=A.version,a.memory.textures++),re){q.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[Te]=[];for(let qe=0;qe<A.mipmaps.length;qe++)q.__webglFramebuffer[Te][qe]=n.createFramebuffer()}else q.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let Te=0;Te<A.mipmaps.length;Te++)q.__webglFramebuffer[Te]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(je)for(let Te=0,qe=de.length;Te<qe;Te++){const We=i.get(de[Te]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&he(I)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Te=0;Te<de.length;Te++){const qe=de[Te];q.__webglColorRenderbuffer[Te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Te]);const We=s.convert(qe.format,qe.colorSpace),be=s.convert(qe.type),Ne=g(qe.internalFormat,We,be,qe.colorSpace,I.isXRRenderTarget===!0),it=et(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,Ne,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,q.__webglColorRenderbuffer[Te])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),me(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),Z(n.TEXTURE_CUBE_MAP,A);for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0)for(let qe=0;qe<A.mipmaps.length;qe++)ve(q.__webglFramebuffer[Te][qe],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,qe);else ve(q.__webglFramebuffer[Te],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);d(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let Te=0,qe=de.length;Te<qe;Te++){const We=de[Te],be=i.get(We);let Ne=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ne=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ne,be.__webglTexture),Z(Ne,We),ve(q.__webglFramebuffer,I,We,n.COLOR_ATTACHMENT0+Te,Ne,0),d(We)&&p(Ne)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,ie.__webglTexture),Z(Te,A),A.mipmaps&&A.mipmaps.length>0)for(let qe=0;qe<A.mipmaps.length;qe++)ve(q.__webglFramebuffer[qe],I,A,n.COLOR_ATTACHMENT0,Te,qe);else ve(q.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,Te,0);d(A)&&p(Te),t.unbindTexture()}I.depthBuffer&&Y(I)}function ke(I){const A=I.textures;for(let q=0,ie=A.length;q<ie;q++){const de=A[q];if(d(de)){const re=v(I),je=i.get(de).__webglTexture;t.bindTexture(re,je),p(re),t.unbindTexture()}}}const Ce=[],Fe=[];function ye(I){if(I.samples>0){if(he(I)===!1){const A=I.textures,q=I.width,ie=I.height;let de=n.COLOR_BUFFER_BIT;const re=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,je=i.get(I),Te=A.length>1;if(Te)for(let We=0;We<A.length;We++)t.bindFramebuffer(n.FRAMEBUFFER,je.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,je.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer);const qe=I.texture.mipmaps;qe&&qe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let We=0;We<A.length;We++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,je.__webglColorRenderbuffer[We]);const be=i.get(A[We]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,be,0)}n.blitFramebuffer(0,0,q,ie,0,0,q,ie,de,n.NEAREST),l===!0&&(Ce.length=0,Fe.length=0,Ce.push(n.COLOR_ATTACHMENT0+We),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ce.push(re),Fe.push(re),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Fe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Te)for(let We=0;We<A.length;We++){t.bindFramebuffer(n.FRAMEBUFFER,je.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,je.__webglColorRenderbuffer[We]);const be=i.get(A[We]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,je.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function et(I){return Math.min(r.maxSamples,I.samples)}function he(I){const A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function He(I){const A=a.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function pt(I,A){const q=I.colorSpace,ie=I.format,de=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==us&&q!==nr&&(Ct.getTransfer(q)===Ot?(ie!==Zn||de!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function Et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=L,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=xe,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=he}function Mm(n,e){function t(i,r=nr){let s;const a=Ct.getTransfer(r);if(i===Mi)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Th)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wh)return n.BYTE;if(i===Eh)return n.SHORT;if(i===Zs)return n.UNSIGNED_SHORT;if(i===xc)return n.INT;if(i===Nr)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===vs)return n.HALF_FLOAT;if(i===Rh)return n.ALPHA;if(i===Ch)return n.RGB;if(i===Zn)return n.RGBA;if(i===Ks)return n.DEPTH_COMPONENT;if(i===$s)return n.DEPTH_STENCIL;if(i===co)return n.RED;if(i===Mc)return n.RED_INTEGER;if(i===Ph)return n.RG;if(i===Sc)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===Da||i===Ia||i===Ua||i===Na)if(a===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Da)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Da)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ua)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Rl||i===Cl||i===Pl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Dl||i===Il)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ll||i===Dl)return a===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Il)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ul||i===Nl||i===Fl||i===zl||i===Ol||i===kl||i===Bl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===jl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ul)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ql)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yl||i===Zl||i===Jl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Yl)return a===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kl||i===$l||i===Ql||i===ec)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Kl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ec)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`;class g_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Hh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new En({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v_ extends xs{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,m=null,f=null,_=null;const S=typeof XRWebGLBinding<"u",d=new g_,p={},v=t.getContextAttributes();let g=null,x=null;const M=[],b=[],T=new Re;let C=null;const y=new Bn;y.viewport=new Ft;const w=new Bn;w.viewport=new Ft;const E=[y,w],R=new mm;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=M[j];return J===void 0&&(J=new cl,M[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=M[j];return J===void 0&&(J=new cl,M[j]=J),J.getGripSpace()},this.getHand=function(j){let J=M[j];return J===void 0&&(J=new cl,M[j]=J),J.getHandSpace()};function L(j){const J=b.indexOf(j.inputSource);if(J===-1)return;const ve=M[J];ve!==void 0&&(ve.update(j.inputSource,j.frame,c||a),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",X);for(let j=0;j<M.length;j++){const J=b[j];J!==null&&(b[j]=null,M[j].disconnect(J))}D=null,z=null,d.reset();for(const j in p)delete p[j];e.setRenderTarget(g),f=null,m=null,h=null,r=null,x=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",O),r.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,me=null,Ee=null;v.depth&&(Ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?$s:Ks,me=v.stencil?Js:Nr);const Y={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};h=this.getBinding(),m=h.createProjectionLayer(Y),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new Fr(m.textureWidth,m.textureHeight,{format:Zn,type:Mi,depthTexture:new Vh(m.textureWidth,m.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Fr(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function X(j){for(let J=0;J<j.removed.length;J++){const ve=j.removed[J],me=b.indexOf(ve);me>=0&&(b[me]=null,M[me].disconnect(ve))}for(let J=0;J<j.added.length;J++){const ve=j.added[J];let me=b.indexOf(ve);if(me===-1){for(let Y=0;Y<M.length;Y++)if(Y>=b.length){b.push(ve),me=Y;break}else if(b[Y]===null){b[Y]=ve,me=Y;break}if(me===-1)break}const Ee=M[me];Ee&&Ee.connect(ve)}}const k=new F,Q=new F;function oe(j,J,ve){k.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(ve.matrixWorld);const me=k.distanceTo(Q),Ee=J.projectionMatrix.elements,Y=ve.projectionMatrix.elements,xe=Ee[14]/(Ee[10]-1),U=Ee[14]/(Ee[10]+1),ke=(Ee[9]+1)/Ee[5],Ce=(Ee[9]-1)/Ee[5],Fe=(Ee[8]-1)/Ee[0],ye=(Y[8]+1)/Y[0],et=xe*Fe,he=xe*ye,He=me/(-Fe+ye),pt=He*-Fe;if(J.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(pt),j.translateZ(He),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ee[10]===-1)j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Et=xe+He,I=U+He,A=et-pt,q=he+(me-pt),ie=ke*U/I*Et,de=Ce*U/I*Et;j.projectionMatrix.makePerspective(A,q,ie,de,Et,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function W(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let J=j.near,ve=j.far;d.texture!==null&&(d.depthNear>0&&(J=d.depthNear),d.depthFar>0&&(ve=d.depthFar)),R.near=w.near=y.near=J,R.far=w.far=y.far=ve,(D!==R.near||z!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,z=R.far),R.layers.mask=j.layers.mask|6,y.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;const me=j.parent,Ee=R.cameras;W(R,me);for(let Y=0;Y<Ee.length;Y++)W(Ee[Y],me);Ee.length===2?oe(R,y,w):R.projectionMatrix.copy(y.projectionMatrix),Z(j,R,me)};function Z(j,J,ve){ve===null?j.matrix.copy(J.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(J.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Za*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(j){l=j,m!==null&&(m.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(R)},this.getCameraTexture=function(j){return p[j]};let te=null;function N(j,J){if(u=J.getViewerPose(c||a),_=J,u!==null){const ve=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let me=!1;ve.length!==R.cameras.length&&(R.cameras.length=0,me=!0);for(let U=0;U<ve.length;U++){const ke=ve[U];let Ce=null;if(f!==null)Ce=f.getViewport(ke);else{const ye=h.getViewSubImage(m,ke);Ce=ye.viewport,U===0&&(e.setRenderTargetTextures(x,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(x))}let Fe=E[U];Fe===void 0&&(Fe=new Bn,Fe.layers.enable(U),Fe.viewport=new Ft,E[U]=Fe),Fe.matrix.fromArray(ke.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(ke.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),U===0&&(R.matrix.copy(Fe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),me===!0&&R.cameras.push(Fe)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){h=i.getBinding();const U=h.getDepthInformation(ve[0]);U&&U.isValid&&U.texture&&d.init(U,r.renderState)}if(Ee&&Ee.includes("camera-access")&&S){e.state.unbindTexture(),h=i.getBinding();for(let U=0;U<ve.length;U++){const ke=ve[U].camera;if(ke){let Ce=p[ke];Ce||(Ce=new Hh,p[ke]=Ce);const Fe=h.getCameraImage(ke);Ce.sourceTexture=Fe}}}}for(let ve=0;ve<M.length;ve++){const me=b[ve],Ee=M[ve];me!==null&&Ee!==void 0&&Ee.update(me,J,c||a)}te&&te(j,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),_=null}const ne=new gm;ne.setAnimationLoop(N),this.setAnimationLoop=function(j){te=j},this.dispose=function(){}}}const Zr=new wn,x_=new Dt;function __(n,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,qp(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,v,g,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(d,p):p.isMeshToonMaterial?(s(d,p),h(d,p)):p.isMeshPhongMaterial?(s(d,p),u(d,p)):p.isMeshStandardMaterial?(s(d,p),m(d,p),p.isMeshPhysicalMaterial&&f(d,p,x)):p.isMeshMatcapMaterial?(s(d,p),_(d,p)):p.isMeshDepthMaterial?s(d,p):p.isMeshDistanceMaterial?(s(d,p),S(d,p)):p.isMeshNormalMaterial?s(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,v,g):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Kt&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Kt&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const v=e.get(p),g=v.envMap,x=v.envMapRotation;g&&(d.envMap.value=g,Zr.copy(x),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),d.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(Zr)),d.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,v,g){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*v,d.scale.value=g*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function h(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function m(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function f(d,p,v){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,p){p.matcap&&(d.matcap.value=p.matcap)}function S(d,p){const v=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function y_(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,g){const x=g.program;i.uniformBlockBinding(v,x)}function c(v,g){let x=r[v.id];x===void 0&&(_(v),x=u(v),r[v.id]=x,v.addEventListener("dispose",d));const M=g.program;i.updateUBOMapping(v,M);const b=e.render.frame;s[v.id]!==b&&(m(v),s[v.id]=b)}function u(v){const g=h();v.__bindingPointIndex=g;const x=n.createBuffer(),M=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,x),x}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(v){const g=r[v.id],x=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let b=0,T=x.length;b<T;b++){const C=Array.isArray(x[b])?x[b]:[x[b]];for(let y=0,w=C.length;y<w;y++){const E=C[y];if(f(E,b,y,M)===!0){const R=E.__offset,D=Array.isArray(E.value)?E.value:[E.value];let z=0;for(let L=0;L<D.length;L++){const O=D[L],X=S(O);typeof O=="number"||typeof O=="boolean"?(E.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,R+z,E.__data)):O.isMatrix3?(E.__data[0]=O.elements[0],E.__data[1]=O.elements[1],E.__data[2]=O.elements[2],E.__data[3]=0,E.__data[4]=O.elements[3],E.__data[5]=O.elements[4],E.__data[6]=O.elements[5],E.__data[7]=0,E.__data[8]=O.elements[6],E.__data[9]=O.elements[7],E.__data[10]=O.elements[8],E.__data[11]=0):(O.toArray(E.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,g,x,M){const b=v.value,T=g+"_"+x;if(M[T]===void 0)return typeof b=="number"||typeof b=="boolean"?M[T]=b:M[T]=b.clone(),!0;{const C=M[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return M[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function _(v){const g=v.uniforms;let x=0;const M=16;for(let T=0,C=g.length;T<C;T++){const y=Array.isArray(g[T])?g[T]:[g[T]];for(let w=0,E=y.length;w<E;w++){const R=y[w],D=Array.isArray(R.value)?R.value:[R.value];for(let z=0,L=D.length;z<L;z++){const O=D[z],X=S(O),k=x%M,Q=k%X.boundary,oe=k+Q;x+=Q,oe!==0&&M-oe<X.storage&&(x+=M-oe),R.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=X.storage}}}const b=x%M;return b>0&&(x+=M-b),v.__size=x,v.__cache={},this}function S(v){const g={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(g.boundary=4,g.storage=4):v.isVector2?(g.boundary=8,g.storage=8):v.isVector3||v.isColor?(g.boundary=16,g.storage=12):v.isVector4?(g.boundary=16,g.storage=16):v.isMatrix3?(g.boundary=48,g.storage=48):v.isMatrix4?(g.boundary=64,g.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),g}function d(v){const g=v.target;g.removeEventListener("dispose",d);const x=a.indexOf(g.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function p(){for(const v in r)n.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class Sm{constructor(e={}){const{canvas:t=Bp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const _=new Uint32Array(4),S=new Int32Array(4);let d=null,p=null;const v=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let M=!1;this._outputColorSpace=Rn;let b=0,T=0,C=null,y=-1,w=null;const E=new Ft,R=new Ft;let D=null;const z=new nt(0);let L=0,O=t.width,X=t.height,k=1,Q=null,oe=null;const W=new Ft(0,0,O,X),Z=new Ft(0,0,O,X);let te=!1;const N=new Rc;let ne=!1,j=!1;const J=new Dt,ve=new F,me=new Ft,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function xe(){return C===null?k:1}let U=i;function ke(P,H){return t.getContext(P,H)}try{const P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vc}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){const H="webgl2";if(U=ke(H,P),U===null)throw ke(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ce,Fe,ye,et,he,He,pt,Et,I,A,q,ie,de,re,je,Te,qe,We,be,Ne,it,Xe,Le,$e;function B(){Ce=new Dx(U),Ce.init(),Xe=new Mm(U,Ce),Fe=new Ex(U,Ce,e,Xe),ye=new f_(U,Ce),Fe.reversedDepthBuffer&&m&&ye.buffers.depth.setReversed(!0),et=new Nx(U),he=new Q2,He=new d_(U,Ce,ye,he,Fe,Xe,et),pt=new Ax(x),Et=new Lx(x),I=new Vg(U),Le=new bx(U,I),A=new Ix(U,I,et,Le),q=new zx(U,A,I,et),be=new Fx(U,Fe,He),Te=new Tx(he),ie=new $2(x,pt,Et,Ce,Fe,Le,Te),de=new __(x,he),re=new t_,je=new o_(Ce),We=new Sx(x,pt,Et,ye,q,f,l),qe=new u_(x,q,Fe),$e=new y_(U,et,Fe,ye),Ne=new wx(U,Ce,et),it=new Ux(U,Ce,et),et.programs=ie.programs,x.capabilities=Fe,x.extensions=Ce,x.properties=he,x.renderLists=re,x.shadowMap=qe,x.state=ye,x.info=et}B();const Se=new v_(x,U);this.xr=Se,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=Ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(O,X,!1))},this.getSize=function(P){return P.set(O,X)},this.setSize=function(P,H,K=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,X=H,t.width=Math.floor(P*k),t.height=Math.floor(H*k),K===!0&&(t.style.width=P+"px",t.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(O*k,X*k).floor()},this.setDrawingBufferSize=function(P,H,K){O=P,X=H,k=K,t.width=Math.floor(P*K),t.height=Math.floor(H*K),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(W)},this.setViewport=function(P,H,K,ee){P.isVector4?W.set(P.x,P.y,P.z,P.w):W.set(P,H,K,ee),ye.viewport(E.copy(W).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(Z)},this.setScissor=function(P,H,K,ee){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,H,K,ee),ye.scissor(R.copy(Z).multiplyScalar(k).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(P){ye.setScissorTest(te=P)},this.setOpaqueSort=function(P){Q=P},this.setTransparentSort=function(P){oe=P},this.getClearColor=function(P){return P.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,K=!0){let ee=0;if(P){let G=!1;if(C!==null){const _e=C.texture.format;G=_e===bc||_e===Sc||_e===Mc}if(G){const _e=C.texture.type,Ie=_e===Mi||_e===Nr||_e===Zs||_e===Js||_e===_c||_e===yc,Ge=We.getClearColor(),Oe=We.getClearAlpha(),tt=Ge.r,at=Ge.g,Ye=Ge.b;Ie?(_[0]=tt,_[1]=at,_[2]=Ye,_[3]=Oe,U.clearBufferuiv(U.COLOR,0,_)):(S[0]=tt,S[1]=at,S[2]=Ye,S[3]=Oe,U.clearBufferiv(U.COLOR,0,S))}else ee|=U.COLOR_BUFFER_BIT}H&&(ee|=U.DEPTH_BUFFER_BIT),K&&(ee|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),We.dispose(),re.dispose(),je.dispose(),he.dispose(),pt.dispose(),Et.dispose(),q.dispose(),Le.dispose(),$e.dispose(),ie.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Qt),Se.removeEventListener("sessionend",qi),ei.stop()};function Ae(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const P=et.autoReset,H=qe.enabled,K=qe.autoUpdate,ee=qe.needsUpdate,G=qe.type;B(),et.autoReset=P,qe.enabled=H,qe.autoUpdate=K,qe.needsUpdate=ee,qe.type=G}function ge(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ae(P){const H=P.target;H.removeEventListener("dispose",ae),De(H)}function De(P){rt(P),he.remove(P)}function rt(P){const H=he.get(P).programs;H!==void 0&&(H.forEach(function(K){ie.releaseProgram(K)}),P.isShaderMaterial&&ie.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,K,ee,G,_e){H===null&&(H=Ee);const Ie=G.isMesh&&G.matrixWorld.determinant()<0,Ge=xo(P,H,K,ee,G);ye.setMaterial(ee,Ie);let Oe=K.index,tt=1;if(ee.wireframe===!0){if(Oe=A.getWireframeAttribute(K),Oe===void 0)return;tt=2}const at=K.drawRange,Ye=K.attributes.position;let St=at.start*tt,Ut=(at.start+at.count)*tt;_e!==null&&(St=Math.max(St,_e.start*tt),Ut=Math.min(Ut,(_e.start+_e.count)*tt)),Oe!==null?(St=Math.max(St,0),Ut=Math.min(Ut,Oe.count)):Ye!=null&&(St=Math.max(St,0),Ut=Math.min(Ut,Ye.count));const le=Ut-St;if(le<0||le===1/0)return;Le.setup(G,ee,Ge,K,Oe);let ce,pe=Ne;if(Oe!==null&&(ce=I.get(Oe),pe=it,pe.setIndex(ce)),G.isMesh)ee.wireframe===!0?(ye.setLineWidth(ee.wireframeLinewidth*xe()),pe.setMode(U.LINES)):pe.setMode(U.TRIANGLES);else if(G.isLine){let V=ee.linewidth;V===void 0&&(V=1),ye.setLineWidth(V*xe()),G.isLineSegments?pe.setMode(U.LINES):G.isLineLoop?pe.setMode(U.LINE_LOOP):pe.setMode(U.LINE_STRIP)}else G.isPoints?pe.setMode(U.POINTS):G.isSprite&&pe.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ka("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))pe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const V=G._multiDrawStarts,Me=G._multiDrawCounts,ze=G._multiDrawCount,Yt=Oe?I.get(Oe).bytesPerElement:1,hn=he.get(ee).currentProgram.getUniforms();for(let Ze=0;Ze<ze;Ze++)hn.setValue(U,"_gl_DrawID",Ze),pe.render(V[Ze]/Yt,Me[Ze])}else if(G.isInstancedMesh)pe.renderInstances(St,le,G.count);else if(K.isInstancedBufferGeometry){const V=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Me=Math.min(K.instanceCount,V);pe.renderInstances(St,le,Me)}else pe.render(St,le)};function zt(P,H,K){P.transparent===!0&&P.side===rn&&P.forceSinglePass===!1?(P.side=Kt,P.needsUpdate=!0,vr(P,H,K),P.side=cr,P.needsUpdate=!0,vr(P,H,K),P.side=rn):vr(P,H,K)}this.compile=function(P,H,K=null){K===null&&(K=P),p=je.get(K),p.init(H),g.push(p),K.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),P!==K&&P.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const ee=new Set;return P.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const _e=G.material;if(_e)if(Array.isArray(_e))for(let Ie=0;Ie<_e.length;Ie++){const Ge=_e[Ie];zt(Ge,K,G),ee.add(Ge)}else zt(_e,K,G),ee.add(_e)}),p=g.pop(),ee},this.compileAsync=function(P,H,K=null){const ee=this.compile(P,H,K);return new Promise(G=>{function _e(){if(ee.forEach(function(Ie){he.get(Ie).currentProgram.isReady()&&ee.delete(Ie)}),ee.size===0){G(P);return}setTimeout(_e,10)}Ce.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Rt=null;function On(P){Rt&&Rt(P)}function Qt(){ei.stop()}function qi(){ei.start()}const ei=new gm;ei.setAnimationLoop(On),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(P){Rt=P,Se.setAnimationLoop(P),P===null?ei.stop():ei.start()},Se.addEventListener("sessionstart",Qt),Se.addEventListener("sessionend",qi),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(H),H=Se.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,H,C),p=je.get(P,g.length),p.init(H),g.push(p),J.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N.setFromProjectionMatrix(J,xi,H.reversedDepth),j=this.localClippingEnabled,ne=Te.init(this.clippingPlanes,j),d=re.get(P,v.length),d.init(),v.push(d),Se.enabled===!0&&Se.isPresenting===!0){const _e=x.xr.getDepthSensingMesh();_e!==null&&gr(_e,H,-1/0,x.sortObjects)}gr(P,H,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(Q,oe),Y=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Y&&We.addToRenderList(d,P),this.info.render.frame++,ne===!0&&Te.beginShadows();const K=p.state.shadowsArray;qe.render(K,P,H),ne===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=d.opaque,G=d.transmissive;if(p.setupLights(),H.isArrayCamera){const _e=H.cameras;if(G.length>0)for(let Ie=0,Ge=_e.length;Ie<Ge;Ie++){const Oe=_e[Ie];ji(ee,G,P,Oe)}Y&&We.render(P);for(let Ie=0,Ge=_e.length;Ie<Ge;Ie++){const Oe=_e[Ie];Ei(d,P,Oe,Oe.viewport)}}else G.length>0&&ji(ee,G,P,H),Y&&We.render(P),Ei(d,P,H);C!==null&&T===0&&(He.updateMultisampleRenderTarget(C),He.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(x,P,H),Le.resetDefaultState(),y=-1,w=null,g.pop(),g.length>0?(p=g[g.length-1],ne===!0&&Te.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?d=v[v.length-1]:d=null};function gr(P,H,K,ee){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||N.intersectsSprite(P)){ee&&me.setFromMatrixPosition(P.matrixWorld).applyMatrix4(J);const Ie=q.update(P),Ge=P.material;Ge.visible&&d.push(P,Ie,Ge,K,me.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||N.intersectsObject(P))){const Ie=q.update(P),Ge=P.material;if(ee&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),me.copy(P.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),me.copy(Ie.boundingSphere.center)),me.applyMatrix4(P.matrixWorld).applyMatrix4(J)),Array.isArray(Ge)){const Oe=Ie.groups;for(let tt=0,at=Oe.length;tt<at;tt++){const Ye=Oe[tt],St=Ge[Ye.materialIndex];St&&St.visible&&d.push(P,Ie,St,K,me.z,Ye)}}else Ge.visible&&d.push(P,Ie,Ge,K,me.z,null)}}const _e=P.children;for(let Ie=0,Ge=_e.length;Ie<Ge;Ie++)gr(_e[Ie],H,K,ee)}function Ei(P,H,K,ee){const G=P.opaque,_e=P.transmissive,Ie=P.transparent;p.setupLightsView(K),ne===!0&&Te.setGlobalState(x.clippingPlanes,K),ee&&ye.viewport(E.copy(ee)),G.length>0&&Vr(G,H,K),_e.length>0&&Vr(_e,H,K),Ie.length>0&&Vr(Ie,H,K),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ji(P,H,K,ee){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Fr(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?vs:Mi,minFilter:sr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const _e=p.state.transmissionRenderTarget[ee.id],Ie=ee.viewport||E;_e.setSize(Ie.z*x.transmissionResolutionScale,Ie.w*x.transmissionResolutionScale);const Ge=x.getRenderTarget(),Oe=x.getActiveCubeFace(),tt=x.getActiveMipmapLevel();x.setRenderTarget(_e),x.getClearColor(z),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),Y&&We.render(K);const at=x.toneMapping;x.toneMapping=ar;const Ye=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),ne===!0&&Te.setGlobalState(x.clippingPlanes,ee),Vr(P,K,ee),He.updateMultisampleRenderTarget(_e),He.updateRenderTargetMipmap(_e),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Ut=0,le=H.length;Ut<le;Ut++){const ce=H[Ut],pe=ce.object,V=ce.geometry,Me=ce.material,ze=ce.group;if(Me.side===rn&&pe.layers.test(ee.layers)){const Yt=Me.side;Me.side=Kt,Me.needsUpdate=!0,ha(pe,K,ee,V,Me,ze),Me.side=Yt,Me.needsUpdate=!0,St=!0}}St===!0&&(He.updateMultisampleRenderTarget(_e),He.updateRenderTargetMipmap(_e))}x.setRenderTarget(Ge,Oe,tt),x.setClearColor(z,L),Ye!==void 0&&(ee.viewport=Ye),x.toneMapping=at}function Vr(P,H,K){const ee=H.isScene===!0?H.overrideMaterial:null;for(let G=0,_e=P.length;G<_e;G++){const Ie=P[G],Ge=Ie.object,Oe=Ie.geometry,tt=Ie.group;let at=Ie.material;at.allowOverride===!0&&ee!==null&&(at=ee),Ge.layers.test(K.layers)&&ha(Ge,H,K,Oe,at,tt)}}function ha(P,H,K,ee,G,_e){P.onBeforeRender(x,H,K,ee,G,_e),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),G.onBeforeRender(x,H,K,ee,P,_e),G.transparent===!0&&G.side===rn&&G.forceSinglePass===!1?(G.side=Kt,G.needsUpdate=!0,x.renderBufferDirect(K,H,ee,G,P,_e),G.side=cr,G.needsUpdate=!0,x.renderBufferDirect(K,H,ee,G,P,_e),G.side=rn):x.renderBufferDirect(K,H,ee,G,P,_e),P.onAfterRender(x,H,K,ee,G,_e)}function vr(P,H,K){H.isScene!==!0&&(H=Ee);const ee=he.get(P),G=p.state.lights,_e=p.state.shadowsArray,Ie=G.state.version,Ge=ie.getParameters(P,G.state,_e,H,K),Oe=ie.getProgramCacheKey(Ge);let tt=ee.programs;ee.environment=P.isMeshStandardMaterial?H.environment:null,ee.fog=H.fog,ee.envMap=(P.isMeshStandardMaterial?Et:pt).get(P.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,tt===void 0&&(P.addEventListener("dispose",ae),tt=new Map,ee.programs=tt);let at=tt.get(Oe);if(at!==void 0){if(ee.currentProgram===at&&ee.lightsStateVersion===Ie)return ti(P,Ge),at}else Ge.uniforms=ie.getUniforms(P),P.onBeforeCompile(Ge,x),at=ie.acquireProgram(Ge,Oe),tt.set(Oe,at),ee.uniforms=Ge.uniforms;const Ye=ee.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ye.clippingPlanes=Te.uniform),ti(P,Ge),ee.needsLights=xr(P),ee.lightsStateVersion=Ie,ee.needsLights&&(Ye.ambientLightColor.value=G.state.ambient,Ye.lightProbe.value=G.state.probe,Ye.directionalLights.value=G.state.directional,Ye.directionalLightShadows.value=G.state.directionalShadow,Ye.spotLights.value=G.state.spot,Ye.spotLightShadows.value=G.state.spotShadow,Ye.rectAreaLights.value=G.state.rectArea,Ye.ltc_1.value=G.state.rectAreaLTC1,Ye.ltc_2.value=G.state.rectAreaLTC2,Ye.pointLights.value=G.state.point,Ye.pointLightShadows.value=G.state.pointShadow,Ye.hemisphereLights.value=G.state.hemi,Ye.directionalShadowMap.value=G.state.directionalShadowMap,Ye.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ye.spotShadowMap.value=G.state.spotShadowMap,Ye.spotLightMatrix.value=G.state.spotLightMatrix,Ye.spotLightMap.value=G.state.spotLightMap,Ye.pointShadowMap.value=G.state.pointShadowMap,Ye.pointShadowMatrix.value=G.state.pointShadowMatrix),ee.currentProgram=at,ee.uniformsList=null,at}function Xc(P){if(P.uniformsList===null){const H=P.currentProgram.getUniforms();P.uniformsList=hl.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function ti(P,H){const K=he.get(P);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function xo(P,H,K,ee,G){H.isScene!==!0&&(H=Ee),He.resetTextureUnits();const _e=H.fog,Ie=ee.isMeshStandardMaterial?H.environment:null,Ge=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:us,Oe=(ee.isMeshStandardMaterial?Et:pt).get(ee.envMap||Ie),tt=ee.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,at=!!K.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ye=!!K.morphAttributes.position,St=!!K.morphAttributes.normal,Ut=!!K.morphAttributes.color;let le=ar;ee.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(le=x.toneMapping);const ce=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pe=ce!==void 0?ce.length:0,V=he.get(ee),Me=p.state.lights;if(ne===!0&&(j===!0||P!==w)){const mt=P===w&&ee.id===y;Te.setState(ee,P,mt)}let ze=!1;ee.version===V.__version?(V.needsLights&&V.lightsStateVersion!==Me.state.version||V.outputColorSpace!==Ge||G.isBatchedMesh&&V.batching===!1||!G.isBatchedMesh&&V.batching===!0||G.isBatchedMesh&&V.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&V.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&V.instancing===!1||!G.isInstancedMesh&&V.instancing===!0||G.isSkinnedMesh&&V.skinning===!1||!G.isSkinnedMesh&&V.skinning===!0||G.isInstancedMesh&&V.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&V.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&V.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&V.instancingMorph===!1&&G.morphTexture!==null||V.envMap!==Oe||ee.fog===!0&&V.fog!==_e||V.numClippingPlanes!==void 0&&(V.numClippingPlanes!==Te.numPlanes||V.numIntersection!==Te.numIntersection)||V.vertexAlphas!==tt||V.vertexTangents!==at||V.morphTargets!==Ye||V.morphNormals!==St||V.morphColors!==Ut||V.toneMapping!==le||V.morphTargetsCount!==pe)&&(ze=!0):(ze=!0,V.__version=ee.version);let Yt=V.currentProgram;ze===!0&&(Yt=vr(ee,H,G));let hn=!1,Ze=!1,lt=!1;const Je=Yt.getUniforms(),ct=V.uniforms;if(ye.useProgram(Yt.program)&&(hn=!0,Ze=!0,lt=!0),ee.id!==y&&(y=ee.id,Ze=!0),hn||w!==P){ye.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Je.setValue(U,"projectionMatrix",P.projectionMatrix),Je.setValue(U,"viewMatrix",P.matrixWorldInverse);const Vt=Je.map.cameraPosition;Vt!==void 0&&Vt.setValue(U,ve.setFromMatrixPosition(P.matrixWorld)),Fe.logarithmicDepthBuffer&&Je.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Je.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,Ze=!0,lt=!0)}if(G.isSkinnedMesh){Je.setOptional(U,G,"bindMatrix"),Je.setOptional(U,G,"bindMatrixInverse");const mt=G.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),Je.setValue(U,"boneTexture",mt.boneTexture,He))}G.isBatchedMesh&&(Je.setOptional(U,G,"batchingTexture"),Je.setValue(U,"batchingTexture",G._matricesTexture,He),Je.setOptional(U,G,"batchingIdTexture"),Je.setValue(U,"batchingIdTexture",G._indirectTexture,He),Je.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Je.setValue(U,"batchingColorTexture",G._colorsTexture,He));const Nt=K.morphAttributes;if((Nt.position!==void 0||Nt.normal!==void 0||Nt.color!==void 0)&&be.update(G,K,Yt),(Ze||V.receiveShadow!==G.receiveShadow)&&(V.receiveShadow=G.receiveShadow,Je.setValue(U,"receiveShadow",G.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(ct.envMap.value=Oe,ct.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&H.environment!==null&&(ct.envMapIntensity.value=H.environmentIntensity),Ze&&(Je.setValue(U,"toneMappingExposure",x.toneMappingExposure),V.needsLights&&_o(ct,lt),_e&&ee.fog===!0&&de.refreshFogUniforms(ct,_e),de.refreshMaterialUniforms(ct,ee,k,X,p.state.transmissionRenderTarget[P.id]),hl.upload(U,Xc(V),ct,He)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(hl.upload(U,Xc(V),ct,He),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Je.setValue(U,"center",G.center),Je.setValue(U,"modelViewMatrix",G.modelViewMatrix),Je.setValue(U,"normalMatrix",G.normalMatrix),Je.setValue(U,"modelMatrix",G.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const mt=ee.uniformsGroups;for(let Vt=0,xn=mt.length;Vt<xn;Vt++){const Gn=mt[Vt];$e.update(Gn,Yt),$e.bind(Gn,Yt)}}return Yt}function _o(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function xr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,H,K){const ee=he.get(P);ee.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),he.get(P.texture).__webglTexture=H,he.get(P.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:K,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){const K=he.get(P);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};const Hr=U.createFramebuffer();this.setRenderTarget=function(P,H=0,K=0){C=P,b=H,T=K;let ee=!0,G=null,_e=!1,Ie=!1;if(P){const Oe=he.get(P);if(Oe.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(U.FRAMEBUFFER,null),ee=!1;else if(Oe.__webglFramebuffer===void 0)He.setupRenderTarget(P);else if(Oe.__hasExternalTextures)He.rebindTextures(P,he.get(P.texture).__webglTexture,he.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ye=P.depthTexture;if(Oe.__boundDepthTexture!==Ye){if(Ye!==null&&he.has(Ye)&&(P.width!==Ye.image.width||P.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(P)}}const tt=P.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ie=!0);const at=he.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(at[H])?G=at[H][K]:G=at[H],_e=!0):P.samples>0&&He.useMultisampledRTT(P)===!1?G=he.get(P).__webglMultisampledFramebuffer:Array.isArray(at)?G=at[K]:G=at,E.copy(P.viewport),R.copy(P.scissor),D=P.scissorTest}else E.copy(W).multiplyScalar(k).floor(),R.copy(Z).multiplyScalar(k).floor(),D=te;if(K!==0&&(G=Hr),ye.bindFramebuffer(U.FRAMEBUFFER,G)&&ee&&ye.drawBuffers(P,G),ye.viewport(E),ye.scissor(R),ye.setScissorTest(D),_e){const Oe=he.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Oe.__webglTexture,K)}else if(Ie){const Oe=H;for(let tt=0;tt<P.textures.length;tt++){const at=he.get(P.textures[tt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+tt,at.__webglTexture,K,Oe)}}else if(P!==null&&K!==0){const Oe=he.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oe.__webglTexture,K)}y=-1},this.readRenderTargetPixels=function(P,H,K,ee,G,_e,Ie,Ge=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=he.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){ye.bindFramebuffer(U.FRAMEBUFFER,Oe);try{const tt=P.textures[Ge],at=tt.format,Ye=tt.type;if(!Fe.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-ee&&K>=0&&K<=P.height-G&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ge),U.readPixels(H,K,ee,G,Xe.convert(at),Xe.convert(Ye),_e))}finally{const tt=C!==null?he.get(C).__webglFramebuffer:null;ye.bindFramebuffer(U.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(P,H,K,ee,G,_e,Ie,Ge=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=he.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe)if(H>=0&&H<=P.width-ee&&K>=0&&K<=P.height-G){ye.bindFramebuffer(U.FRAMEBUFFER,Oe);const tt=P.textures[Ge],at=tt.format,Ye=tt.type;if(!Fe.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const St=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.bufferData(U.PIXEL_PACK_BUFFER,_e.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ge),U.readPixels(H,K,ee,G,Xe.convert(at),Xe.convert(Ye),0);const Ut=C!==null?he.get(C).__webglFramebuffer:null;ye.bindFramebuffer(U.FRAMEBUFFER,Ut);const le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await B0(U,le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_e),U.deleteBuffer(St),U.deleteSync(le),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,K=0){const ee=Math.pow(2,-K),G=Math.floor(P.image.width*ee),_e=Math.floor(P.image.height*ee),Ie=H!==null?H.x:0,Ge=H!==null?H.y:0;He.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Ie,Ge,G,_e),ye.unbindTexture()};const _r=U.createFramebuffer(),Yi=U.createFramebuffer();this.copyTextureToTexture=function(P,H,K=null,ee=null,G=0,_e=null){_e===null&&(G!==0?(Ka("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=G,G=0):_e=0);let Ie,Ge,Oe,tt,at,Ye,St,Ut,le;const ce=P.isCompressedTexture?P.mipmaps[_e]:P.image;if(K!==null)Ie=K.max.x-K.min.x,Ge=K.max.y-K.min.y,Oe=K.isBox3?K.max.z-K.min.z:1,tt=K.min.x,at=K.min.y,Ye=K.isBox3?K.min.z:0;else{const Nt=Math.pow(2,-G);Ie=Math.floor(ce.width*Nt),Ge=Math.floor(ce.height*Nt),P.isDataArrayTexture?Oe=ce.depth:P.isData3DTexture?Oe=Math.floor(ce.depth*Nt):Oe=1,tt=0,at=0,Ye=0}ee!==null?(St=ee.x,Ut=ee.y,le=ee.z):(St=0,Ut=0,le=0);const pe=Xe.convert(H.format),V=Xe.convert(H.type);let Me;H.isData3DTexture?(He.setTexture3D(H,0),Me=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(He.setTexture2DArray(H,0),Me=U.TEXTURE_2D_ARRAY):(He.setTexture2D(H,0),Me=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);const ze=U.getParameter(U.UNPACK_ROW_LENGTH),Yt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),hn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ze=U.getParameter(U.UNPACK_SKIP_ROWS),lt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,tt),U.pixelStorei(U.UNPACK_SKIP_ROWS,at),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ye);const Je=P.isDataArrayTexture||P.isData3DTexture,ct=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){const Nt=he.get(P),mt=he.get(H),Vt=he.get(Nt.__renderTarget),xn=he.get(mt.__renderTarget);ye.bindFramebuffer(U.READ_FRAMEBUFFER,Vt.__webglFramebuffer),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let Gn=0;Gn<Oe;Gn++)Je&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.get(P).__webglTexture,G,Ye+Gn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.get(H).__webglTexture,_e,le+Gn)),U.blitFramebuffer(tt,at,Ie,Ge,St,Ut,Ie,Ge,U.DEPTH_BUFFER_BIT,U.NEAREST);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||P.isRenderTargetTexture||he.has(P)){const Nt=he.get(P),mt=he.get(H);ye.bindFramebuffer(U.READ_FRAMEBUFFER,_r),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yi);for(let Vt=0;Vt<Oe;Vt++)Je?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.__webglTexture,G,Ye+Vt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nt.__webglTexture,G),ct?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.__webglTexture,_e,le+Vt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,_e),G!==0?U.blitFramebuffer(tt,at,Ie,Ge,St,Ut,Ie,Ge,U.COLOR_BUFFER_BIT,U.NEAREST):ct?U.copyTexSubImage3D(Me,_e,St,Ut,le+Vt,tt,at,Ie,Ge):U.copyTexSubImage2D(Me,_e,St,Ut,tt,at,Ie,Ge);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ct?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Me,_e,St,Ut,le,Ie,Ge,Oe,pe,V,ce.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Me,_e,St,Ut,le,Ie,Ge,Oe,pe,ce.data):U.texSubImage3D(Me,_e,St,Ut,le,Ie,Ge,Oe,pe,V,ce):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_e,St,Ut,Ie,Ge,pe,V,ce.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_e,St,Ut,ce.width,ce.height,pe,ce.data):U.texSubImage2D(U.TEXTURE_2D,_e,St,Ut,Ie,Ge,pe,V,ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,ze),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Yt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,hn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,lt),_e===0&&H.generateMipmaps&&U.generateMipmap(Me),ye.unbindTexture()},this.initRenderTarget=function(P){he.get(P).__webglFramebuffer===void 0&&He.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?He.setTextureCube(P,0):P.isData3DTexture?He.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?He.setTexture2DArray(P,0):He.setTexture2D(P,0),ye.unbindTexture()},this.resetState=function(){b=0,T=0,C=null,ye.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}const M_=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:wp,AddEquation:Rr,AddOperation:yp,AdditiveBlending:ur,AgXToneMapping:Tp,AlphaFormat:Rh,AlwaysCompare:Op,AlwaysDepth:Xa,AlwaysStencilFunc:$u,ArcCurve:Qp,ArrayCamera:mm,BackSide:Kt,BasicDepthPacking:Cp,Box3:kr,BoxGeometry:en,BufferAttribute:Mn,BufferGeometry:At,ByteType:wh,Cache:ul,Camera:zh,CanvasTexture:$p,CapsuleGeometry:Xs,CatmullRomCurve3:zr,CineonToneMapping:bp,CircleGeometry:ca,ClampToEdgeWrapping:Cr,Color:nt,ColorManagement:Ct,ConeGeometry:Ui,ConstantAlphaFactor:vp,ConstantColorFactor:mp,CubeCamera:Yp,CubeReflectionMapping:ls,CubeRefractionMapping:cs,CubeTexture:Oh,CubeUVReflectionMapping:lo,CubicBezierCurve:Wh,CubicBezierCurve3:em,CullFaceBack:Zu,CullFaceFront:tp,CullFaceNone:ep,Curve:wi,CurvePath:nm,CustomBlending:yh,CustomToneMapping:Ep,CylinderGeometry:bt,Data3DTexture:Gp,DataArrayTexture:Ih,DataTexture:uo,DataUtils:Xp,DefaultLoadingManager:um,DepthFormat:Ks,DepthStencilFormat:$s,DepthTexture:Vh,DirectionalLight:sc,DoubleSide:rn,DstAlphaFactor:up,DstColorFactor:fp,DynamicDrawUsage:fr,EllipseCurve:Lc,EqualCompare:Up,EqualDepth:Ml,EquirectangularReflectionMapping:El,EquirectangularRefractionMapping:Tl,Euler:wn,EventDispatcher:xs,ExternalTexture:Hh,Float32BufferAttribute:st,FloatType:vi,FrontSide:cr,Frustum:Rc,GLSL3:Qu,GreaterCompare:Np,GreaterDepth:bl,GreaterEqualCompare:zp,GreaterEqualDepth:Sl,Group:wt,HalfFloatType:vs,HemisphereLight:Kh,IcosahedronGeometry:ds,ImageLoader:hm,ImageUtils:Vp,InstancedBufferAttribute:nc,InstancedBufferGeometry:pm,InstancedMesh:dr,IntType:xc,InterleavedBuffer:Jp,InterleavedBufferAttribute:$a,KeepStencilOp:Qr,LatheGeometry:fo,Layers:Uh,LessCompare:Ip,LessDepth:yl,LessEqualCompare:Lh,LessEqualDepth:Ur,Light:Uc,Line:Cc,LineBasicMaterial:_s,LineCurve:Xh,LineCurve3:tm,LineSegments:Pc,LinearFilter:Nn,LinearMipmapLinearFilter:sr,LinearMipmapNearestFilter:ll,LinearSRGBColorSpace:us,LinearToneMapping:Mp,LinearTransfer:ja,Loader:Ic,LoadingManager:cm,Material:Xi,MathUtils:we,Matrix3:vt,Matrix4:Dt,MaxEquation:ap,Mesh:Mt,MeshBasicMaterial:Pt,MeshDepthMaterial:om,MeshDistanceMaterial:lm,MeshStandardMaterial:Bt,MeshToonMaterial:sh,MinEquation:sp,MirroredRepeatWrapping:qa,MixOperation:_p,MultiplyBlending:Ku,MultiplyOperation:Sh,NearestFilter:Hn,NearestMipmapLinearFilter:Ca,NearestMipmapNearestFilter:Rp,NeutralToneMapping:Ap,NeverCompare:Dp,NeverDepth:_l,NoBlending:ki,NoColorSpace:nr,NoToneMapping:ar,NormalBlending:ss,NotEqualCompare:Fp,NotEqualDepth:wl,Object3D:Gt,ObjectSpaceNormalMap:Lp,OctahedronGeometry:no,OneFactor:Mh,OneMinusConstantAlphaFactor:xp,OneMinusConstantColorFactor:gp,OneMinusDstAlphaFactor:hp,OneMinusDstColorFactor:dp,OneMinusSrcAlphaFactor:Wa,OneMinusSrcColorFactor:cp,OrthographicCamera:$h,PCFShadowMap:_h,PCFSoftShadowMap:np,PMREMGenerator:ac,Path:nh,PerspectiveCamera:Bn,Plane:Ar,PlaneGeometry:sn,PointLight:dm,Points:ea,PointsMaterial:hs,PolyhedronGeometry:ho,QuadraticBezierCurve:qh,QuadraticBezierCurve3:jh,Quaternion:zn,RED_GREEN_RGTC2_Format:Ql,RED_RGTC1_Format:Kl,REVISION:vc,RGBADepthPacking:Pp,RGBAFormat:Zn,RGBAIntegerFormat:bc,RGBA_ASTC_10x10_Format:Xl,RGBA_ASTC_10x5_Format:Hl,RGBA_ASTC_10x6_Format:Gl,RGBA_ASTC_10x8_Format:Wl,RGBA_ASTC_12x10_Format:ql,RGBA_ASTC_12x12_Format:jl,RGBA_ASTC_4x4_Format:Ul,RGBA_ASTC_5x4_Format:Nl,RGBA_ASTC_5x5_Format:Fl,RGBA_ASTC_6x5_Format:zl,RGBA_ASTC_6x6_Format:Ol,RGBA_ASTC_8x5_Format:kl,RGBA_ASTC_8x6_Format:Bl,RGBA_ASTC_8x8_Format:Vl,RGBA_BPTC_Format:Yl,RGBA_ETC2_EAC_Format:Il,RGBA_PVRTC_2BPPV1_Format:Pl,RGBA_PVRTC_4BPPV1_Format:Cl,RGBA_S3TC_DXT1_Format:Ia,RGBA_S3TC_DXT3_Format:Ua,RGBA_S3TC_DXT5_Format:Na,RGBFormat:Ch,RGB_BPTC_SIGNED_Format:Zl,RGB_BPTC_UNSIGNED_Format:Jl,RGB_ETC1_Format:Ll,RGB_ETC2_Format:Dl,RGB_PVRTC_2BPPV1_Format:Rl,RGB_PVRTC_4BPPV1_Format:Al,RGB_S3TC_DXT1_Format:Da,RGFormat:Ph,RGIntegerFormat:Sc,Ray:Tc,RedFormat:co,RedIntegerFormat:Mc,ReinhardToneMapping:Sp,RenderTarget:Hp,RepeatWrapping:hr,ReverseSubtractEquation:rp,RingGeometry:Wi,SIGNED_RED_GREEN_RGTC2_Format:ec,SIGNED_RED_RGTC1_Format:$l,SRGBColorSpace:Rn,SRGBTransfer:Ot,Scene:kh,ShaderChunk:xt,ShaderLib:pi,ShaderMaterial:En,Shape:Zh,ShapeGeometry:Dc,ShapeUtils:qs,ShortType:Eh,Source:Ec,Sphere:Br,SphereGeometry:Tt,SplineCurve:Yh,Sprite:Bh,SpriteMaterial:Ac,SrcAlphaFactor:xl,SrcAlphaSaturateFactor:pp,SrcColorFactor:lp,StaticDrawUsage:tc,SubtractEquation:ip,SubtractiveBlending:Ju,TangentSpaceNormalMap:wc,Texture:mn,TextureLoader:Jh,TorusGeometry:un,Triangle:Yn,TubeGeometry:pr,UVMapping:bh,Uint16BufferAttribute:Nh,Uint32BufferAttribute:Fh,UniformsLib:Ue,UniformsUtils:jp,UnsignedByteType:Mi,UnsignedInt101111Type:Ah,UnsignedInt248Type:Js,UnsignedInt5999Type:Th,UnsignedIntType:Nr,UnsignedShort4444Type:_c,UnsignedShort5551Type:yc,UnsignedShortType:Zs,VSMShadowMap:Li,Vector2:Re,Vector3:F,Vector4:Ft,WebGLCoordinateSystem:xi,WebGLCubeRenderTarget:Zp,WebGLRenderTarget:Fr,WebGLRenderer:Sm,WebGLUtils:Mm,WebGPUCoordinateSystem:Ya,WebXRController:cl,ZeroFactor:op,createCanvasElement:Bp},Symbol.toStringTag,{value:"Module"}));function S_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new At;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const h=[];for(let m=0;m<n.length;++m){const f=n[m].index;for(let _=0;_<f.count;++_)h.push(f.getX(_)+u);u+=n[m].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Nd(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){const f=[];for(let S=0;S<a[u].length;++S)f.push(a[u][S][m]);const _=Nd(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function Nd(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Mn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let m=0,f=u.count;m<f;m++)for(let _=0;_<t;_++){const S=u.getComponent(m,_);o.setComponent(m+h,_,S)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function b_(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let a=0;const o=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],m=["setX","setY","setZ","setW"];for(let v=0,g=o.length;v<g;v++){const x=o[v],M=n.attributes[x];l[x]=new M.constructor(new M.array.constructor(M.count*M.itemSize),M.itemSize,M.normalized);const b=n.morphAttributes[x];b&&(c[x]||(c[x]=[]),b.forEach((T,C)=>{const y=new T.array.constructor(T.count*T.itemSize);c[x][C]=new T.constructor(y,T.itemSize,T.normalized)}))}const f=e*.5,_=Math.log10(1/e),S=Math.pow(10,_),d=f*S;for(let v=0;v<s;v++){const g=i?i.getX(v):v;let x="";for(let M=0,b=o.length;M<b;M++){const T=o[M],C=n.getAttribute(T),y=C.itemSize;for(let w=0;w<y;w++)x+=`${~~(C[h[w]](g)*S+d)},`}if(x in t)u.push(t[x]);else{for(let M=0,b=o.length;M<b;M++){const T=o[M],C=n.getAttribute(T),y=n.morphAttributes[T],w=C.itemSize,E=l[T],R=c[T];for(let D=0;D<w;D++){const z=h[D],L=m[D];if(E[L](a,C[z](g)),y)for(let O=0,X=y.length;O<X;O++)R[O][L](a,y[O][z](g))}}t[x]=a,u.push(a),a++}}const p=n.clone();for(const v in n.attributes){const g=l[v];if(p.setAttribute(v,new g.constructor(g.array.slice(0,a*g.itemSize),g.itemSize,g.normalized)),v in c)for(let x=0;x<c[v].length;x++){const M=c[v][x];p.morphAttributes[v][x]=new M.constructor(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)}}return p.setIndex(u),p}const Ea=new F;function ii(n,e,t,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Ea.copy(e),Ea[i]=0,Ea.normalize();const c=.5*a/(a+o),u=1-Ea.angleTo(n)/l;return Math.sign(Ea[t])===1?u*c:o/(a+o)+c+c*(1-u)}class ef extends en{constructor(e=1,t=1,i=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new F,c=new F,u=new F(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,m=this.attributes.normal.array,f=this.attributes.uv.array,_=h.length/6,S=new F,d=.5/a;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,m[p+0]=c.x,m[p+1]=c.y,m[p+2]=c.z,Math.floor(p/_)){case 0:S.set(1,0,0),f[v+0]=ii(S,c,"z","y",s,i),f[v+1]=1-ii(S,c,"y","z",s,t);break;case 1:S.set(-1,0,0),f[v+0]=1-ii(S,c,"z","y",s,i),f[v+1]=1-ii(S,c,"y","z",s,t);break;case 2:S.set(0,1,0),f[v+0]=1-ii(S,c,"x","z",s,e),f[v+1]=ii(S,c,"z","x",s,i);break;case 3:S.set(0,-1,0),f[v+0]=1-ii(S,c,"x","z",s,e),f[v+1]=1-ii(S,c,"z","x",s,i);break;case 4:S.set(0,0,1),f[v+0]=1-ii(S,c,"x","y",s,e),f[v+1]=1-ii(S,c,"y","x",s,t);break;case 5:S.set(0,0,-1),f[v+0]=ii(S,c,"x","y",s,e),f[v+1]=1-ii(S,c,"y","x",s,t);break}}static fromJSON(e){return new ef(e.width,e.height,e.depth,e.segments,e.radius)}}const $=(...n)=>new F(...n),fl=1495978707e-1,Wt=946073e7,io=299792.458,Cn=44e5,w_=new Map([[.387,.51],[.723,.75],[1.52,1.25]]),tf=n=>Cn*(w_.get(n)??n**.43),nn=[],ue={},oc=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let po=0;function It(n,e,t,i,r,s,a=3.05){const o={id:n,name:e,kind:t,r:i,p:r,info:s,section:po,view:a,delta:$()};return nn.push(o),ue[n]=o,r}It("station","天宫空间站","空间站",.022,$(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const bm=It("earth","地球","行星",6371,$(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");It("moon","月球","卫星",1737,bm.clone().add($(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");po++;const wm=It("sun","太阳","恒星",696340,bm.clone().add($(-.48,0,-1).setLength(Cn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function Qn(n,e,t=0){return $(Math.cos(e),t,Math.sin(e)).setLength(tf(n)).add(wm)}It("mercury","水星","行星",2440,Qn(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");It("venus","金星","行星",6052,Qn(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");It("mars","火星","行星",3390,Qn(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");It("belt","小行星带","岩石群",.6,Qn(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const Fc=It("jupiter","木星","行星",69911,Qn(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),E_=It("saturn","土星","行星",58232,Qn(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);It("uranus","天王星","行星",25362,Qn(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");It("neptune","海王星","行星",24622,Qn(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");po++;function mo(n,e,t,i,r,s,a,o){It(n,e,"卫星",t,$(s,a,1).setLength(r).add(i),o)}mo("io","木卫一",1822,Fc,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");mo("europa","木卫二",1561,Fc,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");mo("ganymede","木卫三",2634,Fc,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");mo("callisto","木卫四",2410,Fc,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");mo("titan","土卫六",2575,E_,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");It("ceres","谷神星","矮行星",470,Qn(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");It("pluto","冥王星","矮行星",1188,Qn(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");It("haumea","妊神星","矮行星",800,Qn(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");It("makemake","鸟神星","矮行星",715,Qn(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");It("eris","阋神星","矮行星",1163,Qn(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");po++;It("voyager","旅行者 1 号","探测器",.003,$(.31,.52,-1).setLength(io*86400).add(wm),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const Em=It("tris","三体星","行星",8440,$(-.53,.13,-1).setLength(4.37*Wt),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");It("tri","智子实验场","科幻场景",.012,Em.clone().add($(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[n,e,t]of[["alpha","南门二 A",85e4],["beta","南门二 B",6e5],["proxima","比邻星",107e3]])It(n,e,"恒星",t,Em.clone(),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");It("sirius","天狼星","恒星",119e4,$(.82,.47,-1).setLength(8.6*Wt),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");It("vega","织女星","恒星",164e4,$(-.19,.38,1).setLength(25*Wt),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");po++;const Tm=$(-26e3*Wt,0,0);It("milky","银河系","棒旋星系",5e4*Wt,Tm,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);It("hole","人马座 A*","超大质量黑洞",127e5,Tm,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",9.1);It("m31","仙女座星系","M31",105e3*Wt,$(.52,-.23,-1).setLength(25e5*Wt),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");It("heic0506a","涡状星系","M51",38e3*Wt,$(-.34,.26,-1).setLength(23e6*Wt),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");It("opo0328a","草帽星系","M104",25e3*Wt,$(.87,.12,.44).setLength(29e6*Wt),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");It("heic0602a","风车星系","M101",85e3*Wt,$(-.67,-.32,.98).setLength(21e6*Wt),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");It("horizon","宇宙的尽头","空间形态想象",1e6*Wt,$(.05,.03,-1).setLength(46e9*Wt),"可观测宇宙的视界由光传播的时间决定。它并非已发现的实体边界。这里用三种几何模型想象视界之外，距离仅作演示。");function Jn(n){for(const[e,t]of[[Wt*1e6,"百万光年"],[Wt,"光年"],[io*86400,"光日"],[fl,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(n>=e*.99999||e===.001)return(n/e).toLocaleString("en-US",{maximumFractionDigits:n/e<10?2:1})+" "+t}const ft=15001320,Qe=9543342,qt=1516082,Un=13144133,lc=14495780;function jt(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const r=new $p(i);return r.colorSpace=Rn,r.anisotropy=4,r}const lr=n=>new Pt({color:n});function oi(){const n=new Map,e=new wt;function t(c,u,h,m,f,_=0,S=0,d=0){const p=c.index?c.toNonIndexed():c;p.rotateX(_).rotateY(S).rotateZ(d).translate(h,m,f),n.has(u)||n.set(u,[]),n.get(u).push(p)}const i=(c,u,h,m,...f)=>t(new en(u,h,m),c,...f),r=(c,u,h,m,f,..._)=>t(new ef(u,h,m,2,f),c,..._),s=(c,u,h,...m)=>t(new bt(u,u,h,24),c,...m),a=(c,u,h,m,...f)=>t(new Tt(1,24,16).scale(u,h,m),c,...f);function o(c,u,h,m){const f=$(...h),_=$(...m),S=_.clone().sub(f),d=new bt(u,u,S.length(),8);d.applyQuaternion(new zn().setFromUnitVectors($(0,1),S.normalize())),t(d,c,...f.lerp(_,.5))}function l(){for(const[c,u]of n){const h=c.isMaterial?c:new Bt({color:c,roughness:c===Un?.31:.59,metalness:c===Un?.45:.16});e.add(new Mt(S_(u),h))}return e}return{put:t,box:i,pad:r,cyl:s,ball:a,rod:o,end:l}}const Lt=Math.PI/2;function nf(n,e,t,i){n.fillStyle="#eb2119",n.fillRect(e,t,i,i*2/3),n.fillStyle="#ffdf41";for(const[r,s,a]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){n.beginPath();for(let o=0;o<10;o++){let l=o*Math.PI/5-Lt,c=i*a*(o%2?.42:1);n.lineTo(e+r*i+Math.cos(l)*c,t+s*i+Math.sin(l)*c)}n.fill()}}function T_(){return new Bt({roughness:.5,metalness:.12,map:jt(1024,512,n=>{n.fillStyle="#e6e8ea",n.fillRect(0,0,1024,512);for(let e=0;e<16;e++)for(let t=0;t<6;t++){const i=(e*37+t*61)%11,r=e*64,s=t*512/6,a=512/6;n.fillStyle=i<2?"#d3d8dd":i<4?"#dfe2e4":i===5?"#f2f2ef":"#e6e8ea",n.fillRect(r,s,64,a),n.strokeStyle="#9aa4af",n.lineWidth=2,n.strokeRect(r,s,64,a),n.fillStyle="#a9b2bb";for(const o of[7,57])for(const l of[8,a-8])n.fillRect(r+o-1,s+l-1,3,3);i===7&&(n.strokeStyle="#77828e",n.strokeRect(r+15,s+20,34,a-40)),i===9&&(n.fillStyle="#c39a4e",n.fillRect(r+12,s+26,40,9))}})})}function A_(){const{box:n,cyl:e,ball:t,rod:i,put:r,end:s}=oi(),a=T_(),o=new Bt({map:jt(256,512,d=>{d.fillStyle="#8590b7",d.fillRect(0,0,256,512);for(let p=0;p<12;p++)for(let v=0;v<40;v++)d.fillStyle=["#243874","#263992","#1b2861","#304783"][(p*17+v*3)%4],d.fillRect(p*21+2,v*12.7+2,20.4,11.8);d.fillStyle="#c7b68c";for(let p=1;p<5;p++)d.fillRect(0,p*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),l=new Pt({map:jt(512,128,d=>{d.fillStyle="#e5e5e4",d.fillRect(0,0,512,128),nf(d,8,11,156),d.fillStyle="#161c35",d.font="bold 59px sans-serif",d.fillText("中国空间站",189,72),d.font="21px sans-serif",d.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),c=lr(6811647);function u(d,p,v,g=a){e(g,p,v,d,0,0,0,0,Lt);for(let x of[-1,1])for(let M of[.07,.24,.46])e(M===.24?qt:Qe,p+.04,.085,d+x*(v/2-M),0,0,0,0,Lt);for(let x=0;x<12;x++){const M=x*Math.PI/6;n(Qe,v,.035,.045,d,p*Math.cos(M),p*Math.sin(M),M)}}const h=(d,p,v,g)=>r(new bt(p,p,v,56,1,!0),d,0,0,g,Lt);h(a,2.12,17.5,-3.06);for(const d of[-1,1])u(d*2.01,1.56,.44);for(const d of[-1,1]){u(d*6.25,1.63,8),u(d*11.12,1.36,1.8,Un),u(d*13.1,1.03,2.3),u(d*15.1,.65,1.7,qt),e(qt,.4,5,d*17,0,0,0,0,Lt);for(let p=0;p<7;p++)n(p%3?ft:Qe,.88,.14,1.52,d*(2.8+p),1.56,0),n(p%2?13817563:ft,.94,1.1,.13,d*(2.7+p),.07,1.6),n(Un,.07,.07,1.2,d*(3+p),1.9,.3),i(Qe,.045,[d*(2.5+p),1.6,0],[d*(3+p),1.9,.3]);r(new sn(3.8,.95),l,d*6.1,.12,1.7);for(const p of[-1,1]){const v=d*17.3;for(let g=0;g<3;g++){let x=p*(3.94+5.8*g);n(o,4.15,5.68,.07,v,x,0);for(const M of[-1,1])n(Qe,.047,5.76,.095,v+M*2.08,x,0);n(Un,4.2,.065,.1,v,x+p*2.87,0)}n(Qe,.15,18,.15,v,p*9.7,-.12),n(Un,.46,1.3,.55,v,p*.6,0),t(c,.095,.095,.095,v,p*18.47,.11)}e(Qe,.23,2,d*9,2.2,0),t(ft,.84,.22,.84,d*9,3.24,0,.61)}for(const[d,p,v,g]of[[-5.6,1.6,8,a],[-11,2.07,5.4,a],[-14.2,1.55,1.3,Un],[-17,1.1,4,Qe],[2.5,1,2,Un],[4.4,1.26,2.3,ft],[6.7,1.05,2.5,qt],[8.4,.98,1,ft]]){d<-12?e(g,p,v,0,0,d,Lt):d>5.6&&h(g,p,v,d);for(let x of[-.47,-.39,.4,.47])h(Qe,d<5.6&&d>-12?2.16:p+.07,.105,d+v*x)}for(const d of[-1,1]){for(const p of[-17,4.5])n(Qe,5.4,.09,.12,d*4.6,0,p),n(o,4.6,1.77,.05,d*4.2,0,p,.5);for(let p=0;p<2;p++)n(o,4.3,.08,3.56,d*(4.6+p*4.46),0,-11);e(Qe,.22,8,d*8,0,-11,0,0,Lt),i(ft,.15,[d*1.58,1.48,-4],[d*3,3,-6]),i(ft,.15,[d*3,3,-6],[d*7,2,-7])}for(let d=0;d<3;d++)r(new un(.91+d*.133,.058,8,48),d===1?c:Qe,0,0,9.02);r(new Wi(.855,1.18,64),Qe,0,0,9.01),r(new Wi(.87,2.12,64),ft,0,0,5.697);const m=new Bt({color:7504540,side:Kt});h(m,.875,3.38,7.335);for(let d=0;d<7;d++)r(new un(.852,.024,8,64),d%3?qt:c,0,0,8.89-d*.49);for(let d=0;d<8;d++){const p=d*Math.PI/4;n(d%2?lr(13891327):Qe,.033,.048,3.22,.836*Math.cos(p),.836*Math.sin(p),7.33,0,0,p)}for(let d=0;d<4;d++){const p=d*Lt;n(c,.44,.09,.06,1.48*Math.cos(p),1.48*Math.sin(p),9.06,0,0,p)}const f=s(),_=new Tt(.13,10,8),S=[[16726832,-19.6,0,0,0],[3735418,19.6,0,0,0],[16777215,0,2.35,-9,1],[16777215,0,-2.35,-9,1]].map(([d,p,v,g,x])=>{const M=new Mt(_,lr(d));return M.position.set(p,v,g),f.add(M),{lamp:M,flash:x}});return f.userData.tick=d=>{const p=d%1.6;for(const{lamp:v,flash:g}of S)v.scale.setScalar(g?p<.07||p>.2&&p<.27?1.5:.35:.8+.25*Math.sin(d*2.6))},f}function R_(){const{pad:n,cyl:e,ball:t,rod:i,box:r,end:s}=oi(),a=lr(7928575),o=new Pt({map:jt(192,128,l=>nf(l,0,0,192))});n(ft,.54,.64,.37,.14,0,.1,0),t(ft,.26,.265,.265,0,.57,0),t(qt,.255,.215,.24,0,.57,-.065),t(Un,.249,.195,.24,0,.57,-.081),e(Qe,.235,.07,0,.36,0),n(qt,.54,.7,.28,.055,0,.07,.21),n(ft,.495,.65,.26,.05,0,.08,.265),n(Qe,.4,.27,.04,.015,0,.212,.399),r(o,.25,.16,.012,0,.225,.426);for(let l=0;l<5;l++)r(qt,.29,.014,.012,0,-.055-l*.026,.401);for(const l of[-1,1]){t(ft,.146,.155,.16,l*.29,.24,0),i(ft,.115,[.31*l,.23,0],[.457*l,-.06,-.08]),i(lc,.119,[.34*l,.17,-.017],[.36*l,.13,-.028]),t(Qe,.111,.108,.11,.46*l,-.06,-.08),i(ft,.104,[.46*l,-.06,-.08],[.59*l,-.15,-.305]),t(ft,.09,.092,.145,l*.6,-.16,-.34),n(ft,.24,.46,.25,.096,.148*l,-.336,0,0,0,l*.12),t(Qe,.116,.12,.12,l*.18,-.534,.025),n(ft,.212,.37,.21,.067,.2*l,-.67,.135,-.55,0,l*.1),e(lc,.11,.045,l*.2,-.71,.16,-.55),n(ft,.216,.19,.34,.045,l*.22,-.85,.17,-.5),n(qt,.22,.05,.35,.015,l*.22,-.94,.202,-.5),e(Qe,.077,.53,.302*l,.04,.25),e(qt,.085,.125,.302*l,-.187,.25),e(a,.089,.03,.302*l,-.237,.25),r(a,.048,.022,.03,.173*l,-.164,.405);for(let c=0;c<5;c++)e(12830407,.125,.018,l*.149,-.32-c*.035,0)}return s()}function C_(n){const{put:e,box:t,cyl:i,rod:r,end:s}=oi(),a=11765828,o=2435129;for(let v=0;v<24;v++){const g=v*Math.PI/12,x=Math.cos(g),M=Math.sin(g),b=T=>[T*x,.82+.523*T*T*.205-.852*T*M,.852*T*T*.205+.523*T*M];r(Qe,.009,b(.16),b(.9)),r(Qe,.009,b(.9),b(1.84)),v%6===3&&r(Qe,.025,b(1.8),[0,1.69,1.53]),t(v%3?a:o,.216,.39,.076,.93*x,.038,.93*M,0,Lt-g);for(let T=0;T<3;T++)t(Qe,.17,.015,.02,.975*x,.22-T*.06,.975*M,0,Lt-g);i(Qe,.006,.01,.224*x,.05+.224*M,1.119,Lt)}e(new un(1.84,.026,8,88),Qe,0,1.183,.592,1.02-Lt);for(let v=0;v<4;v++)i(v%2?Un:o,.094-v*.01,.085,0,1.747+v*.046,1.624+v*.073,1.02);for(let v of[-1,1]){for(let g=0;g<3;g++){const x=(M,b)=>[v*(.83+M*.21),.19*Math.sin(b*2.094),.19*Math.cos(b*2.094)];for(let M=0;M<11;M++)r(Qe,.012,x(M,g),x(M+1,g)),r(a,.011,x(M,g),x(M+1,g+1));t(o,.24,.23,.31,v*3.54,.27-g*.195,.24),i(Qe,.09,.17,v*3.54,.27-g*.195,.45,Lt),i(397353,.073,.018,v*3.54,.27-g*.195,.54,Lt)}for(let g=0;g<9;g++)t(g%2?Qe:a,.14,.022,.012,v*.345,-.155+g*.048,1.077);for(let g=0;g<4;g++)r(g%2?Qe:Un,.007,[v*.46,.19-g*.027,1.02],[v*.675,-.26,.78])}for(let v=0;v<3;v++){const g=-2.98-v*.49;i(o,.189,.46,g,0,0,0,0,Lt),i(lr(5380104),.193,.12,g,0,0,0,0,Lt);for(let x=0;x<10;x++)t(Qe,.442,.025,.55,g,0,0,x*.314)}for(let v=0;v<32;v++){const g=(x,M)=>[-.7-x*.262,.23+x*.127+M*.074,-x*.0625];r(Qe,.009,g(v,1),g(v+1,1)),r(Qe,.007,g(v,v%2),g(v+1,1-v%2))}const l=[];for(let v=0;v<24;v++)l.push(new Re(v*.08,(v*.08)**2*.205));e(new fo(l,72),new Bt({color:ft,roughness:.58,metalness:.14,side:rn}),0,.82,0,1.02),i(qt,.92,.67,0,.05,0),i(Un,.96,.12,0,.36,0),i(Un,.96,.08,0,-.28,0),t(qt,.93,.55,.52,0,.04,.805);const c=new Bt({color:14198856,metalness:.84,roughness:.24});i(c,.236,.072,0,.05,1.08,Lt),e(new un(.226,.014,10,64),c,0,.05,1.116);for(let v=0;v<16;v++){const g=v*Math.PI/8;i(Qe,.0065,.018,.227*Math.cos(g),.05+.227*Math.sin(g),1.124,Lt)}const u=new ca(.214,72),h=u.attributes.uv;for(let v=0;v<h.count;v++)h.setXY(v,.238+(h.getX(v)-.5)*.456,.51+(h.getY(v)-.5)*.807);const m={value:0},f=new En({uniforms:{pic:{value:n},time:m},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv,vLocal;
      varying vec3 vNorm,vEye;
      void main(){
        vUv=uv;
        vLocal=position.xy/.214;
        vec4 w=modelMatrix*vec4(position,1.);
        vNorm=normalize(mat3(modelMatrix)*normal);
        vEye=cameraPosition-w.xyz;
        gl_Position=projectionMatrix*viewMatrix*w;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D pic;
      uniform float time;
      varying vec2 vUv,vLocal;
      varying vec3 vNorm,vEye;
      void main(){
        vec3 base=texture2D(pic,vUv).rgb;
        vec3 n=normalize(vNorm),e=normalize(vEye);
        float r=length(vLocal);
        float a=atan(vLocal.y,vLocal.x);
        // Subtle anisotropic brushed-gold sheen & concentric micro-grooves
        vec3 light=normalize(vec3(-.55,.62,.56));
        vec3 h=normalize(light+e);
        float aniso=pow(abs(sin(a*2.+.65+e.x*1.8-e.y*1.2)),5.);
        float spec=pow(max(0.,dot(n,h)),28.)*(.38+.62*aniso);
        float groove=.96+.04*sin(r*210.);
        float rim=pow(1.-max(0.,dot(n,e)),3.);
        vec3 col=base*groove*(.96+.16*dot(n,light))+vec3(1.,.86,.48)*(spec*.48+rim*.16);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
        #include <logdepthbuf_fragment>
      }`});e(u,f,0,.05,1.119);for(let v of[-1,1]){r(ft,.032,[v*1.4,1.13,.54],[0,1.69,1.53]),r(Qe,.016,[v*.53,-.19,0],[v*4,-3.55,.5]);for(let g=0;g<3;g++)r(Qe,.018,[v*.8,.21*Math.cos(g*2),.19*Math.sin(g*2)],[v*3.14,0,0]);for(let g=0;g<12;g++)r(Qe,.013,[v*(.92+.18*g),-.13,0],[v*(1.13+.18*g),.13,0])}i(Un,.115,.26,0,1.69,1.53,1.02);for(let v=0;v<15;v++)i(qt,.21,.079,-2.73-.098*v,0,0,0,0,Lt);for(let v=0;v<3;v++)t(Un,.31,.25,.56,2.82+v*.32,0,0);r(Qe,.025,[-.7,.23,0],[-9.1,4.3,-2]);const _=s(),S=new Pt({color:8189439,transparent:!0,opacity:0,blending:ur,depthWrite:!1,side:rn}),d=new Mt(new Wi(.22,.28,48),S);d.position.set(0,1.78,1.68),d.rotation.x=1.02-Lt,_.add(d);const p=new Mt(new Tt(.032,12,8),lr(7927295));return p.position.set(0,1.84,1.76),_.add(p),_.userData.pingAt=-1/0,_.userData.tick=v=>{m.value=v,p.scale.setScalar(.8+.35*Math.sin(v*3.2));const g=v-_.userData.pingAt;if(d.visible=g>=0&&g<2.4,d.visible){const x=g/2.4;d.scale.setScalar(1+x*14),d.position.set(0,1.78+x*1.8,1.68+x*2.8),S.opacity=(1-x)*(1-x)*.85}},_}function P_(){const{box:n,pad:e,cyl:t,ball:i,end:r}=oi(),s=lr(5369087);e(ft,.46,.54,.31,.1,0,-.455,.1),e(Qe,.43,.58,.24,.046,0,-.45,.31);for(const Z of[-1,1])t(ft,.079,.49,.236*Z,-.47,.32),t(qt,.06,.062,.236*Z,-.742,.32);e(qt,.39,.2,.145,.04,0,-.36,-.075),e(Qe,.36,.165,.135,.023,0,-.36,-.097),e(qt,.228,.15,.092,.019,0,-.335,-.14);for(let Z=0;Z<6;Z++)n(s,.021,.006,.034,(Z-2.5)*.031,-.257,-.15);for(const Z of[-1,1])t(qt,.029,.038,Z*.154,-.275,-.118),t(s,.025,.012,Z*.154,-.252,-.118),i(ft,.115,.12,.12,Z*.235,-.275,.049);const a=r(),o=oi();for(const Z of[-1,1]){const{rod:te,cyl:N,ball:ne,pad:j,box:J}=o;te(ft,.105,[Z*.111,-.625,.06],[Z*.174,-1.014,-.163]);for(let ve=0;ve<6;ve++)N(ve===4?lc:Qe,.109,.015,Z*(.14+ve*.005),-.82-ve*.03,-.045-ve*.016,.52);ne(qt,.1,.123,.118,Z*.175,-1.022,-.17),j(ft,.215,.17,.162,.047,Z*.174,-1.02,-.222,.24),te(ft,.097,[Z*.176,-1.06,-.163],[Z*.21,-1.38,-.46]),N(lc,.1,.044,Z*.202,-1.31,-.399,.74),j(ft,.218,.204,.348,.063,Z*.216,-1.445,-.525,.34),j(qt,.227,.057,.354,.018,Z*.216,-1.547,-.542,.34);for(let ve=0;ve<4;ve++)J(Qe,.14,.014,.014,Z*.216,-1.324-ve*.008,-.54-ve*.023)}const l=o.end();l.position.set(0,-.625,.06);for(const Z of l.children)Z.position.sub(l.position);a.add(l);const c=new bt(1,1,1,16),u=new dr(c,new Bt({roughness:.7}),12);u.frustumCulled=!1,u.instanceMatrix.setUsage(fr);const h=new dr(new Tt(1,16,12),u.material,4);h.frustumCulled=!1,h.instanceMatrix.setUsage(fr),a.add(u,h);const m=[-1,1].map(Z=>{const{pad:te,ball:N,end:ne}=oi();te(ft,.104,.083,.12,.037,0,0,0),te(qt,.082,.013,.064,.006,0,.043,0);for(let J=0;J<4;J++)N(ft,.014,.028,.052,.023*(J-1.5),-.006,-.078+.007*Math.abs(J-1.5));N(ft,.026,.026,.047,-Z*.05,-.01,-.024,.2,Z*.5);const j=ne();return a.add(j),j}),f=new Gt,_=new nt,S=$(0,1),d=$(),p=$(),v=$(),g=$(),x=$();let M=0;function b(Z,te,N,ne){f.position.lerpVectors(Z,te,.5),f.quaternion.setFromUnitVectors(S,d.subVectors(te,Z).normalize()),f.scale.set(N,Z.distanceTo(te)+.012,N),f.updateMatrix(),u.setMatrixAt(M,f.matrix),u.setColorAt(M++,_.setHex(ne))}function T(Z,te,N,ne){f.position.copy(te),f.scale.setScalar(N),f.updateMatrix(),h.setMatrixAt(Z,f.matrix),h.setColorAt(Z,_.setHex(ne))}const C=$(),y=new zn,w=$(),E=$(),R=$(),D=$(),z=$(),L=[$(-.75,-1,.45).normalize(),$(.75,-1,.45).normalize()],O=new wn(0,0,0,"YXZ");let X=0,k=0,Q=0,oe=0;a.userData.pose=(Z,te,N,ne,j,J=0,ve)=>{j?a.quaternion.copy(j):a.quaternion.identity(),y.copy(a.quaternion).invert(),w.copy(te).applyQuaternion(y);const me=we.smoothstep(-w.y,.22,.96),Ee=ne&&ve;Ee&&E.copy(ve).applyQuaternion(y);const Y=Ee?E:w,xe=we.smoothstep(Math.hypot(Y.x,Y.z),.32,.62),U=Math.atan2(-Y.x,-Y.z),ke=Ee||!j?U:U*we.smoothstep(Math.abs(U),.23,1.36),Ce=1-Math.exp(-J*5),Fe=Math.atan2(Math.sin(ke-X),Math.cos(ke-X))*Ce;X+=(Ee?we.clamp(Fe,-2.4*J,2.4*J):Fe)*xe,k+=((Ee?-.48+.53*E.y:-.13*me)-k)*Ce,oe+=((Ee?0:me)-oe)*Ce,l.rotation.x=.51*oe,l.visible=w.y<-.18,Q+=((Ee?-.15*E.x*xe:0)-Q)*Ce,a.position.set(0,-.27,.062+.234*oe).applyAxisAngle(S,X).applyQuaternion(a.quaternion).add(Z),a.quaternion.multiply(y.setFromEuler(O.set(k,X,Q))),a.position.sub(C.set(0,-.27,.048).applyQuaternion(a.quaternion));for(const ye of a.children)ye.isMesh&&ye!==u&&ye!==h&&(ye.visible=w.y<-.18);a.updateMatrixWorld(!0),y.copy(a.quaternion).invert(),M=0;for(let ye=0;ye<2;ye++){const et=ye===0?-1:1,he=N?.children[ye];g.set(et*.235,-.27,.048),m[ye].visible=!he?.visible,he?.visible?(p.copy(he.userData.wrist),a.worldToLocal(he.localToWorld(p)),z.copy(he.userData.toward).transformDirection(he.matrixWorld).applyQuaternion(y)):(p.set((.42+.09*me)*et,-.61,-.29+.095*me),m[ye].rotation.set(-.18,et*.32,et*-.46),z.set(0,0,-1).applyQuaternion(m[ye].quaternion),m[ye].position.copy(p).addScaledVector(z,.045)),R.subVectors(p,g);const He=R.length();He<1e-5?R.set(0,0,-1):R.divideScalar(He),g.addScaledVector(R,.065*we.smoothstep(He,.49,.71));const pt=Math.max(1e-5,g.distanceTo(p)),Et=.33,I=Math.max(.3,Et-pt*.5),A=pt>Et+I?pt*Et/(Et+I):(Et**2-I**2+pt*pt)/(2*pt),q=Math.sqrt(Math.max(0,Et**2-A**2)),ie=L[ye];D.set(et*.89,-.97,.59).addScaledVector(z,-.65),D.addScaledVector(R,-D.dot(R)).normalize(),ie.lerp(D,1-Math.exp(-J*18)),ie.addScaledVector(R,-ie.dot(R)).normalize(),ie.lengthSq()<.01&&ie.crossVectors(R,Math.abs(R.y)<.9?S:d.set(0,0,1)).normalize(),v.copy(g).addScaledVector(R,A).addScaledVector(ie,q),b(g,v,.083,ft),b(g,x.lerpVectors(g,v,.3),.085,Qe),b(x.lerpVectors(g,v,.35),W.lerpVectors(g,v,.43),.086,665e4),T(ye*2,v,.085,Qe),b(v,p,.067,ft),b(x.lerpVectors(v,p,.76),W.lerpVectors(v,p,.94),.071,qt),b(x.lerpVectors(v,p,.8),W.lerpVectors(v,p,.85),.072,Qe),T(ye*2+1,p,.068,qt)}u.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0,u.instanceColor.version===0&&(u.instanceColor.needsUpdate=h.instanceColor.needsUpdate=!0)};const W=$();return a}function L_(n){const e=jt(2048,2048,i=>{function r(c,u,h,m,f){i.fillStyle=f,i.fillRect(c,u,h,m)}function s(c,u,h,m,f){i.fillStyle=f,i.font="bold "+m+"px system-ui",i.fillText(c,u,h)}function a(c,u,h,m){for(let f=0;f<m;f++){r(c,u+9*f,h,6,"#63717e"),r(c,u+9*f,h,2,"#2a3544");for(let _=32;_<h;_+=44)r(c+_,u+9*f,4,6,"#acb9bf")}}function o(c,u,h,m){r(c,u,h,m,"#71808c"),r(c+2,u+3,h-4,m-5,"#faf9f5");const f=i.createLinearGradient(0,u,0,u+m);for(const[_,S]of[[0,"#aebbc5"],[.05,"#f5f5ef"],[.88,"#dfe4e6"],[1,"#a9b5c2"]])f.addColorStop(_,S);r(c+4,u+6,h-8,m-9,f);for(const _ of[c+12,c+h-12])for(const S of[u+13,u+m-14])i.beginPath(),i.arc(_,S,4,0,Math.PI*2),i.fillStyle="#869298",i.fill(),r(_-2,S-1,5,2,"#40505b")}const l=["环境控制","热控系统","在轨维护","空间材料","生物培养","科学载荷","应急设备","通信系统","饮水装置","医监医保","食品储存","乘组用品"];for(let c=0;c<16;c++){if(i.save(),i.translate(c%4*512,Math.floor(c/4)*512),r(0,0,512,512,"#647684"),c<12){o(2,2,508,508);const u=c===6?"#c43d29":c>7?"#167d84":"#215b96";if(r(21,23,470,52,u),s("TH  "+(c+1).toString().padStart(2,"0")+"   /   "+l[c],31,60,28,"white"),c%3===0)for(let h=0;h<3;h++)o(19,88+h*121,306,115),a(45,114+h*121,110,6),r(188,133+h*121,85,20,"#536778"),r(192,136+h*121,77,9,"#aec4d3");else if(c%3===1){r(32,96,291,337,"#8a959e");for(let h=0;h<4;h++)for(let m=0;m<3;m++){const f=44+h*69,_=116+m*102;r(f,_,55,69,"#1e3043"),r(f+9,_+14,38,14,m===2?"#e6a13b":"#68ecc6"),s("K"+(m*4+h+1),f+9,_+55,18,"#dcecf6")}}else{o(19,91,306,346),r(55,130,214,172,"#f6f6ef"),s("操作规程",73,165,22,u);for(let h=0;h<8;h++)r(75,179+h*14,164-h%3*20,4,"#94a2ad");a(60,337,211,7)}o(337,91,154,348),a(359,122,106,9);for(let h=0;h<2;h++){const m=263+h*102;r(355,m,118,50,"#4a5a69"),r(363,m+8,102,16,"#adbabe"),s(h?"备用":"电源",396,m-8,17,"#314763")}for(let h=0;h<53;h++)r(346+h*2.4,456,h%3===0?3:1,25,"#354656");s("CSS  /  "+(c+21)+"B",31,485,18,"#536377")}else if(c<14){for(let u=0;u<3;u++){o(2+u*170,2,168,508);for(const h of[41,370])a(20+u*170,h,131,11);r(32+u*170,223,106,56,"#a0acb8"),r(44+u*170,234,82,23,"#4d5e6d"),r(44+u*170,247,82,16,"#dbe3e5")}if(c===13)for(let u=0;u<32;u++)r(0,u*16,512,7,"#72879d70")}else if(c===14){r(0,0,512,512,"#dddace");for(let u=0;u<512;u+=12)r(u,0,1,512,"#c9c6ba"),r(0,u,512,2,"#e9e6d8");r(74,105,364,306,"#f6f4ed"),r(82,113,348,290,"#2d5481"),r(88,121,336,273,"#f6f4ed"),s("天和   /   TIANHE",116,190,32,"#1e4774"),s("在轨物资",116,273,56,"#1e4774");for(let u=0;u<69;u++)r(118+u*4,300,u%3===0?5:2,60,"#26394d")}else{r(0,0,512,512,"#d1dae2");for(let u=0;u<6;u++)for(let h=0;h<14;h++){const m=h*36+5,f=u*79+24;r(m,f,32,66,"#1d2c3a"),r(m+2,f+2,28,56,"#455361"),s(String.fromCharCode(65+(u*14+h)%26),m+7,f+36,18,"white")}}i.restore()}}),t=new Pt({map:e});return(i,r,s,...a)=>{const o=new sn(r,s),l=o.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,(i%4+.008+.984*l.getX(c))/4,(3-Math.floor(i/4)+.008+.984*l.getY(c))/4);n(o,t,...a)}}function D_(){const{box:n,put:e,rod:t,cyl:i,pad:r,end:s}=oi(),a=2118806,o=lr(14875391),l=lr(3931608),c=new Pt({map:jt(512,320,g=>{g.fillStyle="#062241",g.fillRect(0,0,512,320),g.fillStyle="#1484c1",g.fillRect(0,0,512,52),g.fillStyle="white",g.font="bold 27px sans-serif",g.fillText("天和  /  TIANGONG    ·    01",18,36);for(let x=0;x<6;x++){g.fillStyle=x%2?"#17456a":"#123657",g.fillRect(10,66+40*x,490,36),g.fillStyle="#62ffe3",g.font="23px monospace",g.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][x],24,92+40*x);for(let M=0;M<60;M++)g.fillRect(251+3.8*M,82+40*x+9*Math.sin(.26*M+x),3,3)}})}),u=new Pt({map:jt(512,100,g=>{g.fillStyle="#132d54",g.fillRect(0,0,512,100),nf(g,15,12,110),g.fillStyle="white",g.font="bold 42px sans-serif",g.fillText("天和   TIANHE",160,65)})}),h=L_(e),m=14840878,f=5990523,_=14210503,S=new Pt({map:jt(768,480,g=>{g.fillStyle="#092438",g.fillRect(0,0,768,480),g.fillStyle="#17799e",g.fillRect(0,0,768,60),g.font="bold 30px sans-serif",g.fillStyle="#fff",g.fillText("轨道跟踪     /     TIANHE     +  410 km",26,42);for(let x=0;x<23;x++)for(let M=0;M<11;M++)g.fillStyle="#16526c",g.fillRect(22+32*x,80+32*M,30,30);for(let x=0;x<720;x++){const M=240-126*Math.sin(x*.012);g.fillStyle="#ffca60",g.fillRect(22+x,M,4,5),g.fillStyle="#7bdcd0",g.fillRect(22+x,240-126*Math.sin(x*.012+1.7),3,4)}g.fillStyle="white",g.fillRect(367,337,19,19),g.fillText("遥测正常        7.67 km/s       41.5°",26,460)})}),d=(g,x,...M)=>e(new pr(new zr(M.map(b=>$(...b))),22,x,6,!1),g,0,0,0);for(const g of[-1,1]){n(f,.08,3.28,18,g*1.74,0,-3),n(f,3.46,.08,18,0,g*1.61,-3);for(const x of[-1,1]){n(Qe,.52,.54,18,g*1.49,x*1.37,-3,0,0,Math.PI/4);for(let M=0;M<3;M++){const b=g*(1.19+M*.064),T=x*(1.14-M*.054);t([a,ft,f][M],.023,[b,T,6],[b,T,-12])}}for(let x=0;x<10;x++){const M=5-x*1.69,b=x<2?0:x<5?1:2,T=x===1&&g===1||x===3&&g>0||x===6&&g<0||x===9,C=g<0?x===2||x===8:x===4||x===6;for(let y=0;y<3;y++){const w=(y-1)*.76;for(let E=0;E<2;E++){const R=M+(E-.5)*.807;n(ft,.14,.738,.795,g*1.59,w,R),h(4*b+(x+y+2*E+(g===1?1:0))%4,.783,.722,g*1.517,w,R,0,-g*Lt);for(const D of[-1,1])n(Qe,.084,.037,.035,g*1.476,w+D*.095,R+.29);n(a,.04,.224,.04,g*1.424,w,R+.29)}if(y===1){n(Qe,.11,.235,.38,g*1.462,w+.095,M-.4),n(qt,.04,.2,.34,g*1.392,w+.095,M-.4);for(let E=0;E<4;E++)n(E===3?l:m,.033,.029,.043,g*1.363,w+.155,M-.5+E*.068),i(Qe,.02,.04,g*1.355,w+.058,M-.5+E*.068,0,0,Lt)}}n(13095897,2.16,.07,1.61,0,g*1.535,M),h(g>0?12:13,2.14,1.626,0,g*1.496,M,g*Lt);for(const y of[-1,1]){n(y>0?o:a,.158,.06,1.59,g*1.07,y*1.394,M,0,0,-g*y*.6),n(ft,.115,.1,.065,g*1.19,y*1.15,M-.58),t(a,.023,[g*.88,y*1.356,M-.5],[g*.88,y*1.356,M+.5]);for(const w of[-1,1])t(Qe,.025,[g*.88,y*1.355,M+w*.49],[g*.88,y*1.5,M+w*.49])}if(T)for(let y=0;y<(x===3?2:1);y++){const w=-.78+y*.625;r(_,.39,.6,.8,.055,g*1.298,w,M),h(14,.63,.44,g*1.1,w,M,0,-g*Lt),h(14,.304,.38,g*1.3,w,M+.401);for(const E of[-1,1])n(ft,.42,.61,.055,g*1.298,w,M+.265*E);n(a,.032,.08,.38,g*1.081,w+.22,M)}if(g<0&&x===3){r(ft,.415,.77,1.18,.044,-1.303,-.23,M),n(1520715,.061,.56,1.03,-1.091,-.21,M),n(o,.23,.034,1.03,-1.015,.065,M);for(const y of[-1,1])n(Qe,.25,.61,.033,-1.01,-.216,M+y*.517);for(let y=0;y<5;y++){const w=M+(y-2)*.187;i(a,.079,.115,-.976,-.419,w);for(let E=0;E<4;E++){const R=E*1.571+y,D=[-.977+Math.cos(R)*.05,-.175+.067*Math.sin(y*3+E),w+.07*Math.sin(R)];t(7316295,.007,[-.976,-.36,w],D),e(new Tt(1,8,5).scale(.055,.014,.033),E%2?9357407:5746025,...D,0,R,.53)}}n(ft,.258,.063,1.08,-1.01,-.51,M),n(a,.026,.039,1.07,-.884,-.356,M)}if(C){const y=-g*.83;n(qt,.62,.423,.046,g*1.192,.102,M,0,y),e(new sn(.58,.373),g>0?S:c,g*1.173,.105,M+.019,0,y),n(Qe,.61,.034,.362,g*1.051,-.124,M+.13,0,y),h(15,.551,.22,g*1.042,-.104,M+.131,-Lt,y),d(qt,.012,[g*1.29,-.12,M+.2],[g*1.305,-.38,M+.42],[g*1.22,-.48,M+.21],[g*1.397,.06,M-.42])}if(x%3!==0)for(let y=0;y<3;y++)d([f,ft,m][y],.014,[g*1.32,1.07,M+.805],[g*(1.21+y*.05),.89-y*.08,M+.29],[g*(1.22+y*.06),.72-y*.084,M-.17],[g*1.45,.906-y*.074,M-.58]);if(x===2&&g>0||x===7&&g<0){r(ft,.19,.63,.88,.028,g*1.395,.2,M);for(let y=0;y<3;y++){const w=M+.235*(y-1);i(f,.085,.17,g*1.276,.26,w,0,0,Lt),i([a,m,Qe][y],.078,.1,g*1.181,.26,w,0,0,Lt),d(y===1?a:_,.033,[g*1.13,.26,w],[g*1.03,.18,w],[g*1.07,-.33-y*.07,w-.18],[g*1.43,-.57,w-.22])}}if(x===7&&g<0){r(6390955,.31,1.72,1.27,.117,-1.316,-.104,M),r(ft,.18,.38,.79,.08,-1.17,.467,M);for(let y=0;y<7;y++)r(12964315,.18,.149,.83,.045,-1.15,.169-y*.157,M);for(const y of[-1,1])n(a,.04,1.3,.062,-1.042,-.246,M+y*.313),n(m,.039,.095,.113,-1.02,-.15,M+y*.313)}if(x===4&&g<0||x===7&&g>0){r(ft,.55,.063,.98,.019,g*1.236,-.36,M);for(let y=0;y<4;y++){const w=M+(y-1.5)*.207;i(Qe,.074,.24,g*1.21,-.2,w),i(y%2?a:m,.078,.039,g*1.21,-.065,w),i(ft,.075,.097,g*1.21,-.195,w)}t(a,.015,[g*1.103,-.17,M-.46],[g*1.103,-.17,M+.46])}}}for(const g of[5.68,-3.2,-11.6]){for(const x of[-1,1])n(ft,.64,3.2,.18,x*1.41,0,g),n(ft,2.42,.57,.18,0,x*1.37,g);for(let x=0;x<4;x++)e(new un(1.05+x*.075,.061,8,56),[a,ft,Qe,ft][x],0,0,g);for(let x=0;x<24;x++){const M=x*Math.PI/12,b=Math.cos(M),T=Math.sin(M);i(f,.035,.17,1.136*b,1.136*T,g+.063,Lt),i(ft,.019,.025,1.136*b,1.136*T,g+.154,Lt),x%3===1&&(n(Qe,.095,.139,.151,1.024*b,1.024*T,g+.071,0,0,M),n(m,.058,.109,.074,1.017*b,1.017*T,g+.175,0,0,M))}for(const x of[-1,1]){e(new un(.932,.028,6,19,.66),a,0,0,g+.216,0,0,x===1?-.33:Math.PI-.33);for(const M of[-.297,.297])t(Qe,.022,[.89*x,M,g+.216],[1.06*x,M,g+.08]);for(let M=0;M<3;M++)n(M===2?l:o,.065,.09,.04,x*(1.07+M*.093),.74,g+.11)}e(new sn(1.13,.219),u,0,1.285,g+.16)}i(Qe,1.7,.08,0,0,-11.81,Lt),i(a,.7,.09,0,0,-11.7,Lt),i(qt,.6,.1,0,0,-11.64,Lt),e(new sn(.78,.48),S,0,0,-11.565);for(let g=0;g<2;g++){const x=g?-5.61:.54;for(const M of[-1,1]){const b=M*.24;n(f,.32,.078,.52,b,-1.442,x),d(a,.034,[b-.13,-1.4,x],[b-.12,-1.27,x],[b+.12,-1.27,x],[b+.13,-1.4,x])}}const p=s(),v=new Mt(new Tt(.014,8,6),l);return p.add(v),p.userData.tick=g=>{const x=g*.052%1*720;v.position.set((x-362)*.78/768,.126*Math.sin(x*.012),-11.549)},p}function I_(n,e){const t=new wt,{put:i,ball:r,end:s}=oi(),a=new Bt({color:14477554,roughness:.14,metalness:.88,side:rn}),o=new Bt({color:[792356,1316648,1120806][e],metalness:.78,roughness:.18,side:rn}),l=new Bt({color:9413560,metalness:.72,roughness:.28}),c=new Bt({color:14203260,metalness:.82,roughness:.22}),u=new Pt({color:n}),h=new Pt({color:n,transparent:!0,opacity:.48,blending:ur,depthWrite:!1});function m(E,R,D,z){const L=new zr(D.map(Z=>$(...Z))),O=4*(z.length-1),X=new pr(L,O,1,10,!1),k=X.attributes.position,Q=X.attributes.normal,oe=$(),W=$();for(let Z=0;Z<=O;Z++){L.getPointAt(Z/O,oe);const te=Math.min(z.length-2,Math.floor(Z/4)),N=we.lerp(z[te],z[te+1],Z/4-te);for(let ne=Z*11;ne<Z*11+11;ne++)W.fromBufferAttribute(Q,ne).multiplyScalar(N).add(oe),k.setXYZ(ne,W.x,W.y,W.z)}X.computeVertexNormals(),E.put(X,R,0,0,0)}const f={put:i},_=oi();function S(E,R,D=1,z=.76){i(new fo(E.map(([L,O])=>new Re(L,O)),40).scale(D,1,z),R,0,0,0)}S([[.002,.04],[.028,.075],[.062,.16],[.054,.29],[.046,.39],[.078,.46],[.056,.495],[.024,.515]],o),S([[.034,.475],[.095,.46],[.106,.488],[.066,.525],[.036,.548],[.022,.56]],a,1.06,.78);for(const E of[-1,1]){for(const[O,X,k]of[[.14,a,.0032],[.36,c,.0022],[.62,l,.0028]]){const Q=[.08,.18,.31,.42,.49].map(oe=>{const W=.038+.048*Math.sin((oe-.04)*5.1),Z=.18+O*1.15;return[E*W*Math.sin(Z),oe,W*.78*Math.cos(Z)]});m(f,X,Q,[5e-4,k,k,8e-4])}const R=[.12,.22,.33,.43,.48].map(O=>{const X=.041+.047*Math.sin((O-.04)*5.1);return[E*X*.38,O,X*.79]});m(f,u,R,[3e-4,.0018,.0022,.0012,4e-4]);const D=[E*.098,.462,-.005],z=[E*.136,.332,.038],L=[E*.076,.368,.168];m(f,o,[D,[E*.126,.398,.014],z],[.015,.019,.015,.011]),r(c,.013,.013,.013,...z),m(_,a,[z,[E*.118,.344,.106],L],[.011,.015,.013,.009,.008]),m(_,u,[[E*.142,.344,.052],[E*.122,.356,.108],[E*.084,.376,.162]],[3e-4,.0015,4e-4]),_.ball(c,.011,.01,.008,...L,0,-E*.45);for(const O of[-1,0,1]){const X=O===-1,k=.064+.014*O,Q=.182+.006*O,oe=[[E*k,.368,Q-.008],[E*(k-.005),.374,Q+.009],[E*(k-.012+.005*O),X?.39:.381,Q+.026],[E*(k-.021+.007*O),X?.398:.395-.005*O,Q+(X?.032:.046-.005*O*O)]];m(_,o,oe,[.0038,.0042,.003,.0016]),m(_,a,oe.slice(0,3),[.0042,.0048,.0034]),_.ball(u,.0028,.0032,.0028,...oe[3])}}i(new no(.016,0),u,0,.432,.064),i(new un(.032,.0018,6,32),c,0,.432,.061);const d=[];for(let E=0;E<2;E++){const R=new Mt(new un(.052+E*.028,.0022,6,48),E?h:u);R.rotation.x=Math.PI/2,R.position.y=.026-E*.016,t.add(R),d.push(R)}const p=_.end(),v=new wt;v.position.set(0,.332,.038),p.position.copy(v.position).negate(),v.add(p),t.add(v);const g=new wt;g.position.set(0,.415,.225).sub(v.position);const x=new Mt(new no(.017,0),u),M=new Mt(new un(.034,.0016,6,36),c),b=new Mt(new un(.044,.0013,6,36),h);b.rotation.x=Math.PI/2.4,g.add(x,M,b),v.add(g),t.add(s());const T=oi();T.ball(a,.051,.086,.058,0,.012,0),T.ball(o,.044,.068,.038,0,.008,.031);for(const E of[-1,1])for(let R=0;R<3;R++){const D=[.006,.016,.027,.036].map((z,L)=>{const O=.014+.005*L-.011*R;return[E*z,O,.032+.038*Math.sqrt(Math.max(.02,1-(z/.046)**2-((O-.008)/.068)**2))]});m(T,u,D,[3e-4,R===0?.0024:.0012,8e-4,2e-4])}T.ball(c,.004,.028,.006,0,.066,.042),T.ball(u,.0022,.018,.004,0,.065,.047);const C=new Mt(new un(.082,.0022,6,48),c);C.position.set(0,.032,-.024),C.rotation.x=.32;const y=T.end();y.add(C),y.position.y=.575,t.add(y);const w=new nt(n);return t.userData.animate=(E,R)=>{const D=E*.78+e*2.1;t.position.y=-.46+.018*Math.sin(D)+.065*R,v.rotation.x=-.08*Math.sin(D)-.44*R,x.rotation.set(D*1.3,D*2.1,0),M.rotation.set(D*1.6,D*.9,0),b.rotation.set(-D*1.1,D*1.8,0),g.position.y=.083+.012*Math.sin(D*2)+.03*R,g.scale.setScalar(1+.45*R),y.rotation.set(.12-.48*R+.02*Math.sin(D),.09*Math.sin(D*.45),0),C.rotation.z=E*.35+e;for(let z=0;z<d.length;z++)d[z].scale.setScalar(1+.08*Math.sin(D*2+z)+.25*R);u.color.copy(w).multiplyScalar(.85+.18*Math.sin(D*1.5)+R*1.1)},t}const U_=["猜想一 · 无限延伸　穿过星系织成的网，更远处也许还有同样的星空。","猜想二 · 有限无边　想象沿球面前进，不遇到墙，也能绕回原处。","猜想三 · 周期空间　如果相对的面相连，远方也许是同一星系的多重影像。"];let Ba;function Am(){Ba||(Ba=new Image,Ba.src="./maps/pale-blue-dot.jpg")}function N_(n,e){const t=new wt;n.add(t);const i=$();let r=0,s;if(e==="pale"){Am();const o=jt(1584,1568,()=>{}),l=new Mt(new sn(10.1,10),new Pt({map:o}));t.add(l),l.position.set(0,.64,-11);const c=new Mt(new Wi(.13,.142,64),new Pt({transparent:!0,color:16768926}));c.position.set(.95,.44,-10.97),t.add(c);const u=jt(1024,92,f=>{f.fillStyle="white",f.font="500 31px system-ui",f.textAlign="center",f.fillText("VOYAGER 1    /    1990.02.14     ·     NASA / JPL-Caltech",512,60)}),h=new Mt(new sn(6.9,.62),new Pt({map:u,transparent:!0}));h.position.set(0,4.49,-10.98),t.add(h);let m=!1;s=f=>{!m&&Ba.naturalWidth&&(o.image.getContext("2d").drawImage(Ba,0,0,1584,1568),o.needsUpdate=!0,m=!0),c.visible=m&&f<9,c.material.opacity=Math.min(1,Math.max(0,(f-1)*.8),Math.max(0,9-f)),c.scale.setScalar(1+2.2*Math.exp(-f*.85)),t.scale.setScalar(.99)}}else{let u=function(y,w,E,R){const D=new At;D.setAttribute("position",new st(y,3)),D.setAttribute("color",new st(w,3));const z=new ea(D,new hs({map:c,size:E,vertexColors:!0,blending:ur,transparent:!0,depthWrite:!1}));return z.frustumCulled=!1,z.material.onBeforeCompile=L=>{L.uniforms.travel={value:i},L.uniforms.period={value:R},L.uniforms.center={value:z.position},L.vertexShader=`uniform vec3 travel,period,center;
`+L.vertexShader.replace("#include <begin_vertex>",`
            mat3 spin=mat3(modelMatrix);
            vec3 delta=mod(spin*position+center-travel+.5*period,period)-.5*period;
            vec3 transformed=transpose(spin)*(delta-center);
            vec3 edge=abs(delta)/period;
            vColor*=1.-smoothstep(.37,.499,max(edge.x,max(edge.y,edge.z)));
          `).replace("#include <logdepthbuf_vertex>",`
            gl_PointSize=min(gl_PointSize,92.);
            #include <logdepthbuf_vertex>
          `)},t.add(z),z};var a=u;let o=3432;const l=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,c=jt(64,64,y=>{const w=y.createRadialGradient(32,32,0,32,32,32);for(const[E,R]of[[0,1],[.09,.91],[.2,.4],[.45,.1],[1,0]])w.addColorStop(E,"rgba(255,255,255,"+R+")");y.fillStyle=w,y.fillRect(0,0,64,64)}),h=[],m=[],f=[],_=[],S=Array.from({length:382},()=>$(l()-.5,l()-.5,l()-.5).multiplyScalar(110)).filter(y=>y.length()<55);S.push($(0,1,-31),$(-9,5,-38),$(7,-5,-40),$(12,9,-45),$(-6,-8,-25));for(const y of S){const w=S.slice().sort((E,R)=>E.distanceToSquared(y)-R.distanceToSquared(y));for(const E of w.slice(1,5)){const R=l();for(let D=0;D<54;D++){const z=l(),L=.12+l()**3*2.7,O=y.clone().lerp(E,z);O.y+=Math.sin(Math.PI*z)*.087*y.distanceTo(E),O.addScaledVector($(l()-.5,l()-.5,l()-.5),L),h.push(...O),m.push(.25+.57*R,.35+.21*R,1-.46*R)}}f.push(...y),_.push(1,.55,.18)}const d=u(h,m,.43,$(110,110,110)),p=u(f,_,3.3,$(110,110,110)),v=[],g=[],x=[],M=[];for(let y=0;y<34e3;y++){const w=y%24,E=l()*Math.PI*2,R=$(Math.cos(E),Math.sin(E),0).multiplyScalar(8+l()**5*.42);R.applyAxisAngle($(0,1,0),w*Math.PI/24).applyAxisAngle($(0,0,1),.49),v.push(...R),g.push(.21+.72*Math.abs(Math.cos(E)),.78,.99)}const b=u(v,g,.126,$(78,78,78)),T=Array.from({length:850},(y,w)=>{const E=l()**1.55*2.2,R=E*3.2+w%2*Math.PI+l()*.53;return $(E*Math.cos(R),E*Math.sin(R),.14*(l()-.5)).applyAxisAngle($(1,0,0),.93)});for(let y=-2;y<=2;y++)for(let w=-1;w<=1;w++)for(let E=-2;E<=1;E++)for(const R of T){x.push(R.x+y*8,R.y+w*6,R.z+E*9);const D=R.length()*.45;M.push(1-.65*D,.64,.34+.66*D)}const C=u(x,M,.16,$(40,18,36));s=y=>{const w=y%34,E=we.smoothstep(w,11,13)*(1-we.smoothstep(w,21,23)),R=we.smoothstep(w,21,23)*(1-we.smoothstep(w,32,34));for(const D of[d,p])D.position.z=6+Math.sin(y*.1)*9,D.rotation.y=y*.026,D.material.opacity=.19+.81*(1-E-R);b.visible=E>0,b.material.opacity=E,b.position.set(0,.9,-23),b.rotation.set(.14+y*.06,y*.19,y*.04),C.visible=R>0,C.material.opacity=R,C.position.set(0,0,-8+(w-21)*.83),C.rotation.z=.32}}return{mode:e,fly(o,l,c){const u=Math.min(1,o.length())*we.clamp(4*c,.24,31);return u&&i.addScaledVector(o,u*l/o.length()),u/1e3},update(o){r+=o,s(r);const l=r%34;return l<4?-1:l<12?0:l<22?1:2},dispose(){t.removeFromParent(),t.traverse(o=>{o.geometry?.dispose(),o.material?.map?.dispose(),o.material?.dispose()})}}}function F_(){const n=new AudioContext,e=n.createGain(),t=n.createGain(),i=n.createDelay(2),r=n.createGain(),s=n.createBiquadFilter();t.gain.value=0,t.connect(n.destination),e.connect(t),i.delayTime.value=.63,s.frequency.value=1850,r.gain.value=.36,e.connect(i).connect(s).connect(r),r.connect(t),r.connect(i);function a(x,M,b,T,C,y="sine",w=x){const E=n.createOscillator(),R=n.createGain();E.type=y,E.frequency.setValueAtTime(x,M),E.frequency.exponentialRampToValueAtTime(w,M+T),R.gain.setValueAtTime(1e-5,M),R.gain.exponentialRampToValueAtTime(C,M+b),R.gain.exponentialRampToValueAtTime(1e-5,M+T),E.connect(R).connect(e),E.start(M),E.stop(M+T+.1)}const o=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],l=x=>110*2**(x/12);let c=0,u=0;function h(){if(!(n.state!=="running"||document.hidden))for(u<n.currentTime&&(u=n.currentTime+.03);u<n.currentTime+1.8;){const x=o[c%4];for(const[M,b]of x.entries())for(const T of[.997,1.003])a(l(b)*T,u,1.9+M*.23,19,.051/(1+M*.63));for(let M=0;M<4;M++){const b=x[2+(M*2+c)%3]+(M===1?12:0),T=u+[.13,2.52,4.2,6.72][M];a(l(b),T,.085,6,.036),a(l(b)*2.005,T,.033,2.2,.008)}u+=8.4,c++}}const m=n.createBuffer(1,n.sampleRate*3,n.sampleRate),f=m.getChannelData(0);for(let x=0;x<f.length;x++)f[x]=Math.random()*2-1;const _=n.createBufferSource(),S=n.createBiquadFilter(),d=n.createGain();_.buffer=m,_.loop=!0,d.gain.value=0,_.connect(S).connect(d).connect(t),_.start();const p=n.createOscillator(),v=n.createGain();p.frequency.value=54.9,v.gain.value=0,p.connect(v).connect(t),p.start(),n.onstatechange=h,setInterval(h,750);let g=-1;return{enable(x){x&&(n.resume().then(h),h()),t.gain.setTargetAtTime(x?.85:0,n.currentTime,.09)},update(x,M){const b=n.currentTime;b-g<.06||(g=b,d.gain.setTargetAtTime(.54*x,b,.18),S.frequency.setTargetAtTime(135+x*1210,b,.2),v.gain.setTargetAtTime(M*.12,b,.32))},cue(x){const M=n.currentTime+.01;if(x==="launch"&&a(72,M,.14,2.35,.15,"sine",303),x==="click"&&a(660,M,.009,.24,.043,"sine",875),x==="touchdown"&&a(125,M,.023,.88,.16,"sine",40),x==="step"&&a(92,M,.012,.22,.065,"triangle",46),x==="unfold"&&(a(110,M,.45,4.8,.09,"sine",440),a(220.5,M+.35,.6,4.6,.055,"triangle",659),a(880,M+1.05,.25,3.4,.032,"sine",1318)),x==="ping")for(const[b,T]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])a(T,M+b,.013,.26,.094);if(x==="arrive")for(const[b,T]of[330,494,660].entries())a(T,M+b*.17,.058,2.3,.066)}}}function z_(n){const e=new wt,t=-9.6,i=1.2;e.position.set(t,n(t,i),i),e.rotation.y=.66;const r=(Y,xe=0,U=0)=>new sh({color:Y,emissive:xe,emissiveIntensity:U}),s=r(15922424,1912132,.18),a=r(15133682,1319478,.12),o=r(13186614,3344392,.16),l=r(3050649,799810,.28),c=r(16107611,5913608,.28),u=r(16768921,16755256,.55),h=r(16768968,2757644,.08),m=r(2040368),f=r(15333119,1849942,.22),_=r(6543052,1198666,.25),S=r(7358514,1707014,.1),d=r(3839076,798236,.2),p=r(16765517,9067016,.45),v=r(16777215,2437192,.22),g=r(16754616,3805210,.15),x=r(5208220,1057334,.15),M=r(12964575,1845304,.18);function b(Y,xe,U,ke=0,Ce=0,Fe=0,ye=0,et=0,he=0){const He=new Mt(xe,U);return He.position.set(ke,Ce,Fe),He.rotation.set(ye,et,he),He.castShadow=He.receiveShadow=!0,Y.add(He),He}b(e,new en(5.6,.34,4.2),a,0,.17,0),b(e,new en(4.8,.28,3.5),s,0,.48,0);for(let Y=0;Y<3;Y++)b(e,new en(1.7,.12,.36),s,0,.06+Y*.15,2.24-Y*.28);for(const Y of[-2.55,-1.55,1.55,2.55])b(e,new bt(.06,.07,.62,10),s,Y,.64,1.95);for(const Y of[-1,1])b(e,new en(1.1,.08,.08),s,Y*2.05,.86,1.95);b(e,new en(3.7,2.15,2.45),s,0,1.68,-.18),b(e,new sn(1.42,1.62),u,0,1.45,1.06);for(let Y=-2;Y<=2;Y++)b(e,new en(.045,1.62,.04),o,Y*.32,1.45,1.07);for(let Y=0;Y<4;Y++)b(e,new en(1.42,.045,.04),o,0,.85+Y*.42,1.07);for(const Y of[-1.95,-.98,.98,1.95])for(const xe of[-1.35,1.22])b(e,new bt(.11,.12,2.25,14),o,Y,1.72,xe),b(e,new bt(.16,.18,.12,14),c,Y,.66,xe);b(e,new Ui(3.75,1.15,4),l,0,3.26,-.06,0,Math.PI/4),b(e,new en(3.2,.82,2.05),s,0,3.56,-.06),b(e,new Ui(2.75,1.05,4),l,0,4.42,-.06,0,Math.PI/4),b(e,new Tt(.18,14,12),c,0,4.98,-.06),b(e,new Ui(.09,.36,12),c,0,5.24,-.06);for(const[Y,xe,U,ke]of[[2.55,2.85,2.55,1],[-2.55,2.85,2.55,1],[2.55,2.85,-2.65,1],[-2.55,2.85,-2.65,1]])b(e,new Tt(.12*ke,10,8),c,Y,xe,U);const T=jt(512,176,Y=>{Y.fillStyle="#1b3a4b",Y.fillRect(0,0,512,176),Y.strokeStyle="#f5c85b",Y.lineWidth=12,Y.strokeRect(10,10,492,156),Y.fillStyle="#ffe28a",Y.font='bold 92px "Songti SC","Noto Serif SC",serif',Y.textAlign="center",Y.textBaseline="middle",Y.fillText("廣 寒 宮",256,92)});b(e,new en(1.56,.54,.08),c,0,3.58,1.02),b(e,new sn(1.46,.46),new Pt({map:T}),0,3.58,1.07);const C=[];for(const Y of[-1,1]){const xe=new wt;xe.position.set(Y*1.58,2.58,1.45),b(xe,new bt(.015,.015,.26,6),c,0,-.12,0),b(xe,new Tt(.2,14,12),r(16730685,16739115,.75),0,-.36,0),b(xe,new bt(.09,.09,.06,10),c,0,-.18,0),b(xe,new bt(.08,.08,.06,10),c,0,-.54,0),e.add(xe),C.push(xe)}const y=new wt;y.position.set(-1.05,.62,1.62),y.rotation.y=.22,b(y,new Ui(.44,1.25,18),f,0,.62,0),b(y,new Ui(.34,.72,18),_,0,.92,0),b(y,new bt(.17,.22,.16,14),c,0,.86,0);const w=jt(256,256,Y=>{Y.fillStyle="#ffdfc8",Y.fillRect(0,0,256,256),Y.strokeStyle="#241c24",Y.lineWidth=6,Y.lineCap="round",Y.beginPath(),Y.arc(92,136,14,Math.PI*1.12,Math.PI*1.88),Y.stroke(),Y.beginPath(),Y.arc(164,136,14,Math.PI*1.12,Math.PI*1.88),Y.stroke(),Y.fillStyle="rgba(255,130,150,0.45)",Y.beginPath(),Y.ellipse(72,158,16,9,0,0,Math.PI*2),Y.fill(),Y.beginPath(),Y.ellipse(184,158,16,9,0,0,Math.PI*2),Y.fill(),Y.fillStyle="#e26678",Y.beginPath(),Y.arc(128,172,7,0,Math.PI),Y.fill()});b(y,new Tt(.26,18,16),new sh({map:w}),0,1.46,0,0,-Math.PI/2,0),b(y,new Tt(.27,16,14,0,Math.PI*2,0,Math.PI*.55),m,0,1.5,-.03,-.25,0,0);for(const Y of[-1,1])b(y,new Tt(.11,12,10),m,Y*.18,1.68,-.04);b(y,new bt(.014,.014,.42,6),c,0,1.72,-.04,0,0,1.35);for(const Y of[-1,1])b(y,new Ui(.14,.48,12),f,Y*.28,1.02,.1,.45,0,Y*.45);const E=new zr([new F(-.38,.75,.12),new F(-.52,1.25,-.18),new F(0,1.92,-.36),new F(.52,1.25,-.18),new F(.38,.75,.12)]),R=b(y,new pr(E,32,.042,8,!1),c);e.add(y);const D=new wt;D.position.set(-.18,.62,1.88),D.rotation.y=-.25,b(D,new bt(.21,.16,.34,14),r(8161945),0,.17,.36),b(D,new bt(.16,.16,.05,14),r(16769154,16761415,.55),0,.33,.36),b(D,new Tt(.24,16,14),v,0,.24,0),b(D,new Tt(.21,16,14),v,0,.56,.04),b(D,new Tt(.09,10,8),v,0,.18,-.22);for(const Y of[-1,1])b(D,new Xs(.052,.22,6,10),v,Y*.09,.84,.02,-.15,0,Y*-.18),b(D,new Xs(.026,.16,4,8),g,Y*.09,.84,.05,-.15,0,Y*-.18),b(D,new Tt(.032,8,8),r(14231096,6686736,.4),Y*.085,.59,.22);const z=new wt;z.position.set(0,.42,.22),b(z,new bt(.034,.042,.42,10),c,0,-.04,.12,.18);for(const Y of[-1,1])b(z,new Tt(.058,10,8),v,Y*.09,.02,.04);D.add(z),e.add(D);const L=new wt;L.position.set(3.55,0,.35);const O=new zr([new F(0,0,0),new F(-.18,1.1,.05),new F(.22,2.15,-.1),new F(.05,3.05,0)]);b(L,new pr(O,18,.26,10,!1),S);const X=[[0,3.25,0,1.25],[-1.05,2.75,.45,.92],[1.02,2.85,-.32,.95],[.35,3.75,.35,.86],[-.45,3.55,-.55,.82]];for(const[Y,xe,U,ke]of X){b(L,new Tt(ke,16,14),d,Y,xe,U);for(let Ce=0;Ce<9;Ce++){const Fe=Ce*2.399,ye=.25+Ce%3*.3;b(L,new Tt(.11,8,8),p,Y+Math.cos(Fe)*Math.cos(ye)*ke*.95,xe+Math.sin(ye)*ke*.92,U+Math.sin(Fe)*Math.cos(ye)*ke*.95)}}e.add(L);const k=36,Q=new Float32Array(k*3),oe=Array.from({length:k},(Y,xe)=>({a:xe*2.399,r:.4+xe*.37%1*1.6,y:xe/k*3.2,spd:.22+xe*.19%1*.18})),W=new At;W.setAttribute("position",new Mn(Q,3).setUsage(fr));const Z=jt(32,32,Y=>{Y.fillStyle="#ffd54f",Y.beginPath(),Y.arc(16,16,11,0,Math.PI*2),Y.fill()}),te=new ea(W,new hs({map:Z,size:.16,transparent:!0,opacity:.92,depthWrite:!1,color:16769126}));te.position.copy(L.position),e.add(te);const N=new wt;N.position.set(2.35,0,1.05),N.rotation.y=1.18,b(N,new bt(.24,.3,.95,14),x,0,.68,0);for(const Y of[-1,1])b(N,new bt(.085,.095,.46,10),r(2765634),Y*.13,.23,0);b(N,new bt(.26,.26,.11,14),c,0,.62,0),b(N,new Tt(.24,16,14),h,0,1.36,0),b(N,new Tt(.25,14,12,0,Math.PI*2,0,Math.PI*.52),m,0,1.42,-.02),b(N,new bt(.07,.08,.14,10),m,0,1.68,-.02),b(N,new un(.075,.018,6,14),c,0,1.63,-.02,Math.PI/2);const ne=new wt;ne.position.set(0,1.04,.16),b(ne,new bt(.032,.032,1.15,8),S,0,.22,.22,.35),b(ne,new en(.05,.34,.28),M,0,.66,.44,.35);for(const Y of[-1,1])b(ne,new Xs(.062,.24,6,8),x,Y*.16,.02,.12,.65);N.add(ne),e.add(N);const j=jt(512,640,Y=>{Y.fillStyle="#102234",Y.fillRect(0,0,512,640),Y.strokeStyle="#f5c85b",Y.lineWidth=10,Y.strokeRect(14,14,484,612),Y.fillStyle="#ffe28a",Y.font='bold 46px "Songti SC","Noto Serif SC",serif',Y.textAlign="center",Y.fillText("玉兔之名 · 广寒传说",256,88),Y.fillStyle="#76f5de",Y.fillRect(96,120,320,3),Y.fillStyle="#edf6ff",Y.font='29px "PingFang SC","Noto Sans SC",sans-serif',Y.textAlign="left",["古传嫦娥奔月，居于广寒宫，","白玉兔常伴左右捣药长生，","吴刚则在月宫金桂树下伐桂不止。","","2013 年，中国探月工程向全球征名，","首辆月球车正式定名「玉兔号」，","随「嫦娥三号」稳稳落月雨海，","让千年神话与现代航天在此相逢。"].forEach((U,ke)=>Y.fillText(U,38,184+ke*52,436))}),J=new wt;J.position.set(-3.28,0,1.72),J.rotation.y=.22,b(J,new en(1.48,.22,.46),a,0,.11,0),b(J,new en(1.36,1.68,.16),s,0,1.02,0),b(J,new sn(1.24,1.55),new Pt({map:j}),0,1.02,.085),e.add(J);const ve=new dm(16768160,3.2,15,1.6);ve.position.set(0,3.1,2.2),e.add(ve);let me=0;function Ee(Y){me+=Y,R.rotation.z=Math.sin(me*1.4)*.08,R.position.y=Math.sin(me*1.9)*.05,z.rotation.x=Math.sin(me*4.2)*.34-.15,ne.rotation.x=-.45+.58*Math.pow(.5+.5*Math.sin(me*2.5),2);for(let xe=0;xe<C.length;xe++)C[xe].rotation.z=Math.sin(me*1.3+xe)*.06;for(let xe=0;xe<k;xe++){const U=oe[xe],ke=((U.y-me*U.spd)%3.2+3.2)%3.2,Ce=me*.45+U.a;Q[xe*3]=Math.cos(Ce)*U.r,Q[xe*3+1]=ke+.12,Q[xe*3+2]=Math.sin(Ce)*U.r}W.attributes.position.needsUpdate=!0}return Ee(0),{group:e,update:Ee}}const Vi=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。名称源自“嫦娥奔月、玉兔捣药”的传统神话；沿车辙旁望去，可见卡通风格的广寒宫、嫦娥、吴刚、金桂树与玉兔。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([n,e,t,i,r,s,a,o],l)=>({id:n,name:e,kind:t,lat:r,lon:s,year:i,relief:a,info:o,seed:362+l*31,china:n.startsWith("ce"),rover:l>=5,coords:Math.abs(r).toFixed(3)+"°"+(r<0?"S":"N")+"  "+Math.abs(s).toFixed(3)+"°"+(s<0?"W":"E")})),ht=Math.PI,ns=we.clamp,is=we.smoothstep;function zc(n,e){n=ns(n,-90,90),e=ns(e,-180,180);const t=Math.imul(Math.round((n+90)*1e4),73856093)^Math.imul(Math.round((e+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:n,lon:e,seed:t,relief:1.4+(t>>>0)%310/100,coords:Math.abs(n).toFixed(3)+"°"+(n<0?"S":"N")+"  "+Math.abs(e).toFixed(3)+"°"+(e<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function rf(n,e){const t=n.lat*ht/180,i=e.lat*ht/180,r=(e.lon-n.lon)*ht/180,s=Math.sin(r)*Math.cos(i),a=Math.cos(t)*Math.sin(i)-Math.sin(t)*Math.cos(i)*Math.cos(r),o=1737*Math.atan2(Math.hypot(a,s),Math.sin(t)*Math.sin(i)+Math.cos(t)*Math.cos(i)*Math.cos(r)),l=(360+Math.atan2(s,a)*180/ht)%360,u=(ui.startsWith("zh")?["北","东北","东","东南","南","西南","西","西北"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round(l/45)%8];return{km:o,deg:l,text:o<.001?Ve("当前地点"):u+" "+Math.round(l)%360+"° · "+(o<1?Math.round(o*1e3)+" m":o.toFixed(1)+" km")}}const ut=12040377,gt=1645602,Ht=15591900,on=7502211;function O_(n,e){const{box:t,rod:i,ball:r,cyl:s,put:a,end:o}=oi(),l=jt(256,256,v=>{v.fillStyle="#cd872a",v.fillRect(0,0,256,256);for(let g=0;g<3100;g++){const x=e()*256,M=e()*256,b=2+e()*28;v.fillStyle=e()<.5?"#ffea8366":"#5e210756",v.beginPath(),v.moveTo(x,M),v.lineTo(x+e()*b,M+e()*b),v.lineTo(x-b,M+3),v.fill()}});l.wrapS=l.wrapT=hr,l.repeat.set(3,2);const c=new Bt({map:l,bumpMap:l,bumpScale:.068,metalness:.58,roughness:.34}),u=new Bt({map:jt(512,256,v=>{v.fillStyle="#bac1cb",v.fillRect(0,0,512,256);for(let g=0;g<512;g+=32)for(let x=0;x<256;x+=32)v.fillStyle=e()<.5?"#152855":"#243970",v.fillRect(g+1,x+1,31,31),v.fillStyle="#779ade",v.fillRect(g+16,x,1,32)}),metalness:.35,roughness:.28,side:rn}),h=jt(384,240,v=>{v.fillStyle=n.china?"#d92222":"#a82432",v.fillRect(0,0,384,240);function g(x,M,b,T=0){v.beginPath();for(let C=0;C<10;C++){const y=C*ht/5+T,w=C%2?b*.39:b;v.lineTo(x+Math.sin(y)*w,M-Math.cos(y)*w)}v.fill()}if(n.china){v.fillStyle="#f6de48",g(64,60,36);for(const[x,M]of[[128,24],[154,48],[154,84],[128,108]])g(x,M,12,Math.atan2(64-x,M-60))}else{v.fillStyle="#ebe8df";for(let x=1;x<13;x+=2)v.fillRect(0,240*x/13,384,240/13);v.fillStyle="#193566",v.fillRect(0,0,159,130),v.fillStyle="#ebe8df";for(let x=0;x<9;x++)for(let M=0;M<6-x%2;M++)g(13+26*M+13*(x%2),7+14.4*x,5.6)}}),m=new Bt({side:rn,map:h,roughness:.84,metalness:.04});function f(v,g,x,M){i(ut,.022,[v,g-.77,x],[v,g,x]),a(new Tt(M,24,8,0,2*ht,0,1.25).scale(1,.43,1),Ht,v,g,x,-2.36),r(on,M*.75,M*.08,M*.75,v,g+.09*M,x+.09*M,.79);for(let b=0;b<3;b++){const T=b*2*ht/3;i(gt,.009,[v+M*.79*Math.cos(T),g+M*.6*Math.sin(T),x-M*.6*Math.sin(T)],[v,g+M*.64,x+M*.64])}r(c,.055,.05,.055,v,g+M*.64,x+M*.64)}const _=n.china,S=_?1.05:2.08,d=_?1.32:2.35;a(new bt(S,S,_?1.04:1.72,8),c,0,d,0,0,ht/8);for(const v of[-1,1])for(const g of[-1,1]){const x=v*S*1.5,M=g*S*1.5;s(c,_?.24:.46,.1,x,.068,M),s(on,_?.13:.31,.07,x,.15,M),a(new bt(_?.105:.18,_?.24:.46,.09,22),c,x,.124,M);for(const b of[.165,.29,.63,.72]){const T=C=>[x*(1-.58*C),.18+C*(d+.1),M*(1-.58*C)];i(b>.5?gt:ut,_?.089:.118,T(b),T(b+.039))}for(const b of[-1,1])i(ut,.025,[x,.16,M],[x*.48+b*.16,d*.71,M*.48-b*.16]),i(gt,.019,[x*.75,.52*d,M*.75],[x*.39+b*.34,d*.86,M*.39-b*.34]);i(ut,.068,[x,.18,M],[x*.42,d+.28,M*.42]),i(c,.105,[x*.8,d*.32,M*.8],[x*.5,d,M*.5]);for(const b of[0,1])i(gt,.045,[x,.19,M],[b?0:x*.55,d*.68,b?M*.55:0]);t(gt,.13,d*.67,.13,v*.65*S,d,g*.65*S)}if(a(new bt(.21*S,.43*S,d*.41,24),on,0,d*.49,0),_){t(ut,1.92,.12,1.92,0,1.89,0);for(const v of[-1,1]){t(gt,1.56,.055,1.39,1.83*v,1.89,0,.25),t(u,1.49,.059,1.34,1.83*v,1.9,0,.25);for(const g of[-.55,.55])i(ut,.026,[.8*v,1.21,g],[2*v,1.83,g]);i(ut,.022,[.79*v,1.89,-.68],[.79*v,2.83,-.68]),t(ut,.28,.075,3.82,.44*v,.73,2.64,.395);for(let g=0;g<21;g++)t(on,.31,.05,.035,.44*v,1.48-g*.068,1.02+g*.164,.395)}for(const v of[-1,1]){for(let g=0;g<4;g++)t(ut,.052,.055,1.41,v*(1.059+g*.513),1.912,0,.25),t(gt,.043,.09,.07,v*.44,1.43-g*.48,1.12+g*1.15,.395);t(Ht,.39,.51,.14,v*.61,1.45,.818);for(let g=0;g<7;g++)t(on,.304,.023,.057,v*.61,1.265+g*.057,.894);t(c,.21,.146,.264,v*.81,2.01,.624),s(gt,.058,.102,v*.81,2.01,.778,ht/2);for(const g of[0,1,2])i(Ht,.011,[v*.79,2.74-g*.08,-.68],[v*(1.09-g*.06),2.74-g*.08,-.68])}for(let v=0;v<19;v++)t(ut,.029,.028,.25,-.86+v*.095,1.971,.816);t(Ht,.53,.48,.68,-.44,2.13,0),f(.45,2.68,-.13,.44),t(m,.53,.32,.01,0,1.64,.975)}else{a(new bt(1.85,2.17,.26,8),gt,0,3.26,0,0,ht/8),t(on,2.3,2.1,2.6,0,4.48,-.36);const v=jt(512,512,L=>{L.fillStyle="#b8b9b2",L.fillRect(0,0,512,512);for(let O=0;O<512;O+=128)for(let X=0;X<512;X+=86){L.fillStyle=e()<.5?"#d5d5ca":"#b9bcb9",L.fillRect(X+1,O+1,84,126),L.strokeStyle="#676965",L.strokeRect(X+1,O+1,84,126);for(let k=0;k<8;k++)L.fillStyle="#565752",L.fillRect(X+4+k*11,O+4,2,2),L.fillRect(X+4+k*11,O+122,2,2)}}),g=new Bt({map:v,bumpMap:v,bumpScale:.014,metalness:.19,roughness:.51});a(new bt(1.43,1.43,1.75,8),g,0,4.64,.74,ht/2,0,ht/8);for(const L of[-1,1]){t(gt,.99,1.53,1.75,1.37*L,4.46,-.69),r(L<0?c:ut,.53,.74,.69,1.54*L,4.8,.35),t(on,.62,.9,.66,L*.93,5.48,-.48);for(const O of[-.95,.56])s(gt,.11,.37,L*1.91,4.27,O);i(ut,.021,[L*.72,5.43,0],[L*.72,6.98,0]),i(Ht,.025,[L*.52,6.83,0],[L*.92,6.83,0]),i(ut,.037,[L*.27,3.38,2.11],[L*.27,.28,3.58])}for(let L=0;L<6;L++)t(gt,.033,1.57,.045,-1.36+L*.54,2.38,1.93),t(ut,.28,.114,.12,-.74+L*.296,5.56,1.42);for(const L of[-1,1]){for(let O=0;O<4;O++)t(ut,.024,.91,.04,L*(1.2+O*.11),4.41,.96);i(Ht,.024,[L*.54,3.51,2.39],[L*.54,4.06,2.39]),i(Ht,.024,[L*.54,4.06,2.39],[L*.54,4.28,1.61]),i(ut,.039,[L*.6,3.51,2.39],[L*.6,3.02,1.91])}t(gt,1.01,1.14,.14,0,4.05,1.675),t(Ht,.93,1.06,.14,0,4.05,1.68),t(m,.56,.32,.025,0,4.17,1.77),t(ut,1.34,.12,1.06,0,3.46,2.01);for(let L=0;L<10;L++)t(ut,.53,.044,.095,0,.43+L*.305,3.5-L*.145);f(-.75,6.35,-.48,.57),f(-1.43,6.76,.41,.53),i(ut,.033,[-1.43,6.76,.41],[-.74,5.78,.11]),i(gt,.023,[-1.43,6.76,.41],[-1.5,4.9,.41]),t(gt,.71,.143,.17,.27,5.86,1.527);for(let L=0;L<6;L++)t(ut,.043,.14,.038,.012+.099*L,5.86,1.621);for(const L of[-1,1]){t(gt,1.09,.072,.41,L*.7,5.412,1.778,0,0,-L*.149),t(ut,1.113,.026,.408,L*.7,5.461,1.775,0,0,-L*.149),t(gt,.16,.78,.26,L*1.228,4.976,1.55,0,0,L*.21),t(c,.225,.62,.25,L*1.183,4.12,1.41);for(let O=0;O<7;O++)t(O%2===0?on:gt,.031,.55,.33,L*(.46+.132*O),5.691,.787);i(ut,.021,[L*.18,5.56,1.652],[L*.14,4.68,1.659]),t(gt,.36,.22,.1,L*.69,4.303,1.68);for(let O=0;O<4;O++)t(ut,.31,.017,.028,L*.69,4.227+O*.05,1.74)}const x=new Bt({color:993337,roughness:.16,metalness:.45,emissive:200731});for(const L of[-1,1]){const X=[[.22,5.34],[1.16,5.21],[.63,4.71],[.26,4.86]].map(([k,Q])=>new Re(L*k,Q));a(new Dc(new Zh(X)),x,0,0,1.686);for(let k=0;k<4;k++){const Q=X[k],oe=X[(k+1)%4];i(gt,.055,[Q.x,Q.y,1.68],[oe.x,oe.y,1.68]),i(on,.016,[Q.x,Q.y,1.734],[oe.x,oe.y,1.734])}for(let k=0;k<4;k++)t(on,.035,.31,.043,L*(.71+.095*k),4.24,1.646);i(Ht,.024,[L*.46,4.59,1.78],[L*1.21,4.53,1.68]),t(on,.13,.44,.06,L*.49,4.04,1.764);for(const k of[3.69,4.39])t(ut,.21,.09,.065,L*.45,k,1.8);i(gt,.045,[L*.44,3.34,2.42],[L*.44,.32,3.76]);for(const k of[-1.12,.86]){t(c,.43,.4,.52,L*1.91,4.55,k);for(const Q of[-1,1])a(new bt(.079,.145,.24,12),on,L*2.15,4.55+Q*.11,k,0,0,L*ht/2),s(gt,.14,.01,L*2.276,4.55+Q*.11,k,0,0,ht/2),a(new bt(.065,.133,.24,12),gt,L*1.89,4.55+.31*Q,k,0,0,Q>0?ht:0)}for(let k=0;k<3;k++)t(k===1?gt:c,.49,.51,.19,L*1.26,1.77+k*.55,1.62),t(on,.54,.03,.22,L*1.26,1.54+k*.55,1.62)}for(let L=0;L<11;L++)t(on,.7,.021,.018,0,3.535,1.65+.084*L);t(gt,.34,.107,.049,0,3.782,1.77),i(ut,.02,[-.126,3.786,1.808],[.126,3.786,1.808]),a(new bt(.55,.71,.31,24),gt,0,6.01,.74),s(ut,.56,.065,0,6.195,.74),s(gt,.41,.067,0,6.206,.74);for(let L=0;L<24;L++){const O=L*ht/12;s(Ht,.021,.048,.497*Math.cos(O),6.24,.74+.497*Math.sin(O))}const M=[];for(let L=0;L<30;L++)M.push($(-3.76-.097*L,.016,5+.36*Math.sin(L*.41)));a(new pr(new zr(M),54,.014,5),gt,0,0,0),a(new bt(.28,.56,.17,12),Ht,-6.64,.11,4.78),s(c,.24,.34,-6.64,.36,4.78),s(ut,.26,.057,-6.64,.55,4.78);for(let L=0;L<3;L++){const O=L*ht*2/3;i(gt,.018,[-6.64,.31,4.78],[-6.64+.63*Math.sin(O),.015,4.78+.63*Math.cos(O)])}const b=new sn(1.52,.94,32,6),T=b.attributes.position;for(let L=0;L<T.count;L++)T.setZ(L,.067*Math.sin(14*T.getX(L)+T.getY(L)*3)+.04*Math.cos(T.getX(L)*8));a(b,m,5.49,1.91,3),s(ut,.022,2.48,4.72,1.24,3),t(ut,1.57,.025,.025,5.49,2.39,3),t(Ht,.85,.08,.63,-3.8,.41,5,.7);for(let L=0;L<10;L++)for(let O=0;O<6;O++)t(11720427,.06,.04,.062,-4.16+.08*L,.61-.062*O,4.85+.074*O,.7);for(const L of[-1,1])i(ut,.026,[-3.8+L*.34,0,5.29],[-3.8+L*.34,.46,4.93]);const C=-5.2,y=7.8;for(let L=0;L<3;L++){const O=L*ht*2/3+.3;i(ut,.014,[C+.42*Math.cos(O),0,y+.42*Math.sin(O)],[C,1.18,y])}t(Ht,.28,.22,.44,C,1.3,y,0,.45),s(gt,.065,.14,C+.11,1.3,y-.21,ht/2,0,-.45);const w=3.3,E=6.4;s(ut,.014,1.65,w,.82,E),t(ut,.36,.016,.016,w,1.62,E,0,.35);const R=new Bt({color:15594231,metalness:.38,roughness:.28,side:rn});a(new sn(.32,1.22),R,w,.98,E,0,.35);const D=-6.8,z=-1.8;for(let L=0;L<3;L++){const O=L*ht*2/3;i(ut,.018,[D+.62*Math.cos(O),0,z+.62*Math.sin(O)],[D,1.42,z])}a(new Tt(.86,20,8,0,2*ht,0,1.08).scale(1,.36,1),new Bt({color:13222578,metalness:.55,roughness:.42,wireframe:!0}),D,1.92,z,-2.25),i(c,.026,[D,1.42,z],[D,2.24,z+.34]),t(ut,.48,.22,.32,1.65,.11,4.85,0,-.22),t(gt,.46,.04,.3,1.65,.23,4.85,0,-.22)}if(n.id==="a12"){for(let x=0;x<3;x++){const M=x*ht*2/3,b=Math.cos(M),T=Math.sin(M);s(Ht,.28,.09,8+b*1.9,.05,-7+T*1.9),i(Ht,.05,[8+1.9*b,.1,-7+1.9*T],[8,1.48,-7]),i(Ht,.038,[8+1.9*b,.1,-7+1.9*T],[8,.71,-7])}t(Ht,1.05,.58,.92,8,1.04,-7),s(Ht,.052,2.07,8,2.02,-7),f(8+.41,1.93,-7,.47),t(u,1.97,.08,1.06,8,3.04,-7,.75)}if(n.id==="a14"){for(const v of[-1,1])s(gt,.26,.134,6.4+.48*v,.263,5,0,0,ht/2),s(ut,.17,.14,6.4+.48*v,.263,5,0,0,ht/2),i(ut,.022,[6.4+.41*v,.34,5],[6.4+.28*v,.89,6.28]);t(ut,.58,.04,.04,6.4,.89,6.28),t(Ht,.94,.26,1.16,6.4,.52,5);for(let v=0;v<4;v++)s(on,.07,.72,6.08+v*.17,.91,4.57);t(c,.61,.34,.51,6.48,.79,5.11)}if(_||n.rover){const v=_?4:6.7,g=_?5.4:6.5,x=_?.58:.92,M=_?3:2;for(const b of[-1,1])for(let T=0;T<M;T++){const C=(T/(M-1)-.5)*(_?1.03:2.26),y=_?.165:.39;s(gt,y,.19,v+x*b,y,g+C,0,0,ht/2),s(_?c:on,y*.65,.2,v+x*b,y,g+C,0,0,ht/2);for(let w=0;w<18;w++){const E=w*ht/9;t(ut,.205,.02,.024,v+x*b,y+y*Math.cos(E),g+C+y*Math.sin(E),E)}i(ut,.032,[v+x*b,y,g+C],[v,.48,g+C*.61])}if(t(c,x*1.58,.36,_?1.38:2.65,v,.5,g),_){for(const T of[-1,1])t(u,.71,.038,1.28,v+.86*T,.72,g,0,0,.12*T),t(gt,.71,.025,1.29,v+.86*T,.687,g,0,0,.12*T);t(Ht,.85,.055,1.29,v,.71,g),t(m,.39,.23,.01,v,.5,g+.695),s(ut,.038,.72,v,1.03,g+.38),t(Ht,.4,.16,.18,v,1.41,g+.38),t(gt,.47,.18,.123,v,1.416,g+.45);for(const T of[-1,1]){const C=v+.134*T;for(const[y,w,E]of[[.087,.53,ut],[.073,.55,gt],[.047,.564,2707820],[.029,.57,gt]])s(E,y,.02,C,1.414,g+w,ht/2);t(on,.045,.39,1.42,v+.454*T,.51,g),t(Ht,.146,.104,.092,v+.332*T,.606,g+.713),s(gt,.035,.056,v+.332*T,.606,g+.78,ht/2);for(const y of[-.64,0,.64])t(ut,.697,.046,.019,v+.86*T,.723,g+y,0,0,.12*T);for(const y of[.51,1.21])t(ut,.017,.052,1.303,v+y*T,.718+(y-.86)*.12,g);for(let y=0;y<3;y++){const w=v+x*T,E=(y-1)*.515;i(Ht,.036,[w,.17,g+E],[v+.51*T,.42,g+E*.54]),i(on,.022,[w,.184,g+E],[v+.51*T,.39,g+E*.54-.18]),s(ut,.062,.253,w,.165,g+E,0,0,ht/2);for(let R=0;R<8;R++){const D=R*ht/4;i(on,.009,[w+T*.106,.165,g+E],[w+T*.106,.165+.136*Math.sin(D),g+E+.136*Math.cos(D)])}}}for(let T=0;T<9;T++)s(T%3?ut:gt,.048,.027,v,.784+T*.063,g+.38);const b=[$(v-.13,.75,g+.25),$(v-.059,.86,g+.42),$(v-.071,1.2,g+.42),$(v,1.376,g+.39)];a(new pr(new zr(b),14,.013,6),gt,0,0,0),s(Ht,.155,.079,v,.77,g+.38),t(on,.42,.095,.31,v+.18,.781,g-.27);for(let T=0;T<8;T++)t(gt,.022,.021,.265,v+.028+T*.044,.836,g-.27);s(ut,.011,.643,v+.326,1.053,g-.49),r(Ht,.03,.03,.03,v+.326,1.37,g-.49),f(v-.2,1.12,g-.37,.24),i(ut,.024,[v-.22,.46,g+.68],[v-.34,.52,g+1.04]),i(c,.019,[v-.34,.52,g+1.04],[v-.26,.34,g+1.28]),s(gt,.052,.09,v-.26,.28,g+1.31,.4),s(ut,.04,.44,-.32,2.52,.36),t(Ht,.24,.16,.2,-.32,2.78,.36),s(gt,.048,.06,-.32,2.78,.48,ht/2)}else{for(const b of[-1,1])t(Ht,.55,.64,.1,v+b*.39,1,g-.34,-.21);f(v+.58,1.71,g+.9,.42),s(on,.023,2,v-.62,1.37,g+.94)}}const p=o();for(const v of p.children)v.castShadow=v.receiveShadow=!0;return p}function k_(n){const e=oi();if(!n.china)for(let t=0;t<39;t++){const i=t/38,r=i<.47?i*10:4.7+(i-.47)*5,s=3.84+Math.sin(i*ht)*1.65+(t%2?.11:-.11)+Math.max(i-.48,0)*11,a=i<.47?-.33:-1.12;for(let o=0;o<9;o++)e.box(4802372,.023,.006,.119,r+(o-4)*.032*Math.cos(a),.006,s-(o-4)*.032*Math.sin(a),0,a)}if(n.rover||n.china){const t=n.china?4:6.7,i=n.china?5.4:6.5;if(n.china)for(let r=0;r<12;r++)for(const s of[-1,1])e.box(6841186,.17,.004,.026,(.46+r*.01)*s,.0045,4.4+r*.05);for(let r=0;r<104;r++){const s=r/104,a=s*ht,o=t*.5;for(const l of[-1,1]){const c=o+l*(n.china?.58:.92);e.box(r%3?6578783:5525582,.169,.004,.023,o-c*Math.cos(a),.0045,i-.4+c*Math.sin(a),0,a)}}}return e.end()}function B_(n,e,t){const i=Array.from({length:37},()=>{const d=t()*ht*2,p=2+t()**2*28,v=22+p+t()*114;return[v*Math.sin(d),v*Math.cos(d),p]});if(e.custom){i.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let d=0;d<22;d++){const p=t()*2*ht,v=1.9+5*t(),g=13+v+t()*47;i.push([Math.sin(p)*g,Math.cos(p)*g,v])}}function r(d,p){const v=Math.hypot(d,p);if(!e.custom&&v<14)return 0;let g=.28*Math.sin(d*.43+p*.16)*Math.sin(p*.25)+.082*Math.sin(d*1.18-p*1.31);g+=e.relief*.47*Math.sin(d*.082)*Math.cos(p*.046);for(const[T,C,y]of i){const w=((d-T)**2+(p-C)**2)/(y*y);w<2.25&&(g+=y*(.075*Math.exp(-12*(w-1)**2)-.24*(1-is(w,0,1))))}const x=Math.atan2(d,p),M=e.seed,b=1.7+.58*Math.sin(7*x+M)+.32*Math.cos(x*21)+.13*Math.cos(x*49+M)+.06*Math.cos(133*x);return g*(e.custom?is(v,2,6):is(v,14,32))+e.relief*b*3.7*is(v,75+17*Math.sin(8*x),212+16*Math.sin(19*x))}const s=new sn(520,520,244,244).rotateX(-ht/2),a=s.attributes.position,o=[];for(let d=0;d<a.count;d++){const p=a.getX(d),v=a.getZ(d),g=r(p,v);a.setY(d,g),s.attributes.uv.setXY(d,p/8,v/8);const x=e.custom?0:Math.exp(-.087*(p*p+v*v)),M=(e.id==="a16"?1:.82)*(.9-.37*x+.17*t()+.13*Math.sin(.43*p)*Math.cos(.25*v));o.push(M,M*.968,M*.95)}s.setAttribute("color",new st(o,3)),s.computeVertexNormals();const l=jt(768,768,(d,p,v)=>{const g=d.createImageData(p,v);for(let x=0;x<g.data.length;x+=4){const M=132+68*t()+31*t();g.data.set([M,M,M,255],x)}d.putImageData(g,0,0);for(let x=0;x<480;x++){const M=t()*p,b=t()*v,T=t()*74+7,C=d.createRadialGradient(M,b,0,M,b,T);C.addColorStop(0,t()<.5?"#322f3024":"#e8e3d920"),C.addColorStop(1,"#88888800"),d.fillStyle=C,d.fillRect(M-T,b-T,2*T,2*T)}for(let x=0;x<14e3;x++){const M=t()*p,b=t()*v,T=.4+t()**8*5;d.fillStyle="#25252859",d.beginPath(),d.ellipse(M+T*.61,b,T*1.24,T*.68,-.3,0,2*ht),d.fill(),d.fillStyle="#e3dfda6b",d.beginPath(),d.arc(M,b,T*.71,0,2*ht),d.fill()}});l.wrapT=l.wrapS=hr,l.anisotropy=4;const c=new Bt({vertexColors:!0,map:l,bumpMap:l,bumpScale:.026,roughness:1});if(e.id==="a17"){const d=new Mt(new ca(1.2,29),new Bt({map:l,color:11626561}));d.rotation.x=-ht/2,d.position.set(-5.6,.003,2.7),d.scale.y=.57,d.receiveShadow=!0,n.add(d)}const u=new Mt(s,c);u.receiveShadow=!0,n.add(u);const h=new ds(1,2),m=h.attributes.position;for(let d=0;d<m.count;d++){const p=m.getX(d),v=m.getY(d),g=m.getZ(d),x=.86+.15*Math.sin(5*p+3*g)*Math.cos(7*v)+.084*Math.cos(11*g-3*v);m.setXYZ(d,p*x+.21*v,Math.min(.61,v*x),g*x)}h.computeVertexNormals();const f=new dr(h,new Bt({map:l,bumpMap:l,bumpScale:.067,roughness:1}),2700),_=new Gt,S=new nt;for(let d=0;d<f.count;d++){const p=t()*ht*2,v=1+t()**2*103,g=Math.cos(p)*v,x=Math.sin(p)*v,M=.018+t()**7*(v<11?.14:v<21?.42:1.56);_.position.set(g,r(g,x)-M*.18,x),_.scale.set(M*(1+t()*.88),M*.77,M),_.rotation.set(t(),t()*6,t()*.7),_.updateMatrix(),f.setMatrixAt(d,_.matrix),f.setColorAt(d,S.setScalar(.18+t()*.49))}return f.castShadow=f.receiveShadow=!0,n.add(f),r}function V_(n,e,t,i){let r=t.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=new wt;n.add(a);const o=B_(a,t,s);t.custom||a.add(O_(t,s),k_(t));const l=t.id==="ce3"?z_(o):null;l&&a.add(l.group);const c=new sc(16774631,3.48);c.position.set(-33,17,13),c.castShadow=!0;const u=c.shadow;u.mapSize.setScalar(i.shadow),Object.assign(u.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),u.camera.updateProjectionMatrix(),u.bias=-15e-5,u.normalBias=.023,u.autoUpdate=!1,u.needsUpdate=!0,e.shadowMap.enabled=!0,a.add(c,c.target,new Kh(10859222,12893618,.39));const h=new wt;n.add(h);const m=[];for(let te=0;te<3e3;te++)m.push(...$().setFromSphericalCoords(2700,Math.acos(s()),s()*ht*2));const f=new At;f.setAttribute("position",new st(m,3)),h.add(new ea(f,new hs({color:8489121,size:1.1,sizeAttenuation:!1})));const _=Math.asin(Math.cos(t.lat*ht/180)*Math.cos(t.lon*ht/180));let S;if(_>0){const te=new Jh().load("./maps/2k_earth_daymap.jpg");te.colorSpace=Rn,S=new wt;const N=new Mt(new Tt(28,48,32),new Bt({map:te,emissiveMap:te,emissive:8165320,roughness:.72})),ne=new Mt(new Tt(29.8,36,24),new Pt({color:5089535,transparent:!0,opacity:.26,side:Kt,blending:ur,depthWrite:!1}));S.add(N,ne),S.position.set(.35*Math.cos(_),Math.sin(_),-.94*Math.cos(_)).setLength(1580),N.rotation.set(.46,-.74,-.3),h.add(S)}const d=180,p=new Float32Array(d*3),v=new Float32Array(d*3),g=new Float32Array(d),x=new At;x.setAttribute("position",new Mn(p,3).setUsage(fr));const M=jt(64,64,te=>{const N=te.createRadialGradient(32,32,0,32,32,32);N.addColorStop(0,"rgba(225,220,210,0.65)"),N.addColorStop(.5,"rgba(175,170,162,0.22)"),N.addColorStop(1,"rgba(140,136,130,0)"),te.fillStyle=N,te.fillRect(0,0,64,64)}),b=new hs({map:M,size:.42,transparent:!0,opacity:.55,depthWrite:!1,color:14341320}),T=new ea(x,b);T.frustumCulled=!1,a.add(T);let C=0;function y(te,N,ne,j,J,ve){for(let me=0;me<j;me++){const Ee=C++%d,Y=Ee*3,xe=s()*ht*2,U=.15+s()*J;p[Y]=te+Math.cos(xe)*U,p[Y+1]=N+.05,p[Y+2]=ne+Math.sin(xe)*U;const ke=.6+s()*1.8;v[Y]=Math.cos(xe)*ke*J,v[Y+1]=ve*(.45+s()*.75),v[Y+2]=Math.sin(xe)*ke*J,g[Ee]=.65+s()*.55}}function w(te){let N=!1;for(let ne=0;ne<d;ne++){const j=ne*3;if(g[ne]>0){N=!0,g[ne]=Math.max(0,g[ne]-te),p[j]+=v[j]*te,p[j+1]+=v[j+1]*te,p[j+2]+=v[j+2]*te,v[j+1]-=1.62*te;const J=o(p[j],p[j+2])+.02;p[j+1]<J&&(p[j+1]=J,g[ne]=0)}else p[j+1]=-999}T.visible=N,N&&(x.attributes.position.needsUpdate=!0)}const E=$(),R=$(),D=t.custom?0:t.china?10.9:t.rover?17:14,z={site:t,group:a,sky:h,location:t,altitude:0,speed:0,descent:0,stepped:!1,eye:E,reset:oe,update:W,dispose:Z};let L=0,O=0,X=0,k=0,Q=!1;z.earthrise=te=>{if(!S)return;const N=-.04+.32*is(te,0,9);S.position.set(-.24,Math.sin(N),-Math.cos(N)).setLength(1580),S.scale.setScalar(1.52)};function oe(){S&&(S.scale.setScalar(1),S.position.set(.35*Math.cos(_),Math.sin(_),-.94*Math.cos(_)).setLength(1580)),z.rise=null,z.descent=4,z.stepped=!1,L=O=X=k=0,Q=!1,g.fill(0),E.set(t.custom?0:t.china?1.8:t.rover?2.93:1.74,8,D+14),W(0,$(),1)}function W(te,N,ne,j=!1){if(R.copy(E),z.stepped=!1,N.lengthSq()&&(z.descent=0),z.descent){const U=z.descent;z.descent=Math.max(0,z.descent-te);const ke=is(z.descent,0,4);E.z=D+14*ke,E.y=1.64+(t.custom?22:6.36)*ke,te>0&&z.descent>0&&z.descent<2.6&&!t.custom&&y(0,o(0,0),0,Math.ceil(3+4*(1-z.descent/2.6)),2.4,.55),U>0&&z.descent===0&&y(E.x,o(E.x,E.z),E.z,18,1.5,.7)}else{if(z.guided&&N.lengthSq()===0){const Ce=is(z.guided,4,10);E.z=D-(t.china?2.25:5.7)*Ce,E.x=t.china?1.8+1.06*Ce:1.74-1.96*Ce,L=z.guided>4&&z.guided<10?Math.abs(Math.sin((z.guided-4)*2.4))*(j?.05:.16):we.damp(L,0,8,te)}else{const Ce=N.length(),Fe=te*ns(ne*1.9,.06,18)/Math.max(1,Ce),ye=Math.hypot(N.x,N.z),et=o(E.x,E.z)+1.64;if(N.y>.22||E.y-L-X>et+.65)L=we.damp(L,0,10,te),O=0,X=we.damp(X,0,10,te),Q=!1,E.addScaledVector(N,Fe);else{E.x+=N.x*Fe,E.z+=N.z*Fe,N.y<-.22&&(E.y+=N.y*Fe),ye>.04&&te>0&&(k+=te*2.8,L<=.001&&O<=0&&(O=j?ns(.92+Math.log1p(ne)*.12,.88,1.15):ns(1.52+Math.log1p(ne)*.28,1.45,2.2),Q=!0)),(L>0||O>0)&&(O-=(j?2.4:3.1)*te,L+=O*te,L<=0&&(L=0,O=0,Q&&(Q=!1,X=j?-.025:-.085,z.stepped=!0,y(E.x,o(E.x,E.z),E.z,10,.45,.62)))),X=we.damp(X,0,11,te);const He=o(E.x,E.z)+1.64;E.y=He+L+X}}const U=Math.hypot(E.x,E.z);U>108&&(E.x*=108/U,E.z*=108/U);const ke=t.china?1.46:2.41;if(!t.custom&&E.y<(t.china?3.2:6.6)&&Math.hypot(E.x,E.z)<ke){const Ce=Math.atan2(E.z,E.x);E.x=Math.cos(Ce)*ke,E.z=Math.sin(Ce)*ke}E.y=ns(E.y,o(E.x,E.z)+1.52,52)}te>0&&(w(te),l?.update(te));const J=t.lat*ht/180,ve=Math.hypot(E.x,E.z-D)/1737e3,me=Math.atan2(E.x,D-E.z),Ee=Math.asin(ns(Math.sin(J)*Math.cos(ve)+Math.cos(J)*Math.sin(ve)*Math.cos(me),-1,1)),Y=t.lon+Math.atan2(Math.sin(me)*Math.sin(ve)*Math.cos(J),Math.cos(ve)-Math.sin(J)*Math.sin(Ee))*180/ht;z.location={lat:Ee*180/ht,lon:(Y+540)%360-180},z.altitude=Math.max(1.64,E.y-o(E.x,E.z)),z.speed=te?R.distanceTo(E)/te/1e3:0;const xe=!j&&L>0?Math.sin(k)*.045*Math.min(1,L*4):0;a.position.set(-(E.x+xe),-E.y,-E.z),a.updateMatrixWorld(),u.updateMatrices(c)}function Z(){const te=new Set;for(const N of[a,h])N.removeFromParent(),N.traverse(ne=>{ne.geometry?.dispose(),ne.material&&te.add(ne.material)});for(const N of te)N.map?.dispose(),N.dispose();u.dispose(),e.shadowMap.enabled=!1}return oe(),z}function H_(){const n=[new F(-.97,.243,0),new F(.97,-.243,0),new F],e=[new F(.5062,.4324,.06),new F(.4422,.4324,-.06),new F(-.9484,-.8648,0)],t=new F;function i(h){for(let m=1;m<3;m++)for(let f=0;f<m;f++){t.subVectors(n[f],n[m]);const _=h/(t.lengthSq()*t.length());e[m].addScaledVector(t,_),e[f].addScaledVector(t,-_)}}function r(h){for(let m=0;m<3;m++)n[m].addScaledVector(e[m],h)}const s=1/128,a=s/(2-Math.cbrt(2)),o=s-2*a;let l=0,c=0;function u(h,m){for(l+=h;l>=s;)i(a/2),r(a),i((a+o)/2),r(o),i((a+o)/2),r(a),i(a/2),l-=s,++c%4===0&&m?.(n)}return{p:n,v:e,advance:u}}const bn={rate:1,time:0};let Iu=1;const kn={get value(){return bn.rate||Iu},get label(){return Number(this.value.toPrecision(4))+"×"},get fraction(){return(Math.log10(this.value)+2)/4},set(n){bn.rate=Iu=10**(Math.max(0,Math.min(1,n))*4-2)},nudge(n){this.set(this.fraction+n/400)},pause(){bn.rate=bn.rate?0:Iu}},ro=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],oh=$(0,1,0),Rm=[];function Oc(n,e,t){for(const[i,r]of n.entries()){const s=ue[r],a=ue[e].p,o=s.p.clone().sub(a);s.orbit={center:a,offset:o,angle:0,omega:2*Math.PI/t[i]},Rm.push(s)}}Oc(ro,"sun",[45,67,98,130,178,242,311,402]);Oc(["station","moon"],"earth",[1/0,32]);Oc(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);Oc(["titan"],"saturn",[65]);const sf=["alpha","beta","proxima"].map(n=>ue[n]),af=ue.tris.p.clone().add($(0,38e5,-125e5)),G_=ue.tris.p.clone().sub(af),W_=ue.tri.p.clone().sub(ue.tris.p),Fd=H_(),X_=new zn().setFromEuler(new wn(.68,-.34,.22)),Cm=()=>bn.time*.008;for(const n of sf)n.trail={points:Array.from({length:128},()=>$()),next:0,count:0};function Pm(n,e){n.copy(e).applyQuaternion(X_).multiplyScalar(445e4).add(af)}function q_(n){for(let e=0;e<3;e++){const t=sf[e].trail;Pm(t.points[t.next],n[e]),t.next=(t.next+1)%t.points.length,t.count=Math.min(t.count+1,t.points.length)}}function Lm(n){Fd.advance(n*2.6,q_);for(let e=0;e<3;e++)Pm(sf[e].p,Fd.p[e])}Lm(0);function j_(n){const e=bn.time+=n*bn.rate;for(const t of Rm){const i=t.orbit;i.angle=e*i.omega,t.p.copy(i.offset).applyAxisAngle(oh,i.angle).add(i.center)}ue.tris.p.copy(G_).applyAxisAngle(oh,Cm()).multiplyScalar(.93+.07*Math.cos(e*.05)).add(af),ue.tri.p.copy(ue.tris.p).add(W_),Lm(n*bn.rate)}const na=new zn().setFromEuler(new wn(.4,-.51,.3,"ZYX")),cc=$(0,0,1).applyQuaternion(na),uc={m31:new wn(-Math.acos(.34),0,-.976,"ZYX"),opo0328a:new wn(-Math.acos(.127),0,-.1,"ZYX")},hc={aurora:[.865,.879],typhoon:[.903,.605],storm:[.647,.373]};for(const n of Vi)hc[n.id]=[.5+n.lon/360,.5+n.lat/180];const _i={blueRing:["进入蓝色星环","m31",()=>$(.19,-.57,.114).applyEuler(uc.m31).multiplyScalar(ue.m31.r)],dustLane:["穿越尘埃带","opo0328a",()=>$(-.25,-.71,.066).applyEuler(uc.opo0328a).multiplyScalar(ue.opo0328a.r)],m31View:["星系全景","m31"],hatView:["星系全景","opo0328a"],landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>$(0,0,ue.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>$(0,0,ue.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>$(0,0,ue.earth.r*1.36)],aurora:["极地极光","earth",()=>$(0,0,ue.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>cc.clone().multiplyScalar(.003)],system:["俯瞰太阳系","sun",()=>$(0,7.5,3.6).multiplyScalar(Cn)],earthMoon:["地月公转","earth",()=>$(0,89500,24e3)],rings:["穿入土星环","saturn",()=>$(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*ue.saturn.r).applyAxisAngle($(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>$(-.21,.046,.085).multiplyScalar(ue.heic0506a.r)],outside:["从轨道看","tris"],suns:["三日共舞","tris",()=>$(0,0,ue.tris.r*9.5).applyAxisAngle(oh,Cm())],pale:["回望暗淡蓝点","voyager",()=>$(0,0,.008)],rise:["月面地出","moon",()=>$(0,0,ue.moon.r*1.008)],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>$(0,0,ue.hole.r*5.1)],disk:["俯瞰吸积盘","hole",()=>$(0,4.3,6.3).multiplyScalar(ue.hole.r)],home:["返回舱外","station"]};for(const n of Vi)_i[n.id]=[n.name,"moon",()=>$(0,0,ue.moon.r*1.008)];for(const n of["sun","earth","moon","saturn","jupiter","tris"])_i[n]=["近看"+ue[n].name,n,()=>$(0,0,ue[n].r*1.055)];function il(n,e=t=>t.d){const t=(s,a,o)=>{const l=Math.max(0,Math.min(1,(s-a)/(o-a)));return 1-l*l*l*(l*(l*6-15)+10)};if(n===ue.earth||n===ue.moon){const s=n===ue.earth,a=s?ue.moon:ue.earth;return 1-(s?.922:.72)*t(e(a),a.r*3.2,a.r*3.2+24e3)}if(n!==ue.sun)return 1;let i=0,r=1;for(const s of ro){const a=ue[s],o=t(e(a),Math.max(76e3,a.r*6),Math.max(14e5,a.r*34));o>i&&(i=o,r=Math.min(1,.015*Math.sqrt(Cn*e(n))/n.r))}return 1-(1-r)*i}Object.assign($d,{钟:"鐘",厘:"釐",旷:"曠",篮:"籃",宽:"寬",摄:"攝",亿:"億",题:"題",没:"沒",龙:"龍",氢:"氫"});const Dm=`
空间站约 90 分钟绕地球一圈，航天员每天能看到 16 次日出。|The station circles Earth every 90 minutes. Crews see 16 sunrises a day.|Da una vuelta cada 90 minutos. La tripulación ve 16 amaneceres al día.|Un tour toutes les 90 minutes, soit 16 levers de soleil par jour.|Eine Runde dauert 90 Minuten. Die Crew sieht 16 Sonnenaufgänge am Tag.|約90分で地球を一周し、1日に16回の日の出が見えます。|약 90분마다 지구를 돌아 하루에 16번 해돋이를 봅니다.
天和核心舱长 16.6 米。乘组通常在这里生活约半年。|Tianhe is 16.6 m long. A crew usually lives here for about six months.|Tianhe mide 16,6 m. Cada tripulación vive aquí unos seis meses.|Tianhe mesure 16,6 m. Un équipage y vit environ six mois.|Tianhe ist 16,6 m lang. Eine Crew lebt hier rund sechs Monate.|天和は全長16.6 m。乗組員は通常約半年ここで暮らします。|톈허의 길이는 16.6m입니다. 승무원은 보통 약 6개월을 지냅니다.
月球正以每年约 3.8 厘米的速度慢慢远离地球。|The Moon drifts about 3.8 cm farther from Earth every year.|La Luna se aleja unos 3,8 cm de la Tierra cada año.|La Lune s’éloigne d’environ 3,8 cm par an.|Der Mond entfernt sich jedes Jahr rund 3,8 cm von der Erde.|月は毎年約3.8 cmずつ地球から遠ざかっています。|달은 해마다 약 3.8cm씩 지구에서 멀어집니다.
两位航天员在舱外走了约两个半小时，留下的激光反射器至今仍在使用。|Two astronauts walked here for 2.5 hours. Their laser reflector still works.|Dos astronautas caminaron 2,5 horas. Su reflector láser aún funciona.|Deux astronautes ont marché 2 h 30. Leur réflecteur laser sert encore.|Zwei Astronauten liefen hier 2,5 Stunden. Ihr Laserreflektor dient noch.|二人は約2時間半活動しました。レーザー反射鏡は今も現役です。|두 사람이 약 2시간 반을 걸었고 레이저 반사경은 지금도 쓰입니다.
玉兔得名于嫦娥奔月的广寒宫传说，旁侧便是广寒宫。|Named for Chang’e’s Jade Rabbit of the Moon Palace. Look left for the palace.|Lleva el nombre del Conejo de Jade de Chang’e. Mira el palacio lunar al lado.|Nommé d’après le Lapin de Jade de Chang’e. Voyez le palais lunaire à côté.|Benannt nach Chang’es Mondhasen. Nebenan steht der Mondpalast.|玉兎の名は嫦娥の月宮伝説に由来します。隣に広寒宮があります。|위투는 항아의 달궁전 옥토끼에서 유래했습니다. 옆에 광한궁이 있습니다.
1968 年，阿波罗 8 号的乘员在月球轨道上拍下了著名的《地出》。|Apollo 8 took the famous Earthrise photo from lunar orbit in 1968.|Apolo 8 tomó la famosa foto Earthrise desde la órbita lunar en 1968.|Apollo 8 a pris la célèbre photo Earthrise en orbite lunaire en 1968.|Apollo 8 fotografierte 1968 aus der Mondbahn den berühmten Erdaufgang.|有名な「地球の出」は1968年、アポロ8号が月軌道で撮影しました。|유명한 ‘지구돋이’는 1968년 아폴로 8호가 달 궤도에서 찍었습니다.
一颗大黑子可以装下整个地球。阳光从这里到地球要走 8 分多钟。|A large sunspot can swallow Earth. Sunlight takes over 8 minutes to get home.|Una mancha grande supera a la Tierra. Su luz tarda más de 8 minutos.|Une grande tache dépasse la Terre. Sa lumière met plus de 8 minutes.|Ein großer Fleck übertrifft die Erde. Das Licht braucht über 8 Minuten.|大きな黒点は地球より大きく、光は地球まで8分余りかかります。|큰 흑점은 지구보다 큽니다. 빛은 지구까지 8분 넘게 걸립니다.
真实的太空更空旷。若太阳是篮球，地球就是 26 米外的一粒芝麻。|Real space is emptier. If the Sun were a basketball, Earth is a seed 26 m away.|Si el Sol fuera un balón de baloncesto, la Tierra sería una semilla a 26 m.|Si le Soleil était un ballon de basket, la Terre serait une graine à 26 m.|Wäre die Sonne ein Basketball, läge die Erde als Samenkorn 26 m entfernt.|太陽をバスケットボールとすると、地球は26 m先のゴマ粒です。|태양이 농구공이라면 지구는 26m 떨어진 깨알입니다.
白天约 430°C，夜晚降到零下 180°C，温差居八大行星之首。|430°C by day, −180°C by night: the widest swing of any planet.|430 °C de día y −180 °C de noche: el mayor contraste planetario.|430 °C le jour, −180 °C la nuit : le plus grand écart des planètes.|Tags 430 °C, nachts −180 °C: der größte Unterschied aller Planeten.|昼は約430°C、夜は−180°C。惑星で最大の温度差です。|낮 430°C, 밤 −180°C로 행성 중 온도 차가 가장 큽니다.
云层下约 465°C，比水星更热。地面气压是地球的九十多倍。|Below, it is 465°C, hotter than Mercury, under 90 times Earth’s pressure.|Abajo hay 465 °C, más que en Mercurio, y 90 veces nuestra presión.|Dessous, 465 °C, plus que Mercure, et 90 fois notre pression.|Darunter herrschen 465 °C, mehr als auf Merkur, bei 90-fachem Druck.|雲の下は約465°Cで水星より高温、気圧は地球の90倍以上です。|구름 아래는 465°C로 수성보다 뜨겁고 기압은 지구의 90배가 넘습니다.
海洋覆盖了约 71% 的表面。夜侧的点点灯光来自城市。|Oceans cover about 71% of Earth. The lights on the night side are cities.|Los océanos cubren el 71 %. Las luces nocturnas son ciudades.|Les océans couvrent 71 % du globe. Les lumières de nuit sont des villes.|Ozeane bedecken 71 %. Die Lichter der Nachtseite sind Städte.|海は表面の約71%を占めます。夜側の光は都市の明かりです。|바다가 표면의 약 71%를 덮습니다. 밤 쪽 불빛은 도시입니다.
峡谷最深处约 7 公里。火星的一天只比地球长四十分钟左右。|The canyon drops up to 7 km. A Martian day is only 40 minutes longer than ours.|El cañón baja hasta 7 km. Un día marciano dura solo 40 minutos más.|Le canyon plonge jusqu’à 7 km. Un jour martien dure 40 minutes de plus.|Bis zu 7 km tief. Ein Marstag dauert nur 40 Minuten länger als unserer.|谷の深さは最大約7 km。火星の1日は地球より約40分長いだけです。|협곡 깊이는 최대 7km입니다. 화성의 하루는 지구보다 약 40분 깁니다.
把主带小行星全部加起来，质量也只有月球的百分之三左右。|All main-belt asteroids together weigh only about 3% of the Moon.|Todos los asteroides del cinturón suman apenas el 3 % de la Luna.|Tous les astéroïdes réunis pèsent environ 3 % de la Lune.|Alle Asteroiden des Gürtels wiegen zusammen nur rund 3 % des Mondes.|小惑星帯の総質量は月の約3%しかありません。|소행성대를 모두 합쳐도 달 질량의 약 3%입니다.
大红斑比地球还宽。木星不到 10 小时就自转一周，是行星中最快的。|The spot is wider than Earth. Jupiter spins once in under 10 hours.|La mancha supera a la Tierra. Júpiter gira en menos de 10 horas.|La tache dépasse la Terre. Jupiter tourne en moins de 10 heures.|Der Fleck ist breiter als die Erde. Ein Jupitertag dauert unter 10 Stunden.|大赤斑は地球より幅広く、木星は10時間足らずで自転します。|대적점은 지구보다 넓고 목성은 10시간 안에 한 바퀴 돕니다.
主环横跨约 28 万公里，大部分地方却只有十米左右厚。|The main rings span 280,000 km yet are mostly only about 10 m thick.|Los anillos abarcan 280.000 km, pero suelen medir unos 10 m de grosor.|Les anneaux s’étendent sur 280 000 km, pour environ 10 m d’épaisseur.|Die Hauptringe sind 280.000 km breit, aber meist nur etwa 10 m dick.|主な環は幅約28万km、厚さはほとんどの場所で約10 mです。|주요 고리는 폭 28만km지만 두께는 대부분 약 10m입니다.
环里几乎全是水冰，小的像沙粒，大的有房子那么大。|The rings are nearly pure water ice, from grains of sand to house-sized blocks.|Casi todo es hielo de agua: desde granos de arena hasta casas.|Presque toute la matière est de la glace, du grain de sable à la maison.|Fast reines Wassereis, vom Sandkorn bis zur Größe eines Hauses.|ほぼ純粋な水の氷で、砂粒から家ほどの大きさまであります。|거의 순수한 얼음으로, 모래알부터 집채만 한 것까지 있습니다.
只有旅行者 2 号来过这里。1986 年，它匆匆飞掠而过。|Only Voyager 2 has ever visited, in a brief flyby in 1986.|Solo Voyager 2 ha pasado por aquí, en 1986.|Seule Voyager 2 est venue ici, lors d’un survol en 1986.|Nur Voyager 2 war je hier, bei einem kurzen Vorbeiflug 1986.|ここを訪れたのは1986年に通過したボイジャー2号だけです。|이곳을 찾은 것은 1986년에 지나간 보이저 2호뿐입니다.
它先被数学家算出位置，1846 年才在望远镜中被找到。|Mathematicians predicted its position before telescopes found it in 1846.|Se calculó su posición antes de hallarlo con telescopio en 1846.|Sa position fut calculée avant sa découverte au télescope en 1846.|Seine Position wurde berechnet, bevor man ihn 1846 im Fernrohr fand.|位置が計算で予測され、1846年に望遠鏡で発見されました。|계산으로 위치를 예측한 뒤 1846년 망원경으로 찾았습니다.
新视野号飞了九年半，在 2015 年 7 月第一次看清这颗心。|New Horizons flew 9.5 years to reveal this heart in July 2015.|New Horizons voló 9,5 años para revelar este corazón en 2015.|New Horizons a volé 9 ans et demi pour révéler ce cœur en 2015.|New Horizons flog 9,5 Jahre und zeigte dieses Herz im Juli 2015.|ニュー・ホライズンズが9年半かけ、2015年にこの姿を捉えました。|뉴허라이즌스가 9년 반을 날아 2015년에 이 하트를 밝혀냈습니다.
它每秒飞行约 17 公里。发回的信号以光速返航，也要走将近一天。|It travels 17 km every second. Its radio signal needs almost a day to reach us.|Avanza 17 km por segundo. Su señal tarda casi un día en llegar.|Elle parcourt 17 km par seconde. Son signal met presque un jour.|Sie legt 17 km pro Sekunde zurück. Ihr Signal braucht fast einen Tag.|秒速約17 kmで進み、信号が地球に届くまで約1日かかります。|초속 약 17km로 날며 신호가 지구에 닿는 데 거의 하루가 걸립니다.
唱片收录了 55 种语言的问候、115 幅图像和约 90 分钟音乐。|It holds greetings in 55 languages, 115 images and 90 minutes of music.|Guarda saludos en 55 idiomas, 115 imágenes y 90 minutos de música.|Il contient 55 langues, 115 images et 90 minutes de musique.|Darauf: Grüße in 55 Sprachen, 115 Bilder und 90 Minuten Musik.|55言語の挨拶、115枚の画像、約90分の音楽が収められています。|55개 언어 인사, 사진 115장, 약 90분의 음악이 담겼습니다.
拍摄时，旅行者距离地球约 60 亿公里。|Voyager was about 6 billion km from home when it looked back.|Voyager estaba a unos 6.000 millones de km al mirar atrás.|Voyager était à environ 6 milliards de km en se retournant.|Voyager war rund 6 Milliarden km entfernt, als sie zurückblickte.|撮影時、ボイジャーは地球から約60億km離れていました。|촬영 당시 보이저는 지구에서 약 60억 km 떨어져 있었습니다.
三体问题没有通用的公式解。初始位置稍有不同，结局就会大相径庭。|No general formula solves this motion. A tiny nudge changes everything later.|No hay fórmula general. Un pequeño cambio altera todo el futuro.|Aucune formule générale n’existe. Un rien change toute la suite.|Es gibt keine allgemeine Formel. Kleinste Änderungen ändern alles.|一般的な公式解はなく、わずかな違いが未来を大きく変えます。|일반 공식이 없으며 작은 차이가 미래를 완전히 바꿉니다.
现实中的比邻星距我们约 4.24 光年，也有行星围绕它运行。|The real Proxima is 4.24 light-years away, and it does have a planet.|La Próxima real está a 4,24 años luz y sí tiene un planeta.|La vraie Proxima est à 4,24 années-lumière et possède une planète.|Das echte Proxima ist 4,24 Lichtjahre entfernt und hat einen Planeten.|実際のプロキシマは4.24光年先にあり、惑星も見つかっています。|실제 프록시마는 4.24광년 거리에 있으며 행성도 있습니다.
这是科幻想象。真实的质子极小，一万亿个排成一列也只有约两毫米。|This is fiction. A trillion real protons in a row would span about 2 mm.|Es ficción. Un billón de protones en fila mediría unos 2 mm.|C’est de la fiction. Mille milliards de protons alignés font 2 mm.|Das ist Fiktion. Eine Billion Protonen in Reihe misst etwa 2 mm.|これは創作です。本物の陽子は1兆個並べても約2 mmです。|이것은 허구입니다. 실제 양성자는 1조 개를 늘어놓아도 약 2mm입니다.
太阳绕银河系中心一圈要两亿多年。上一圈开始时，恐龙刚刚登场。|One solar orbit takes over 200 million years. Dinosaurs were new last time.|Una órbita solar dura más de 200 millones de años.|Le Soleil met plus de 200 millions d’années à faire un tour.|Ein Umlauf der Sonne dauert über 200 Millionen Jahre.|太陽が銀河を一周するには2億年以上かかります。|태양이 은하를 한 바퀴 도는 데 2억 년이 넘게 걸립니다.
2022 年，事件视界望远镜公布了它的第一张照片。真实的吸积盘暗得多。|The first image of it came in 2022. The real disk is far fainter than this.|Su primera imagen llegó en 2022. El disco real es mucho más tenue.|Sa première image date de 2022. Le vrai disque est bien plus pâle.|Das erste Bild erschien 2022. Die echte Scheibe ist viel schwächer.|2022年に初の画像が公開されました。実際の円盤はずっと暗いです。|2022년 첫 사진이 공개되었습니다. 실제 원반은 훨씬 어둡습니다.
仙女座正以每秒约 110 公里的速度向银河系靠近。|Andromeda is approaching the Milky Way at about 110 km per second.|Andrómeda se acerca a la Vía Láctea a unos 110 km por segundo.|Andromède s’approche de la Voie lactée à environ 110 km/s.|Andromeda nähert sich der Milchstraße mit rund 110 km pro Sekunde.|アンドロメダは秒速約110 kmで天の川銀河に近づいています。|안드로메다는 초속 약 110km로 우리은하에 다가옵니다.
1845 年，罗斯伯爵在这里第一次看出星系的旋涡结构。|In 1845 Lord Rosse saw spiral structure here, the first in any galaxy.|En 1845 lord Rosse vio aquí la primera estructura espiral.|En 1845, lord Rosse vit ici la première structure spirale.|1845 erkannte Lord Rosse hier erstmals eine Spiralstruktur.|1845年、ロス卿がここで初めて渦巻構造を見つけました。|1845년 로스 경이 이곳에서 처음으로 나선 구조를 보았습니다.
粉色的光斑是氢气云，新生的恒星正把它们照亮。|The pink patches are hydrogen clouds lit by newborn stars.|Las manchas rosas son nubes de hidrógeno con estrellas nacientes.|Les taches roses sont de l’hydrogène éclairé par de jeunes étoiles.|Die rosa Flecken sind Wasserstoffwolken, erhellt von jungen Sternen.|ピンクの光は、生まれたての星に照らされた水素の雲です。|분홍빛 얼룩은 갓 태어난 별이 밝힌 수소 구름입니다.
它的中心藏着一个黑洞，质量约为太阳的十亿倍。|At its heart hides a black hole of about a billion solar masses.|En su centro hay un agujero negro de mil millones de soles.|Son cœur cache un trou noir d’environ un milliard de soleils.|Im Zentrum steckt ein Schwarzes Loch von rund einer Milliarde Sonnen.|中心には太陽の約10億倍の質量のブラックホールがあります。|중심에는 태양 질량의 약 10억 배인 블랙홀이 있습니다.
`.trim().split(`
`).map(n=>n.split("|")),Y_=5;function Z_(n){const e=Dm[n];return e?ui.startsWith("zh")?Ve(e[0]):e[pc.indexOf(ui)-1]:""}const J_={sun:[1392700,28,"25 d","5,500"],mercury:[4879,.38,"59 d","−180 … 430","3.2 min"],venus:[12104,.91,"243 d","465","6 min"],earth:[12742,1,"23.9 h","15","8.3 min"],moon:[3475,.17,"27.3 d","−173 … 127","8.3 min"],mars:[6779,.38,"24.6 h","−65","12.7 min"],jupiter:[139820,2.53,"9.9 h","−110","43 min"],saturn:[116460,1.07,"10.7 h","−140","80 min"],uranus:[50724,.89,"17.2 h","−195","2.7 h"],neptune:[49244,1.14,"16.1 h","−200","4.2 h"],io:[3643,.18,"1.8 d","−130","43 min"],europa:[3122,.13,"3.6 d","−160","43 min"],ganymede:[5268,.15,"7.2 d","−160","43 min"],callisto:[4821,.13,"16.7 d","−140","43 min"],titan:[5150,.14,"15.9 d","−179","80 min"],ceres:[940,.03,"9.1 h","−105","23 min"],pluto:[2377,.06,"6.4 d","−230","5.5 h"]},K_=["直径","重力","自转周期","温度","阳光抵达"];function $_(n){const e=J_[n];return e?e.map((t,i)=>[Ve(K_[i]),i===0?t.toLocaleString("en-US")+" km":i===1?t+" g":i===3?t+" °C":t]):[]}const Im=[["station","天宫出舱","欢迎登上星际航班。","从地球的蓝色边缘出发。前方亮着青色灯环的地方是天和舱门。"],["station","天和核心舱","穿过对接口，我们要进入航天员的家。","左侧是植物培养架，右侧是软管接头。穿过圆形舱门就是生活区。","cabin",9],["moon","月海与地球","跨过地月之间的黑暗，下一站是月球轨道。","深色的月海是凝固的熔岩平原。找找月球旁那颗蓝色的地球。"],["moon","静海 · 阿波罗 11 号","我们将降落在静海。1969 年，人类在这里第一次踏上月球。","沿金色登月舱的舷梯向下看，第一批靴印就留在这一带。","a11",13],["moon","雨海 · 玉兔号","飞越月海，前往嫦娥三号的着陆点。","沿两排车辙找找玉兔号。它从嫦娥三号的坡道驶上月面。","ce3",13],["moon","回望 · 月面地出","留在雨海，望向远处的山脊。","想象地球从山后升起。这是艺术演示，雨海的地球通常悬在高处。","rise",11],["sun","太阳活动区","朝太阳靠近。明亮的光球上，有些地方比周围暗。","黑子比周围冷。看太阳边缘，炽热的气体沿磁场拱起又落下。","activeSun",10],["sun","俯瞰太阳系","我们正在离开黄道面，把太阳系收入眼底。","沿轨道由内向外看。绕着地球转的小圆环是月球的轨道。","system"],["mercury","水星","从最靠近太阳的行星开始。","陨石撞击留下的环形山，在水星稀薄的大气下保存了很久。"],["venus","金星","前方的金色世界有一层厚厚的云。","我们看到的是云顶。金星的自转方向与地球相反。"],["earth","地球","离开金星，回到我们最熟悉的蓝色星球。","看白云下的海洋。等我们追上旅行者，整颗地球会缩成一个光点。"],["mars","火星峡谷","下一站是火星。红色的尘埃下藏着一道巨大的伤痕。","赤道附近的水手峡谷横跨数千公里。"],["belt","小行星带","穿过火星与木星之间的岩石群。","这些碎块来自太阳系形成的早期。这里为游览放大了岩石的密度。"],["jupiter","木星风暴","前方的气态巨行星能装下一千多个地球。","云带间的红色漩涡是一场持续了数百年的巨大风暴。"],["saturn","土星环缝","远看像一整张唱片的土星环，其实有无数条细环。","注意环上那条深色弧线，它叫卡西尼环缝。"],["saturn","穿越冰环","现在降低高度，看看光环由什么组成。","近处的冰岩和远处的细粒以不同速度掠过。","rings",10],["uranus","天王星","接下来是一颗几乎躺着自转的冰巨星。","沿细环观察它倾斜的自转轴。天王星的一个季节长达二十多年。"],["neptune","海王星","现在抵达八大行星中最外侧的一颗。","蓝色云层之下是剧烈的大气运动，风速可超过音速。"],["pluto","冥王星","越过海王星，进入柯伊伯带。","在这颗矮行星上找找心形的汤博区，左半边是广阔的氮冰平原。"],["voyager","旅行者 1 号","加速追赶一艘在 1977 年离开地球的飞船。","我们已与旅行者并肩飞行。它的高增益天线仍朝向遥远的家园。"],["voyager","金唱片","随船出发的还有地球上的声音、音乐和问候。","唱片封套上刻着播放说明。谁会是下一位听众？",!0],["voyager","回望 · 暗淡蓝点","让我们调出旅行者 1 号在 1990 年拍下的照片。","光束里那个不到一个像素的蓝点，就是地球。我们都曾在那里。","pale",13],["tris","三颗太阳","进入虚构的三体世界。三颗恒星在引力中立体翻滚，牵引出难以预测的乱纪元。","三色阳光交替炙烤行星表面。试着追踪其中一颗，猜猜它下一次转向。","suns",16],["tris","三体星","向下靠近三体星，三颗太阳正同时照亮这颗饱经炙烤与冰封的行星。","高纬极地透出冷冽的信息脉络，观测者正在实验场同步磁约束环。"],["tri","智子实验场","前方是三体极地粒子加速器。镜面观测者正准备启动质子二维展开。","抬头看，银白镜面与蚀刻电路正覆盖整片苍穹，高维褶皱在天顶闪现。","lab",15],["milky","寻找太阳","回望银河系。刚刚启程的地方，已经小到只剩一个光点。","金色信标指向猎户臂上的太阳。下一站就在银河系的明亮中心。"],["hole","银心黑洞","我们正驶向人马座 A*。留意星光如何绕过中央的阴影。","吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。",!1,10],["m31","仙女座星系","从仙女座出发的光，要走约两百五十万年才能到达地球。","穿过明亮的蓝色星环，我们已来到银河系之外。",!1,10],["heic0506a","涡状星系","下一站是一对相互牵引的星系。","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","深入旋臂","现在穿进旋臂，蓝色区域聚集着年轻的恒星。","向身后看，星团已将我们包围。","arm",10],["opo0328a","草帽星系","接下来，从侧面接近一个星系。","那条狭长的尘埃带遮住了部分星光，勾勒出草帽的轮廓。"],["horizon","宇宙的尽头","我们能看到的最远处，会是宇宙的边缘吗？","光来得及抵达的范围是观测边界。接下来是三种空间形态的猜想。",!1,34]],Zt=Im.map(([n,,,e,t=!1,i=7],r)=>[n,Qd(r,e),t,i+(Dm[r]?Y_:0)]),ps=Im.map(([,n,e])=>[Ve(n),ui.startsWith("zh")?Ve(e):Ve("下一站 · ")+Ve(n)]);function Um(n){return n>Wt?Number((n/Wt).toPrecision(3))+" 光年/s":n>io?Number((n/io).toPrecision(3)).toLocaleString("en-US")+" c":n<1?(n*1e3).toFixed(1)+" m/s":Jn(n)+"/s"}const Ta=$(),Q_=new zn;function Nm(n,e){return Ta.copy(n).normalize().applyQuaternion(Q_.copy(e).invert()),{angle:Math.atan2(Ta.x,Ta.y),behind:Ta.z>0,aligned:Ta.z<-.988}}function Fm(n){return n.route?n.route.p<.5?"加速":"减速":n.speed?"推进":"悬停"}const zm=-Math.atan2(.62,1.62);function ey(n){const e=jt(1024,232,()=>{});e.generateMipmaps=!1,e.minFilter=Nn;const t=e.image.getContext("2d"),i=new wt;n.add(i);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new Mt(new sn(1.12,.254),new Pt({...r,map:e}));s.position.set(0,-.62,-1.62),s.rotation.x=zm,s.renderOrder=8090;const a=new Mt(new Ui(.023,.07,4),new Pt({...r,color:16761451}));a.renderOrder=8091,i.add(s,a);let o="",l=0;return function(u,h,m,f,_,S,d,p,v,g=null){if(i.visible=h.active&&!h.menu&&(!!v||_>=0||!!p||h.source!=="controller"&&!!m.route),!i.visible)return;i.position.copy(h.head),i.quaternion.copy(h.orientation);const{angle:x,behind:M,aligned:b}=Nm(m.route?.sight||f.delta,h.orientation),C=f.id==="voyager"&&_>=0&&Zt[_][2]===!0?we.clamp(-f.delta.z*1e3-1.119+h.head.z,.48,1.62):1.62;if(s.position.set(0,-.62,-1.62).multiplyScalar(C/1.62),s.scale.setScalar((_>=0?1.22:1)*C/1.62),a.visible=!v&&!b&&_<0&&!p,a.rotation.z=-x,a.position.set(.53*Math.sin(x),.37*Math.cos(x),-1.35),u<l)return;l=u+(v?.progress!=null?.05:.16);const y=(Math.round(Math.atan2(h.look.x,-h.look.z)*180/Math.PI)+360)%360,w=v?v.title:p?"星际漫游  ·  旅程已中断":_>=0?"星际漫游   "+String(_+1).padStart(2,"0")+" / "+Zt.length+"     "+ps[_][0]+"   ·   "+(S?"已暂停":m.route?"前往途中":"到站观景"):f.name+(M?" · 身后":"")+"    "+y+"°   "+(S?"暂停":Fm(m))+"  "+Um(S?0:m.speed),E=v?.hint||p||(_>=0?S?h.source==="controller"?"在控制面选择继续或换站，推进即可自由飞行":"翻掌打开控制面，选择继续或自由飞行":d:m.route?"距目标 "+Jn(f.d):h.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"抬右手指向飞行  ·  左捏选取  ·  翻掌导航"),R=Ve(w),D=d===E?E:Ve(E),z=v?.progress??g,L=Math.round(448*(z||0)),O=R+D+(z!=null?L:-1);if(O===o)return;o=O,t.clearRect(0,0,1024,232),t.font="500 46px system-ui";const X=t.measureText(D).width>944,k=X?0:28;if(t.fillStyle="#03142358",t.beginPath(),t.roundRect(0,k,1024,232-2*k,32),t.fill(),t.shadowBlur=6,t.shadowColor="#000",t.shadowOffsetY=2,t.textAlign="center",t.fillStyle="#9fffe7",t.font="600 39px system-ui",t.fillText(R,512,k+56,954),t.fillStyle="#f5fbff",t.font="500 46px system-ui",X){let Q=Math.ceil(D.length/2);if(D.includes(" ")){let oe=Q,W=1/0;for(let Z=1;Z<D.length-1;Z++)D[Z]===" "&&Math.abs(Z-Q)<W&&(W=Math.abs(Z-Q),oe=Z+1);Q=oe}else{for(let oe=Q-3;oe<=Q+3;oe++)if("。！？，、 ".includes(D[oe])){Q=oe+1;break}"。！？，、".includes(D[Q])&&Q++}t.fillText(D.slice(0,Q).trimEnd(),512,127,952),t.fillText(D.slice(Q).trimStart(),512,188,952)}else t.fillText(D,512,155,952);t.shadowBlur=0,t.shadowOffsetY=0,z!=null&&(t.fillStyle="#ffffff38",t.fillRect(288,218-k,448,5),t.fillStyle="#9fffe7",t.fillRect(288,218-k,L,5)),e.needsUpdate=!0}}function ty(n){const e=2*Math.min(n,1-n);return e<=0?0:.5*Math.exp(2-2/e)}const js=n=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(n.kind),ny=cc.clone().multiplyScalar(.00902),Uu=na.clone().invert();function zd(n,e,t,i,r){const s=e.x*e.x+e.y*e.y,a=n.x*e.x+n.y*e.y,o=n.x*n.x+n.y*n.y-t*t,l=a*a-s*o;if(l<0||s<1e-12&&o>0)return 1/0;let c=s<1e-12?-1/0:(-a-Math.sqrt(l))/s,u=s<1e-12?1/0:(-a+Math.sqrt(l))/s;if(Math.abs(e.z)<1e-9){if(n.z<i||n.z>r)return 1/0}else{const h=(i-n.z)/e.z,m=(r-n.z)/e.z;c=Math.max(c,Math.min(h,m)),u=Math.min(u,Math.max(h,m))}return c>=0&&c<=u?Math.max(0,c-5e-5):1/0}const iy=ue.voyager.p.clone().sub(ue.sun.p).setLength(17);class ry{stationLocal=$();anchor=ue.station;offset=$(0,0,this.anchor.r*this.anchor.view);heading=$(0,0,-1);velocity=$();speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}stopMotion(){this.velocity.setScalar(0),this.speed=0}tick(e){ue.voyager.p.addScaledVector(iy,e),this.route||j_(e),this.locate()}locate(){let e=1/0;for(const i of nn){i.delta.subVectors(i.p,this.anchor.p).sub(this.offset),i.d=i.delta.length();let r=js(i)?i.d-i.r:i.d;i.id==="milky"&&i.d<i.r*.75||r<e&&(e=r,this.nearest=i)}const t=this.stationLocal.copy(ue.station.delta).negate().applyQuaternion(Uu);if(this.cabin=t.z<.00902&&t.z>-.0118&&Math.hypot(t.x,t.y)<(t.z>.00568?86e-5:.0015),this.nearest.section===4&&this.nearest!==ue.hole&&(e=Math.max(e,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,e*.26)*this.throttle,this.nearest===ue.saturn){const i=ue.saturn,r=Math.abs(i.delta.x*-.188+i.delta.y*.927+i.delta.z*.325)/i.r,s=Math.hypot(i.delta.x,i.delta.y,i.delta.z)/i.r;s>1.14&&s<2.39&&(this.stepSpeed*=.061+.939*we.smoothstep(r,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(e,t=!1){const i=t?.custom?$(0,0,e.r*1.008):_i[t]?.[2]?.()??(t===!0?$(0,5e-5,.00169):$(0,0,e.r*e.view)),r=e.id==="moon"&&!t?e.orbit.angle:0;if(r&&i.applyAxisAngle($(0,1,0),r),t==="undock"||t==="cabin"&&e.d<.15){const y=t==="undock";y&&i.copy(cc).multiplyScalar(.022);const w=this.stationLocal.clone(),E=w.distanceTo($(0,0,y?.022:.003));this.route={target:e,detail:t,end:i,from:w,dock:!0,yaw:Math.atan2(i.x,i.z),p:0,duration:we.clamp(E*92+2.5,3,7),length:E};return}const s=e.d,a=y=>js(y)||y===ue.station&&e===y&&s>.026&&t!=="cabin",o=Math.max(s,i.length()),l=Math.min(o,Math.max(5e-4,this.nearest.d*.19)),c=e.delta.clone().add(i),u=c.clone().multiplyScalar(.5),h=$(),m=(y,w)=>{const E=y.clone().normalize(),R=y.length();for(const D of nn){if(!a(D))continue;const z=w?$().subVectors(D.p,e.p).sub(i):D.delta.clone(),L=D.r*(D.id==="haumea"?1.4:1.002);if(z.addScaledVector(E,-we.clamp(z.dot(E),0,R)).length()<L*.999999)return!1}return!0},f=c.clone().normalize(),_=$().crossVectors(f,Math.abs(f.y)<.9?$(0,1,0):$(1,0,0)).normalize();for(let y=0;y<256&&(h.subVectors(u,c),!(m(u,!1)&&m(h,!0)));y++){const w=o*.035*1.77**Math.floor(y/32);u.copy(c).multiplyScalar(.5).addScaledVector(_.clone().applyAxisAngle(f,y*2.4),w)}h.subVectors(u,c);const S=u.length(),d=h.length(),p=u.normalize(),v=h.normalize().negate();let g=Math.min(S,d)*.91;for(const y of nn)if(a(y)){const w=y.delta.clone().addScaledVector(p,-S).length()-y.r*(y.id==="haumea"?1.4:1.002);g=Math.min(g,Math.max(0,w*.97))}const x=[0];for(let y=0;y<80;y++){const w=(y+.5)/80;x.push(x[y]+2*g/80*$().lerpVectors(p,v,w).length())}const M=S-g,b=d-g,T=M+x[80]+b,C=Math.log10(1+T/Math.min(l,i.length()));this.route={detail:t,yaw:r,target:e,end:i,origin:this.anchor,from:this.offset.clone(),u:p,v,arc:x,cut:g,first:M,last:b,length:T,duration:we.clamp(3.1+C*.36,3.1,10.5),p:0}}cruise(e){const t=this.route;t.p=Math.min(1,t.p+e/t.duration);const i=ty(t.p),r=(t.p<.5?i:1-i)*t.length,s=(t.p>=.5?i:1-i)*t.length;if(t.dock){this.anchor=t.target;const o=we.smoothstep(t.p,0,1),l=t.detail==="undock",c=we.smoothstep(t.p,0,l?.32:.52),u=Math.hypot(t.from.x,t.from.y)>65e-5&&!l,h=we.lerp(t.from.z,l?.022:.003,o),m=u?we.lerp(we.lerp(t.from.z,Math.min(.013,t.from.z),c),.003,we.smoothstep(t.p,.52,1)):h;this.offset.set(t.from.x*(1-c),t.from.y*(1-c),m).applyQuaternion(na),this.heading.copy(cc).multiplyScalar(l?1:-1)}else if(s<=t.last||t.p===1)this.anchor=t.target,this.offset.copy(t.end).addScaledVector(t.v,-s),this.heading.copy(t.v);else if(this.anchor=t.origin,this.offset.copy(t.from).addScaledVector(t.u,Math.min(r,t.first)),this.heading.copy(t.u),r>t.first){const o=r-t.first;let l=0;for(;l<79&&t.arc[l+1]<o;)l++;const c=(l+(o-t.arc[l])/(t.arc[l+1]-t.arc[l]||1))/80;this.offset.addScaledVector(t.u,t.cut*c*(2-c)).addScaledVector(t.v,t.cut*c*c),this.heading.lerp(t.v,c).normalize()}const a=2*Math.min(t.p,1-t.p);if(this.speed=a>0?4*i*t.length/(t.duration*a*a):0,this.locate(),t.p===1)return this.route=null,this.stopMotion(),t.target}move(e,t,i){const r=e.lengthSq()>0;if(!r&&this.velocity.lengthSq()<1e-12){this.stopMotion();return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const s=this.stepSpeed*(i?4:1);let a,o;if(r){a=e.clone().normalize();const c=s*Math.min(1,e.length()),u=this.velocity.length(),h=t>0&&t<.06&&u>0?1-Math.exp(-t*12):1;this.velocity.lerp(a.clone().multiplyScalar(c),h),o=this.velocity.length(),a.copy(this.velocity).divideScalar(Math.max(1e-12,o))}else{const c=Math.exp(-t*16);if(this.velocity.multiplyScalar(c),o=this.velocity.length(),o<s*.015||o<1e-6){this.stopMotion();return}a=this.velocity.clone().divideScalar(o)}this.heading.copy(a);let l=Math.min(o*t,Wt*2e7);for(const c of nn){if(!js(c))continue;const u=c.delta.dot(a);if(u<=0)continue;const h=c.r*(c.id==="hole"?1.18:c.id==="haumea"?1.4:1.002),m=c.delta.lengthSq()-u*u;m<h*h&&(l=Math.min(l,Math.max(0,u-Math.sqrt(h*h-m))))}if(!this.cabin&&this.anchor===ue.station){const c=ny.clone().sub(this.offset),u=c.dot(a);if(u>0&&this.stationLocal.z>.00902&&c.addScaledVector(a,-Math.min(l,u)).length()<75e-5)return this.offset.addScaledVector(a,Math.min(l,Math.max(0,u-75e-5))),this.stopMotion(),this.locate(),"board";const h=a.clone().applyQuaternion(Uu);l=Math.min(l,zd(this.stationLocal,h,.0022,-.0137,.0058),zd(this.stationLocal,h,.00118,.0057,.00902))}if(this.offset.addScaledVector(a,l),this.cabin&&this.anchor===ue.station){this.offset.applyQuaternion(Uu),this.offset.x=we.clamp(this.offset.x,-735e-6,735e-6),this.offset.y=we.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z);const c=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568)),h=(this.offset.z>.0054?62e-5:75e-5+6e-4*we.smoothstep(c,24e-5,95e-5))/Math.hypot(this.offset.x,this.offset.y);h<1&&(this.offset.x*=h,this.offset.y*=h),this.offset.applyQuaternion(na)}this.speed=l/(t||1),l<1e-9&&!r&&this.stopMotion(),this.locate()}}const sy=Math.sqrt(27)/2;function ay(n=768,e=512){const t=new Uint16Array(n*e*4),i=Xp.toHalfFloat,r=4*Math.PI/(e-1),s=r/4;for(let o=0;o<n;o++){const l=2*o/(n-1)-1,c=sy*Math.exp(4*l*Math.abs(l));let u=0,h=1,m=4*Math.PI,f=0,_=0;for(let S=0;S<e;S++){const d=S*r;if(t[(S*n+o)*4]=i(u),!(d>=m))for(let p=0;p<4;p++){const v=1.5*u*u/c-u,g=u+s*h/2,x=h+s*v/2,M=1.5*g*g/c-g,b=u+s*x/2,T=h+s*M/2,C=1.5*b*b/c-b,y=u+s*T,w=h+s*C,E=1.5*y*y/c-y,R=u;u+=s*(h+2*x+2*T+w)/6,h+=s*(v+2*M+2*C+E)/6;const D=Math.atan2(u*Math.sqrt(Math.max(0,1-u/c)),h);for(;_<e&&_*Math.PI/2/(e-1)<=D;){const z=(_*Math.PI/2/(e-1)-f)/Math.max(1e-10,D-f);t[(_*n+o)*4+1]=i(d+s*(p+z)),_++}if(f=D,u<0||u>c){u=u<0?0:c,m=d+s*(p+(u-R)/Math.max(1e-10,Math.abs(h*s))*Math.sign(h));break}}}for(let S=0;S<e;S++)t[(S*n+o)*4+2]=i(m)}const a=new uo(t,n,e,Zn,vs);return a.minFilter=a.magFilter=Nn,a.needsUpdate=!0,a}const oy=`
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
    // Elongate azimuthal coordinates for silky relativistic plasma filaments
    vec2 uv=vec2(a/(2.*pi)-phase*.16,r*.11);
    float cloud=textureLod(noise,vec2(uv.x*.75,uv.y),lod+1.).g;
    float strands=textureLod(noise,vec2(uv.x*1.3,r*.78+cloud*.042),lod).r;
    float grain=textureLod(noise,vec2(uv.x*2.4,r*2.1+.05*strands),lod).g;
    float phaseR=r*74.+6.5*cloud+sin(a*2.-phase)*2.2+1.2*strands;
    float detail=1.-smoothstep(.2,2.5,lod);
    float stream=.88+.22*detail*sin(phaseR)+.12*detail*cos(phaseR*2.15);
    float inner=smoothstep(1.21,1.47,r);
    float veins=textureLod(noise,vec2(uv.x*2.1,r*.24+cloud*.07),lod).g;
    stream*=.36+2.05*veins+detail*.36*grain;
    float outer=1.-smoothstep(2.72,4.85,r);
    float hot=pow(2.34/max(1.54,r),1.53);
    float flux=inner*outer*hot*beam*stream*(.3+1.8*cloud+.55*strands+.95*grain);
    // Relativistic Doppler color shift: approaching side blue-white, receding side deep amber-red
    float shift=clamp((beam-.64)/.74,0.,1.);
    vec3 cool=mix(vec3(.88,.24,.06),vec3(1.,.52,.22),shift);
    vec3 warm=mix(vec3(1.,.80,.55),vec3(.88,.95,1.),shift*.58);
    vec3 color=mix(cool,warm,smoothstep(.06,1.4,flux));
    return color*flux*1.86;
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
  }`,ly=`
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
    vec2 center=vec2(.647,.358),axes=vec2(.024,.037);
    vec2 p=(q-center)/axes;
    float r=length(p);
    if(r<1.95){
      vec2 flow=vortex(q,center,axes,.52);
      float cloud=turbulence(vec3((flow-center)*240.,time*.16));
      float fine=turbulence(vec3((flow-center)*520.,time*.28));
      vec3 scarlet=texture2D(day,flow+.0015*(cloud-.5)).rgb;
      float a=atan(p.y,p.x)-time*.46;
      float curl=sin(a*3.-r*24.+8.5*cloud)+.45*cos(a*6.-r*38.+5.*fine);
      float stream=smoothstep(.35,.92,r)*(1.-smoothstep(1.1,1.72,r));
      float collar=exp(-pow((r-.98)*4.8,2.));
      scarlet=scarlet*(.72+.62*cloud+.16*curl)+vec3(.28,.11,.03)*pow(max(0.,curl),2.5)*stream;
      scarlet=mix(scarlet,vec3(.96,.88,.78)*(.75+.4*fine),collar*.28*(.5+.5*sin(a*2.+cloud*6.)));
      scarlet+=vec3(.16,.035,.006)*(1.-smoothstep(.08,.48,r));
      base=mix(base,scarlet,1.-smoothstep(.88,1.76,r));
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
`,Om={transparent:!0,depthWrite:!1,blending:ur},cy=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function uy(n,e){return new En({...Om,side:rn,forceSinglePass:!0,uniforms:{time:n},vertexShader:cy+e+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function hy(n,e){const t=uy(e,`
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
    `),i=new At,r=[],s=[];for(const o of[-2,-1,1,2])for(let l=0;l<=800;l++){const c=r.length/3;for(let u=0;u<=3;u++){const h=c+u;l&&u&&s.push(h-5,h-4,h-1,h-1,h-4,h),r.push(l*Math.PI/400,u/3,o)}}i.setAttribute("position",new st(r,3)),i.setAttribute("polar",i.attributes.position),i.setIndex(s);const a=new Mt(i,t);return a.frustumCulled=!1,n.add(a),a}function fy(n,e){const t=new Uint8Array(262144);let i=295;for(let o=0;o<t.length;o++)t[o]=(i=Math.imul(i,1664525)+1013904223)>>>24;const r=new uo(t,256,256);r.wrapS=r.wrapT=hr,r.magFilter=r.minFilter=Nn,r.needsUpdate=!0;const s=new En({...Om,uniforms:{time:e,noise:{value:r},samples:{value:9}},vertexShader:`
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
        // Crisp multi-stranded magnetic plasma loops and coronal rain filaments
        float strandA=1.-smoothstep(.015,.22,shell);
        float strandB=1.-smoothstep(.012,.16,abs(dist-.82));
        float braid=.62+.38*sin(11.*x+14.*y+seed+age*9.5);
        float wave=(strandA*.85+strandB*.52)*braid;
        float crest=length(vec2(x/(.58*span),(y-top)/.16));
        float cap=(1.-smoothstep(.22,1.12,crest))*blast*(1.-fall);
        float jet=(1.-smoothstep(.022,.22,abs(x)))*(1.-smoothstep(.03,top+.06,y));
        float energy=(wave*(.52+.48*y)+cap*.68+jet*(.22+1.65*exp(-abs(age-.28)*16.)));
        energy*=(1.-smoothstep(.68,.98,abs(p.x)))*max(0.,.74-z*z*1.75)*smoothstep(.01,.11,p.y)*(1.-smoothstep(.80,.98,p.y));
        float glow=energy*(.28+1.65*smoothstep(.22,.76,n.z))*(1.-.42*fall);
        color+=vec3(1.,.14,.012)*glow+vec3(.45,.52,.08)*glow*glow;
        color+=vec3(1.,.90,.54)*smoothstep(.76,1.38,glow);
      }
      gl_FragColor=vec4(color*stepSize*1.68,life);
      #include <logdepthbuf_fragment>
    }`}),a=new dr(new en(1,1,1),s,16);return a.frustumCulled=!1,n.add(a),a}function lh(n){const e={value:1};return n.traverse(t=>{const i=t.material;!i||!i.depthTest||(i.onBeforeCompile=r=>{r.uniforms.kmPerUnit=e,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),e}const mi=we.smoothstep,Nu=$(),Ni=$(),Aa=new Gt,Od=new nt;function of(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}const Fu=new Map;function dy(n,e){const t=n*13+e;if(Fu.has(t))return Fu.get(t);const i=new ds(1,n),r=i.attributes.position,s=$(),a=of(71+e),o=[];for(let u=0;u<12;u++)o.push([$().setFromSphericalCoords(1,Math.acos(2*a()-1),a()*6.283),.08+a()*.32]);const l=[];for(let u=0;u<r.count;u++){s.fromBufferAttribute(r,u);const{x:h,y:m,z:f}=s;let _=1+.097*Math.sin(4*h+3*f+e)*Math.cos(2*m-1)+.067*Math.sin(6*m-5*f);_+=.028*Math.sin(12*h+4*f)*Math.cos(7*m+e)+.014*Math.cos(24*f+13*h);for(const[d,p]of o){const v=s.distanceTo(d)/p;v<1.28&&(_+=p*(.07*(1-mi(Math.abs(v-1),0,.29))-.24*(1-mi(v,.26,1))))}const S=Math.max(.26,.76+(_-1)*1.82+.08*Math.sin(22*m+10*f));l.push(S,S,S),r.setXYZ(u,...s.multiplyScalar(_))}i.setAttribute("color",new st(l,3)),i.deleteAttribute("normal");const c=b_(i,1e-4);return c.computeVertexNormals(),Fu.set(t,c),c}function km(n,e,t,i){const r=[],s=new Bt({vertexColors:!0,roughness:t?.55:.94,metalness:t?.14:.04,bumpMap:i,bumpScale:t?.12:.18});for(const a of[3,10])for(let o=0;o<3;o++){const l=new dr(dy(a,o),s,a===3?e:56);l.frustumCulled=!1,l.instanceMatrix.setUsage(fr),n.add(l),r.push(l)}return{clear(){for(const a of r)a.count=0},draw(a,o,l,c,u,h,m){const f=r[a%3+(u>h*.026?3:0)];if(f.count>=f.instanceMatrix.count)return;const _=a*.75487766%1;Aa.position.set(o,l,c),Aa.quaternion.copy(m),Aa.scale.set(u*(.76+.36*_),u*(.55+.45*(a*.317%1)),u*.92),Aa.updateMatrix(),f.setMatrixAt(f.count,Aa.matrix),Od.setHex(t?[13753314,9149356,16771788,12506079][a%4]:[11835261,9538438,7628385,13678237][a%4]),f.setColorAt(f.count++,Od.multiplyScalar(.66+.38*_))},flush(){for(const a of r)(a.visible=a.count>0)&&(a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0)}}}function Bm(n){return new zn().setFromEuler(new wn(n()*6,n()*6,n()*6))}function py(n,e,t,i){const r=of(129),s=new wt,a=[],o=[],l=[],c=km(s,590,!0,i);for(let h=0;h<41e3;h++){const m=r()*6.283,f=1.18+r()*1.12;if(f>1.93&&f<2.01||Math.sin(f*122)>.83&&r()<.8)continue;const _=$(f*Math.cos(m),f*Math.sin(m),(r()+r()-1)*.055);a.push(..._),o.push(.94,.87,.75),h<19200&&l.push({p:_,size:.0014+.013*r()**6,q:Bm(r)})}const u=t(s,a,o,2.7);return n.add(s),()=>{Ni.copy(e.delta).multiplyScalar(-1/e.r).applyAxisAngle(Nu.set(0,0,1),-.2).applyAxisAngle(Nu.set(1,0,0),1.24);const h=Math.hypot(Ni.x,Ni.y),m=Math.hypot(Ni.z,Math.max(0,1.18-h,h-2.3)),f=1-mi(m,.035,.45);if(s.visible=f>0,n.material.uniforms.strength.value=1-f*.98,!!s.visible){u.material.opacity=.84*f,s.rotation.z=bn.time*.006,Ni.applyAxisAngle(Nu.set(0,0,1),-s.rotation.z),c.clear();for(let _=0;_<l.length;_++){const{p:S,size:d,q:p}=l[_],v=S.distanceToSquared(Ni);if(v>.48||v>d*d*42e3)continue;const g=Math.sqrt(v),x=f*(1-mi(g,.36,.69))*mi(g/d,1.05,2.6);x>.01&&c.draw(_,S.x,S.y,S.z,d*x,g,p)}c.flush()}}}const ch=tf(2.1),Vm=tf(3.28);function my(n){const e=Math.hypot(n.x,n.z);return Math.hypot(n.y,Math.max(0,ch-e,e-Vm))}function gy(n,e,t){const i=of(837),r=[],s=[],a=new wt;n.add(a);for(let f=0;f<16200;f++){const _=6.283*i(),S=(ch+i()*(Vm-ch))/Cn;r.push(Math.cos(_)*S,(i()+i()-1)*.103,Math.sin(_)*S),s.push(.83,.68,.53)}const o=e(a,r,s,2.85),l=lh(a),c=[];function u(f,_){const S=new wt,d=[],p=km(S,240,!1,t);for(let g=0;g<520;g++){const x=$(i()*2-1,i()*2-1,i()*2-1);d.push({p:x,q:Bm(i),r:.002+.039*i()**5})}n.add(S);const v=Math.min(1e3,1060/f);S.scale.setScalar(f*v),lh(S).value=1/v,c[_]={group:S,field:p,seeds:d,radius:f}}const h=[18e5,9e4,4200,210,11],m=f=>f-2*Math.floor((f+1)*.5);return(f,_)=>{const S=ue.sun,d=S.d/Cn;if(a.visible=d<32,!a.visible){for(const g of c)g&&(g.group.visible=!1);return}const p=1260/Math.max(3,d);a.scale.setScalar(p),a.position.copy(S.delta).multiplyScalar(p/Cn),l.value=Cn/p;const v=my(S.delta);o.material.opacity=(.14+.57*f+.66*(1-mi(v,13e4,19e5)))*(1-mi(d,17,32));for(let g=0;g<h.length;g++){const x=h[g],M=(1-mi(v,1e5+x*.09,32e4+x*.47))*(1-mi(_/x,.35,2.5))*(1-f);if(M<=0){c[g]&&(c[g].group.visible=!1);continue}c[g]||u(x,g);const{field:b,group:T,seeds:C}=c[g];T.visible=!0,Ni.copy(S.delta).divideScalar(x),b.clear();for(let y=0;y<C.length;y++){const{p:w,r:E,q:R}=C[y],D=m(Ni.x+w.x),z=m(Ni.y+w.y),L=m(Ni.z+w.z),O=D*D+z*z+L*L;if(O>1)continue;const X=Math.sqrt(O),k=(1-mi(X,.63,1))*mi(X/E,1.2,3.6),Q=g===h.length-1?1:.48;k>.02&&b.draw(y,D,z,L,E*k*M*Q,X,R)}b.flush()}}}function vy(n){const e=new kh,t=new Mt(new Tt(10,48,32),new En({side:Kt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec3 dir;
      void main(){
        vec3 d=normalize(dir);
        float sun=dot(d,normalize(vec3(-.55,.75,.5)));
        vec3 c=vec3(.012,.018,.034);
        c+=vec3(.12,.3,.62)*smoothstep(-.05,-.75,d.y);
        c+=vec3(.42,.66,.95)*exp(-pow((d.y+.12)*11.,2.))*.7;
        c+=vec3(1.,.93,.8)*(14.*smoothstep(.985,.995,sun)+.5*pow(max(0.,sun),24.));
        gl_FragColor=vec4(c,1.);
      }`}));e.add(t);const i=new ac(n),r=i.fromScene(e,.02).texture;return i.dispose(),t.geometry.dispose(),t.material.dispose(),r}function zu(n,e,t=.5){e&&n.traverse(i=>{i.material?.isMeshStandardMaterial&&(i.material.envMap=e,i.material.envMapIntensity=t)})}let Hm=4;const xy=new Jh,Ou=new Map,_y={"8k_earth_daymap.jpg":"earth_daymap","4k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},uh=new Map;function kd(n){for(const e of n||[])uh.get(e)?.()}function ri(n){if(!Ou.has(n)){const e=_y[n],t="./maps/"+n,i=e?new mn:xy.load(t);if(e){let r=!1,s=!1;const a=c=>{i.image&&i.dispose(),i.image=c,i.needsUpdate=!0},o=()=>{if(r=!0,!s)return;uh.delete(i);const c=new Image;c.fetchPriority="low",c.onload=()=>a(c),c.src=t};uh.set(i,o);const l=new Image;l.fetchPriority="high",l.onload=()=>{a(l),s=!0,r&&o()},l.onerror=()=>{s=!0,o()},l.src="./maps/preview/"+e+".webp"}i.colorSpace=Rn,i.wrapS=hr,i.anisotropy=Hm,Ou.set(n,i)}return Ou.get(n)}const zi=n=>ri("2k_"+n+".jpg"),ia=new Tt(1,112,72),ra=new sn(2,2),Fn={transparent:!0,depthWrite:!1,blending:ur},so={value:0};function Xt(n,e,t){const i=new Mt(e,t);return n.add(i),i}const yy=`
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
}`;function Hi(n,e,t={}){return new En({uniforms:{time:so,...n},vertexShader:yy,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${e}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...t})}const Gm=jt(256,256,n=>{const e=n.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([t,i])=>e.addColorStop(t,"rgba(255,255,255,"+i+")")),n.fillStyle=e,n.fillRect(0,0,256,256)});function Lr(n,e,t,i=1){const r=new Bh(new Ac({...Fn,map:Gm,color:e,opacity:i}));return r.scale.setScalar(t),n.add(r),r}function go(n=837){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Gi(n,e,t,i){const r=new At;r.setAttribute("position",new st(e,3)),r.setAttribute("color",new st(t,3));const s=new ea(r,new hs({...Fn,vertexColors:!0,map:Gm,size:i,sizeAttenuation:!1}));return n.add(s),s}function hh(n,e,t,i,r,s){const a=Math.round(i*s.haze)*3;return Gi(n,e.slice(0,a),t.slice(0,a).map(o=>o/s.haze),r)}function My(n){n.background=new nt(132368);const e=new wt;n.add(e);const t=Xt(e,ia,new Pt({map:zi("stars_milky_way"),side:Kt,depthWrite:!1,color:11255803}));t.scale.setScalar(4900),t.rotation.set(.16,1.1,-.48),t.renderOrder=-100;const i=go(),r=[],s=[];for(let a=0;a<17500;a++){r.push(...$().setFromSphericalCoords(4250,Math.acos(2*i()-1),i()*6.283));let o=.15+Math.pow(i(),6)*1.8;s.push(o*(.55+i()*.55),o*.85,o*(.65+i()*.8))}Gi(e,r,s,3.25),Gi(e,r.slice(0,651),s.slice(0,651),7);for(const[a,o,l,c,u,h,m]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const f=Xt(e,ra,Hi({pic:{value:ri(a+".jpg")},opacity:{value:m}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,Fn));f.position.set(o,l,c).setLength(3e3),f.lookAt(0,0,0),f.scale.set(u*3e3,h*3e3,1),f.renderOrder=-4}return e.renderOrder=-100,e.traverse(a=>{a.material&&(a.material.transparent=!1,a.material.depthTest=!1,a.material.depthWrite=!1)}),e}const Wm=`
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
`,Sy={mars:[.4,.23,.13],venus:[.62,.5,.27],titan:[.85,.47,.12],uranus:[.16,.44,.5],neptune:[.1,.24,.68],pluto:[.05,.11,.22],saturn:[.27,.22,.13]},by=["moon","mercury","callisto"],wy=["mars","ganymede","pluto","ceres","eris","makemake","haumea"],Bd=.132;function Ey(n){const e=[];for(const a of ro){const o=ue[a].orbit,l=Math.hypot(o.offset.x,o.offset.z)/Cn;for(let c=0;c<192;c++)for(const u of[c,c+1]){const h=u*Math.PI/96;e.push(l*Math.cos(h),o.offset.y/Cn,l*Math.sin(h))}}const t=new At;t.setAttribute("position",new st(e,3));const i=new Pc(t,new _s({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));n.add(i);const r=new Wi(.991,1.01,128),s=new Mt(r,new Pt({side:rn,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,n.add(s),s}function Ty(n,e,t){const{id:i}=e,r=i==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let a;i==="tris"?a=zi("mercury"):i==="jupiter"?a=ri("jupiter-opal.jpg"):r?a=ri(t.earth):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(i)?a=ri(i+".webp"):a=zi({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[i]||i);const o=Hi({polarNight:{value:!1},nearby:{value:0},moon:{value:by.includes(i)},rocky:{value:wy.includes(i)},ice:{value:i==="uranus"||i==="neptune"},air:{value:$(...Sy[i]||[0,0,0])},rings:{value:i==="saturn"?ri("2k_saturn_ring_alpha.png"):null},tris:{value:i==="tris"},io:{value:i==="io"},europa:{value:i==="europa"},sunA:{value:$(1,0,0)},sunB:{value:$(-1,0,0)},sunC:{value:$(0,1,0)},day:{value:a},night:{value:r?zi("earth_nightmap"):null},clouds:{value:r?ri(t.clouds):null},tint:{value:new nt(s[i]||16777215)},earth:{value:r},saturn:{value:i==="saturn"},jupiter:{value:i==="jupiter"}},`
    ${Wm}
    uniform bool moon,rocky,ice,tris,io,europa; uniform vec3 air; uniform sampler2D rings; uniform float nearby;
    uniform vec3 sunA,sunB,sunC;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${ly}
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
        // Long light paths redden the band where day meets night.
        atmosphere+=vec3(.46,.15,.035)*exp(-pow((sun-.05)*8.5,2.))*(.22+.78*fresnel);
        atmosphere+=texture2D(night,uv).rgb*(1.-smoothstep(-.27,.1,sun))*1.6;
      }else if(jupiter){
        // Warm golden-amber upper-troposphere haze + subtle polar blue scatter
        float polarHaze=smoothstep(.45,.95,abs(n.y));
        atmosphere=mix(vec3(.24,.18,.10),vec3(.12,.22,.42),polarHaze)*pow(fresnel,3.2)*smoothstep(-.25,.5,sun);
      }else if(io){
        // Volcanic sulfur plumes and glowing lava calderas visible on the night side
        float hotspot=smoothstep(.76,.92,turbulence(n*16.))*smoothstep(.55,.85,albedo.r-albedo.b);
        float pulse=.75+.25*sin(time*2.2+n.x*20.);
        atmosphere=vec3(.22,.16,.04)*pow(fresnel,3.5)*max(0.,sun)+vec3(1.6,.34,.04)*hotspot*pulse*(.35+1.1*(1.-smoothstep(-.15,.25,sun)));
      }else if(europa){
        // Specular icy crust glint and faint blue water-vapor rim
        float iceSpec=pow(max(0.,dot(reflect(-light,n),eye)),32.)*.32;
        atmosphere=vec3(.18,.34,.54)*pow(fresnel,3.4)*max(0.,sun)+vec3(.78,.88,1.)*iceSpec*smoothstep(.25,.7,albedo.g);
      }else{
        // Haze scatters a little past the terminator, then fades into night.
        atmosphere=air*pow(fresnel,3.)*smoothstep(-.16,.42,sun);
      }
      if(saturn){
        vec3 axis=normalize(vec3(-.18,.92,.34));
        float d=-dot(n,axis)/dot(light,axis);
        float r=length(n+light*d);
        // Project the real ring profile, including the Cassini Division.
        if(d>0.&&r>1.18&&r<2.3)sun*=1.-.82*texture2D(rings,vec2((r-1.18)/1.12,.5)).a;
      }
      vec3 lit=albedo*(vec3(.023,.033,.057)+1.32*pow(max(0.,sun),.73))+atmosphere;
      if(tris){
        // Real-time trinary illumination from Alpha, Beta and Proxima:
        // scorching chaotic-era day side, icy obsidian night side with crisp polar circuitry.
        float sA=max(0.,dot(n,normalize(sunA)));
        float sB=max(0.,dot(n,normalize(sunB)));
        float sC=max(0.,dot(n,normalize(sunC)));
        float relief=turbulence(n*10.5);
        float crust=smoothstep(.34,.68,relief);
        vec3 rock=mix(vec3(.07,.08,.11),vec3(.24,.22,.20),albedo.g)*(.65+.7*crust);
        vec3 trinary=vec3(1.15,.92,.66)*pow(sA,.8)+vec3(1.05,.52,.19)*pow(sB,.85)+vec3(.92,.2,.08)*pow(sC,.9);
        float heat=clamp(sA*.7+sB*.65+sC*.4,0.,1.4);
        vec3 atmo=(vec3(.12,.38,.78)+vec3(.88,.42,.12)*smoothstep(.35,1.1,heat))*pow(fresnel,2.6)*(.25+.85*heat);
        vec2 grid=abs(fract(uv*vec2(140.,70.))-.5);
        float trace=pow(1.-min(grid.x,grid.y),42.);
        float nightMask=1.-smoothstep(.04,.35,heat);
        float polar=smoothstep(.65,.94,abs(n.y));
        float pulse=pow(.5+.5*sin(uv.x*90.+time*1.5-uv.y*42.),10.);
        lit=rock*(vec3(.025,.035,.06)+trinary*1.38)+atmo;
        lit+=vec3(.18,.78,.98)*trace*(.16+.55*nightMask+.75*polar)*crust;
        lit+=vec3(1.,.64,.24)*trace*pulse*(.28*nightMask+.65*polar);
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
        }else if(rocky){
          float grit=turbulence(local*1480.);
          lit*=max(.3,1.+nearby*((f-.5)*.95+(grit-.5)*.5));
        }else if(ice){
          float streak=turbulence(local*vec3(9.,9.,150.)+vec3(time*.05,turbulence(local*21.)*3.,0.));
          lit*=1.+nearby*(streak-.5)*.42;
          lit+=nearby*vec3(.72,.86,1.)*smoothstep(.62,.84,streak)*max(0.,sun)*.3;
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
    }`);o.transparent=!1,o.depthTest=!0,o.depthWrite=!0,o.blending=ki,n.userData.maps=[a,o.uniforms.night.value,o.uniforms.clouds.value].filter(Boolean);const l=Xt(n,ia,o);l.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[i]??.75,i==="jupiter"&&(l.rotation.x=-.205,l.scale.y=.935),i==="haumea"&&l.scale.set(1.38,.65,.84),r&&(l.rotation.x=1.03,Xt(n,ia,Hi({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...Fn,side:Kt})).scale.setScalar(1.021));let c;if(["saturn","uranus","haumea"].includes(i)){const S=i==="saturn",d=S?1.18:1.72,p=S?2.3:1.86,v=new Wi(d,p,240,1),g=v.attributes.position;for(let M=0;M<g.count;M++)v.attributes.uv.setXY(M,(Math.hypot(g.getX(M),g.getY(M))-d)/(p-d),.5);const x=Xt(n,v,Hi({rings:{value:ri("2k_saturn_ring_alpha.png")},strength:{value:S?1:.42}},`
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
      }`,{transparent:!0,side:rn,depthWrite:!1}));x.rotation.x=-1.24,S&&(c=py(x,e,Gi,zi("moon"))),n.rotation.z=i==="uranus"?1.33:.2}const u=i==="tris"?Iy(n):null,h=r?hy(l,so):null,m=i==="jupiter"?.022:r?.014:i==="moon"?.003:.011;let f=l.rotation.x,_=l.rotation.y;n.userData.tick=()=>{if(o.uniforms.nearby.value=1-we.smoothstep(e.d/e.r,1.035,1.68),l.rotation.y=_+bn.time*m,l.rotation.x=f,h&&(h.visible=e.d/e.r<7,o.uniforms.polarNight.value=n.userData.focus?.[1]>.8),n.userData.focus){const[S,d]=n.userData.focus;if(l.rotation.set(Math.atan(Math.tan((d-.5)*Math.PI)*l.scale.y),(.25-S)*Math.PI*2,0),n.userData.approachFrom){const{rotation:p,path:v}=n.userData.approachFrom;v.p>=.43?n.userData.approachFrom=null:l.quaternion.slerp(p,1-we.smootherstep(v.p,0,.43))}!n.userData.approachFrom&&(i==="mars"||i==="jupiter"||!n.userData.holdFocus)&&(f=l.rotation.x,_=l.rotation.y-bn.time*m,n.userData.holdFocus||(n.userData.focus=null))}i==="tris"&&(o.uniforms.sunA.value.subVectors(ue.alpha.p,e.p),o.uniforms.sunB.value.subVectors(ue.beta.p,e.p),o.uniforms.sunC.value.subVectors(ue.proxima.p,e.p)),c?.(),u?.(so.value)}}let Ai;function Ay(){if(Ai)return Ai;const n=go(412),e=Float32Array.from({length:2048},()=>.09+.82*n()),t=new Uint8Array(256*256);for(let i=0;i<256;i++)for(let r=0;r<256;r++){let s=5,a=5;for(let o=(i>>3)-1;o<=(i>>3)+1;o++)for(let l=(r>>3)-1;l<=(r>>3)+1;l++){const c=((o&31)*32+(l&31))*2,u=(l+e[c]-r/8)**2+(o+e[c+1]-i/8)**2;a=Math.min(a,Math.max(s,u)),s=Math.min(s,u)}t[i*256+r]=255*Math.min(1,(Math.sqrt(a)-Math.sqrt(s))*2.8)}return Ai=new uo(t,256,256,co),Ai.generateMipmaps=!0,Ai.wrapS=Ai.wrapT=hr,Ai.minFilter=sr,Ai.magFilter=Nn,Ai.needsUpdate=!0,Ai}function Ry(n,e,t){const i=e.id==="sun",r={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[e.id]||16741912;Lr(n,r,6.8,1);const s=Lr(n,16768940,19,.59),a=i?ri("sun-detail.jpg"):zi("sun");i&&(a.anisotropy=1,a.wrapT=qa,n.userData.maps=[a]);const o=Array.from({length:11},()=>new Ft),l=Xt(n,ia,Hi({spots:{value:o},cells:{value:i?Ay():null},closeUp:{value:0},pic:{value:a},tint:{value:new nt(r)},solar:{value:i}},`
    uniform sampler2D pic;
    ${Wm}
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
        vec2 flow=uv+vec2(time*.012,-time*.008)+.008*vec2(sin(uv.y*22.+time*.7),cos(uv.x*26.-time*.5));
        float g1=texture2D(pic,flow*1.8).g;
        float g2=texture2D(pic,flow*4.3-vec2(time*.018,0.)).r;
        float plasma=clamp(.42*convection.g+.38*g1+.35*g2,0.,1.);
        vec3 core=mix(tint*.35,tint*1.38+vec3(.45,.36,.22),smoothstep(.15,.85,plasma));
        float limb=pow(1.-mu,3.2);
        vec3 c=core*(.55+.52*pow(mu,.55))+tint*limb*1.35+vec3(1.,.94,.82)*pow(plasma,4.)*.65;
        gl_FragColor=vec4(vec3(1.)-exp(-1.15*c),1.);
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
            float radius=(k==0?.0125:.0085+.0095*fract(i*.339+.61))*(.62+.38*life);
            float a=.51*sin(seed);
            vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*(d*vec2(1.87,1.))/radius;
            float px=min(.26,pixel/radius);
            float cluster=spot(p,seed,px)*spot((p-vec2(1.57,.37))/.63,seed+3.,px);
            cluster*=spot((p+vec2(.64,.82))/.38,seed+1.,px)*spot((p-vec2(2.01,-.37))/.31,seed+2.,px);
            dark*=mix(1.,cluster,life);
            // Bright magnetic faculae halo around active sunspot groups
            float faculae=exp(-length(p-vec2(.6,.1))*.95)*smoothstep(.35,.85,cluster)*life;
            blaze+=faculae*.32;
            // Paired flare ribbons brighten rapidly, separate and then decay.
            float t=(age-.46)*18.;
            float burst=smoothstep(-.23,.02,t)*exp(-max(t,0.)*1.25);
            vec2 v=p-vec2(.81,.06);
            float braid=rockNoise(vec3(v*6.,seed+time*.6));
            float curl=v.y+.27*sin(v.x*2.+seed)+.19*sin(v.x*4.+seed)+.26*(braid-.5)+.08*(grains-.4);
            float ribbons=abs(abs(curl)-(.24+.23*clamp(t,0.,2.)));
            float kern=exp(-abs(v.x)*.94);
            blaze+=burst*(exp(-ribbons*13.)*kern*(8.5+braid*20.)+
              exp(-length(v)*1.41)*1.45+exp(-.68*length(v))*.88);
          }
        }
        vec3 c=mix(vec3(.43,.023,.001),vec3(1.5,.54,.042),smoothstep(.06,.73,flux));
        c+=vec3(.98,.77,.35)*(activity*.88+smoothstep(.65,1.,flux));
        c=mix(c,vec3(1.28,.78,.24)*(.29+.95*flux)*(.59+flux),closeUp*.76);
        c*=dark*(.38+.62*pow(mu,.67));
        c+=vec3(1.,.57,.21)*blaze+vec3(.38,.68,1.)*max(0.,blaze-1.02);
        c+=vec3(1.,.49,.12)*pow(1.-mu,10.)*(.52+medium);
        // Filmic roll-off prevents harsh yellow clipping while preserving fiery plasma contrast
        c=vec3(1.)-exp(-1.12*c);
        gl_FragColor=vec4(c,1.);
      }
      #include <colorspace_fragment>
    }`));if(!i){const h=Xt(n,ra,Hi({tint:{value:new nt(r)}},`
      uniform vec3 tint;
      void paintSurface(){
        vec2 p=(vUv-.5)*4.2;
        float r=length(p);
        if(r<.92||r>2.05)discard;
        float a=atan(p.y,p.x);
        float h=max(0.,r-1.);
        float rays=.62+.24*sin(a*7.+time*.9)+.16*cos(a*13.-time*1.3)+.12*sin(a*23.+time*2.1);
        float e=(exp(-h*9.5)*.95+exp(-h*3.2)*.26)*rays;
        vec3 c=mix(tint,vec3(1.,.96,.88),exp(-h*14.));
        gl_FragColor=vec4(c,min(1.,e)*smoothstep(.92,1.,r)*(1.-smoothstep(1.62,2.05,r)));
      }`,Fn));n.userData.tick=m=>{l.rotation.y=m*.024;const f=n.position.length()/Math.max(1e-6,n.scale.x);s.visible=e.d>38*e.r,h.visible=f<48,h.visible&&(h.lookAt(0,0,0),h.scale.setScalar(2.05/Math.sqrt(Math.max(.04,1-1/(f*f)))))};return}const c=Xt(n,ra,Hi({pic:{value:zi("sun")}},`
    uniform sampler2D pic;
    void paintSurface(){
      vec2 p=(vUv-.5)*3.8;
      float r=length(p);
      if(r<.94||r>1.88)discard;
      float a=atan(p.y,p.x)/6.2831853+.5;
      float h=max(0.,r-1.);
      float f=texture2D(pic,vec2(3.*a+.004*time,.41+.22*h)).g;
      float n=texture2D(pic,vec2(a+.004*f,.54-h*.07+sin(time*.3)*.02)).g;
      float rays=.31+.95*n+1.4*f;
      float energy=exp(-h*12.)*rays*.62+exp(-h*4.5)*rays*rays*.067+exp(-h*58.)*1.07;
      gl_FragColor=vec4(1.,.36+.17*exp(-h*20.),.092,min(1.,energy)*smoothstep(.94,1.,r)*(1.-smoothstep(1.58,1.88,r)));
    }`,Fn)),u=fy(n,so);n.userData.tick=h=>{for(let _=0;_<o.length;_++){const S=h*(.041+.025*(.37*_%1))+_*.287,d=Math.floor(S),p=_*5+d;o[_].set(_?(.15+_*.141+d*.381)%1:.25+.003*Math.sin(p),_?.49+.131*Math.sin(p):.503+.001*Math.cos(p),p,S-d)}const m=n.position.length()/n.scale.x,f=m<19;s.visible=!f,l.material.uniforms.closeUp.value=1-we.smoothstep(m,1.05,1.7),l.rotation.y=.14*Math.sin(bn.time*.026)+bn.time*.004,c.lookAt(0,0,0),c.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-1/(m*m)))),u.material.uniforms.samples.value=t.loops[m<1.65?0:1],u.visible=f,u.rotation.y=l.rotation.y}}function Cy(n){const e={value:1},t=Xt(n,ia,Hi({paths:{value:ay()},noise:{value:zi("sun")},sky:{value:zi("stars_milky_way")},origin:{value:n.position},unit:e},oy,{transparent:!0,side:Kt,depthWrite:!1}));t.scale.setScalar(12.1),t.renderOrder=80,n.userData.tick=()=>{e.value=n.scale.x;const i=Math.min(12.1*e.value,3200);t.scale.setScalar(i/e.value),t.position.copy(n.position).multiplyScalar((i/(12.1*e.value)-1)/e.value)}}function Py(n){const e=new wt,t=$(),i={value:0},r=go(97241),s=new Gt;n.add(e);function a(){for(const[o,l]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const c={pic:{value:ri(o+".jpg")},eye:{value:t},fade:i,tilt:{value:o==="m31"}},u=new En({...Fn,side:Kt,uniforms:c,vertexShader:`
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
        }`}),h=new dr(ra,u,128);h.frustumCulled=!1;for(let m=0;m<h.count;m++){const f=m<25?320:m<65?880:2400,_=(m<25?.055:m<65?.027:.014)*(.5+r()*.75);s.position.set(r()*f,r()*f,r()*f),s.rotation.z=r()*6.28,s.scale.set(_,_*l*(.38+.62*r()),f),s.updateMatrix(),h.setMatrixAt(m,s.matrix),h.setColorAt(m,new nt().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}e.add(h)}}return o=>{const l=ue.sun,c=Math.log1p(l.d/2e9),u=we.smoothstep(c,.012,1.8);e.visible=u>0,e.visible&&(e.children.length||a(),t.copy(l.delta).multiplyScalar(-c*1.14/l.d),i.value=u*(.59+.14*o))}}function Xm(n,e,t,i){const r=Math.min(1350,e.length/3),s=new pm().copy(ra);s.instanceCount=r;const a=(l,c,u)=>s.setAttribute(l,new nc(new Float32Array(c),u));a("center",e.slice(0,r*3),3),a("tint",t.slice(0,r*3),3),a("radius",Array.from({length:r},()=>24e-5+.001*i()**6),1);const o=Xt(n,s,new En({...Fn,uniforms:{gain:{value:0}},vertexShader:`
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
    }`}));return o.frustumCulled=!1,o}function Ly(n,e,t,i,r){const s=e.id==="m31",a=new wt;a.rotation.copy(uc[e.id]),n.add(a);const o=Xt(a,new Tt(1.38,36,22),new En({transparent:!0,depthWrite:!1,side:Kt,defines:{STEPS:r.galaxySteps},uniforms:{survey:{value:t},blue:{value:s}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 eye,ray;
      void main(){
        eye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
        ray=position-eye;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 eye,ray;
      uniform sampler2D survey;
      uniform bool blue;
      float bell(float x){return exp(-x*x);}
      void main(){
        vec3 d=normalize(ray);
        float center=-dot(eye,d);
        float r=length(eye+d*max(0.,center));
        float core=blue?.114:.32;
        float inside=1.-smoothstep(.72,1.8,length(eye));
        float halo=(bell(r/core)+.32*bell(r/(core*1.88)))*(1.-smoothstep(.85,1.29,r));
        halo*=smoothstep(-.89,.29,center);
        vec3 light=(blue?vec3(.73,.48,.23):vec3(.74,.68,.71))*halo*.58;
        light+=vec3(1.,.89,.65)*(.67*bell(r/.054)+1.48*bell(r/.015));
        float opacity=min(.98,halo*1.35);
        float slope=abs(d.z);
        float mid=-eye.z/(abs(d.z)<.00001?.00001:d.z);
        float span=blue?.076:.039;
        float a=max(0.,max(center-1.27,mid-span/max(slope,.00001)));
        float z=min(center+1.27,mid+span/max(slope,.00001));
        float stepLen=max(0.,z-a)/float(STEPS);
        if(stepLen>0.){
          for(int i=0;i<STEPS;i++){
            float t=z-(float(i)+.5)*stepLen;
            vec3 p=eye+d*t;
            float radius=length(p.xy);
            float height=bell(p.z/(blue?.033:.014));
            float edge=1.-smoothstep(.84,1.13,radius);
            float phase=atan(p.y,p.x)*2.+radius*13.;
            float ripple=sin(phase)+.4*sin(3.*phase+radius*14.);
            float ring=radius+.033*ripple;
            // Read survey colours in the original projection at each depth.
            vec2 plane=vec2(p.x,blue?.34*p.y+.94*p.z:.127*p.y+.992*p.z);
            vec2 uv=blue?vec2(.456,.51)+mat2(.56,-.83,.83,.56)*plane/2.64:
                         vec2(.50,.5)+mat2(.995,-.1,.1,.995)*plane/vec2(2.64,1.478);
            vec3 obs=texture2D(survey,uv).rgb;
            float scatter=height*edge*stepLen;
            float grain=sin(243.*ring+8.*ripple+3.*sin(30.*p.x+17.*p.y));
            float density=blue?.14+bell((ring-.59)/.074)+.36*bell((ring-.85)/.068):
                            .29+.6*bell((radius-.76)/.21);
            float lane=blue?bell((ring-.47)/.049):bell((radius-.77)/.127);
            float dust=lane*(1.+.42*grain)*scatter*(blue?6.:34.)*smoothstep(-.04,.12,center-t);
            vec3 trans=exp(-vec3(.76,1.,1.33)*dust);
            light*=trans;
            opacity=1.-(1.-opacity)*trans.g;
            vec3 stars=blue?vec3(.06,.13,.29)*density*(1.+.27*grain)+min(obs,vec3(.32))*2.1:
                            (vec3(.76,.64,.53)+obs)*density*(1.+.24*grain)*.23;
            light+=scatter*stars*(blue?3.3:4.2)*mix(1.,.35,inside);
          }
        }
        light*=mix(1.,.56,inside);
        gl_FragColor=vec4(1.-exp(-light),opacity);
        #include <colorspace_fragment>
        #include <logdepthbuf_fragment>
      }`,blending:yh,blendSrc:Mh,blendDst:Wa}));o.renderOrder=-2;const l=[],c=[],u=new nt;for(let _=0;_<56e3;_++){const S=i()<(s?.13:.39),d=i()*Math.PI*2,p=i()+i()+i()-1.5,v=S?i()**1.6*(s?.29:.54):s?(i()<.63?.59:.85)+p*.118-.035*Math.sin(2*d+p+7.7):.24+i()*.73,g=(i()+i()+i()-1.5)*(S?.045+.69*v:s?.048:.027);l.push(Math.cos(d)*v,Math.sin(d)*v,g),u.setHex(S||!s?i()<.35?16764050:16774122:i()<.13?16169983:i()<.46?11919103:4750846),c.push(...u.multiplyScalar(.14+.85*i()**4))}const h=Gi(a,l,c,3.1),m=hh(a,l,c,11250,16,r),f=Xm(a,l,c,i);n.userData.tick=()=>{const _=n.position.length()/n.scale.x,S=1-we.smoothstep(_,.56,2.9),d=we.smoothstep(1/_,.035,.36);h.material.opacity=(s?.43:.17)*d+.98*S,m.material.opacity=(s?.11:.028)*d+.125*S,m.material.size=15+36*S,f.visible=S>.01,f.material.uniforms.gain.value=S}}function Dy(n,e,t){const i=go(369),r=[],s=[];if(e.id==="milky"){for(let _=0;_<54e3;_++){const S=i()**.84,d=_%4*Math.PI/2+(S-.52)*5.6+(i()+i()-1)*(.57+.22/S)+.085*Math.sin(48*S+_%4),p=(i()+i()-1)*(.046+.2*Math.exp(-12*S));r.push(S*Math.cos(d),S*Math.sin(d),p);const v=new nt(S<.21?16768933:i()<.09?16742297:i()<.33?13626111:7970810);s.push(...v.multiplyScalar(.35+i()*.8))}Gi(n,r,s,3.3),hh(n,r,s,21e3,17,t).material.opacity=.085,Lr(n,16766626,.79,1.45),Lr(n,16772520,.24,1.3);const u=Lr(n,16757061,.092,2);u.position.x=.52;const h=Xt(n,new un(.026,.0024,6,36),new Pt({color:16760131}));h.position.x=.52;const m=jt(512,88,_=>{_.fillStyle="#ffdc88",_.font="bold 54px system-ui",_.textAlign="center",_.fillText(Ve("太阳 · 猎户臂"),256,64,478)}),f=new Bh(new Ac({map:m,transparent:!0,depthWrite:!1}));n.add(f),f.scale.set(.42,.073,1),f.position.set(.52,.111,.05),n.rotation.x=-.79,n.userData.tick=()=>{const _=ue.sun.d/Wt,S=Math.max(n.userData.approach||0,we.smoothstep(Math.log10(1+_),1.1,4.63));u.visible=h.visible=S>.34,f.visible=S>.52&&!n.userData.quiet;for(const d of n.children)d.isPoints&&(d.material.opacity=(d.material.size>5?.19:1.7)*S);for(const d of n.children)d.isSprite&&d!==f&&d!==u&&(d.visible=S>.12)};return}const a=ri(e.id+".jpg");if(uc[e.id])return Ly(n,e,a,i,t);const o=Xt(n,ra,Hi({mixPhoto:{value:1},pic:{value:a}},`
    uniform sampler2D pic;
    uniform float mixPhoto;
    void paintSurface(){
      vec2 p=abs(vUv*2.-1.);
      float alpha=(1.-smoothstep(.44,1.,length(p*.89)))*(1.-smoothstep(.65,1.,max(p.x,p.y)));
      vec3 rgb=texture2D(pic,vUv).rgb;
      float lum=dot(rgb,vec3(.23,.68,.09));
      float reveal=smoothstep(.002,.043,lum);
      rgb=max(vec3(0.),rgb-.002);
      gl_FragColor=vec4(rgb*2.1,alpha*mixPhoto*mix(.12,1.,reveal));
      #include <colorspace_fragment>
    }`,{...Fn,side:rn})),l={heic0506a:.694,heic0602a:.782}[e.id];o.scale.set(1.32,1.32*l,1);const c=()=>{const u=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});u.canvas.width=u.canvas.height=256,u.drawImage(a.image,0,0,256,256);const h=u.getImageData(0,0,256,256).data;for(let d=0;d<196e3;d++){const p=i(),v=i(),g=4*((p*256|0)+(v*256|0)*256),x=Math.hypot(p-.5,v-.5);x>.47||i()<Math.max(0,(x-.3)*5.9)||h[g+1]<i()*265+15||(r.push((p-.5)*2.64,(.5-v)*2.64*l,(i()+i()-1)*.14),s.push(h[g]/255,h[g+1]/255,h[g+2]/220))}const m=Gi(n,r,s,3.2),f=hh(n,r,s,18e3,20,t),_=Gi(n,r.slice(0,4200),s.slice(0,4200),7),S=Xm(n,r,s,i);n.userData.tick=()=>{const d=1-we.smoothstep(n.position.length()/n.scale.x,.82,2.21);o.material.uniforms.mixPhoto.value=1-d,o.visible=d<1,m.material.opacity=.68+d*1.7,f.material.opacity=.045+.23*d,f.material.size=18+65*d,_.material.opacity=d*1.65,S.visible=d>.01,S.material.uniforms.gain.value=d}};a.image?c():a.onUpdate=()=>{a.onUpdate=null,c()}}function Iy(n){const e={value:0},t={value:0},i=Xt(n,ia,Hi({amount:e,exterior:t},`
    uniform float amount,exterior;
    float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float lineMask(float d,float w){
      return 1.-smoothstep(w,w+max(.0003,fwidth(d)),abs(d));
    }
    void paintSurface(){
      vec3 n=normalize(N);
      float theta=acos(clamp(n.y,-1.,1.));
      float az=atan(n.z,n.x);
      float front=3.34*amount*amount;
      float curtain=1.-smoothstep(front-.04,front+.02,theta);
      if(curtain<.001)discard;
      float arc=theta*mix(7.5,2.2,exterior);
      vec2 chart=vec2(cos(az),sin(az))*arc;
      // Silver-white unfolding wavefront tearing across the dome
      float waveFront=exp(-abs(front-theta)*52.);
      float afterGlow=exp(-max(0.,front-theta)*9.)*smoothstep(0.,.06,front-theta);
      // Multi-scale wafer-grade orthogonal + diagonal etched circuits
      vec2 g1=chart*6.5;
      vec2 f1=abs(fract(g1)-.5);
      float bus=lineMask(min(f1.x,f1.y),.008);
      vec2 g2=mat2(.7071,-.7071,.7071,.7071)*chart*14.;
      vec2 f2=abs(fract(g2)-.5);
      float micro=lineMask(min(f2.x,f2.y),.006);
      float cellId=hash2(floor(g1));
      float subId=hash2(floor(g2));
      float litCell=step(.52,cellId);
      float pad=lineMask(length(f1)-.14,.01)*litCell;
      float via=(1.-smoothstep(.02,.055,length(f1)))*step(.68,cellId);
      // High-speed data currents racing along etched tracks
      float signal=pow(.5+.5*sin(arc*18.-time*4.2+cellId*12.),14.);
      float microPulse=pow(.5+.5*cos((g2.x+g2.y)*3.5-time*3.1+subId*9.),10.);
      // Thin-film silver-mirror iridescence & curved dimensional folds
      float mu=abs(dot(n,normalize(E)));
      float fold=sin(az*8.+arc*2.4-time*.55)*.5+.5;
      vec3 irid=.5+.5*cos(6.283*(vec3(.0,.12,.28)+mu*.65+fold*.18+time*.04));
      vec3 mirror=mix(vec3(.07,.11,.19),vec3(.42,.52,.66),pow(1.-mu,1.8))*mix(vec3(.82,.9,1.),irid,.34);
      // Fleeting iconic "Giant Eye" mirror-fold interference in mid-unfolding (amount ~0.35..0.85)
      float eyeWindow=smoothstep(.26,.48,amount)*(1.-smoothstep(.76,.96,amount))*(1.-exterior);
      vec2 eyePos=vec2(atan(n.x,-n.z),n.y-.34);
      float eyeR=length(eyePos*vec2(1.05,1.85));
      float iris=exp(-abs(eyeR-.36)*26.)*.95+exp(-abs(eyeR-.19)*34.)*1.2;
      float pupil=exp(-eyeR*eyeR*42.)*smoothstep(.02,.11,eyeR);
      float lids=exp(-abs(eyePos.y-.22*cos(clamp(eyePos.x*2.4,-1.57,1.57)))*28.)+
                 exp(-abs(eyePos.y+.22*cos(clamp(eyePos.x*2.4,-1.57,1.57)))*28.);
      float eyeMask=eyeWindow*(iris+lids*.85+pupil*.6)*smoothstep(1.1,.2,abs(eyePos.x));
      // Combine: cool silver-chrome membrane + crisp platinum/gold etched circuitry
      vec3 silver=vec3(.86,.94,1.),cyan=vec3(.38,.86,1.),gold=vec3(1.,.76,.38);
      vec3 c=mirror*(.42+.32*afterGlow);
      c+=silver*(bus*.48+micro*.22+waveFront*2.4);
      c+=cyan*(micro*microPulse*.85+pad*.55+afterGlow*.42);
      c+=gold*(bus*signal*1.45+via*1.1+waveFront*.9);
      c+=mix(silver,gold,.35)*eyeMask*1.35;
      // Soft filmic compression so the wavefront gleams without harsh clipping
      c=vec3(1.)-exp(-1.15*c);
      gl_FragColor=vec4(c,curtain*mix(.86,.48,exterior));
    }`,{...Fn,side:rn}));return i.material.forceSinglePass=!0,i.scale.setScalar(1.083),r=>{const s=ue.tri.obj?.userData.start;i.visible=s!=null&&r>s+.85,t.value=we.smoothstep(ue.tris.d/ue.tris.r,1.1,1.7),i.visible&&(e.value=Math.min(1,(r-s-.85)/5.8))}}function Uy(n){const e=go(417),t=new en(.18,1,.18),i=new dr(t,new Bt({color:1055272,metalness:.72,roughness:.32}),220),r=new Gt,s=[],a=[];for(let E=0;E<220;E++){const R=E/220*Math.PI*2+(e()-.5)*.08,D=2.35+e()**1.3*3.4,z=Math.cos(R)*D,L=Math.sin(R)*D,O=Math.sin(R*5+1.2)*.5+.5,X=.32+e()**2.1*(.85+O*1.35),k=.45+e()*.9;if(r.position.set(z,X*.5-.62,L),r.rotation.set(0,-R,0),r.scale.set(k,X,k*.72),r.updateMatrix(),i.setMatrixAt(E,r.matrix),e()<.55){const Q=X-.62;s.push(z,Q+.02,L),a.push(e()<.28?1:.45,e()<.28?.72:.88,e()<.28?.38:1)}}n.add(i),Gi(n,s,a,3.6),Lr(n,1917560,3.6,.24).position.set(0,-.15,-1.6);const l=new Bt({color:923684,metalness:.78,roughness:.22}),c=new Bt({color:2834002,metalness:.7,roughness:.28}),u=new Pt({color:7923967}),h=new Pt({color:16763512}),m=new Pt({...Fn,color:14218495,opacity:.32}),f=Xt(n,new bt(1.62,1.88,.14,64),l);f.position.y=-.54;const _=Xt(n,new bt(1.18,1.28,.06,64),c);_.position.y=-.45;for(const E of[-Math.PI*.5,Math.PI*.15,Math.PI*.85]){const R=Xt(n,new un(1.38,.026,8,36,Math.PI*.36),c);R.rotation.set(0,-E,.18),R.position.set(Math.cos(E)*.72,-.46,Math.sin(E)*.72);const D=Xt(n,new un(1.35,.006,6,36,Math.PI*.34),u);D.rotation.copy(R.rotation),D.position.copy(R.position)}for(let E=0;E<7;E++){const R=Xt(n,new un(.28+.185*E,.0028,6,96),E%3===0?h:u);R.rotation.x=Math.PI/2,R.position.y=-.418}const S=[];for(let E=0;E<3;E++){const R=I_([8189439,16763764,11838719][E],E);R.position.set((E-1)*.84,-.46,E===1?-.74:.32),R.scale.setScalar(E===1?1.92:1.74),n.add(R),S.push(R)}const d=Xt(n,new bt(.24,.38,.22,24),l);d.position.y=-.34;const p=Xt(n,new un(.245,.012,8,48),h);p.rotation.x=Math.PI/2,p.position.y=-.23;const v=Xt(n,new bt(.016,.095,.72,32,1,!0),m);v.position.y=.08;const g=new wt;n.add(g),g.position.set(0,.26,.22);const x=[];for(let E=0;E<4;E++){const R=Xt(g,new un(.16+E*.036,.0032,6,72),E%2?u:h);R.rotation.set(E*1.12,.7+E*.62,0),Xt(R,new Tt(.012,10,8),h).position.x=.16+E*.036,x.push(R)}const M=Xt(n,new ds(.065,2),new Pt({color:15924223}));M.position.copy(g.position),Lr(M,10217727,.75,1.35);const b=Xt(M,new ds(.112,1),new Pt({...Fn,color:16764794,wireframe:!0})),T=[],C=[];for(let E=0;E<72;E++){const R=E*2.4;for(let D=0;D<32;D++)for(const z of[D,D+1]){const L=z/32,O=.012+L*L*(1.25+Math.sin(R*2)*.55);T.push(O*Math.cos(R+L*1.6),L*5.2,O*Math.sin(R+L*1.6)),C.push(.65+.35*L,.88,1)}}const y=new At;y.setAttribute("position",new st(T,3)),y.setAttribute("color",new st(C,3));const w=new Pc(y,new _s({...Fn,vertexColors:!0}));n.add(w),w.position.set(0,.26,.22),n.userData.tick=E=>{const R=E-(n.userData.start??1/0),D=we.smoothstep(R,0,2.2);S.forEach((L,O)=>{L.rotation.y=(1-O)*.68+.015*Math.sin(E*.38+O),L.userData.animate(E,D)});const z=1+D*3.2;x.forEach((L,O)=>{L.rotation.x+=.008*(O+1)*z,L.rotation.y+=.01*(O%2?1:-1)*z}),g.scale.setScalar(1+Math.sin(D*Math.PI)*.85-D*.82),M.rotation.y=E*.7,b.rotation.set(E*1.2,E*.8,0),M.position.y=.26+2.6*D*D,M.scale.setScalar(1-D*.975),v.material.opacity=.22+.48*Math.sin(D*Math.PI),w.visible=D>0,w.scale.setScalar(.02+.98*D),w.rotation.y=E*.55,w.material.opacity=(.18+.72*Math.sin(D*Math.PI))*D}}function Ny(n){const e=["alpha","beta","proxima"].map((i,r)=>{const s=ue[i].trail.points.length+1,a=new At,o=new nt([16768141,16750675,16731447][r]),l=new Mn(new Float32Array(3*s),3).setUsage(fr),c=[];for(let h=0;h<s;h++)c.push(...o.clone().multiplyScalar((1-h/s)**1.5));a.setAttribute("color",new st(c,3)),a.setAttribute("position",l);const u=new Cc(a,new _s({...Fn,vertexColors:!0,opacity:.87}));return u.frustumCulled=!1,n.add(u),{star:ue[i],line:u,vertices:l}}),t=$();return()=>{const i=ue.tris.d<2e6;for(const{star:r,line:s,vertices:a}of e){if(s.visible=i,!i)continue;const{points:o,next:l,count:c}=r.trail;for(let u=0;u<=c;u++)t.copy(r.delta),u&&t.sub(r.p).add(o[(l-u+o.length)%o.length]),t.setLength(1250+14*Math.log1p(t.length())),a.setXYZ(u,t.x,t.y,t.z);a.needsUpdate=!0,s.geometry.setDrawRange(0,c+1)}}}function Fy(n,e,t,i=n){Hm=t.anisotropy;const r=My(n),s=Py(n),a=Ny(n),o=new sc(16773852,3.45);o.position.set(-4,6,4);const l=new sc(8960767,2);l.position.set(3,-4,-1),n.add(new Kh(13492223,6257579,1.17),o,l,e);const c=P_(),u=$();i.add(c);const h=R_();zu(h,t.environment,.3);const m=$(),f=new zn;let _=0;e.add(h),h.scale.setScalar(.39);const S=[-1,1].map(W=>{const Z=Lr(h,4574975,.5,1);return Z.position.set(W*.3,-.34,.26),Z}),d=new At,p=new Float32Array(1080);d.setAttribute("position",new Mn(p,3).setUsage(fr));const v=new Pc(d,new _s({...Fn,color:10079999,opacity:.4}));v.frustumCulled=!1,n.add(v);const g=$(0,0,-1),x=new wt;n.add(x);const M=Ey(x),b=M.clone();M.geometry=new Wi(.954,1.046,128),n.add(b);let T=0,C=0,y=null;const w=$(),E=$(),R=gy(n,Gi,zi("moon"));function D(W){const Z=new wt;if(W.id==="station"){const te=A_(),N=D_();zu(te,t.environment),te.quaternion.copy(na),N.quaternion.setFromRotationMatrix(new Dt().lookAt($(0,0,1).applyQuaternion(na),$(),$(0,1,0))),Z.add(te,N),Z.userData.tick=ne=>{N.visible=W.d<.11,te.userData.tick(ne),N.visible&&N.userData.tick(ne)}}else if(W.id==="voyager"){const te=C_(ri("record.jpg"));zu(te,t.environment),Z.add(te),Z.userData.tick=N=>te.userData.tick?.(N),Z.userData.ping=N=>{te.userData.pingAt=N}}else W.id==="tri"?Uy(Z):W.id==="hole"?Cy(Z):W.id==="horizon"?Z.name="Observable horizon":W.id==="belt"?Z.name="Main belt waypoint":W.section===4?Dy(Z,W,t):W.kind==="恒星"?Ry(Z,W,t):Ty(Z,W,t);W.section<3&&(Z.userData.kmPerUnit=lh(Z)),W.obj=Z,n.add(Z)}const z=new Map;let L=!1;function O(W,Z){let{d:te,r:N,id:ne}=W;const j=T>0&&(ro.includes(ne)||ne==="moon"||ne==="sun"),J=y?.presentation&&y.target===ue.tris&&(ne==="alpha"||ne==="beta"||ne==="proxima"),ve=J||y?.target===W||!(T>.02&&!j&&W.section<3)&&!(ne==="milky"&&ue.sun.d<Wt*12)&&(j||(N/te>.0012||W.kind==="恒星"&&N/te>14e-5)&&!(ne==="milky"&&te<N*.06));if(W.section===4&&ne!=="hole"&&N/te<.074&&y?.target!==W||!ve){W.obj&&(W.obj.visible=!1);return}W.obj||D(W);const me=W.obj;if(me.visible=!0,N/te>.06&&kd(me.userData.maps),me.userData.maps)for(const xe of me.userData.maps)z.set(xe,Z);const Ee=Math.min(1e3,(1250+14*Math.log1p(te))/Math.max(te,N));me.position.copy(W.delta).multiplyScalar(Ee);const Y=W.section<3?il(W):1;if(me.scale.setScalar(Ee*(ne==="station"||ne==="voyager"?.001:N*Y)),ne==="moon"&&me.scale.multiplyScalar(1+.7*C),j){const xe={sun:.21,jupiter:.16,saturn:.105,earth:.067,moon:.023,venus:.061,mercury:.047,mars:.059,neptune:.109,uranus:.111}[ne];me.scale.lerp(w.setScalar(xe*x.scale.x),T),ne==="moon"?(E.subVectors(W.p,ue.earth.p),E.y=0,E.setLength(Bd*x.scale.x).addScaledVector(M.position,x.scale.x).add(x.position)):E.copy(W.delta).multiplyScalar(x.scale.x/Cn),me.position.lerp(E,T)}if(J){const xe=we.smoothstep(y.p,.14,1),U=E.subVectors(W.p,ue.tris.p);U.sub(y.end);const ke=1250+14*Math.log1p(U.length());me.position.copy(U).setLength(ke),me.scale.setScalar(ke*N*xe/U.length()),me.visible=xe>0}else if(y?.target===W&&y.presentation){const{direction:xe,start:U,end:ke}=y.presentation,Ce=we.smoothstep(y.p,0,1),Fe=we.lerp(U,ke,Ce*(.26+.74*Ce)),ye=Math.min(te,Math.max(N,N/Fe)),et=Math.min(1e3*ye,1250+14*Math.log1p(ye));me.position.copy(xe).multiplyScalar(et),me.scale.setScalar(et*Fe*(ne==="station"||ne==="voyager"?.001/N:1))}else if(y?.target===W&&y.disc){const xe=y.disc,U=we.smoothstep(y.p,0,1),ke=Math.log(xe.initial/te)/xe.logDistance,Ce=Number.isFinite(ke)&&Math.abs(xe.logDistance)>.2?we.clamp(ke,0,1):U;xe.last=Math.max(xe.last,.72*Ce+.28*U),me.scale.setScalar(me.position.length()*xe.start*Math.exp(xe.logAngle*xe.last))}if(y?.target===W&&y.sight&&!y.presentation&&!T){const xe=me.position.length();me.position.copy(y.sight).multiplyScalar(xe)}J&&!me.visible||(me.userData.kmPerUnit&&(me.userData.kmPerUnit.value=te/Math.max(1e-9,me.position.length()),W.angularRadius=me.scale.x*(ne==="station"?N*1e3:1)/me.position.length()),me.userData.approach=y?.target===W&&y.presentation?we.smoothstep(y.p,.08,.46):0,me.userData.quiet=L,me.userData.tick?.(Z))}let X=0,k;function Q(W,Z,te){if(te){if(te.diagram=T,te.moonBoost=C,!te.dock&&Z!=="system"&&W.id!=="belt"&&W.id!=="horizon"&&W.d>te.end.length()*5){const N=j=>$().subVectors(j.p,W.p).sub(te.end).length(),ne=W.r*il(W,N)/te.end.length();te.presentation={direction:te.sight||te.end.clone().normalize().negate(),start:Math.min(ne,W.r/W.d),end:ne}}if(W.section<3&&(ro.includes(W.id)||W.id==="moon"||W.id==="sun")&&Z!=="system"){const N=J=>$().subVectors(J.p,W.p).sub(te.end).length(),ne=W.obj?.visible&&W.angularRadius||il(W)*W.r/W.d,j=il(W,N)*W.r/te.end.length();te.disc={initial:W.d,start:ne,logAngle:Math.log(j/ne),logDistance:Math.log(W.d/te.end.length()),last:0}}}if(k&&(k.userData.focus=null),W.obj||D(W),k=W.obj,W.id==="moon"||W.id==="earth"){const N=te&&(te.landing||!Z&&!te.guided);k.userData.approachFrom=N?{rotation:W.obj.children[0].quaternion.clone(),path:te}:null}k.userData.holdFocus=te?.guided||!!Z,k.userData.focus=hc[Z]??{jupiter:hc.storm,mars:[.284,.45]}[W.id]??(!Z&&!te?.guided?{moon:[.5,.54],earth:[.89,.73]}[W.id]:null),kd(W.obj.userData.maps)}function oe(W,Z,te,N,ne){c.visible=!e.userData.hideBody&&!W.menu&&(W.active||!e.userData.suit),c.visible&&c.userData.pose(W.active?W.head:e.position,W.active?W.look:e.getWorldDirection(u),W.active?Z:null,te,W.active?W.suitRotation:null,N,ne)}return{draw:O,prepare:Q,pose:oe,update(W,Z,te,N,ne,j,J,ve=0,me=null){y=me,L=Z.active&&Z.source==="controller";const Ee=me?m.set(0,0,-1).applyQuaternion(Z.active?Z.suitRotation:e.quaternion):J;if(oe(Z,te,ne,N,Ee),v.visible=j>.012,v.visible){X=(X+N*(.14+j*1.46))%1,v.quaternion.setFromUnitVectors(g,me?.sight||J),v.material.opacity=j*(Z.active?.37:.68);for(let he=0;he<180;he++){const He=he*2.4,pt=(he*.61803+X)%1,Et=1.4+he*.3781%1*4.5;for(let I=0;I<2;I++){const A=he*6+I*3;p[A]=Math.cos(He)*Et,p[A+1]=Math.sin(He)*Et,p[A+2]=pt*19-15+I*(.04+j*1.85)}}d.attributes.position.needsUpdate=!0}for(const[he,He]of z)W-He>t.keep&&(he.dispose(),z.delete(he));so.value=W;const Y=ue.sun.d/Cn;a(),s(j),r.visible=!0;const xe=ue.sun.d>Wt*9e4;if(r.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*we.smoothstep(ue.sun.d/Wt,1e3,38e3)),r.userData.far!==xe){r.userData.far=xe,r.children[0].visible=!xe;for(const he of r.children.slice(1))he.isPoints?he.material.opacity=xe?.32:1:he.visible=!xe}let ke=we.smoothstep(Math.abs(ue.sun.delta.y)/Cn,.65,3.4)*(1-we.smoothstep(Y,16,38));if(ke>0)for(const he of nn)(he.section===2||he.section===1)&&(ke*=we.smoothstep(he.d/he.r,12,85));const Ce=ue.earth,Fe=ue.moon.orbit.offset,ye=we.smoothstep(Ce.d,52e3,82e3)*(1-we.smoothstep(Ce.d,25e4,42e4))*we.smoothstep(Math.abs(Ce.delta.y),34e3,76e3);if(y){const he=we.smootherstep(y.p,0,1);T=y.diagram*(1-he)+(y.detail==="system"?he:0),C=y.moonBoost*(1-he)+(y.detail==="earthMoon"?he:0)}else T=N>0?we.damp(T,ke,4.5,N):ke,C=N>0?we.damp(C,ye,4.5,N):ye;if(b.visible=C>.01,b.visible){const he=(1250+14*Math.log1p(Ce.d))/Ce.d;b.position.copy(Ce.delta),b.position.y+=Fe.y,b.position.multiplyScalar(he),b.scale.setScalar(Math.hypot(Fe.x,Fe.z)*he)}R(T,ve),x.visible=T>.01,x.visible&&(x.scale.setScalar(1260/Math.max(Y,3)),M.position.subVectors(ue.earth.p,ue.sun.p).divideScalar(Cn),M.position.y+=ue.moon.orbit.offset.y/Cn,M.scale.setScalar(Bd),x.position.copy(ue.sun.delta).multiplyScalar(x.scale.x/Cn));const et=Math.min(1,e.aspect/1.26);if(h.position.set(-1.42*e.aspect,-.85+.026*Math.sin(W*1.4),-3.6),h.scale.setScalar(.39*et*(y?.landing?1-we.smoothstep(y.p,.28,.56):1)),h.visible=!Z.active&&e.userData.suit&&!e.userData.cabin&&!y?.landing?.transfer,h.visible){_=we.damp(_,ne,6,N),m.copy(Ee).applyQuaternion(f.copy(e.quaternion).invert());const he=ne*m.x;h.rotation.x=we.damp(h.rotation.x,-.35-_*.46+ne*m.y*.49,6,N),h.rotation.y=we.damp(h.rotation.y,.6-.9*he,6,N),h.rotation.z=we.damp(h.rotation.z,-.32-.38*he+.045*Math.sin(W*.97),6,N),S.forEach(He=>{He.scale.set(.38,.52+_*.82,1),He.material.opacity=.72+_*.95})}}}}const Vd={earth:"preview/earth_daymap.webp",moon:"preview/moon.webp",jupiter:"preview/jupiter.webp",sun:"preview/sun.webp",mercury:"2k_mercury.jpg",venus:"2k_venus_atmosphere.jpg",mars:"2k_mars.jpg",saturn:"2k_saturn.jpg",uranus:"2k_uranus.jpg",neptune:"2k_neptune.jpg",io:"io.webp",europa:"europa.webp",ganymede:"ganymede.webp",callisto:"callisto.webp",titan:"titan.webp",ceres:"ceres.webp",pluto:"pluto.webp"},tr=192,ku=new Map;function zy(n,e){const r=document.createElement("canvas");r.width=256,r.height=128;const s=r.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,256,128);const a=s.getImageData(0,0,256,128).data,o=document.createElement("canvas");o.width=o.height=tr;const l=o.getContext("2d"),c=l.createImageData(tr,tr),u=tr/2-1;for(let h=0;h<tr;h++)for(let m=0;m<tr;m++){const f=(m+.5-tr/2)/u,_=(tr/2-h-.5)/u,S=f*f+_*_;if(S>1.02)continue;const d=Math.sqrt(Math.max(0,1-S)),p=Math.floor((.5+Math.atan2(f,d)/(2*Math.PI))*256)%256,v=Math.min(127,Math.floor((.5-Math.asin(Math.max(-1,Math.min(1,_)))/Math.PI)*128)),g=e?.12+1.1*Math.max(0,-.55*f+.5*_+.67*d):.55+.5*d,x=(v*256+p)*4,M=(h*tr+m)*4;for(let b=0;b<3;b++)c.data[M+b]=a[x+b]*g;c.data[M+3]=255*Math.min(1,Math.max(0,(1.02-S)/.04))}return l.putImageData(c,0,0),o}function qm(n,e){if(!Vd[n])return null;const t=ku.get(n);if(t)return t.canvas?e?.(t.canvas):e&&t.waiting.push(e),t.canvas;const i={canvas:null,waiting:e?[e]:[]};ku.set(n,i);const r=new Image;return r.onload=()=>{i.canvas=zy(r,n!=="sun");for(const s of i.waiting)s(i.canvas);i.waiting=[]},r.onerror=()=>ku.delete(n),r.src="./maps/"+Vd[n],null}const Oy=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((n,e)=>(e?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(t=>n+"-"+t));function ky(){const n=new wt,e=new Tt(1,10,8),t=new Bt({roughness:.68}),i=[0,1].map(()=>{const f=new dr(e,t,32);return f.frustumCulled=!1,f.userData.wrist=new F,f.userData.toward=new F,f.instanceMatrix.setUsage(fr),n.add(f),f}),r=new nt,s=new Gt,a=new F(0,1,0),o=new F,l=o.clone(),c=o.clone(),u=o.clone(),h=o.clone();function m(f,_,S,d,p){for(const g of i)g.visible=!1;for(const g of d||S){let T=function(C,y,w,E){s.scale.set(y,w,E),s.updateMatrix(),M.setMatrixAt(b,s.matrix),M.setColorAt(b++,r.setHex(C))};var v=T;const x=d?g.s:g;if(!d&&!x.hand)continue;const M=i[x.handedness==="left"?0:1];let b=0;if(x.hand){const C=E=>{const R=x.hand.get(E);return R&&f.getJointPose(R,_)?.transform.position},y=C("wrist"),w=C("middle-finger-phalanx-proximal");if(!y||!w)continue;u.copy(y),h.subVectors(w,u).normalize();for(const E of Oy){o.copy(u);for(let R=0;R<E.length;R++){const D=C(E[R]);if(!D)break;l.copy(D);const z=R<2?.019:.0115;s.position.lerpVectors(o,l,.5),s.quaternion.setFromUnitVectors(a,c.subVectors(l,o).normalize()),T(R===E.length-1?6385798:14936559,z,o.distanceTo(l)*.5+.009,z),o.copy(l)}}}else{const C=x.gripSpace&&f.getPose(x.gripSpace,_)?.transform;if(!C)continue;s.position.copy(C.position),s.quaternion.copy(C.orientation),T(14476780,.05,.065,.052),h.set(0,.6,-.8).applyQuaternion(s.quaternion),u.copy(s.position).addScaledVector(h,-.066);const y=x.handedness==="left"?-1:1;for(let w=0;w<4;w++)s.position.set(.009*y,.045-w*.027,-.039+.004*w).applyQuaternion(s.quaternion).add(C.position),T(15134453,.041,.014,.025);s.position.set(-.036*y,.034,-.011).applyQuaternion(s.quaternion).add(C.position),T(13029853,.023,.032,.044)}p&&u.distanceToSquared(p)<.2**2||(s.quaternion.setFromUnitVectors(a,h),s.position.copy(u).addScaledVector(h,.019),T(15265268,.047,.048,.047),s.position.copy(u),T(6583948,.052,.021,.052),M.userData.wrist.copy(u),M.userData.toward.copy(h),M.count=b,M.visible=!0,M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0)}}return{group:n,draw:m}}const rl=new F,Hs=new F,Bu=new zn;function fh(n,e,t,i=0){if(Bu.copy(n.quaternion).invert(),Hs.subVectors(e,n.position).applyQuaternion(Bu),rl.copy(t).applyQuaternion(Bu),rl.z>=-.001||Hs.z<=0)return 1/0;const r=-Hs.z/rl.z;return Hs.addScaledVector(rl,r),Math.abs(Hs.x)<=n.scale.x/2+i&&Math.abs(Hs.y)<=n.scale.y/2+i?r:1/0}function By(n,e,t){const i=Object.entries(hc).map(([x,[M,b]])=>{const T=(b-.5)*Math.PI,C=M*2*Math.PI,y=$(-Math.cos(C)*Math.cos(T),Math.sin(T),Math.sin(C)*Math.cos(T));return{key:x,body:_i[x][1],title:Ve(_i[x][0]),normal:y}});i.push({key:"cabin",body:"station",title:Ve(_i.cabin[0]),local:$(0,0,9.02)},{key:"record",body:"voyager",title:Ve("近看唱片"),local:$(0,.05,1.119)},{key:"rings",body:"saturn",title:Ve(_i.rings[0]),local:$(1.7,0,0)});const r=$(),s=$(),a=$(),o=$(),l=$(),c=$(0,1,0),u=$(),h=[],m=new wt;n.add(m);const f=new sn(1,1),_={transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1},S=new Pt({..._,color:16766608}),d=new ca(.14,16);function p(x){const M=jt(512,122,y=>{y.fillStyle="#071625ef",y.strokeStyle="#ffd690",y.lineWidth=4,y.beginPath(),y.roundRect(3,3,506,116,38),y.fill(),y.stroke(),y.fillStyle="#fff4da",y.textBaseline="middle",y.font="600 54px system-ui",y.fillText(x.title,28,59,377),y.beginPath(),y.moveTo(430,79),y.lineTo(468,41),y.moveTo(436,41),y.lineTo(468,41),y.lineTo(468,73),y.stroke()}),b=new Mt(f,new Pt({..._,map:M}));b.name="site-"+x.key,b.scale.set(.49,.117,1);const T=new Mt(d,S);T.scale.set(.04,.04,1);const C=new Cc(new At().setFromPoints([$(),$()]),new _s({..._,color:16767898,opacity:.78}));C.frustumCulled=!1,C.renderOrder=8001,T.renderOrder=8002,b.renderOrder=8003,m.add(C,T,b),Object.assign(x,{line:C,dot:T,name:b})}function v(x,M,b,T,C){if(!x.tag){const L=document.createElement("button");L.dataset.landmark=x.key;const O=document.createElement("span");O.textContent=x.title+"  ↗",L.append(O),L.onclick=()=>t(x.key),document.getElementById("markers").append(L),x.tag=L}const y=x.tag,w=innerWidth,E=innerHeight,R=T*Math.min(w*.15,158),D=we.clamp(M+R,68,w-68),z=we.clamp(Math.min(b-20,C.last-39),104,E-(w<690?288:188));z>C.last-35||(C.last=z,y.hidden=!1,y.style.transform="translate("+D+"px,"+z+"px) translate(-50%,-50%)",y.style.setProperty("--length",Math.hypot(M-D,b-z)+"px"),y.style.setProperty("--angle",Math.atan2(b-z,M-D)+"rad"))}function g(x,M){h.length=0;for(const y of i)y.tag&&(y.tag.hidden=!0),y.name&&(y.name.visible=y.dot.visible=y.line.visible=!1);if(!x?.obj?.visible||x.d>7*x.r||x.d<x.r*1.38||!i.some(y=>y.body===x.id))return;const b=x.id==="saturn"?x.obj:x.obj.children[0];if(r.copy(x.obj.position).normalize(),M.active&&M.source==="controller"&&r.dot(M.rayDirection)<.76)return;s.crossVectors(r,c),s.lengthSq()<1e-6?s.set(1,0,0):s.normalize(),a.crossVectors(s,r),b.updateWorldMatrix(!0,!1),o.copy(M.active?M.head:e.position),b.worldToLocal(o),M.active||e.updateMatrixWorld();for(const y of i)if(y.body===x.id){if(y.normal){if(o.dot(y.normal)<=1.01)continue}else if(y.key==="rings"){if(l.subVectors(y.local,o),u.copy(o).addScaledVector(l,we.clamp(-o.dot(l)/l.lengthSq(),0,1)).lengthSq()<1)continue}else if(o.z<y.local.z||y.key==="record"&&x.d<.0025)continue;if(u.copy(y.normal||y.local).applyMatrix4(b.matrixWorld),M.active){if(u.sub(M.head).normalize(),u.dot(M.look)<.38||u.dot(r)<.15)continue;const w=2.5/u.dot(r);y.x=u.dot(s)*w,y.y=u.dot(a)*w,(!y.side||Math.abs(y.x)>.035)&&(y.side=y.x<0?-1:1)}else{if(l.subVectors(u,e.position),l.transformDirection(e.matrixWorldInverse).z>=0||(u.project(e),Math.abs(u.x)>.99||Math.abs(u.y)>.99||u.z>1))continue;y.x=(1+u.x)*innerWidth/2,y.y=(1-u.y)*innerHeight/2,(!y.side||Math.abs(u.x)>.03)&&(y.side=u.x<0?-1:1)}h.push(y)}h.sort((y,w)=>M.active?y.y-w.y:w.y-y.y);let T=1/0,C;for(const y of[-1,1]){const w={last:1/0};let E=-1/0;for(const R of h){if(R.side!==y)continue;if(!M.active){v(R,R.x,R.y,y,w);continue}R.name||p(R);const{name:D,dot:z,line:L,x:O,y:X}=R;D.visible=z.visible=L.visible=!0,z.position.copy(M.head).addScaledVector(r,2.5).addScaledVector(s,O).addScaledVector(a,X),z.lookAt(M.head);const k=Math.max(E+.154,X+.053);E=k,D.position.copy(z.position).addScaledVector(s,y*.39).addScaledVector(a,k-X),D.lookAt(M.head);const Q=L.geometry.attributes.position;if(Q.setXYZ(0,...z.position),Q.setXYZ(1,...D.position),Q.needsUpdate=!0,D.material.color.setHex(16777215),!M.trackingLabel)continue;const oe=Math.min(fh(D,M.rayOrigin,M.rayDirection,.009),fh(z,M.rayOrigin,M.rayDirection));oe<T&&(T=oe,C=R)}}return C&&(C.name.material.color.setHex(7798752),M.placeCursor(T)),C?.key}return g}function Vy(n){const e=new n.Vector3,t=new n.Vector3,i=new n.Vector3,r=new n.Vector3,s=new n.Vector3;let a=null,o=null,l=-1/0,c=-1/0;function u(){a=o=null,l=c=-1/0}function h(m,f,_,S,d){let p=!1,v=!1,g=!1,x=!1;for(const b of S){if(!b.hand)continue;const T=oe=>{const W=b.hand.get(oe);return W&&f.getJointPose(W,_)?.transform.position},C=T("wrist"),y=T("index-finger-phalanx-proximal"),w=y||T("middle-finger-phalanx-proximal")||C,E=b.handedness==="left",R=(E?o:a)!=null;if(!w){E?x=!0:b.handedness==="right"&&(g=!0);continue}const D=Math.hypot(w.x-d.x,w.z-d.z),z=d.y-w.y,L=D>=.11&&z<=(D>.24?.6:.48)+(R?.06:0);if(E){v=L;continue}if(b.handedness!=="right")continue;const O=T("index-finger-phalanx-intermediate"),X=y||O,k=T("index-finger-tip")||T("index-finger-phalanx-distal");if(!k||!X){g=!0;continue}e.subVectors(k,X);const Q=e.length();if(Q>(y?.03:.015)&&Q<.16){if(e.normalize(),y&&O){const oe=s.subVectors(O,y).length(),W=r.subVectors(k,O).length();if(Q/Math.max(1e-5,oe+W)<(R?.8:.84))continue}else if(C&&r.subVectors(X,C).normalize().dot(e)<-.18&&Math.abs(e.y)<.55)continue;if(!L){const oe=Math.max(D,C?Math.hypot(C.x-d.x,C.z-d.z):0);if(!(z<(R?-.05:-.1)&&e.y>.75)&&(z>.95||oe<(R?.08:.11)||e.y>(R?-.35:-.48))||Q<(y?.042:.022))continue}a==null||m-l>180||t.dot(e)<-.95?t.copy(e):t.lerp(e,1-Math.exp((l-m)/18)).normalize(),p=!0}}if(!p)return(!g||m-l>180)&&u(),null;if(l=m,a??=m,v?(o??=m,c=m):(!x||m-c>180)&&(o=null),m-a<160)return null;const M=n.MathUtils.smoothstep(Math.hypot(t.x,t.z),.18,.42);return i.set(t.x*M,t.y,t.z*M).normalize(),{direction:i,boost:v&&o!=null&&m-o>=180}}return{sample:h,reset:u,get pointing(){return a!=null}}}function jm(n){return n.targetRayMode==="tracked-pointer"&&!n.hand&&(n.gamepad||n.gripSpace)&&!n.profiles?.some(e=>e.includes("hand-select")||e.includes("hand-track"))}function Hy(){const n=new Map;let e=null;function t(){n.clear(),e=null}function i(r,s,a,o,l=null,c=null){const u=[];for(const f of n.keys())o.includes(f)||n.delete(f);for(const f of o){if(!jm(f))continue;const _=s.getPose(f.targetRaySpace,a)?.transform;if(!_){n.delete(f);continue}const S=f.gripSpace&&s.getPose(f.gripSpace,a)?.transform||_,{position:d,orientation:p}=S;let v=n.get(f);v||(v={p:d,q:p,last:-1/0},n.set(f,v));const g=Math.hypot(d.x-v.p.x,d.y-v.p.y,d.z-v.p.z),x=Math.abs(p.x*v.q.x+p.y*v.q.y+p.z*v.q.z+p.w*v.q.w),M=c&&d.y>c.y-.49&&Math.hypot(d.x-c.x,d.z-c.z)>.12,b=r-v.last<2800||f===e&&M,T=b?g>.008||x<.9998:g>.035||x<.996,C=f.gamepad?.buttons||[],y=f.gamepad?.axes||[],w=f===l||C.some(R=>R.pressed||R.value>.15),E=w||C.some(R=>R.touched)||y.some(R=>Math.abs(R)>.18);if((T||E)&&(v.last=r,v.p=d,v.q=p),b||T||E){const R=C[0]?.pressed||f===l?5:C[5]?.pressed?4:f===e?3:w?2:1;u.push({s:f,ray:_,buttons:C,axes:y,priority:R})}}let h=null;for(const f of u)(!h||f.priority>h.priority||f.priority===h.priority&&f.s===e)&&(h=f);const m=e!==(h?.s??null);return e=h?.s??null,{pointer:h,active:u,changed:m}}return{sample:i,reset:t}}const Gy=1e3,Wy=.52,Xy=.11,qy=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],jy=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z);function Yy(n,e,t){if(!e.hand||e.handedness!=="left"&&e.handedness!=="right")return null;let i;try{i=qy.map(w=>{const E=e.hand.get(w);return E?n.getJointPose?.(E,t)?.transform.position:null})}catch{return null}if(!i.every(jy))return null;const[r,s,a,o,l,c]=i,u=a.x-o.x,h=a.y-o.y,m=a.z-o.z,f=s.x-r.x,_=s.y-r.y,S=s.z-r.z,d=Math.hypot(u,h,m),p=Math.hypot(f,_,S);if(d<.025||d>.16||p<.025||p>.19)return null;const v=h*S-m*_,g=m*f-u*S,x=u*_-h*f,M=Math.hypot(v,g,x);if(M<d*p*.42)return null;const b=e.handedness==="left"?-1:1,T={x:v/M*b,y:g/M*b,z:x/M*b},C=T.y,y=(w,E)=>{const R=w.x-E.x,D=w.y-E.y,z=w.z-E.z;return(R*f+D*_+z*S)/p>=p*.26};return{normal:T,normalY:C,openFingers:y(l,s)&&y(c,a),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function Zy(){let n=null,e=null,t=0,i=null;const r=()=>{n=null,e=null,i=null,t=0};function s(a,o,l,c,u){let h=null,m=null,f=!1,_=!1;const S=u.position,d=u.matrix,p=-(d?.[8]??0),v=-(d?.[10]??1),g=Math.hypot(p,v);for(const M of c){const b=Yy(o,M,l);if(!b)continue;f=!0;const{point:T,normal:C,normalY:y,openFingers:w}=b,E=T.x-S.x,R=T.z-S.z,D=T.y-S.y,z=Math.hypot(E,D,R)||1,L=(-E*C.x-D*C.y-R*C.z)/z,O=y>=Wy||y>=.28&&L>=.55,X=g<.2||(E*p+R*v)/g>.06,k=w&&O&&D>=-.5&&D<=.35&&X&&Math.hypot(E,R)<1.15;if(M.handedness===i&&!k&&(i=null),!!k){if(M.handedness===i){_=!0;continue}(!h||M===n)&&(h=M,m=T)}}if(!h)return n=null,e=null,{tracked:f,held:_,progress:0,anchor:null,open:!1};(n!==h||!e||a<t||Math.hypot(m.x-e.x,m.y-e.y,m.z-e.z)>Xy)&&(n=h,e=m,t=a);const x=Math.max(0,Math.min(1,(a-t)/Gy));return x===1?(i=h.handedness,n=null,e=null,{tracked:f,progress:x,anchor:m,side:i,open:!0}):{tracked:f,progress:x,anchor:m,side:h.handedness,open:!1}}return{reset:r,sample:s}}function Hd(){let n=null,e=0,t=!1;return(i,r,s=!1)=>{(n!==i||r<e)&&(n=i,e=r,t=!1);const a=n==null?0:Math.min(1,(r-e)/1e3),o=n!=null&&!t&&(s||a===1);return o&&(t=!0),{progress:a,fire:o}}}function dl(n,e){return Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)}function Jy(n,e,t,i){const r=m=>{const f=e.hand.get(m);return f&&n.getJointPose(f,t)?.transform.position},s=r("thumb-tip"),a=r("index-finger-tip"),o=r("index-finger-metacarpal"),l=r("pinky-finger-metacarpal"),c=r("wrist"),u=r("middle-finger-phalanx-proximal"),h=c&&u?dl(c,u):o&&l?dl(o,l):0;return!!(s&&a&&h>.025&&dl(s,a)/h<(i?.46:.28))}function Ky(n,e,t,i){const r=d=>{const p=e.hand.get(d);return p&&n.getJointPose(p,t)?.transform.position},s=r("wrist"),a=r("middle-finger-phalanx-proximal"),o=r("index-finger-tip");if(!s||!a||!o)return!1;const l=dl(s,a);if(l<.025)return!1;const c=(s.x+a.x)*.5,u=(s.y+a.y)*.5,h=(s.z+a.z)*.5,m=d=>Math.hypot(d.x-c,d.y-u,d.z-h);if(m(o)>=l*(i?.96:.76))return!1;const f=l*(i?1.05:.84);let _=0,S=0;for(const d of["middle-finger-tip","ring-finger-tip","pinky-finger-tip"]){const p=r(d);p&&(S++,m(p)<f&&_++)}return S>=2&&_>=Math.min(2,S)}const Ri=n=>Ve(n.split("|")[0]),Ci=Math.PI*2,Gd=n=>Math.abs(n)>.18?n:0;function $y(n,e,t,i,r){const[s,a,o]=r.colors,l=new n.Group,c=new n.PerspectiveCamera(60,1,.045,i.far);c.layers.mask=i.layers.mask,l.add(c),r.gloves&&l.add(r.gloves.group),l.renderOrder=1e4;const u=()=>new n.Vector3,h=u(),m=u(),f=u(),_=u(),S=u();let d;const p=new n.Quaternion,v=new n.Vector3(0,1,0),g=new n.Quaternion,x=u().set(1,0,0),M=r.aimLimit??0,b={position:h,orientation:new n.Quaternion},T={orientation:new n.Quaternion},C=u(),y=u(),w=u();function E(le,ce,pe=1){if(le.copy(ce.orientation),!M||!pe)return;y.set(0,0,-1).applyQuaternion(le);const V=Math.hypot(y.x,y.z);if(V<1e-6)return;const Me=Math.atan2(y.y,V),ze=Math.min(Math.abs(Me),M,(Math.PI/2-Math.abs(Me))*.5);C.crossVectors(y,v).multiplyScalar(1/V),le.premultiply(g.setFromAxisAngle(C,Math.sign(Me)*ze*pe))}let R=-1/0,D=!1,z=!1;const L=Zy(),O=Hd(),X=Hd(),k=new Map,Q=new Map,oe=Hy(),W=r.seal!==!1;let Z=null,te=null;const N={head:u(),look:u(),suitRotation:new n.Quaternion,roomYaw:0,roomLook:u(),stickFlight:!1,orientation:new n.Quaternion,rayOrigin:u(),rayDirection:u(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:St,draw:Ut,pulse(le=.25,ce=30){N.source==="controller"&&te?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(le,ce)}};N.setFoveation=le=>e.xr.setFoveation?.(le),N.openMenu=()=>{d&&Ye(d)};let ne,j=!1,J=0,ve=!0,me=!1,Ee=!1,Y=!1,xe=!1,U=!1,ke=-1,Ce=-1/0,Fe,ye,et,he=null,He;const pt=document.createElement("button");pt.type="button",pt.className="pico-enter";const Et=Ri("进入全空间|Enter VR");pt.textContent=Et,r.entryParent||(pt.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${a};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${o};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`),pt.title=Ri("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),pt.setAttribute("aria-label",Et+" · "+pt.title),pt.onpointerdown=le=>le.stopPropagation(),pt.onclick=async le=>{if(le.stopPropagation(),j||ne)return;j=!0,pt.textContent=Ri("连接中…|Connecting…");let ce;try{if(ce=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:e.backend?.isWebGPUBackend?["webgpu"]:[]}),ne=ce,ne.supportedFrameRates?.includes(90)&&ne.updateTargetFrameRate?.(90).then(()=>N.governor?.rate(ne?.frameRate||90)).catch(()=>{}),Fe=e.xr.enabled,ye=e.autoClear,ne.addEventListener("end",be,{once:!0}),ne.addEventListener("visibilitychange",We),ne.addEventListener("selectstart",Ne),e.xr.enabled=!0,e.xr.setReferenceSpaceType("local"),e.xr.setFramebufferScaleFactor(r.quality?.scale??r.resolution??.72),await e.xr.setSession(ne),N.setFoveation(r.quality?.foveation??.65),r.watch&&(N.governor??=r.watch(r.quality,{foveation:N.setFoveation,frameRate(pe){(ne.frameRate||90)>pe&&ne.supportedFrameRates?.includes(pe)&&ne.updateTargetFrameRate?.(pe).then(()=>N.governor.rate(pe)).catch(()=>{})}}),N.governor.start(ne.frameRate||72)),ne!==ce)return;et=e.xr.getReferenceSpace(),et.addEventListener?.("reset",We),ve=!0,N.roomYaw=N.turn=N.pitch=0,J=0,t.add(l),N.active=!0,pt.style.display="none",r.enter?.()}catch(pe){console.warn("PICO XR",pe),ce&&await ce.end().catch(()=>{}),pt.style.display="block",pt.textContent=Ri("重试全空间|Retry VR")}finally{j=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(le=>{le&&(r.entryParent||document.body).append(pt)}).catch(()=>{});const I=Vy(n),A=u(),q=u(),ie=u();let de=null,re=!1,je=!1;function Te(le,ce){if(!le){de=null;return}const pe=ce.getJointPose(le.hand.get("middle-finger-phalanx-proximal")||le.hand.get("wrist"),et)?.transform.position;if(!pe){de=null;return}if(q.subVectors(pe,h),le!==de){de=le,re=!1,A.copy(q),ie.set(1,0,0).applyQuaternion(d.orientation).setY(0).normalize();return}q.sub(A);const V=q.dot(ie),Me=q.y,ze=Math.hypot(V,Me);if(!re&&ze<=.012)return;const Yt=re?1:1-.012/ze;A.add(q),re=!0,N.turn-=n.MathUtils.clamp(V*3.2*Yt,-.085,.085),N.pitch=n.MathUtils.clamp(N.pitch+n.MathUtils.clamp(Me*2.6*Yt,-.07,.07),-1.48,1.48)}function qe(){de=null,je=!1,I.reset(),R=-1/0,D=!1,k.clear(),Q.clear(),N.x=N.y=N.drive=N.steer=N.thrust=0,N.action=N.pressed=N.grip=!1,Ee=!0,N.primaryHeld=me=U=xe=!1,he=null,O(null,0),X(null,0),L.reset()}function We(){oe.reset(),Z=null,qe(),ve=!0,N.menu=!1,N.source="head",r.release?.()}function be(){ne.removeEventListener("visibilitychange",We),ne.removeEventListener("selectstart",Ne),et?.removeEventListener?.("reset",We),et=ne=null,N.active=!1,We(),l.removeFromParent(),e.xr.enabled=Fe,e.autoClear=ye,pt.textContent=Et,pt.style.display="block",r.leave?.()}function Ne(le){const ce=le.inputSource;if(!(!N.active||!et||ne.visibilityState!=="visible")){if(jm(ce)){Z=ce;return}ce.hand||N.source==="controller"||(he=le.frame.getPose(ce.targetRaySpace,et)?.transform,xe=!0)}}function it(le,ce,pe){const V=new n.Mesh(le,new n.MeshBasicMaterial({color:ce,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:n.DoubleSide}));return V.frustumCulled=!1,V.renderOrder=1e4+pe,l.add(V),V}function Xe(le,ce,pe,V,Me){const ze=document.createElement("canvas");ze.width=le,ze.height=ce;const Yt=it(new n.PlaneGeometry(pe,V),16777215,Me),hn=new n.CanvasTexture(ze);return hn.colorSpace=n.SRGBColorSpace,hn.generateMipmaps=!1,hn.minFilter=n.LinearFilter,Yt.material.map=hn,{m:Yt,c:ze.getContext("2d"),map:hn}}function Le(le,ce,pe,V,Me){le.add(ce),ce.position.set(pe,V,Me)}const $e=new n.Group,B=new n.Group;l.add($e,B),$e.renderOrder=B.renderOrder=1e4;const Se=it(new n.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);Se.rotation.x=Math.PI/2,Le($e,Se,0,0,0);const Ae=it(new n.TorusGeometry(.083,.004,6,48),a,2);Le($e,Ae,0,0,.024);const Be=Xe(256,256,.145,.145,3);Le($e,Be.m,0,0,.027);const ge=!!r.atlas,ae=ge?912:640,De=ge?560:0,rt=1152+De,zt=rt*1.08/1152,Rt=ae*1.08/1152,On=Xe(rt,ae,zt,Rt,1);Le(B,On.m,0,0,0);const Qt=Xe(192,192,.058,.058,9),qi=new n.Line(new n.BufferGeometry().setFromPoints([u(),u()]),new n.LineBasicMaterial({color:a,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));qi.frustumCulled=!1,qi.renderOrder=10008,l.add(qi);const ei=u(),gr=u();N.placeCursor=le=>{if(Qt.m.visible=!0,Qt.m.position.copy(ei).addScaledVector(gr,le),Qt.m.scale.setScalar(Math.max(.55,le*.53)),qi.visible){const ce=qi.geometry.attributes.position;ce.setXYZ(0,...ei),ce.setXYZ(1,...Qt.m.position),ce.needsUpdate=!0}};const Ei=Xe(192,192,.14,.14,10),ji=Xe(192,192,.068,.068,8);$e.visible=B.visible=Qt.m.visible=Ei.m.visible=ji.m.visible=!1;function Vr(le,ce){const pe=le.c;pe.translate(ce/2,ce/2),pe.scale(ce/100,ce/100),pe.lineJoin=pe.lineCap="round",pe.lineWidth=4,pe.strokeStyle=o,pe.shadowColor=a,pe.shadowBlur=14,pe.stroke(new Path2D(r.icon)),le.map.needsUpdate=!0}Vr(Be,256),Vr(ji,192);function ha(le,ce){const pe=Math.round(ce*60);if(le.last===pe)return;le.last=pe;const V=le.c;V.clearRect(0,0,192,192),V.beginPath(),V.arc(96,96,76,0,Ci),V.strokeStyle=s,V.lineWidth=18,V.stroke(),V.strokeStyle=o,V.lineWidth=le===Qt?11:5,V.stroke(),V.beginPath(),V.arc(96,96,76,-Math.PI/2,Ci*ce-Math.PI/2),V.strokeStyle=a,V.lineWidth=14,V.stroke(),le===Qt&&(V.beginPath(),V.arc(96,96,22,0,Ci),V.fillStyle=o,V.fill(),V.strokeStyle=s,V.lineWidth=5,V.stroke()),le.map.needsUpdate=!0}const vr=ge?9:3,ti=[...r.actions,...Array(vr-3).fill(["",()=>{}]),["回正|Recenter",()=>{N.roomYaw=N.turn=N.pitch=0,ve=!0,tt()}],["收起|Close",tt],["退出全空间|Exit VR",()=>ne?.end()]].map(([le,ce],pe)=>({text:Ri(le),run:ce,x:De+36+pe%3*364,y:ge?[106,246,520,660][Math.floor(pe/3)]:pe<3?116:372,w:352,h:ge?122:136})),xo=[{id:0,x:79,y:233,w:698,h:450},{id:1,x:935,y:233,w:698,h:450},{id:vr+2,x:626,y:741,w:460,h:106}];let _o="",xr=!1,Hr=!1,_r=!1;const Yi=De+212,P=728,H=De+176,K=91;function ee(le){const ce=r.page?.();if(ce)for(const[Ze,[lt,Je]]of ce.actions.entries())ti[Ze].text=lt,ti[Ze].run=Je;xr=!!ce?.chart,Hr=ce?.slider!=null;const pe=String(ce?.chart?.image.naturalWidth)+!!ce?.portrait+le+N.source+(ce?.object?.id??"")+(ce?.range??"")+(ce?.title??"")+(ce?.hint??"")+ti.map(Ze=>Ze.text).join();if(_o===pe)return;_o=pe;const V=On.c;V.clearRect(0,0,rt,ae);function Me(Ze,lt,Je,ct,Nt,mt,Vt){V.beginPath(),V.roundRect(Ze,lt,Je,ct,Nt),V.fillStyle=mt,V.fill(),V.lineWidth=4,V.strokeStyle=Vt,V.stroke()}function ze(Ze,lt,Je,ct,Nt,mt){V.fillStyle=Nt,V.font="600 "+ct+"px system-ui,sans-serif",V.textAlign="center",V.textBaseline="middle",V.fillText(Ve(Ze),lt,Je,mt)}if(Me(6,6,rt-12,ae-12,r.sides===4?12:58,s,a),ce?.choice){ze(ce.title,rt/2,102,62,o,1310);const Ze=N.source==="controller";ze(Ze?"指向选项，按扳机确认":"用圆点对准选项，停留一秒或捏合确认",rt/2,171,34,a,1320);for(const[lt,Je]of xo.entries()){const ct=Je.x+Je.w/2,Nt=le===Je.id;if(Me(Je.x,Je.y,Je.w,Je.h,38,Nt?"#123f50":"#0b2438",Nt?o:"#2e7885"),lt===2){ze("退出全空间",ct,794,37,Nt?o:a,400);continue}const mt=361,Vt=V.createRadialGradient(ct-29,mt-34,0,ct,mt,69);if(Vt.addColorStop(0,"#e4fffa"),Vt.addColorStop(.34,lt?"#7aa5ff":a),Vt.addColorStop(1,"#08152e"),V.fillStyle=Vt,V.beginPath(),V.arc(ct,mt,65,0,Ci),V.fill(),V.strokeStyle=lt?"#93bdff":a,V.lineWidth=4,V.beginPath(),V.ellipse(ct,mt,135,38,-.31,0,Ci),V.stroke(),lt)V.beginPath(),V.moveTo(ct-5,mt+13),V.lineTo(ct+37,mt-33),V.lineTo(ct+19,mt+28),V.lineTo(ct+10,mt+8),V.fillStyle=o,V.fill();else for(const xn of[.2,2.4,4.2])V.beginPath(),V.arc(ct+128*Math.cos(xn)+12*Math.sin(xn),mt-41*Math.cos(xn)+36*Math.sin(xn),10,0,Ci),V.fillStyle=o,V.fill();ze(ti[lt].text,ct,504,59,o,606),ze(ce.choice[lt],ct,595,36,a,608)}On.map.needsUpdate=!0;return}if(ze(ce?.title||Ri(r.title),De+576,61,46,o,1e3),ge){Me(28,28,525,ae-56,34,"#102d40","#245062");const Ze=ce.object;ze(ce.article?"目标档案":"当前位置",290,87,32,a,438);const lt=ce.color,Je=V.createRadialGradient(256,173,7,293,224,109);Je.addColorStop(0,"#ffffff"),Je.addColorStop(.33,lt),Je.addColorStop(1,"#061522"),ce.portrait?V.drawImage(ce.portrait,200,129,180,180):(V.fillStyle=Je,V.beginPath(),V.arc(290,219,90,0,Ci),V.fill()),V.strokeStyle=a,V.lineWidth=3,V.beginPath(),V.ellipse(290,219,163,47,-.34,0,Ci),V.stroke(),ze(Ze.name,290,366,55,o,468),ze(Ze.kind+"   ·   "+ce.range,290,429,32,a,466),V.textAlign="left",V.textBaseline="middle",V.fillStyle=o,V.font="34px system-ui,sans-serif";let ct="",Nt=508;const mt=Ve(Ze.info),Vt=mt.includes(" ")?mt.match(/\S+\s*/g)||[mt]:Array.from(mt);for(const xn of Vt)ct&&V.measureText(ct+xn).width>446&&(V.fillText(ct.trimEnd(),70,Nt),ct="",Nt+=49),ct+=xn;ct&&V.fillText(ct.trimEnd(),70,Nt),ze(N.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   抬右手推进",290,828,30,a,452)}if(ce?.chart){const{image:Ze,sites:lt,point:Je}=ce.chart;Ze.naturalWidth&&V.drawImage(Ze,H,K,800,400);for(const ct of[...lt,Je])V.beginPath(),V.arc(H+400+ct.lon*800/360,K+200-ct.lat*400/180,ct===Je?15:6,0,Ci),V.fillStyle=a,V.strokeStyle="#ffcc68",V.lineWidth=5,ct===Je?V.stroke():V.fill()}if(Hr){for(const[lt,Je]of[[0,De+36],[2,De+980]])Me(Je,106,136,122,28,lt===le?a:s,a),ze(ti[lt].text,Je+68,167,55,lt===le?s:o,110);Me(Yi,146,P,9,5,"#244d61","#244d61");const Ze=ce.slider*P;V.fillStyle=a,V.fillRect(Yi,146,Ze,9),V.beginPath(),V.arc(Yi+Ze,150,le===1?21:16,0,Ci),V.fill();for(const[lt,Je]of["0.01×","0.1×","1×","10×","100×"].entries())ze(Je,Yi+lt*P/4,205,27,o,105)}for(const[Ze,lt]of ti.entries()){if(Hr&&Ze<3||xr&&Ze<6||!lt.text)continue;Me(lt.x,lt.y,lt.w,lt.h,r.sides===4?8:36,Ze===le?a:s,Ze===le?o:a);const Je=lt.text.split(`
`);ze(Je[0],lt.x+lt.w/2,lt.y+lt.h/2-(Je[1]?21:0),41,Ze===le?s:o,320),Je[1]&&ze(Je[1],lt.x+lt.w/2,lt.y+lt.h/2+25,28,Ze===le?s:a,329)}const Yt={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[N.source];xr||ze(Ri(Yt)+"  ·  "+Ri(N.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),De+543,ae/2,33,a,300),xr||ze(Ri("移出 1 秒收起|Aim away 1 s to hide"),De+901,ae/2,29,a,358);const hn=Ve(ce?.hint)||Ri(N.source==="controller"&&r.controllerHint||r.hint);if(ce?.article)ze("选择「飞往目标」启航   ·   从星图选择其他目的地",De+576,ae-72,31,a,1030);else if(hn.length<=34)ze(hn,De+576,ae-72,31,o,1050);else{const Ze=Math.ceil(hn.length/2);ze(hn.slice(0,Ze),De+576,ae-92,29,o,1050),ze(hn.slice(Ze),De+576,ae-52,29,o,1050)}On.map.needsUpdate=!0}const G=new n.Quaternion,_e=u(),Ie=u();function Ge(le,ce){if(G.copy(le.quaternion).invert(),_e.copy(ce.position).sub(le.position).applyQuaternion(G),Ie.set(0,0,-1).applyQuaternion(ce.orientation).applyQuaternion(G),Ie.z>=-.001||_e.z<=0)return-2;if(f.copy(_e).addScaledVector(Ie,-_e.z/Ie.z),le===$e)return f.lengthSq()<(je?.136:.108)**2?6:-2;const pe=(f.x/zt+.5)*rt,V=(.5-f.y/Rt)*ae;if(pe<0||V<0||pe>rt||V>ae)return-2;if(z){if(f.distanceToSquared(w)<.052**2)return-1;z=!1}return r.choosing?.()?xo.find(Me=>pe>=Me.x&&pe<=Me.x+Me.w&&V>=Me.y&&V<=Me.y+Me.h)?.id??-1:Hr&&(_r||V>=106&&V<=228)?(N.fraction=Math.max(0,Math.min(1,(pe-Yi)/P)),_r||pe>=Yi-32&&pe<=Yi+P+32?1:pe>=De+36&&pe<=De+172?0:pe>=De+980&&pe<=De+1116?2:-1):xr&&V<512?(N.mapX=(pe-H)/800,N.mapY=(V-K)/400,N.mapX>=0&&N.mapX<=1&&N.mapY>=0&&N.mapY<=1?0:-1):ti.findIndex(Me=>Me.text&&pe>=Me.x&&pe<=Me.x+Me.w&&V>=Me.y&&V<=Me.y+Me.h)}function Oe(le,ce,pe,V,Me){le.quaternion.copy(ce.orientation),le.position.set(pe,V,Me).applyQuaternion(le.quaternion).add(h)}function tt(){N.menu=!1,_r=!1,Ee=!0,O(null,0),X(null,0),ke=-1}function at(le,ce){z=!ce,E(T.orientation,le,ce?0:.5),Oe(B,T,0,0,-1.25),z&&(E(T.orientation,le),G.copy(B.quaternion).invert(),w.set(0,0,-1).applyQuaternion(T.orientation).applyQuaternion(G),w.multiplyScalar(-1.25/w.z))}function Ye(le,ce=N.source==="controller"){tt(),N.menu=!0,r.menuOpen?.(),at(le,ce),r.release?.()}function St(le,ce=e.xr.getFrame()){if(!N.active||!ce||!et)return!1;const pe=ce.getViewerPose(et)?.transform;if(!pe||ne.visibilityState!=="visible")return We(),!1;h.copy(pe.position),N.roomLook.set(0,0,-1).applyQuaternion(pe.orientation),d=pe,N.dt=J?Math.min(.05,Math.max(0,(le-J)/1e3)):0,(le-J>550||J>le)&&(qe(),r.release?.()),J=le,ve&&(_.copy(h),Oe($e,pe,.87,-.56,-1.26),$e.quaternion.setFromUnitVectors(m.set(0,0,1),f.subVectors(h,$e.position).normalize()),ve=!1);const V=Array.from(ne.inputSources),{pointer:Me,active:ze,changed:Yt}=oe.sample(le,ce,et,V,Z,h);te=Me,r.gloves?.draw(ce,et,V,Me?ze:null,h);const hn=!!Me&&Z===Me.s;Z=null,Yt&&(qe(),Ee=!Me,r.release?.());let Ze={},lt,Je,ct=!1,Nt=!1,mt=!1,Vt=!1,xn=!1,Gn=!1,qc=!1,jc=!1,Yc=0,Zc=0,xf=0,_f=0;const yo=r.choosing?.();yo&&!N.menu?(Ye(pe,!!Me),ee(-1)):Yt&&N.menu&&at(pe,!!Me);const Jc=N.menu?B:$e;if(Me){xn=!!Me.buttons[0]?.pressed||hn,Gn=!!Me.buttons[5]?.pressed;for(const{s:an,buttons:Gr,axes:yr}of ze)if(jc||=!!Gr[3]?.pressed,Vt||=!!Gr[4]?.pressed,qc||=!!Gr[1]?.pressed,yr.length>=2){const Af=Gd(yr[yr.length-2]),Rf=-Gd(yr[yr.length-1]);an.handedness==="right"?(xf=Af,_f=Rf):(Yc=Af,Zc=Rf)}}else for(const an of V)if(an.hand){const Gr=Jy(ce,an,et,k.get(an));k.set(an,Gr);const yr=Ky(ce,an,et,Q.get(an));Q.set(an,yr),an.handedness==="left"?mt||=Gr:(Gr&&(ct=!0),yr&&(Nt=!0,Je=an))}else an.targetRayMode==="gaze"&&(lt=ce.getPose(an.targetRaySpace,et)?.transform);const p0=r.practising?.(),Mo=!Me&&le<R;mt||ct||Nt||p0||Mo?L.reset():Me||(Ze=L.sample(le,ce,et,V,pe));const yf=!!Ze.anchor&&Ze.side==="right",Mf=!Me&&!N.menu&&!ct&&!Nt&&!mt&&!he&&!r.guided?.()&&!yf&&!Ze.held;Mf||I.reset();const fa=Mf&&I.sample(le,ce,et,V,h);(fa||I.pointing&&!yf)&&(L.reset(),Ze={});const Ms=mt||ct||Gn||xn||xe,m0=Ms&&!me,g0=(mt||Gn)&&!N.primaryHeld;N.primaryHeld=mt||Gn,me=Ms,!Ms&&!qc&&!Yc&&!Zc&&(Ee=!1);const So=Vt&&!U;U=Vt;const bo=lt||pe;b.position=bo.position,E(b.orientation,bo);const wo=!!he;let Ss=Me?.ray||(lt?b:he||b);N.source=Me?"controller":lt?"gaze":wo?"select":"head",Ms||(_r=!1);const Sf=W&&!N.menu&&!Me&&!wo&&Ge($e,bo)>=0;Sf&&(Ss=bo);const da=W&&(Sf||!N.menu&&!Me&&Ge($e,Ss)>=0);je=da,!N.menu&&!da&&!he&&!Me&&(D=!1);const v0=da&&!D&&!Mo&&!I.pointing&&!Ze.anchor&&!Ms,Zi=N.menu?Ge(B,Ss):v0?6:-2,Kc=Zi!==-2,bf=(m0||xe)&&(!Ee||Yt&&!!Me);he=null,xe=!1;const $c=O(!Me&&Zi>=0?N.source+Zi:null,le,bf);yo&&(So||Ze.open)?Ye(pe,!!Me):So&&!yo?N.menu?tt():Ye(pe):N.menu?!yo&&X(Kc?null:"away",le).fire?tt():_r&&Zi===1?ti[1].run():Zi>=0&&(Me?bf:$c.fire)&&(_r=Hr&&Zi===1&&Ms,r.feedback?.(),Me?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(.32,28),Ce=le,ti[Zi].run(),Zi<vr&&r.dismiss?.()&&tt(),Ee=!0):Ze.open?Ye(pe):$c.fire&&(D=!0,Ye(lt||pe));const Eo=Jc===(N.menu?B:$e)&&Kc;if(ke=Eo?Zi:-1,$e.visible=W&&!N.menu&&!Me,B.visible=N.menu,Ae.scale.setScalar(1+.05*Math.sin(le*.003)),Be.m.position.z=.031+.006*Math.sin(le*.003),N.menu&&(ee(ke),Oe(ji.m,pe,0,0,-1.16),ji.m.rotateZ(.14*Math.sin(le*.004)),ji.m.scale.setScalar(1+.1*Math.sin(le*.005)+(le-Ce<230?.2:0))),ji.m.visible=N.menu&&!!Me&&!xr,N.trackingLabel=!N.menu&&!da&&!Ze.anchor&&!So&&!ct&&!Nt,qi.visible=!!Me,ei.copy(Ss.position),gr.set(0,0,-1).applyQuaternion(Ss.orientation),Qt.m.visible=Eo||N.menu||!!Me,Qt.m.quaternion.copy(pe.orientation),Qt.m.visible){const an=Eo?f.applyQuaternion(Jc.quaternion).add(Jc.position).distanceTo(Ss.position):N.menu?1.24:3;N.placeCursor(an)}ha(Qt,Eo?$c.progress:0),Ei.m.visible=!N.menu&&!!Ze.anchor,Ei.m.visible&&(Ei.m.position.copy(Ze.anchor),Ei.m.position.y+=.055,Ei.m.quaternion.copy(pe.orientation),ha(Ei,Ze.progress));const Ti=!N.menu&&!Ee&&!Kc&&!Ze.anchor&&!Ze.held&&!So;Te(Ti&&!mt?Je:null,ce),N.quick=Ti&&jc&&!Y,Y=jc;const wf=an=>Math.sign(an)*Math.pow(Math.max(0,(Math.abs(an)-.18)/.82),1.45);if(Ti&&Me){const an=Math.min(N.dt,.03333333333333333);N.turn-=wf(xf)*an*.79,N.pitch=n.MathUtils.clamp(N.pitch+wf(_f)*an*.62,-1.48,1.48)}i.getWorldDirection(S);const x0=Math.atan2(-S.x,-S.z)+N.turn;p.setFromAxisAngle(v,x0).multiply(g.setFromAxisAngle(x,N.pitch)),N.suitRotation.copy(p),p.multiply(g.setFromAxisAngle(v,-N.roomYaw)),l.quaternion.copy(p),l.position.copy(i.position).sub(f.copy(_).applyQuaternion(p)),N.orientation.copy(pe.orientation).premultiply(p),N.head.copy(h).applyQuaternion(p).add(l.position),N.look.set(0,0,-1).applyQuaternion(N.orientation),N.rayOrigin.copy(ei).applyQuaternion(p).add(l.position),N.rayDirection.copy(gr).applyQuaternion(p),m.copy(gr),N.aim=Math.atan2(m.x,-m.z)-N.turn,N.aim=Math.atan2(Math.sin(N.aim),Math.cos(N.aim)),N.elevation=m.y,N.action=Ti&&!Mo&&(mt||Gn||wo),N.pressed=!ct&&!Nt&&!xn&&Ti&&!da&&!Mo&&(g0||wo),Ze.held&&I.reset(),Ti&&fa&&(R=le+320,N.rayDirection.copy(fa.direction).applyQuaternion(p)),N.grip=Ti&&(qc||!!fa?.boost),N.stickFlight=Ti&&!!Me&&!xn,N.steer=Ti&&!xn?Yc:0,N.thrust=Ti?xn||fa?1:Zc:0;const Ef=Math.cos(N.aim),Tf=Math.sin(N.aim);return N.x=N.steer*Ef+N.thrust*Tf,N.y=N.thrust*Ef-N.steer*Tf,N.drive=N.steer||(N.thrust?Math.sign(N.aim)*Math.min(1,Math.max(0,Math.abs(N.aim)-.09)*1.6):0),He=e.getRenderTarget(),e.xr.enabled=!1,r.input?.(N),!0}function Ut(){if(!N.active)return;if(l.updateMatrixWorld(!0),e.getRenderTarget()!==He&&e.setRenderTarget(He),e.xr.enabled=!0,e.autoClear=!0,!e.reversedDepthBuffer||!e.backend?.isWebGLBackend){e.render(t,c);return}const le=e.xr,ce=le.cameraAutoUpdate;le.updateCamera(c);for(const pe of le.getCamera().cameras){const{near:V,far:Me,projectionMatrix:ze}=pe;ze.elements[10]=V/(Me-V),ze.elements[14]=V*Me/(Me-V),pe.projectionMatrixInverse.copy(ze).invert()}le.cameraAutoUpdate=!1;try{e.render(t,c)}finally{le.cameraAutoUpdate=ce}}return N}const ms={smooth:{label:"流畅",scale:.81,foveation:.8,msaa:!1,earth:"2k_earth_daymap.jpg",clouds:"2k_earth_clouds.jpg",keep:4,anisotropy:2,loops:[4,8],galaxySteps:6,haze:.6,shadow:1024,reflections:!1},balanced:{label:"均衡",scale:.9,foveation:.6,msaa:!0,earth:"4k_earth_daymap.jpg",clouds:"2k_earth_clouds.jpg",keep:8,anisotropy:4,loops:[5,9],galaxySteps:8,haze:1,shadow:1024,reflections:!0},high:{label:"精细",scale:1,foveation:.4,msaa:!0,earth:"8k_earth_daymap.jpg",clouds:"clouds.webp",keep:12,anisotropy:8,loops:[7,12],galaxySteps:14,haze:1,shadow:2048,reflections:!0}},Va=["auto",...Object.keys(ms)],Ym="starflight.quality";function Qy(n,e){const t=+(/Adreno\D*(\d{3})/i.exec(n||"")?.[1]||0);return t>=800?e?"high":"balanced":t>=700?"balanced":"smooth"}function eM({userAgent:n="",mobile:e=!1,gpu:t=()=>""}){return!e||/PICO\s*Space\s*Pro/i.test(n)?"high":/PICO\s*4\s*Ultra|Quest\s*3/i.test(n)?"balanced":/PICO\s*(4|Neo|G3)|Quest\s*(2|Pro)/i.test(n)?"smooth":Qy(t(),/PICO|Quest|\bVR\b|XR|X11; Linux/i.test(n))}function tM(){try{const n=document.createElement("canvas").getContext("webgl2"),e=n.getExtension("WEBGL_debug_renderer_info"),t=n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER);return n.getExtension("WEBGL_lose_context")?.loseContext(),String(t)}catch{return""}}function nM(){let n;try{n=localStorage.getItem(Ym)}catch{}return[new URLSearchParams(globalThis.location?.search).get("quality"),n].find(t=>Va.includes(t))||"auto"}function Zm(n){try{localStorage.setItem(Ym,n)}catch{}}function iM(n){const e=nM(),t=eM({userAgent:navigator.userAgent,mobile:n,gpu:tM}),i=e==="auto"?t:e;return{...ms[i],mode:e,auto:t,tier:i,mobile:n,loops:ms[i].loops.slice()}}function rM(n,e){let t=0,i=0,r=0,s=0,a=0,o=0;const l=[()=>e.foveation(Math.max(n.foveation,.8)),()=>{n.loops=[3,5],e.foveation(1)},()=>e.frameRate(72)];return{get level(){return a},start(c){t=1e3/(c||90),i=r=s=a=0,o=180,n.loops=ms[n.tier].loops.slice()},rate(c){c&&(t=1e3/c)},sample(c,u=!1){if(!(a>=l.length||!t)){if(u||c>250){o=90,i=r=0;return}if(o>0){o--;return}i++,c>t*1.4&&r++,!(i<120)&&(s=r>i*.2?s+1:0,i=r=0,!(s<2)&&(l[a++](),s=0,o=120))}}}}const se=n=>document.getElementById(n);document.documentElement.lang=ui;document.title=Ve(document.title);gc(se("hud"));gc(se("panel"));gc(se("startup"));if(!ui.startsWith("zh")){for(const n of nn){const e=Zt.findIndex(([t])=>t===n.id);n.info=Cf[n.id]||Zt[e][1]}for(const n of Vi)n.info=Cf[n.id]||Zt.find(e=>e[2]===n.id)[1]}const Pe=new ry,Jm=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),Vn=iM(Jm),li=new Sm({logarithmicDepthBuffer:!0,antialias:Vn.msaa,powerPreference:"high-performance",alpha:!1});document.body.prepend(li.domElement);Vn.reflections&&(Vn.environment=vy(li));const sa=li.domElement,Ln=new kh,_t=new Bn(60,1,.036,6e3);_t.rotation.order="YXZ";_t.userData.suit=!0;let pl=Math.min(devicePixelRatio,Jm?1:1.6);function kc(){li.xr.isPresenting||(li.setPixelRatio(pl),li.setSize(innerWidth,innerHeight),_t.aspect=innerWidth/innerHeight,_t.fov=_t.aspect<1?82:60,_t.updateProjectionMatrix())}kc();window.addEventListener("resize",kc);const Or=new wt;Ln.add(Or);const ml=Fy(Or,_t,Vn,Ln);Ln.background=Or.background;let Ke=null,Jt=null,dh=-1;const sM=ey(Ln);let Dr=!0,Pr=null,Bc=!1,Oi,fc=!1,dt=ue.station,Sn=0;const aM={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},Vc=n=>aM[n.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][n.section],Ii=new Set;function aa(){Ii.clear(),Pr=null,Bc=!1}window.addEventListener("blur",aa);document.addEventListener("visibilitychange",aa);function as(n){const e=se("power");e.value=String(n),e.style.setProperty("--level",(3+Number(e.value))/7*100+"%"),Pe.throttle=10**e.value,Pe.locate(),se("factor").textContent="×"+Number(Pe.throttle.toPrecision(2))}se("less").onclick=()=>as(Number(se("power").value)-.5);se("more").onclick=()=>as(Number(se("power").value)+.5);se("power").oninput=n=>as(n.target.value);sa.onwheel=n=>as(Number(se("power").value)-Math.sign(n.deltaY)*.18);sa.onpointerdown=n=>{if(!se("panel").hidden){Si();return}Pr=[n.clientX,n.clientY],sa.setPointerCapture(n.pointerId)};sa.onpointermove=n=>{Pr&&(_t.rotation.y-=(n.clientX-Pr[0])*.004,_t.rotation.x=we.clamp(_t.rotation.x-(n.clientY-Pr[1])*.004,-1.57079,1.57079),Pr=[n.clientX,n.clientY])};sa.onlostpointercapture=()=>Pr=null;se("fly").onpointerdown=n=>{Bc=!0,n.currentTarget.setPointerCapture(n.pointerId)};se("fly").onlostpointercapture=()=>Bc=!1;window.onkeydown=n=>{if(n.code==="Escape"){Si(),ci();return}n.target.id==="orbitRate"||n.repeat||(n.code==="KeyR"&&se("panel").hidden&&r0(),n.code==="KeyM"&&(se("panel").hidden?vo():Si()),n.code==="KeyH"&&(se("hud").hidden=!se("hud").hidden),n.code==="KeyF"&&(fc=!fc,l0()),n.code==="KeyV"&&$m(),n.code==="KeyP"&&n0(),n.code==="Space"&&(ci(),n.preventDefault()),n.code==="Home"&&$n(ue.station),se("panel").hidden&&Ii.add(n.code))};window.onkeyup=n=>Ii.delete(n.code);const lf=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+n+"</svg>",cf={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',photo:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function ys(n,e,t,i=!1){const r=document.createElement("button");r.id=n,r.title=Ve(e),r.setAttribute("aria-label",Ve(e)),r.innerHTML=lf(cf[n]),r.onclick=t,r.classList.toggle("active",i),se("tools").append(r)}const Km=n=>Ve("画质")+" · "+(n==="auto"?Ve("自动")+" ("+Ve(ms[Vn.auto].label)+")":Ve(ms[n].label));function oM(){const n=Vn.mode=Va[(Va.indexOf(Vn.mode)+1)%Va.length];Zm(n);const e=Vn.tier=n==="auto"?Vn.auto:n,{scale:t,foveation:i,loops:r}=ms[e];Object.assign(Vn,{scale:t,foveation:i,loops:r.slice()}),fe.setFoveation(i)}function $m(){_t.userData.suit=!_t.userData.suit,se("suit").classList.toggle("active",_t.userData.suit)}function Qm(){Dr=!Dr,se("labels").classList.toggle("active",Dr)}ys("labels","天体标注",Qm,!0);ys("suit","切换第一 / 第三人称 (V)",$m,!0);ys("photo","拍照 (P)",n0);ys("sound","背景音乐与音效",e0,!0);ys("settings","飞行设置",()=>{mr(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`);const n=document.createElement("select");n.id="languages",n.setAttribute("aria-label","Language");for(const[r,s]of["简体中文","繁體中文","English","Español","Français","Deutsch","日本語","한국어"].entries())n.add(new Option(s,pc[r]));n.value=ui,n.onchange=()=>{try{localStorage.setItem("picopako.language",n.value)}catch{}const r=new URL(location.href);r.searchParams.set("lang",n.value),location.replace(r)},se("content").prepend(n);const e=document.createElement("select");e.id="quality",e.setAttribute("aria-label",Ve("画质"));for(const r of Va)e.add(new Option(Km(r),r));e.value=Vn.mode,e.onchange=()=>{Zm(e.value);const r=new URL(location.href);r.searchParams.delete("quality"),location.replace(r)},n.after(e);const t=se("orbitRate");function i(){t.value=kn.fraction,t.style.setProperty("--level",t.value*100+"%"),se("rateValue").value=(bn.rate?"":Ve("暂停")+" · ")+kn.label,t.setAttribute("aria-valuetext",se("rateValue").value),se("freeze").textContent=Ve(bn.rate?"暂停运转":"继续运转")}t.oninput=()=>{kn.set(+t.value),i()},se("freeze").onclick=()=>{kn.pause(),i()},se("normalRate").onclick=()=>{kn.set(.5),i()},se("slower").onclick=()=>{kn.nudge(-1),i()},se("faster").onclick=()=>{kn.nudge(1),i()},i(),se("body").onclick=()=>{_t.userData.hideBody=!_t.userData.hideBody,Si()}});ys("help","操作指南",dM);ys("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Ir("当前浏览器不支持全屏")));se("atlas").innerHTML=lf(cf.map)+Ve("星图导航");se("atlas").onclick=vo;se("here").onclick=()=>Ke?mr("<small>"+Ke.site.coords+"</small><h2>"+Ke.site.name+"</h2><p>"+Ke.site.info+"</p>"+uf(oo(dt))):ff(dt);se("stop").onclick=ci;se("close").onclick=Si;let Pn,rs=!0;function Hc(){!rs||!window.AudioContext||(Pn||(Pn=F_()),Pn.enable(!0))}function e0(){rs=!rs,rs?Hc():Pn?.enable(!1),se("sound").classList.toggle("active",rs)}window.addEventListener("pointerdown",n=>{n.target.closest("#sound")||Hc()},{capture:!0,once:!0});window.addEventListener("keydown",Hc,{once:!0});document.addEventListener("visibilitychange",()=>Pn?.enable(!document.hidden&&rs));document.addEventListener("click",n=>{n.target.closest("button")&&Pn?.cue("click")});function mr(n){aa(),se("panel").hidden=!1,se("content").innerHTML=n,gc(se("content")),se("panel").scrollTop=0;for(const e of document.querySelectorAll("[data-stop]"))e.onclick=()=>gs(e.dataset.stop)}function Si(){se("panel").hidden=!0}function gs(n){if(n==="record")return $n(ue.voyager,!0);if(n==="landing")return cM();if(n==="rise"&&Ke?.site.id==="ce3"){Si(),ci(),pf();return}if(n==="reset"){Si(),Ke.reset(),_t.rotation.set(0,0,0),fe.roomYaw=fe.turn=fe.pitch=0;return}const[,e,t]=_i[n];$n(ue[e],t?n:!1)}function uf(n){return'<div class="quick">'+n.map(e=>'<button data-stop="'+e+'">'+_i[e][0]+"</button>").join("")+"</div>"}let Fi=zc(14,36);const Vu=new Image;function lM(){return Vu.src||(Vu.src="./maps/2k_moon.jpg"),{image:Vu,point:Fi,sites:Vi}}function t0(){Fi=zc(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function cM(){mr('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+Vi.map((t,i)=>'<button data-pin="'+i+'" aria-label="'+t.name+'" style="left:'+(50+t.lon/3.6)+"%;top:"+(50-t.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(Ke?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+Vi.map((t,i)=>'<button class="mission" data-site="'+t.id+'"><b>'+t.name+"</b>　"+t.kind+"<small>"+(Ke?rf(Ke.location,t).text:t.year+"　 ·　 "+t.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=vo;const n=document.querySelector(".lunarMap");function e(){n.style.setProperty("--u",50+Fi.lon/3.6+"%"),n.style.setProperty("--v",50-Fi.lat/1.8+"%"),se("coordinates").textContent=Ve("选址　"+Fi.coords)}e(),n.onclick=t=>{if(t.target!==n)return;const i=n.getBoundingClientRect();Fi=zc(90-180*(t.clientY-i.top)/i.height,360*(t.clientX-i.left)/i.width-180),e()},se("randomPoint").onclick=()=>{t0(),e()},se("choosePoint").onclick=()=>Ha(Fi),Vi.forEach((t,i)=>{document.querySelector('[data-pin="'+i+'"]').onclick=()=>Ha(t),document.querySelector('[data-site="'+t.id+'"]').onclick=()=>Ha(t)})}function Ha(n){$n(ue.moon,n.custom?n:n.id)}let si=null,Hu=!1;const jn=new Mt(new Tt(460,32,20),new Pt({color:66317,transparent:!0,side:Kt,depthWrite:!1}));jn.renderOrder=92;function uM(n,e,t){const i=new wt;Ln.add(i,jn);const r=n?V_(i,li,n,Vn):N_(i,e),s=e==="pale"?140:680,a=Or.children.filter(_=>_.isLight).map(_=>[_,_.intensity]);function o(_){const S=new Map;return _.traverse(d=>{d.isGroup&&(d.renderOrder=100),d.material&&!S.has(d.material)&&(S.set(d.material,{transparent:d.material.transparent,opacity:d.material.opacity}),d.material.transparent=!0)}),S}const l=n&&o(i);if(!n)for(const _ of i.children)_.renderOrder=100;let c,u;t&&(c=new wt,c.add(t.group,t.sky),Ln.add(c),u=o(c));function h(){t&&(t.dispose(),c.removeFromParent(),t=u=c=null,li.shadowMap.enabled=!0)}function m(_){if(n){const d=t?1-we.smootherstep(_,.13,.35):0;if(t){const b=we.smoothstep(_,0,.41);c.position.set(0,-44*b,-82*b);for(const[T,C]of u)T.opacity=C.opacity*d;d||h()}const p=we.smootherstep(_,.47,.74);i.visible=p>0;const v=1-we.smoothstep(_,.42,1),g=-44*v**2,x=-110*v**2,M=Pe.route;if(M?.landing){const b=M.duration*(_-M.landing.last);if(b>0){const T=Math.hypot(g-i.position.y,x-i.position.z)/b/1e3;Pe.speed=we.lerp(Pe.speed,T,p)}M.landing.last=_,M.landing.altitude=r.altitude-g}i.position.set(0,g,x);for(const[b,T]of a)b.intensity=T*(1-p-d);for(const[b,T]of l)b.opacity=T.opacity*p;jn.material.opacity=d+we.smoothstep(_,.53,.74),jn.visible=p+d>0,jn.scale.setScalar(11),jn.material.depthFunc=Xa,jn.material.depthWrite=!0;return}const S=we.smoothstep(_,.37,1);i.visible=S>0,i.position.z=-s*(1-S)**2,jn.material.opacity=we.smoothstep(_,.43,.82),r.update(0),e==="pale"&&(se("aim").hidden=!0)}function f(_){if(h(),n){jn.visible=!0,jn.scale.setScalar(1),jn.material.depthFunc=Ur,jn.material.depthWrite=!1;for(const[S,d]of l)S.transparent=d.transparent,S.opacity=d.opacity;i.traverse(S=>{S.isGroup&&(S.renderOrder=0)})}for(const[S,d]of a)S.intensity=d;return _?r.dispose():Ln.add(...i.children.slice()),Ln.remove(i,jn),si=null,se("aim").hidden=!1,r}return m(0),{approach:m,finish:f,site:n}}function hf(n=!1){si?.finish(!0),!(!Ke&&!Jt)&&(Jt?.dispose(),Jt=null,dh=-1,se("aim").hidden=!1,n||Ke?.dispose(),Ke=null,Or.visible=!0,Ln.background=Or.background,la="")}const Ys=new Set;try{for(const n of JSON.parse(localStorage.getItem("starflight.visited"))||[])ue[n]&&Ys.add(n)}catch{}function hM(n){if(!Ys.has(n.id)){Ys.add(n.id);try{localStorage.setItem("starflight.visited",JSON.stringify([...Ys]))}catch{}}}function n0(){fe.active||(li.render(Ln,_t),sa.toBlob(n=>{if(!n)return Ir("照片保存失败");const e=document.createElement("a");e.href=URL.createObjectURL(n),e.download="starflight-"+(Ke?.site.id||dt.id)+".png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e4),Ir("照片已保存")},"image/png"))}function vo(){let n='<small>STAR ATLAS</small><h2>星图导航</h2><p id="explored">'+Ve("已到访")+" "+Ys.size+" / "+nn.length+'</p><input id="search" type="search" autocomplete="off" aria-label="'+Ve("搜索地点")+'" placeholder="'+Ve("搜索地点")+'"><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+uf(["landing","cabin","system","earthMoon","rings","lab","arm","blueRing","dustLane","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[t,i]of oc.entries()){n+="<h3>"+i+"</h3>";for(const r of nn.filter(s=>s.section===t))n+='<button class="row" data-id="'+r.id+'"><i class="orb" style="--dot:'+Vc(r)+'"></i>'+r.name+(Ys.has(r.id)?'<em class="seen" title="'+Ve("已到访")+'">✓</em>':"")+"<span>"+Jn(r.d)+"</span> ›</button>"}mr(n),se("guidebook").onclick=i0;const e=[...document.querySelectorAll(".row")];se("search").oninput=t=>{const i=t.target.value.trim().toLowerCase();for(const r of e){const s=ue[r.dataset.id];r.hidden=!!i&&![s.name,Ve(s.name),Ve(s.kind),s.id].some(a=>a.toLowerCase().includes(i))}for(const r of se("content").querySelectorAll(".quick,#guidebook"))r.hidden=!!i;for(const r of se("content").querySelectorAll("h3")){let s=r.nextElementSibling;for(;s?.classList.contains("row")&&s.hidden;)s=s.nextElementSibling;r.hidden=!s?.classList.contains("row")}},se("search").onkeydown=t=>{t.key==="Enter"&&e.find(i=>!i.hidden)?.click(),t.key!=="Escape"&&t.stopPropagation()};for(const t of document.querySelectorAll(".row"))t.onclick=()=>ff(ue[t.dataset.id])}function fM(n){const e=$_(n.id);return e.length?'<dl class="facts">'+e.map(([t,i])=>"<div><dt>"+t+"</dt><dd>"+i+"</dd></div>").join("")+"</dl>":""}function ff(n){mr('<button class="back">‹ 星图导航</button><small>'+n.kind+"</small><h2>"+n.name+"</h2><p>"+n.info+"</p>"+fM(n)+uf(oo(n))+"<h3>距目标中心</h3>"+Jn(n.d)+(js(n)?"<h3>参考半径</h3>"+Jn(n.r):"")+'<button id="go" class="primary">'+lf(cf.map)+"飞往"+n.name+'</button><button id="look" class="secondary">对准目标</button>');const e=document.createElement("div");e.id="portrait",document.querySelector(".back").after(e),qm(n.id,t=>e.replaceChildren(t)),document.querySelector(".back").onclick=vo,se("go").onclick=()=>$n(n),se("look").onclick=()=>{ci(),hf(),Si(),Oi=n,_t.lookAt(n.delta),Dr=!0,se("labels").classList.add("active")}}function dM(){if(!ui.startsWith("zh")){mr('<small>STARFLIGHT</small><h2>操作指南</h2><h3>自动漫游</h3><p>R · 继续漫游　 M · 星图导航　 V · 切换视角　 P · 拍照　 F · FPS</p><h3>自由飞行</h3><p>W A S D · 飞行　 Q E · 升降　 Shift · 加速　 Space · 中止航行</p><h3>手柄</h3><p>按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达</p><h3>手势</h3><p>右捏拖动转向 · 左捏金色标注直达 · 翻掌或注视徽记一秒开导航</p><button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank">查看影像与软件来源</a></p>'),se("home").onclick=()=>$n(ue.station);return}mr(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发。中断后按 R、点击「继续漫游」可续游。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率，P 保存当前画面。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>抬右手沿食指方向飞行，双手抬起加速，放下右手悬停。空手漫游时通过控制面确认退出。右手握拳拖动转向，左手捏合选取标注，金色箭头可直接飞往。悬停后在胸前翻掌朝上一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标或直达金色标注。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),se("home").onclick=()=>$n(ue.station)}let Wd;function Ir(n){se("message").textContent=Ve(n),se("message").hidden=!1,clearTimeout(Wd),Wd=setTimeout(()=>se("message").hidden=!0,4e3)}let ot=-1,ph=-1,Kn=!1,ai=0,dn=0,Jr=0,bi=!1,ao=0;const sl=Math.ceil(Zt.length/5);try{const n=localStorage.getItem("starflight.route8");dn=Number(n)||0,bi=n!=null&&!!Zt[dn]}catch{}(!Number.isInteger(dn)||!Zt[dn])&&(dn=0);function pM(n){dn=n;try{localStorage.setItem("starflight.route8",String(n))}catch{}}function yi(n){Si(),ot=n-1,Gc()}function i0(){mr("<small>STARFLIGHT   /   "+Zt.length+' STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+(dn+1)+" 站 · "+ps[dn][0]+"</button>"+ps.map(([n],e)=>'<button class="row" data-leg="'+e+'">'+String(e+1).padStart(2,"0")+"　"+n+"<span>›</span></button>").join("")),se("resumeTour").onclick=()=>yi(dn);for(const n of document.querySelectorAll("[data-leg]"))n.onclick=()=>yi(+n.dataset.leg)}function df(){se("tour").textContent=Ve(bi?"继续漫游 · "+(dn+1):"自动漫游")}function Xd(){return bi&&!pn.lengthSq()&&fe.source==="controller"&&Sn<ao&&!Pe.route}function r0(){if(ot>=0){oa();return}if(bi){yi(dn);return}dt===ue.station&&!Pe.cabin&&!Pe.route&&gs("cabin")}df();function s0(n=!1){ao=0,ot>=0&&(bi=!0,Ke&&(Ke.guided=0,Ke.rise=null),n&&(Wc=Sn+9)),df(),ot=-1,Kn=!1,ai=0,se("journey").hidden=!0,se("tour").hidden=!1}function oa(){Kn=!Kn,se("pause").textContent=Ve(Kn?"继续":"暂停")}function pf(){Ke.guided=0,Ke.rise=0,Ke.earthrise(0)}function Gc(){if(ot+1===Zt.length){ci(!0),bi=!1,dn=0,ao=0,df(),Jt?.mode==="horizon"&&(gf=Sn+5);try{localStorage.removeItem("starflight.route8")}catch{}return}Kn&&oa();const[n,e,t]=Zt[++ot];pM(ot),bi=!1,ao=0;const i=ue[n];se("journey").hidden=!1,se("tour").hidden=!0,se("stage").textContent=ot+1+" / "+Zt.length+"　"+ps[ot][0],se("caption").textContent=ps[ot][1],se("skip").textContent=Ve(ot===Zt.length-1?"完成":"下一站"),se("pause").textContent=Ve("暂停"),ai=0,ph=-1,t==="rise"&&Ke?.site.id==="ce3"&&!Pe.route?(se("caption").textContent=e,pf(),ai=Zt[ot][3],se("special").replaceChildren(),la=""):ot===0&&dt===i&&i.d<.08&&!Pe.route&&!Pe.cabin?(se("special").replaceChildren(),la="",Oi=i,ai=Zt[0][3],se("caption").textContent=e):$n(i,t,!0)}se("tour").onclick=()=>yi(bi?dn:0);se("prev").onclick=()=>yi(Math.max(0,ot-1));se("legs").onclick=i0;se("pause").onclick=oa;se("leaveTour").onclick=()=>ci(!0);se("skip").onclick=Gc;function ci(n=!1){si?.finish(!0),s0(n),Pe.route=null,Pe.stopMotion(),se("path").hidden=!0}const al=n=>Math.atan2(Math.sin(n),Math.cos(n)),Gu=n=>Math.atan2(-n.x,-n.z),Wu=n=>Math.atan2(n.y,Math.hypot(n.x,n.z));function mM(n){const e=n.end.clone().normalize().negate(),t=n.dock||!n.target.d?e:n.target.delta,i=fe.active?fe.roomYaw:0,r=fe.active?al(Gu(fe.roomLook)-i):0,s=fe.active?Wu(fe.roomLook):0,a=_t.rotation.y+(fe.active?fe.turn:0),o=fe.active?fe.pitch:_t.rotation.x,l=Gu(t),c=Wu(t),u=Gu(e),h=Wu(e),m=al(u-a-r),f=h-s-o,_=al(l-a-r-m*.5);n.turn={yaw:a,pitch:o,room:i,recenter:r,tilt:s,dy:m,dp:f,start:l,lift:c,bend:_,sweep:al(u-l),rise:h-c},n.dock||(n.sight=t.clone().normalize()),n.duration=Math.max(n.duration,3.3+Math.abs(m)*1.37),fe.active&&(_t.rotation.y=a,fe.turn=0)}function gM(n){const e=n.turn,t=we.smootherstep(n.p,0,.46),i=e.start+e.sweep*t,r=e.lift+e.rise*t;n.sight?.set(-Math.sin(i)*Math.cos(r),Math.sin(r),-Math.cos(i)*Math.cos(r));const s=.38*t*(1-t),a=e.yaw+(e.dy+e.recenter)*t+s*e.bend;let o=e.pitch+(e.dp+(n.target===ue.tris?.123:0))*t+s*(e.lift-e.pitch-e.tilt);if(n.landing){const l=we.smoothstep(n.p,.34,.64),c=we.smoothstep(n.p,.64,1);o+=l*we.lerp(-.26,n.landing.pitch,c)}_t.rotation.set(fe.active?0:o,a,0),fe.active&&(fe.roomYaw=e.room+e.recenter*t,fe.pitch+=o-(e.lastPitch??e.pitch),e.lastPitch=o)}function $n(n,e=!1,t=!1){t||s0(),n===ue.voyager&&Am();const i=e?.custom?e:Vi.find(u=>u.id===(e==="rise"?"ce3":e)),r=i&&Ke;hf(!!r),Si(),aa(),Oi=n,Pn?.cue("launch");const s=Pe.cabin&&e!=="cabin",a=e==="cabin"&&(n.d>=.15||Pe.stationLocal.z<.00902&&!Pe.cabin),o=s||a?[n,e,t]:null;o&&(n=ue.station,e=s?"undock":!1),Pe.goto(n,e),xh=Sn+1.5;const l=Pe.route;l.next=o,l.guided=t,Pe.stopMotion(),mM(l);const c=o?null:i;(c||e==="pale"||n===ue.horizon)&&(si=uM(c,e==="pale"?"pale":"horizon",r),l.duration=Math.max(c?8.4:5.8,l.duration),c&&(l.landing={pitch:e==="rise"?.08:c.custom?-.31:c.china?-.063:.045,start:r?.9:Math.min(.99,n.r/n.d),last:0,transfer:r?rf(r.location,c).km:0})),ml.prepare(n,e,Pe.route),c&&(n.obj.userData.focus=[.5+c.lon/360,.5+c.lat/180]),se("path").hidden=t,se("target").textContent=Ve("飞往 "+(c?.name||n.name)),se("special").replaceChildren(),la=""}function mh(n){if(n.id==="tri"){const e=n.obj.userData;e.start=e.start==null?Sn:null,e.start!=null&&(Pn?.cue("unfold"),fe.pulse(.35,140)),Ir(e.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(n.id==="voyager"){if(fe.active){$n(n,!0);return}mr('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),se("zoom").onclick=()=>$n(n,!0),se("ping").onclick=()=>o0(se("answer"))}}let a0="";function o0(n){const e=i=>{a0=i,n?n.textContent=Ve(i):Ir(i)};e("上行信号已发送 · 等待模拟回波…");const t=Jn(ue.voyager.d);ue.voyager.obj?.userData.ping?.(Sn),fe.pulse(.22,35),Pn?.cue("ping"),setTimeout(()=>{e("收到模拟遥测 · 日心速度 17 km/s · 相距 "+t),fe.pulse(.18,28)},1450)}let gh="",la="";function l0(){const n=dt,e=Ke?.site;if(Pe.route?.landing&&Pe.route.p>=.65?(se("region").textContent=Ve(ue.moon.name),se("place").textContent=Ve(si.site.name),se("meta").textContent=Ve("高度 "+Pe.route.landing.altitude.toFixed(1)+" m")):e?(se("region").textContent=Ve(e.custom?"月球  /  自由探索":e.year+"  /  "+e.kind+" · 任务重建"),se("place").textContent=Ve(e.name),se("meta").textContent=Ve(e.coords+" · 高度 "+Ke.altitude.toFixed(1)+" m"+(fc?" · "+gh:""))):(se("region").textContent=Ve(oc[n.section]+"  /  "+n.kind),se("place").textContent=Ve(Pe.cabin?"天和核心舱":n.name),se("meta").textContent=Ve((n.id==="station"?"轨道高度 "+Jn(ue.earth.d-ue.earth.r):js(n)?"距表面 "+Jn(Math.max(0,n.d-n.r)):"距中心 "+Jn(n.d))+(fc?" · "+gh:""))),!Pe.route){const i=ot<0&&!Pe.speed?e?.id||(Pe.cabin?"home":n.id):"";if(la!==i){if(la=i,se("special").replaceChildren(),i)for(const r of oo(n)){const s=document.createElement("button");s.textContent=Ve(e&&r==="landing"?"月面路标":_i[r][0]),s.onclick=()=>gs(r),se("special").append(s)}if(i==="voyager"||i==="tri"){const r=document.createElement("button");if(r.textContent=Ve(i==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信"),r.onclick=()=>mh(n),se("special").append(r),i==="tri"){const s=document.createElement("button");s.textContent=Ve("从轨道看"),s.onclick=()=>gs("outside"),se("special").append(s)}}}}}let cn="main",mf=0,vh=!1,Di=null,Xu=0,Kr=0;const Pi=n=>()=>{cn=n},qd=n=>()=>{mf=nn.indexOf(n),cn="info"},ln=n=>()=>{vh=!0,n()},yn=n=>n==="landing"?["月面着陆",Pi("landing")]:[_i[n][0],ln(()=>gs(n))],oo=n=>({station:[Pe.cabin?"home":"cabin"],voyager:["pale"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:Ke?["landing","reset","orbit",...Ke.site.id==="ce3"?["rise"]:[]]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["suns","lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"],m31:["blueRing","m31View"],opo0328a:["dustLane","hatView"]})[n.id]||[];let Ga=!1,tn=-1,rr=0,gf=0,Wc=0;function jd(n){Ga=!1,n?ot<0?yi(0):Kn&&oa():(ci(),tn=0,rr=0)}const c0=.24;function vM(n){if(tn<0||tn>=2||fe.menu)return;rr=fe.thrust>0&&(fe.source!=="controller"||!fe.stickFlight)&&(!tn||fe.grip)?rr+n:Math.max(0,rr-n),rr>=c0&&(tn++,rr=0,Pn?.cue("arrive"))}const vf="这里可以循环飞行。要离开，请从星图选择目的地。";function u0(){if(tn<0)return Jt?.mode==="horizon"&&Sn<gf?{title:dt.name,hint:vf}:ot<0&&Sn<Wc&&!fe.menu?{title:"自由飞行",hint:fe.source==="controller"?"左摇杆或按住扳机飞行，右摇杆转向，按 A / X 打开控制面。":"伸直右手食指指向飞行，右手握拳拖动转向，胸前翻掌一秒打开控制面。"}:null;const e=fe.source==="controller"?["指向前方，按住扳机飞行。松开悬停。","按住扳机飞行，同时握住侧键加速。","松开扳机，按 A 或 X 打开控制面板。"]:["伸直右手食指，指哪飞哪。向下指可下降，收起食指悬停。","右手保持指向，同时抬起左手加速。","先悬停，再在胸前摊开手掌，掌心向上保持一秒打开面板。"];return{title:"飞行教学  "+(tn+1)+" / 3",hint:e[tn],progress:tn<2?rr/c0:null}}function xM(){const n=nn[mf],e=f=>Array.from({length:9},(_,S)=>f[S]||["",()=>{}]),t=["主菜单",Pi("main")],i=["星图导航",Pi("groups")],r=["操作帮助",Pi("help")],s=["飞行设置",Pi("settings")],a=Ke?yn("orbit"):["本站介绍",qd(dt)],o=dt.id==="tri"?[["展开 / 收回",ln(()=>mh(dt))],yn("outside")]:dt.id==="voyager"?[["近看唱片",ln(()=>mh(dt))],["模拟通信",()=>o0()],yn("pale")]:oo(dt).map(yn),l=fe.source==="controller",c=l?"按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达":"右手握拳拖动转向 · 左捏金色标注直达 · 胸前翻掌一秒开导航",u=(f,_,S,d=!1)=>{const p=d?n:Ke?.site||dt;return{title:f,hint:_,actions:e(S),article:d,object:p,color:Vc(p.coords?ue.moon:p),portrait:qm(p.coords?"moon":p.id),range:p.coords||Jn(p.d)}};if(Ga)return{title:"选择飞行模式",choice:["跟随讲解游览 32 站","先练习飞行，再自由探索"],actions:e([["自动漫游",ln(()=>jd(!0))],["自由活动",ln(()=>jd(!1))]])};if(cn==="practice"||cn==="graduated"){const f=cn==="graduated",_=()=>{tn=-1,rr=0};return u(f?"教学完成":"飞行教学",f?"从星图选择目的地，点「飞往目标」即可出发。":u0().hint,[[f?"开始探索":"继续练习",ln(()=>{f&&_()})],f?["星图导航",()=>{_(),cn="groups"}]:["跳过教学",ln(_)],["重新练习",ln(()=>{tn=0,rr=0})]])}const h=["自动漫游",()=>{Jr=Math.floor(dn/5),cn="journey"}],m=bi?["继续漫游 · "+(dn+1),ln(()=>yi(dn))]:h;if(cn==="journey"){const f=Jr*5,S=ps.slice(f,f+5).map(([d],p)=>[f+p+1+" · "+d,ln(()=>yi(f+p))]);for(;S.length<5;)S.push(["",()=>{}]);return u("星际漫游  /  行程目录   "+(Jr+1)+" / "+sl,"任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。",[[bi||dn?"继续第 "+(dn+1)+" 站":"从天宫出发",ln(()=>yi(dn))],...S,["上一页",()=>Jr=(Jr+sl-1)%sl],t,["下一页",()=>Jr=(Jr+1)%sl]])}if(cn==="chart"){const f=lM();return{...u("自由选址  /  "+Fi.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{Fi=zc(90-fe.mapY*180,fe.mapX*360-180)}],null,null,null,null,null,["在此着陆",ln(()=>Ha(Fi))],["随机选址",t0],["月面路标",Pi("landing")]]),chart:f}}if(cn==="landing")return u(Ke?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...Vi.map(f=>[f.name+(Ke?`
`+rf(Ke.location,f).text:""),ln(()=>Ha(f))]),["自由选址",Pi("chart")]]);if(cn==="groups")return u("星图导航   /   "+nn.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...oc.map((f,_)=>[f,()=>{Xu=_,Kr=0,cn="catalog"}]),yn("system"),yn("galaxy"),yn("core"),t]);if(cn==="catalog"){const f=nn.filter(_=>_.section===Xu);return u(oc[Xu]+"  /  "+(1+Kr/6)+" · "+Math.ceil(f.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...e(f.slice(Kr,Kr+6).map(_=>[_.name,qd(_)])).slice(0,6),i,f.length>6?[Kr?"上一页":"下一页",()=>{Kr=Kr?0:6}]:r,t])}return cn==="info"?u(n.name+"  /  "+n.kind+"  ·  "+Jn(n.d),n.info,[["飞往目标",ln(()=>$n(n))],i,t,...n===dt?o:oo(n).map(yn)],!0):cn==="settings"?{...u("自转与公转   "+(bn.rate?"":"暂停 · ")+kn.label,"按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。",[["−",()=>kn.nudge(-1)],["滑杆",()=>kn.set(fe.fraction)],["+",()=>kn.nudge(1)],[bn.rate?"暂停运转":"继续运转",()=>kn.pause()],["恢复 1×",()=>kn.set(.5)],t,["推力 ÷ 10",()=>as(Number(se("power").value)-1)],["背包 ×"+Number(Pe.throttle.toPrecision(2))+`
重置为 1×`,()=>as(0)],["推力 × 10",()=>as(Number(se("power").value)+1)]]),slider:kn.fraction}:cn==="help"?u("操作帮助  /  "+(l?"手柄":"手势"),c+"。从星图选地点看介绍，抵达后再开面板进入近景。",[i,h,s,[_t.userData.hideBody?"显示身体":"隐藏身体",()=>_t.userData.hideBody=!_t.userData.hideBody],[Dr?"关闭标注":"开启标注",Qm],t,[rs?"关闭声音":"开启声音",e0],yn("rings"),[Km(Vn.mode).replace(" · ",`
`),oM]]):Jt?.mode==="horizon"?u(dt.name,vf,[i,h,s,a,r,ot>=0?[Kn?"继续":"暂停",ln(oa)]:[_t.userData.hideBody?"显示身体":"隐藏身体",()=>_t.userData.hideBody=!_t.userData.hideBody]]):cn==="leave"&&ot>=0?u("自由飞行","确认退出漫游？",[["继续漫游",Pi("main")],null,null,null,null,null,["自由飞行",ln(()=>ci(!0))]]):ot>=0?u("自动漫游  "+(ot+1)+" / "+Zt.length,Zt[ot][1],[[Kn?"继续":"暂停",ln(oa)],[ot===Zt.length-1?"完成":"下一站",ln(Gc)],["自由飞行",l?ln(()=>ci(!0)):Pi("leave")],["行程目录",h[1]],["重游本站",ln(()=>yi(ot))],s,i,a,r]):Ke?u("月面漫游  /  "+Ke.site.kind+" · "+(Ke.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+c,[i,["月面路标",Pi("landing")],yn("orbit"),yn("reset"),r,s,m,h,Ke.site.id==="ce3"?yn("rise"):yn("system")]):u("星图导航  /  "+(Pe.cabin?"天和核心舱":dt.name),dt.id==="voyager"&&a0||c,[i,a,r,o[0]||yn("system"),o[1]||yn("galaxy"),dt.id==="milky"?yn("arm"):dt.id==="moon"?yn("earthMoon"):yn("landing"),Pe.route?["停止航行",ln(ci)]:m,s,[_t.userData.hideBody?"显示身体":"隐藏身体",()=>_t.userData.hideBody=!_t.userData.hideBody]])}const gl=ky(),fe=$y(M_,li,Ln,_t,{aimLimit:Math.abs(zm),entryParent:document.querySelector("header"),practising:()=>tn===0||tn===1,title:"星海漫游",atlas:!0,seal:!1,gloves:gl,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"抬右手指向飞行 · 左捏选取",actions:[["星图",vo],["速度",()=>{}],["互动",()=>{}]],choosing:()=>Ga,guided:()=>tn===2||ot>=0&&Jt?.mode!=="horizon",page:xM,feedback:()=>Pn?.cue("click"),menuOpen:()=>{Wc=0,cn=tn===2?"graduated":tn>=0?"practice":"main",tn===2&&(tn=-1)},dismiss:()=>{const n=vh;return vh=!1,n},enter:()=>{Hc(),Si(),aa(),Ga=!0,cn="main",se("hud").hidden=!0},leave:()=>{Ga=!1,tn=-1,se("hud").hidden=!1,kc()},release:aa,quality:Vn,watch:rM}),h0=[];for(let n=-12;n<=12;n++){const e=document.createElement("i");n%3===0&&(e.className="major"),se("ticks").append(e),h0.push(e)}for(const n of nn){const e=document.createElement("button");e.style.setProperty("--dot",Vc(n)),e.innerHTML="<i></i>"+Ve(n.name)+"<small></small>",e.onclick=()=>ff(n),e.hidden=!0,n.tag=e,se("markers").append(e)}function _M(n){const e=jt(512,104,i=>{i.fillStyle="#05121ecc",i.beginPath(),i.roundRect(0,0,512,104,32),i.fill(),i.fillStyle=Vc(n),i.beginPath(),i.arc(47,52,12,0,Math.PI*2),i.fill(),i.fillStyle="white",i.font="600 57px system-ui",i.textBaseline="middle",i.fillText(Ve(n.name),84,52,411)}),t=new Mt(new sn(1,1),new Pt({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.scale.set(.68,.14,1),t.renderOrder=8e3,Ln.add(t),n.sprite=t}const yM=By(Ln,_t,gs);let dc;const Ra=$(),qn=$(),$r=[],Yd=new zn;function Zd(){const n=Di;$r.length=0,Di=null;let e=1/0,t=1/0;for(const s of nn)s.wasShown=s.show,s.show=!1;const i=fe.active&&fe.source==="controller";if(!Jt&&!Ke&&i&&fe.trackingLabel&&!Pe.cabin){for(const s of nn){if(!s.obj?.visible||s.id==="milky"&&ue.sun.d<Wt*18e3)continue;qn.subVectors(s.obj.position,fe.rayOrigin);const a=s.obj.scale.x*(s.id==="station"||s.id==="voyager"?s.r*1e3:1),o=qn.dot(fe.rayDirection),l=qn.lengthSq()-o*o;if(o<=0||l>a*a)continue;const c=o-Math.sqrt(a*a-l),u=c*s.d/s.obj.position.length();c>0&&u<t&&(Di=s,e=c,t=u)}Di&&(e=Math.min(3,e))}if(ot<0&&!Jt&&!Ke&&!i&&Dr&&!Pe.cabin&&!Pe.speed&&!Pe.route&&ue.voyager.d>.0025){const s=ue.sun.d>Wt*14e3,a=s?[Oi,dt,ue.hole,...nn]:[Oi,dt,ue.moon,ue.sun,ue.earth,...nn];Yd.copy(_t.quaternion).invert();for(const o of a)if(!(!o||o.show||!o.d||$r.length>=3)&&!(s&&o.id==="sun")&&!(o===dt&&o.d/o.r<1.45)&&!(dt===ue.station&&o!==dt&&o.r/o.d<.04)&&!((dt.id==="tri"||dt.id==="voyager")&&o!==dt)&&!(o===dt&&dt.id==="tri")&&!(Math.abs(ue.sun.delta.y)>14e5&&ue.sun.d<8e7&&o!==ue.sun)&&!(o!==dt&&o!==Oi&&(s&&o.section<4&&o.id!=="sun"||o.id==="milky"&&o.d<o.r*.7||o.d>Wt*1e3&&dt.section<4&&!s||o.section===3&&o.id!=="voyager"&&ue.sun.d<fl*60||o.section===2&&o.kind==="卫星"&&o.d>fl*.3||o.d>fl*6&&o.r/o.d<1e-6&&dt.section<3&&o.id!=="voyager"||o.id==="station"&&o.d>1e4))&&(qn.copy(o.delta).normalize(),!nn.some(l=>l!==o&&js(l)&&l.obj?.visible&&l.d<o.d&&l.delta.dot(qn)>l.d*Math.sqrt(Math.max(0,1-(l.angularRadius??l.r/l.d)**2)))))if(fe.active){if(o!==Oi&&o!==dt&&qn.dot(fe.rayDirection)<.98||(o===dt&&(qn.y+=.37),qn.normalize(),fe.menu||qn.dot(fe.look)<(o.wasShown?.28:.37))||$r.some(u=>u.dot(qn)>(o.wasShown?.976:.97)))continue;o.sprite||_M(o);const l=o.sprite;l.position.copy(qn).multiplyScalar(3).add(fe.head),l.lookAt(fe.head);const c=fh(l,fe.rayOrigin,fe.rayDirection,o===n?.009:0);fe.trackingLabel&&c<e&&(Di=o,e=c),o.show=!0,$r.push(qn.clone())}else{if(Ra.copy(qn).applyQuaternion(Yd),Ra.z>=0)continue;Ra.applyMatrix4(_t.projectionMatrix);let l=innerWidth*(.5+Ra.x*.5)+21,c=innerHeight*(.5-Ra.y*.5)-48;(o===dt||o.d<o.r*5)&&(l+=Math.min(106,innerWidth*.095),c-=Math.min(innerHeight*.185,innerHeight*o.r/o.d*.45));const u=innerWidth<690?113:184;if(l<26||c<88||l>innerWidth-40||c>innerHeight-(innerWidth<690?219:165)||(l=Math.min(l,innerWidth-u),$r.some(f=>Math.abs(f.x-l)<202&&Math.abs(f.y-c)<55))||$r.length>=(innerWidth<690?3:6))continue;$r.push({x:l,y:c}),o.show=!0,o.tag.style.transform="translate("+l.toFixed(1)+"px,"+c.toFixed(1)+"px)";const h=o.tag.lastChild,m=Ve(Jn(o.d));h.textContent!==m&&(h.textContent=m)}}Di&&fe.placeCursor(e);const r=Dr&&ot<0&&!Jt&&!Ke&&!Pe.cabin&&!Pe.speed&&!Pe.route&&!fe.menu&&tn<0;dc=yM(r?dt:null,fe),dc&&(Di=null);for(const s of nn)s.sprite&&(s.sprite.visible=fe.active&&s.show,s.sprite.material.color.setHex(s===Di?8781789:16777215)),fe.active||(s.tag.hidden=!s.show)}let xh=0,qu=0,Jd=0,Kd=0,ju=0,ol=0,Yu=0;const pn=$(),MM=$(1,0,0);function f0(){const n=Pe.speed;se("speed").textContent=Ve(Um(Kn?0:n));const e=Oi||dt,{angle:t,behind:i,aligned:r}=Nm(Pe.route?.sight||e.delta,_t.quaternion),s=se("pointer");s.hidden=!!si||!!Jt||!!Ke||r||!Dr,s.hidden||(s.style.left=50+30*Math.sin(t)+"%",s.style.top=49-24*Math.cos(t)+"%",s.firstElementChild.style.transform="rotate("+(t-Math.PI/2)+"rad)",s.lastElementChild.textContent=Ve(e.name+(i?" · 身后":""))),se("state").textContent=Ve(Ke?.descent?"着陆中":Kn?"暂停":!Pe.route&&!n&&dt.id==="voyager"?"跟飞":Fm(Pe));const a=(-_t.rotation.y*180/Math.PI%360+360)%360;if(se("bearing").textContent=String(Math.round(a)%360).padStart(3,"0")+"°",h0.forEach((l,c)=>l.style.left=50+(c-12-a%15/5)*5+"%"),Pe.route){const{p:l,duration:c,target:u}=Pe.route;document.querySelector("progress").value=l,se("eta").textContent=Ve("剩余")+" "+Math.max(1,Math.ceil((1-l)*c))+" s · "+Ve(Jn(u.d))}if(ot>=0){const l=Zt[ot][3]||7,c=!Pe.route&&ai>0?Math.max(0,Math.min(100,(1-ai/l)*100)):0;se("dwellBar").style.setProperty("--dwell",c.toFixed(1)+"%"),se("prev").disabled=ot<=0}const o=!fe.active&&(!!Pr||Pe.speed>0||!!pn.lengthSq())&&ot<0&&!Pe.route;se("aim").classList.toggle("idle",!o),l0()}function d0(n,e){if(fe.active&&!fe.begin(n,e))return;fe.active&&fe.governor?.sample(n-qu,Sn<xh);const t=Math.min(.05,Math.max(0,(n-qu)/1e3));if(qu=n,Sn+=t,ol++,n-ju>=1200){const u=ol*1e3/(n-ju);gh=Math.round(u)+" FPS",!fe.active&&u<49&&ol>10&&pl>.8&&!document.hidden?++Yu>=2&&(pl=Math.max(.8,pl*.85),kc(),Yu=0):Yu=0,ju=n,ol=0}if(fe.active)fe.stickFlight?pn.set(fe.steer,0,-fe.thrust).applyQuaternion(fe.suitRotation):pn.copy(fe.rayDirection).multiplyScalar(fe.thrust),Zd(),ot>=0&&Jt?.mode!=="horizon"&&fe.source!=="controller"&&pn.setScalar(0),vM(t),tn>=0?(fe.pressed&&fe.source==="controller"&&fe.openMenu(),tn===2||fe.menu?pn.setScalar(0):pn.multiplyScalar(.16)):fe.quick&&(ot>=0||!bi||Xd())?(r0(),pn.setScalar(0)):fe.pressed&&dc?(pn.setScalar(0),gs(dc)):fe.pressed&&(Di||fe.source==="controller")&&(mf=nn.indexOf(Di||dt),pn.setScalar(0),fe.openMenu(),cn=Ke?"main":"info");else{const u=h=>Number(Ii.has("Key"+h));pn.set(u("D")-u("A"),0,u("S")-u("W")-Number(Bc)).applyQuaternion(_t.quaternion),pn.y+=u("E")-u("Q")}Hu&&(pn.lengthSq()?pn.setScalar(0):Hu=!1),pn.lengthSq()&&(Wc=0);const i=Jt?.mode==="horizon";if(pn.lengthSq()&&!i){if(Pe.route||ot>=0){const u=ot>=0&&fe.active&&fe.source==="controller";ci(),u&&(ao=Sn+6)}Jt&&hf()}const r=!fe.menu&&!Kn&&se("panel").hidden&&(fe.active||!document.hidden),s=fe.active?fe.menu&&cn==="settings":!se("panel").hidden&&!!se("orbitRate");if(!Ke&&!Jt&&(r||s&&!Kn&&!Pe.route)&&Pe.tick(t),r&&ot>=0&&!Pe.route&&(ai-=t)<=0&&Gc(),ot>=0&&!Pe.route&&ph!==ot&&ai>0&&ai<=Zt[ot][3]/2){ph=ot;const u=Z_(ot);u&&(se("caption").textContent=u)}if(Pe.route&&r){const u=Pe.route,h=u.detail,m=Pe.cruise(t);if(u.landing?.transfer&&(Pe.speed=u.landing.transfer*6*u.p*(1-u.p)/u.duration),gM(u),si?.approach(u.p),m&&u.next){$n(...u.next),fe.active&&fe.draw();return}if(m){Pn?.cue("arrive"),xh=Sn+1.5,dt=m,Oi=m,hM(m),ot>=0&&(se("caption").textContent=Zt[ot][1],ai=Zt[ot][3],m===ue.tri&&(m.obj.userData.start=Sn,Pn?.cue("unfold"),fe.pulse(.35,140))),se("path").hidden=!0,(h==="pale"||m===ue.horizon)&&(Jt=si.finish(!1),se("aim").hidden=!0,Or.visible=!1,Ln.background=new nt(66317));const f=h?.custom?h:Vi.find(_=>_.id===(h==="rise"?"ce3":h));f&&(Ke=si.finish(!1),Or.visible=!1,Ln.background=new nt(66054),h==="rise"&&(Ke.descent=0,Ke.eye.set(2.86,1.64,8.65),pf()),!fe.active&&ot<0&&Ir(f.custom?"自由着陆 · 选择月面路标前往历史任务现场":f.kind+" · "+f.year+" 年任务现场"))}}else if(Ke){const u=Ke.descent;r&&ot>=0&&Ke.rise==null&&(Ke.guided=(Ke.guided||0)+t),r&&Ke.rise!=null&&Ke.earthrise(Ke.rise+=t),r&&Ke.update(t,pn,Pe.throttle*(fe.grip||Ii.has("ShiftLeft")||Ii.has("ShiftRight")?4:1),fe.active),u&&!Ke.descent&&Ke.altitude<1.7?(Pn?.cue("touchdown"),fe.pulse(.45,85)):Ke.stepped&&(Pn?.cue("step"),fe.pulse(.16,22)),Pe.speed=Ke.speed}else if(i){const u=fe.grip||Ii.has("ShiftLeft")||Ii.has("ShiftRight");Pe.speed=r?Jt.fly(pn,t,Pe.throttle*(u?4:1)):0}else r&&Pe.move(pn,t,fe.grip||Ii.has("ShiftLeft")||Ii.has("ShiftRight"))==="board"&&(Hu=!0,$n(ue.station,"cabin"));if(Jt){const u=Jt.update(r?t:0);if(Jt.mode==="horizon"&&u!==dh){dh=u;const h=u<0?Zt.at(-1)[1]:Qd(Zt.length+u,U_[u]);ot>=0?se("caption").textContent=h:u<0&&!Jt.helpShown?(Jt.helpShown=!0,gf=Sn+5,fe.active||Ir(vf)):u>=0&&!fe.active&&Ir(h)}}!Ke&&!Jt&&!Pe.route&&Pe.speed>0&&dt.d>dt.r*5&&dt!==Pe.nearest&&(dt=Pe.nearest);const a=Number(r&&Pe.speed>0),o=!r||Pe.route?.dock?0:Pe.route?Math.sin(Pe.route.p*Math.PI)**2*(si?1-we.smoothstep(Pe.route.p,.32,.67):1):a*(.26+.74*Math.min(1,Math.log1p(Pe.speed/io)*.25));if(Pn?.update(o,we.smoothstep(ue.hole.r/ue.hole.d,.012,.22)),gl.group.visible=!_t.userData.hideBody&&!fe.menu,_t.userData.cabin=Pe.cabin,!Ke&&!Jt){ml.update(Sn,fe,gl.group,t,a,o,Pe.heading,Pe.speed,Pe.route);for(const u of nn)ml.draw(u,Sn);if(si?.site){const{p:u,landing:h}=Pe.route,m=ue.moon.obj,f=we.lerp(h.start,.992,we.smootherstep(u,0,.72)),_=we.smootherstep(u,.27,.65)+(h.transfer?1-we.smootherstep(u,.21,.44):0);m.position.setLength(2700).applyAxisAngle(MM,-(Math.asin(f)+.08)*_),m.scale.setScalar(2700*f)}si&&Pe.route?.detail==="pale"&&(ue.voyager.obj.position.y-=10*we.smoothstep(Pe.route.p,.12,.74))}else ml.pose(fe,gl.group,a,t);!fe.active&&n-Jd>45&&(Zd(),Jd=n),!fe.active&&n-Kd>90&&(f0(),Kd=n);const l=Xd()?"按下摇杆继续 · "+ps[dn][0]:"",c=ot>=0&&!Pe.route&&ai>0?Math.max(0,Math.min(1,1-ai/(Zt[ot][3]||7))):null;sM(Sn,fe,Pe,Oi||dt,ot,Kn,se("caption").textContent,l,u0(),c),fe.active?fe.draw():li.render(Ln,_t)}f0();d0(performance.now());se("startup").hidden=!0;se("hud").hidden=!1;li.setAnimationLoop(d0);
