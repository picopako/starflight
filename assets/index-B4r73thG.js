(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const ep={万:"萬",畅:"暢",与:"與",东:"東",两:"兩",个:"個",为:"為",么:"麼",乐:"樂",习:"習",于:"於",云:"雲",亚:"亞",仅:"僅",从:"從",们:"們",众:"眾",会:"會",传:"傳",伤:"傷",体:"體",侧:"側",倾:"傾",储:"儲",关:"關",养:"養",内:"內",写:"寫",冯:"馮",冲:"衝",决:"決",冻:"凍",减:"減",几:"幾",击:"擊",刚:"剛",剧:"劇",务:"務",动:"動",势:"勢",区:"區",医:"醫",单:"單",卫:"衛",却:"卻",历:"歷",压:"壓",参:"參",双:"雙",发:"發",变:"變",号:"號",后:"後",吗:"嗎",听:"聽",启:"啓",员:"員",团:"團",园:"園",围:"圍",国:"國",图:"圖",圆:"圓",场:"場",块:"塊",墙:"牆",声:"聲",壳:"殼",处:"處",备:"備",复:"復",头:"頭",奥:"奧",学:"學",宁:"寧",实:"實",宫:"宮",对:"對",寻:"尋",导:"導",将:"將",尔:"爾",尘:"塵",尽:"盡",层:"層",属:"屬",峡:"峽",帜:"幟",带:"帶",帧:"幀",帮:"幫",并:"並",广:"廣",应:"應",开:"開",张:"張",弯:"彎",强:"強",当:"當",录:"錄",径:"徑",态:"態",恒:"恆",悬:"懸",战:"戰",户:"戶",护:"護",拟:"擬",拥:"擁",择:"擇",换:"換",摇:"搖",摊:"攤",数:"數",断:"斷",无:"無",时:"時",显:"顯",暂:"暫",术:"術",机:"機",杆:"桿",条:"條",来:"來",极:"極",构:"構",标:"標",样:"樣",档:"檔",桥:"橋",梦:"夢",检:"檢",椭:"橢",横:"橫",欢:"歡",残:"殘",气:"氣",汇:"匯",汤:"湯",沉:"沈",浅:"淺",测:"測",浏:"瀏",浓:"濃",涡:"渦",温:"溫",湾:"灣",滚:"滾",满:"滿",灯:"燈",点:"點",炽:"熾",热:"熱",牵:"牽",状:"狀",独:"獨",狭:"狹",猎:"獵",环:"環",现:"現",电:"電",画:"畫",盐:"鹽",监:"監",盘:"盤",着:"著",砾:"礫",确:"確",离:"離",种:"種",积:"積",称:"稱",简:"簡",类:"類",红:"紅",约:"約",纬:"緯",纹:"紋",线:"線",练:"練",组:"組",细:"細",织:"織",绍:"紹",经:"經",结:"結",绕:"繞",络:"絡",统:"統",继:"繼",续:"續",维:"維",绿:"綠",缀:"綴",缘:"緣",缝:"縫",缩:"縮",网:"網",罗:"羅",脉:"脈",脚:"腳",舱:"艙",艺:"藝",节:"節",范:"範",蓝:"藍",虚:"虛",装:"裝",见:"見",观:"觀",规:"規",视:"視",览:"覽",触:"觸",认:"認",让:"讓",记:"記",讲:"講",许:"許",设:"設",访:"訪",试:"試",语:"語",说:"說",请:"請",谁:"誰",调:"調",质:"質",贯:"貫",资:"資",赶:"趕",踪:"蹤",车:"車",轨:"軌",转:"轉",轮:"輪",软:"軟",轴:"軸",轻:"輕",载:"載",较:"較",辆:"輛",辙:"轍",边:"邊",达:"達",过:"過",运:"運",还:"還",这:"這",进:"進",远:"遠",连:"連",迹:"跡",选:"選",递:"遞",遥:"遙",邻:"鄰",释:"釋",铁:"鐵",铜:"銅",银:"銀",铺:"鋪",锁:"鎖",错:"錯",键:"鍵",镀:"鍍",长:"長",门:"門",闭:"閉",问:"問",间:"間",阋:"鬩",阔:"闊",阳:"陽",阴:"陰",际:"際",陆:"陸",陨:"隕",随:"隨",隐:"隱",雾:"霧",静:"靜",页:"頁",顶:"頂",项:"項",颗:"顆",风:"風",飞:"飛",饮:"飲",马:"馬",驱:"驅",驳:"駁",驶:"駛",驾:"駕",验:"驗",鸟:"鳥",鹊:"鵲",鹰:"鷹",黄:"黃"},xc=["zh-CN","zh-TW","en","es","fr","de","ja","ko"];function b0(n){for(const e of n){if(/^zh(-|$)/i.test(e))return/-Hant|-TW|-HK|-MO/i.test(e)?"zh-TW":"zh-CN";const t=e.toLowerCase().split("-")[0];if(xc.includes(t))return t}return"en"}function w0(){let n;try{n=localStorage.getItem("picopako.language")}catch{}const e=globalThis.navigator?.languages||[globalThis.navigator?.language||"zh-CN"];return b0([new URLSearchParams(globalThis.location?.search).get("lang"),n,...e].filter(Boolean))}const hi=w0(),Ml=xc.indexOf(hi)-2,us=new Map;function yc(n){for(const e of n.trim().split(`
`)){const[t,...i]=e.split("|");if(i.length!==6)throw Error("Translation columns: "+t);us.set(t,i[Ml]||i[0])}}yc(`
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
`);yc(`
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
`);const E0=`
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
`).map(n=>n.split("|"));function tp(n,e){return Ml<0?Be(e):E0[n][Ml]}yc(`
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
`);for(const[n,e]of Object.entries({太阳活动:"太阳活动区",穿入土星环:"穿越冰环",大红斑风暴:"木星风暴",三日共舞:"三颗太阳",回望暗淡蓝点:"回望 · 暗淡蓝点",月面地出:"回望 · 月面地出",深入涡状星系:"深入旋臂",进入智子实验场:"智子实验场",旅行者金唱片:"金唱片",在此着陆:"在此着陆",全空间:"进入全空间"}))us.set(n,us.get(e));yc(`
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
`);const T0={"。从星图选地点看介绍，抵达后再开面板进入近景。":"",虹湾:"Sinus Iridum","冯·卡门撞击坑":"Von Kármán",风暴洋:"Oceanus Procellarum","弗拉·毛罗高地":"Fra Mauro",哈德利月溪:"Hadley Rille",笛卡尔高地:"Descartes","陶拉斯－利特罗谷":"Taurus–Littrow"," 号":""};for(const[n,e]of Object.entries(T0))us.set(n,e);const Pf=Object.fromEntries(`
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
`).map(n=>{const[e,...t]=n.split("|");return[e,t[Ml]]})),A0=new RegExp([...us.keys()].sort((n,e)=>e.length-n.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"gu");function Be(n){return!n||hi==="zh-CN"||!/[一-鿿]/u.test(n)?n:hi==="zh-TW"?n.replace(/[一-鿿]/gu,e=>ep[e]||e):us.get(n)??n.replace(A0,e=>us.get(e))}function _c(n){if(hi==="zh-CN")return;const e=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);for(;e.nextNode();){const t=e.currentNode;t.nodeValue=Be(t.nodeValue)}for(const t of["aria-label","alt"])for(const i of n.querySelectorAll("["+t+"]"))i.setAttribute(t,Be(i.getAttribute(t)))}const Mc="180",np=0,Qu=1,ip=2,Sh=1,rp=2,Fi=3,vr=0,en=1,$t=2,Wi=0,ls=1,Ji=2,eh=3,th=4,bh=5,Dr=100,sp=101,op=102,ap=103,lp=104,cp=200,wh=201,up=202,hp=203,Sl=204,Jo=205,fp=206,dp=207,pp=208,mp=209,gp=210,vp=211,xp=212,yp=213,_p=214,bl=0,Ko=1,wl=2,kr=3,El=4,Tl=5,Al=6,Rl=7,Eh=0,Mp=1,Sp=2,dr=0,bp=1,wp=2,Ep=3,Tp=4,Ap=5,Rp=6,Cp=7,Th=300,hs=301,fs=302,Cl=303,Pl=304,pa=306,Ki=1e3,Ur=1001,$o=1002,Gn=1003,Pp=1004,Uo=1005,Fn=1006,fl=1007,fr=1008,wi=1009,Ah=1010,Rh=1011,eo=1012,Sc=1013,Br=1014,_i=1015,_s=1016,bc=1017,wc=1018,to=1020,Ch=35902,Ph=35899,Lh=1021,Dh=1022,Jn=1023,no=1026,io=1027,ma=1028,Ec=1029,Ih=1030,Tc=1031,Ac=1033,Oo=33776,ko=33777,Bo=33778,Vo=33779,Ll=35840,Dl=35841,Il=35842,Ul=35843,Nl=36196,Fl=37492,zl=37496,Ol=37808,kl=37809,Bl=37810,Vl=37811,Hl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,jl=37817,Yl=37818,Zl=37819,Jl=37820,Kl=37821,$l=36492,Ql=36494,ec=36495,tc=36283,nc=36284,ic=36285,rc=36286,Lp=3200,Dp=3201,Rc=0,Ip=1,cr="",Cn="srgb",ds="srgb-linear",Qo="linear",kt="srgb",ns=7680,nh=519,Up=512,Np=513,Fp=514,Uh=515,zp=516,Op=517,kp=518,Bp=519,sc=35044,xr=35048,ih="300 es",Mi=2e3,ea=2001;class Ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Lf=1234567;const Ho=Math.PI/180,ta=180/Math.PI;function Xi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function St(n,e,t){return Math.max(e,Math.min(t,n))}function Nh(n,e){return(n%e+e)%e}function R0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function C0(n,e,t){return n!==e?(t-n)/(e-n):0}function Go(n,e,t){return(1-t)*n+t*e}function P0(n,e,t,i){return Go(n,e,1-Math.exp(-t*i))}function L0(n,e=1){return e-Math.abs(Nh(n,e*2)-e)}function D0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function I0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function U0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function N0(n,e){return n+Math.random()*(e-n)}function F0(n){return n*(.5-Math.random())}function z0(n){n!==void 0&&(Lf=n);let e=Lf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function O0(n){return n*Ho}function k0(n){return n*ta}function B0(n){return(n&n-1)===0&&n!==0}function V0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function H0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function G0(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),g=o((e-i)/2),f=s((i-e)/2),y=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*h,l*g,a*c);break;case"YZY":n.set(l*g,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*g,a*u,a*c);break;case"XZX":n.set(a*u,l*y,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*y,a*c);break;case"ZYZ":n.set(l*y,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const we={DEG2RAD:Ho,RAD2DEG:ta,generateUUID:Xi,clamp:St,euclideanModulo:Nh,mapLinear:R0,inverseLerp:C0,lerp:Go,damp:P0,pingpong:L0,smoothstep:D0,smootherstep:I0,randInt:U0,randFloat:N0,randFloatSpread:F0,seededRandom:z0,degToRad:O0,radToDeg:k0,isPowerOfTwo:B0,ceilPowerOfTwo:V0,floorPowerOfTwo:H0,setQuaternionFromProperEuler:G0,normalize:Bt,denormalize:yi};class Ee{constructor(e=0,t=0){Ee.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class On{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const g=s[o+0],f=s[o+1],y=s[o+2],S=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=g,e[t+1]=f,e[t+2]=y,e[t+3]=S;return}if(h!==S||l!==g||c!==f||u!==y){let d=1-a;const p=l*g+c*f+u*y+h*S,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const M=Math.sqrt(v),E=Math.atan2(M,p*x);d=Math.sin(d*E)/M,a=Math.sin(a*E)/M}const m=a*x;if(l=l*d+g*m,c=c*d+f*m,u=u*d+y*m,h=h*d+S*m,d===1-a){const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],g=s[o+1],f=s[o+2],y=s[o+3];return e[t]=a*y+u*h+l*f-c*g,e[t+1]=l*y+u*g+c*h-a*f,e[t+2]=c*y+u*f+a*g-l*h,e[t+3]=u*y-a*h-l*g-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),g=l(i/2),f=l(r/2),y=l(s/2);switch(o){case"XYZ":this._x=g*u*h+c*f*y,this._y=c*f*h-g*u*y,this._z=c*u*y+g*f*h,this._w=c*u*h-g*f*y;break;case"YXZ":this._x=g*u*h+c*f*y,this._y=c*f*h-g*u*y,this._z=c*u*y-g*f*h,this._w=c*u*h+g*f*y;break;case"ZXY":this._x=g*u*h-c*f*y,this._y=c*f*h+g*u*y,this._z=c*u*y+g*f*h,this._w=c*u*h-g*f*y;break;case"ZYX":this._x=g*u*h-c*f*y,this._y=c*f*h+g*u*y,this._z=c*u*y-g*f*h,this._w=c*u*h+g*f*y;break;case"YZX":this._x=g*u*h+c*f*y,this._y=c*f*h+g*u*y,this._z=c*u*y-g*f*h,this._w=c*u*h-g*f*y;break;case"XZY":this._x=g*u*h-c*f*y,this._y=c*f*h-g*u*y,this._z=c*u*y+g*f*h,this._w=c*u*h+g*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],g=i+a+h;if(g>0){const f=.5/Math.sqrt(g+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,g=Math.sin(t*u)/c;return this._w=o*h+this._w*g,this._x=i*h+this._x*g,this._y=r*h+this._y*g,this._z=s*h+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Df.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return iu.copy(this).projectOnVector(e),this.sub(iu)}reflect(e){return this.sub(iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const iu=new N,Df=new On;class yt{constructor(e,t,i,r,s,o,a,l,c){yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],g=i[2],f=i[5],y=i[8],S=r[0],d=r[3],p=r[6],x=r[1],v=r[4],m=r[7],M=r[2],E=r[5],T=r[8];return s[0]=o*S+a*x+l*M,s[3]=o*d+a*v+l*E,s[6]=o*p+a*m+l*T,s[1]=c*S+u*x+h*M,s[4]=c*d+u*v+h*E,s[7]=c*p+u*m+h*T,s[2]=g*S+f*x+y*M,s[5]=g*d+f*v+y*E,s[8]=g*p+f*m+y*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,g=a*l-u*s,f=c*s-o*l,y=t*h+i*g+r*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/y;return e[0]=h*S,e[1]=(r*c-u*i)*S,e[2]=(a*i-r*o)*S,e[3]=g*S,e[4]=(u*t-r*l)*S,e[5]=(r*s-a*t)*S,e[6]=f*S,e[7]=(i*l-c*t)*S,e[8]=(o*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ru.makeScale(e,t)),this}rotate(e){return this.premultiply(ru.makeRotation(-e)),this}translate(e,t){return this.premultiply(ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ru=new yt;function Vp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hp(){const n=na("canvas");return n.style.display="block",n}const If={};function ia(n){n in If||(If[n]=!0,console.warn(n))}function W0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Uf=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nf=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){const n={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===kt&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(r.r=Js(r.r),r.g=Js(r.g),r.b=Js(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===cr?Qo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ia("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ia("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ds]:{primaries:e,whitePoint:i,transfer:Qo,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:Uf,fromXYZ:Nf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}const Pt=X0();function pr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Rs;class Gp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rs===void 0&&(Rs=na("canvas")),Rs.width=e.width,Rs.height=e.height;const r=Rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=na("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pr(t[i]/255)*255):t[i]=pr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let q0=0;class Cc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(su(r[o].image)):s.push(su(r[o]))}else s=su(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let j0=0;const ou=new N;class mn extends Ms{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,i=Ur,r=Ur,s=Fn,o=fr,a=Jn,l=wi,c=mn.DEFAULT_ANISOTROPY,u=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Xi(),this.name="",this.source=new Cc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case Ur:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case Ur:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Th;mn.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,t=0,i=0,r=1){zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],g=l[1],f=l[5],y=l[9],S=l[2],d=l[6],p=l[10];if(Math.abs(u-g)<.01&&Math.abs(h-S)<.01&&Math.abs(y-d)<.01){if(Math.abs(u+g)<.1&&Math.abs(h+S)<.1&&Math.abs(y+d)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,m=(f+1)/2,M=(p+1)/2,E=(u+g)/4,T=(h+S)/4,C=(y+d)/4;return v>m&&v>M?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=E/i,s=T/i):m>M?m<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),i=E/r,s=C/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=T/s,r=C/s),this.set(i,r,s,t),this}let x=Math.sqrt((d-y)*(d-y)+(h-S)*(h-S)+(g-u)*(g-u));return Math.abs(x)<.001&&(x=1),this.x=(d-y)/x,this.y=(h-S)/x,this.z=(g-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wp extends Ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new mn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vr extends Wp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Fh extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xp extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gr{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(s,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yo),Da.subVectors(this.max,yo),Cs.subVectors(e.a,yo),Ps.subVectors(e.b,yo),Ls.subVectors(e.c,yo),Er.subVectors(Ps,Cs),Tr.subVectors(Ls,Ps),jr.subVectors(Cs,Ls);let t=[0,-Er.z,Er.y,0,-Tr.z,Tr.y,0,-jr.z,jr.y,Er.z,0,-Er.x,Tr.z,0,-Tr.x,jr.z,0,-jr.x,-Er.y,Er.x,0,-Tr.y,Tr.x,0,-jr.y,jr.x,0];return!au(t,Cs,Ps,Ls,Da)||(t=[1,0,0,0,1,0,0,0,1],!au(t,Cs,Ps,Ls,Da))?!1:(Ia.crossVectors(Er,Tr),t=[Ia.x,Ia.y,Ia.z],au(t,Cs,Ps,Ls,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ir=[new N,new N,new N,new N,new N,new N,new N,new N],pi=new N,La=new Gr,Cs=new N,Ps=new N,Ls=new N,Er=new N,Tr=new N,jr=new N,yo=new N,Da=new N,Ia=new N,Yr=new N;function au(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Yr.fromArray(n,s);const a=r.x*Math.abs(Yr.x)+r.y*Math.abs(Yr.y)+r.z*Math.abs(Yr.z),l=e.dot(Yr),c=t.dot(Yr),u=i.dot(Yr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Y0=new Gr,_o=new N,lu=new N;class Wr{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Y0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);const t=_o.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(_o,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(lu)),this.expandByPoint(_o.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const rr=new N,cu=new N,Ua=new N,Ar=new N,uu=new N,Na=new N,hu=new N;class Pc{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){cu.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(cu);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ua),a=Ar.dot(this.direction),l=-Ar.dot(Ua),c=Ar.lengthSq(),u=Math.abs(1-o*o);let h,g,f,y;if(u>0)if(h=o*l-a,g=o*a-l,y=s*u,h>=0)if(g>=-y)if(g<=y){const S=1/u;h*=S,g*=S,f=h*(h+o*g+2*a)+g*(o*h+g+2*l)+c}else g=s,h=Math.max(0,-(o*g+a)),f=-h*h+g*(g+2*l)+c;else g=-s,h=Math.max(0,-(o*g+a)),f=-h*h+g*(g+2*l)+c;else g<=-y?(h=Math.max(0,-(-o*s+a)),g=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+g*(g+2*l)+c):g<=y?(h=0,g=Math.min(Math.max(-s,-l),s),f=g*(g+2*l)+c):(h=Math.max(0,-(o*s+a)),g=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+g*(g+2*l)+c);else g=o>0?-s:s,h=Math.max(0,-(o*g+a)),f=-h*h+g*(g+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(cu).addScaledVector(Ua,g),f}intersectSphere(e,t){rr.subVectors(e.center,this.origin);const i=rr.dot(this.direction),r=rr.dot(rr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,g=this.origin;return c>=0?(i=(e.min.x-g.x)*c,r=(e.max.x-g.x)*c):(i=(e.max.x-g.x)*c,r=(e.min.x-g.x)*c),u>=0?(s=(e.min.y-g.y)*u,o=(e.max.y-g.y)*u):(s=(e.max.y-g.y)*u,o=(e.min.y-g.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-g.z)*h,l=(e.max.z-g.z)*h):(a=(e.max.z-g.z)*h,l=(e.min.z-g.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,i,r,s){uu.subVectors(t,e),Na.subVectors(i,e),hu.crossVectors(uu,Na);let o=this.direction.dot(hu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ar.subVectors(this.origin,e);const l=a*this.direction.dot(Na.crossVectors(Ar,Na));if(l<0)return null;const c=a*this.direction.dot(uu.cross(Ar));if(c<0||l+c>o)return null;const u=-a*Ar.dot(hu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(e,t,i,r,s,o,a,l,c,u,h,g,f,y,S,d){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,g,f,y,S,d)}set(e,t,i,r,s,o,a,l,c,u,h,g,f,y,S,d){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=g,p[3]=f,p[7]=y,p[11]=S,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ds.setFromMatrixColumn(e,0).length(),s=1/Ds.setFromMatrixColumn(e,1).length(),o=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const g=o*u,f=o*h,y=a*u,S=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+y*c,t[5]=g-S*c,t[9]=-a*l,t[2]=S-g*c,t[6]=y+f*c,t[10]=o*l}else if(e.order==="YXZ"){const g=l*u,f=l*h,y=c*u,S=c*h;t[0]=g+S*a,t[4]=y*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-y,t[6]=S+g*a,t[10]=o*l}else if(e.order==="ZXY"){const g=l*u,f=l*h,y=c*u,S=c*h;t[0]=g-S*a,t[4]=-o*h,t[8]=y+f*a,t[1]=f+y*a,t[5]=o*u,t[9]=S-g*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const g=o*u,f=o*h,y=a*u,S=a*h;t[0]=l*u,t[4]=y*c-f,t[8]=g*c+S,t[1]=l*h,t[5]=S*c+g,t[9]=f*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const g=o*l,f=o*c,y=a*l,S=a*c;t[0]=l*u,t[4]=S-g*h,t[8]=y*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+y,t[10]=g-S*h}else if(e.order==="XZY"){const g=o*l,f=o*c,y=a*l,S=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=g*h+S,t[5]=o*u,t[9]=f*h-y,t[2]=y*h-f,t[6]=a*u,t[10]=S*h+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z0,e,J0)}lookAt(e,t,i){const r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Rr.crossVectors(i,Xn),Rr.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Rr.crossVectors(i,Xn)),Rr.normalize(),Fa.crossVectors(Xn,Rr),r[0]=Rr.x,r[4]=Fa.x,r[8]=Xn.x,r[1]=Rr.y,r[5]=Fa.y,r[9]=Xn.y,r[2]=Rr.z,r[6]=Fa.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],g=i[9],f=i[13],y=i[2],S=i[6],d=i[10],p=i[14],x=i[3],v=i[7],m=i[11],M=i[15],E=r[0],T=r[4],C=r[8],_=r[12],b=r[1],w=r[5],R=r[9],D=r[13],F=r[2],L=r[6],O=r[10],X=r[14],k=r[3],te=r[7],le=r[11],q=r[15];return s[0]=o*E+a*b+l*F+c*k,s[4]=o*T+a*w+l*L+c*te,s[8]=o*C+a*R+l*O+c*le,s[12]=o*_+a*D+l*X+c*q,s[1]=u*E+h*b+g*F+f*k,s[5]=u*T+h*w+g*L+f*te,s[9]=u*C+h*R+g*O+f*le,s[13]=u*_+h*D+g*X+f*q,s[2]=y*E+S*b+d*F+p*k,s[6]=y*T+S*w+d*L+p*te,s[10]=y*C+S*R+d*O+p*le,s[14]=y*_+S*D+d*X+p*q,s[3]=x*E+v*b+m*F+M*k,s[7]=x*T+v*w+m*L+M*te,s[11]=x*C+v*R+m*O+M*le,s[15]=x*_+v*D+m*X+M*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],g=e[10],f=e[14],y=e[3],S=e[7],d=e[11],p=e[15];return y*(+s*l*h-r*c*h-s*a*g+i*c*g+r*a*f-i*l*f)+S*(+t*l*f-t*c*g+s*o*g-r*o*f+r*c*u-s*l*u)+d*(+t*c*h-t*a*f-s*o*h+i*o*f+s*a*u-i*c*u)+p*(-r*a*u-t*l*h+t*a*g+r*o*h-i*o*g+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],g=e[10],f=e[11],y=e[12],S=e[13],d=e[14],p=e[15],x=h*d*c-S*g*c+S*l*f-a*d*f-h*l*p+a*g*p,v=y*g*c-u*d*c-y*l*f+o*d*f+u*l*p-o*g*p,m=u*S*c-y*h*c+y*a*f-o*S*f-u*a*p+o*h*p,M=y*h*l-u*S*l-y*a*g+o*S*g+u*a*d-o*h*d,E=t*x+i*v+r*m+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=x*T,e[1]=(S*g*s-h*d*s-S*r*f+i*d*f+h*r*p-i*g*p)*T,e[2]=(a*d*s-S*l*s+S*r*c-i*d*c-a*r*p+i*l*p)*T,e[3]=(h*l*s-a*g*s-h*r*c+i*g*c+a*r*f-i*l*f)*T,e[4]=v*T,e[5]=(u*d*s-y*g*s+y*r*f-t*d*f-u*r*p+t*g*p)*T,e[6]=(y*l*s-o*d*s-y*r*c+t*d*c+o*r*p-t*l*p)*T,e[7]=(o*g*s-u*l*s+u*r*c-t*g*c-o*r*f+t*l*f)*T,e[8]=m*T,e[9]=(y*h*s-u*S*s-y*i*f+t*S*f+u*i*p-t*h*p)*T,e[10]=(o*S*s-y*a*s+y*i*c-t*S*c-o*i*p+t*a*p)*T,e[11]=(u*a*s-o*h*s-u*i*c+t*h*c+o*i*f-t*a*f)*T,e[12]=M*T,e[13]=(u*S*r-y*h*r+y*i*g-t*S*g-u*i*d+t*h*d)*T,e[14]=(y*a*r-o*S*r-y*i*l+t*S*l+o*i*d-t*a*d)*T,e[15]=(o*h*r-u*a*r+u*i*l-t*h*l-o*i*g+t*a*g)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,g=s*c,f=s*u,y=s*h,S=o*u,d=o*h,p=a*h,x=l*c,v=l*u,m=l*h,M=i.x,E=i.y,T=i.z;return r[0]=(1-(S+p))*M,r[1]=(f+m)*M,r[2]=(y-v)*M,r[3]=0,r[4]=(f-m)*E,r[5]=(1-(g+p))*E,r[6]=(d+x)*E,r[7]=0,r[8]=(y+v)*T,r[9]=(d-x)*T,r[10]=(1-(g+S))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ds.set(r[0],r[1],r[2]).length();const o=Ds.set(r[4],r[5],r[6]).length(),a=Ds.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],mi.copy(this);const c=1/s,u=1/o,h=1/a;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Mi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),g=(t+e)/(t-e),f=(i+r)/(i-r);let y,S;if(l)y=s/(o-s),S=o*s/(o-s);else if(a===Mi)y=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===ea)y=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Mi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),g=-(t+e)/(t-e),f=-(i+r)/(i-r);let y,S;if(l)y=1/(o-s),S=o/(o-s);else if(a===Mi)y=-2/(o-s),S=-(o+s)/(o-s);else if(a===ea)y=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ds=new N,mi=new It,Z0=new N(0,0,0),J0=new N(1,1,1),Rr=new N,Fa=new N,Xn=new N,Ff=new It,zf=new On;class wn{constructor(e=0,t=0,i=0,r=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],g=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(g,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ff,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zf.setFromEuler(this),this.setFromQuaternion(zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class zh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let K0=0;const Of=new N,Is=new On,sr=new It,za=new N,Mo=new N,$0=new N,Q0=new On,kf=new N(1,0,0),Bf=new N(0,1,0),Vf=new N(0,0,1),Hf={type:"added"},eg={type:"removed"},Us={type:"childadded",child:null},fu={type:"childremoved",child:null};class Xt extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new N,t=new wn,i=new On,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new It},normalMatrix:{value:new yt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(kf,e)}rotateY(e){return this.rotateOnAxis(Bf,e)}rotateZ(e){return this.rotateOnAxis(Vf,e)}translateOnAxis(e,t){return Of.copy(e).applyQuaternion(this.quaternion),this.position.add(Of.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kf,e)}translateY(e){return this.translateOnAxis(Bf,e)}translateZ(e){return this.translateOnAxis(Vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?za.copy(e):za.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(Mo,za,this.up):sr.lookAt(za,Mo,this.up),this.quaternion.setFromRotationMatrix(sr),r&&(sr.extractRotation(r.matrixWorld),Is.setFromRotationMatrix(sr),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hf),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eg),fu.child=e,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hf),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,$0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,Q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),g=o(e.skeletons),f=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),g.length>0&&(i.skeletons=g),f.length>0&&(i.animations=f),y.length>0&&(i.nodes=y)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Xt.DEFAULT_UP=new N(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gi=new N,or=new N,du=new N,ar=new N,Ns=new N,Fs=new N,Gf=new N,pu=new N,mu=new N,gu=new N,vu=new zt,xu=new zt,yu=new zt;class Zn{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),gi.subVectors(e,t),r.cross(gi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){gi.subVectors(r,t),or.subVectors(i,t),du.subVectors(e,t);const o=gi.dot(gi),a=gi.dot(or),l=gi.dot(du),c=or.dot(or),u=or.dot(du),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const g=1/h,f=(c*l-a*u)*g,y=(o*u-a*l)*g;return s.set(1-f-y,y,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ar)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ar.x),l.addScaledVector(o,ar.y),l.addScaledVector(a,ar.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return vu.setScalar(0),xu.setScalar(0),yu.setScalar(0),vu.fromBufferAttribute(e,t),xu.fromBufferAttribute(e,i),yu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(vu,s.x),o.addScaledVector(xu,s.y),o.addScaledVector(yu,s.z),o}static isFrontFacing(e,t,i,r){return gi.subVectors(i,t),or.subVectors(e,t),gi.cross(or).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),or.subVectors(this.a,this.b),gi.cross(or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Zn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ns.subVectors(r,i),Fs.subVectors(s,i),pu.subVectors(e,i);const l=Ns.dot(pu),c=Fs.dot(pu);if(l<=0&&c<=0)return t.copy(i);mu.subVectors(e,r);const u=Ns.dot(mu),h=Fs.dot(mu);if(u>=0&&h<=u)return t.copy(r);const g=l*h-u*c;if(g<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ns,o);gu.subVectors(e,s);const f=Ns.dot(gu),y=Fs.dot(gu);if(y>=0&&f<=y)return t.copy(s);const S=f*c-l*y;if(S<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(i).addScaledVector(Fs,a);const d=u*y-f*h;if(d<=0&&h-u>=0&&f-y>=0)return Gf.subVectors(s,r),a=(h-u)/(h-u+(f-y)),t.copy(r).addScaledVector(Gf,a);const p=1/(d+S+g);return o=S*p,a=g*p,t.copy(i).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function _u(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class it{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Pt.workingColorSpace){if(e=Nh(e,1),t=St(t,0,1),i=St(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=_u(o,s,e+1/3),this.g=_u(o,s,e),this.b=_u(o,s,e-1/3)}return Pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Cn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){const i=qp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Pt.workingToColorSpace(An.copy(this),e),Math.round(St(An.r*255,0,255))*65536+Math.round(St(An.g*255,0,255))*256+Math.round(St(An.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(An.copy(this),t);const i=An.r,r=An.g,s=An.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Cn){Pt.workingToColorSpace(An.copy(this),e);const t=An.r,i=An.g,r=An.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+t,Cr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Cr),e.getHSL(Oa);const i=Go(Cr.h,Oa.h,t),r=Go(Cr.s,Oa.s,t),s=Go(Cr.l,Oa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new it;it.NAMES=qp;let tg=0;class $i extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=ls,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=Jo,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(i.blending=this.blending),this.side!==vr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sl&&(i.blendSrc=this.blendSrc),this.blendDst!==Jo&&(i.blendDst=this.blendDst),this.blendEquation!==Dr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class At extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ur=ng();function ng(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function ig(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=St(n,-65504,65504),ur.floatView[0]=n;const e=ur.uint32View[0],t=e>>23&511;return ur.baseTable[t]+((e&8388607)>>ur.shiftTable[t])}function rg(n){const e=n>>10;return ur.uint32View[0]=ur.mantissaTable[ur.offsetTable[e]+(n&1023)]+ur.exponentTable[e],ur.floatView[0]}class jp{static toHalfFloat(e){return ig(e)}static fromHalfFloat(e){return rg(e)}}const fn=new N,ka=new Ee;let sg=0;class Mn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sc,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sc&&(e.usage=this.usage),e}}class Oh extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class kh extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ot extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let og=0;const ii=new It,Mu=new Xt,zs=new N,qn=new Gr,So=new Gr,yn=new N;class Rt extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vp(e)?kh:Oh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new yt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return Mu.lookAt(e),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];So.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(qn.min,So.min),qn.expandByPoint(yn),yn.addVectors(qn.max,So.max),qn.expandByPoint(yn)):(qn.expandByPoint(So.min),qn.expandByPoint(So.max))}qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)yn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(yn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yn.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(e,c),yn.add(zs)),r=Math.max(r,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new N,l[C]=new N;const c=new N,u=new N,h=new N,g=new Ee,f=new Ee,y=new Ee,S=new N,d=new N;function p(C,_,b){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,b),g.fromBufferAttribute(s,C),f.fromBufferAttribute(s,_),y.fromBufferAttribute(s,b),u.sub(c),h.sub(c),f.sub(g),y.sub(g);const w=1/(f.x*y.y-y.x*f.y);isFinite(w)&&(S.copy(u).multiplyScalar(y.y).addScaledVector(h,-f.y).multiplyScalar(w),d.copy(h).multiplyScalar(f.x).addScaledVector(u,-y.x).multiplyScalar(w),a[C].add(S),a[_].add(S),a[b].add(S),l[C].add(d),l[_].add(d),l[b].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,_=x.length;C<_;++C){const b=x[C],w=b.start,R=b.count;for(let D=w,F=w+R;D<F;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const v=new N,m=new N,M=new N,E=new N;function T(C){M.fromBufferAttribute(r,C),E.copy(M);const _=a[C];v.copy(_),v.sub(M.multiplyScalar(M.dot(_))).normalize(),m.crossVectors(E,_);const w=m.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,w)}for(let C=0,_=x.length;C<_;++C){const b=x[C],w=b.start,R=b.count;for(let D=w,F=w+R;D<F;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,f=i.count;g<f;g++)i.setXYZ(g,0,0,0);const r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let g=0,f=e.count;g<f;g+=3){const y=e.getX(g+0),S=e.getX(g+1),d=e.getX(g+2);r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,d),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,d),a.add(u),l.add(u),c.add(u),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let g=0,f=t.count;g<f;g+=3)r.fromBufferAttribute(t,g+0),s.fromBufferAttribute(t,g+1),o.fromBufferAttribute(t,g+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(g+0,u.x,u.y,u.z),i.setXYZ(g+1,u.x,u.y,u.z),i.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,g=new c.constructor(l.length*u);let f=0,y=0;for(let S=0,d=l.length;S<d;S++){a.isInterleavedBufferAttribute?f=l[S]*a.data.stride+a.offset:f=l[S]*u;for(let p=0;p<u;p++)g[y++]=c[f++]}return new Mn(g,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const g=c[u],f=e(g,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,g=c.length;h<g;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let g=0,f=h.length;g<f;g++)u.push(h[g].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wf=new It,Zr=new Pc,Ba=new Wr,Xf=new N,Va=new N,Ha=new N,Ga=new N,Su=new N,Wa=new N,qf=new N,Xa=new N;class Mt extends Xt{constructor(e=new Rt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Wa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Su.fromBufferAttribute(h,e),o?Wa.addScaledVector(Su,u):Wa.addScaledVector(Su.sub(t),u))}t.add(Wa)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(s),Zr.copy(e.ray).recast(e.near),!(Ba.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(Ba,Xf)===null||Zr.origin.distanceToSquared(Xf)>(e.far-e.near)**2))&&(Wf.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(Wf),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,g=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,S=g.length;y<S;y++){const d=g[y],p=o[d.materialIndex],x=Math.max(d.start,f.start),v=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let m=x,M=v;m<M;m+=3){const E=a.getX(m),T=a.getX(m+1),C=a.getX(m+2);r=qa(this,p,e,i,c,u,h,E,T,C),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const y=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let d=y,p=S;d<p;d+=3){const x=a.getX(d),v=a.getX(d+1),m=a.getX(d+2);r=qa(this,o,e,i,c,u,h,x,v,m),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,S=g.length;y<S;y++){const d=g[y],p=o[d.materialIndex],x=Math.max(d.start,f.start),v=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let m=x,M=v;m<M;m+=3){const E=m,T=m+1,C=m+2;r=qa(this,p,e,i,c,u,h,E,T,C),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const y=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let d=y,p=S;d<p;d+=3){const x=d,v=d+1,m=d+2;r=qa(this,o,e,i,c,u,h,x,v,m),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}}function ag(n,e,t,i,r,s,o,a){let l;if(e.side===en?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===vr,a),l===null)return null;Xa.copy(a),Xa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:n}}function qa(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Va),n.getVertexPosition(l,Ha),n.getVertexPosition(c,Ga);const u=ag(n,e,t,i,Va,Ha,Ga,qf);if(u){const h=new N;Zn.getBarycoord(qf,Va,Ha,Ga,h),r&&(u.uv=Zn.getInterpolatedAttribute(r,a,l,c,h,new Ee)),s&&(u.uv1=Zn.getInterpolatedAttribute(s,a,l,c,h,new Ee)),o&&(u.normal=Zn.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const g={a,b:l,c,normal:new N,materialIndex:0};Zn.getNormal(Va,Ha,Ga,g.normal),u.face=g,u.barycoord=h}return u}class Jt extends Rt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let g=0,f=0;y("z","y","x",-1,-1,i,t,e,o,s,0),y("z","y","x",1,-1,i,t,-e,o,s,1),y("x","z","y",1,1,e,i,t,r,o,2),y("x","z","y",1,-1,e,i,-t,r,o,3),y("x","y","z",1,-1,e,t,i,r,s,4),y("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function y(S,d,p,x,v,m,M,E,T,C,_){const b=m/T,w=M/C,R=m/2,D=M/2,F=E/2,L=T+1,O=C+1;let X=0,k=0;const te=new N;for(let le=0;le<O;le++){const q=le*w-D;for(let Z=0;Z<L;Z++){const Q=Z*b-R;te[S]=Q*x,te[d]=q*v,te[p]=F,c.push(te.x,te.y,te.z),te[S]=0,te[d]=0,te[p]=E>0?1:-1,u.push(te.x,te.y,te.z),h.push(Z/T),h.push(1-le/C),X+=1}}for(let le=0;le<C;le++)for(let q=0;q<T;q++){const Z=g+q+L*le,Q=g+q+L*(le+1),z=g+(q+1)+L*(le+1),se=g+(q+1)+L*le;l.push(Z,Q,se),l.push(Q,z,se),k+=6}a.addGroup(f,k,_),f+=k,g+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ro(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Un(n){const e={};for(let t=0;t<n.length;t++){const i=ro(n[t]);for(const r in i)e[r]=i[r]}return e}function lg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}const Zp={clone:ro,merge:Un};var cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Bh extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pr=new N,jf=new Ee,Yf=new Ee;class Vn extends Bh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,t){return this.getViewBounds(e,jf,Yf),t.subVectors(Yf,jf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ho*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Os=-90,ks=1;class Jp extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vn(Os,ks,e,t);r.layers=this.layers,this.add(r);const s=new Vn(Os,ks,e,t);s.layers=this.layers,this.add(s);const o=new Vn(Os,ks,e,t);o.layers=this.layers,this.add(o);const a=new Vn(Os,ks,e,t);a.layers=this.layers,this.add(a);const l=new Vn(Os,ks,e,t);l.layers=this.layers,this.add(l);const c=new Vn(Os,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),g=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,g,f),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}}class Vh extends mn{constructor(e=[],t=hs,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kp extends Vr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Vh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Jt(5,5,5),s=new En({name:"CubemapFromEquirect",uniforms:ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:Wi});s.uniforms.tEquirect.value=t;const o=new Mt(r,s),a=t.minFilter;return t.minFilter===fr&&(t.minFilter=Fn),new Jp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Et extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hg={type:"move"};class dl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const S of e.hand.values()){const d=t.getJointPose(S,i),p=this._getHandJoint(c,S);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],g=u.position.distanceTo(h.position),f=.02,y=.005;c.inputState.pinching&&g>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&g<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Hh extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $p{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const In=new N;class ra{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ra(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Lc extends $i{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Bs;const bo=new N,Vs=new N,Hs=new N,Gs=new Ee,wo=new Ee,Qp=new It,ja=new N,Eo=new N,Ya=new N,Zf=new Ee,bu=new Ee,Jf=new Ee;class Gh extends Xt{constructor(e=new Lc){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $p(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new ra(i,3,0,!1)),Bs.setAttribute("uv",new ra(i,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new Ee(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Qp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Hs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Za(ja.set(-.5,-.5,0),Hs,o,Vs,r,s),Za(Eo.set(.5,-.5,0),Hs,o,Vs,r,s),Za(Ya.set(.5,.5,0),Hs,o,Vs,r,s),Zf.set(0,0),bu.set(1,0),Jf.set(1,1);let a=e.ray.intersectTriangle(ja,Eo,Ya,!1,bo);if(a===null&&(Za(Eo.set(-.5,.5,0),Hs,o,Vs,r,s),bu.set(0,1),a=e.ray.intersectTriangle(ja,Ya,Eo,!1,bo),a===null))return;const l=e.ray.origin.distanceTo(bo);l<e.near||l>e.far||t.push({distance:l,point:bo.clone(),uv:Zn.getInterpolation(bo,ja,Eo,Ya,Zf,bu,Jf,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Za(n,e,t,i,r,s){Gs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(wo.x=s*Gs.x-r*Gs.y,wo.y=r*Gs.x+s*Gs.y):wo.copy(Gs),n.copy(e),n.x+=wo.x,n.y+=wo.y,n.applyMatrix4(Qp)}class ga extends mn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Gn,u=Gn,h,g){super(null,o,a,l,c,u,r,s,h,g),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oc extends Mn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ws=new It,Kf=new It,Ja=[],$f=new Gr,fg=new It,To=new Mt,Ao=new Wr;class yr extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,fg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),$f.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union($f)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),Ao.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(i),e.ray.intersectsSphere(Ao)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ws),Kf.multiplyMatrices(i,Ws),To.matrixWorld=Kf,To.raycast(e,Ja);for(let o=0,a=Ja.length;o<a;o++){const l=Ja[o];l.instanceId=s,l.object=this,t.push(l)}Ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(r*this.count),r,this.count,ma,_i));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wu=new N,dg=new N,pg=new yt;class Lr{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=wu.subVectors(i,t).cross(dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(wu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||pg.getNormalMatrix(e),r=this.coplanarPoint(wu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jr=new Wr,mg=new Ee(.5,.5),Ka=new N;class Dc{constructor(e=new Lr,t=new Lr,i=new Lr,r=new Lr,s=new Lr,o=new Lr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],g=s[6],f=s[7],y=s[8],S=s[9],d=s[10],p=s[11],x=s[12],v=s[13],m=s[14],M=s[15];if(r[0].setComponents(c-o,f-u,p-y,M-x).normalize(),r[1].setComponents(c+o,f+u,p+y,M+x).normalize(),r[2].setComponents(c+a,f+h,p+S,M+v).normalize(),r[3].setComponents(c-a,f-h,p-S,M-v).normalize(),i)r[4].setComponents(l,g,d,m).normalize(),r[5].setComponents(c-l,f-g,p-d,M-m).normalize();else if(r[4].setComponents(c-l,f-g,p-d,M-m).normalize(),t===Mi)r[5].setComponents(c+l,f+g,p+d,M+m).normalize();else if(t===ea)r[5].setComponents(l,g,d,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);const t=mg.distanceTo(e.center);return Jr.radius=.7071067811865476+t,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ka.x=r.normal.x>0?e.max.x:e.min.x,Ka.y=r.normal.y>0?e.max.y:e.min.y,Ka.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ss extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ac=new N,lc=new N,Qf=new It,Ro=new Pc,$a=new Wr,Eu=new N,ed=new N;class Ic extends Xt{constructor(e=new Rt,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ac.fromBufferAttribute(t,r-1),lc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ac.distanceTo(lc);e.setAttribute("lineDistance",new ot(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),$a.radius+=s,e.ray.intersectsSphere($a)===!1)return;Qf.copy(r).invert(),Ro.copy(e.ray).applyMatrix4(Qf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,g=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),y=Math.min(u.count,o.start+o.count);for(let S=f,d=y-1;S<d;S+=c){const p=u.getX(S),x=u.getX(S+1),v=Qa(this,e,Ro,l,p,x,S);v&&t.push(v)}if(this.isLineLoop){const S=u.getX(y-1),d=u.getX(f),p=Qa(this,e,Ro,l,S,d,y-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let S=f,d=y-1;S<d;S+=c){const p=Qa(this,e,Ro,l,S,S+1,S);p&&t.push(p)}if(this.isLineLoop){const S=Qa(this,e,Ro,l,y-1,f,y-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Qa(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(ac.fromBufferAttribute(a,r),lc.fromBufferAttribute(a,s),t.distanceSqToSegment(ac,lc,Eu,ed)>i)return;Eu.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Eu);if(!(c<e.near||c>e.far))return{distance:c,point:ed.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const td=new N,nd=new N;class Uc extends Ic{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)td.fromBufferAttribute(t,r),nd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+td.distanceTo(nd);e.setAttribute("lineDistance",new ot(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ps extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const id=new It,rh=new Pc,el=new Wr,tl=new N;class so extends Xt{constructor(e=new Rt,t=new ps){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(r),el.radius+=s,e.ray.intersectsSphere(el)===!1)return;id.copy(r).invert(),rh.copy(e.ray).applyMatrix4(id);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const g=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let y=g,S=f;y<S;y++){const d=c.getX(y);tl.fromBufferAttribute(h,d),rd(tl,d,l,r,e,t,this)}}else{const g=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let y=g,S=f;y<S;y++)tl.fromBufferAttribute(h,y),rd(tl,y,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function rd(n,e,t,i,r,s,o){const a=rh.distanceSqToPoint(n);if(a<t){const l=new N;rh.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class em extends mn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wh extends mn{constructor(e,t,i=Br,r,s,o,a=Gn,l=Gn,c,u=no,h=1){if(u!==no&&u!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:h};super(g,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Xh extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ir extends Rt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,g=t,f=2*h+g,y=i*2+s,S=r+1,d=new N,p=new N;for(let x=0;x<=y;x++){let v=0,m=0,M=0,E=0;if(x<=i){const _=x/i,b=_*Math.PI/2;m=-u-e*Math.cos(b),M=e*Math.sin(b),E=-e*Math.cos(b),v=_*h}else if(x<=i+s){const _=(x-i)/s;m=-u+_*t,M=e,E=0,v=h+_*g}else{const _=(x-i-s)/i,b=_*Math.PI/2;m=u+e*Math.sin(b),M=e*Math.cos(b),E=e*Math.sin(b),v=h+g+_*h}const T=Math.max(0,Math.min(1,v/f));let C=0;x===0?C=.5/r:x===y&&(C=-.5/r);for(let _=0;_<=r;_++){const b=_/r,w=b*Math.PI*2,R=Math.sin(w),D=Math.cos(w);p.x=-M*D,p.y=m,p.z=M*R,a.push(p.x,p.y,p.z),d.set(-M*D,E,M*R),d.normalize(),l.push(d.x,d.y,d.z),c.push(b+C,T)}if(x>0){const _=(x-1)*S;for(let b=0;b<r;b++){const w=_+b,R=_+b+1,D=x*S+b,F=x*S+b+1;o.push(w,R,D),o.push(R,F,D)}}}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ir(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class bs extends Rt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new N,u=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,g=3;h<=t;h++,g+=3){const f=i+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[g]/e+1)/2,u.y=(o[g+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class wt extends Rt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],g=[],f=[];let y=0;const S=[],d=i/2;let p=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(g,3)),this.setAttribute("uv",new ot(f,2));function x(){const m=new N,M=new N;let E=0;const T=(t-e)/i;for(let C=0;C<=s;C++){const _=[],b=C/s,w=b*(t-e)+e;for(let R=0;R<=r;R++){const D=R/r,F=D*l+a,L=Math.sin(F),O=Math.cos(F);M.x=w*L,M.y=-b*i+d,M.z=w*O,h.push(M.x,M.y,M.z),m.set(L,T,O).normalize(),g.push(m.x,m.y,m.z),f.push(D,1-b),_.push(y++)}S.push(_)}for(let C=0;C<r;C++)for(let _=0;_<s;_++){const b=S[_][C],w=S[_+1][C],R=S[_+1][C+1],D=S[_][C+1];(e>0||_!==0)&&(u.push(b,w,D),E+=3),(t>0||_!==s-1)&&(u.push(w,R,D),E+=3)}c.addGroup(p,E,0),p+=E}function v(m){const M=y,E=new Ee,T=new N;let C=0;const _=m===!0?e:t,b=m===!0?1:-1;for(let R=1;R<=r;R++)h.push(0,d*b,0),g.push(0,b,0),f.push(.5,.5),y++;const w=y;for(let R=0;R<=r;R++){const F=R/r*l+a,L=Math.cos(F),O=Math.sin(F);T.x=_*O,T.y=d*b,T.z=_*L,h.push(T.x,T.y,T.z),g.push(0,b,0),E.x=L*.5+.5,E.y=O*.5*b+.5,f.push(E.x,E.y),y++}for(let R=0;R<r;R++){const D=M+R,F=w+R;m===!0?u.push(F,F+1,D):u.push(F+1,F,D),C+=3}c.addGroup(p,C,m===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oo extends wt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new oo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class va extends Rt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(s.slice(),3)),this.setAttribute("uv",new ot(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const v=new N,m=new N,M=new N;for(let E=0;E<t.length;E+=3)f(t[E+0],v),f(t[E+1],m),f(t[E+2],M),l(v,m,M,x)}function l(x,v,m,M){const E=M+1,T=[];for(let C=0;C<=E;C++){T[C]=[];const _=x.clone().lerp(m,C/E),b=v.clone().lerp(m,C/E),w=E-C;for(let R=0;R<=w;R++)R===0&&C===E?T[C][R]=_:T[C][R]=_.clone().lerp(b,R/w)}for(let C=0;C<E;C++)for(let _=0;_<2*(E-C)-1;_++){const b=Math.floor(_/2);_%2===0?(g(T[C][b+1]),g(T[C+1][b]),g(T[C][b])):(g(T[C][b+1]),g(T[C+1][b+1]),g(T[C+1][b]))}}function c(x){const v=new N;for(let m=0;m<s.length;m+=3)v.x=s[m+0],v.y=s[m+1],v.z=s[m+2],v.normalize().multiplyScalar(x),s[m+0]=v.x,s[m+1]=v.y,s[m+2]=v.z}function u(){const x=new N;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];const m=d(x)/2/Math.PI+.5,M=p(x)/Math.PI+.5;o.push(m,1-M)}y(),h()}function h(){for(let x=0;x<o.length;x+=6){const v=o[x+0],m=o[x+2],M=o[x+4],E=Math.max(v,m,M),T=Math.min(v,m,M);E>.9&&T<.1&&(v<.2&&(o[x+0]+=1),m<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function g(x){s.push(x.x,x.y,x.z)}function f(x,v){const m=x*3;v.x=e[m+0],v.y=e[m+1],v.z=e[m+2]}function y(){const x=new N,v=new N,m=new N,M=new N,E=new Ee,T=new Ee,C=new Ee;for(let _=0,b=0;_<s.length;_+=9,b+=6){x.set(s[_+0],s[_+1],s[_+2]),v.set(s[_+3],s[_+4],s[_+5]),m.set(s[_+6],s[_+7],s[_+8]),E.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),M.copy(x).add(v).add(m).divideScalar(3);const w=d(M);S(E,b+0,x,w),S(T,b+2,v,w),S(C,b+4,m,w)}}function S(x,v,m,M){M<0&&x.x===1&&(o[v]=x.x-1),m.x===0&&m.z===0&&(o[v]=M/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.vertices,e.indices,e.radius,e.details)}}class Ri{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],g=i[r+1]-u,f=(o-u)/g;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ee:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new N,r=[],s=[],o=[],a=new N,l=new It;for(let f=0;f<=e;f++){const y=f/e;r[f]=this.getTangentAt(y,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),g=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),g<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const y=Math.acos(St(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,y))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(St(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let y=1;y<=e;y++)s[y].applyMatrix4(l.makeRotationAxis(r[y],f*y)),o[y].crossVectors(r[y],s[y])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Nc extends Ri{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),g=l-this.aX,f=c-this.aY;l=g*u-f*h+this.aX,c=g*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class tm extends Nc{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function qh(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let g=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;g*=u,f*=u,r(o,a,g,f)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const nl=new N,Tu=new qh,Au=new qh,Ru=new qh;class mr extends Ri{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(nl.subVectors(r[0],r[1]).add(r[0]),c=nl);const h=r[a%s],g=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(nl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=nl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let y=Math.pow(c.distanceToSquared(h),f),S=Math.pow(h.distanceToSquared(g),f),d=Math.pow(g.distanceToSquared(u),f);S<1e-4&&(S=1),y<1e-4&&(y=S),d<1e-4&&(d=S),Tu.initNonuniformCatmullRom(c.x,h.x,g.x,u.x,y,S,d),Au.initNonuniformCatmullRom(c.y,h.y,g.y,u.y,y,S,d),Ru.initNonuniformCatmullRom(c.z,h.z,g.z,u.z,y,S,d)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(c.x,h.x,g.x,u.x,this.tension),Au.initCatmullRom(c.y,h.y,g.y,u.y,this.tension),Ru.initCatmullRom(c.z,h.z,g.z,u.z,this.tension));return i.set(Tu.calc(l),Au.calc(l),Ru.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function sd(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function gg(n,e){const t=1-n;return t*t*e}function vg(n,e){return 2*(1-n)*n*e}function xg(n,e){return n*n*e}function Wo(n,e,t,i){return gg(n,e)+vg(n,t)+xg(n,i)}function yg(n,e){const t=1-n;return t*t*t*e}function _g(n,e){const t=1-n;return 3*t*t*n*e}function Mg(n,e){return 3*(1-n)*n*n*e}function Sg(n,e){return n*n*n*e}function Xo(n,e,t,i,r){return yg(n,e)+_g(n,t)+Mg(n,i)+Sg(n,r)}class jh extends Ri{constructor(e=new Ee,t=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ee){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Xo(e,r.x,s.x,o.x,a.x),Xo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nm extends Ri{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Xo(e,r.x,s.x,o.x,a.x),Xo(e,r.y,s.y,o.y,a.y),Xo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yh extends Ri{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class im extends Ri{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zh extends Ri{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Wo(e,r.x,s.x,o.x),Wo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jh extends Ri{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Wo(e,r.x,s.x,o.x),Wo(e,r.y,s.y,o.y),Wo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kh extends Ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(sd(a,l.x,c.x,u.x,h.x),sd(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}}var sh=Object.freeze({__proto__:null,ArcCurve:tm,CatmullRomCurve3:mr,CubicBezierCurve:jh,CubicBezierCurve3:nm,EllipseCurve:Nc,LineCurve:Yh,LineCurve3:im,QuadraticBezierCurve:Zh,QuadraticBezierCurve3:Jh,SplineCurve:Kh});class rm extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sh[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new sh[r.type]().fromJSON(r))}return this}}class oh extends rm{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Yh(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Zh(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new jh(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r),new Ee(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Kh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new Nc(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $h extends oh{constructor(e){super(e),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new oh().fromJSON(r))}return this}}function bg(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=sm(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Rg(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let g=t;g<r;g+=t){const f=n[g],y=n[g+1];f<a&&(a=f),y<l&&(l=y),f>u&&(u=f),y>h&&(h=y)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return sa(s,o,t,a,l,c,0),o}function sm(n,e,t,i,r){let s;if(r===kg(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=od(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=od(o/i|0,n[o],n[o+1],s);return s&&ao(s,s.next)&&(aa(s),s=s.next),s}function ms(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ao(t,t.next)||tn(t.prev,t,t.next)===0)){if(aa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function sa(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Ig(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?Eg(n,i,r,s):wg(n)){e.push(l.i,n.i,c.i),aa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Tg(ms(n),e),sa(n,e,t,i,r,s,2)):o===2&&Ag(n,e,t,i,r,s):sa(ms(n),e,t,i,r,s,1);break}}}function wg(n){const e=n.prev,t=n,i=n.next;if(tn(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),g=Math.max(r,s,o),f=Math.max(a,l,c);let y=i.next;for(;y!==e;){if(y.x>=u&&y.x<=g&&y.y>=h&&y.y<=f&&No(r,a,s,l,o,c,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Eg(n,e,t,i){const r=n.prev,s=n,o=n.next;if(tn(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,g=o.y,f=Math.min(a,l,c),y=Math.min(u,h,g),S=Math.max(a,l,c),d=Math.max(u,h,g),p=ah(f,y,e,t,i),x=ah(S,d,e,t,i);let v=n.prevZ,m=n.nextZ;for(;v&&v.z>=p&&m&&m.z<=x;){if(v.x>=f&&v.x<=S&&v.y>=y&&v.y<=d&&v!==r&&v!==o&&No(a,u,l,h,c,g,v.x,v.y)&&tn(v.prev,v,v.next)>=0||(v=v.prevZ,m.x>=f&&m.x<=S&&m.y>=y&&m.y<=d&&m!==r&&m!==o&&No(a,u,l,h,c,g,m.x,m.y)&&tn(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=S&&v.y>=y&&v.y<=d&&v!==r&&v!==o&&No(a,u,l,h,c,g,v.x,v.y)&&tn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;m&&m.z<=x;){if(m.x>=f&&m.x<=S&&m.y>=y&&m.y<=d&&m!==r&&m!==o&&No(a,u,l,h,c,g,m.x,m.y)&&tn(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function Tg(n,e){let t=n;do{const i=t.prev,r=t.next.next;!ao(i,r)&&am(i,t,t.next,r)&&oa(i,r)&&oa(r,i)&&(e.push(i.i,t.i,r.i),aa(t),aa(t.next),t=n=r),t=t.next}while(t!==n);return ms(t)}function Ag(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fg(o,a)){let l=lm(o,a);o=ms(o,o.next),l=ms(l,l.next),sa(o,e,t,i,r,s,0),sa(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Rg(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=sm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Ng(c))}r.sort(Cg);for(let s=0;s<r.length;s++)t=Pg(r[s],t);return t}function Cg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Pg(n,e){const t=Lg(n,e);if(!t)return e;const i=lm(t,n);return ms(i,i.next),ms(t,t.next)}function Lg(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(ao(n,t))return t;do{if(ao(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&om(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);oa(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Dg(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Dg(n,e){return tn(n.prev,n,e.prev)<0&&tn(e.next,n,n.next)<0}function Ig(n,e,t,i){let r=n;do r.z===0&&(r.z=ah(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Ug(r)}function Ug(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function ah(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ng(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function om(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function No(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&om(n,e,t,i,r,s,o,a)}function Fg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zg(n,e)&&(oa(n,e)&&oa(e,n)&&Og(n,e)&&(tn(n.prev,n,e.prev)||tn(n,e.prev,e))||ao(n,e)&&tn(n.prev,n,n.next)>0&&tn(e.prev,e,e.next)>0)}function tn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ao(n,e){return n.x===e.x&&n.y===e.y}function am(n,e,t,i){const r=rl(tn(n,e,t)),s=rl(tn(n,e,i)),o=rl(tn(t,i,n)),a=rl(tn(t,i,e));return!!(r!==s&&o!==a||r===0&&il(n,t,e)||s===0&&il(n,i,e)||o===0&&il(t,n,i)||a===0&&il(t,e,i))}function il(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function rl(n){return n>0?1:n<0?-1:0}function zg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&am(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function oa(n,e){return tn(n.prev,n,n.next)<0?tn(n,e,n.next)>=0&&tn(n,n.prev,e)>=0:tn(n,e,n.prev)<0||tn(n,n.next,e)<0}function Og(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function lm(n,e){const t=lh(n.i,n.x,n.y),i=lh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function od(n,e,t,i){const r=lh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kg(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Bg{static triangulate(e,t,i=2){return bg(e,t,i)}}class Ks{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Ks.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];ad(e),ld(i,e);let o=e.length;t.forEach(ad);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,ld(i,t[l]);const a=Bg.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function ad(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ld(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class gs extends va{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gs(e.radius,e.detail)}}class Bi extends Rt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=St(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,h=new N,g=new Ee,f=new N,y=new N,S=new N;let d=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:d=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-d,f.z=p*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(S.x,S.y,S.z);break;default:d=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-d,f.z=p*0,y.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(y)}for(let x=0;x<=t;x++){const v=i+x*u*r,m=Math.sin(v),M=Math.cos(v);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*m,h.y=e[E].y,h.z=e[E].x*M,o.push(h.x,h.y,h.z),g.x=x/t,g.y=E/(e.length-1),a.push(g.x,g.y);const T=l[3*E+0]*m,C=l[3*E+1],_=l[3*E+0]*M;c.push(T,C,_)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){const m=v+x*e.length,M=m,E=m+e.length,T=m+e.length+1,C=m+1;s.push(M,E,C),s.push(T,C,E)}this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.points,e.segments,e.phiStart,e.phiLength)}}class la extends va{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new la(e.radius,e.detail)}}class an extends Rt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,g=t/l,f=[],y=[],S=[],d=[];for(let p=0;p<u;p++){const x=p*g-o;for(let v=0;v<c;v++){const m=v*h-s;y.push(m,-x,0),S.push(0,0,1),d.push(v/a),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const v=x+c*p,m=x+c*(p+1),M=x+1+c*(p+1),E=x+1+c*p;f.push(v,m,E),f.push(m,M,E)}this.setIndex(f),this.setAttribute("position",new ot(y,3)),this.setAttribute("normal",new ot(S,3)),this.setAttribute("uv",new ot(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ei extends Rt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let h=e;const g=(t-e)/r,f=new N,y=new Ee;for(let S=0;S<=r;S++){for(let d=0;d<=i;d++){const p=s+d/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),y.x=(f.x/t+1)/2,y.y=(f.y/t+1)/2,u.push(y.x,y.y)}h+=g}for(let S=0;S<r;S++){const d=S*(i+1);for(let p=0;p<i;p++){const x=p+d,v=x,m=x+i+1,M=x+i+2,E=x+1;a.push(v,m,E),a.push(m,M,E)}}this.setIndex(a),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Fc extends Rt{constructor(e=new $h([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(s,3)),this.setAttribute("uv",new ot(o,2));function c(u){const h=r.length/3,g=u.extractPoints(t);let f=g.shape;const y=g.holes;Ks.isClockWise(f)===!1&&(f=f.reverse());for(let d=0,p=y.length;d<p;d++){const x=y[d];Ks.isClockWise(x)===!0&&(y[d]=x.reverse())}const S=Ks.triangulateShape(f,y);for(let d=0,p=y.length;d<p;d++){const x=y[d];f=f.concat(x)}for(let d=0,p=f.length;d<p;d++){const x=f[d];r.push(x.x,x.y,0),s.push(0,0,1),o.push(x.x,x.y)}for(let d=0,p=S.length;d<p;d++){const x=S[d],v=x[0]+h,m=x[1]+h,M=x[2]+h;i.push(v,m,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Vg(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new Fc(i,e.curveSegments)}}function Vg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Tt extends Rt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new N,g=new N,f=[],y=[],S=[],d=[];for(let p=0;p<=i;p++){const x=[],v=p/i;let m=0;p===0&&o===0?m=.5/t:p===i&&l===Math.PI&&(m=-.5/t);for(let M=0;M<=t;M++){const E=M/t;h.x=-e*Math.cos(r+E*s)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(r+E*s)*Math.sin(o+v*a),y.push(h.x,h.y,h.z),g.copy(h).normalize(),S.push(g.x,g.y,g.z),d.push(E+m,1-v),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){const v=u[p][x+1],m=u[p][x],M=u[p+1][x],E=u[p+1][x+1];(p!==0||o>0)&&f.push(v,m,E),(p!==i-1||l<Math.PI)&&f.push(m,M,E)}this.setIndex(f),this.setAttribute("position",new ot(y,3)),this.setAttribute("normal",new ot(S,3)),this.setAttribute("uv",new ot(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ht extends Rt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new N,h=new N,g=new N;for(let f=0;f<=i;f++)for(let y=0;y<=r;y++){const S=y/r*s,d=f/i*Math.PI*2;h.x=(e+t*Math.cos(d))*Math.cos(S),h.y=(e+t*Math.cos(d))*Math.sin(S),h.z=t*Math.sin(d),a.push(h.x,h.y,h.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),g.subVectors(h,u).normalize(),l.push(g.x,g.y,g.z),c.push(y/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let y=1;y<=r;y++){const S=(r+1)*f+y-1,d=(r+1)*(f-1)+y-1,p=(r+1)*(f-1)+y,x=(r+1)*f+y;o.push(S,d,x),o.push(d,p,x)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class qi extends Rt{constructor(e=new Jh(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,l=new N,c=new Ee;let u=new N;const h=[],g=[],f=[],y=[];S(),this.setIndex(y),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(g,3)),this.setAttribute("uv",new ot(f,2));function S(){for(let v=0;v<t;v++)d(v);d(s===!1?t:0),x(),p()}function d(v){u=e.getPointAt(v/t,u);const m=o.normals[v],M=o.binormals[v];for(let E=0;E<=r;E++){const T=E/r*Math.PI*2,C=Math.sin(T),_=-Math.cos(T);l.x=_*m.x+C*M.x,l.y=_*m.y+C*M.y,l.z=_*m.z+C*M.z,l.normalize(),g.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let m=1;m<=r;m++){const M=(r+1)*(v-1)+(m-1),E=(r+1)*v+(m-1),T=(r+1)*v+m,C=(r+1)*(v-1)+m;y.push(M,E,C),y.push(E,T,C)}}function x(){for(let v=0;v<=t;v++)for(let m=0;m<=r;m++)c.x=v/t,c.y=m/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new qi(new sh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ft extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ys extends $i{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new it(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class cm extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class um extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const pl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class hm{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,g=c.length;h<g;h+=2){const f=c[h],y=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const fm=new hm;class zc{constructor(e){this.manager=e!==void 0?e:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}zc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xs=new WeakMap;class dm extends zc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=pl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Xs.get(o);h===void 0&&(h=[],Xs.set(o,h)),h.push({onLoad:t,onError:r})}return o}const a=na("img");function l(){u(),t&&t(this);const h=Xs.get(this)||[];for(let g=0;g<h.length;g++){const f=h[g];f.onLoad&&f.onLoad(this)}Xs.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),pl.remove(`image:${e}`);const g=Xs.get(this)||[];for(let f=0;f<g.length;f++){const y=g[f];y.onError&&y.onError(h)}Xs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pl.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}}class Qh extends zc{constructor(e){super(e)}load(e,t,i,r){const s=new mn,o=new dm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Oc extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ef extends Oc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Cu=new It,cd=new N,ud=new N;class pm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dc,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(cd),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),Cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const hd=new It,Co=new N,Pu=new N;class Hg extends pm{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Co.setFromMatrixPosition(e.matrixWorld),i.position.copy(Co),Pu.copy(i.position),Pu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Pu),i.updateMatrixWorld(),r.makeTranslation(-Co.x,-Co.y,-Co.z),hd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hd,i.coordinateSystem,i.reversedDepth)}}class mm extends Oc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Hg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class tf extends Bh{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Gg extends pm{constructor(){super(new tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cc extends Oc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Gg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class gm extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class vm extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function fd(n,e,t,i){const r=Wg(i);switch(t){case Lh:return n*e;case ma:return n*e/r.components*r.byteLength;case Ec:return n*e/r.components*r.byteLength;case Ih:return n*e*2/r.components*r.byteLength;case Tc:return n*e*2/r.components*r.byteLength;case Dh:return n*e*3/r.components*r.byteLength;case Jn:return n*e*4/r.components*r.byteLength;case Ac:return n*e*4/r.components*r.byteLength;case Oo:case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Ul:return Math.max(n,16)*Math.max(e,8)/4;case Ll:case Il:return Math.max(n,8)*Math.max(e,8)/2;case Nl:case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $l:case Ql:case ec:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ic:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wg(n){switch(n){case wi:case Ah:return{byteLength:1,components:1};case eo:case Rh:case _s:return{byteLength:2,components:1};case bc:case wc:return{byteLength:2,components:4};case Br:case Sc:case _i:return{byteLength:4,components:1};case Ch:case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mc);function xm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Xg(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,g=n.createBuffer();n.bindBuffer(l,g),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,y)=>f.start-y.start);let g=0;for(let f=1;f<h.length;f++){const y=h[g],S=h[f];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++g,h[g]=S)}h.length=g+1;for(let f=0,y=h.length;f<y;f++){const S=h[f];n.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,Yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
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
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m1=`#define PI 3.141592653589793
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
} // validated`,g1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v1=`vec3 transformedNormal = objectNormal;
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
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S1="gl_FragColor = linearToOutputTexel( gl_FragColor );",b1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I1=`#ifdef USE_GRADIENTMAP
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
}`,U1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z1=`uniform bool receiveShadow;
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
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,k1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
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
#endif`,W1=`struct PhysicalMaterial {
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
}`,X1=`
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tv=`#if defined( USE_POINTS_UV )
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
#endif`,nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,av=`#ifdef USE_MORPHTARGETS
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
#endif`,lv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pv=`#ifdef USE_NORMALMAP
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
#endif`,mv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pv=`float getShadowMask() {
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
}`,Lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Bv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qv=`uniform sampler2D t2D;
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`#include <common>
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
}`,$v=`#if DEPTH_PACKING == 3200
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
}`,Qv=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,rx=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,ux=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,fx=`#define NORMAL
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
}`,dx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,xx=`#define TOON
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
}`,yx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,bx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:qg,alphahash_pars_fragment:jg,alphamap_fragment:Yg,alphamap_pars_fragment:Zg,alphatest_fragment:Jg,alphatest_pars_fragment:Kg,aomap_fragment:$g,aomap_pars_fragment:Qg,batching_pars_vertex:e1,batching_vertex:t1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:r1,iridescence_fragment:s1,bumpmap_pars_fragment:o1,clipping_planes_fragment:a1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:u1,color_fragment:h1,color_pars_fragment:f1,color_pars_vertex:d1,color_vertex:p1,common:m1,cube_uv_reflection_fragment:g1,defaultnormal_vertex:v1,displacementmap_pars_vertex:x1,displacementmap_vertex:y1,emissivemap_fragment:_1,emissivemap_pars_fragment:M1,colorspace_fragment:S1,colorspace_pars_fragment:b1,envmap_fragment:w1,envmap_common_pars_fragment:E1,envmap_pars_fragment:T1,envmap_pars_vertex:A1,envmap_physical_pars_fragment:O1,envmap_vertex:R1,fog_vertex:C1,fog_pars_vertex:P1,fog_fragment:L1,fog_pars_fragment:D1,gradientmap_pars_fragment:I1,lightmap_pars_fragment:U1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:F1,lights_pars_begin:z1,lights_toon_fragment:k1,lights_toon_pars_fragment:B1,lights_phong_fragment:V1,lights_phong_pars_fragment:H1,lights_physical_fragment:G1,lights_physical_pars_fragment:W1,lights_fragment_begin:X1,lights_fragment_maps:q1,lights_fragment_end:j1,logdepthbuf_fragment:Y1,logdepthbuf_pars_fragment:Z1,logdepthbuf_pars_vertex:J1,logdepthbuf_vertex:K1,map_fragment:$1,map_pars_fragment:Q1,map_particle_fragment:ev,map_particle_pars_fragment:tv,metalnessmap_fragment:nv,metalnessmap_pars_fragment:iv,morphinstance_vertex:rv,morphcolor_vertex:sv,morphnormal_vertex:ov,morphtarget_pars_vertex:av,morphtarget_vertex:lv,normal_fragment_begin:cv,normal_fragment_maps:uv,normal_pars_fragment:hv,normal_pars_vertex:fv,normal_vertex:dv,normalmap_pars_fragment:pv,clearcoat_normal_fragment_begin:mv,clearcoat_normal_fragment_maps:gv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:xv,opaque_fragment:yv,packing:_v,premultiplied_alpha_fragment:Mv,project_vertex:Sv,dithering_fragment:bv,dithering_pars_fragment:wv,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:Tv,shadowmap_pars_fragment:Av,shadowmap_pars_vertex:Rv,shadowmap_vertex:Cv,shadowmask_pars_fragment:Pv,skinbase_vertex:Lv,skinning_pars_vertex:Dv,skinning_vertex:Iv,skinnormal_vertex:Uv,specularmap_fragment:Nv,specularmap_pars_fragment:Fv,tonemapping_fragment:zv,tonemapping_pars_fragment:Ov,transmission_fragment:kv,transmission_pars_fragment:Bv,uv_pars_fragment:Vv,uv_pars_vertex:Hv,uv_vertex:Gv,worldpos_vertex:Wv,background_vert:Xv,background_frag:qv,backgroundCube_vert:jv,backgroundCube_frag:Yv,cube_vert:Zv,cube_frag:Jv,depth_vert:Kv,depth_frag:$v,distanceRGBA_vert:Qv,distanceRGBA_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:rx,meshbasic_vert:sx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:ux,meshnormal_vert:hx,meshnormal_frag:fx,meshphong_vert:dx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:vx,meshtoon_frag:xx,points_vert:yx,points_frag:_x,shadow_vert:Mx,shadow_frag:Sx,sprite_vert:bx,sprite_frag:wx},Ue={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},vi={basic:{uniforms:Un([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Un([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new it(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Un([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Un([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Un([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new it(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Un([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Un([Ue.points,Ue.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Un([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Un([Ue.common,Ue.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Un([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Un([Ue.sprite,Ue.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Un([Ue.common,Ue.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Un([Ue.lights,Ue.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};vi.physical={uniforms:Un([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const sl={r:0,b:0,g:0},Kr=new wn,Ex=new It;function Tx(n,e,t,i,r,s,o){const a=new it(0);let l=s===!0?0:1,c,u,h=null,g=0,f=null;function y(v){let m=v.isScene===!0?v.background:null;return m&&m.isTexture&&(m=(v.backgroundBlurriness>0?t:e).get(m)),m}function S(v){let m=!1;const M=y(v);M===null?p(a,l):M&&M.isColor&&(p(M,1),m=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(v,m){const M=y(m);M&&(M.isCubeTexture||M.mapping===pa)?(u===void 0&&(u=new Mt(new Jt(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:ro(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Kr.copy(m.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(Kr)),u.material.toneMapped=Pt.getTransfer(M.colorSpace)!==kt,(h!==M||g!==M.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,g=M.version,f=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Mt(new an(2,2),new En({name:"BackgroundMaterial",uniforms:ro(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(M.colorSpace)!==kt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||g!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,g=M.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,m){v.getRGB(sl,Yp(n)),i.buffers.color.setClear(sl.r,sl.g,sl.b,m,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,m=1){a.set(v),l=m,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:S,addToRenderList:d,dispose:x}}function Ax(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=g(null);let s=r,o=!1;function a(b,w,R,D,F){let L=!1;const O=h(D,R,w);s!==O&&(s=O,c(s.object)),L=f(b,D,R,F),L&&y(b,D,R,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,m(b,w,R,D),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,w,R){const D=R.wireframe===!0;let F=i[b.id];F===void 0&&(F={},i[b.id]=F);let L=F[w.id];L===void 0&&(L={},F[w.id]=L);let O=L[D];return O===void 0&&(O=g(l()),L[D]=O),O}function g(b){const w=[],R=[],D=[];for(let F=0;F<t;F++)w[F]=0,R[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:R,attributeDivisors:D,object:b,attributes:{},index:null}}function f(b,w,R,D){const F=s.attributes,L=w.attributes;let O=0;const X=R.getAttributes();for(const k in X)if(X[k].location>=0){const le=F[k];let q=L[k];if(q===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),le===void 0||le.attribute!==q||q&&le.data!==q.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function y(b,w,R,D){const F={},L=w.attributes;let O=0;const X=R.getAttributes();for(const k in X)if(X[k].location>=0){let le=L[k];le===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(le=b.instanceColor));const q={};q.attribute=le,le&&le.data&&(q.data=le.data),F[k]=q,O++}s.attributes=F,s.attributesNum=O,s.index=D}function S(){const b=s.newAttributes;for(let w=0,R=b.length;w<R;w++)b[w]=0}function d(b){p(b,0)}function p(b,w){const R=s.newAttributes,D=s.enabledAttributes,F=s.attributeDivisors;R[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),F[b]!==w&&(n.vertexAttribDivisor(b,w),F[b]=w)}function x(){const b=s.newAttributes,w=s.enabledAttributes;for(let R=0,D=w.length;R<D;R++)w[R]!==b[R]&&(n.disableVertexAttribArray(R),w[R]=0)}function v(b,w,R,D,F,L,O){O===!0?n.vertexAttribIPointer(b,w,R,F,L):n.vertexAttribPointer(b,w,R,D,F,L)}function m(b,w,R,D){S();const F=D.attributes,L=R.getAttributes(),O=w.defaultAttributeValues;for(const X in L){const k=L[X];if(k.location>=0){let te=F[X];if(te===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(te=b.instanceColor)),te!==void 0){const le=te.normalized,q=te.itemSize,Z=e.get(te);if(Z===void 0)continue;const Q=Z.buffer,z=Z.type,se=Z.bytesPerElement,Y=z===n.INT||z===n.UNSIGNED_INT||te.gpuType===Sc;if(te.isInterleavedBufferAttribute){const ee=te.data,ve=ee.stride,de=te.offset;if(ee.isInstancedInterleavedBuffer){for(let Te=0;Te<k.locationSize;Te++)p(k.location+Te,ee.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Te=0;Te<k.locationSize;Te++)d(k.location+Te);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Te=0;Te<k.locationSize;Te++)v(k.location+Te,q/k.locationSize,z,le,ve*se,(de+q/k.locationSize*Te)*se,Y)}else{if(te.isInstancedBufferAttribute){for(let ee=0;ee<k.locationSize;ee++)p(k.location+ee,te.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ee=0;ee<k.locationSize;ee++)d(k.location+ee);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ee=0;ee<k.locationSize;ee++)v(k.location+ee,q/k.locationSize,z,le,q*se,q/k.locationSize*ee*se,Y)}}else if(O!==void 0){const le=O[X];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(k.location,le);break;case 3:n.vertexAttrib3fv(k.location,le);break;case 4:n.vertexAttrib4fv(k.location,le);break;default:n.vertexAttrib1fv(k.location,le)}}}}x()}function M(){C();for(const b in i){const w=i[b];for(const R in w){const D=w[R];for(const F in D)u(D[F].object),delete D[F];delete w[R]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;const w=i[b.id];for(const R in w){const D=w[R];for(const F in D)u(D[F].object),delete D[F];delete w[R]}delete i[b.id]}function T(b){for(const w in i){const R=i[w];if(R[b.id]===void 0)continue;const D=R[b.id];for(const F in D)u(D[F].object),delete D[F];delete R[b.id]}}function C(){_(),o=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:S,enableAttribute:d,disableUnusedAttributes:x}}function Rx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let y=0;y<h;y++)f+=u[y];t.update(f,i,1)}function l(c,u,h,g){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<c.length;y++)o(c[y],u[y],g[y]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,g,0,h);let y=0;for(let S=0;S<h;S++)y+=u[S]*g[S];t.update(y,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Jn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===_s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==wi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==_i&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),m=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=y>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:g,maxTextures:f,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:m,vertexTextures:M,maxSamples:E}}function Px(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Lr,a=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,g){const f=h.length!==0||g||i!==0||r;return r=g,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,g){t=u(h,g,0)},this.setState=function(h,g,f){const y=h.clippingPlanes,S=h.clipIntersection,d=h.clipShadows,p=n.get(h);if(!r||y===null||y.length===0||s&&!d)s?u(null):c();else{const x=s?0:i,v=x*4;let m=p.clippingState||null;l.value=m,m=u(y,g,v,f);for(let M=0;M!==v;++M)m[M]=t[M];p.clippingState=m,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,g,f,y){const S=h!==null?h.length:0;let d=null;if(S!==0){if(d=l.value,y!==!0||d===null){const p=f+S*4,x=g.matrixWorldInverse;a.getNormalMatrix(x),(d===null||d.length<p)&&(d=new Float32Array(p));for(let v=0,m=f;v!==S;++v,m+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(d,m),d[m+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,d}}function Lx(n){let e=new WeakMap;function t(o,a){return a===Cl?o.mapping=hs:a===Pl&&(o.mapping=fs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Cl||a===Pl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Kp(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Zs=4,dd=[.125,.215,.35,.446,.526,.582],rs=20,Lu=new tf,pd=new it;let Du=null,Iu=0,Uu=0,Nu=!1;const is=(1+Math.sqrt(5))/2,qs=1/is,md=[new N(-is,qs,0),new N(is,qs,0),new N(-qs,0,is),new N(qs,0,is),new N(0,is,-qs),new N(0,is,qs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Dx=new N;class uc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Dx}=s;Du=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Du,Iu,Uu),this._renderer.xr.enabled=Nu,e.scissorTest=!1,ol(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Du=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Nu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:_s,format:Jn,colorSpace:ds,depthBuffer:!1},r=gd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gd(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ix(s)),this._blurMaterial=Ux(s,e,t)}return r}_compileMaterial(e){const t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Lu)}_sceneToCubeUV(e,t,i,r,s){const l=new Vn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,g=h.autoClear,f=h.toneMapping;h.getClearColor(pd),h.toneMapping=dr,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const S=new At({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),d=new Mt(new Jt,S);let p=!1;const x=e.background;x?x.isColor&&(S.color.copy(x),e.background=null,p=!0):(S.color.copy(pd),p=!0);for(let v=0;v<6;v++){const m=v%3;m===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[v],s.y,s.z)):m===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[v]));const M=this._cubeSize;ol(r,m*M,v>2?M:0,M,M),h.setRenderTarget(r),p&&h.render(d,l),h.render(e,l)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=f,h.autoClear=g,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===hs||e.mapping===fs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ol(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Lu)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=md[(r-s-1)%md.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Mt(this._lodPlanes[r],c),g=c.uniforms,f=this._sizeLods[i]-1,y=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*rs-1),S=s/y,d=isFinite(s)?1+Math.floor(u*S):rs;d>rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${rs}`);const p=[];let x=0;for(let T=0;T<rs;++T){const C=T/S,_=Math.exp(-C*C/2);p.push(_),T===0?x+=_:T<d&&(x+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;g.envMap.value=e.texture,g.samples.value=d,g.weights.value=p,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);const{_lodMax:v}=this;g.dTheta.value=y,g.mipInt.value=v-i;const m=this._sizeLods[r],M=3*m*(r>v-Zs?r-v+Zs:0),E=4*(this._cubeSize-m);ol(t,M,E,3*m,2*m),l.setRenderTarget(t),l.render(h,Lu)}}function Ix(n){const e=[],t=[],i=[];let r=n;const s=n-Zs+1+dd.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Zs?l=dd[o-n+Zs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,g=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,y=6,S=3,d=2,p=1,x=new Float32Array(S*y*f),v=new Float32Array(d*y*f),m=new Float32Array(p*y*f);for(let E=0;E<f;E++){const T=E%3*2/3-1,C=E>2?0:-1,_=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];x.set(_,S*y*E),v.set(g,d*y*E);const b=[E,E,E,E,E,E];m.set(b,p*y*E)}const M=new Rt;M.setAttribute("position",new Mn(x,S)),M.setAttribute("uv",new Mn(v,d)),M.setAttribute("faceIndex",new Mn(m,p)),e.push(M),r>Zs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function gd(n,e,t){const i=new Vr(n,e,t);return i.texture.mapping=pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ol(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ux(n,e,t){const i=new Float32Array(rs),r=new N(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:nf(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function vd(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nf(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function xd(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function nf(){return`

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
	`}function Nx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Cl||l===Pl,u=l===hs||l===fs;if(c||u){let h=e.get(a);const g=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return t===null&&(t=new uc(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new uc(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Fx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ia("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function zx(n,e,t,i){const r={},s=new WeakMap;function o(h){const g=h.target;g.index!==null&&e.remove(g.index);for(const y in g.attributes)e.remove(g.attributes[y]);g.removeEventListener("dispose",o),delete r[g.id];const f=s.get(g);f&&(e.remove(f),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function a(h,g){return r[g.id]===!0||(g.addEventListener("dispose",o),r[g.id]=!0,t.memory.geometries++),g}function l(h){const g=h.attributes;for(const f in g)e.update(g[f],n.ARRAY_BUFFER)}function c(h){const g=[],f=h.index,y=h.attributes.position;let S=0;if(f!==null){const x=f.array;S=f.version;for(let v=0,m=x.length;v<m;v+=3){const M=x[v+0],E=x[v+1],T=x[v+2];g.push(M,E,E,T,T,M)}}else if(y!==void 0){const x=y.array;S=y.version;for(let v=0,m=x.length/3-1;v<m;v+=3){const M=v+0,E=v+1,T=v+2;g.push(M,E,E,T,T,M)}}else return;const d=new(Vp(g)?kh:Oh)(g,1);d.version=S;const p=s.get(h);p&&e.remove(p),s.set(h,d)}function u(h){const g=s.get(h);if(g){const f=h.index;f!==null&&g.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Ox(n,e,t){let i;function r(g){i=g}let s,o;function a(g){s=g.type,o=g.bytesPerElement}function l(g,f){n.drawElements(i,f,s,g*o),t.update(f,i,1)}function c(g,f,y){y!==0&&(n.drawElementsInstanced(i,f,s,g*o,y),t.update(f,i,y))}function u(g,f,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,g,0,y);let d=0;for(let p=0;p<y;p++)d+=f[p];t.update(d,i,1)}function h(g,f,y,S){if(y===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<g.length;p++)c(g[p]/o,f[p],S[p]);else{d.multiDrawElementsInstancedWEBGL(i,f,0,s,g,0,S,0,y);let p=0;for(let x=0;x<y;x++)p+=f[x]*S[x];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function kx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Bx(n,e,t){const i=new WeakMap,r=new zt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let g=i.get(a);if(g===void 0||g.count!==h){let b=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var f=b;g!==void 0&&g.texture.dispose();const y=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let m=0;y===!0&&(m=1),S===!0&&(m=2),d===!0&&(m=3);let M=a.attributes.position.count*m,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const T=new Float32Array(M*E*4*h),C=new Fh(T,M,E,h);C.type=_i,C.needsUpdate=!0;const _=m*4;for(let w=0;w<h;w++){const R=p[w],D=x[w],F=v[w],L=M*E*4*w;for(let O=0;O<R.count;O++){const X=O*_;y===!0&&(r.fromBufferAttribute(R,O),T[L+X+0]=r.x,T[L+X+1]=r.y,T[L+X+2]=r.z,T[L+X+3]=0),S===!0&&(r.fromBufferAttribute(D,O),T[L+X+4]=r.x,T[L+X+5]=r.y,T[L+X+6]=r.z,T[L+X+7]=0),d===!0&&(r.fromBufferAttribute(F,O),T[L+X+8]=r.x,T[L+X+9]=r.y,T[L+X+10]=r.z,T[L+X+11]=F.itemSize===4?r.w:1)}}g={count:h,texture:C,size:new Ee(M,E)},i.set(a,g),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let y=0;for(let d=0;d<c.length;d++)y+=c[d];const S=a.morphTargetsRelative?1:1-y;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:s}}function Vx(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const g=l.skeleton;r.get(g)!==c&&(g.update(),r.set(g,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const ym=new mn,yd=new Wh(1,1),_m=new Fh,Mm=new Xp,Sm=new Vh,_d=[],Md=[],Sd=new Float32Array(16),bd=new Float32Array(9),wd=new Float32Array(4);function go(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=_d[r];if(s===void 0&&(s=new Float32Array(r),_d[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kc(n,e){let t=Md[e];t===void 0&&(t=new Int32Array(e),Md[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Hx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),vn(t,e)}}function Wx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),vn(t,e)}}function Xx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),vn(t,e)}}function qx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;wd.set(i),n.uniformMatrix2fv(this.addr,!1,wd),vn(t,i)}}function jx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;bd.set(i),n.uniformMatrix3fv(this.addr,!1,bd),vn(t,i)}}function Yx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,i))return;Sd.set(i),n.uniformMatrix4fv(this.addr,!1,Sd),vn(t,i)}}function Zx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),vn(t,e)}}function Kx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),vn(t,e)}}function $x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),vn(t,e)}}function Qx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function e2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),vn(t,e)}}function t2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),vn(t,e)}}function n2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),vn(t,e)}}function i2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(yd.compareFunction=Uh,s=yd):s=ym,t.setTexture2D(e||s,r)}function r2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Mm,r)}function s2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Sm,r)}function o2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_m,r)}function a2(n){switch(n){case 5126:return Hx;case 35664:return Gx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return jx;case 35676:return Yx;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return Kx;case 35669:case 35673:return $x;case 5125:return Qx;case 36294:return e2;case 36295:return t2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return o2}}function l2(n,e){n.uniform1fv(this.addr,e)}function c2(n,e){const t=go(e,this.size,2);n.uniform2fv(this.addr,t)}function u2(n,e){const t=go(e,this.size,3);n.uniform3fv(this.addr,t)}function h2(n,e){const t=go(e,this.size,4);n.uniform4fv(this.addr,t)}function f2(n,e){const t=go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function d2(n,e){const t=go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function p2(n,e){const t=go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function m2(n,e){n.uniform1iv(this.addr,e)}function g2(n,e){n.uniform2iv(this.addr,e)}function v2(n,e){n.uniform3iv(this.addr,e)}function x2(n,e){n.uniform4iv(this.addr,e)}function y2(n,e){n.uniform1uiv(this.addr,e)}function _2(n,e){n.uniform2uiv(this.addr,e)}function M2(n,e){n.uniform3uiv(this.addr,e)}function S2(n,e){n.uniform4uiv(this.addr,e)}function b2(n,e,t){const i=this.cache,r=e.length,s=kc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||ym,s[o])}function w2(n,e,t){const i=this.cache,r=e.length,s=kc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Mm,s[o])}function E2(n,e,t){const i=this.cache,r=e.length,s=kc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Sm,s[o])}function T2(n,e,t){const i=this.cache,r=e.length,s=kc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_m,s[o])}function A2(n){switch(n){case 5126:return l2;case 35664:return c2;case 35665:return u2;case 35666:return h2;case 35674:return f2;case 35675:return d2;case 35676:return p2;case 5124:case 35670:return m2;case 35667:case 35671:return g2;case 35668:case 35672:return v2;case 35669:case 35673:return x2;case 5125:return y2;case 36294:return _2;case 36295:return M2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return w2;case 35680:case 36300:case 36308:case 36293:return E2;case 36289:case 36303:case 36311:case 36292:return T2}}class R2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=a2(t.type)}}class C2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A2(t.type)}}class P2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Fu=/(\w+)(\])?(\[|\.)?/g;function Ed(n,e){n.seq.push(e),n.map[e.id]=e}function L2(n,e,t){const i=n.name,r=i.length;for(Fu.lastIndex=0;;){const s=Fu.exec(i),o=Fu.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ed(t,c===void 0?new R2(a,n,e):new C2(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new P2(a),Ed(t,h)),t=h}}}class ml{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);L2(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Td(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const D2=37297;let I2=0;function U2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ad=new yt;function N2(n){Pt._getMatrix(Ad,Pt.workingColorSpace,n);const e=`mat3( ${Ad.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(n)){case Qo:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+U2(n.getShaderSource(e),a)}else return s}function F2(n,e){const t=N2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function z2(n,e){let t;switch(e){case bp:t="Linear";break;case wp:t="Reinhard";break;case Ep:t="Cineon";break;case Tp:t="ACESFilmic";break;case Rp:t="AgX";break;case Cp:t="Neutral";break;case Ap:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const al=new N;function O2(){Pt.getLuminanceCoefficients(al);const n=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function B2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function V2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Fo(n){return n!==""}function Cd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(n){return n.replace(H2,W2)}const G2=new Map;function W2(n,e){let t=_t[e];if(t===void 0){const i=G2.get(e);if(i!==void 0)t=_t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ch(t)}const X2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(n){return n.replace(X2,q2)}function q2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Dd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function j2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===rp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function Y2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case hs:case fs:e="ENVMAP_TYPE_CUBE";break;case pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z2(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fs&&(e="ENVMAP_MODE_REFRACTION"),e}function J2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eh:e="ENVMAP_BLENDING_MULTIPLY";break;case Mp:e="ENVMAP_BLENDING_MIX";break;case Sp:e="ENVMAP_BLENDING_ADD";break}return e}function K2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $2(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=j2(t),c=Y2(t),u=Z2(t),h=J2(t),g=K2(t),f=k2(t),y=B2(s),S=r.createProgram();let d,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Fo).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Fo).join(`
`),p.length>0&&(p+=`
`)):(d=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),p=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?_t.tonemapping_pars_fragment:"",t.toneMapping!==dr?z2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,F2("linearToOutputTexel",t.outputColorSpace),O2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),o=ch(o),o=Cd(o,t),o=Pd(o,t),a=ch(a),a=Cd(a,t),a=Pd(a,t),o=Ld(o),a=Ld(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+d+o,m=x+p+a,M=Td(r,r.VERTEX_SHADER,v),E=Td(r,r.FRAGMENT_SHADER,m);r.attachShader(S,M),r.attachShader(S,E),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function T(w){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(S)||"",D=r.getShaderInfoLog(M)||"",F=r.getShaderInfoLog(E)||"",L=R.trim(),O=D.trim(),X=F.trim();let k=!0,te=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,S,M,E);else{const le=Rd(r,M,"vertex"),q=Rd(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+le+`
`+q)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(O===""||X==="")&&(te=!1);te&&(w.diagnostics={runnable:k,programLog:L,vertexShader:{log:O,prefix:d},fragmentShader:{log:X,prefix:p}})}r.deleteShader(M),r.deleteShader(E),C=new ml(r,S),_=V2(r,S)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(S,D2)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I2++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=M,this.fragmentShader=E,this}let Q2=0;class ey{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ty(e),t.set(e,i)),i}}class ty{constructor(e){this.id=Q2++,this.code=e,this.usedTimes=0}}function ny(n,e,t,i,r,s,o){const a=new zh,l=new ey,c=new Set,u=[],h=r.logarithmicDepthBuffer,g=r.vertexTextures;let f=r.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(_){return c.add(_),_===0?"uv":`uv${_}`}function d(_,b,w,R,D){const F=R.fog,L=D.geometry,O=_.isMeshStandardMaterial?R.environment:null,X=(_.isMeshStandardMaterial?t:e).get(_.envMap||O),k=X&&X.mapping===pa?X.image.height:null,te=y[_.type];_.precision!==null&&(f=r.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const le=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=le!==void 0?le.length:0;let Z=0;L.morphAttributes.position!==void 0&&(Z=1),L.morphAttributes.normal!==void 0&&(Z=2),L.morphAttributes.color!==void 0&&(Z=3);let Q,z,se,Y;if(te){const Ct=vi[te];Q=Ct.vertexShader,z=Ct.fragmentShader}else Q=_.vertexShader,z=_.fragmentShader,l.update(_),se=l.getVertexShaderID(_),Y=l.getFragmentShaderID(_);const ee=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),de=D.isInstancedMesh===!0,Te=D.isBatchedMesh===!0,He=!!_.map,je=!!_.matcap,U=!!X,Qe=!!_.aoMap,Pe=!!_.lightMap,ze=!!_.bumpMap,V=!!_.normalMap,xe=!!_.displacementMap,ae=!!_.emissiveMap,be=!!_.metalnessMap,Ke=!!_.roughnessMap,mt=_.anisotropy>0,I=_.clearcoat>0,A=_.dispersion>0,j=_.iridescence>0,ne=_.sheen>0,pe=_.transmission>0,ie=mt&&!!_.anisotropyMap,Ye=I&&!!_.clearcoatMap,Ae=I&&!!_.clearcoatNormalMap,qe=I&&!!_.clearcoatRoughnessMap,Ge=j&&!!_.iridescenceMap,Se=j&&!!_.iridescenceThicknessMap,Ne=ne&&!!_.sheenColorMap,rt=ne&&!!_.sheenRoughnessMap,We=!!_.specularMap,Le=!!_.specularColorMap,et=!!_.specularIntensityMap,B=pe&&!!_.transmissionMap,Me=pe&&!!_.thicknessMap,Re=!!_.gradientMap,ke=!!_.alphaMap,ge=_.alphaTest>0,oe=!!_.alphaHash,De=!!_.extensions;let st=dr;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(st=n.toneMapping);const Ot={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:Q,fragmentShader:z,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Te,batchingColor:Te&&D._colorsTexture!==null,instancing:de,instancingColor:de&&D.instanceColor!==null,instancingMorph:de&&D.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ds,alphaToCoverage:!!_.alphaToCoverage,map:He,matcap:je,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:k,aoMap:Qe,lightMap:Pe,bumpMap:ze,normalMap:V,displacementMap:g&&xe,emissiveMap:ae,normalMapObjectSpace:V&&_.normalMapType===Ip,normalMapTangentSpace:V&&_.normalMapType===Rc,metalnessMap:be,roughnessMap:Ke,anisotropy:mt,anisotropyMap:ie,clearcoat:I,clearcoatMap:Ye,clearcoatNormalMap:Ae,clearcoatRoughnessMap:qe,dispersion:A,iridescence:j,iridescenceMap:Ge,iridescenceThicknessMap:Se,sheen:ne,sheenColorMap:Ne,sheenRoughnessMap:rt,specularMap:We,specularColorMap:Le,specularIntensityMap:et,transmission:pe,transmissionMap:B,thicknessMap:Me,gradientMap:Re,opaque:_.transparent===!1&&_.blending===ls&&_.alphaToCoverage===!1,alphaMap:ke,alphaTest:ge,alphaHash:oe,combine:_.combine,mapUv:He&&S(_.map.channel),aoMapUv:Qe&&S(_.aoMap.channel),lightMapUv:Pe&&S(_.lightMap.channel),bumpMapUv:ze&&S(_.bumpMap.channel),normalMapUv:V&&S(_.normalMap.channel),displacementMapUv:xe&&S(_.displacementMap.channel),emissiveMapUv:ae&&S(_.emissiveMap.channel),metalnessMapUv:be&&S(_.metalnessMap.channel),roughnessMapUv:Ke&&S(_.roughnessMap.channel),anisotropyMapUv:ie&&S(_.anisotropyMap.channel),clearcoatMapUv:Ye&&S(_.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&S(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&S(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&S(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&S(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&S(_.sheenColorMap.channel),sheenRoughnessMapUv:rt&&S(_.sheenRoughnessMap.channel),specularMapUv:We&&S(_.specularMap.channel),specularColorMapUv:Le&&S(_.specularColorMap.channel),specularIntensityMapUv:et&&S(_.specularIntensityMap.channel),transmissionMapUv:B&&S(_.transmissionMap.channel),thicknessMapUv:Me&&S(_.thicknessMap.channel),alphaMapUv:ke&&S(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(V||mt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(He||ke),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:D.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Z,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:He&&_.map.isVideoTexture===!0&&Pt.getTransfer(_.map.colorSpace)===kt,decodeVideoTextureEmissive:ae&&_.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(_.emissiveMap.colorSpace)===kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$t,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:De&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&_.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function p(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const w in _.defines)b.push(w),b.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(x(b,_),v(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function x(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function v(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function m(_){const b=y[_.type];let w;if(b){const R=vi[b];w=Zp.clone(R.uniforms)}else w=_.uniforms;return w}function M(_,b){let w;for(let R=0,D=u.length;R<D;R++){const F=u[R];if(F.cacheKey===b){w=F,++w.usedTimes;break}}return w===void 0&&(w=new $2(n,b,_,s),u.push(w)),w}function E(_){if(--_.usedTimes===0){const b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),_.destroy()}}function T(_){l.remove(_)}function C(){l.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:m,acquireProgram:M,releaseProgram:E,releaseShaderCache:T,programs:u,dispose:C}}function iy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ry(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Id(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ud(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,g,f,y,S,d){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:g,material:f,groupOrder:y,renderOrder:h.renderOrder,z:S,group:d},n[e]=p):(p.id=h.id,p.object=h,p.geometry=g,p.material=f,p.groupOrder=y,p.renderOrder=h.renderOrder,p.z=S,p.group=d),e++,p}function a(h,g,f,y,S,d){const p=o(h,g,f,y,S,d);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(h,g,f,y,S,d){const p=o(h,g,f,y,S,d);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,g){t.length>1&&t.sort(h||ry),i.length>1&&i.sort(g||Id),r.length>1&&r.sort(g||Id)}function u(){for(let h=e,g=n.length;h<g;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function sy(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Ud,n.set(i,[o])):r>=s.length?(o=new Ud,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function oy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new it};break;case"SpotLight":t={position:new N,direction:new N,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function ay(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ly=0;function cy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function uy(n){const e=new oy,t=ay(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const r=new N,s=new It,o=new It;function a(c){let u=0,h=0,g=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,y=0,S=0,d=0,p=0,x=0,v=0,m=0,M=0,E=0,T=0;c.sort(cy);for(let _=0,b=c.length;_<b;_++){const w=c[_],R=w.color,D=w.intensity,F=w.distance,L=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=R.r*D,h+=R.g*D,g+=R.b*D;else if(w.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(w.sh.coefficients[O],D);T++}else if(w.isDirectionalLight){const O=e.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const X=w.shadow,k=t.get(w);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=w.shadow.matrix,x++}i.directional[f]=O,f++}else if(w.isSpotLight){const O=e.get(w);O.position.setFromMatrixPosition(w.matrixWorld),O.color.copy(R).multiplyScalar(D),O.distance=F,O.coneCos=Math.cos(w.angle),O.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),O.decay=w.decay,i.spot[S]=O;const X=w.shadow;if(w.map&&(i.spotLightMap[M]=w.map,M++,X.updateMatrices(w),w.castShadow&&E++),i.spotLightMatrix[S]=X.matrix,w.castShadow){const k=t.get(w);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,i.spotShadow[S]=k,i.spotShadowMap[S]=L,m++}S++}else if(w.isRectAreaLight){const O=e.get(w);O.color.copy(R).multiplyScalar(D),O.halfWidth.set(w.width*.5,0,0),O.halfHeight.set(0,w.height*.5,0),i.rectArea[d]=O,d++}else if(w.isPointLight){const O=e.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),O.distance=w.distance,O.decay=w.decay,w.castShadow){const X=w.shadow,k=t.get(w);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,i.pointShadow[y]=k,i.pointShadowMap[y]=L,i.pointShadowMatrix[y]=w.shadow.matrix,v++}i.point[y]=O,y++}else if(w.isHemisphereLight){const O=e.get(w);O.skyColor.copy(w.color).multiplyScalar(D),O.groundColor.copy(w.groundColor).multiplyScalar(D),i.hemi[p]=O,p++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=g;const C=i.hash;(C.directionalLength!==f||C.pointLength!==y||C.spotLength!==S||C.rectAreaLength!==d||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==v||C.numSpotShadows!==m||C.numSpotMaps!==M||C.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=S,i.rectArea.length=d,i.point.length=y,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=m,i.spotShadowMap.length=m,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=m+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,C.directionalLength=f,C.pointLength=y,C.spotLength=S,C.rectAreaLength=d,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=v,C.numSpotShadows=m,C.numSpotMaps=M,C.numLightProbes=T,i.version=ly++)}function l(c,u){let h=0,g=0,f=0,y=0,S=0;const d=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const v=c[p];if(v.isDirectionalLight){const m=i.directional[h];m.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(d),h++}else if(v.isSpotLight){const m=i.spot[f];m.position.setFromMatrixPosition(v.matrixWorld),m.position.applyMatrix4(d),m.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(d),f++}else if(v.isRectAreaLight){const m=i.rectArea[y];m.position.setFromMatrixPosition(v.matrixWorld),m.position.applyMatrix4(d),o.identity(),s.copy(v.matrixWorld),s.premultiply(d),o.extractRotation(s),m.halfWidth.set(v.width*.5,0,0),m.halfHeight.set(0,v.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){const m=i.point[g];m.position.setFromMatrixPosition(v.matrixWorld),m.position.applyMatrix4(d),g++}else if(v.isHemisphereLight){const m=i.hemi[S];m.direction.setFromMatrixPosition(v.matrixWorld),m.direction.transformDirection(d),S++}}}return{setup:a,setupView:l,state:i}}function Nd(n){const e=new uy(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function hy(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Nd(n),e.set(r,[a])):s>=o.length?(a=new Nd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
}`;function py(n,e,t){let i=new Dc;const r=new Ee,s=new Ee,o=new zt,a=new cm({depthPacking:Dp}),l=new um,c={},u=t.maxTextureSize,h={[vr]:en,[en]:vr,[$t]:$t},g=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:fy,fragmentShader:dy}),f=g.clone();f.defines.HORIZONTAL_PASS=1;const y=new Rt;y.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Mt(y,g),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let p=this.type;this.render=function(E,T,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;const _=n.getRenderTarget(),b=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Wi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const D=p!==Fi&&this.type===Fi,F=p===Fi&&this.type!==Fi;for(let L=0,O=E.length;L<O;L++){const X=E[L],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const te=k.getFrameExtents();if(r.multiply(te),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,k.mapSize.y=s.y)),k.map===null||D===!0||F===!0){const q=this.type!==Fi?{minFilter:Gn,magFilter:Gn}:{};k.map!==null&&k.map.dispose(),k.map=new Vr(r.x,r.y,q),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const le=k.getViewportCount();for(let q=0;q<le;q++){const Z=k.getViewport(q);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),R.viewport(o),k.updateMatrices(X,q),i=k.getFrustum(),m(T,C,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===Fi&&x(k,C),k.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(_,b,w)};function x(E,T){const C=e.update(S);g.defines.VSM_SAMPLES!==E.blurSamples&&(g.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,g.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Vr(r.x,r.y)),g.uniforms.shadow_pass.value=E.map.texture,g.uniforms.resolution.value=E.mapSize,g.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,C,g,S,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,C,f,S,null)}function v(E,T,C,_){let b=null;const w=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)b=w;else if(b=C.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const R=b.uuid,D=T.uuid;let F=c[R];F===void 0&&(F={},c[R]=F);let L=F[D];L===void 0&&(L=b.clone(),F[D]=L,T.addEventListener("dispose",M)),b=L}if(b.visible=T.visible,b.wireframe=T.wireframe,_===Fi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:h[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const R=n.properties.get(b);R.light=C}return b}function m(E,T,C,_,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Fi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const D=e.update(E),F=E.material;if(Array.isArray(F)){const L=D.groups;for(let O=0,X=L.length;O<X;O++){const k=L[O],te=F[k.materialIndex];if(te&&te.visible){const le=v(E,te,_,b);E.onBeforeShadow(n,E,T,C,D,le,k),n.renderBufferDirect(C,null,D,le,E,k),E.onAfterShadow(n,E,T,C,D,le,k)}}}else if(F.visible){const L=v(E,F,_,b);E.onBeforeShadow(n,E,T,C,D,L,null),n.renderBufferDirect(C,null,D,L,E,null),E.onAfterShadow(n,E,T,C,D,L,null)}}const R=E.children;for(let D=0,F=R.length;D<F;D++)m(R[D],T,C,_,b)}function M(E){E.target.removeEventListener("dispose",M);for(const C in c){const _=c[C],b=E.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}const my={[bl]:Ko,[wl]:Al,[El]:Rl,[kr]:Tl,[Ko]:bl,[Al]:wl,[Rl]:El,[Tl]:kr};function gy(n,e){function t(){let B=!1;const Me=new zt;let Re=null;const ke=new zt(0,0,0,0);return{setMask:function(ge){Re!==ge&&!B&&(n.colorMask(ge,ge,ge,ge),Re=ge)},setLocked:function(ge){B=ge},setClear:function(ge,oe,De,st,Ot){Ot===!0&&(ge*=st,oe*=st,De*=st),Me.set(ge,oe,De,st),ke.equals(Me)===!1&&(n.clearColor(ge,oe,De,st),ke.copy(Me))},reset:function(){B=!1,Re=null,ke.set(-1,0,0,0)}}}function i(){let B=!1,Me=!1,Re=null,ke=null,ge=null;return{setReversed:function(oe){if(Me!==oe){const De=e.get("EXT_clip_control");oe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Me=oe;const st=ge;ge=null,this.setClear(st)}},getReversed:function(){return Me},setTest:function(oe){oe?ee(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(oe){Re!==oe&&!B&&(n.depthMask(oe),Re=oe)},setFunc:function(oe){if(Me&&(oe=my[oe]),ke!==oe){switch(oe){case bl:n.depthFunc(n.NEVER);break;case Ko:n.depthFunc(n.ALWAYS);break;case wl:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case El:n.depthFunc(n.EQUAL);break;case Tl:n.depthFunc(n.GEQUAL);break;case Al:n.depthFunc(n.GREATER);break;case Rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ke=oe}},setLocked:function(oe){B=oe},setClear:function(oe){ge!==oe&&(Me&&(oe=1-oe),n.clearDepth(oe),ge=oe)},reset:function(){B=!1,Re=null,ke=null,ge=null,Me=!1}}}function r(){let B=!1,Me=null,Re=null,ke=null,ge=null,oe=null,De=null,st=null,Ot=null;return{setTest:function(Ct){B||(Ct?ee(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(Ct){Me!==Ct&&!B&&(n.stencilMask(Ct),Me=Ct)},setFunc:function(Ct,kn,nn){(Re!==Ct||ke!==kn||ge!==nn)&&(n.stencilFunc(Ct,kn,nn),Re=Ct,ke=kn,ge=nn)},setOp:function(Ct,kn,nn){(oe!==Ct||De!==kn||st!==nn)&&(n.stencilOp(Ct,kn,nn),oe=Ct,De=kn,st=nn)},setLocked:function(Ct){B=Ct},setClear:function(Ct){Ot!==Ct&&(n.clearStencil(Ct),Ot=Ct)},reset:function(){B=!1,Me=null,Re=null,ke=null,ge=null,oe=null,De=null,st=null,Ot=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},h={},g=new WeakMap,f=[],y=null,S=!1,d=null,p=null,x=null,v=null,m=null,M=null,E=null,T=new it(0,0,0),C=0,_=!1,b=null,w=null,R=null,D=null,F=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,X=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=X>=2);let te=null,le={};const q=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),Q=new zt().fromArray(q),z=new zt().fromArray(Z);function se(B,Me,Re,ke){const ge=new Uint8Array(4),oe=n.createTexture();n.bindTexture(B,oe),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<Re;De++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,ke,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(Me+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return oe}const Y={};Y[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(kr),ze(!1),V(Qu),ee(n.CULL_FACE),Qe(Wi);function ee(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function ve(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function de(B,Me){return h[B]!==Me?(n.bindFramebuffer(B,Me),h[B]=Me,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Me),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function Te(B,Me){let Re=f,ke=!1;if(B){Re=g.get(Me),Re===void 0&&(Re=[],g.set(Me,Re));const ge=B.textures;if(Re.length!==ge.length||Re[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,De=ge.length;oe<De;oe++)Re[oe]=n.COLOR_ATTACHMENT0+oe;Re.length=ge.length,ke=!0}}else Re[0]!==n.BACK&&(Re[0]=n.BACK,ke=!0);ke&&n.drawBuffers(Re)}function He(B){return y!==B?(n.useProgram(B),y=B,!0):!1}const je={[Dr]:n.FUNC_ADD,[sp]:n.FUNC_SUBTRACT,[op]:n.FUNC_REVERSE_SUBTRACT};je[ap]=n.MIN,je[lp]=n.MAX;const U={[cp]:n.ZERO,[wh]:n.ONE,[up]:n.SRC_COLOR,[Sl]:n.SRC_ALPHA,[gp]:n.SRC_ALPHA_SATURATE,[pp]:n.DST_COLOR,[fp]:n.DST_ALPHA,[hp]:n.ONE_MINUS_SRC_COLOR,[Jo]:n.ONE_MINUS_SRC_ALPHA,[mp]:n.ONE_MINUS_DST_COLOR,[dp]:n.ONE_MINUS_DST_ALPHA,[vp]:n.CONSTANT_COLOR,[xp]:n.ONE_MINUS_CONSTANT_COLOR,[yp]:n.CONSTANT_ALPHA,[_p]:n.ONE_MINUS_CONSTANT_ALPHA};function Qe(B,Me,Re,ke,ge,oe,De,st,Ot,Ct){if(B===Wi){S===!0&&(ve(n.BLEND),S=!1);return}if(S===!1&&(ee(n.BLEND),S=!0),B!==bh){if(B!==d||Ct!==_){if((p!==Dr||m!==Dr)&&(n.blendEquation(n.FUNC_ADD),p=Dr,m=Dr),Ct)switch(B){case ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFunc(n.ONE,n.ONE);break;case eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case eh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,v=null,M=null,E=null,T.set(0,0,0),C=0,d=B,_=Ct}return}ge=ge||Me,oe=oe||Re,De=De||ke,(Me!==p||ge!==m)&&(n.blendEquationSeparate(je[Me],je[ge]),p=Me,m=ge),(Re!==x||ke!==v||oe!==M||De!==E)&&(n.blendFuncSeparate(U[Re],U[ke],U[oe],U[De]),x=Re,v=ke,M=oe,E=De),(st.equals(T)===!1||Ot!==C)&&(n.blendColor(st.r,st.g,st.b,Ot),T.copy(st),C=Ot),d=B,_=!1}function Pe(B,Me){B.side===$t?ve(n.CULL_FACE):ee(n.CULL_FACE);let Re=B.side===en;Me&&(Re=!Re),ze(Re),B.blending===ls&&B.transparent===!1?Qe(Wi):Qe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);const ke=B.stencilWrite;a.setTest(ke),ke&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ae(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(B){b!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),b=B)}function V(B){B!==np?(ee(n.CULL_FACE),B!==w&&(B===Qu?n.cullFace(n.BACK):B===ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),w=B}function xe(B){B!==R&&(O&&n.lineWidth(B),R=B)}function ae(B,Me,Re){B?(ee(n.POLYGON_OFFSET_FILL),(D!==Me||F!==Re)&&(n.polygonOffset(Me,Re),D=Me,F=Re)):ve(n.POLYGON_OFFSET_FILL)}function be(B){B?ee(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Ke(B){B===void 0&&(B=n.TEXTURE0+L-1),te!==B&&(n.activeTexture(B),te=B)}function mt(B,Me,Re){Re===void 0&&(te===null?Re=n.TEXTURE0+L-1:Re=te);let ke=le[Re];ke===void 0&&(ke={type:void 0,texture:void 0},le[Re]=ke),(ke.type!==B||ke.texture!==Me)&&(te!==Re&&(n.activeTexture(Re),te=Re),n.bindTexture(B,Me||Y[B]),ke.type=B,ke.texture=Me)}function I(){const B=le[te];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qe(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ge(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(B){Q.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Q.copy(B))}function rt(B){z.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),z.copy(B))}function We(B,Me){let Re=c.get(Me);Re===void 0&&(Re=new WeakMap,c.set(Me,Re));let ke=Re.get(B);ke===void 0&&(ke=n.getUniformBlockIndex(Me,B.name),Re.set(B,ke))}function Le(B,Me){const ke=c.get(Me).get(B);l.get(Me)!==ke&&(n.uniformBlockBinding(Me,ke,B.__bindingPointIndex),l.set(Me,ke))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},te=null,le={},h={},g=new WeakMap,f=[],y=null,S=!1,d=null,p=null,x=null,v=null,m=null,M=null,E=null,T=new it(0,0,0),C=0,_=!1,b=null,w=null,R=null,D=null,F=null,Q.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:ve,bindFramebuffer:de,drawBuffers:Te,useProgram:He,setBlending:Qe,setMaterial:Pe,setFlipSided:ze,setCullFace:V,setLineWidth:xe,setPolygonOffset:ae,setScissorTest:be,activeTexture:Ke,bindTexture:mt,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:j,texImage2D:Ge,texImage3D:Se,updateUBOMapping:We,uniformBlockBinding:Le,texStorage2D:Ae,texStorage3D:qe,texSubImage2D:ne,texSubImage3D:pe,compressedTexSubImage2D:ie,compressedTexSubImage3D:Ye,scissor:Ne,viewport:rt,reset:et}}function vy(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap;let h;const g=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,A){return f?new OffscreenCanvas(I,A):na("canvas")}function S(I,A,j){let ne=1;const pe=mt(I);if((pe.width>j||pe.height>j)&&(ne=j/Math.max(pe.width,pe.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ie=Math.floor(ne*pe.width),Ye=Math.floor(ne*pe.height);h===void 0&&(h=y(ie,Ye));const Ae=A?y(ie,Ye):h;return Ae.width=ie,Ae.height=Ye,Ae.getContext("2d").drawImage(I,0,0,ie,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ie+"x"+Ye+")."),Ae}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function d(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,A,j,ne,pe=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ie=A;if(A===n.RED&&(j===n.FLOAT&&(ie=n.R32F),j===n.HALF_FLOAT&&(ie=n.R16F),j===n.UNSIGNED_BYTE&&(ie=n.R8)),A===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.R8UI),j===n.UNSIGNED_SHORT&&(ie=n.R16UI),j===n.UNSIGNED_INT&&(ie=n.R32UI),j===n.BYTE&&(ie=n.R8I),j===n.SHORT&&(ie=n.R16I),j===n.INT&&(ie=n.R32I)),A===n.RG&&(j===n.FLOAT&&(ie=n.RG32F),j===n.HALF_FLOAT&&(ie=n.RG16F),j===n.UNSIGNED_BYTE&&(ie=n.RG8)),A===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.RG8UI),j===n.UNSIGNED_SHORT&&(ie=n.RG16UI),j===n.UNSIGNED_INT&&(ie=n.RG32UI),j===n.BYTE&&(ie=n.RG8I),j===n.SHORT&&(ie=n.RG16I),j===n.INT&&(ie=n.RG32I)),A===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),j===n.UNSIGNED_INT&&(ie=n.RGB32UI),j===n.BYTE&&(ie=n.RGB8I),j===n.SHORT&&(ie=n.RGB16I),j===n.INT&&(ie=n.RGB32I)),A===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),j===n.UNSIGNED_INT&&(ie=n.RGBA32UI),j===n.BYTE&&(ie=n.RGBA8I),j===n.SHORT&&(ie=n.RGBA16I),j===n.INT&&(ie=n.RGBA32I)),A===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),A===n.RGBA){const Ye=pe?Qo:Pt.getTransfer(ne);j===n.FLOAT&&(ie=n.RGBA32F),j===n.HALF_FLOAT&&(ie=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ie=Ye===kt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function m(I,A){let j;return I?A===null||A===Br||A===to?j=n.DEPTH24_STENCIL8:A===_i?j=n.DEPTH32F_STENCIL8:A===eo&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Br||A===to?j=n.DEPTH_COMPONENT24:A===_i?j=n.DEPTH_COMPONENT32F:A===eo&&(j=n.DEPTH_COMPONENT16),j}function M(I,A){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gn&&I.minFilter!==Fn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function E(I){const A=I.target;A.removeEventListener("dispose",E),C(A),A.isVideoTexture&&u.delete(A)}function T(I){const A=I.target;A.removeEventListener("dispose",T),b(A)}function C(I){const A=i.get(I);if(A.__webglInit===void 0)return;const j=I.source,ne=g.get(j);if(ne){const pe=ne[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&_(I),Object.keys(ne).length===0&&g.delete(j)}i.remove(I)}function _(I){const A=i.get(I);n.deleteTexture(A.__webglTexture);const j=I.source,ne=g.get(j);delete ne[A.__cacheKey],o.memory.textures--}function b(I){const A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(A.__webglFramebuffer[ne]))for(let pe=0;pe<A.__webglFramebuffer[ne].length;pe++)n.deleteFramebuffer(A.__webglFramebuffer[ne][pe]);else n.deleteFramebuffer(A.__webglFramebuffer[ne]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ne])}else{if(Array.isArray(A.__webglFramebuffer))for(let ne=0;ne<A.__webglFramebuffer.length;ne++)n.deleteFramebuffer(A.__webglFramebuffer[ne]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ne=0;ne<A.__webglColorRenderbuffer.length;ne++)A.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ne]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const j=I.textures;for(let ne=0,pe=j.length;ne<pe;ne++){const ie=i.get(j[ne]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),o.memory.textures--),i.remove(j[ne])}i.remove(I)}let w=0;function R(){w=0}function D(){const I=w;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),w+=1,I}function F(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function L(I,A){const j=i.get(I);if(I.isVideoTexture&&be(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){const ne=I.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(j,I,A);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+A)}function O(I,A){const j=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){Y(j,I,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+A)}function X(I,A){const j=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){Y(j,I,A);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+A)}function k(I,A){const j=i.get(I);if(I.version>0&&j.__version!==I.version){ee(j,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+A)}const te={[Ki]:n.REPEAT,[Ur]:n.CLAMP_TO_EDGE,[$o]:n.MIRRORED_REPEAT},le={[Gn]:n.NEAREST,[Pp]:n.NEAREST_MIPMAP_NEAREST,[Uo]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[fl]:n.LINEAR_MIPMAP_NEAREST,[fr]:n.LINEAR_MIPMAP_LINEAR},q={[Up]:n.NEVER,[Bp]:n.ALWAYS,[Np]:n.LESS,[Uh]:n.LEQUAL,[Fp]:n.EQUAL,[kp]:n.GEQUAL,[zp]:n.GREATER,[Op]:n.NOTEQUAL};function Z(I,A){if(A.type===_i&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Fn||A.magFilter===fl||A.magFilter===Uo||A.magFilter===fr||A.minFilter===Fn||A.minFilter===fl||A.minFilter===Uo||A.minFilter===fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,te[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,te[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,te[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,le[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,le[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,q[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Gn||A.minFilter!==Uo&&A.minFilter!==fr||A.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Q(I,A){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",E));const ne=A.source;let pe=g.get(ne);pe===void 0&&(pe={},g.set(ne,pe));const ie=F(A);if(ie!==I.__cacheKey){pe[ie]===void 0&&(pe[ie]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),pe[ie].usedTimes++;const Ye=pe[I.__cacheKey];Ye!==void 0&&(pe[I.__cacheKey].usedTimes--,Ye.usedTimes===0&&_(A)),I.__cacheKey=ie,I.__webglTexture=pe[ie].texture}return j}function z(I,A,j){return Math.floor(Math.floor(I/j)/A)}function se(I,A,j,ne){const ie=I.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,j,ne,A.data);else{ie.sort((Se,Ne)=>Se.start-Ne.start);let Ye=0;for(let Se=1;Se<ie.length;Se++){const Ne=ie[Ye],rt=ie[Se],We=Ne.start+Ne.count,Le=z(rt.start,A.width,4),et=z(Ne.start,A.width,4);rt.start<=We+1&&Le===et&&z(rt.start+rt.count-1,A.width,4)===Le?Ne.count=Math.max(Ne.count,rt.start+rt.count-Ne.start):(++Ye,ie[Ye]=rt)}ie.length=Ye+1;const Ae=n.getParameter(n.UNPACK_ROW_LENGTH),qe=n.getParameter(n.UNPACK_SKIP_PIXELS),Ge=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Se=0,Ne=ie.length;Se<Ne;Se++){const rt=ie[Se],We=Math.floor(rt.start/4),Le=Math.ceil(rt.count/4),et=We%A.width,B=Math.floor(We/A.width),Me=Le,Re=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,et),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,et,B,Me,Re,j,ne,A.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ge)}}function Y(I,A,j){let ne=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ne=n.TEXTURE_3D);const pe=Q(I,A),ie=A.source;t.bindTexture(ne,I.__webglTexture,n.TEXTURE0+j);const Ye=i.get(ie);if(ie.version!==Ye.__version||pe===!0){t.activeTexture(n.TEXTURE0+j);const Ae=Pt.getPrimaries(Pt.workingColorSpace),qe=A.colorSpace===cr?null:Pt.getPrimaries(A.colorSpace),Ge=A.colorSpace===cr||Ae===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let Se=S(A.image,!1,r.maxTextureSize);Se=Ke(A,Se);const Ne=s.convert(A.format,A.colorSpace),rt=s.convert(A.type);let We=v(A.internalFormat,Ne,rt,A.colorSpace,A.isVideoTexture);Z(ne,A);let Le;const et=A.mipmaps,B=A.isVideoTexture!==!0,Me=Ye.__version===void 0||pe===!0,Re=ie.dataReady,ke=M(A,Se);if(A.isDepthTexture)We=m(A.format===io,A.type),Me&&(B?t.texStorage2D(n.TEXTURE_2D,1,We,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,We,Se.width,Se.height,0,Ne,rt,null));else if(A.isDataTexture)if(et.length>0){B&&Me&&t.texStorage2D(n.TEXTURE_2D,ke,We,et[0].width,et[0].height);for(let ge=0,oe=et.length;ge<oe;ge++)Le=et[ge],B?Re&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Le.width,Le.height,Ne,rt,Le.data):t.texImage2D(n.TEXTURE_2D,ge,We,Le.width,Le.height,0,Ne,rt,Le.data);A.generateMipmaps=!1}else B?(Me&&t.texStorage2D(n.TEXTURE_2D,ke,We,Se.width,Se.height),Re&&se(A,Se,Ne,rt)):t.texImage2D(n.TEXTURE_2D,0,We,Se.width,Se.height,0,Ne,rt,Se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,We,et[0].width,et[0].height,Se.depth);for(let ge=0,oe=et.length;ge<oe;ge++)if(Le=et[ge],A.format!==Jn)if(Ne!==null)if(B){if(Re)if(A.layerUpdates.size>0){const De=fd(Le.width,Le.height,A.format,A.type);for(const st of A.layerUpdates){const Ot=Le.data.subarray(st*De/Le.data.BYTES_PER_ELEMENT,(st+1)*De/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,st,Le.width,Le.height,1,Ne,Ot)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Le.width,Le.height,Se.depth,Ne,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,We,Le.width,Le.height,Se.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Le.width,Le.height,Se.depth,Ne,rt,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,We,Le.width,Le.height,Se.depth,0,Ne,rt,Le.data)}else{B&&Me&&t.texStorage2D(n.TEXTURE_2D,ke,We,et[0].width,et[0].height);for(let ge=0,oe=et.length;ge<oe;ge++)Le=et[ge],A.format!==Jn?Ne!==null?B?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,Le.width,Le.height,Ne,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,We,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Re&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Le.width,Le.height,Ne,rt,Le.data):t.texImage2D(n.TEXTURE_2D,ge,We,Le.width,Le.height,0,Ne,rt,Le.data)}else if(A.isDataArrayTexture)if(B){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,We,Se.width,Se.height,Se.depth),Re)if(A.layerUpdates.size>0){const ge=fd(Se.width,Se.height,A.format,A.type);for(const oe of A.layerUpdates){const De=Se.data.subarray(oe*ge/Se.data.BYTES_PER_ELEMENT,(oe+1)*ge/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,Se.width,Se.height,1,Ne,rt,De)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ne,rt,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,Se.width,Se.height,Se.depth,0,Ne,rt,Se.data);else if(A.isData3DTexture)B?(Me&&t.texStorage3D(n.TEXTURE_3D,ke,We,Se.width,Se.height,Se.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ne,rt,Se.data)):t.texImage3D(n.TEXTURE_3D,0,We,Se.width,Se.height,Se.depth,0,Ne,rt,Se.data);else if(A.isFramebufferTexture){if(Me)if(B)t.texStorage2D(n.TEXTURE_2D,ke,We,Se.width,Se.height);else{let ge=Se.width,oe=Se.height;for(let De=0;De<ke;De++)t.texImage2D(n.TEXTURE_2D,De,We,ge,oe,0,Ne,rt,null),ge>>=1,oe>>=1}}else if(et.length>0){if(B&&Me){const ge=mt(et[0]);t.texStorage2D(n.TEXTURE_2D,ke,We,ge.width,ge.height)}for(let ge=0,oe=et.length;ge<oe;ge++)Le=et[ge],B?Re&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Ne,rt,Le):t.texImage2D(n.TEXTURE_2D,ge,We,Ne,rt,Le);A.generateMipmaps=!1}else if(B){if(Me){const ge=mt(Se);t.texStorage2D(n.TEXTURE_2D,ke,We,ge.width,ge.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,rt,Se)}else t.texImage2D(n.TEXTURE_2D,0,We,Ne,rt,Se);d(A)&&p(ne),Ye.__version=ie.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ee(I,A,j){if(A.image.length!==6)return;const ne=Q(I,A),pe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+j);const ie=i.get(pe);if(pe.version!==ie.__version||ne===!0){t.activeTexture(n.TEXTURE0+j);const Ye=Pt.getPrimaries(Pt.workingColorSpace),Ae=A.colorSpace===cr?null:Pt.getPrimaries(A.colorSpace),qe=A.colorSpace===cr||Ye===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);const Ge=A.isCompressedTexture||A.image[0].isCompressedTexture,Se=A.image[0]&&A.image[0].isDataTexture,Ne=[];for(let oe=0;oe<6;oe++)!Ge&&!Se?Ne[oe]=S(A.image[oe],!0,r.maxCubemapSize):Ne[oe]=Se?A.image[oe].image:A.image[oe],Ne[oe]=Ke(A,Ne[oe]);const rt=Ne[0],We=s.convert(A.format,A.colorSpace),Le=s.convert(A.type),et=v(A.internalFormat,We,Le,A.colorSpace),B=A.isVideoTexture!==!0,Me=ie.__version===void 0||ne===!0,Re=pe.dataReady;let ke=M(A,rt);Z(n.TEXTURE_CUBE_MAP,A);let ge;if(Ge){B&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,et,rt.width,rt.height);for(let oe=0;oe<6;oe++){ge=Ne[oe].mipmaps;for(let De=0;De<ge.length;De++){const st=ge[De];A.format!==Jn?We!==null?B?Re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,st.width,st.height,We,st.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,et,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,st.width,st.height,We,Le,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,et,st.width,st.height,0,We,Le,st.data)}}}else{if(ge=A.mipmaps,B&&Me){ge.length>0&&ke++;const oe=mt(Ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,et,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(Se){B?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ne[oe].width,Ne[oe].height,We,Le,Ne[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,et,Ne[oe].width,Ne[oe].height,0,We,Le,Ne[oe].data);for(let De=0;De<ge.length;De++){const Ot=ge[De].image[oe].image;B?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,Ot.width,Ot.height,We,Le,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,et,Ot.width,Ot.height,0,We,Le,Ot.data)}}else{B?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,We,Le,Ne[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,et,We,Le,Ne[oe]);for(let De=0;De<ge.length;De++){const st=ge[De];B?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,We,Le,st.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,et,We,Le,st.image[oe])}}}d(A)&&p(n.TEXTURE_CUBE_MAP),ie.__version=pe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ve(I,A,j,ne,pe,ie){const Ye=s.convert(j.format,j.colorSpace),Ae=s.convert(j.type),qe=v(j.internalFormat,Ye,Ae,j.colorSpace),Ge=i.get(A),Se=i.get(j);if(Se.__renderTarget=A,!Ge.__hasExternalTextures){const Ne=Math.max(1,A.width>>ie),rt=Math.max(1,A.height>>ie);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,ie,qe,Ne,rt,A.depth,0,Ye,Ae,null):t.texImage2D(pe,ie,qe,Ne,rt,0,Ye,Ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ae(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,pe,Se.__webglTexture,0,xe(A)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,pe,Se.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(I,A,j){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){const ne=A.depthTexture,pe=ne&&ne.isDepthTexture?ne.type:null,ie=m(A.stencilBuffer,pe),Ye=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=xe(A);ae(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,ie,A.width,A.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,ie,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ie,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ye,n.RENDERBUFFER,I)}else{const ne=A.textures;for(let pe=0;pe<ne.length;pe++){const ie=ne[pe],Ye=s.convert(ie.format,ie.colorSpace),Ae=s.convert(ie.type),qe=v(ie.internalFormat,Ye,Ae,ie.colorSpace),Ge=xe(A);j&&ae(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,qe,A.width,A.height):ae(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge,qe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,qe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=i.get(A.depthTexture);ne.__renderTarget=A,(!ne.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);const pe=ne.__webglTexture,ie=xe(A);if(A.depthTexture.format===no)ae(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(A.depthTexture.format===io)ae(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function He(I){const A=i.get(I),j=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const ne=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ne){const pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ne.removeEventListener("dispose",pe)};ne.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=ne}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");const ne=I.texture.mipmaps;ne&&ne.length>0?Te(A.__webglFramebuffer[0],I):Te(A.__webglFramebuffer,I)}else if(j){A.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ne]),A.__webglDepthbuffer[ne]===void 0)A.__webglDepthbuffer[ne]=n.createRenderbuffer(),de(A.__webglDepthbuffer[ne],I,!1);else{const pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=A.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ie)}}else{const ne=I.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),de(A.__webglDepthbuffer,I,!1);else{const pe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(I,A,j){const ne=i.get(I);A!==void 0&&ve(ne.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&He(I)}function U(I){const A=I.texture,j=i.get(I),ne=i.get(A);I.addEventListener("dispose",T);const pe=I.textures,ie=I.isWebGLCubeRenderTarget===!0,Ye=pe.length>1;if(Ye||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=A.version,o.memory.textures++),ie){j.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer[Ae]=[];for(let qe=0;qe<A.mipmaps.length;qe++)j.__webglFramebuffer[Ae][qe]=n.createFramebuffer()}else j.__webglFramebuffer[Ae]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer=[];for(let Ae=0;Ae<A.mipmaps.length;Ae++)j.__webglFramebuffer[Ae]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Ye)for(let Ae=0,qe=pe.length;Ae<qe;Ae++){const Ge=i.get(pe[Ae]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&ae(I)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Ae=0;Ae<pe.length;Ae++){const qe=pe[Ae];j.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[Ae]);const Ge=s.convert(qe.format,qe.colorSpace),Se=s.convert(qe.type),Ne=v(qe.internalFormat,Ge,Se,qe.colorSpace,I.isXRRenderTarget===!0),rt=xe(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,Ne,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,j.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),de(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Z(n.TEXTURE_CUBE_MAP,A);for(let Ae=0;Ae<6;Ae++)if(A.mipmaps&&A.mipmaps.length>0)for(let qe=0;qe<A.mipmaps.length;qe++)ve(j.__webglFramebuffer[Ae][qe],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,qe);else ve(j.__webglFramebuffer[Ae],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);d(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Ae=0,qe=pe.length;Ae<qe;Ae++){const Ge=pe[Ae],Se=i.get(Ge);let Ne=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ne=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ne,Se.__webglTexture),Z(Ne,Ge),ve(j.__webglFramebuffer,I,Ge,n.COLOR_ATTACHMENT0+Ae,Ne,0),d(Ge)&&p(Ne)}t.unbindTexture()}else{let Ae=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ae=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ne.__webglTexture),Z(Ae,A),A.mipmaps&&A.mipmaps.length>0)for(let qe=0;qe<A.mipmaps.length;qe++)ve(j.__webglFramebuffer[qe],I,A,n.COLOR_ATTACHMENT0,Ae,qe);else ve(j.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,Ae,0);d(A)&&p(Ae),t.unbindTexture()}I.depthBuffer&&He(I)}function Qe(I){const A=I.textures;for(let j=0,ne=A.length;j<ne;j++){const pe=A[j];if(d(pe)){const ie=x(I),Ye=i.get(pe).__webglTexture;t.bindTexture(ie,Ye),p(ie),t.unbindTexture()}}}const Pe=[],ze=[];function V(I){if(I.samples>0){if(ae(I)===!1){const A=I.textures,j=I.width,ne=I.height;let pe=n.COLOR_BUFFER_BIT;const ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ye=i.get(I),Ae=A.length>1;if(Ae)for(let Ge=0;Ge<A.length;Ge++)t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer);const qe=I.texture.mipmaps;qe&&qe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Ge=0;Ge<A.length;Ge++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),Ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ge]);const Se=i.get(A[Ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,j,ne,0,0,j,ne,pe,n.NEAREST),l===!0&&(Pe.length=0,ze.length=0,Pe.push(n.COLOR_ATTACHMENT0+Ge),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Pe.push(ie),ze.push(ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ze)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let Ge=0;Ge<A.length;Ge++){t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ge,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ge]);const Se=i.get(A[Ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ge,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function xe(I){return Math.min(r.maxSamples,I.samples)}function ae(I){const A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function be(I){const A=o.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function Ke(I,A){const j=I.colorSpace,ne=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==ds&&j!==cr&&(Pt.getTransfer(j)===kt?(ne!==Jn||pe!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),A}function mt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=L,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=je,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ae}function bm(n,e){function t(i,r=cr){let s;const o=Pt.getTransfer(r);if(i===wi)return n.UNSIGNED_BYTE;if(i===bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ah)return n.BYTE;if(i===Rh)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===Sc)return n.INT;if(i===Br)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===_s)return n.HALF_FLOAT;if(i===Lh)return n.ALPHA;if(i===Dh)return n.RGB;if(i===Jn)return n.RGBA;if(i===no)return n.DEPTH_COMPONENT;if(i===io)return n.DEPTH_STENCIL;if(i===ma)return n.RED;if(i===Ec)return n.RED_INTEGER;if(i===Ih)return n.RG;if(i===Tc)return n.RG_INTEGER;if(i===Ac)return n.RGBA_INTEGER;if(i===Oo||i===ko||i===Bo||i===Vo)if(o===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Dl||i===Il||i===Ul)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Fl||i===zl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nl||i===Fl)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ol||i===kl||i===Bl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===jl||i===Yl||i===Zl||i===Jl||i===Kl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ol)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$l||i===Ql||i===ec)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$l)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ec)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===nc||i===ic||i===rc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===tc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===to?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`;class _y{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Xh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new En({vertexShader:xy,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class My extends Ms{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,g=null,f=null,y=null;const S=typeof XRWebGLBinding<"u",d=new _y,p={},x=t.getContextAttributes();let v=null,m=null;const M=[],E=[],T=new Ee;let C=null;const _=new Vn;_.viewport=new zt;const b=new Vn;b.viewport=new zt;const w=[_,b],R=new vm;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=M[Y];return ee===void 0&&(ee=new dl,M[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=M[Y];return ee===void 0&&(ee=new dl,M[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=M[Y];return ee===void 0&&(ee=new dl,M[Y]=ee),ee.getHandSpace()};function L(Y){const ee=E.indexOf(Y.inputSource);if(ee===-1)return;const ve=M[ee];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||o),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",X);for(let Y=0;Y<M.length;Y++){const ee=E[Y];ee!==null&&(E[Y]=null,M[Y].disconnect(ee))}D=null,F=null,d.reset();for(const Y in p)delete p[Y];e.setRenderTarget(v),f=null,g=null,h=null,r=null,m=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return g!==null?g:f},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",O),r.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,de=null,Te=null;x.depth&&(Te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=x.stencil?io:no,de=x.stencil?to:Br);const He={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};h=this.getBinding(),g=h.createProjectionLayer(He),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),m=new Vr(g.textureWidth,g.textureHeight,{format:Jn,type:wi,depthTexture:new Wh(g.textureWidth,g.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const ve={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new Vr(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function X(Y){for(let ee=0;ee<Y.removed.length;ee++){const ve=Y.removed[ee],de=E.indexOf(ve);de>=0&&(E[de]=null,M[de].disconnect(ve))}for(let ee=0;ee<Y.added.length;ee++){const ve=Y.added[ee];let de=E.indexOf(ve);if(de===-1){for(let He=0;He<M.length;He++)if(He>=E.length){E.push(ve),de=He;break}else if(E[He]===null){E[He]=ve,de=He;break}if(de===-1)break}const Te=M[de];Te&&Te.connect(ve)}}const k=new N,te=new N;function le(Y,ee,ve){k.setFromMatrixPosition(ee.matrixWorld),te.setFromMatrixPosition(ve.matrixWorld);const de=k.distanceTo(te),Te=ee.projectionMatrix.elements,He=ve.projectionMatrix.elements,je=Te[14]/(Te[10]-1),U=Te[14]/(Te[10]+1),Qe=(Te[9]+1)/Te[5],Pe=(Te[9]-1)/Te[5],ze=(Te[8]-1)/Te[0],V=(He[8]+1)/He[0],xe=je*ze,ae=je*V,be=de/(-ze+V),Ke=be*-ze;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ke),Y.translateZ(be),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Te[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const mt=je+be,I=U+be,A=xe-Ke,j=ae+(de-Ke),ne=Qe*U/I*mt,pe=Pe*U/I*mt;Y.projectionMatrix.makePerspective(A,j,ne,pe,mt,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function q(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ee=Y.near,ve=Y.far;d.texture!==null&&(d.depthNear>0&&(ee=d.depthNear),d.depthFar>0&&(ve=d.depthFar)),R.near=b.near=_.near=ee,R.far=b.far=_.far=ve,(D!==R.near||F!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,F=R.far),R.layers.mask=Y.layers.mask|6,_.layers.mask=R.layers.mask&3,b.layers.mask=R.layers.mask&5;const de=Y.parent,Te=R.cameras;q(R,de);for(let He=0;He<Te.length;He++)q(Te[He],de);Te.length===2?le(R,_,b):R.projectionMatrix.copy(_.projectionMatrix),Z(Y,R,de)};function Z(Y,ee,ve){ve===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ta*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(g===null&&f===null))return l},this.setFoveation=function(Y){l=Y,g!==null&&(g.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(R)},this.getCameraTexture=function(Y){return p[Y]};let Q=null;function z(Y,ee){if(u=ee.getViewerPose(c||o),y=ee,u!==null){const ve=u.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let de=!1;ve.length!==R.cameras.length&&(R.cameras.length=0,de=!0);for(let U=0;U<ve.length;U++){const Qe=ve[U];let Pe=null;if(f!==null)Pe=f.getViewport(Qe);else{const V=h.getViewSubImage(g,Qe);Pe=V.viewport,U===0&&(e.setRenderTargetTextures(m,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(m))}let ze=w[U];ze===void 0&&(ze=new Vn,ze.layers.enable(U),ze.viewport=new zt,w[U]=ze),ze.matrix.fromArray(Qe.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Qe.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),U===0&&(R.matrix.copy(ze.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),de===!0&&R.cameras.push(ze)}const Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){h=i.getBinding();const U=h.getDepthInformation(ve[0]);U&&U.isValid&&U.texture&&d.init(U,r.renderState)}if(Te&&Te.includes("camera-access")&&S){e.state.unbindTexture(),h=i.getBinding();for(let U=0;U<ve.length;U++){const Qe=ve[U].camera;if(Qe){let Pe=p[Qe];Pe||(Pe=new Xh,p[Qe]=Pe);const ze=h.getCameraImage(Qe);Pe.sourceTexture=ze}}}}for(let ve=0;ve<M.length;ve++){const de=E[ve],Te=M[ve];de!==null&&Te!==void 0&&Te.update(de,ee,c||o)}Q&&Q(Y,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),y=null}const se=new xm;se.setAnimationLoop(z),this.setAnimationLoop=function(Y){Q=Y},this.dispose=function(){}}}const $r=new wn,Sy=new It;function by(n,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,Yp(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,x,v,m){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(d,p):p.isMeshToonMaterial?(s(d,p),h(d,p)):p.isMeshPhongMaterial?(s(d,p),u(d,p)):p.isMeshStandardMaterial?(s(d,p),g(d,p),p.isMeshPhysicalMaterial&&f(d,p,m)):p.isMeshMatcapMaterial?(s(d,p),y(d,p)):p.isMeshDepthMaterial?s(d,p):p.isMeshDistanceMaterial?(s(d,p),S(d,p)):p.isMeshNormalMaterial?s(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?l(d,p,x,v):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===en&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===en&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const x=e.get(p),v=x.envMap,m=x.envMapRotation;v&&(d.envMap.value=v,$r.copy(m),$r.x*=-1,$r.y*=-1,$r.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),d.envMapRotation.value.setFromMatrix4(Sy.makeRotationFromEuler($r)),d.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,x,v){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*x,d.scale.value=v*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function h(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function g(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function f(d,p,x){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,p){p.matcap&&(d.matcap.value=p.matcap)}function S(d,p){const x=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wy(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){const m=v.program;i.uniformBlockBinding(x,m)}function c(x,v){let m=r[x.id];m===void 0&&(y(x),m=u(x),r[x.id]=m,x.addEventListener("dispose",d));const M=v.program;i.updateUBOMapping(x,M);const E=e.render.frame;s[x.id]!==E&&(g(x),s[x.id]=E)}function u(x){const v=h();x.__bindingPointIndex=v;const m=n.createBuffer(),M=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,m),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,m),m}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(x){const v=r[x.id],m=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,T=m.length;E<T;E++){const C=Array.isArray(m[E])?m[E]:[m[E]];for(let _=0,b=C.length;_<b;_++){const w=C[_];if(f(w,E,_,M)===!0){const R=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let F=0;for(let L=0;L<D.length;L++){const O=D[L],X=S(O);typeof O=="number"||typeof O=="boolean"?(w.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,R+F,w.__data)):O.isMatrix3?(w.__data[0]=O.elements[0],w.__data[1]=O.elements[1],w.__data[2]=O.elements[2],w.__data[3]=0,w.__data[4]=O.elements[3],w.__data[5]=O.elements[4],w.__data[6]=O.elements[5],w.__data[7]=0,w.__data[8]=O.elements[6],w.__data[9]=O.elements[7],w.__data[10]=O.elements[8],w.__data[11]=0):(O.toArray(w.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,v,m,M){const E=x.value,T=v+"_"+m;if(M[T]===void 0)return typeof E=="number"||typeof E=="boolean"?M[T]=E:M[T]=E.clone(),!0;{const C=M[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return M[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function y(x){const v=x.uniforms;let m=0;const M=16;for(let T=0,C=v.length;T<C;T++){const _=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,w=_.length;b<w;b++){const R=_[b],D=Array.isArray(R.value)?R.value:[R.value];for(let F=0,L=D.length;F<L;F++){const O=D[F],X=S(O),k=m%M,te=k%X.boundary,le=k+te;m+=te,le!==0&&M-le<X.storage&&(m+=M-le),R.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=m,m+=X.storage}}}const E=m%M;return E>0&&(m+=M-E),x.__size=m,x.__cache={},this}function S(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function d(x){const v=x.target;v.removeEventListener("dispose",d);const m=o.indexOf(v.__bindingPointIndex);o.splice(m,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(const x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class wm{constructor(e={}){const{canvas:t=Hp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const y=new Uint32Array(4),S=new Int32Array(4);let d=null,p=null;const x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const m=this;let M=!1;this._outputColorSpace=Cn;let E=0,T=0,C=null,_=-1,b=null;const w=new zt,R=new zt;let D=null;const F=new it(0);let L=0,O=t.width,X=t.height,k=1,te=null,le=null;const q=new zt(0,0,O,X),Z=new zt(0,0,O,X);let Q=!1;const z=new Dc;let se=!1,Y=!1;const ee=new It,ve=new N,de=new zt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function je(){return C===null?k:1}let U=i;function Qe(P,G){return t.getContext(P,G)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mc}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){const G="webgl2";if(U=Qe(G,P),U===null)throw Qe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Pe,ze,V,xe,ae,be,Ke,mt,I,A,j,ne,pe,ie,Ye,Ae,qe,Ge,Se,Ne,rt,We,Le,et;function B(){Pe=new Fx(U),Pe.init(),We=new bm(U,Pe),ze=new Cx(U,Pe,e,We),V=new gy(U,Pe),ze.reversedDepthBuffer&&g&&V.buffers.depth.setReversed(!0),xe=new kx(U),ae=new iy,be=new vy(U,Pe,V,ae,ze,We,xe),Ke=new Lx(m),mt=new Nx(m),I=new Xg(U),Le=new Ax(U,I),A=new zx(U,I,xe,Le),j=new Vx(U,A,I,xe),Se=new Bx(U,ze,be),Ae=new Px(ae),ne=new ny(m,Ke,mt,Pe,ze,Le,Ae),pe=new by(m,ae),ie=new sy,Ye=new hy(Pe),Ge=new Tx(m,Ke,mt,V,j,f,l),qe=new py(m,j,ze),et=new wy(U,xe,ze,V),Ne=new Rx(U,Pe,xe),rt=new Ox(U,Pe,xe),xe.programs=ne.programs,m.capabilities=ze,m.extensions=Pe,m.properties=ae,m.renderLists=ie,m.shadowMap=qe,m.state=V,m.info=xe}B();const Me=new My(m,U);this.xr=Me,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=Pe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Pe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(O,X,!1))},this.getSize=function(P){return P.set(O,X)},this.setSize=function(P,G,J=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,X=G,t.width=Math.floor(P*k),t.height=Math.floor(G*k),J===!0&&(t.style.width=P+"px",t.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(O*k,X*k).floor()},this.setDrawingBufferSize=function(P,G,J){O=P,X=G,k=J,t.width=Math.floor(P*J),t.height=Math.floor(G*J),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(q)},this.setViewport=function(P,G,J,$){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,G,J,$),V.viewport(w.copy(q).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(Z)},this.setScissor=function(P,G,J,$){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,G,J,$),V.scissor(R.copy(Z).multiplyScalar(k).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(P){V.setScissorTest(Q=P)},this.setOpaqueSort=function(P){te=P},this.setTransparentSort=function(P){le=P},this.getClearColor=function(P){return P.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,J=!0){let $=0;if(P){let W=!1;if(C!==null){const ye=C.texture.format;W=ye===Ac||ye===Tc||ye===Ec}if(W){const ye=C.texture.type,Ie=ye===wi||ye===Br||ye===eo||ye===to||ye===bc||ye===wc,Ve=Ge.getClearColor(),Oe=Ge.getClearAlpha(),nt=Ve.r,at=Ve.g,Ze=Ve.b;Ie?(y[0]=nt,y[1]=at,y[2]=Ze,y[3]=Oe,U.clearBufferuiv(U.COLOR,0,y)):(S[0]=nt,S[1]=at,S[2]=Ze,S[3]=Oe,U.clearBufferiv(U.COLOR,0,S))}else $|=U.COLOR_BUFFER_BIT}G&&($|=U.DEPTH_BUFFER_BIT),J&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ge.dispose(),ie.dispose(),Ye.dispose(),ae.dispose(),Ke.dispose(),mt.dispose(),j.dispose(),Le.dispose(),et.dispose(),ne.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",nn),Me.removeEventListener("sessionend",Qi),ti.stop()};function Re(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const P=xe.autoReset,G=qe.enabled,J=qe.autoUpdate,$=qe.needsUpdate,W=qe.type;B(),xe.autoReset=P,qe.enabled=G,qe.autoUpdate=J,qe.needsUpdate=$,qe.type=W}function ge(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function oe(P){const G=P.target;G.removeEventListener("dispose",oe),De(G)}function De(P){st(P),ae.remove(P)}function st(P){const G=ae.get(P).programs;G!==void 0&&(G.forEach(function(J){ne.releaseProgram(J)}),P.isShaderMaterial&&ne.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,J,$,W,ye){G===null&&(G=Te);const Ie=W.isMesh&&W.matrixWorld.determinant()<0,Ve=Sa(P,G,J,$,W);V.setMaterial($,Ie);let Oe=J.index,nt=1;if($.wireframe===!0){if(Oe=A.getWireframeAttribute(J),Oe===void 0)return;nt=2}const at=J.drawRange,Ze=J.attributes.position;let bt=at.start*nt,Nt=(at.start+at.count)*nt;ye!==null&&(bt=Math.max(bt,ye.start*nt),Nt=Math.min(Nt,(ye.start+ye.count)*nt)),Oe!==null?(bt=Math.max(bt,0),Nt=Math.min(Nt,Oe.count)):Ze!=null&&(bt=Math.max(bt,0),Nt=Math.min(Nt,Ze.count));const ce=Nt-bt;if(ce<0||ce===1/0)return;Le.setup(W,$,Ve,J,Oe);let ue,me=Ne;if(Oe!==null&&(ue=I.get(Oe),me=rt,me.setIndex(ue)),W.isMesh)$.wireframe===!0?(V.setLineWidth($.wireframeLinewidth*je()),me.setMode(U.LINES)):me.setMode(U.TRIANGLES);else if(W.isLine){let H=$.linewidth;H===void 0&&(H=1),V.setLineWidth(H*je()),W.isLineSegments?me.setMode(U.LINES):W.isLineLoop?me.setMode(U.LINE_LOOP):me.setMode(U.LINE_STRIP)}else W.isPoints?me.setMode(U.POINTS):W.isSprite&&me.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ia("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))me.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const H=W._multiDrawStarts,_e=W._multiDrawCounts,Fe=W._multiDrawCount,Zt=Oe?I.get(Oe).bytesPerElement:1,hn=ae.get($).currentProgram.getUniforms();for(let Je=0;Je<Fe;Je++)hn.setValue(U,"_gl_DrawID",Je),me.render(H[Je]/Zt,_e[Je])}else if(W.isInstancedMesh)me.renderInstances(bt,ce,W.count);else if(J.isInstancedBufferGeometry){const H=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,_e=Math.min(J.instanceCount,H);me.renderInstances(bt,ce,_e)}else me.render(bt,ce)};function Ot(P,G,J){P.transparent===!0&&P.side===$t&&P.forceSinglePass===!1?(P.side=en,P.needsUpdate=!0,Sr(P,G,J),P.side=vr,P.needsUpdate=!0,Sr(P,G,J),P.side=$t):Sr(P,G,J)}this.compile=function(P,G,J=null){J===null&&(J=P),p=Ye.get(J),p.init(G),v.push(p),J.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),P!==J&&P.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const $=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ye=W.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){const Ve=ye[Ie];Ot(Ve,J,W),$.add(Ve)}else Ot(ye,J,W),$.add(ye)}),p=v.pop(),$},this.compileAsync=function(P,G,J=null){const $=this.compile(P,G,J);return new Promise(W=>{function ye(){if($.forEach(function(Ie){ae.get(Ie).currentProgram.isReady()&&$.delete(Ie)}),$.size===0){W(P);return}setTimeout(ye,10)}Pe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ct=null;function kn(P){Ct&&Ct(P)}function nn(){ti.stop()}function Qi(){ti.start()}const ti=new xm;ti.setAnimationLoop(kn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(P){Ct=P,Me.setAnimationLoop(P),P===null?ti.stop():ti.start()},Me.addEventListener("sessionstart",nn),Me.addEventListener("sessionend",Qi),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(G),G=Me.getCamera()),P.isScene===!0&&P.onBeforeRender(m,P,G,C),p=Ye.get(P,v.length),p.init(G),v.push(p),ee.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),z.setFromProjectionMatrix(ee,Mi,G.reversedDepth),Y=this.localClippingEnabled,se=Ae.init(this.clippingPlanes,Y),d=ie.get(P,x.length),d.init(),x.push(d),Me.enabled===!0&&Me.isPresenting===!0){const ye=m.xr.getDepthSensingMesh();ye!==null&&Mr(ye,G,-1/0,m.sortObjects)}Mr(P,G,0,m.sortObjects),d.finish(),m.sortObjects===!0&&d.sort(te,le),He=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,He&&Ge.addToRenderList(d,P),this.info.render.frame++,se===!0&&Ae.beginShadows();const J=p.state.shadowsArray;qe.render(J,P,G),se===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=d.opaque,W=d.transmissive;if(p.setupLights(),G.isArrayCamera){const ye=G.cameras;if(W.length>0)for(let Ie=0,Ve=ye.length;Ie<Ve;Ie++){const Oe=ye[Ie];er($,W,P,Oe)}He&&Ge.render(P);for(let Ie=0,Ve=ye.length;Ie<Ve;Ie++){const Oe=ye[Ie];Ci(d,P,Oe,Oe.viewport)}}else W.length>0&&er($,W,P,G),He&&Ge.render(P),Ci(d,P,G);C!==null&&T===0&&(be.updateMultisampleRenderTarget(C),be.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(m,P,G),Le.resetDefaultState(),_=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],se===!0&&Ae.setGlobalState(m.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?d=x[x.length-1]:d=null};function Mr(P,G,J,$){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||z.intersectsSprite(P)){$&&de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ee);const Ie=j.update(P),Ve=P.material;Ve.visible&&d.push(P,Ie,Ve,J,de.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||z.intersectsObject(P))){const Ie=j.update(P),Ve=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),de.copy(P.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),de.copy(Ie.boundingSphere.center)),de.applyMatrix4(P.matrixWorld).applyMatrix4(ee)),Array.isArray(Ve)){const Oe=Ie.groups;for(let nt=0,at=Oe.length;nt<at;nt++){const Ze=Oe[nt],bt=Ve[Ze.materialIndex];bt&&bt.visible&&d.push(P,Ie,bt,J,de.z,Ze)}}else Ve.visible&&d.push(P,Ie,Ve,J,de.z,null)}}const ye=P.children;for(let Ie=0,Ve=ye.length;Ie<Ve;Ie++)Mr(ye[Ie],G,J,$)}function Ci(P,G,J,$){const W=P.opaque,ye=P.transmissive,Ie=P.transparent;p.setupLightsView(J),se===!0&&Ae.setGlobalState(m.clippingPlanes,J),$&&V.viewport(w.copy($)),W.length>0&&Xr(W,G,J),ye.length>0&&Xr(ye,G,J),Ie.length>0&&Xr(Ie,G,J),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function er(P,G,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Vr(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?_s:wi,minFilter:fr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));const ye=p.state.transmissionRenderTarget[$.id],Ie=$.viewport||w;ye.setSize(Ie.z*m.transmissionResolutionScale,Ie.w*m.transmissionResolutionScale);const Ve=m.getRenderTarget(),Oe=m.getActiveCubeFace(),nt=m.getActiveMipmapLevel();m.setRenderTarget(ye),m.getClearColor(F),L=m.getClearAlpha(),L<1&&m.setClearColor(16777215,.5),m.clear(),He&&Ge.render(J);const at=m.toneMapping;m.toneMapping=dr;const Ze=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),se===!0&&Ae.setGlobalState(m.clippingPlanes,$),Xr(P,J,$),be.updateMultisampleRenderTarget(ye),be.updateRenderTargetMipmap(ye),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Nt=0,ce=G.length;Nt<ce;Nt++){const ue=G[Nt],me=ue.object,H=ue.geometry,_e=ue.material,Fe=ue.group;if(_e.side===$t&&me.layers.test($.layers)){const Zt=_e.side;_e.side=en,_e.needsUpdate=!0,vo(me,J,$,H,_e,Fe),_e.side=Zt,_e.needsUpdate=!0,bt=!0}}bt===!0&&(be.updateMultisampleRenderTarget(ye),be.updateRenderTargetMipmap(ye))}m.setRenderTarget(Ve,Oe,nt),m.setClearColor(F,L),Ze!==void 0&&($.viewport=Ze),m.toneMapping=at}function Xr(P,G,J){const $=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ye=P.length;W<ye;W++){const Ie=P[W],Ve=Ie.object,Oe=Ie.geometry,nt=Ie.group;let at=Ie.material;at.allowOverride===!0&&$!==null&&(at=$),Ve.layers.test(J.layers)&&vo(Ve,G,J,Oe,at,nt)}}function vo(P,G,J,$,W,ye){P.onBeforeRender(m,G,J,$,W,ye),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(m,G,J,$,P,ye),W.transparent===!0&&W.side===$t&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,m.renderBufferDirect(J,G,$,W,P,ye),W.side=vr,W.needsUpdate=!0,m.renderBufferDirect(J,G,$,W,P,ye),W.side=$t):m.renderBufferDirect(J,G,$,W,P,ye),P.onAfterRender(m,G,J,$,W,ye)}function Sr(P,G,J){G.isScene!==!0&&(G=Te);const $=ae.get(P),W=p.state.lights,ye=p.state.shadowsArray,Ie=W.state.version,Ve=ne.getParameters(P,W.state,ye,G,J),Oe=ne.getProgramCacheKey(Ve);let nt=$.programs;$.environment=P.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(P.isMeshStandardMaterial?mt:Ke).get(P.envMap||$.environment),$.envMapRotation=$.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,nt===void 0&&(P.addEventListener("dispose",oe),nt=new Map,$.programs=nt);let at=nt.get(Oe);if(at!==void 0){if($.currentProgram===at&&$.lightsStateVersion===Ie)return ni(P,Ve),at}else Ve.uniforms=ne.getUniforms(P),P.onBeforeCompile(Ve,m),at=ne.acquireProgram(Ve,Oe),nt.set(Oe,at),$.uniforms=Ve.uniforms;const Ze=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ze.clippingPlanes=Ae.uniform),ni(P,Ve),$.needsLights=br(P),$.lightsStateVersion=Ie,$.needsLights&&(Ze.ambientLightColor.value=W.state.ambient,Ze.lightProbe.value=W.state.probe,Ze.directionalLights.value=W.state.directional,Ze.directionalLightShadows.value=W.state.directionalShadow,Ze.spotLights.value=W.state.spot,Ze.spotLightShadows.value=W.state.spotShadow,Ze.rectAreaLights.value=W.state.rectArea,Ze.ltc_1.value=W.state.rectAreaLTC1,Ze.ltc_2.value=W.state.rectAreaLTC2,Ze.pointLights.value=W.state.point,Ze.pointLightShadows.value=W.state.pointShadow,Ze.hemisphereLights.value=W.state.hemi,Ze.directionalShadowMap.value=W.state.directionalShadowMap,Ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ze.spotShadowMap.value=W.state.spotShadowMap,Ze.spotLightMatrix.value=W.state.spotLightMatrix,Ze.spotLightMap.value=W.state.spotLightMap,Ze.pointShadowMap.value=W.state.pointShadowMap,Ze.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=at,$.uniformsList=null,at}function Zc(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=ml.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function ni(P,G){const J=ae.get(P);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Sa(P,G,J,$,W){G.isScene!==!0&&(G=Te),be.resetTextureUnits();const ye=G.fog,Ie=$.isMeshStandardMaterial?G.environment:null,Ve=C===null?m.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ds,Oe=($.isMeshStandardMaterial?mt:Ke).get($.envMap||Ie),nt=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,at=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ze=!!J.morphAttributes.position,bt=!!J.morphAttributes.normal,Nt=!!J.morphAttributes.color;let ce=dr;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ce=m.toneMapping);const ue=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,me=ue!==void 0?ue.length:0,H=ae.get($),_e=p.state.lights;if(se===!0&&(Y===!0||P!==b)){const gt=P===b&&$.id===_;Ae.setState($,P,gt)}let Fe=!1;$.version===H.__version?(H.needsLights&&H.lightsStateVersion!==_e.state.version||H.outputColorSpace!==Ve||W.isBatchedMesh&&H.batching===!1||!W.isBatchedMesh&&H.batching===!0||W.isBatchedMesh&&H.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&H.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&H.instancing===!1||!W.isInstancedMesh&&H.instancing===!0||W.isSkinnedMesh&&H.skinning===!1||!W.isSkinnedMesh&&H.skinning===!0||W.isInstancedMesh&&H.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&H.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&H.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&H.instancingMorph===!1&&W.morphTexture!==null||H.envMap!==Oe||$.fog===!0&&H.fog!==ye||H.numClippingPlanes!==void 0&&(H.numClippingPlanes!==Ae.numPlanes||H.numIntersection!==Ae.numIntersection)||H.vertexAlphas!==nt||H.vertexTangents!==at||H.morphTargets!==Ze||H.morphNormals!==bt||H.morphColors!==Nt||H.toneMapping!==ce||H.morphTargetsCount!==me)&&(Fe=!0):(Fe=!0,H.__version=$.version);let Zt=H.currentProgram;Fe===!0&&(Zt=Sr($,G,W));let hn=!1,Je=!1,ct=!1;const $e=Zt.getUniforms(),ut=H.uniforms;if(V.useProgram(Zt.program)&&(hn=!0,Je=!0,ct=!0),$.id!==_&&(_=$.id,Je=!0),hn||b!==P){V.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),$e.setValue(U,"projectionMatrix",P.projectionMatrix),$e.setValue(U,"viewMatrix",P.matrixWorldInverse);const Gt=$e.map.cameraPosition;Gt!==void 0&&Gt.setValue(U,ve.setFromMatrixPosition(P.matrixWorld)),ze.logarithmicDepthBuffer&&$e.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&$e.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,Je=!0,ct=!0)}if(W.isSkinnedMesh){$e.setOptional(U,W,"bindMatrix"),$e.setOptional(U,W,"bindMatrixInverse");const gt=W.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),$e.setValue(U,"boneTexture",gt.boneTexture,be))}W.isBatchedMesh&&($e.setOptional(U,W,"batchingTexture"),$e.setValue(U,"batchingTexture",W._matricesTexture,be),$e.setOptional(U,W,"batchingIdTexture"),$e.setValue(U,"batchingIdTexture",W._indirectTexture,be),$e.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&$e.setValue(U,"batchingColorTexture",W._colorsTexture,be));const Dt=J.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&Se.update(W,J,Zt),(Je||H.receiveShadow!==W.receiveShadow)&&(H.receiveShadow=W.receiveShadow,$e.setValue(U,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ut.envMap.value=Oe,ut.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(ut.envMapIntensity.value=G.environmentIntensity),Je&&($e.setValue(U,"toneMappingExposure",m.toneMappingExposure),H.needsLights&&ba(ut,ct),ye&&$.fog===!0&&pe.refreshFogUniforms(ut,ye),pe.refreshMaterialUniforms(ut,$,k,X,p.state.transmissionRenderTarget[P.id]),ml.upload(U,Zc(H),ut,be)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ml.upload(U,Zc(H),ut,be),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&$e.setValue(U,"center",W.center),$e.setValue(U,"modelViewMatrix",W.modelViewMatrix),$e.setValue(U,"normalMatrix",W.normalMatrix),$e.setValue(U,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const gt=$.uniformsGroups;for(let Gt=0,xn=gt.length;Gt<xn;Gt++){const Wn=gt[Gt];et.update(Wn,Zt),et.bind(Wn,Zt)}}return Zt}function ba(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function br(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,G,J){const $=ae.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ae.get(P.texture).__webglTexture=G,ae.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){const J=ae.get(P);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};const qr=U.createFramebuffer();this.setRenderTarget=function(P,G=0,J=0){C=P,E=G,T=J;let $=!0,W=null,ye=!1,Ie=!1;if(P){const Oe=ae.get(P);if(Oe.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(Oe.__webglFramebuffer===void 0)be.setupRenderTarget(P);else if(Oe.__hasExternalTextures)be.rebindTextures(P,ae.get(P.texture).__webglTexture,ae.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ze=P.depthTexture;if(Oe.__boundDepthTexture!==Ze){if(Ze!==null&&ae.has(Ze)&&(P.width!==Ze.image.width||P.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(P)}}const nt=P.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ie=!0);const at=ae.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(at[G])?W=at[G][J]:W=at[G],ye=!0):P.samples>0&&be.useMultisampledRTT(P)===!1?W=ae.get(P).__webglMultisampledFramebuffer:Array.isArray(at)?W=at[J]:W=at,w.copy(P.viewport),R.copy(P.scissor),D=P.scissorTest}else w.copy(q).multiplyScalar(k).floor(),R.copy(Z).multiplyScalar(k).floor(),D=Q;if(J!==0&&(W=qr),V.bindFramebuffer(U.FRAMEBUFFER,W)&&$&&V.drawBuffers(P,W),V.viewport(w),V.scissor(R),V.setScissorTest(D),ye){const Oe=ae.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Oe.__webglTexture,J)}else if(Ie){const Oe=G;for(let nt=0;nt<P.textures.length;nt++){const at=ae.get(P.textures[nt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+nt,at.__webglTexture,J,Oe)}}else if(P!==null&&J!==0){const Oe=ae.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oe.__webglTexture,J)}_=-1},this.readRenderTargetPixels=function(P,G,J,$,W,ye,Ie,Ve=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ae.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){V.bindFramebuffer(U.FRAMEBUFFER,Oe);try{const nt=P.textures[Ve],at=nt.format,Ze=nt.type;if(!ze.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-$&&J>=0&&J<=P.height-W&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ve),U.readPixels(G,J,$,W,We.convert(at),We.convert(Ze),ye))}finally{const nt=C!==null?ae.get(C).__webglFramebuffer:null;V.bindFramebuffer(U.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(P,G,J,$,W,ye,Ie,Ve=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ae.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe)if(G>=0&&G<=P.width-$&&J>=0&&J<=P.height-W){V.bindFramebuffer(U.FRAMEBUFFER,Oe);const nt=P.textures[Ve],at=nt.format,Ze=nt.type;if(!ze.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,ye.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ve),U.readPixels(G,J,$,W,We.convert(at),We.convert(Ze),0);const Nt=C!==null?ae.get(C).__webglFramebuffer:null;V.bindFramebuffer(U.FRAMEBUFFER,Nt);const ce=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await W0(U,ce,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ye),U.deleteBuffer(bt),U.deleteSync(ce),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,J=0){const $=Math.pow(2,-J),W=Math.floor(P.image.width*$),ye=Math.floor(P.image.height*$),Ie=G!==null?G.x:0,Ve=G!==null?G.y:0;be.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,Ie,Ve,W,ye),V.unbindTexture()};const wr=U.createFramebuffer(),tr=U.createFramebuffer();this.copyTextureToTexture=function(P,G,J=null,$=null,W=0,ye=null){ye===null&&(W!==0?(ia("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=W,W=0):ye=0);let Ie,Ve,Oe,nt,at,Ze,bt,Nt,ce;const ue=P.isCompressedTexture?P.mipmaps[ye]:P.image;if(J!==null)Ie=J.max.x-J.min.x,Ve=J.max.y-J.min.y,Oe=J.isBox3?J.max.z-J.min.z:1,nt=J.min.x,at=J.min.y,Ze=J.isBox3?J.min.z:0;else{const Dt=Math.pow(2,-W);Ie=Math.floor(ue.width*Dt),Ve=Math.floor(ue.height*Dt),P.isDataArrayTexture?Oe=ue.depth:P.isData3DTexture?Oe=Math.floor(ue.depth*Dt):Oe=1,nt=0,at=0,Ze=0}$!==null?(bt=$.x,Nt=$.y,ce=$.z):(bt=0,Nt=0,ce=0);const me=We.convert(G.format),H=We.convert(G.type);let _e;G.isData3DTexture?(be.setTexture3D(G,0),_e=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(be.setTexture2DArray(G,0),_e=U.TEXTURE_2D_ARRAY):(be.setTexture2D(G,0),_e=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const Fe=U.getParameter(U.UNPACK_ROW_LENGTH),Zt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),hn=U.getParameter(U.UNPACK_SKIP_PIXELS),Je=U.getParameter(U.UNPACK_SKIP_ROWS),ct=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ue.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,nt),U.pixelStorei(U.UNPACK_SKIP_ROWS,at),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ze);const $e=P.isDataArrayTexture||P.isData3DTexture,ut=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const Dt=ae.get(P),gt=ae.get(G),Gt=ae.get(Dt.__renderTarget),xn=ae.get(gt.__renderTarget);V.bindFramebuffer(U.READ_FRAMEBUFFER,Gt.__webglFramebuffer),V.bindFramebuffer(U.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let Wn=0;Wn<Oe;Wn++)$e&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ae.get(P).__webglTexture,W,Ze+Wn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ae.get(G).__webglTexture,ye,ce+Wn)),U.blitFramebuffer(nt,at,Ie,Ve,bt,Nt,Ie,Ve,U.DEPTH_BUFFER_BIT,U.NEAREST);V.bindFramebuffer(U.READ_FRAMEBUFFER,null),V.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||ae.has(P)){const Dt=ae.get(P),gt=ae.get(G);V.bindFramebuffer(U.READ_FRAMEBUFFER,wr),V.bindFramebuffer(U.DRAW_FRAMEBUFFER,tr);for(let Gt=0;Gt<Oe;Gt++)$e?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.__webglTexture,W,Ze+Gt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dt.__webglTexture,W),ut?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.__webglTexture,ye,ce+Gt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,ye),W!==0?U.blitFramebuffer(nt,at,Ie,Ve,bt,Nt,Ie,Ve,U.COLOR_BUFFER_BIT,U.NEAREST):ut?U.copyTexSubImage3D(_e,ye,bt,Nt,ce+Gt,nt,at,Ie,Ve):U.copyTexSubImage2D(_e,ye,bt,Nt,nt,at,Ie,Ve);V.bindFramebuffer(U.READ_FRAMEBUFFER,null),V.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ut?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(_e,ye,bt,Nt,ce,Ie,Ve,Oe,me,H,ue.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(_e,ye,bt,Nt,ce,Ie,Ve,Oe,me,ue.data):U.texSubImage3D(_e,ye,bt,Nt,ce,Ie,Ve,Oe,me,H,ue):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ye,bt,Nt,Ie,Ve,me,H,ue.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ye,bt,Nt,ue.width,ue.height,me,ue.data):U.texSubImage2D(U.TEXTURE_2D,ye,bt,Nt,Ie,Ve,me,H,ue);U.pixelStorei(U.UNPACK_ROW_LENGTH,Fe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Zt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,hn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Je),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ct),ye===0&&G.generateMipmaps&&U.generateMipmap(_e),V.unbindTexture()},this.initRenderTarget=function(P){ae.get(P).__webglFramebuffer===void 0&&be.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?be.setTextureCube(P,0):P.isData3DTexture?be.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?be.setTexture2DArray(P,0):be.setTexture2D(P,0),V.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,V.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}}const Ey=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Tp,AddEquation:Dr,AddOperation:Sp,AdditiveBlending:Ji,AgXToneMapping:Rp,AlphaFormat:Lh,AlwaysCompare:Bp,AlwaysDepth:Ko,AlwaysStencilFunc:nh,ArcCurve:tm,ArrayCamera:vm,BackSide:en,BasicDepthPacking:Lp,Box3:Gr,BoxGeometry:Jt,BufferAttribute:Mn,BufferGeometry:Rt,ByteType:Ah,Cache:pl,Camera:Bh,CanvasTexture:em,CapsuleGeometry:Ir,CatmullRomCurve3:mr,CineonToneMapping:Ep,CircleGeometry:bs,ClampToEdgeWrapping:Ur,Color:it,ColorManagement:Pt,ConeGeometry:oo,ConstantAlphaFactor:yp,ConstantColorFactor:vp,CubeCamera:Jp,CubeReflectionMapping:hs,CubeRefractionMapping:fs,CubeTexture:Vh,CubeUVReflectionMapping:pa,CubicBezierCurve:jh,CubicBezierCurve3:nm,CullFaceBack:Qu,CullFaceFront:ip,CullFaceNone:np,Curve:Ri,CurvePath:rm,CustomBlending:bh,CustomToneMapping:Ap,CylinderGeometry:wt,Data3DTexture:Xp,DataArrayTexture:Fh,DataTexture:ga,DataUtils:jp,DefaultLoadingManager:fm,DepthFormat:no,DepthStencilFormat:io,DepthTexture:Wh,DirectionalLight:cc,DoubleSide:$t,DstAlphaFactor:fp,DstColorFactor:pp,DynamicDrawUsage:xr,EllipseCurve:Nc,EqualCompare:Fp,EqualDepth:El,EquirectangularReflectionMapping:Cl,EquirectangularRefractionMapping:Pl,Euler:wn,EventDispatcher:Ms,ExternalTexture:Xh,Float32BufferAttribute:ot,FloatType:_i,FrontSide:vr,Frustum:Dc,GLSL3:ih,GreaterCompare:zp,GreaterDepth:Al,GreaterEqualCompare:kp,GreaterEqualDepth:Tl,Group:Et,HalfFloatType:_s,HemisphereLight:ef,IcosahedronGeometry:gs,ImageLoader:dm,ImageUtils:Gp,InstancedBufferAttribute:oc,InstancedBufferGeometry:gm,InstancedMesh:yr,IntType:Sc,InterleavedBuffer:$p,InterleavedBufferAttribute:ra,KeepStencilOp:ns,LatheGeometry:Bi,Layers:zh,LessCompare:Np,LessDepth:wl,LessEqualCompare:Uh,LessEqualDepth:kr,Light:Oc,Line:Ic,LineBasicMaterial:Ss,LineCurve:Yh,LineCurve3:im,LineSegments:Uc,LinearFilter:Fn,LinearMipmapLinearFilter:fr,LinearMipmapNearestFilter:fl,LinearSRGBColorSpace:ds,LinearToneMapping:bp,LinearTransfer:Qo,Loader:zc,LoadingManager:hm,Material:$i,MathUtils:we,Matrix3:yt,Matrix4:It,MaxEquation:lp,Mesh:Mt,MeshBasicMaterial:At,MeshDepthMaterial:cm,MeshDistanceMaterial:um,MeshStandardMaterial:Ft,MeshToonMaterial:Ys,MinEquation:ap,MirroredRepeatWrapping:$o,MixOperation:Mp,MultiplyBlending:th,MultiplyOperation:Eh,NearestFilter:Gn,NearestMipmapLinearFilter:Uo,NearestMipmapNearestFilter:Pp,NeutralToneMapping:Cp,NeverCompare:Up,NeverDepth:bl,NoBlending:Wi,NoColorSpace:cr,NoToneMapping:dr,NormalBlending:ls,NotEqualCompare:Op,NotEqualDepth:Rl,Object3D:Xt,ObjectSpaceNormalMap:Ip,OctahedronGeometry:la,OneFactor:wh,OneMinusConstantAlphaFactor:_p,OneMinusConstantColorFactor:xp,OneMinusDstAlphaFactor:dp,OneMinusDstColorFactor:mp,OneMinusSrcAlphaFactor:Jo,OneMinusSrcColorFactor:hp,OrthographicCamera:tf,PCFShadowMap:Sh,PCFSoftShadowMap:rp,PMREMGenerator:uc,Path:oh,PerspectiveCamera:Vn,Plane:Lr,PlaneGeometry:an,PointLight:mm,Points:so,PointsMaterial:ps,PolyhedronGeometry:va,QuadraticBezierCurve:Zh,QuadraticBezierCurve3:Jh,Quaternion:On,RED_GREEN_RGTC2_Format:ic,RED_RGTC1_Format:tc,REVISION:Mc,RGBADepthPacking:Dp,RGBAFormat:Jn,RGBAIntegerFormat:Ac,RGBA_ASTC_10x10_Format:Zl,RGBA_ASTC_10x5_Format:ql,RGBA_ASTC_10x6_Format:jl,RGBA_ASTC_10x8_Format:Yl,RGBA_ASTC_12x10_Format:Jl,RGBA_ASTC_12x12_Format:Kl,RGBA_ASTC_4x4_Format:Ol,RGBA_ASTC_5x4_Format:kl,RGBA_ASTC_5x5_Format:Bl,RGBA_ASTC_6x5_Format:Vl,RGBA_ASTC_6x6_Format:Hl,RGBA_ASTC_8x5_Format:Gl,RGBA_ASTC_8x6_Format:Wl,RGBA_ASTC_8x8_Format:Xl,RGBA_BPTC_Format:$l,RGBA_ETC2_EAC_Format:zl,RGBA_PVRTC_2BPPV1_Format:Ul,RGBA_PVRTC_4BPPV1_Format:Il,RGBA_S3TC_DXT1_Format:ko,RGBA_S3TC_DXT3_Format:Bo,RGBA_S3TC_DXT5_Format:Vo,RGBFormat:Dh,RGB_BPTC_SIGNED_Format:Ql,RGB_BPTC_UNSIGNED_Format:ec,RGB_ETC1_Format:Nl,RGB_ETC2_Format:Fl,RGB_PVRTC_2BPPV1_Format:Dl,RGB_PVRTC_4BPPV1_Format:Ll,RGB_S3TC_DXT1_Format:Oo,RGFormat:Ih,RGIntegerFormat:Tc,Ray:Pc,RedFormat:ma,RedIntegerFormat:Ec,ReinhardToneMapping:wp,RenderTarget:Wp,RepeatWrapping:Ki,ReverseSubtractEquation:op,RingGeometry:Ei,SIGNED_RED_GREEN_RGTC2_Format:rc,SIGNED_RED_RGTC1_Format:nc,SRGBColorSpace:Cn,SRGBTransfer:kt,Scene:Hh,ShaderChunk:_t,ShaderLib:vi,ShaderMaterial:En,Shape:$h,ShapeGeometry:Fc,ShapeUtils:Ks,ShortType:Rh,Source:Cc,Sphere:Wr,SphereGeometry:Tt,SplineCurve:Kh,Sprite:Gh,SpriteMaterial:Lc,SrcAlphaFactor:Sl,SrcAlphaSaturateFactor:gp,SrcColorFactor:up,StaticDrawUsage:sc,SubtractEquation:sp,SubtractiveBlending:eh,TangentSpaceNormalMap:Rc,Texture:mn,TextureLoader:Qh,TorusGeometry:Ht,Triangle:Zn,TubeGeometry:qi,UVMapping:Th,Uint16BufferAttribute:Oh,Uint32BufferAttribute:kh,UniformsLib:Ue,UniformsUtils:Zp,UnsignedByteType:wi,UnsignedInt101111Type:Ph,UnsignedInt248Type:to,UnsignedInt5999Type:Ch,UnsignedIntType:Br,UnsignedShort4444Type:bc,UnsignedShort5551Type:wc,UnsignedShortType:eo,VSMShadowMap:Fi,Vector2:Ee,Vector3:N,Vector4:zt,WebGLCoordinateSystem:Mi,WebGLCubeRenderTarget:Kp,WebGLRenderTarget:Vr,WebGLRenderer:wm,WebGLUtils:bm,WebGPUCoordinateSystem:ea,WebXRController:dl,ZeroFactor:cp,createCanvasElement:Hp},Symbol.toStringTag,{value:"Module"}));function Ty(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Rt;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let g=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),g++}if(g!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const h=[];for(let g=0;g<n.length;++g){const f=n[g].index;for(let y=0;y<f.count;++y)h.push(f.getX(y)+u);u+=n[g].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Fd(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let g=0;g<h;++g){const f=[];for(let S=0;S<o[u].length;++S)f.push(o[u][S][g]);const y=Fd(f);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(y)}}return l}function Fd(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new Mn(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let g=0,f=u.count;g<f;g++)for(let y=0;y<t;y++){const S=u.getComponent(g,y);a.setComponent(g+h,y,S)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function Ay(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count;let o=0;const a=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],g=["setX","setY","setZ","setW"];for(let x=0,v=a.length;x<v;x++){const m=a[x],M=n.attributes[m];l[m]=new M.constructor(new M.array.constructor(M.count*M.itemSize),M.itemSize,M.normalized);const E=n.morphAttributes[m];E&&(c[m]||(c[m]=[]),E.forEach((T,C)=>{const _=new T.array.constructor(T.count*T.itemSize);c[m][C]=new T.constructor(_,T.itemSize,T.normalized)}))}const f=e*.5,y=Math.log10(1/e),S=Math.pow(10,y),d=f*S;for(let x=0;x<s;x++){const v=i?i.getX(x):x;let m="";for(let M=0,E=a.length;M<E;M++){const T=a[M],C=n.getAttribute(T),_=C.itemSize;for(let b=0;b<_;b++)m+=`${~~(C[h[b]](v)*S+d)},`}if(m in t)u.push(t[m]);else{for(let M=0,E=a.length;M<E;M++){const T=a[M],C=n.getAttribute(T),_=n.morphAttributes[T],b=C.itemSize,w=l[T],R=c[T];for(let D=0;D<b;D++){const F=h[D],L=g[D];if(w[L](o,C[F](v)),_)for(let O=0,X=_.length;O<X;O++)R[O][L](o,_[O][F](v))}}t[m]=o,u.push(o),o++}}const p=n.clone();for(const x in n.attributes){const v=l[x];if(p.setAttribute(x,new v.constructor(v.array.slice(0,o*v.itemSize),v.itemSize,v.normalized)),x in c)for(let m=0;m<c[x].length;m++){const M=c[x][m];p.morphAttributes[x][m]=new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)}}return p.setIndex(u),p}const Po=new N;function ri(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Po.copy(e),Po[i]=0,Po.normalize();const c=.5*o/(o+a),u=1-Po.angleTo(n)/l;return Math.sign(Po[t])===1?u*c:a/(o+a)+c+c*(1-u)}class rf extends Jt{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new N,c=new N,u=new N(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,g=this.attributes.normal.array,f=this.attributes.uv.array,y=h.length/6,S=new N,d=.5/o;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,g[p+0]=c.x,g[p+1]=c.y,g[p+2]=c.z,Math.floor(p/y)){case 0:S.set(1,0,0),f[x+0]=ri(S,c,"z","y",s,i),f[x+1]=1-ri(S,c,"y","z",s,t);break;case 1:S.set(-1,0,0),f[x+0]=1-ri(S,c,"z","y",s,i),f[x+1]=1-ri(S,c,"y","z",s,t);break;case 2:S.set(0,1,0),f[x+0]=1-ri(S,c,"x","z",s,e),f[x+1]=ri(S,c,"z","x",s,i);break;case 3:S.set(0,-1,0),f[x+0]=1-ri(S,c,"x","z",s,e),f[x+1]=1-ri(S,c,"z","x",s,i);break;case 4:S.set(0,0,1),f[x+0]=1-ri(S,c,"x","y",s,e),f[x+1]=1-ri(S,c,"y","x",s,t);break;case 5:S.set(0,0,-1),f[x+0]=ri(S,c,"x","y",s,e),f[x+1]=1-ri(S,c,"y","x",s,t);break}}static fromJSON(e){return new rf(e.width,e.height,e.depth,e.segments,e.radius)}}const K=(...n)=>new N(...n),gl=1495978707e-1,qt=946073e7,ca=299792.458,Pn=44e5,Ry=new Map([[.387,.51],[.723,.75],[1.52,1.25]]),sf=n=>Pn*(Ry.get(n)??n**.43),on=[],he={},hc=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let xa=0;function Ut(n,e,t,i,r,s,o=3.05){const a={id:n,name:e,kind:t,r:i,p:r,info:s,section:xa,view:o,delta:K()};return on.push(a),he[n]=a,r}Ut("station","天宫空间站","空间站",.022,K(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const Em=Ut("earth","地球","行星",6371,K(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");Ut("moon","月球","卫星",1737,Em.clone().add(K(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");xa++;const Tm=Ut("sun","太阳","恒星",696340,Em.clone().add(K(-.48,0,-1).setLength(Pn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function ei(n,e,t=0){return K(Math.cos(e),t,Math.sin(e)).setLength(sf(n)).add(Tm)}Ut("mercury","水星","行星",2440,ei(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");Ut("venus","金星","行星",6052,ei(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");Ut("mars","火星","行星",3390,ei(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");Ut("belt","小行星带","岩石群",.6,ei(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const Bc=Ut("jupiter","木星","行星",69911,ei(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),Cy=Ut("saturn","土星","行星",58232,ei(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);Ut("uranus","天王星","行星",25362,ei(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");Ut("neptune","海王星","行星",24622,ei(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");xa++;function ya(n,e,t,i,r,s,o,a){Ut(n,e,"卫星",t,K(s,o,1).setLength(r).add(i),a)}ya("io","木卫一",1822,Bc,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");ya("europa","木卫二",1561,Bc,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");ya("ganymede","木卫三",2634,Bc,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");ya("callisto","木卫四",2410,Bc,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");ya("titan","土卫六",2575,Cy,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");Ut("ceres","谷神星","矮行星",470,ei(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");Ut("pluto","冥王星","矮行星",1188,ei(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");Ut("haumea","妊神星","矮行星",800,ei(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");Ut("makemake","鸟神星","矮行星",715,ei(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");Ut("eris","阋神星","矮行星",1163,ei(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");xa++;Ut("voyager","旅行者 1 号","探测器",.003,K(.31,.52,-1).setLength(ca*86400).add(Tm),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const Am=Ut("tris","三体星","行星",8440,K(-.53,.13,-1).setLength(4.37*qt),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");Ut("tri","智子实验场","科幻场景",.012,Am.clone().add(K(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[n,e,t]of[["alpha","南门二 A",85e4],["beta","南门二 B",6e5],["proxima","比邻星",107e3]])Ut(n,e,"恒星",t,Am.clone(),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");Ut("sirius","天狼星","恒星",119e4,K(.82,.47,-1).setLength(8.6*qt),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");Ut("vega","织女星","恒星",164e4,K(-.19,.38,1).setLength(25*qt),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");xa++;const Rm=K(-26e3*qt,0,0);Ut("milky","银河系","棒旋星系",5e4*qt,Rm,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);Ut("hole","人马座 A*","超大质量黑洞",127e5,Rm,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",9.1);Ut("m31","仙女座星系","M31",105e3*qt,K(.52,-.23,-1).setLength(25e5*qt),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");Ut("heic0506a","涡状星系","M51",38e3*qt,K(-.34,.26,-1).setLength(23e6*qt),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");Ut("opo0328a","草帽星系","M104",25e3*qt,K(.87,.12,.44).setLength(29e6*qt),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");Ut("heic0602a","风车星系","M101",85e3*qt,K(-.67,-.32,.98).setLength(21e6*qt),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");Ut("horizon","宇宙的尽头","空间形态想象",1e6*qt,K(.05,.03,-1).setLength(46e9*qt),"可观测宇宙的视界由光传播的时间决定。它并非已发现的实体边界。这里用三种几何模型想象视界之外，距离仅作演示。");function Kn(n){for(const[e,t]of[[qt*1e6,"百万光年"],[qt,"光年"],[ca*86400,"光日"],[gl,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(n>=e*.99999||e===.001)return(n/e).toLocaleString("en-US",{maximumFractionDigits:n/e<10?2:1})+" "+t}const dt=15001320,tt=9543342,Yt=1516082,Nn=13144133,fc=14495780;function Vt(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const r=new em(i);return r.colorSpace=Cn,r.anisotropy=4,r}const gr=n=>new At({color:n});function li(){const n=new Map,e=new Et;function t(c,u,h,g,f,y=0,S=0,d=0){const p=c.index?c.toNonIndexed():c;p.rotateX(y).rotateY(S).rotateZ(d).translate(h,g,f),n.has(u)||n.set(u,[]),n.get(u).push(p)}const i=(c,u,h,g,...f)=>t(new Jt(u,h,g),c,...f),r=(c,u,h,g,f,...y)=>t(new rf(u,h,g,2,f),c,...y),s=(c,u,h,...g)=>t(new wt(u,u,h,24),c,...g),o=(c,u,h,g,...f)=>t(new Tt(1,24,16).scale(u,h,g),c,...f);function a(c,u,h,g){const f=K(...h),y=K(...g),S=y.clone().sub(f),d=new wt(u,u,S.length(),8);d.applyQuaternion(new On().setFromUnitVectors(K(0,1),S.normalize())),t(d,c,...f.lerp(y,.5))}function l(){for(const[c,u]of n){const h=c.isMaterial?c:new Ft({color:c,roughness:c===Nn?.31:.59,metalness:c===Nn?.45:.16});e.add(new Mt(Ty(u),h))}return e}return{put:t,box:i,pad:r,cyl:s,ball:o,rod:a,end:l}}const Lt=Math.PI/2;function of(n,e,t,i){n.fillStyle="#eb2119",n.fillRect(e,t,i,i*2/3),n.fillStyle="#ffdf41";for(const[r,s,o]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){n.beginPath();for(let a=0;a<10;a++){let l=a*Math.PI/5-Lt,c=i*o*(a%2?.42:1);n.lineTo(e+r*i+Math.cos(l)*c,t+s*i+Math.sin(l)*c)}n.fill()}}function Py(){return new Ft({roughness:.5,metalness:.12,map:Vt(1024,512,n=>{n.fillStyle="#e6e8ea",n.fillRect(0,0,1024,512);for(let e=0;e<16;e++)for(let t=0;t<6;t++){const i=(e*37+t*61)%11,r=e*64,s=t*512/6,o=512/6;n.fillStyle=i<2?"#d3d8dd":i<4?"#dfe2e4":i===5?"#f2f2ef":"#e6e8ea",n.fillRect(r,s,64,o),n.strokeStyle="#9aa4af",n.lineWidth=2,n.strokeRect(r,s,64,o),n.fillStyle="#a9b2bb";for(const a of[7,57])for(const l of[8,o-8])n.fillRect(r+a-1,s+l-1,3,3);i===7&&(n.strokeStyle="#77828e",n.strokeRect(r+15,s+20,34,o-40)),i===9&&(n.fillStyle="#c39a4e",n.fillRect(r+12,s+26,40,9))}})})}function Ly(){const{box:n,cyl:e,ball:t,rod:i,put:r,end:s}=li(),o=Py(),a=new Ft({map:Vt(256,512,d=>{d.fillStyle="#8590b7",d.fillRect(0,0,256,512);for(let p=0;p<12;p++)for(let x=0;x<40;x++)d.fillStyle=["#243874","#263992","#1b2861","#304783"][(p*17+x*3)%4],d.fillRect(p*21+2,x*12.7+2,20.4,11.8);d.fillStyle="#c7b68c";for(let p=1;p<5;p++)d.fillRect(0,p*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),l=new At({map:Vt(512,128,d=>{d.fillStyle="#e5e5e4",d.fillRect(0,0,512,128),of(d,8,11,156),d.fillStyle="#161c35",d.font="bold 59px sans-serif",d.fillText("中国空间站",189,72),d.font="21px sans-serif",d.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),c=gr(6811647);function u(d,p,x,v=o){e(v,p,x,d,0,0,0,0,Lt);for(let m of[-1,1])for(let M of[.07,.24,.46])e(M===.24?Yt:tt,p+.04,.085,d+m*(x/2-M),0,0,0,0,Lt);for(let m=0;m<12;m++){const M=m*Math.PI/6;n(tt,x,.035,.045,d,p*Math.cos(M),p*Math.sin(M),M)}}const h=(d,p,x,v)=>r(new wt(p,p,x,56,1,!0),d,0,0,v,Lt);h(o,2.12,17.5,-3.06);for(const d of[-1,1])u(d*2.01,1.56,.44);for(const d of[-1,1]){u(d*6.25,1.63,8),u(d*11.12,1.36,1.8,Nn),u(d*13.1,1.03,2.3),u(d*15.1,.65,1.7,Yt),e(Yt,.4,5,d*17,0,0,0,0,Lt);for(let p=0;p<7;p++)n(p%3?dt:tt,.88,.14,1.52,d*(2.8+p),1.56,0),n(p%2?13817563:dt,.94,1.1,.13,d*(2.7+p),.07,1.6),n(Nn,.07,.07,1.2,d*(3+p),1.9,.3),i(tt,.045,[d*(2.5+p),1.6,0],[d*(3+p),1.9,.3]);r(new an(3.8,.95),l,d*6.1,.12,1.7);for(const p of[-1,1]){const x=d*17.3;for(let v=0;v<3;v++){let m=p*(3.94+5.8*v);n(a,4.15,5.68,.07,x,m,0);for(const M of[-1,1])n(tt,.047,5.76,.095,x+M*2.08,m,0);n(Nn,4.2,.065,.1,x,m+p*2.87,0)}n(tt,.15,18,.15,x,p*9.7,-.12),n(Nn,.46,1.3,.55,x,p*.6,0),t(c,.095,.095,.095,x,p*18.47,.11)}e(tt,.23,2,d*9,2.2,0),t(dt,.84,.22,.84,d*9,3.24,0,.61)}for(const[d,p,x,v]of[[-5.6,1.6,8,o],[-11,2.07,5.4,o],[-14.2,1.55,1.3,Nn],[-17,1.1,4,tt],[2.5,1,2,Nn],[4.4,1.26,2.3,dt],[6.7,1.05,2.5,Yt],[8.4,.98,1,dt]]){d<-12?e(v,p,x,0,0,d,Lt):d>5.6&&h(v,p,x,d);for(let m of[-.47,-.39,.4,.47])h(tt,d<5.6&&d>-12?2.16:p+.07,.105,d+x*m)}for(const d of[-1,1]){for(const p of[-17,4.5])n(tt,5.4,.09,.12,d*4.6,0,p),n(a,4.6,1.77,.05,d*4.2,0,p,.5);for(let p=0;p<2;p++)n(a,4.3,.08,3.56,d*(4.6+p*4.46),0,-11);e(tt,.22,8,d*8,0,-11,0,0,Lt),i(dt,.15,[d*1.58,1.48,-4],[d*3,3,-6]),i(dt,.15,[d*3,3,-6],[d*7,2,-7])}for(let d=0;d<3;d++)r(new Ht(.91+d*.133,.058,8,48),d===1?c:tt,0,0,9.02);r(new Ei(.855,1.18,64),tt,0,0,9.01),r(new Ei(.87,2.12,64),dt,0,0,5.697);const g=new Ft({color:7504540,side:en});h(g,.875,3.38,7.335);for(let d=0;d<7;d++)r(new Ht(.852,.024,8,64),d%3?Yt:c,0,0,8.89-d*.49);for(let d=0;d<8;d++){const p=d*Math.PI/4;n(d%2?gr(13891327):tt,.033,.048,3.22,.836*Math.cos(p),.836*Math.sin(p),7.33,0,0,p)}for(let d=0;d<4;d++){const p=d*Lt;n(c,.44,.09,.06,1.48*Math.cos(p),1.48*Math.sin(p),9.06,0,0,p)}const f=s(),y=new Tt(.13,10,8),S=[[16726832,-19.6,0,0,0],[3735418,19.6,0,0,0],[16777215,0,2.35,-9,1],[16777215,0,-2.35,-9,1]].map(([d,p,x,v,m])=>{const M=new Mt(y,gr(d));return M.position.set(p,x,v),f.add(M),{lamp:M,flash:m}});return f.userData.tick=d=>{const p=d%1.6;for(const{lamp:x,flash:v}of S)x.scale.setScalar(v?p<.07||p>.2&&p<.27?1.5:.35:.8+.25*Math.sin(d*2.6))},f}function Dy(){const{pad:n,cyl:e,ball:t,rod:i,box:r,end:s}=li(),o=gr(7928575),a=new At({map:Vt(192,128,l=>of(l,0,0,192))});n(dt,.54,.64,.37,.14,0,.1,0),t(dt,.26,.265,.265,0,.57,0),t(Yt,.255,.215,.24,0,.57,-.065),t(Nn,.249,.195,.24,0,.57,-.081),e(tt,.235,.07,0,.36,0),n(Yt,.54,.7,.28,.055,0,.07,.21),n(dt,.495,.65,.26,.05,0,.08,.265),n(tt,.4,.27,.04,.015,0,.212,.399),r(a,.25,.16,.012,0,.225,.426);for(let l=0;l<5;l++)r(Yt,.29,.014,.012,0,-.055-l*.026,.401);for(const l of[-1,1]){t(dt,.146,.155,.16,l*.29,.24,0),i(dt,.115,[.31*l,.23,0],[.457*l,-.06,-.08]),i(fc,.119,[.34*l,.17,-.017],[.36*l,.13,-.028]),t(tt,.111,.108,.11,.46*l,-.06,-.08),i(dt,.104,[.46*l,-.06,-.08],[.59*l,-.15,-.305]),t(dt,.09,.092,.145,l*.6,-.16,-.34),n(dt,.24,.46,.25,.096,.148*l,-.336,0,0,0,l*.12),t(tt,.116,.12,.12,l*.18,-.534,.025),n(dt,.212,.37,.21,.067,.2*l,-.67,.135,-.55,0,l*.1),e(fc,.11,.045,l*.2,-.71,.16,-.55),n(dt,.216,.19,.34,.045,l*.22,-.85,.17,-.5),n(Yt,.22,.05,.35,.015,l*.22,-.94,.202,-.5),e(tt,.077,.53,.302*l,.04,.25),e(Yt,.085,.125,.302*l,-.187,.25),e(o,.089,.03,.302*l,-.237,.25),r(o,.048,.022,.03,.173*l,-.164,.405);for(let c=0;c<5;c++)e(12830407,.125,.018,l*.149,-.32-c*.035,0)}return s()}function Iy(n){const{put:e,box:t,cyl:i,rod:r,end:s}=li(),o=11765828,a=2435129;for(let x=0;x<24;x++){const v=x*Math.PI/12,m=Math.cos(v),M=Math.sin(v),E=T=>[T*m,.82+.523*T*T*.205-.852*T*M,.852*T*T*.205+.523*T*M];r(tt,.009,E(.16),E(.9)),r(tt,.009,E(.9),E(1.84)),x%6===3&&r(tt,.025,E(1.8),[0,1.69,1.53]),t(x%3?o:a,.216,.39,.076,.93*m,.038,.93*M,0,Lt-v);for(let T=0;T<3;T++)t(tt,.17,.015,.02,.975*m,.22-T*.06,.975*M,0,Lt-v);i(tt,.006,.01,.224*m,.05+.224*M,1.119,Lt)}e(new Ht(1.84,.026,8,88),tt,0,1.183,.592,1.02-Lt);for(let x=0;x<4;x++)i(x%2?Nn:a,.094-x*.01,.085,0,1.747+x*.046,1.624+x*.073,1.02);for(let x of[-1,1]){for(let v=0;v<3;v++){const m=(M,E)=>[x*(.83+M*.21),.19*Math.sin(E*2.094),.19*Math.cos(E*2.094)];for(let M=0;M<11;M++)r(tt,.012,m(M,v),m(M+1,v)),r(o,.011,m(M,v),m(M+1,v+1));t(a,.24,.23,.31,x*3.54,.27-v*.195,.24),i(tt,.09,.17,x*3.54,.27-v*.195,.45,Lt),i(397353,.073,.018,x*3.54,.27-v*.195,.54,Lt)}for(let v=0;v<9;v++)t(v%2?tt:o,.14,.022,.012,x*.345,-.155+v*.048,1.077);for(let v=0;v<4;v++)r(v%2?tt:Nn,.007,[x*.46,.19-v*.027,1.02],[x*.675,-.26,.78])}for(let x=0;x<3;x++){const v=-2.98-x*.49;i(a,.189,.46,v,0,0,0,0,Lt),i(gr(5380104),.193,.12,v,0,0,0,0,Lt);for(let m=0;m<10;m++)t(tt,.442,.025,.55,v,0,0,m*.314)}for(let x=0;x<32;x++){const v=(m,M)=>[-.7-m*.262,.23+m*.127+M*.074,-m*.0625];r(tt,.009,v(x,1),v(x+1,1)),r(tt,.007,v(x,x%2),v(x+1,1-x%2))}const l=[];for(let x=0;x<24;x++)l.push(new Ee(x*.08,(x*.08)**2*.205));e(new Bi(l,72),new Ft({color:dt,roughness:.58,metalness:.14,side:$t}),0,.82,0,1.02),i(Yt,.92,.67,0,.05,0),i(Nn,.96,.12,0,.36,0),i(Nn,.96,.08,0,-.28,0),t(Yt,.93,.55,.52,0,.04,.805);const c=new Ft({color:14198856,metalness:.84,roughness:.24});i(c,.236,.072,0,.05,1.08,Lt),e(new Ht(.226,.014,10,64),c,0,.05,1.116);for(let x=0;x<16;x++){const v=x*Math.PI/8;i(tt,.0065,.018,.227*Math.cos(v),.05+.227*Math.sin(v),1.124,Lt)}const u=new bs(.214,72),h=u.attributes.uv;for(let x=0;x<h.count;x++)h.setXY(x,.238+(h.getX(x)-.5)*.456,.51+(h.getY(x)-.5)*.807);const g={value:0},f=new En({uniforms:{pic:{value:n},time:g},vertexShader:`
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
      }`});e(u,f,0,.05,1.119);for(let x of[-1,1]){r(dt,.032,[x*1.4,1.13,.54],[0,1.69,1.53]),r(tt,.016,[x*.53,-.19,0],[x*4,-3.55,.5]);for(let v=0;v<3;v++)r(tt,.018,[x*.8,.21*Math.cos(v*2),.19*Math.sin(v*2)],[x*3.14,0,0]);for(let v=0;v<12;v++)r(tt,.013,[x*(.92+.18*v),-.13,0],[x*(1.13+.18*v),.13,0])}i(Nn,.115,.26,0,1.69,1.53,1.02);for(let x=0;x<15;x++)i(Yt,.21,.079,-2.73-.098*x,0,0,0,0,Lt);for(let x=0;x<3;x++)t(Nn,.31,.25,.56,2.82+x*.32,0,0);r(tt,.025,[-.7,.23,0],[-9.1,4.3,-2]);const y=s(),S=new At({color:8189439,transparent:!0,opacity:0,blending:Ji,depthWrite:!1,side:$t}),d=new Mt(new Ei(.22,.28,48),S);d.position.set(0,1.78,1.68),d.rotation.x=1.02-Lt,y.add(d);const p=new Mt(new Tt(.032,12,8),gr(7927295));return p.position.set(0,1.84,1.76),y.add(p),y.userData.pingAt=-1/0,y.userData.tick=x=>{g.value=x,p.scale.setScalar(.8+.35*Math.sin(x*3.2));const v=x-y.userData.pingAt;if(d.visible=v>=0&&v<2.4,d.visible){const m=v/2.4;d.scale.setScalar(1+m*14),d.position.set(0,1.78+m*1.8,1.68+m*2.8),S.opacity=(1-m)*(1-m)*.85}},y}function Uy(){const{box:n,pad:e,cyl:t,ball:i,end:r}=li(),s=gr(5369087);e(dt,.46,.54,.31,.1,0,-.455,.1),e(tt,.43,.58,.24,.046,0,-.45,.31);for(const Z of[-1,1])t(dt,.079,.49,.236*Z,-.47,.32),t(Yt,.06,.062,.236*Z,-.742,.32);e(Yt,.39,.2,.145,.04,0,-.36,-.075),e(tt,.36,.165,.135,.023,0,-.36,-.097),e(Yt,.228,.15,.092,.019,0,-.335,-.14);for(let Z=0;Z<6;Z++)n(s,.021,.006,.034,(Z-2.5)*.031,-.257,-.15);for(const Z of[-1,1])t(Yt,.029,.038,Z*.154,-.275,-.118),t(s,.025,.012,Z*.154,-.252,-.118),i(dt,.115,.12,.12,Z*.235,-.275,.049);const o=r(),a=li();for(const Z of[-1,1]){const{rod:Q,cyl:z,ball:se,pad:Y,box:ee}=a;Q(dt,.105,[Z*.111,-.625,.06],[Z*.174,-1.014,-.163]);for(let ve=0;ve<6;ve++)z(ve===4?fc:tt,.109,.015,Z*(.14+ve*.005),-.82-ve*.03,-.045-ve*.016,.52);se(Yt,.1,.123,.118,Z*.175,-1.022,-.17),Y(dt,.215,.17,.162,.047,Z*.174,-1.02,-.222,.24),Q(dt,.097,[Z*.176,-1.06,-.163],[Z*.21,-1.38,-.46]),z(fc,.1,.044,Z*.202,-1.31,-.399,.74),Y(dt,.218,.204,.348,.063,Z*.216,-1.445,-.525,.34),Y(Yt,.227,.057,.354,.018,Z*.216,-1.547,-.542,.34);for(let ve=0;ve<4;ve++)ee(tt,.14,.014,.014,Z*.216,-1.324-ve*.008,-.54-ve*.023)}const l=a.end();l.position.set(0,-.625,.06);for(const Z of l.children)Z.position.sub(l.position);o.add(l);const c=new wt(1,1,1,16),u=new yr(c,new Ft({roughness:.7}),12);u.frustumCulled=!1,u.instanceMatrix.setUsage(xr);const h=new yr(new Tt(1,16,12),u.material,4);h.frustumCulled=!1,h.instanceMatrix.setUsage(xr),o.add(u,h);const g=[-1,1].map(Z=>{const{pad:Q,ball:z,end:se}=li();Q(dt,.104,.083,.12,.037,0,0,0),Q(Yt,.082,.013,.064,.006,0,.043,0);for(let ee=0;ee<4;ee++)z(dt,.014,.028,.052,.023*(ee-1.5),-.006,-.078+.007*Math.abs(ee-1.5));z(dt,.026,.026,.047,-Z*.05,-.01,-.024,.2,Z*.5);const Y=se();return o.add(Y),Y}),f=new Xt,y=new it,S=K(0,1),d=K(),p=K(),x=K(),v=K(),m=K();let M=0;function E(Z,Q,z,se){f.position.lerpVectors(Z,Q,.5),f.quaternion.setFromUnitVectors(S,d.subVectors(Q,Z).normalize()),f.scale.set(z,Z.distanceTo(Q)+.012,z),f.updateMatrix(),u.setMatrixAt(M,f.matrix),u.setColorAt(M++,y.setHex(se))}function T(Z,Q,z,se){f.position.copy(Q),f.scale.setScalar(z),f.updateMatrix(),h.setMatrixAt(Z,f.matrix),h.setColorAt(Z,y.setHex(se))}const C=K(),_=new On,b=K(),w=K(),R=K(),D=K(),F=K(),L=[K(-.75,-1,.45).normalize(),K(.75,-1,.45).normalize()],O=new wn(0,0,0,"YXZ");let X=0,k=0,te=0,le=0;o.userData.pose=(Z,Q,z,se,Y,ee=0,ve)=>{Y?o.quaternion.copy(Y):o.quaternion.identity(),_.copy(o.quaternion).invert(),b.copy(Q).applyQuaternion(_);const de=we.smoothstep(-b.y,.22,.96),Te=se&&ve;Te&&w.copy(ve).applyQuaternion(_);const He=Te?w:b,je=we.smoothstep(Math.hypot(He.x,He.z),.32,.62),U=Math.atan2(-He.x,-He.z),Qe=Te||!Y?U:U*we.smoothstep(Math.abs(U),.23,1.36),Pe=1-Math.exp(-ee*5),ze=Math.atan2(Math.sin(Qe-X),Math.cos(Qe-X))*Pe;X+=(Te?we.clamp(ze,-2.4*ee,2.4*ee):ze)*je,k+=((Te?-.48+.53*w.y:-.13*de)-k)*Pe,le+=((Te?0:de)-le)*Pe,l.rotation.x=.51*le,l.visible=b.y<-.18,te+=((Te?-.15*w.x*je:0)-te)*Pe,o.position.set(0,-.27,.062+.234*le).applyAxisAngle(S,X).applyQuaternion(o.quaternion).add(Z),o.quaternion.multiply(_.setFromEuler(O.set(k,X,te))),o.position.sub(C.set(0,-.27,.048).applyQuaternion(o.quaternion));for(const V of o.children)V.isMesh&&V!==u&&V!==h&&(V.visible=b.y<-.18);o.updateMatrixWorld(!0),_.copy(o.quaternion).invert(),M=0;for(let V=0;V<2;V++){const xe=V===0?-1:1,ae=z?.children[V];v.set(xe*.235,-.27,.048),g[V].visible=!ae?.visible,ae?.visible?(p.copy(ae.userData.wrist),o.worldToLocal(ae.localToWorld(p)),F.copy(ae.userData.toward).transformDirection(ae.matrixWorld).applyQuaternion(_)):(p.set((.42+.09*de)*xe,-.61,-.29+.095*de),g[V].rotation.set(-.18,xe*.32,xe*-.46),F.set(0,0,-1).applyQuaternion(g[V].quaternion),g[V].position.copy(p).addScaledVector(F,.045)),R.subVectors(p,v);const be=R.length();be<1e-5?R.set(0,0,-1):R.divideScalar(be),v.addScaledVector(R,.065*we.smoothstep(be,.49,.71));const Ke=Math.max(1e-5,v.distanceTo(p)),mt=.33,I=Math.max(.3,mt-Ke*.5),A=Ke>mt+I?Ke*mt/(mt+I):(mt**2-I**2+Ke*Ke)/(2*Ke),j=Math.sqrt(Math.max(0,mt**2-A**2)),ne=L[V];D.set(xe*.89,-.97,.59).addScaledVector(F,-.65),D.addScaledVector(R,-D.dot(R)).normalize(),ne.lerp(D,1-Math.exp(-ee*18)),ne.addScaledVector(R,-ne.dot(R)).normalize(),ne.lengthSq()<.01&&ne.crossVectors(R,Math.abs(R.y)<.9?S:d.set(0,0,1)).normalize(),x.copy(v).addScaledVector(R,A).addScaledVector(ne,j),E(v,x,.083,dt),E(v,m.lerpVectors(v,x,.3),.085,tt),E(m.lerpVectors(v,x,.35),q.lerpVectors(v,x,.43),.086,665e4),T(V*2,x,.085,tt),E(x,p,.067,dt),E(m.lerpVectors(x,p,.76),q.lerpVectors(x,p,.94),.071,Yt),E(m.lerpVectors(x,p,.8),q.lerpVectors(x,p,.85),.072,tt),T(V*2+1,p,.068,Yt)}u.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0,u.instanceColor.version===0&&(u.instanceColor.needsUpdate=h.instanceColor.needsUpdate=!0)};const q=K();return o}function Ny(n){const e=Vt(2048,2048,i=>{function r(c,u,h,g,f){i.fillStyle=f,i.fillRect(c,u,h,g)}function s(c,u,h,g,f){i.fillStyle=f,i.font="bold "+g+"px system-ui",i.fillText(c,u,h)}function o(c,u,h,g){for(let f=0;f<g;f++){r(c,u+9*f,h,6,"#63717e"),r(c,u+9*f,h,2,"#2a3544");for(let y=32;y<h;y+=44)r(c+y,u+9*f,4,6,"#acb9bf")}}function a(c,u,h,g){r(c,u,h,g,"#71808c"),r(c+2,u+3,h-4,g-5,"#faf9f5");const f=i.createLinearGradient(0,u,0,u+g);for(const[y,S]of[[0,"#aebbc5"],[.05,"#f5f5ef"],[.88,"#dfe4e6"],[1,"#a9b5c2"]])f.addColorStop(y,S);r(c+4,u+6,h-8,g-9,f);for(const y of[c+12,c+h-12])for(const S of[u+13,u+g-14])i.beginPath(),i.arc(y,S,4,0,Math.PI*2),i.fillStyle="#869298",i.fill(),r(y-2,S-1,5,2,"#40505b")}const l=["环境控制","热控系统","在轨维护","空间材料","生物培养","科学载荷","应急设备","通信系统","饮水装置","医监医保","食品储存","乘组用品"];for(let c=0;c<16;c++){if(i.save(),i.translate(c%4*512,Math.floor(c/4)*512),r(0,0,512,512,"#647684"),c<12){a(2,2,508,508);const u=c===6?"#c43d29":c>7?"#167d84":"#215b96";if(r(21,23,470,52,u),s("TH  "+(c+1).toString().padStart(2,"0")+"   /   "+l[c],31,60,28,"white"),c%3===0)for(let h=0;h<3;h++)a(19,88+h*121,306,115),o(45,114+h*121,110,6),r(188,133+h*121,85,20,"#536778"),r(192,136+h*121,77,9,"#aec4d3");else if(c%3===1){r(32,96,291,337,"#8a959e");for(let h=0;h<4;h++)for(let g=0;g<3;g++){const f=44+h*69,y=116+g*102;r(f,y,55,69,"#1e3043"),r(f+9,y+14,38,14,g===2?"#e6a13b":"#68ecc6"),s("K"+(g*4+h+1),f+9,y+55,18,"#dcecf6")}}else{a(19,91,306,346),r(55,130,214,172,"#f6f6ef"),s("操作规程",73,165,22,u);for(let h=0;h<8;h++)r(75,179+h*14,164-h%3*20,4,"#94a2ad");o(60,337,211,7)}a(337,91,154,348),o(359,122,106,9);for(let h=0;h<2;h++){const g=263+h*102;r(355,g,118,50,"#4a5a69"),r(363,g+8,102,16,"#adbabe"),s(h?"备用":"电源",396,g-8,17,"#314763")}for(let h=0;h<53;h++)r(346+h*2.4,456,h%3===0?3:1,25,"#354656");s("CSS  /  "+(c+21)+"B",31,485,18,"#536377")}else if(c<14){for(let u=0;u<3;u++){a(2+u*170,2,168,508);for(const h of[41,370])o(20+u*170,h,131,11);r(32+u*170,223,106,56,"#a0acb8"),r(44+u*170,234,82,23,"#4d5e6d"),r(44+u*170,247,82,16,"#dbe3e5")}if(c===13)for(let u=0;u<32;u++)r(0,u*16,512,7,"#72879d70")}else if(c===14){r(0,0,512,512,"#dddace");for(let u=0;u<512;u+=12)r(u,0,1,512,"#c9c6ba"),r(0,u,512,2,"#e9e6d8");r(74,105,364,306,"#f6f4ed"),r(82,113,348,290,"#2d5481"),r(88,121,336,273,"#f6f4ed"),s("天和   /   TIANHE",116,190,32,"#1e4774"),s("在轨物资",116,273,56,"#1e4774");for(let u=0;u<69;u++)r(118+u*4,300,u%3===0?5:2,60,"#26394d")}else{r(0,0,512,512,"#d1dae2");for(let u=0;u<6;u++)for(let h=0;h<14;h++){const g=h*36+5,f=u*79+24;r(g,f,32,66,"#1d2c3a"),r(g+2,f+2,28,56,"#455361"),s(String.fromCharCode(65+(u*14+h)%26),g+7,f+36,18,"white")}}i.restore()}}),t=new At({map:e});return(i,r,s,...o)=>{const a=new an(r,s),l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,(i%4+.008+.984*l.getX(c))/4,(3-Math.floor(i/4)+.008+.984*l.getY(c))/4);n(a,t,...o)}}function Fy(){const{box:n,put:e,rod:t,cyl:i,pad:r,end:s}=li(),o=2118806,a=gr(14875391),l=gr(3931608),c=new At({map:Vt(512,320,v=>{v.fillStyle="#062241",v.fillRect(0,0,512,320),v.fillStyle="#1484c1",v.fillRect(0,0,512,52),v.fillStyle="white",v.font="bold 27px sans-serif",v.fillText("天和  /  TIANGONG    ·    01",18,36);for(let m=0;m<6;m++){v.fillStyle=m%2?"#17456a":"#123657",v.fillRect(10,66+40*m,490,36),v.fillStyle="#62ffe3",v.font="23px monospace",v.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][m],24,92+40*m);for(let M=0;M<60;M++)v.fillRect(251+3.8*M,82+40*m+9*Math.sin(.26*M+m),3,3)}})}),u=new At({map:Vt(512,100,v=>{v.fillStyle="#132d54",v.fillRect(0,0,512,100),of(v,15,12,110),v.fillStyle="white",v.font="bold 42px sans-serif",v.fillText("天和   TIANHE",160,65)})}),h=Ny(e),g=14840878,f=5990523,y=14210503,S=new At({map:Vt(768,480,v=>{v.fillStyle="#092438",v.fillRect(0,0,768,480),v.fillStyle="#17799e",v.fillRect(0,0,768,60),v.font="bold 30px sans-serif",v.fillStyle="#fff",v.fillText("轨道跟踪     /     TIANHE     +  410 km",26,42);for(let m=0;m<23;m++)for(let M=0;M<11;M++)v.fillStyle="#16526c",v.fillRect(22+32*m,80+32*M,30,30);for(let m=0;m<720;m++){const M=240-126*Math.sin(m*.012);v.fillStyle="#ffca60",v.fillRect(22+m,M,4,5),v.fillStyle="#7bdcd0",v.fillRect(22+m,240-126*Math.sin(m*.012+1.7),3,4)}v.fillStyle="white",v.fillRect(367,337,19,19),v.fillText("遥测正常        7.67 km/s       41.5°",26,460)})}),d=(v,m,...M)=>e(new qi(new mr(M.map(E=>K(...E))),22,m,6,!1),v,0,0,0);for(const v of[-1,1]){n(f,.08,3.28,18,v*1.74,0,-3),n(f,3.46,.08,18,0,v*1.61,-3);for(const m of[-1,1]){n(tt,.52,.54,18,v*1.49,m*1.37,-3,0,0,Math.PI/4);for(let M=0;M<3;M++){const E=v*(1.19+M*.064),T=m*(1.14-M*.054);t([o,dt,f][M],.023,[E,T,6],[E,T,-12])}}for(let m=0;m<10;m++){const M=5-m*1.69,E=m<2?0:m<5?1:2,T=m===1&&v===1||m===3&&v>0||m===6&&v<0||m===9,C=v<0?m===2||m===8:m===4||m===6;for(let _=0;_<3;_++){const b=(_-1)*.76;for(let w=0;w<2;w++){const R=M+(w-.5)*.807;n(dt,.14,.738,.795,v*1.59,b,R),h(4*E+(m+_+2*w+(v===1?1:0))%4,.783,.722,v*1.517,b,R,0,-v*Lt);for(const D of[-1,1])n(tt,.084,.037,.035,v*1.476,b+D*.095,R+.29);n(o,.04,.224,.04,v*1.424,b,R+.29)}if(_===1){n(tt,.11,.235,.38,v*1.462,b+.095,M-.4),n(Yt,.04,.2,.34,v*1.392,b+.095,M-.4);for(let w=0;w<4;w++)n(w===3?l:g,.033,.029,.043,v*1.363,b+.155,M-.5+w*.068),i(tt,.02,.04,v*1.355,b+.058,M-.5+w*.068,0,0,Lt)}}n(13095897,2.16,.07,1.61,0,v*1.535,M),h(v>0?12:13,2.14,1.626,0,v*1.496,M,v*Lt);for(const _ of[-1,1]){n(_>0?a:o,.158,.06,1.59,v*1.07,_*1.394,M,0,0,-v*_*.6),n(dt,.115,.1,.065,v*1.19,_*1.15,M-.58),t(o,.023,[v*.88,_*1.356,M-.5],[v*.88,_*1.356,M+.5]);for(const b of[-1,1])t(tt,.025,[v*.88,_*1.355,M+b*.49],[v*.88,_*1.5,M+b*.49])}if(T)for(let _=0;_<(m===3?2:1);_++){const b=-.78+_*.625;r(y,.39,.6,.8,.055,v*1.298,b,M),h(14,.63,.44,v*1.1,b,M,0,-v*Lt),h(14,.304,.38,v*1.3,b,M+.401);for(const w of[-1,1])n(dt,.42,.61,.055,v*1.298,b,M+.265*w);n(o,.032,.08,.38,v*1.081,b+.22,M)}if(v<0&&m===3){r(dt,.415,.77,1.18,.044,-1.303,-.23,M),n(1520715,.061,.56,1.03,-1.091,-.21,M),n(a,.23,.034,1.03,-1.015,.065,M);for(const _ of[-1,1])n(tt,.25,.61,.033,-1.01,-.216,M+_*.517);for(let _=0;_<5;_++){const b=M+(_-2)*.187;i(o,.079,.115,-.976,-.419,b);for(let w=0;w<4;w++){const R=w*1.571+_,D=[-.977+Math.cos(R)*.05,-.175+.067*Math.sin(_*3+w),b+.07*Math.sin(R)];t(7316295,.007,[-.976,-.36,b],D),e(new Tt(1,8,5).scale(.055,.014,.033),w%2?9357407:5746025,...D,0,R,.53)}}n(dt,.258,.063,1.08,-1.01,-.51,M),n(o,.026,.039,1.07,-.884,-.356,M)}if(C){const _=-v*.83;n(Yt,.62,.423,.046,v*1.192,.102,M,0,_),e(new an(.58,.373),v>0?S:c,v*1.173,.105,M+.019,0,_),n(tt,.61,.034,.362,v*1.051,-.124,M+.13,0,_),h(15,.551,.22,v*1.042,-.104,M+.131,-Lt,_),d(Yt,.012,[v*1.29,-.12,M+.2],[v*1.305,-.38,M+.42],[v*1.22,-.48,M+.21],[v*1.397,.06,M-.42])}if(m%3!==0)for(let _=0;_<3;_++)d([f,dt,g][_],.014,[v*1.32,1.07,M+.805],[v*(1.21+_*.05),.89-_*.08,M+.29],[v*(1.22+_*.06),.72-_*.084,M-.17],[v*1.45,.906-_*.074,M-.58]);if(m===2&&v>0||m===7&&v<0){r(dt,.19,.63,.88,.028,v*1.395,.2,M);for(let _=0;_<3;_++){const b=M+.235*(_-1);i(f,.085,.17,v*1.276,.26,b,0,0,Lt),i([o,g,tt][_],.078,.1,v*1.181,.26,b,0,0,Lt),d(_===1?o:y,.033,[v*1.13,.26,b],[v*1.03,.18,b],[v*1.07,-.33-_*.07,b-.18],[v*1.43,-.57,b-.22])}}if(m===7&&v<0){r(6390955,.31,1.72,1.27,.117,-1.316,-.104,M),r(dt,.18,.38,.79,.08,-1.17,.467,M);for(let _=0;_<7;_++)r(12964315,.18,.149,.83,.045,-1.15,.169-_*.157,M);for(const _ of[-1,1])n(o,.04,1.3,.062,-1.042,-.246,M+_*.313),n(g,.039,.095,.113,-1.02,-.15,M+_*.313)}if(m===4&&v<0||m===7&&v>0){r(dt,.55,.063,.98,.019,v*1.236,-.36,M);for(let _=0;_<4;_++){const b=M+(_-1.5)*.207;i(tt,.074,.24,v*1.21,-.2,b),i(_%2?o:g,.078,.039,v*1.21,-.065,b),i(dt,.075,.097,v*1.21,-.195,b)}t(o,.015,[v*1.103,-.17,M-.46],[v*1.103,-.17,M+.46])}}}for(const v of[5.68,-3.2,-11.6]){for(const m of[-1,1])n(dt,.64,3.2,.18,m*1.41,0,v),n(dt,2.42,.57,.18,0,m*1.37,v);for(let m=0;m<4;m++)e(new Ht(1.05+m*.075,.061,8,56),[o,dt,tt,dt][m],0,0,v);for(let m=0;m<24;m++){const M=m*Math.PI/12,E=Math.cos(M),T=Math.sin(M);i(f,.035,.17,1.136*E,1.136*T,v+.063,Lt),i(dt,.019,.025,1.136*E,1.136*T,v+.154,Lt),m%3===1&&(n(tt,.095,.139,.151,1.024*E,1.024*T,v+.071,0,0,M),n(g,.058,.109,.074,1.017*E,1.017*T,v+.175,0,0,M))}for(const m of[-1,1]){e(new Ht(.932,.028,6,19,.66),o,0,0,v+.216,0,0,m===1?-.33:Math.PI-.33);for(const M of[-.297,.297])t(tt,.022,[.89*m,M,v+.216],[1.06*m,M,v+.08]);for(let M=0;M<3;M++)n(M===2?l:a,.065,.09,.04,m*(1.07+M*.093),.74,v+.11)}e(new an(1.13,.219),u,0,1.285,v+.16)}i(tt,1.7,.08,0,0,-11.81,Lt),i(o,.7,.09,0,0,-11.7,Lt),i(Yt,.6,.1,0,0,-11.64,Lt),e(new an(.78,.48),S,0,0,-11.565);for(let v=0;v<2;v++){const m=v?-5.61:.54;for(const M of[-1,1]){const E=M*.24;n(f,.32,.078,.52,E,-1.442,m),d(o,.034,[E-.13,-1.4,m],[E-.12,-1.27,m],[E+.12,-1.27,m],[E+.13,-1.4,m])}}const p=s(),x=new Mt(new Tt(.014,8,6),l);return p.add(x),p.userData.tick=v=>{const m=v*.052%1*720;x.position.set((m-362)*.78/768,.126*Math.sin(m*.012),-11.549)},p}function zy(n,e){const t=new Et,{put:i,ball:r,end:s}=li(),o=new Ft({color:14477554,roughness:.14,metalness:.88,side:$t}),a=new Ft({color:[792356,1316648,1120806][e],metalness:.78,roughness:.18,side:$t}),l=new Ft({color:9413560,metalness:.72,roughness:.28}),c=new Ft({color:14203260,metalness:.82,roughness:.22}),u=new At({color:n}),h=new At({color:n,transparent:!0,opacity:.48,blending:Ji,depthWrite:!1});function g(w,R,D,F){const L=new mr(D.map(Z=>K(...Z))),O=4*(F.length-1),X=new qi(L,O,1,10,!1),k=X.attributes.position,te=X.attributes.normal,le=K(),q=K();for(let Z=0;Z<=O;Z++){L.getPointAt(Z/O,le);const Q=Math.min(F.length-2,Math.floor(Z/4)),z=we.lerp(F[Q],F[Q+1],Z/4-Q);for(let se=Z*11;se<Z*11+11;se++)q.fromBufferAttribute(te,se).multiplyScalar(z).add(le),k.setXYZ(se,q.x,q.y,q.z)}X.computeVertexNormals(),w.put(X,R,0,0,0)}const f={put:i},y=li();function S(w,R,D=1,F=.76){i(new Bi(w.map(([L,O])=>new Ee(L,O)),40).scale(D,1,F),R,0,0,0)}S([[.002,.04],[.028,.075],[.062,.16],[.054,.29],[.046,.39],[.078,.46],[.056,.495],[.024,.515]],a),S([[.034,.475],[.095,.46],[.106,.488],[.066,.525],[.036,.548],[.022,.56]],o,1.06,.78);for(const w of[-1,1]){for(const[O,X,k]of[[.14,o,.0032],[.36,c,.0022],[.62,l,.0028]]){const te=[.08,.18,.31,.42,.49].map(le=>{const q=.038+.048*Math.sin((le-.04)*5.1),Z=.18+O*1.15;return[w*q*Math.sin(Z),le,q*.78*Math.cos(Z)]});g(f,X,te,[5e-4,k,k,8e-4])}const R=[.12,.22,.33,.43,.48].map(O=>{const X=.041+.047*Math.sin((O-.04)*5.1);return[w*X*.38,O,X*.79]});g(f,u,R,[3e-4,.0018,.0022,.0012,4e-4]);const D=[w*.098,.462,-.005],F=[w*.136,.332,.038],L=[w*.076,.368,.168];g(f,a,[D,[w*.126,.398,.014],F],[.015,.019,.015,.011]),r(c,.013,.013,.013,...F),g(y,o,[F,[w*.118,.344,.106],L],[.011,.015,.013,.009,.008]),g(y,u,[[w*.142,.344,.052],[w*.122,.356,.108],[w*.084,.376,.162]],[3e-4,.0015,4e-4]),y.ball(c,.011,.01,.008,...L,0,-w*.45);for(const O of[-1,0,1]){const X=O===-1,k=.064+.014*O,te=.182+.006*O,le=[[w*k,.368,te-.008],[w*(k-.005),.374,te+.009],[w*(k-.012+.005*O),X?.39:.381,te+.026],[w*(k-.021+.007*O),X?.398:.395-.005*O,te+(X?.032:.046-.005*O*O)]];g(y,a,le,[.0038,.0042,.003,.0016]),g(y,o,le.slice(0,3),[.0042,.0048,.0034]),y.ball(u,.0028,.0032,.0028,...le[3])}}i(new la(.016,0),u,0,.432,.064),i(new Ht(.032,.0018,6,32),c,0,.432,.061);const d=[];for(let w=0;w<2;w++){const R=new Mt(new Ht(.052+w*.028,.0022,6,48),w?h:u);R.rotation.x=Math.PI/2,R.position.y=.026-w*.016,t.add(R),d.push(R)}const p=y.end(),x=new Et;x.position.set(0,.332,.038),p.position.copy(x.position).negate(),x.add(p),t.add(x);const v=new Et;v.position.set(0,.415,.225).sub(x.position);const m=new Mt(new la(.017,0),u),M=new Mt(new Ht(.034,.0016,6,36),c),E=new Mt(new Ht(.044,.0013,6,36),h);E.rotation.x=Math.PI/2.4,v.add(m,M,E),x.add(v),t.add(s());const T=li();T.ball(o,.051,.086,.058,0,.012,0),T.ball(a,.044,.068,.038,0,.008,.031);for(const w of[-1,1])for(let R=0;R<3;R++){const D=[.006,.016,.027,.036].map((F,L)=>{const O=.014+.005*L-.011*R;return[w*F,O,.032+.038*Math.sqrt(Math.max(.02,1-(F/.046)**2-((O-.008)/.068)**2))]});g(T,u,D,[3e-4,R===0?.0024:.0012,8e-4,2e-4])}T.ball(c,.004,.028,.006,0,.066,.042),T.ball(u,.0022,.018,.004,0,.065,.047);const C=new Mt(new Ht(.082,.0022,6,48),c);C.position.set(0,.032,-.024),C.rotation.x=.32;const _=T.end();_.add(C),_.position.y=.575,t.add(_);const b=new it(n);return t.userData.animate=(w,R)=>{const D=w*.78+e*2.1;t.position.y=-.46+.018*Math.sin(D)+.065*R,x.rotation.x=-.08*Math.sin(D)-.44*R,m.rotation.set(D*1.3,D*2.1,0),M.rotation.set(D*1.6,D*.9,0),E.rotation.set(-D*1.1,D*1.8,0),v.position.y=.083+.012*Math.sin(D*2)+.03*R,v.scale.setScalar(1+.45*R),_.rotation.set(.12-.48*R+.02*Math.sin(D),.09*Math.sin(D*.45),0),C.rotation.z=w*.35+e;for(let F=0;F<d.length;F++)d[F].scale.setScalar(1+.08*Math.sin(D*2+F)+.25*R);u.color.copy(b).multiplyScalar(.85+.18*Math.sin(D*1.5)+R*1.1)},t}const Oy=["猜想一 · 无限延伸　穿过星系织成的网，更远处也许还有同样的星空。","猜想二 · 有限无边　想象沿球面前进，不遇到墙，也能绕回原处。","猜想三 · 周期空间　如果相对的面相连，远方也许是同一星系的多重影像。"];let qo;function Cm(){qo||(qo=new Image,qo.src="./maps/pale-blue-dot.jpg")}function ky(n,e){const t=new Et;n.add(t);const i=K();let r=0,s;if(e==="pale"){Cm();const a=Vt(1584,1568,()=>{}),l=new Mt(new an(10.1,10),new At({map:a}));t.add(l),l.position.set(0,.64,-11);const c=new Mt(new Ei(.13,.142,64),new At({transparent:!0,color:16768926}));c.position.set(.95,.44,-10.97),t.add(c);const u=Vt(1024,92,f=>{f.fillStyle="white",f.font="500 31px system-ui",f.textAlign="center",f.fillText("VOYAGER 1    /    1990.02.14     ·     NASA / JPL-Caltech",512,60)}),h=new Mt(new an(6.9,.62),new At({map:u,transparent:!0}));h.position.set(0,4.49,-10.98),t.add(h);let g=!1;s=f=>{!g&&qo.naturalWidth&&(a.image.getContext("2d").drawImage(qo,0,0,1584,1568),a.needsUpdate=!0,g=!0),c.visible=g&&f<9,c.material.opacity=Math.min(1,Math.max(0,(f-1)*.8),Math.max(0,9-f)),c.scale.setScalar(1+2.2*Math.exp(-f*.85)),t.scale.setScalar(.99)}}else{let u=function(_,b,w,R){const D=new Rt;D.setAttribute("position",new ot(_,3)),D.setAttribute("color",new ot(b,3));const F=new so(D,new ps({map:c,size:w,vertexColors:!0,blending:Ji,transparent:!0,depthWrite:!1}));return F.frustumCulled=!1,F.material.onBeforeCompile=L=>{L.uniforms.travel={value:i},L.uniforms.period={value:R},L.uniforms.center={value:F.position},L.vertexShader=`uniform vec3 travel,period,center;
`+L.vertexShader.replace("#include <begin_vertex>",`
            mat3 spin=mat3(modelMatrix);
            vec3 delta=mod(spin*position+center-travel+.5*period,period)-.5*period;
            vec3 transformed=transpose(spin)*(delta-center);
            vec3 edge=abs(delta)/period;
            vColor*=1.-smoothstep(.37,.499,max(edge.x,max(edge.y,edge.z)));
          `).replace("#include <logdepthbuf_vertex>",`
            gl_PointSize=min(gl_PointSize,92.);
            #include <logdepthbuf_vertex>
          `)},t.add(F),F};var o=u;let a=3432;const l=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,c=Vt(64,64,_=>{const b=_.createRadialGradient(32,32,0,32,32,32);for(const[w,R]of[[0,1],[.09,.91],[.2,.4],[.45,.1],[1,0]])b.addColorStop(w,"rgba(255,255,255,"+R+")");_.fillStyle=b,_.fillRect(0,0,64,64)}),h=[],g=[],f=[],y=[],S=Array.from({length:382},()=>K(l()-.5,l()-.5,l()-.5).multiplyScalar(110)).filter(_=>_.length()<55);S.push(K(0,1,-31),K(-9,5,-38),K(7,-5,-40),K(12,9,-45),K(-6,-8,-25));for(const _ of S){const b=S.slice().sort((w,R)=>w.distanceToSquared(_)-R.distanceToSquared(_));for(const w of b.slice(1,5)){const R=l();for(let D=0;D<54;D++){const F=l(),L=.12+l()**3*2.7,O=_.clone().lerp(w,F);O.y+=Math.sin(Math.PI*F)*.087*_.distanceTo(w),O.addScaledVector(K(l()-.5,l()-.5,l()-.5),L),h.push(...O),g.push(.25+.57*R,.35+.21*R,1-.46*R)}}f.push(..._),y.push(1,.55,.18)}const d=u(h,g,.43,K(110,110,110)),p=u(f,y,3.3,K(110,110,110)),x=[],v=[],m=[],M=[];for(let _=0;_<34e3;_++){const b=_%24,w=l()*Math.PI*2,R=K(Math.cos(w),Math.sin(w),0).multiplyScalar(8+l()**5*.42);R.applyAxisAngle(K(0,1,0),b*Math.PI/24).applyAxisAngle(K(0,0,1),.49),x.push(...R),v.push(.21+.72*Math.abs(Math.cos(w)),.78,.99)}const E=u(x,v,.126,K(78,78,78)),T=Array.from({length:850},(_,b)=>{const w=l()**1.55*2.2,R=w*3.2+b%2*Math.PI+l()*.53;return K(w*Math.cos(R),w*Math.sin(R),.14*(l()-.5)).applyAxisAngle(K(1,0,0),.93)});for(let _=-2;_<=2;_++)for(let b=-1;b<=1;b++)for(let w=-2;w<=1;w++)for(const R of T){m.push(R.x+_*8,R.y+b*6,R.z+w*9);const D=R.length()*.45;M.push(1-.65*D,.64,.34+.66*D)}const C=u(m,M,.16,K(40,18,36));s=_=>{const b=_%34,w=we.smoothstep(b,11,13)*(1-we.smoothstep(b,21,23)),R=we.smoothstep(b,21,23)*(1-we.smoothstep(b,32,34));for(const D of[d,p])D.position.z=6+Math.sin(_*.1)*9,D.rotation.y=_*.026,D.material.opacity=.19+.81*(1-w-R);E.visible=w>0,E.material.opacity=w,E.position.set(0,.9,-23),E.rotation.set(.14+_*.06,_*.19,_*.04),C.visible=R>0,C.material.opacity=R,C.position.set(0,0,-8+(b-21)*.83),C.rotation.z=.32}}return{mode:e,fly(a,l,c){const u=Math.min(1,a.length())*we.clamp(4*c,.24,31);return u&&i.addScaledVector(a,u*l/a.length()),u/1e3},update(a){r+=a,s(r);const l=r%34;return l<4?-1:l<12?0:l<22?1:2},dispose(){t.removeFromParent(),t.traverse(a=>{a.geometry?.dispose(),a.material?.map?.dispose(),a.material?.dispose()})}}}function By(){const n=new AudioContext,e=n.createGain(),t=n.createGain(),i=n.createDelay(2),r=n.createGain(),s=n.createBiquadFilter();t.gain.value=0,t.connect(n.destination),e.connect(t),i.delayTime.value=.63,s.frequency.value=1850,r.gain.value=.36,e.connect(i).connect(s).connect(r),r.connect(t),r.connect(i);function o(m,M,E,T,C,_="sine",b=m){const w=n.createOscillator(),R=n.createGain();w.type=_,w.frequency.setValueAtTime(m,M),w.frequency.exponentialRampToValueAtTime(b,M+T),R.gain.setValueAtTime(1e-5,M),R.gain.exponentialRampToValueAtTime(C,M+E),R.gain.exponentialRampToValueAtTime(1e-5,M+T),w.connect(R).connect(e),w.start(M),w.stop(M+T+.1)}const a=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],l=m=>110*2**(m/12);let c=0,u=0;function h(){if(!(n.state!=="running"||document.hidden))for(u<n.currentTime&&(u=n.currentTime+.03);u<n.currentTime+1.8;){const m=a[c%4];for(const[M,E]of m.entries())for(const T of[.997,1.003])o(l(E)*T,u,1.9+M*.23,19,.051/(1+M*.63));for(let M=0;M<4;M++){const E=m[2+(M*2+c)%3]+(M===1?12:0),T=u+[.13,2.52,4.2,6.72][M];o(l(E),T,.085,6,.036),o(l(E)*2.005,T,.033,2.2,.008)}u+=8.4,c++}}const g=n.createBuffer(1,n.sampleRate*3,n.sampleRate),f=g.getChannelData(0);for(let m=0;m<f.length;m++)f[m]=Math.random()*2-1;const y=n.createBufferSource(),S=n.createBiquadFilter(),d=n.createGain();y.buffer=g,y.loop=!0,d.gain.value=0,y.connect(S).connect(d).connect(t),y.start();const p=n.createOscillator(),x=n.createGain();p.frequency.value=54.9,x.gain.value=0,p.connect(x).connect(t),p.start(),n.onstatechange=h,setInterval(h,750);let v=-1;return{enable(m){m&&(n.resume().then(h),h()),t.gain.setTargetAtTime(m?.85:0,n.currentTime,.09)},update(m,M){const E=n.currentTime;E-v<.06||(v=E,d.gain.setTargetAtTime(.54*m,E,.18),S.frequency.setTargetAtTime(135+m*1210,E,.2),x.gain.setTargetAtTime(M*.12,E,.32))},cue(m){const M=n.currentTime+.01;if(m==="launch"&&o(72,M,.14,2.35,.15,"sine",303),m==="click"&&o(660,M,.009,.24,.043,"sine",875),m==="touchdown"&&o(125,M,.023,.88,.16,"sine",40),m==="step"&&o(92,M,.012,.22,.065,"triangle",46),m==="unfold"&&(o(110,M,.45,4.8,.09,"sine",440),o(220.5,M+.35,.6,4.6,.055,"triangle",659),o(880,M+1.05,.25,3.4,.032,"sine",1318)),m==="ping")for(const[E,T]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])o(T,M+E,.013,.26,.094);if(m==="arrive")for(const[E,T]of[330,494,660].entries())o(T,M+E*.17,.058,2.3,.066)}}}function zd(n,e,t,i=.42){const s=new an(n,e,24,24).rotateX(-Math.PI/2),o=s.attributes.position,a=n/2,l=e/2;for(let c=0;c<o.count;c++){const u=o.getX(c),h=o.getZ(c),g=Math.abs(u)/a,f=Math.abs(h)/l,y=Math.max(0,g-.22)/.78,S=Math.max(y,f),d=t*Math.pow(1-Math.min(1,S),1.55),p=Math.pow(g*f,1.6)*i,x=Math.pow(Math.max(g,f),3)*.12;o.setY(c,d+p+x)}return s.computeVertexNormals(),s}function Vy(){return Vt(1024,360,n=>{const e=n.createLinearGradient(0,0,0,360);e.addColorStop(0,"#0c2032"),e.addColorStop(.5,"#14324a"),e.addColorStop(1,"#091928"),n.fillStyle=e,n.fillRect(0,0,1024,360),n.strokeStyle="#e8be63",n.lineWidth=14,n.strokeRect(14,14,996,332),n.strokeStyle="#f8df9c",n.lineWidth=4,n.strokeRect(32,32,960,296);for(const s of[48,976])for(const o of[48,312])n.strokeStyle="#f8df9c",n.lineWidth=3.5,n.strokeRect(s-10,o-10,20,20);n.strokeStyle="#ffebb0",n.lineWidth=10.5,n.lineCap="round",n.lineJoin="round",n.shadowColor="#ffb84d",n.shadowBlur=9;const t=(s,o,a,l)=>{n.beginPath(),n.moveTo(s,o),n.lineTo(a,l),n.stroke()},i=(s,o,a,l,c)=>{n.beginPath(),n.moveTo(s-a,c),n.lineTo(s-a,o+l),n.ellipse(s,o+l,a,l,0,Math.PI,0,!1),n.lineTo(s+a,c),n.stroke()},r=(s,o,a,l)=>{n.beginPath(),n.ellipse(s,o,a,l,0,0,Math.PI*2),n.stroke()};{t(775,58,775,84),n.beginPath(),n.moveTo(691,296),n.quadraticCurveTo(693,118,715,92),n.quadraticCurveTo(785,80,857,92),n.stroke();const o=785;t(o-48,128,o+48,128),n.beginPath(),n.moveTo(o-26,104),n.lineTo(o-26,144),n.quadraticCurveTo(o-26,154,o-12,154),n.lineTo(o+12,154),n.quadraticCurveTo(o+26,154,o+26,144),n.lineTo(o+26,104),n.stroke(),r(o,200,44,34),t(o,166,o,234),t(o-44,200,o+44,200),n.beginPath(),n.moveTo(o-18,242),n.quadraticCurveTo(o-28,274,o-52,292),n.stroke(),n.beginPath(),n.moveTo(o+18,242),n.quadraticCurveTo(o+28,274,o+52,292),n.stroke()}{t(512,56,512,84),i(512,84,82,28,136),t(458,132,566,132),t(462,162,562,162),t(454,192,570,192);for(const o of[-34,-12,12,34])n.beginPath(),n.moveTo(512+o,112),n.lineTo(512+o,192),n.stroke();n.beginPath(),n.moveTo(444,266),n.quadraticCurveTo(470,216,512,204),n.quadraticCurveTo(554,216,580,266),n.stroke(),n.beginPath(),n.moveTo(488,250),n.quadraticCurveTo(512,238,536,250),n.stroke(),n.beginPath(),n.moveTo(484,284),n.quadraticCurveTo(512,272,540,284),n.stroke()}t(250,58,250,86),i(250,86,80,30,144),r(250,168,42,28),n.beginPath(),n.moveTo(254,196),n.quadraticCurveTo(238,210,252,224),n.stroke(),r(250,256,50,32),n.shadowBlur=0,n.fillStyle="#c9342d",n.beginPath(),n.roundRect(72,228,44,64,4),n.fill(),n.strokeStyle="#ffd6c8",n.lineWidth=2.5,n.strokeRect(77,233,34,54),n.beginPath(),n.moveTo(84,248),n.lineTo(104,248),n.moveTo(94,240),n.lineTo(94,280),n.moveTo(84,266),n.lineTo(104,266),n.stroke()})}function Hy(){const n=Vt(512,512,e=>{const t=e.createLinearGradient(0,0,0,512);t.addColorStop(0,"#2d8a96"),t.addColorStop(.5,"#1f6c7a"),t.addColorStop(1,"#144f5c"),e.fillStyle=t,e.fillRect(0,0,512,512);for(let i=0;i<512;i+=32){const r=e.createLinearGradient(i,0,i+32,0);r.addColorStop(0,"#113f4a"),r.addColorStop(.35,"#44b0bd"),r.addColorStop(.7,"#217482"),r.addColorStop(1,"#0f3842"),e.fillStyle=r,e.fillRect(i,0,30,512)}e.strokeStyle="rgba(255,234,170,0.22)",e.lineWidth=3;for(let i=28;i<512;i+=36)e.beginPath(),e.moveTo(0,i),e.lineTo(512,i),e.stroke()});return n.wrapS=n.wrapT=Ki,n.repeat.set(3,3),n}function Gy(){return Vt(512,512,n=>{const e=n.createRadialGradient(256,250,18,256,256,256);e.addColorStop(0,"#fff3ea"),e.addColorStop(.55,"#ffe3d0"),e.addColorStop(1,"#f2c9b0"),n.fillStyle=e,n.fillRect(0,0,512,512),n.fillStyle="#e8485c",n.beginPath(),n.moveTo(256,236),n.lineTo(260,244),n.lineTo(256,250),n.lineTo(252,244),n.closePath(),n.fill(),n.beginPath(),n.arc(249,244,2.2,0,Math.PI*2),n.arc(263,244,2.2,0,Math.PI*2),n.fill(),n.strokeStyle="#2a1d28",n.lineWidth=2.6,n.lineCap="round",n.beginPath(),n.moveTo(222,260),n.quadraticCurveTo(234,254,246,259),n.stroke(),n.beginPath(),n.moveTo(290,260),n.quadraticCurveTo(278,254,266,259),n.stroke();for(const t of[-1,1]){const i=256+t*22,r=276;n.fillStyle="#ffffff",n.beginPath(),n.ellipse(i,r,10.5,9.5,0,0,Math.PI*2),n.fill();const s=n.createRadialGradient(i,r+2,1.5,i,r,9);s.addColorStop(0,"#523d6e"),s.addColorStop(.55,"#231836"),s.addColorStop(1,"#0d0816"),n.fillStyle=s,n.beginPath(),n.ellipse(i,r+1,7.6,8.2,0,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(i-2.4,r-2.8,2.7,0,Math.PI*2),n.fill(),n.fillStyle="#c4f6ff",n.beginPath(),n.arc(i+2.8,r+3.2,1.5,0,Math.PI*2),n.fill(),n.strokeStyle="#1b1224",n.lineWidth=3.2,n.beginPath(),n.moveTo(i-t*10,r+1),n.quadraticCurveTo(i,r-11,i+t*12.5,r-3),n.stroke()}for(const t of[-1,1]){const i=n.createRadialGradient(256+t*33,294,1,256+t*33,294,12);i.addColorStop(0,"rgba(255,130,150,0.46)"),i.addColorStop(1,"rgba(255,130,150,0)"),n.fillStyle=i,n.fillRect(256+t*33-14,280,28,28)}n.fillStyle="rgba(190,120,100,0.35)",n.beginPath(),n.arc(256,292,1.6,0,Math.PI*2),n.fill(),n.fillStyle="#e45a6e",n.beginPath(),n.moveTo(248,308),n.quadraticCurveTo(256,304,264,308),n.quadraticCurveTo(256,316,248,308),n.fill()})}function Wy(){return Vt(512,512,n=>{const e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,"#f5fbff"),e.addColorStop(.45,"#c9eef0"),e.addColorStop(.82,"#77cfc9"),e.addColorStop(1,"#4da6b8"),n.fillStyle=e,n.fillRect(0,0,512,512),n.strokeStyle="rgba(248,215,128,0.58)",n.lineWidth=4;for(let t=36;t<512;t+=92)n.beginPath(),n.arc(t,438,22,Math.PI,0),n.arc(t+28,438,16,Math.PI,0),n.stroke(),n.beginPath(),n.arc(t+14,474,18,Math.PI,0),n.stroke()})}function Xy(){return Vt(512,512,n=>{n.fillStyle="#f4cfb4",n.fillRect(0,0,512,512),n.strokeStyle="#1f1920",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(220,240),n.lineTo(246,246),n.stroke(),n.beginPath(),n.moveTo(292,240),n.lineTo(266,246),n.stroke();for(const e of[-1,1]){const t=256+e*22,i=258;n.fillStyle="#fff",n.beginPath(),n.ellipse(t,i,9,6.5,0,0,Math.PI*2),n.fill(),n.fillStyle="#1d1824",n.beginPath(),n.arc(t,i,5,0,Math.PI*2),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(t-1.8,i-1.8,1.8,0,Math.PI*2),n.fill()}n.strokeStyle="#8c4a3c",n.lineWidth=3,n.beginPath(),n.moveTo(246,288),n.quadraticCurveTo(256,292,266,288),n.stroke()})}function qy(n){const e=new Et,t=-4.2,i=22.8;e.position.set(t,n(t,i),i),e.rotation.y=2.84;const r=(V,xe=0,ae=0)=>new Ys({color:V,emissive:xe,emissiveIntensity:ae}),s=r(16054268,1912132,.16),o=r(15068404,1319478,.12),a=r(12070450,3344392,.16),l=new Ft({color:16108387,metalness:.68,roughness:.28,emissive:4862216,emissiveIntensity:.35}),c=new Ys({map:Hy(),emissive:667192,emissiveIntensity:.26,side:$t}),u=new At({color:16770726}),h=r(1777198),g=r(6503720,1575428,.12),f=r(3114842,798236,.22),y=r(5025912,1062948,.22),S=r(16766804,10052872,.55),d=r(16777215,2766930,.22),p=r(16753848,4001820,.18),x=r(3826826,1057334,.18),v=new Ft({color:14214384,metalness:.82,roughness:.2});function m(V,xe,ae,be=0,Ke=0,mt=0,I=0,A=0,j=0){const ne=new Mt(xe,ae);return ne.position.set(be,Ke,mt),ne.rotation.set(I,A,j),ne.castShadow=ne.receiveShadow=!0,V.add(ne),ne}m(e,new Jt(7.2,.28,5.4),o,0,.14,0),m(e,new Jt(6.3,.28,4.6),s,0,.42,0),m(e,new Jt(5.5,.24,3.9),o,0,.68,0);for(let V=0;V<4;V++)m(e,new Jt(1.9,.11,.34),s,0,.06+V*.19,2.85-V*.28);for(const V of[-3,-2.1,-1.2,1.2,2.1,3])m(e,new wt(.055,.065,.66,10),s,V,.88,2.2),m(e,new Tt(.078,10,8),s,V,1.24,2.2);for(const V of[-1,1])m(e,new Jt(1.9,.07,.07),s,V*2.1,1.12,2.2),m(e,new Jt(1.9,.07,.07),s,V*2.1,.82,2.2);m(e,new Jt(4.4,2.35,2.75),s,0,1.95,-.2),m(e,new bs(.92,32),u,0,1.72,1.19),m(e,new Ht(.94,.075,10,36),a,0,1.72,1.19);for(let V=-2;V<=2;V++)m(e,new Jt(.038,1.75,.03),a,V*.34,1.72,1.2);for(let V=-1;V<=1;V++)m(e,new Jt(1.75,.038,.03),a,0,1.72+V*.44,1.2);for(const V of[-2.35,-1.18,1.18,2.35])for(const xe of[-1.52,1.38])m(e,new wt(.11,.125,2.45,16),a,V,2.02,xe),m(e,new wt(.17,.2,.14,16),l,V,.86,xe),m(e,new Jt(.34,.16,.34),l,V,3.16,xe);m(e,zd(6.6,4.8,1.08,.52),c,0,3.12,-.08),m(e,new Jt(3.45,.96,2.18),s,0,3.88,-.08),m(e,zd(4.9,3.55,1.05,.46),c,0,4.34,-.08),m(e,new Jt(1.85,.14,.14),l,0,5.42,-.08),m(e,new Tt(.2,16,12),l,0,5.6,-.08),m(e,new oo(.09,.38,12),l,0,5.9,-.08);for(const V of[-1,1])m(e,new Ht(.16,.055,8,16,Math.PI*1.3),l,V*.95,5.52,-.08,0,0,V>0?-.4:Math.PI+.4);const M=Vy();m(e,new Jt(2.1,.72,.1),l,0,4.02,1.06),m(e,new an(1.98,.64),new At({map:M}),0,4.02,1.12);const E=[];for(const[V,xe,ae]of[[-2.45,3.18,1.62],[2.45,3.18,1.62],[-1.55,3.12,1.56],[1.55,3.12,1.56]]){const be=new Et;be.position.set(V,xe,ae),m(be,new wt(.012,.012,.28,6),l,0,-.14,0),m(be,new wt(.17,.14,.32,6),r(16732731,16743214,.85),0,-.42,0),m(be,new wt(.2,.17,.05,6),l,0,-.25,0),m(be,new wt(.15,.1,.05,6),l,0,-.58,0),m(be,new wt(.018,.04,.22,6),a,0,-.72,0),e.add(be),E.push(be)}const T=new Et;T.position.set(-1.18,.8,1.72),T.rotation.y=.22;const C=new Ys({map:Wy(),emissive:1325134,emissiveIntensity:.22}),_=[[0,0],[.54,0],[.46,.32],[.35,.72],[.21,1.04],[.16,1.26],[.13,1.38],[.07,1.42]].map(([V,xe])=>new Ee(V,xe));m(T,new Bi(_,28),C,0,0,0),m(T,new wt(.06,.07,.16,14),r(16770773),0,1.46,0),m(T,new Ht(.195,.034,8,24),l,0,1.05,0,Math.PI/2);for(const V of[-1,1]){const xe=new Bi([[.05,0],[.19,.12],[.13,.38],[.07,.52]].map(([ae,be])=>new Ee(ae,be)),16);m(T,xe,C,V*.27,1.24,.06,.38,0,V*2.32)}m(T,new Tt(.235,28,22),new Ys({map:Gy()}),0,1.68,0,0,-Math.PI/2,0).scale.set(1,1.04,.96),m(T,new Tt(.248,22,16,0,Math.PI*2,0,Math.PI*.54),h,0,1.72,-.02,-.24,0,0);for(const V of[-1,1])m(T,new Ir(.042,.24,6,10),h,V*.19,1.62,.08,.05,0,V*.16);m(T,new oo(.22,.92,16),h,0,1.22,-.18,.12);for(const V of[-1,1])m(T,new Ht(.1,.042,8,18),h,V*.18,1.94,-.03,0,V*.35,0),m(T,new Tt(.028,8,8),l,V*.22,1.88,.04);m(T,new Ht(.08,.016,6,18,Math.PI*1.3),l,0,1.95,.04,0,0,.4);const w=new At({color:16771238,transparent:!0,opacity:.72,side:$t}),R=new mr([new N(-.52,.48,-.04),new N(-.66,1.18,-.22),new N(-.28,1.68,-.34),new N(0,2.08,-.42),new N(.28,1.68,-.34),new N(.66,1.18,-.22),new N(.52,.48,-.04)]),D=m(T,new qi(R,44,.045,8,!1),w);D.scale.set(1,1,.28),e.add(T);const F=new Et;F.position.set(-.05,.8,1.98),F.rotation.y=-.2;const L=[[0,0],[.17,0],[.21,.18],[.25,.36],[.18,.36],[.15,.22]].map(([V,xe])=>new Ee(V,xe));m(F,new Bi(L,20),r(5410198,1062464,.25),0,0,.42),m(F,new wt(.17,.17,.04,16),r(16770688,16763200,.75),0,.35,.42);const O=[[0,0],[.26,.04],[.28,.22],[.22,.42],[.14,.52]].map(([V,xe])=>new Ee(V,xe));m(F,new Bi(O,20),d,0,0,0),m(F,new Tt(.22,20,16),d,0,.64,.04),m(F,new Tt(.11,12,10),d,0,.18,-.24),m(F,new Ht(.14,.025,8,18),a,0,.48,.02,Math.PI/2),m(F,new Tt(.04,10,8),l,0,.45,.16);for(const V of[-1,1])m(F,new Ir(.055,.26,8,12),d,V*.095,.96,0,-.18,0,V*-.22),m(F,new Ir(.028,.2,6,10),p,V*.095,.96,.035,-.18,0,V*-.22),m(F,new Tt(.042,10,8),r(14231096,7997974,.45),V*.09,.68,.22),m(F,new Tt(.016,6,6),u,V*.078,.7,.255),m(F,new Tt(.028,8,6),p,V*.135,.61,.195);m(F,new Tt(.022,8,6),p,0,.62,.255);const X=new Et;X.position.set(0,.46,.22),m(X,new wt(.032,.044,.48,12),l,0,-.04,.16,.18);for(const V of[-1,1])m(X,new Tt(.062,12,10),d,V*.1,.02,.04);F.add(X),e.add(F);const k=new Et;k.position.set(4.65,0,1.35);const te=new mr([new N(0,0,0),new N(-.28,1.15,.12),new N(.26,2.35,-.14),new N(.08,3.45,.04)]);m(k,new qi(te,22,.32,12,!1),g);for(const V of[[[.1,2.05,-.08],[-.85,2.72,.45],[-1.45,3.1,.68]],[[.18,2.25,-.12],[1.05,2.88,-.38],[1.55,3.22,-.52]],[[.12,2.85,-.04],[-.35,3.68,-.58]]])m(k,new qi(new mr(V.map(xe=>new N(...xe))),12,.12,8,!1),g);const le=[[0,3.75,0,1.42],[-1.35,3.18,.62,1.08],[1.38,3.26,-.45,1.12],[.48,4.35,.38,.98],[-.58,4.05,-.62,.96],[.78,3.45,.88,.82]];for(const[V,[xe,ae,be,Ke]]of le.entries()){m(k,new Tt(Ke,18,14),V%2?y:f,xe,ae,be);for(let mt=0;mt<12;mt++){const I=mt*2.399+V,A=.18+mt%4*.22;m(k,new Tt(.095,8,8),S,xe+Math.cos(I)*Math.cos(A)*Ke*.96,ae+Math.sin(A)*Ke*.92,be+Math.sin(I)*Math.cos(A)*Ke*.96)}}const q=new At({color:16770180,transparent:!0,opacity:0,blending:Ji,depthWrite:!1,side:$t}),Z=new Mt(new Ei(.18,.42,24),q);Z.position.set(-.34,1.18,.12),Z.rotation.y=-Math.PI/2,k.add(Z),e.add(k);const Q=60,z=new Float32Array(Q*3),se=Array.from({length:Q},(V,xe)=>({a:xe*2.399,r:.45+xe*.37%1*2.1,y:xe/Q*3.8,spd:.18+xe*.19%1*.16})),Y=new Rt;Y.setAttribute("position",new Mn(z,3).setUsage(xr));const ee=Vt(32,32,V=>{const xe=V.createRadialGradient(16,16,1,16,16,14);xe.addColorStop(0,"#fff3a8"),xe.addColorStop(.6,"#ffd54f"),xe.addColorStop(1,"rgba(255,213,79,0)"),V.fillStyle=xe,V.fillRect(0,0,32,32)}),ve=new so(Y,new ps({map:ee,size:.2,transparent:!0,opacity:.92,depthWrite:!1,color:16769648}));ve.position.copy(k.position),e.add(ve);const de=new Et;de.position.set(3.38,0,2.15),de.rotation.y=.92;const Te=[[0,0],[.34,0],[.29,.52],[.25,.98],[.12,1.12]].map(([V,xe])=>new Ee(V,xe));m(de,new Bi(Te,18),x,0,.38,0);for(const V of[-1,1])m(de,new Ir(.095,.36,6,10),r(2305083),V*.14,.24,0);m(de,new Ht(.28,.045,8,20),l,0,.84,0,Math.PI/2),m(de,new Tt(.25,20,16),new Ys({map:Xy()}),0,1.62,0,0,-Math.PI/2,0),m(de,new Tt(.265,18,14,0,Math.PI*2,0,Math.PI*.55),h,0,1.68,-.02,-.18,0,0),m(de,new wt(.075,.085,.18,12),h,0,1.95,-.02),m(de,new Ht(.085,.02,6,16),l,0,1.89,-.02,Math.PI/2);const He=new Et;He.position.set(0,1.26,.18),m(He,new wt(.032,.034,1.32,10),g,0,.24,.24,.35),m(He,new wt(.06,.06,.12,10),l,0,.78,.45,.35),m(He,new wt(.24,.24,.045,16,1,!1,0,Math.PI*.9),v,0,.78,.58,.35,0,Math.PI/2);for(const V of[-1,1])m(He,new Ir(.068,.28,6,10),x,V*.18,.02,.12,.68);de.add(He),e.add(de);const je=Vt(512,680,V=>{const xe=V.createLinearGradient(0,0,0,680);xe.addColorStop(0,"#112538"),xe.addColorStop(1,"#0b1928"),V.fillStyle=xe,V.fillRect(0,0,512,680),V.strokeStyle="#f0c462",V.lineWidth=10,V.strokeRect(14,14,484,652),V.strokeStyle="#f8df9c",V.lineWidth=2,V.strokeRect(26,26,460,628),V.fillStyle="#ffe494",V.font='bold 46px "Songti SC","Noto Serif SC",serif',V.textAlign="center",V.fillText("玉兔之名 · 广寒传说",256,92),V.fillStyle="#76f5de",V.fillRect(92,124,328,3),V.fillStyle="#edf6ff",V.font='28px "PingFang SC","Noto Sans SC",sans-serif',V.textAlign="left",["古传嫦娥奔月，居于广寒宫，","白玉兔常伴左右捣药长生，","吴刚则在月宫金桂树下伐桂不止，","桂树随砍随合，清香万里。","","2013 年，中国探月工程全球征名，","首辆月球车正式定名「玉兔号」，","随「嫦娥三号」软着陆于雨海，","让千年神话与现代航天在此相逢。"].forEach((be,Ke)=>V.fillText(be,38,186+Ke*50,436))}),U=new Et;U.position.set(-4.1,0,1.65),U.rotation.y=.24,m(U,new Jt(1.64,.26,.54),o,0,.13,0),m(U,new Jt(1.48,1.88,.18),s,0,1.16,0),m(U,new wt(.12,.12,1.64,12),l,0,2.14,0,0,0,Math.PI/2),m(U,new an(1.34,1.74),new At({map:je}),0,1.16,.096),e.add(U);const Qe=new mm(16769192,3.8,18,1.5);Qe.position.set(0,3.4,2.6),e.add(Qe);let Pe=0;function ze(V){Pe+=V,D.rotation.z=Math.sin(Pe*1.4)*.09,D.position.y=Math.sin(Pe*1.9)*.06,X.rotation.x=Math.sin(Pe*4.2)*.36-.15;const xe=Math.pow(.5+.5*Math.sin(Pe*2.4),2);He.rotation.x=-.52+.66*xe;const ae=Math.max(0,1-Math.abs(xe-.95)*14);q.opacity=ae*.75,Z.scale.setScalar(.8+ae*.7);for(let be=0;be<E.length;be++)E[be].rotation.z=Math.sin(Pe*1.3+be)*.07;for(let be=0;be<Q;be++){const Ke=se[be],mt=((Ke.y-Pe*Ke.spd)%3.8+3.8)%3.8,I=Pe*.42+Ke.a;z[be*3]=Math.cos(I)*Ke.r,z[be*3+1]=mt+.14,z[be*3+2]=Math.sin(I)*Ke.r}Y.attributes.position.needsUpdate=!0}return ze(0),{group:e,update:ze}}const ji=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。名称源自“嫦娥奔月、玉兔捣药”的传统神话；转身回望，可见国风漫画风格的广寒宫、嫦娥、吴刚、金桂树与玉兔。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([n,e,t,i,r,s,o,a],l)=>({id:n,name:e,kind:t,lat:r,lon:s,year:i,relief:o,info:a,seed:362+l*31,china:n.startsWith("ce"),rover:l>=5,coords:Math.abs(r).toFixed(3)+"°"+(r<0?"S":"N")+"  "+Math.abs(s).toFixed(3)+"°"+(s<0?"W":"E")})),ft=Math.PI,ss=we.clamp,os=we.smoothstep;function Vc(n,e){n=ss(n,-90,90),e=ss(e,-180,180);const t=Math.imul(Math.round((n+90)*1e4),73856093)^Math.imul(Math.round((e+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:n,lon:e,seed:t,relief:1.4+(t>>>0)%310/100,coords:Math.abs(n).toFixed(3)+"°"+(n<0?"S":"N")+"  "+Math.abs(e).toFixed(3)+"°"+(e<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function af(n,e){const t=n.lat*ft/180,i=e.lat*ft/180,r=(e.lon-n.lon)*ft/180,s=Math.sin(r)*Math.cos(i),o=Math.cos(t)*Math.sin(i)-Math.sin(t)*Math.cos(i)*Math.cos(r),a=1737*Math.atan2(Math.hypot(o,s),Math.sin(t)*Math.sin(i)+Math.cos(t)*Math.cos(i)*Math.cos(r)),l=(360+Math.atan2(s,o)*180/ft)%360,u=(hi.startsWith("zh")?["北","东北","东","东南","南","西南","西","西北"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round(l/45)%8];return{km:a,deg:l,text:a<.001?Be("当前地点"):u+" "+Math.round(l)%360+"° · "+(a<1?Math.round(a*1e3)+" m":a.toFixed(1)+" km")}}const ht=12040377,vt=1645602,Wt=15591900,ln=7502211;function jy(n,e){const{box:t,rod:i,ball:r,cyl:s,put:o,end:a}=li(),l=Vt(256,256,x=>{x.fillStyle="#cd872a",x.fillRect(0,0,256,256);for(let v=0;v<3100;v++){const m=e()*256,M=e()*256,E=2+e()*28;x.fillStyle=e()<.5?"#ffea8366":"#5e210756",x.beginPath(),x.moveTo(m,M),x.lineTo(m+e()*E,M+e()*E),x.lineTo(m-E,M+3),x.fill()}});l.wrapS=l.wrapT=Ki,l.repeat.set(3,2);const c=new Ft({map:l,bumpMap:l,bumpScale:.068,metalness:.58,roughness:.34}),u=new Ft({map:Vt(512,256,x=>{x.fillStyle="#bac1cb",x.fillRect(0,0,512,256);for(let v=0;v<512;v+=32)for(let m=0;m<256;m+=32)x.fillStyle=e()<.5?"#152855":"#243970",x.fillRect(v+1,m+1,31,31),x.fillStyle="#779ade",x.fillRect(v+16,m,1,32)}),metalness:.35,roughness:.28,side:$t}),h=Vt(384,240,x=>{x.fillStyle=n.china?"#d92222":"#a82432",x.fillRect(0,0,384,240);function v(m,M,E,T=0){x.beginPath();for(let C=0;C<10;C++){const _=C*ft/5+T,b=C%2?E*.39:E;x.lineTo(m+Math.sin(_)*b,M-Math.cos(_)*b)}x.fill()}if(n.china){x.fillStyle="#f6de48",v(64,60,36);for(const[m,M]of[[128,24],[154,48],[154,84],[128,108]])v(m,M,12,Math.atan2(64-m,M-60))}else{x.fillStyle="#ebe8df";for(let m=1;m<13;m+=2)x.fillRect(0,240*m/13,384,240/13);x.fillStyle="#193566",x.fillRect(0,0,159,130),x.fillStyle="#ebe8df";for(let m=0;m<9;m++)for(let M=0;M<6-m%2;M++)v(13+26*M+13*(m%2),7+14.4*m,5.6)}}),g=new Ft({side:$t,map:h,roughness:.84,metalness:.04});function f(x,v,m,M){i(ht,.022,[x,v-.77,m],[x,v,m]),o(new Tt(M,24,8,0,2*ft,0,1.25).scale(1,.43,1),Wt,x,v,m,-2.36),r(ln,M*.75,M*.08,M*.75,x,v+.09*M,m+.09*M,.79);for(let E=0;E<3;E++){const T=E*2*ft/3;i(vt,.009,[x+M*.79*Math.cos(T),v+M*.6*Math.sin(T),m-M*.6*Math.sin(T)],[x,v+M*.64,m+M*.64])}r(c,.055,.05,.055,x,v+M*.64,m+M*.64)}const y=n.china,S=y?1.05:2.08,d=y?1.32:2.35;o(new wt(S,S,y?1.04:1.72,8),c,0,d,0,0,ft/8);for(const x of[-1,1])for(const v of[-1,1]){const m=x*S*1.5,M=v*S*1.5;s(c,y?.24:.46,.1,m,.068,M),s(ln,y?.13:.31,.07,m,.15,M),o(new wt(y?.105:.18,y?.24:.46,.09,22),c,m,.124,M);for(const E of[.165,.29,.63,.72]){const T=C=>[m*(1-.58*C),.18+C*(d+.1),M*(1-.58*C)];i(E>.5?vt:ht,y?.089:.118,T(E),T(E+.039))}for(const E of[-1,1])i(ht,.025,[m,.16,M],[m*.48+E*.16,d*.71,M*.48-E*.16]),i(vt,.019,[m*.75,.52*d,M*.75],[m*.39+E*.34,d*.86,M*.39-E*.34]);i(ht,.068,[m,.18,M],[m*.42,d+.28,M*.42]),i(c,.105,[m*.8,d*.32,M*.8],[m*.5,d,M*.5]);for(const E of[0,1])i(vt,.045,[m,.19,M],[E?0:m*.55,d*.68,E?M*.55:0]);t(vt,.13,d*.67,.13,x*.65*S,d,v*.65*S)}if(o(new wt(.21*S,.43*S,d*.41,24),ln,0,d*.49,0),y){t(ht,1.92,.12,1.92,0,1.89,0);for(const x of[-1,1]){t(vt,1.56,.055,1.39,1.83*x,1.89,0,.25),t(u,1.49,.059,1.34,1.83*x,1.9,0,.25);for(const v of[-.55,.55])i(ht,.026,[.8*x,1.21,v],[2*x,1.83,v]);i(ht,.022,[.79*x,1.89,-.68],[.79*x,2.83,-.68]),t(ht,.28,.075,3.82,.44*x,.73,2.64,.395);for(let v=0;v<21;v++)t(ln,.31,.05,.035,.44*x,1.48-v*.068,1.02+v*.164,.395)}for(const x of[-1,1]){for(let v=0;v<4;v++)t(ht,.052,.055,1.41,x*(1.059+v*.513),1.912,0,.25),t(vt,.043,.09,.07,x*.44,1.43-v*.48,1.12+v*1.15,.395);t(Wt,.39,.51,.14,x*.61,1.45,.818);for(let v=0;v<7;v++)t(ln,.304,.023,.057,x*.61,1.265+v*.057,.894);t(c,.21,.146,.264,x*.81,2.01,.624),s(vt,.058,.102,x*.81,2.01,.778,ft/2);for(const v of[0,1,2])i(Wt,.011,[x*.79,2.74-v*.08,-.68],[x*(1.09-v*.06),2.74-v*.08,-.68])}for(let x=0;x<19;x++)t(ht,.029,.028,.25,-.86+x*.095,1.971,.816);t(Wt,.53,.48,.68,-.44,2.13,0),f(.45,2.68,-.13,.44),t(g,.53,.32,.01,0,1.64,.975)}else{o(new wt(1.85,2.17,.26,8),vt,0,3.26,0,0,ft/8),t(ln,2.3,2.1,2.6,0,4.48,-.36);const x=Vt(512,512,L=>{L.fillStyle="#b8b9b2",L.fillRect(0,0,512,512);for(let O=0;O<512;O+=128)for(let X=0;X<512;X+=86){L.fillStyle=e()<.5?"#d5d5ca":"#b9bcb9",L.fillRect(X+1,O+1,84,126),L.strokeStyle="#676965",L.strokeRect(X+1,O+1,84,126);for(let k=0;k<8;k++)L.fillStyle="#565752",L.fillRect(X+4+k*11,O+4,2,2),L.fillRect(X+4+k*11,O+122,2,2)}}),v=new Ft({map:x,bumpMap:x,bumpScale:.014,metalness:.19,roughness:.51});o(new wt(1.43,1.43,1.75,8),v,0,4.64,.74,ft/2,0,ft/8);for(const L of[-1,1]){t(vt,.99,1.53,1.75,1.37*L,4.46,-.69),r(L<0?c:ht,.53,.74,.69,1.54*L,4.8,.35),t(ln,.62,.9,.66,L*.93,5.48,-.48);for(const O of[-.95,.56])s(vt,.11,.37,L*1.91,4.27,O);i(ht,.021,[L*.72,5.43,0],[L*.72,6.98,0]),i(Wt,.025,[L*.52,6.83,0],[L*.92,6.83,0]),i(ht,.037,[L*.27,3.38,2.11],[L*.27,.28,3.58])}for(let L=0;L<6;L++)t(vt,.033,1.57,.045,-1.36+L*.54,2.38,1.93),t(ht,.28,.114,.12,-.74+L*.296,5.56,1.42);for(const L of[-1,1]){for(let O=0;O<4;O++)t(ht,.024,.91,.04,L*(1.2+O*.11),4.41,.96);i(Wt,.024,[L*.54,3.51,2.39],[L*.54,4.06,2.39]),i(Wt,.024,[L*.54,4.06,2.39],[L*.54,4.28,1.61]),i(ht,.039,[L*.6,3.51,2.39],[L*.6,3.02,1.91])}t(vt,1.01,1.14,.14,0,4.05,1.675),t(Wt,.93,1.06,.14,0,4.05,1.68),t(g,.56,.32,.025,0,4.17,1.77),t(ht,1.34,.12,1.06,0,3.46,2.01);for(let L=0;L<10;L++)t(ht,.53,.044,.095,0,.43+L*.305,3.5-L*.145);f(-.75,6.35,-.48,.57),f(-1.43,6.76,.41,.53),i(ht,.033,[-1.43,6.76,.41],[-.74,5.78,.11]),i(vt,.023,[-1.43,6.76,.41],[-1.5,4.9,.41]),t(vt,.71,.143,.17,.27,5.86,1.527);for(let L=0;L<6;L++)t(ht,.043,.14,.038,.012+.099*L,5.86,1.621);for(const L of[-1,1]){t(vt,1.09,.072,.41,L*.7,5.412,1.778,0,0,-L*.149),t(ht,1.113,.026,.408,L*.7,5.461,1.775,0,0,-L*.149),t(vt,.16,.78,.26,L*1.228,4.976,1.55,0,0,L*.21),t(c,.225,.62,.25,L*1.183,4.12,1.41);for(let O=0;O<7;O++)t(O%2===0?ln:vt,.031,.55,.33,L*(.46+.132*O),5.691,.787);i(ht,.021,[L*.18,5.56,1.652],[L*.14,4.68,1.659]),t(vt,.36,.22,.1,L*.69,4.303,1.68);for(let O=0;O<4;O++)t(ht,.31,.017,.028,L*.69,4.227+O*.05,1.74)}const m=new Ft({color:993337,roughness:.16,metalness:.45,emissive:200731});for(const L of[-1,1]){const X=[[.22,5.34],[1.16,5.21],[.63,4.71],[.26,4.86]].map(([k,te])=>new Ee(L*k,te));o(new Fc(new $h(X)),m,0,0,1.686);for(let k=0;k<4;k++){const te=X[k],le=X[(k+1)%4];i(vt,.055,[te.x,te.y,1.68],[le.x,le.y,1.68]),i(ln,.016,[te.x,te.y,1.734],[le.x,le.y,1.734])}for(let k=0;k<4;k++)t(ln,.035,.31,.043,L*(.71+.095*k),4.24,1.646);i(Wt,.024,[L*.46,4.59,1.78],[L*1.21,4.53,1.68]),t(ln,.13,.44,.06,L*.49,4.04,1.764);for(const k of[3.69,4.39])t(ht,.21,.09,.065,L*.45,k,1.8);i(vt,.045,[L*.44,3.34,2.42],[L*.44,.32,3.76]);for(const k of[-1.12,.86]){t(c,.43,.4,.52,L*1.91,4.55,k);for(const te of[-1,1])o(new wt(.079,.145,.24,12),ln,L*2.15,4.55+te*.11,k,0,0,L*ft/2),s(vt,.14,.01,L*2.276,4.55+te*.11,k,0,0,ft/2),o(new wt(.065,.133,.24,12),vt,L*1.89,4.55+.31*te,k,0,0,te>0?ft:0)}for(let k=0;k<3;k++)t(k===1?vt:c,.49,.51,.19,L*1.26,1.77+k*.55,1.62),t(ln,.54,.03,.22,L*1.26,1.54+k*.55,1.62)}for(let L=0;L<11;L++)t(ln,.7,.021,.018,0,3.535,1.65+.084*L);t(vt,.34,.107,.049,0,3.782,1.77),i(ht,.02,[-.126,3.786,1.808],[.126,3.786,1.808]),o(new wt(.55,.71,.31,24),vt,0,6.01,.74),s(ht,.56,.065,0,6.195,.74),s(vt,.41,.067,0,6.206,.74);for(let L=0;L<24;L++){const O=L*ft/12;s(Wt,.021,.048,.497*Math.cos(O),6.24,.74+.497*Math.sin(O))}const M=[];for(let L=0;L<30;L++)M.push(K(-3.76-.097*L,.016,5+.36*Math.sin(L*.41)));o(new qi(new mr(M),54,.014,5),vt,0,0,0),o(new wt(.28,.56,.17,12),Wt,-6.64,.11,4.78),s(c,.24,.34,-6.64,.36,4.78),s(ht,.26,.057,-6.64,.55,4.78);for(let L=0;L<3;L++){const O=L*ft*2/3;i(vt,.018,[-6.64,.31,4.78],[-6.64+.63*Math.sin(O),.015,4.78+.63*Math.cos(O)])}const E=new an(1.52,.94,32,6),T=E.attributes.position;for(let L=0;L<T.count;L++)T.setZ(L,.067*Math.sin(14*T.getX(L)+T.getY(L)*3)+.04*Math.cos(T.getX(L)*8));o(E,g,5.49,1.91,3),s(ht,.022,2.48,4.72,1.24,3),t(ht,1.57,.025,.025,5.49,2.39,3),t(Wt,.85,.08,.63,-3.8,.41,5,.7);for(let L=0;L<10;L++)for(let O=0;O<6;O++)t(11720427,.06,.04,.062,-4.16+.08*L,.61-.062*O,4.85+.074*O,.7);for(const L of[-1,1])i(ht,.026,[-3.8+L*.34,0,5.29],[-3.8+L*.34,.46,4.93]);const C=-5.2,_=7.8;for(let L=0;L<3;L++){const O=L*ft*2/3+.3;i(ht,.014,[C+.42*Math.cos(O),0,_+.42*Math.sin(O)],[C,1.18,_])}t(Wt,.28,.22,.44,C,1.3,_,0,.45),s(vt,.065,.14,C+.11,1.3,_-.21,ft/2,0,-.45);const b=3.3,w=6.4;s(ht,.014,1.65,b,.82,w),t(ht,.36,.016,.016,b,1.62,w,0,.35);const R=new Ft({color:15594231,metalness:.38,roughness:.28,side:$t});o(new an(.32,1.22),R,b,.98,w,0,.35);const D=-6.8,F=-1.8;for(let L=0;L<3;L++){const O=L*ft*2/3;i(ht,.018,[D+.62*Math.cos(O),0,F+.62*Math.sin(O)],[D,1.42,F])}o(new Tt(.86,20,8,0,2*ft,0,1.08).scale(1,.36,1),new Ft({color:13222578,metalness:.55,roughness:.42,wireframe:!0}),D,1.92,F,-2.25),i(c,.026,[D,1.42,F],[D,2.24,F+.34]),t(ht,.48,.22,.32,1.65,.11,4.85,0,-.22),t(vt,.46,.04,.3,1.65,.23,4.85,0,-.22)}if(n.id==="a12"){for(let m=0;m<3;m++){const M=m*ft*2/3,E=Math.cos(M),T=Math.sin(M);s(Wt,.28,.09,8+E*1.9,.05,-7+T*1.9),i(Wt,.05,[8+1.9*E,.1,-7+1.9*T],[8,1.48,-7]),i(Wt,.038,[8+1.9*E,.1,-7+1.9*T],[8,.71,-7])}t(Wt,1.05,.58,.92,8,1.04,-7),s(Wt,.052,2.07,8,2.02,-7),f(8+.41,1.93,-7,.47),t(u,1.97,.08,1.06,8,3.04,-7,.75)}if(n.id==="a14"){for(const x of[-1,1])s(vt,.26,.134,6.4+.48*x,.263,5,0,0,ft/2),s(ht,.17,.14,6.4+.48*x,.263,5,0,0,ft/2),i(ht,.022,[6.4+.41*x,.34,5],[6.4+.28*x,.89,6.28]);t(ht,.58,.04,.04,6.4,.89,6.28),t(Wt,.94,.26,1.16,6.4,.52,5);for(let x=0;x<4;x++)s(ln,.07,.72,6.08+x*.17,.91,4.57);t(c,.61,.34,.51,6.48,.79,5.11)}if(y||n.rover){const x=y?4:6.7,v=y?5.4:6.5,m=y?.58:.92,M=y?3:2;for(const E of[-1,1])for(let T=0;T<M;T++){const C=(T/(M-1)-.5)*(y?1.03:2.26),_=y?.165:.39;s(vt,_,.19,x+m*E,_,v+C,0,0,ft/2),s(y?c:ln,_*.65,.2,x+m*E,_,v+C,0,0,ft/2);for(let b=0;b<18;b++){const w=b*ft/9;t(ht,.205,.02,.024,x+m*E,_+_*Math.cos(w),v+C+_*Math.sin(w),w)}i(ht,.032,[x+m*E,_,v+C],[x,.48,v+C*.61])}if(t(c,m*1.58,.36,y?1.38:2.65,x,.5,v),y){for(const T of[-1,1])t(u,.71,.038,1.28,x+.86*T,.72,v,0,0,.12*T),t(vt,.71,.025,1.29,x+.86*T,.687,v,0,0,.12*T);t(Wt,.85,.055,1.29,x,.71,v),t(g,.39,.23,.01,x,.5,v+.695),s(ht,.038,.72,x,1.03,v+.38),t(Wt,.4,.16,.18,x,1.41,v+.38),t(vt,.47,.18,.123,x,1.416,v+.45);for(const T of[-1,1]){const C=x+.134*T;for(const[_,b,w]of[[.087,.53,ht],[.073,.55,vt],[.047,.564,2707820],[.029,.57,vt]])s(w,_,.02,C,1.414,v+b,ft/2);t(ln,.045,.39,1.42,x+.454*T,.51,v),t(Wt,.146,.104,.092,x+.332*T,.606,v+.713),s(vt,.035,.056,x+.332*T,.606,v+.78,ft/2);for(const _ of[-.64,0,.64])t(ht,.697,.046,.019,x+.86*T,.723,v+_,0,0,.12*T);for(const _ of[.51,1.21])t(ht,.017,.052,1.303,x+_*T,.718+(_-.86)*.12,v);for(let _=0;_<3;_++){const b=x+m*T,w=(_-1)*.515;i(Wt,.036,[b,.17,v+w],[x+.51*T,.42,v+w*.54]),i(ln,.022,[b,.184,v+w],[x+.51*T,.39,v+w*.54-.18]),s(ht,.062,.253,b,.165,v+w,0,0,ft/2);for(let R=0;R<8;R++){const D=R*ft/4;i(ln,.009,[b+T*.106,.165,v+w],[b+T*.106,.165+.136*Math.sin(D),v+w+.136*Math.cos(D)])}}}for(let T=0;T<9;T++)s(T%3?ht:vt,.048,.027,x,.784+T*.063,v+.38);const E=[K(x-.13,.75,v+.25),K(x-.059,.86,v+.42),K(x-.071,1.2,v+.42),K(x,1.376,v+.39)];o(new qi(new mr(E),14,.013,6),vt,0,0,0),s(Wt,.155,.079,x,.77,v+.38),t(ln,.42,.095,.31,x+.18,.781,v-.27);for(let T=0;T<8;T++)t(vt,.022,.021,.265,x+.028+T*.044,.836,v-.27);s(ht,.011,.643,x+.326,1.053,v-.49),r(Wt,.03,.03,.03,x+.326,1.37,v-.49),f(x-.2,1.12,v-.37,.24),i(ht,.024,[x-.22,.46,v+.68],[x-.34,.52,v+1.04]),i(c,.019,[x-.34,.52,v+1.04],[x-.26,.34,v+1.28]),s(vt,.052,.09,x-.26,.28,v+1.31,.4),s(ht,.04,.44,-.32,2.52,.36),t(Wt,.24,.16,.2,-.32,2.78,.36),s(vt,.048,.06,-.32,2.78,.48,ft/2)}else{for(const E of[-1,1])t(Wt,.55,.64,.1,x+E*.39,1,v-.34,-.21);f(x+.58,1.71,v+.9,.42),s(ln,.023,2,x-.62,1.37,v+.94)}}const p=a();for(const x of p.children)x.castShadow=x.receiveShadow=!0;return p}function Yy(n){const e=li();if(!n.china)for(let t=0;t<39;t++){const i=t/38,r=i<.47?i*10:4.7+(i-.47)*5,s=3.84+Math.sin(i*ft)*1.65+(t%2?.11:-.11)+Math.max(i-.48,0)*11,o=i<.47?-.33:-1.12;for(let a=0;a<9;a++)e.box(4802372,.023,.006,.119,r+(a-4)*.032*Math.cos(o),.006,s-(a-4)*.032*Math.sin(o),0,o)}if(n.rover||n.china){const t=n.china?4:6.7,i=n.china?5.4:6.5;if(n.china)for(let r=0;r<12;r++)for(const s of[-1,1])e.box(6841186,.17,.004,.026,(.46+r*.01)*s,.0045,4.4+r*.05);for(let r=0;r<104;r++){const s=r/104,o=s*ft,a=t*.5;for(const l of[-1,1]){const c=a+l*(n.china?.58:.92);e.box(r%3?6578783:5525582,.169,.004,.023,a-c*Math.cos(o),.0045,i-.4+c*Math.sin(o),0,o)}}}return e.end()}function Zy(n,e,t){const i=Array.from({length:37},()=>{const d=t()*ft*2,p=2+t()**2*28,x=22+p+t()*114;return[x*Math.sin(d),x*Math.cos(d),p]});if(e.custom){i.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let d=0;d<22;d++){const p=t()*2*ft,x=1.9+5*t(),v=13+x+t()*47;i.push([Math.sin(p)*v,Math.cos(p)*v,x])}}function r(d,p){const x=Math.hypot(d,p);if(!e.custom&&x<14)return 0;let v=.28*Math.sin(d*.43+p*.16)*Math.sin(p*.25)+.082*Math.sin(d*1.18-p*1.31);v+=e.relief*.47*Math.sin(d*.082)*Math.cos(p*.046);for(const[T,C,_]of i){const b=((d-T)**2+(p-C)**2)/(_*_);b<2.25&&(v+=_*(.075*Math.exp(-12*(b-1)**2)-.24*(1-os(b,0,1))))}const m=Math.atan2(d,p),M=e.seed,E=1.7+.58*Math.sin(7*m+M)+.32*Math.cos(m*21)+.13*Math.cos(m*49+M)+.06*Math.cos(133*m);return v*(e.custom?os(x,2,6):os(x,14,32))+e.relief*E*3.7*os(x,75+17*Math.sin(8*m),212+16*Math.sin(19*m))}const s=new an(520,520,244,244).rotateX(-ft/2),o=s.attributes.position,a=[];for(let d=0;d<o.count;d++){const p=o.getX(d),x=o.getZ(d),v=r(p,x);o.setY(d,v),s.attributes.uv.setXY(d,p/8,x/8);const m=e.custom?0:Math.exp(-.087*(p*p+x*x)),M=(e.id==="a16"?1:.82)*(.9-.37*m+.17*t()+.13*Math.sin(.43*p)*Math.cos(.25*x));a.push(M,M*.968,M*.95)}s.setAttribute("color",new ot(a,3)),s.computeVertexNormals();const l=Vt(768,768,(d,p,x)=>{const v=d.createImageData(p,x);for(let m=0;m<v.data.length;m+=4){const M=132+68*t()+31*t();v.data.set([M,M,M,255],m)}d.putImageData(v,0,0);for(let m=0;m<480;m++){const M=t()*p,E=t()*x,T=t()*74+7,C=d.createRadialGradient(M,E,0,M,E,T);C.addColorStop(0,t()<.5?"#322f3024":"#e8e3d920"),C.addColorStop(1,"#88888800"),d.fillStyle=C,d.fillRect(M-T,E-T,2*T,2*T)}for(let m=0;m<14e3;m++){const M=t()*p,E=t()*x,T=.4+t()**8*5;d.fillStyle="#25252859",d.beginPath(),d.ellipse(M+T*.61,E,T*1.24,T*.68,-.3,0,2*ft),d.fill(),d.fillStyle="#e3dfda6b",d.beginPath(),d.arc(M,E,T*.71,0,2*ft),d.fill()}});l.wrapT=l.wrapS=Ki,l.anisotropy=4;const c=new Ft({vertexColors:!0,map:l,bumpMap:l,bumpScale:.026,roughness:1});if(e.id==="a17"){const d=new Mt(new bs(1.2,29),new Ft({map:l,color:11626561}));d.rotation.x=-ft/2,d.position.set(-5.6,.003,2.7),d.scale.y=.57,d.receiveShadow=!0,n.add(d)}const u=new Mt(s,c);u.receiveShadow=!0,n.add(u);const h=new gs(1,2),g=h.attributes.position;for(let d=0;d<g.count;d++){const p=g.getX(d),x=g.getY(d),v=g.getZ(d),m=.86+.15*Math.sin(5*p+3*v)*Math.cos(7*x)+.084*Math.cos(11*v-3*x);g.setXYZ(d,p*m+.21*x,Math.min(.61,x*m),v*m)}h.computeVertexNormals();const f=new yr(h,new Ft({map:l,bumpMap:l,bumpScale:.067,roughness:1}),2700),y=new Xt,S=new it;for(let d=0;d<f.count;d++){const p=t()*ft*2,x=1+t()**2*103,v=Math.cos(p)*x,m=Math.sin(p)*x,M=.018+t()**7*(x<11?.14:x<21?.42:1.56);y.position.set(v,r(v,m)-M*.18,m),y.scale.set(M*(1+t()*.88),M*.77,M),y.rotation.set(t(),t()*6,t()*.7),y.updateMatrix(),f.setMatrixAt(d,y.matrix),f.setColorAt(d,S.setScalar(.18+t()*.49))}return f.castShadow=f.receiveShadow=!0,n.add(f),r}function Jy(n,e,t,i){let r=t.seed;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=new Et;n.add(o);const a=Zy(o,t,s);t.custom||o.add(jy(t,s),Yy(t));const l=t.id==="ce3"?qy(a):null;l&&o.add(l.group);const c=new cc(16774631,3.48);c.position.set(-33,17,13),c.castShadow=!0;const u=c.shadow;u.mapSize.setScalar(i.shadow),Object.assign(u.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),u.camera.updateProjectionMatrix(),u.bias=-15e-5,u.normalBias=.023,u.autoUpdate=!1,u.needsUpdate=!0,e.shadowMap.enabled=!0,o.add(c,c.target,new ef(10859222,12893618,.39));const h=new Et;n.add(h);const g=[];for(let Q=0;Q<3e3;Q++)g.push(...K().setFromSphericalCoords(2700,Math.acos(s()),s()*ft*2));const f=new Rt;f.setAttribute("position",new ot(g,3)),h.add(new so(f,new ps({color:8489121,size:1.1,sizeAttenuation:!1})));const y=Math.asin(Math.cos(t.lat*ft/180)*Math.cos(t.lon*ft/180));let S;if(y>0){const Q=new Qh().load("./maps/2k_earth_daymap.jpg");Q.colorSpace=Cn,S=new Et;const z=new Mt(new Tt(28,48,32),new Ft({map:Q,emissiveMap:Q,emissive:8165320,roughness:.72})),se=new Mt(new Tt(29.8,36,24),new At({color:5089535,transparent:!0,opacity:.26,side:en,blending:Ji,depthWrite:!1}));S.add(z,se),S.position.set(.35*Math.cos(y),Math.sin(y),-.94*Math.cos(y)).setLength(1580),z.rotation.set(.46,-.74,-.3),h.add(S)}const d=180,p=new Float32Array(d*3),x=new Float32Array(d*3),v=new Float32Array(d),m=new Rt;m.setAttribute("position",new Mn(p,3).setUsage(xr));const M=Vt(64,64,Q=>{const z=Q.createRadialGradient(32,32,0,32,32,32);z.addColorStop(0,"rgba(225,220,210,0.65)"),z.addColorStop(.5,"rgba(175,170,162,0.22)"),z.addColorStop(1,"rgba(140,136,130,0)"),Q.fillStyle=z,Q.fillRect(0,0,64,64)}),E=new ps({map:M,size:.42,transparent:!0,opacity:.55,depthWrite:!1,color:14341320}),T=new so(m,E);T.frustumCulled=!1,o.add(T);let C=0;function _(Q,z,se,Y,ee,ve){for(let de=0;de<Y;de++){const Te=C++%d,He=Te*3,je=s()*ft*2,U=.15+s()*ee;p[He]=Q+Math.cos(je)*U,p[He+1]=z+.05,p[He+2]=se+Math.sin(je)*U;const Qe=.6+s()*1.8;x[He]=Math.cos(je)*Qe*ee,x[He+1]=ve*(.45+s()*.75),x[He+2]=Math.sin(je)*Qe*ee,v[Te]=.65+s()*.55}}function b(Q){let z=!1;for(let se=0;se<d;se++){const Y=se*3;if(v[se]>0){z=!0,v[se]=Math.max(0,v[se]-Q),p[Y]+=x[Y]*Q,p[Y+1]+=x[Y+1]*Q,p[Y+2]+=x[Y+2]*Q,x[Y+1]-=1.62*Q;const ee=a(p[Y],p[Y+2])+.02;p[Y+1]<ee&&(p[Y+1]=ee,v[se]=0)}else p[Y+1]=-999}T.visible=z,z&&(m.attributes.position.needsUpdate=!0)}const w=K(),R=K(),D=t.custom?0:t.china?10.9:t.rover?17:14,F={site:t,group:o,sky:h,location:t,altitude:0,speed:0,descent:0,stepped:!1,eye:w,reset:le,update:q,dispose:Z};let L=0,O=0,X=0,k=0,te=!1;F.earthrise=Q=>{if(!S)return;const z=-.04+.32*os(Q,0,9);S.position.set(-.24,Math.sin(z),-Math.cos(z)).setLength(1580),S.scale.setScalar(1.52)};function le(){S&&(S.scale.setScalar(1),S.position.set(.35*Math.cos(y),Math.sin(y),-.94*Math.cos(y)).setLength(1580)),F.rise=null,F.descent=4,F.stepped=!1,L=O=X=k=0,te=!1,v.fill(0),w.set(t.custom?0:t.china?1.8:t.rover?2.93:1.74,8,D+14),q(0,K(),1)}function q(Q,z,se,Y=!1){if(R.copy(w),F.stepped=!1,z.lengthSq()&&(F.descent=0),F.descent){const U=F.descent;F.descent=Math.max(0,F.descent-Q);const Qe=os(F.descent,0,4);w.z=D+14*Qe,w.y=1.64+(t.custom?22:6.36)*Qe,Q>0&&F.descent>0&&F.descent<2.6&&!t.custom&&_(0,a(0,0),0,Math.ceil(3+4*(1-F.descent/2.6)),2.4,.55),U>0&&F.descent===0&&_(w.x,a(w.x,w.z),w.z,18,1.5,.7)}else{if(F.guided&&z.lengthSq()===0){const Pe=os(F.guided,4,10);w.z=D-(t.china?2.25:5.7)*Pe,w.x=t.china?1.8+1.06*Pe:1.74-1.96*Pe,L=F.guided>4&&F.guided<10?Math.pow(Math.abs(Math.sin((F.guided-4)*1.55)),.75)*(Y?.16:.36):we.damp(L,0,7,Q)}else{const Pe=z.length(),ze=Q*ss(se*1.9,.06,18)/Math.max(1,Pe),V=Math.hypot(z.x,z.z),xe=a(w.x,w.z)+1.64;if(z.y>.22||w.y-L-X>xe+.95)L=we.damp(L,0,10,Q),O=0,X=we.damp(X,0,10,Q),te=!1,w.addScaledVector(z,ze);else{w.x+=z.x*ze,w.z+=z.z*ze,z.y<-.22&&(w.y+=z.y*ze),V>.04&&Q>0&&(k+=Q*1.9,L<=.001&&O<=0&&(O=Y?ss(1.16+Math.log1p(se)*.12,1.12,1.36):ss(1.56+Math.log1p(se)*.2,1.5,1.98),te=!0)),(L>0||O>0)&&(O-=1.62*Q,L+=O*Q,L<=0&&(L=0,O=0,te&&(te=!1,X=Y?-.03:-.09,F.stepped=!0,_(w.x,a(w.x,w.z),w.z,12,.52,.55)))),X=we.damp(X,0,8,Q);const be=a(w.x,w.z)+1.64;w.y=be+L+X}}const U=Math.hypot(w.x,w.z);U>108&&(w.x*=108/U,w.z*=108/U);const Qe=t.china?1.46:2.41;if(!t.custom&&w.y<(t.china?3.2:6.6)&&Math.hypot(w.x,w.z)<Qe){const Pe=Math.atan2(w.z,w.x);w.x=Math.cos(Pe)*Qe,w.z=Math.sin(Pe)*Qe}w.y=ss(w.y,a(w.x,w.z)+1.52,52)}Q>0&&(b(Q),l?.update(Q));const ee=t.lat*ft/180,ve=Math.hypot(w.x,w.z-D)/1737e3,de=Math.atan2(w.x,D-w.z),Te=Math.asin(ss(Math.sin(ee)*Math.cos(ve)+Math.cos(ee)*Math.sin(ve)*Math.cos(de),-1,1)),He=t.lon+Math.atan2(Math.sin(de)*Math.sin(ve)*Math.cos(ee),Math.cos(ve)-Math.sin(ee)*Math.sin(Te))*180/ft;F.location={lat:Te*180/ft,lon:(He+540)%360-180},F.altitude=Math.max(1.64,w.y-a(w.x,w.z)),F.speed=Q?R.distanceTo(w)/Q/1e3:0;const je=!Y&&L>0?Math.sin(k)*.045*Math.min(1,L*4):0;o.position.set(-(w.x+je),-w.y,-w.z),o.updateMatrixWorld(),u.updateMatrices(c)}function Z(){const Q=new Set;for(const z of[o,h])z.removeFromParent(),z.traverse(se=>{se.geometry?.dispose(),se.material&&Q.add(se.material)});for(const z of Q)z.map?.dispose(),z.dispose();u.dispose(),e.shadowMap.enabled=!1}return le(),F}function Ky(){const n=[new N(-.97,.243,0),new N(.97,-.243,0),new N],e=[new N(.5062,.4324,.06),new N(.4422,.4324,-.06),new N(-.9484,-.8648,0)],t=new N;function i(h){for(let g=1;g<3;g++)for(let f=0;f<g;f++){t.subVectors(n[f],n[g]);const y=h/(t.lengthSq()*t.length());e[g].addScaledVector(t,y),e[f].addScaledVector(t,-y)}}function r(h){for(let g=0;g<3;g++)n[g].addScaledVector(e[g],h)}const s=1/128,o=s/(2-Math.cbrt(2)),a=s-2*o;let l=0,c=0;function u(h,g){for(l+=h;l>=s;)i(o/2),r(o),i((o+a)/2),r(a),i((o+a)/2),r(o),i(o/2),l-=s,++c%4===0&&g?.(n)}return{p:n,v:e,advance:u}}const bn={rate:1,time:0};let zu=1;const Bn={get value(){return bn.rate||zu},get label(){return Number(this.value.toPrecision(4))+"×"},get fraction(){return(Math.log10(this.value)+2)/4},set(n){bn.rate=zu=10**(Math.max(0,Math.min(1,n))*4-2)},nudge(n){this.set(this.fraction+n/400)},pause(){bn.rate=bn.rate?0:zu}},ua=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],uh=K(0,1,0),Pm=[];function Hc(n,e,t){for(const[i,r]of n.entries()){const s=he[r],o=he[e].p,a=s.p.clone().sub(o);s.orbit={center:o,offset:a,angle:0,omega:2*Math.PI/t[i]},Pm.push(s)}}Hc(ua,"sun",[45,67,98,130,178,242,311,402]);Hc(["station","moon"],"earth",[1/0,32]);Hc(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);Hc(["titan"],"saturn",[65]);const lf=["alpha","beta","proxima"].map(n=>he[n]),cf=he.tris.p.clone().add(K(0,38e5,-125e5)),$y=he.tris.p.clone().sub(cf),Qy=he.tri.p.clone().sub(he.tris.p),Od=Ky(),e_=new On().setFromEuler(new wn(.68,-.34,.22)),Lm=()=>bn.time*.008;for(const n of lf)n.trail={points:Array.from({length:128},()=>K()),next:0,count:0};function Dm(n,e){n.copy(e).applyQuaternion(e_).multiplyScalar(445e4).add(cf)}function t_(n){for(let e=0;e<3;e++){const t=lf[e].trail;Dm(t.points[t.next],n[e]),t.next=(t.next+1)%t.points.length,t.count=Math.min(t.count+1,t.points.length)}}function Im(n){Od.advance(n*2.6,t_);for(let e=0;e<3;e++)Dm(lf[e].p,Od.p[e])}Im(0);function n_(n){const e=bn.time+=n*bn.rate;for(const t of Pm){const i=t.orbit;i.angle=e*i.omega,t.p.copy(i.offset).applyAxisAngle(uh,i.angle).add(i.center)}he.tris.p.copy($y).applyAxisAngle(uh,Lm()).multiplyScalar(.93+.07*Math.cos(e*.05)).add(cf),he.tri.p.copy(he.tris.p).add(Qy),Im(n*bn.rate)}const lo=new On().setFromEuler(new wn(.4,-.51,.3,"ZYX")),dc=K(0,0,1).applyQuaternion(lo),pc={m31:new wn(-Math.acos(.34),0,-.976,"ZYX"),opo0328a:new wn(-Math.acos(.127),0,-.1,"ZYX")},mc={aurora:[.865,.879],typhoon:[.903,.605],storm:[.647,.373]};for(const n of ji)mc[n.id]=[.5+n.lon/360,.5+n.lat/180];const Si={blueRing:["进入蓝色星环","m31",()=>K(.19,-.57,.114).applyEuler(pc.m31).multiplyScalar(he.m31.r)],dustLane:["穿越尘埃带","opo0328a",()=>K(-.25,-.71,.066).applyEuler(pc.opo0328a).multiplyScalar(he.opo0328a.r)],m31View:["星系全景","m31"],hatView:["星系全景","opo0328a"],landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>K(0,0,he.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>K(0,0,he.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>K(0,0,he.earth.r*1.36)],aurora:["极地极光","earth",()=>K(0,0,he.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>dc.clone().multiplyScalar(.003)],system:["俯瞰太阳系","sun",()=>K(0,7.5,3.6).multiplyScalar(Pn)],earthMoon:["地月公转","earth",()=>K(0,89500,24e3)],rings:["穿入土星环","saturn",()=>K(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*he.saturn.r).applyAxisAngle(K(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>K(-.21,.046,.085).multiplyScalar(he.heic0506a.r)],outside:["从轨道看","tris"],suns:["三日共舞","tris",()=>K(0,0,he.tris.r*9.5).applyAxisAngle(uh,Lm())],pale:["回望暗淡蓝点","voyager",()=>K(0,0,.008)],rise:["月面地出","moon",()=>K(0,0,he.moon.r*1.008)],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>K(0,0,he.hole.r*5.1)],disk:["俯瞰吸积盘","hole",()=>K(0,4.3,6.3).multiplyScalar(he.hole.r)],home:["返回舱外","station"]};for(const n of ji)Si[n.id]=[n.name,"moon",()=>K(0,0,he.moon.r*1.008)];for(const n of["sun","earth","moon","saturn","jupiter","tris"])Si[n]=["近看"+he[n].name,n,()=>K(0,0,he[n].r*1.055)];function ll(n,e=t=>t.d){const t=(s,o,a)=>{const l=Math.max(0,Math.min(1,(s-o)/(a-o)));return 1-l*l*l*(l*(l*6-15)+10)};if(n===he.earth||n===he.moon){const s=n===he.earth,o=s?he.moon:he.earth;return 1-(s?.922:.72)*t(e(o),o.r*3.2,o.r*3.2+24e3)}if(n!==he.sun)return 1;let i=0,r=1;for(const s of ua){const o=he[s],a=t(e(o),Math.max(76e3,o.r*6),Math.max(14e5,o.r*34));a>i&&(i=a,r=Math.min(1,.015*Math.sqrt(Pn*e(n))/n.r))}return 1-(1-r)*i}Object.assign(ep,{钟:"鐘",厘:"釐",旷:"曠",篮:"籃",宽:"寬",摄:"攝",亿:"億",题:"題",没:"沒",龙:"龍",氢:"氫"});const Um=`
空间站约 90 分钟绕地球一圈，航天员每天能看到 16 次日出。|The station circles Earth every 90 minutes. Crews see 16 sunrises a day.|Da una vuelta cada 90 minutos. La tripulación ve 16 amaneceres al día.|Un tour toutes les 90 minutes, soit 16 levers de soleil par jour.|Eine Runde dauert 90 Minuten. Die Crew sieht 16 Sonnenaufgänge am Tag.|約90分で地球を一周し、1日に16回の日の出が見えます。|약 90분마다 지구를 돌아 하루에 16번 해돋이를 봅니다.
天和核心舱长 16.6 米。乘组通常在这里生活约半年。|Tianhe is 16.6 m long. A crew usually lives here for about six months.|Tianhe mide 16,6 m. Cada tripulación vive aquí unos seis meses.|Tianhe mesure 16,6 m. Un équipage y vit environ six mois.|Tianhe ist 16,6 m lang. Eine Crew lebt hier rund sechs Monate.|天和は全長16.6 m。乗組員は通常約半年ここで暮らします。|톈허의 길이는 16.6m입니다. 승무원은 보통 약 6개월을 지냅니다.
月球正以每年约 3.8 厘米的速度慢慢远离地球。|The Moon drifts about 3.8 cm farther from Earth every year.|La Luna se aleja unos 3,8 cm de la Tierra cada año.|La Lune s’éloigne d’environ 3,8 cm par an.|Der Mond entfernt sich jedes Jahr rund 3,8 cm von der Erde.|月は毎年約3.8 cmずつ地球から遠ざかっています。|달은 해마다 약 3.8cm씩 지구에서 멀어집니다.
两位航天员在舱外走了约两个半小时，留下的激光反射器至今仍在使用。|Two astronauts walked here for 2.5 hours. Their laser reflector still works.|Dos astronautas caminaron 2,5 horas. Su reflector láser aún funciona.|Deux astronautes ont marché 2 h 30. Leur réflecteur laser sert encore.|Zwei Astronauten liefen hier 2,5 Stunden. Ihr Laserreflektor dient noch.|二人は約2時間半活動しました。レーザー反射鏡は今も現役です。|두 사람이 약 2시간 반을 걸었고 레이저 반사경은 지금도 쓰입니다.
玉兔得名于嫦娥奔月的广寒宫传说，转身回望便是广寒宫。|Named for Chang’e’s Jade Rabbit. Turn around to see the Moon Palace.|Lleva el nombre del Conejo de Jade de Chang’e. Gira y verás el palacio.|Nommé d’après le Lapin de Jade de Chang’e. Retournez-vous vers le palais.|Benannt nach Chang’es Mondhasen. Dreh dich um zum Mondpalast.|玉兎の名は嫦娥の月宮伝説に由来します。振り返ると広寒宮です。|위투는 항아의 달궁전 옥토끼에서 유래했습니다. 뒤돌아보면 광한궁입니다.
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
`).map(n=>n.split("|")),i_=5;function r_(n){const e=Um[n];return e?hi.startsWith("zh")?Be(e[0]):e[xc.indexOf(hi)-1]:""}const s_={sun:[1392700,28,"25 d","5,500"],mercury:[4879,.38,"59 d","−180 … 430","3.2 min"],venus:[12104,.91,"243 d","465","6 min"],earth:[12742,1,"23.9 h","15","8.3 min"],moon:[3475,.17,"27.3 d","−173 … 127","8.3 min"],mars:[6779,.38,"24.6 h","−65","12.7 min"],jupiter:[139820,2.53,"9.9 h","−110","43 min"],saturn:[116460,1.07,"10.7 h","−140","80 min"],uranus:[50724,.89,"17.2 h","−195","2.7 h"],neptune:[49244,1.14,"16.1 h","−200","4.2 h"],io:[3643,.18,"1.8 d","−130","43 min"],europa:[3122,.13,"3.6 d","−160","43 min"],ganymede:[5268,.15,"7.2 d","−160","43 min"],callisto:[4821,.13,"16.7 d","−140","43 min"],titan:[5150,.14,"15.9 d","−179","80 min"],ceres:[940,.03,"9.1 h","−105","23 min"],pluto:[2377,.06,"6.4 d","−230","5.5 h"]},o_=["直径","重力","自转周期","温度","阳光抵达"];function a_(n){const e=s_[n];return e?e.map((t,i)=>[Be(o_[i]),i===0?t.toLocaleString("en-US")+" km":i===1?t+" g":i===3?t+" °C":t]):[]}const Nm=[["station","天宫出舱","欢迎登上星际航班。","从地球的蓝色边缘出发。前方亮着青色灯环的地方是天和舱门。"],["station","天和核心舱","穿过对接口，我们要进入航天员的家。","左侧是植物培养架，右侧是软管接头。穿过圆形舱门就是生活区。","cabin",9],["moon","月海与地球","跨过地月之间的黑暗，下一站是月球轨道。","深色的月海是凝固的熔岩平原。找找月球旁那颗蓝色的地球。"],["moon","静海 · 阿波罗 11 号","我们将降落在静海。1969 年，人类在这里第一次踏上月球。","沿金色登月舱的舷梯向下看，第一批靴印就留在这一带。","a11",13],["moon","雨海 · 玉兔号","飞越月海，前往嫦娥三号的着陆点。","沿两排车辙找找玉兔号。它从嫦娥三号的坡道驶上月面。","ce3",13],["moon","回望 · 月面地出","留在雨海，望向远处的山脊。","想象地球从山后升起。这是艺术演示，雨海的地球通常悬在高处。","rise",11],["sun","太阳活动区","朝太阳靠近。明亮的光球上，有些地方比周围暗。","黑子比周围冷。看太阳边缘，炽热的气体沿磁场拱起又落下。","activeSun",10],["sun","俯瞰太阳系","我们正在离开黄道面，把太阳系收入眼底。","沿轨道由内向外看。绕着地球转的小圆环是月球的轨道。","system"],["mercury","水星","从最靠近太阳的行星开始。","陨石撞击留下的环形山，在水星稀薄的大气下保存了很久。"],["venus","金星","前方的金色世界有一层厚厚的云。","我们看到的是云顶。金星的自转方向与地球相反。"],["earth","地球","离开金星，回到我们最熟悉的蓝色星球。","看白云下的海洋。等我们追上旅行者，整颗地球会缩成一个光点。"],["mars","火星峡谷","下一站是火星。红色的尘埃下藏着一道巨大的伤痕。","赤道附近的水手峡谷横跨数千公里。"],["belt","小行星带","穿过火星与木星之间的岩石群。","这些碎块来自太阳系形成的早期。这里为游览放大了岩石的密度。"],["jupiter","木星风暴","前方的气态巨行星能装下一千多个地球。","云带间的红色漩涡是一场持续了数百年的巨大风暴。"],["saturn","土星环缝","远看像一整张唱片的土星环，其实有无数条细环。","注意环上那条深色弧线，它叫卡西尼环缝。"],["saturn","穿越冰环","现在降低高度，看看光环由什么组成。","近处的冰岩和远处的细粒以不同速度掠过。","rings",10],["uranus","天王星","接下来是一颗几乎躺着自转的冰巨星。","沿细环观察它倾斜的自转轴。天王星的一个季节长达二十多年。"],["neptune","海王星","现在抵达八大行星中最外侧的一颗。","蓝色云层之下是剧烈的大气运动，风速可超过音速。"],["pluto","冥王星","越过海王星，进入柯伊伯带。","在这颗矮行星上找找心形的汤博区，左半边是广阔的氮冰平原。"],["voyager","旅行者 1 号","加速追赶一艘在 1977 年离开地球的飞船。","我们已与旅行者并肩飞行。它的高增益天线仍朝向遥远的家园。"],["voyager","金唱片","随船出发的还有地球上的声音、音乐和问候。","唱片封套上刻着播放说明。谁会是下一位听众？",!0],["voyager","回望 · 暗淡蓝点","让我们调出旅行者 1 号在 1990 年拍下的照片。","光束里那个不到一个像素的蓝点，就是地球。我们都曾在那里。","pale",13],["tris","三颗太阳","进入虚构的三体世界。三颗恒星在引力中立体翻滚，牵引出难以预测的乱纪元。","三色阳光交替炙烤行星表面。试着追踪其中一颗，猜猜它下一次转向。","suns",16],["tris","三体星","向下靠近三体星，三颗太阳正同时照亮这颗饱经炙烤与冰封的行星。","高纬极地透出冷冽的信息脉络，观测者正在实验场同步磁约束环。"],["tri","智子实验场","前方是三体极地粒子加速器。镜面观测者正准备启动质子二维展开。","抬头看，银白镜面与蚀刻电路正覆盖整片苍穹，高维褶皱在天顶闪现。","lab",15],["milky","寻找太阳","回望银河系。刚刚启程的地方，已经小到只剩一个光点。","金色信标指向猎户臂上的太阳。下一站就在银河系的明亮中心。"],["hole","银心黑洞","我们正驶向人马座 A*。留意星光如何绕过中央的阴影。","吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。",!1,10],["m31","仙女座星系","从仙女座出发的光，要走约两百五十万年才能到达地球。","穿过明亮的蓝色星环，我们已来到银河系之外。",!1,10],["heic0506a","涡状星系","下一站是一对相互牵引的星系。","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","深入旋臂","现在穿进旋臂，蓝色区域聚集着年轻的恒星。","向身后看，星团已将我们包围。","arm",10],["opo0328a","草帽星系","接下来，从侧面接近一个星系。","那条狭长的尘埃带遮住了部分星光，勾勒出草帽的轮廓。"],["horizon","宇宙的尽头","我们能看到的最远处，会是宇宙的边缘吗？","光来得及抵达的范围是观测边界。接下来是三种空间形态的猜想。",!1,34]],Kt=Nm.map(([n,,,e,t=!1,i=7],r)=>[n,tp(r,e),t,i+(Um[r]?i_:0)]),vs=Nm.map(([,n,e])=>[Be(n),hi.startsWith("zh")?Be(e):Be("下一站 · ")+Be(n)]);function Fm(n){return n>qt?Number((n/qt).toPrecision(3))+" 光年/s":n>ca?Number((n/ca).toPrecision(3)).toLocaleString("en-US")+" c":n<1?(n*1e3).toFixed(1)+" m/s":Kn(n)+"/s"}const Lo=K(),l_=new On;function zm(n,e){return Lo.copy(n).normalize().applyQuaternion(l_.copy(e).invert()),{angle:Math.atan2(Lo.x,Lo.y),behind:Lo.z>0,aligned:Lo.z<-.988}}function Om(n){return n.route?n.route.p<.5?"加速":"减速":n.speed?"推进":"悬停"}const km=-Math.atan2(.62,1.62);function c_(n){const e=Vt(1024,232,()=>{});e.generateMipmaps=!1,e.minFilter=Fn;const t=e.image.getContext("2d"),i=new Et;n.add(i);const r={transparent:!0,depthTest:!1,depthWrite:!1},s=new Mt(new an(1.12,.254),new At({...r,map:e}));s.position.set(0,-.62,-1.62),s.rotation.x=km,s.renderOrder=8090;const o=new Mt(new oo(.023,.07,4),new At({...r,color:16761451}));o.renderOrder=8091,i.add(s,o);let a="",l=0;return function(u,h,g,f,y,S,d,p,x,v=null){if(i.visible=h.active&&!h.menu&&(!!x||y>=0||!!p||h.source!=="controller"&&!!g.route),!i.visible)return;i.position.copy(h.head),i.quaternion.copy(h.orientation);const{angle:m,behind:M,aligned:E}=zm(g.route?.sight||f.delta,h.orientation),C=f.id==="voyager"&&y>=0&&Kt[y][2]===!0?we.clamp(-f.delta.z*1e3-1.119+h.head.z,.48,1.62):1.62;if(s.position.set(0,-.62,-1.62).multiplyScalar(C/1.62),s.scale.setScalar((y>=0?1.22:1)*C/1.62),o.visible=!x&&!E&&y<0&&!p,o.rotation.z=-m,o.position.set(.53*Math.sin(m),.37*Math.cos(m),-1.35),u<l)return;l=u+(x?.progress!=null?.05:.16);const _=(Math.round(Math.atan2(h.look.x,-h.look.z)*180/Math.PI)+360)%360,b=x?x.title:p?"星际漫游  ·  旅程已中断":y>=0?"星际漫游   "+String(y+1).padStart(2,"0")+" / "+Kt.length+"     "+vs[y][0]+"   ·   "+(S?"已暂停":g.route?"前往途中":"到站观景"):f.name+(M?" · 身后":"")+"    "+_+"°   "+(S?"暂停":Om(g))+"  "+Fm(S?0:g.speed),w=x?.hint||p||(y>=0?S?h.source==="controller"?"在控制面选择继续或换站，推进即可自由飞行":"翻掌打开控制面，选择继续或自由飞行":d:g.route?"距目标 "+Kn(f.d):h.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"抬右手指向飞行  ·  左捏选取  ·  翻掌导航"),R=Be(b),D=d===w?w:Be(w),F=x?.progress??v,L=Math.round(448*(F||0)),O=R+D+(F!=null?L:-1);if(O===a)return;a=O,t.clearRect(0,0,1024,232),t.font="500 46px system-ui";const X=t.measureText(D).width>944,k=X?0:28;if(t.fillStyle="#03142358",t.beginPath(),t.roundRect(0,k,1024,232-2*k,32),t.fill(),t.shadowBlur=6,t.shadowColor="#000",t.shadowOffsetY=2,t.textAlign="center",t.fillStyle="#9fffe7",t.font="600 39px system-ui",t.fillText(R,512,k+56,954),t.fillStyle="#f5fbff",t.font="500 46px system-ui",X){let te=Math.ceil(D.length/2);if(D.includes(" ")){let le=te,q=1/0;for(let Z=1;Z<D.length-1;Z++)D[Z]===" "&&Math.abs(Z-te)<q&&(q=Math.abs(Z-te),le=Z+1);te=le}else{for(let le=te-3;le<=te+3;le++)if("。！？，、 ".includes(D[le])){te=le+1;break}"。！？，、".includes(D[te])&&te++}t.fillText(D.slice(0,te).trimEnd(),512,127,952),t.fillText(D.slice(te).trimStart(),512,188,952)}else t.fillText(D,512,155,952);t.shadowBlur=0,t.shadowOffsetY=0,F!=null&&(t.fillStyle="#ffffff38",t.fillRect(288,218-k,448,5),t.fillStyle="#9fffe7",t.fillRect(288,218-k,L,5)),e.needsUpdate=!0}}function u_(n){const e=2*Math.min(n,1-n);return e<=0?0:.5*Math.exp(2-2/e)}const $s=n=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(n.kind),h_=dc.clone().multiplyScalar(.00902),Ou=lo.clone().invert();function kd(n,e,t,i,r){const s=e.x*e.x+e.y*e.y,o=n.x*e.x+n.y*e.y,a=n.x*n.x+n.y*n.y-t*t,l=o*o-s*a;if(l<0||s<1e-12&&a>0)return 1/0;let c=s<1e-12?-1/0:(-o-Math.sqrt(l))/s,u=s<1e-12?1/0:(-o+Math.sqrt(l))/s;if(Math.abs(e.z)<1e-9){if(n.z<i||n.z>r)return 1/0}else{const h=(i-n.z)/e.z,g=(r-n.z)/e.z;c=Math.max(c,Math.min(h,g)),u=Math.min(u,Math.max(h,g))}return c>=0&&c<=u?Math.max(0,c-5e-5):1/0}const f_=he.voyager.p.clone().sub(he.sun.p).setLength(17);class d_{stationLocal=K();anchor=he.station;offset=K(0,0,this.anchor.r*this.anchor.view);heading=K(0,0,-1);velocity=K();speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}stopMotion(){this.velocity.setScalar(0),this.speed=0}tick(e){he.voyager.p.addScaledVector(f_,e),this.route||n_(e),this.locate()}locate(){let e=1/0;for(const i of on){i.delta.subVectors(i.p,this.anchor.p).sub(this.offset),i.d=i.delta.length();let r=$s(i)?i.d-i.r:i.d;i.id==="milky"&&i.d<i.r*.75||r<e&&(e=r,this.nearest=i)}const t=this.stationLocal.copy(he.station.delta).negate().applyQuaternion(Ou);if(this.cabin=t.z<.00902&&t.z>-.0118&&Math.hypot(t.x,t.y)<(t.z>.00568?86e-5:.0015),this.nearest.section===4&&this.nearest!==he.hole&&(e=Math.max(e,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,e*.26)*this.throttle,this.nearest===he.saturn){const i=he.saturn,r=Math.abs(i.delta.x*-.188+i.delta.y*.927+i.delta.z*.325)/i.r,s=Math.hypot(i.delta.x,i.delta.y,i.delta.z)/i.r;s>1.14&&s<2.39&&(this.stepSpeed*=.061+.939*we.smoothstep(r,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(e,t=!1){const i=t?.custom?K(0,0,e.r*1.008):Si[t]?.[2]?.()??(t===!0?K(0,5e-5,.00169):K(0,0,e.r*e.view)),r=e.id==="moon"&&!t?e.orbit.angle:0;if(r&&i.applyAxisAngle(K(0,1,0),r),t==="undock"||t==="cabin"&&e.d<.15){const _=t==="undock";_&&i.copy(dc).multiplyScalar(.022);const b=this.stationLocal.clone(),w=b.distanceTo(K(0,0,_?.022:.003));this.route={target:e,detail:t,end:i,from:b,dock:!0,yaw:Math.atan2(i.x,i.z),p:0,duration:we.clamp(w*92+2.5,3,7),length:w};return}const s=e.d,o=_=>$s(_)||_===he.station&&e===_&&s>.026&&t!=="cabin",a=Math.max(s,i.length()),l=Math.min(a,Math.max(5e-4,this.nearest.d*.19)),c=e.delta.clone().add(i),u=c.clone().multiplyScalar(.5),h=K(),g=(_,b)=>{const w=_.clone().normalize(),R=_.length();for(const D of on){if(!o(D))continue;const F=b?K().subVectors(D.p,e.p).sub(i):D.delta.clone(),L=D.r*(D.id==="haumea"?1.4:1.002);if(F.addScaledVector(w,-we.clamp(F.dot(w),0,R)).length()<L*.999999)return!1}return!0},f=c.clone().normalize(),y=K().crossVectors(f,Math.abs(f.y)<.9?K(0,1,0):K(1,0,0)).normalize();for(let _=0;_<256&&(h.subVectors(u,c),!(g(u,!1)&&g(h,!0)));_++){const b=a*.035*1.77**Math.floor(_/32);u.copy(c).multiplyScalar(.5).addScaledVector(y.clone().applyAxisAngle(f,_*2.4),b)}h.subVectors(u,c);const S=u.length(),d=h.length(),p=u.normalize(),x=h.normalize().negate();let v=Math.min(S,d)*.91;for(const _ of on)if(o(_)){const b=_.delta.clone().addScaledVector(p,-S).length()-_.r*(_.id==="haumea"?1.4:1.002);v=Math.min(v,Math.max(0,b*.97))}const m=[0];for(let _=0;_<80;_++){const b=(_+.5)/80;m.push(m[_]+2*v/80*K().lerpVectors(p,x,b).length())}const M=S-v,E=d-v,T=M+m[80]+E,C=Math.log10(1+T/Math.min(l,i.length()));this.route={detail:t,yaw:r,target:e,end:i,origin:this.anchor,from:this.offset.clone(),u:p,v:x,arc:m,cut:v,first:M,last:E,length:T,duration:we.clamp(3.1+C*.36,3.1,10.5),p:0}}cruise(e){const t=this.route;t.p=Math.min(1,t.p+e/t.duration);const i=u_(t.p),r=(t.p<.5?i:1-i)*t.length,s=(t.p>=.5?i:1-i)*t.length;if(t.dock){this.anchor=t.target;const a=we.smoothstep(t.p,0,1),l=t.detail==="undock",c=we.smoothstep(t.p,0,l?.32:.52),u=Math.hypot(t.from.x,t.from.y)>65e-5&&!l,h=we.lerp(t.from.z,l?.022:.003,a),g=u?we.lerp(we.lerp(t.from.z,Math.min(.013,t.from.z),c),.003,we.smoothstep(t.p,.52,1)):h;this.offset.set(t.from.x*(1-c),t.from.y*(1-c),g).applyQuaternion(lo),this.heading.copy(dc).multiplyScalar(l?1:-1)}else if(s<=t.last||t.p===1)this.anchor=t.target,this.offset.copy(t.end).addScaledVector(t.v,-s),this.heading.copy(t.v);else if(this.anchor=t.origin,this.offset.copy(t.from).addScaledVector(t.u,Math.min(r,t.first)),this.heading.copy(t.u),r>t.first){const a=r-t.first;let l=0;for(;l<79&&t.arc[l+1]<a;)l++;const c=(l+(a-t.arc[l])/(t.arc[l+1]-t.arc[l]||1))/80;this.offset.addScaledVector(t.u,t.cut*c*(2-c)).addScaledVector(t.v,t.cut*c*c),this.heading.lerp(t.v,c).normalize()}const o=2*Math.min(t.p,1-t.p);if(this.speed=o>0?4*i*t.length/(t.duration*o*o):0,this.locate(),t.p===1)return this.route=null,this.stopMotion(),t.target}move(e,t,i){const r=e.lengthSq()>0;if(!r&&this.velocity.lengthSq()<1e-12){this.stopMotion();return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const s=this.stepSpeed*(i?4:1);let o,a;if(r){o=e.clone().normalize();const c=s*Math.min(1,e.length()),u=this.velocity.length(),h=t>0&&t<.06&&u>0?1-Math.exp(-t*12):1;this.velocity.lerp(o.clone().multiplyScalar(c),h),a=this.velocity.length(),o.copy(this.velocity).divideScalar(Math.max(1e-12,a))}else{const c=Math.exp(-t*16);if(this.velocity.multiplyScalar(c),a=this.velocity.length(),a<s*.015||a<1e-6){this.stopMotion();return}o=this.velocity.clone().divideScalar(a)}this.heading.copy(o);let l=Math.min(a*t,qt*2e7);for(const c of on){if(!$s(c))continue;const u=c.delta.dot(o);if(u<=0)continue;const h=c.r*(c.id==="hole"?1.18:c.id==="haumea"?1.4:1.002),g=c.delta.lengthSq()-u*u;g<h*h&&(l=Math.min(l,Math.max(0,u-Math.sqrt(h*h-g))))}if(!this.cabin&&this.anchor===he.station){const c=h_.clone().sub(this.offset),u=c.dot(o);if(u>0&&this.stationLocal.z>.00902&&c.addScaledVector(o,-Math.min(l,u)).length()<75e-5)return this.offset.addScaledVector(o,Math.min(l,Math.max(0,u-75e-5))),this.stopMotion(),this.locate(),"board";const h=o.clone().applyQuaternion(Ou);l=Math.min(l,kd(this.stationLocal,h,.0022,-.0137,.0058),kd(this.stationLocal,h,.00118,.0057,.00902))}if(this.offset.addScaledVector(o,l),this.cabin&&this.anchor===he.station){this.offset.applyQuaternion(Ou),this.offset.x=we.clamp(this.offset.x,-735e-6,735e-6),this.offset.y=we.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z);const c=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568)),h=(this.offset.z>.0054?62e-5:75e-5+6e-4*we.smoothstep(c,24e-5,95e-5))/Math.hypot(this.offset.x,this.offset.y);h<1&&(this.offset.x*=h,this.offset.y*=h),this.offset.applyQuaternion(lo)}this.speed=l/(t||1),l<1e-9&&!r&&this.stopMotion(),this.locate()}}const p_=Math.sqrt(27)/2;function m_(n=768,e=512){const t=new Uint16Array(n*e*4),i=jp.toHalfFloat,r=4*Math.PI/(e-1),s=r/4;for(let a=0;a<n;a++){const l=2*a/(n-1)-1,c=p_*Math.exp(4*l*Math.abs(l));let u=0,h=1,g=4*Math.PI,f=0,y=0;for(let S=0;S<e;S++){const d=S*r;if(t[(S*n+a)*4]=i(u),!(d>=g))for(let p=0;p<4;p++){const x=1.5*u*u/c-u,v=u+s*h/2,m=h+s*x/2,M=1.5*v*v/c-v,E=u+s*m/2,T=h+s*M/2,C=1.5*E*E/c-E,_=u+s*T,b=h+s*C,w=1.5*_*_/c-_,R=u;u+=s*(h+2*m+2*T+b)/6,h+=s*(x+2*M+2*C+w)/6;const D=Math.atan2(u*Math.sqrt(Math.max(0,1-u/c)),h);for(;y<e&&y*Math.PI/2/(e-1)<=D;){const F=(y*Math.PI/2/(e-1)-f)/Math.max(1e-10,D-f);t[(y*n+a)*4+1]=i(d+s*(p+F)),y++}if(f=D,u<0||u>c){u=u<0?0:c,g=d+s*(p+(u-R)/Math.max(1e-10,Math.abs(h*s))*Math.sign(h));break}}}for(let S=0;S<e;S++)t[(S*n+a)*4+2]=i(g)}const o=new ga(t,n,e,Jn,_s);return o.minFilter=o.magFilter=Fn,o.needsUpdate=!0,o}const g_=`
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
  }`,v_=`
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
`,Bm={transparent:!0,depthWrite:!1,blending:Ji},x_=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function y_(n,e){return new En({...Bm,side:$t,forceSinglePass:!0,uniforms:{time:n},vertexShader:x_+e+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function __(n,e){const t=y_(e,`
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
    `),i=new Rt,r=[],s=[];for(const a of[-2,-1,1,2])for(let l=0;l<=800;l++){const c=r.length/3;for(let u=0;u<=3;u++){const h=c+u;l&&u&&s.push(h-5,h-4,h-1,h-1,h-4,h),r.push(l*Math.PI/400,u/3,a)}}i.setAttribute("position",new ot(r,3)),i.setAttribute("polar",i.attributes.position),i.setIndex(s);const o=new Mt(i,t);return o.frustumCulled=!1,n.add(o),o}function M_(n,e){const t=new Uint8Array(262144);let i=295;for(let a=0;a<t.length;a++)t[a]=(i=Math.imul(i,1664525)+1013904223)>>>24;const r=new ga(t,256,256);r.wrapS=r.wrapT=Ki,r.magFilter=r.minFilter=Fn,r.needsUpdate=!0;const s=new En({...Bm,uniforms:{time:e,noise:{value:r},samples:{value:9}},vertexShader:`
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
    }`}),o=new yr(new Jt(1,1,1),s,16);return o.frustumCulled=!1,n.add(o),o}function hh(n){const e={value:1};return n.traverse(t=>{const i=t.material;!i||!i.depthTest||(i.onBeforeCompile=r=>{r.uniforms.kmPerUnit=e,r.fragmentShader=`uniform float kmPerUnit;
`+r.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),e}const xi=we.smoothstep,ku=K(),ki=K(),Do=new Xt,Bd=new it;function uf(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}const Bu=new Map;function S_(n,e){const t=n*13+e;if(Bu.has(t))return Bu.get(t);const i=new gs(1,n),r=i.attributes.position,s=K(),o=uf(71+e),a=[];for(let u=0;u<12;u++)a.push([K().setFromSphericalCoords(1,Math.acos(2*o()-1),o()*6.283),.08+o()*.32]);const l=[];for(let u=0;u<r.count;u++){s.fromBufferAttribute(r,u);const{x:h,y:g,z:f}=s;let y=1+.097*Math.sin(4*h+3*f+e)*Math.cos(2*g-1)+.067*Math.sin(6*g-5*f);y+=.028*Math.sin(12*h+4*f)*Math.cos(7*g+e)+.014*Math.cos(24*f+13*h);for(const[d,p]of a){const x=s.distanceTo(d)/p;x<1.28&&(y+=p*(.07*(1-xi(Math.abs(x-1),0,.29))-.24*(1-xi(x,.26,1))))}const S=Math.max(.26,.76+(y-1)*1.82+.08*Math.sin(22*g+10*f));l.push(S,S,S),r.setXYZ(u,...s.multiplyScalar(y))}i.setAttribute("color",new ot(l,3)),i.deleteAttribute("normal");const c=Ay(i,1e-4);return c.computeVertexNormals(),Bu.set(t,c),c}function Vm(n,e,t,i){const r=[],s=new Ft({vertexColors:!0,roughness:t?.55:.94,metalness:t?.14:.04,bumpMap:i,bumpScale:t?.12:.18});for(const o of[3,10])for(let a=0;a<3;a++){const l=new yr(S_(o,a),s,o===3?e:56);l.frustumCulled=!1,l.instanceMatrix.setUsage(xr),n.add(l),r.push(l)}return{clear(){for(const o of r)o.count=0},draw(o,a,l,c,u,h,g){const f=r[o%3+(u>h*.026?3:0)];if(f.count>=f.instanceMatrix.count)return;const y=o*.75487766%1;Do.position.set(a,l,c),Do.quaternion.copy(g),Do.scale.set(u*(.76+.36*y),u*(.55+.45*(o*.317%1)),u*.92),Do.updateMatrix(),f.setMatrixAt(f.count,Do.matrix),Bd.setHex(t?[13753314,9149356,16771788,12506079][o%4]:[11835261,9538438,7628385,13678237][o%4]),f.setColorAt(f.count++,Bd.multiplyScalar(.66+.38*y))},flush(){for(const o of r)(o.visible=o.count>0)&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}}function Hm(n){return new On().setFromEuler(new wn(n()*6,n()*6,n()*6))}function b_(n,e,t,i){const r=uf(129),s=new Et,o=[],a=[],l=[],c=Vm(s,590,!0,i);for(let h=0;h<41e3;h++){const g=r()*6.283,f=1.18+r()*1.12;if(f>1.93&&f<2.01||Math.sin(f*122)>.83&&r()<.8)continue;const y=K(f*Math.cos(g),f*Math.sin(g),(r()+r()-1)*.055);o.push(...y),a.push(.94,.87,.75),h<19200&&l.push({p:y,size:.0014+.013*r()**6,q:Hm(r)})}const u=t(s,o,a,2.7);return n.add(s),()=>{ki.copy(e.delta).multiplyScalar(-1/e.r).applyAxisAngle(ku.set(0,0,1),-.2).applyAxisAngle(ku.set(1,0,0),1.24);const h=Math.hypot(ki.x,ki.y),g=Math.hypot(ki.z,Math.max(0,1.18-h,h-2.3)),f=1-xi(g,.035,.45);if(s.visible=f>0,n.material.uniforms.strength.value=1-f*.98,!!s.visible){u.material.opacity=.84*f,s.rotation.z=bn.time*.006,ki.applyAxisAngle(ku.set(0,0,1),-s.rotation.z),c.clear();for(let y=0;y<l.length;y++){const{p:S,size:d,q:p}=l[y],x=S.distanceToSquared(ki);if(x>.48||x>d*d*42e3)continue;const v=Math.sqrt(x),m=f*(1-xi(v,.36,.69))*xi(v/d,1.05,2.6);m>.01&&c.draw(y,S.x,S.y,S.z,d*m,v,p)}c.flush()}}}const fh=sf(2.1),Gm=sf(3.28);function w_(n){const e=Math.hypot(n.x,n.z);return Math.hypot(n.y,Math.max(0,fh-e,e-Gm))}function E_(n,e,t){const i=uf(837),r=[],s=[],o=new Et;n.add(o);for(let f=0;f<16200;f++){const y=6.283*i(),S=(fh+i()*(Gm-fh))/Pn;r.push(Math.cos(y)*S,(i()+i()-1)*.103,Math.sin(y)*S),s.push(.83,.68,.53)}const a=e(o,r,s,2.85),l=hh(o),c=[];function u(f,y){const S=new Et,d=[],p=Vm(S,240,!1,t);for(let v=0;v<520;v++){const m=K(i()*2-1,i()*2-1,i()*2-1);d.push({p:m,q:Hm(i),r:.002+.039*i()**5})}n.add(S);const x=Math.min(1e3,1060/f);S.scale.setScalar(f*x),hh(S).value=1/x,c[y]={group:S,field:p,seeds:d,radius:f}}const h=[18e5,9e4,4200,210,11],g=f=>f-2*Math.floor((f+1)*.5);return(f,y)=>{const S=he.sun,d=S.d/Pn;if(o.visible=d<32,!o.visible){for(const v of c)v&&(v.group.visible=!1);return}const p=1260/Math.max(3,d);o.scale.setScalar(p),o.position.copy(S.delta).multiplyScalar(p/Pn),l.value=Pn/p;const x=w_(S.delta);a.material.opacity=(.14+.57*f+.66*(1-xi(x,13e4,19e5)))*(1-xi(d,17,32));for(let v=0;v<h.length;v++){const m=h[v],M=(1-xi(x,1e5+m*.09,32e4+m*.47))*(1-xi(y/m,.35,2.5))*(1-f);if(M<=0){c[v]&&(c[v].group.visible=!1);continue}c[v]||u(m,v);const{field:E,group:T,seeds:C}=c[v];T.visible=!0,ki.copy(S.delta).divideScalar(m),E.clear();for(let _=0;_<C.length;_++){const{p:b,r:w,q:R}=C[_],D=g(ki.x+b.x),F=g(ki.y+b.y),L=g(ki.z+b.z),O=D*D+F*F+L*L;if(O>1)continue;const X=Math.sqrt(O),k=(1-xi(X,.63,1))*xi(X/w,1.2,3.6),te=v===h.length-1?1:.48;k>.02&&E.draw(_,D,F,L,w*k*M*te,X,R)}E.flush()}}}function T_(n){const e=new Hh,t=new Mt(new Tt(10,48,32),new En({side:en,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec3 dir;
      void main(){
        vec3 d=normalize(dir);
        float sun=dot(d,normalize(vec3(-.55,.75,.5)));
        vec3 c=vec3(.012,.018,.034);
        c+=vec3(.12,.3,.62)*smoothstep(-.05,-.75,d.y);
        c+=vec3(.42,.66,.95)*exp(-pow((d.y+.12)*11.,2.))*.7;
        c+=vec3(1.,.93,.8)*(14.*smoothstep(.985,.995,sun)+.5*pow(max(0.,sun),24.));
        gl_FragColor=vec4(c,1.);
      }`}));e.add(t);const i=new uc(n),r=i.fromScene(e,.02).texture;return i.dispose(),t.geometry.dispose(),t.material.dispose(),r}function Vu(n,e,t=.5){e&&n.traverse(i=>{i.material?.isMeshStandardMaterial&&(i.material.envMap=e,i.material.envMapIntensity=t)})}let Wm=4;const A_=new Qh,Hu=new Map,R_={"8k_earth_daymap.jpg":"earth_daymap","4k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},dh=new Map;function Vd(n){for(const e of n||[])dh.get(e)?.()}function si(n){if(!Hu.has(n)){const e=R_[n],t="./maps/"+n,i=e?new mn:A_.load(t);if(e){let r=!1,s=!1;const o=c=>{i.image&&i.dispose(),i.image=c,i.needsUpdate=!0},a=()=>{if(r=!0,!s)return;dh.delete(i);const c=new Image;c.fetchPriority="low",c.onload=()=>o(c),c.src=t};dh.set(i,a);const l=new Image;l.fetchPriority="high",l.onload=()=>{o(l),s=!0,r&&a()},l.onerror=()=>{s=!0,a()},l.src="./maps/preview/"+e+".webp"}i.colorSpace=Cn,i.wrapS=Ki,i.anisotropy=Wm,Hu.set(n,i)}return Hu.get(n)}const Hi=n=>si("2k_"+n+".jpg"),co=new Tt(1,112,72),uo=new an(2,2),zn={transparent:!0,depthWrite:!1,blending:Ji},ha={value:0};function jt(n,e,t){const i=new Mt(e,t);return n.add(i),i}const C_=`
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
}`;function Yi(n,e,t={}){return new En({uniforms:{time:ha,...n},vertexShader:C_,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${e}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...t})}const Xm=Vt(256,256,n=>{const e=n.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([t,i])=>e.addColorStop(t,"rgba(255,255,255,"+i+")")),n.fillStyle=e,n.fillRect(0,0,256,256)});function Fr(n,e,t,i=1){const r=new Gh(new Lc({...zn,map:Xm,color:e,opacity:i}));return r.scale.setScalar(t),n.add(r),r}function _a(n=837){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Zi(n,e,t,i){const r=new Rt;r.setAttribute("position",new ot(e,3)),r.setAttribute("color",new ot(t,3));const s=new so(r,new ps({...zn,vertexColors:!0,map:Xm,size:i,sizeAttenuation:!1}));return n.add(s),s}function ph(n,e,t,i,r,s){const o=Math.round(i*s.haze)*3;return Zi(n,e.slice(0,o),t.slice(0,o).map(a=>a/s.haze),r)}function P_(n){n.background=new it(132368);const e=new Et;n.add(e);const t=jt(e,co,new At({map:Hi("stars_milky_way"),side:en,depthWrite:!1,color:11255803}));t.scale.setScalar(4900),t.rotation.set(.16,1.1,-.48),t.renderOrder=-100;const i=_a(),r=[],s=[];for(let o=0;o<17500;o++){r.push(...K().setFromSphericalCoords(4250,Math.acos(2*i()-1),i()*6.283));let a=.15+Math.pow(i(),6)*1.8;s.push(a*(.55+i()*.55),a*.85,a*(.65+i()*.8))}Zi(e,r,s,3.25),Zi(e,r.slice(0,651),s.slice(0,651),7);for(const[o,a,l,c,u,h,g]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const f=jt(e,uo,Yi({pic:{value:si(o+".jpg")},opacity:{value:g}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,zn));f.position.set(a,l,c).setLength(3e3),f.lookAt(0,0,0),f.scale.set(u*3e3,h*3e3,1),f.renderOrder=-4}return e.renderOrder=-100,e.traverse(o=>{o.material&&(o.material.transparent=!1,o.material.depthTest=!1,o.material.depthWrite=!1)}),e}const qm=`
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
`,L_={mars:[.4,.23,.13],venus:[.62,.5,.27],titan:[.85,.47,.12],uranus:[.16,.44,.5],neptune:[.1,.24,.68],pluto:[.05,.11,.22],saturn:[.27,.22,.13]},D_=["moon","mercury","callisto"],I_=["mars","ganymede","pluto","ceres","eris","makemake","haumea"],Hd=.132;function U_(n){const e=[];for(const o of ua){const a=he[o].orbit,l=Math.hypot(a.offset.x,a.offset.z)/Pn;for(let c=0;c<192;c++)for(const u of[c,c+1]){const h=u*Math.PI/96;e.push(l*Math.cos(h),a.offset.y/Pn,l*Math.sin(h))}}const t=new Rt;t.setAttribute("position",new ot(e,3));const i=new Uc(t,new Ss({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));n.add(i);const r=new Ei(.991,1.01,128),s=new Mt(r,new At({side:$t,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return s.rotation.x=-Math.PI/2,n.add(s),s}function N_(n,e,t){const{id:i}=e,r=i==="earth",s={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let o;i==="tris"?o=Hi("mercury"):i==="jupiter"?o=si("jupiter-opal.jpg"):r?o=si(t.earth):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(i)?o=si(i+".webp"):o=Hi({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[i]||i);const a=Yi({polarNight:{value:!1},nearby:{value:0},moon:{value:D_.includes(i)},rocky:{value:I_.includes(i)},ice:{value:i==="uranus"||i==="neptune"},air:{value:K(...L_[i]||[0,0,0])},rings:{value:i==="saturn"?si("2k_saturn_ring_alpha.png"):null},tris:{value:i==="tris"},io:{value:i==="io"},europa:{value:i==="europa"},sunA:{value:K(1,0,0)},sunB:{value:K(-1,0,0)},sunC:{value:K(0,1,0)},day:{value:o},night:{value:r?Hi("earth_nightmap"):null},clouds:{value:r?si(t.clouds):null},tint:{value:new it(s[i]||16777215)},earth:{value:r},saturn:{value:i==="saturn"},jupiter:{value:i==="jupiter"}},`
    ${qm}
    uniform bool moon,rocky,ice,tris,io,europa; uniform vec3 air; uniform sampler2D rings; uniform float nearby;
    uniform vec3 sunA,sunB,sunC;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${v_}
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
    }`);a.transparent=!1,a.depthTest=!0,a.depthWrite=!0,a.blending=Wi,n.userData.maps=[o,a.uniforms.night.value,a.uniforms.clouds.value].filter(Boolean);const l=jt(n,co,a);l.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[i]??.75,i==="jupiter"&&(l.rotation.x=-.205,l.scale.y=.935),i==="haumea"&&l.scale.set(1.38,.65,.84),r&&(l.rotation.x=1.03,jt(n,co,Yi({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...zn,side:en})).scale.setScalar(1.021));let c;if(["saturn","uranus","haumea"].includes(i)){const S=i==="saturn",d=S?1.18:1.72,p=S?2.3:1.86,x=new Ei(d,p,240,1),v=x.attributes.position;for(let M=0;M<v.count;M++)x.attributes.uv.setXY(M,(Math.hypot(v.getX(M),v.getY(M))-d)/(p-d),.5);const m=jt(n,x,Yi({rings:{value:si("2k_saturn_ring_alpha.png")},strength:{value:S?1:.42}},`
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
      }`,{transparent:!0,side:$t,depthWrite:!1}));m.rotation.x=-1.24,S&&(c=b_(m,e,Zi,Hi("moon"))),n.rotation.z=i==="uranus"?1.33:.2}const u=i==="tris"?H_(n):null,h=r?__(l,ha):null,g=i==="jupiter"?.022:r?.014:i==="moon"?.003:.011;let f=l.rotation.x,y=l.rotation.y;n.userData.tick=()=>{if(a.uniforms.nearby.value=1-we.smoothstep(e.d/e.r,1.035,1.68),l.rotation.y=y+bn.time*g,l.rotation.x=f,h&&(h.visible=e.d/e.r<7,a.uniforms.polarNight.value=n.userData.focus?.[1]>.8),n.userData.focus){const[S,d]=n.userData.focus;if(l.rotation.set(Math.atan(Math.tan((d-.5)*Math.PI)*l.scale.y),(.25-S)*Math.PI*2,0),n.userData.approachFrom){const{rotation:p,path:x}=n.userData.approachFrom;x.p>=.43?n.userData.approachFrom=null:l.quaternion.slerp(p,1-we.smootherstep(x.p,0,.43))}!n.userData.approachFrom&&(i==="mars"||i==="jupiter"||!n.userData.holdFocus)&&(f=l.rotation.x,y=l.rotation.y-bn.time*g,n.userData.holdFocus||(n.userData.focus=null))}i==="tris"&&(a.uniforms.sunA.value.subVectors(he.alpha.p,e.p),a.uniforms.sunB.value.subVectors(he.beta.p,e.p),a.uniforms.sunC.value.subVectors(he.proxima.p,e.p)),c?.(),u?.(ha.value)}}let Di;function F_(){if(Di)return Di;const n=_a(412),e=Float32Array.from({length:2048},()=>.09+.82*n()),t=new Uint8Array(256*256);for(let i=0;i<256;i++)for(let r=0;r<256;r++){let s=5,o=5;for(let a=(i>>3)-1;a<=(i>>3)+1;a++)for(let l=(r>>3)-1;l<=(r>>3)+1;l++){const c=((a&31)*32+(l&31))*2,u=(l+e[c]-r/8)**2+(a+e[c+1]-i/8)**2;o=Math.min(o,Math.max(s,u)),s=Math.min(s,u)}t[i*256+r]=255*Math.min(1,(Math.sqrt(o)-Math.sqrt(s))*2.8)}return Di=new ga(t,256,256,ma),Di.generateMipmaps=!0,Di.wrapS=Di.wrapT=Ki,Di.minFilter=fr,Di.magFilter=Fn,Di.needsUpdate=!0,Di}function z_(n,e,t){const i=e.id==="sun",r={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[e.id]||16741912;Fr(n,r,6.8,1);const s=Fr(n,16768940,19,.59),o=i?si("sun-detail.jpg"):Hi("sun");i&&(o.anisotropy=1,o.wrapT=$o,n.userData.maps=[o]);const a=Array.from({length:11},()=>new zt),l=jt(n,co,Yi({spots:{value:a},cells:{value:i?F_():null},closeUp:{value:0},pic:{value:o},tint:{value:new it(r)},solar:{value:i}},`
    uniform sampler2D pic;
    ${qm}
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
    }`));if(!i){const h=jt(n,uo,Yi({tint:{value:new it(r)}},`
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
      }`,zn));n.userData.tick=g=>{l.rotation.y=g*.024;const f=n.position.length()/Math.max(1e-6,n.scale.x);s.visible=e.d>38*e.r,h.visible=f<48,h.visible&&(h.lookAt(0,0,0),h.scale.setScalar(2.05/Math.sqrt(Math.max(.04,1-1/(f*f)))))};return}const c=jt(n,uo,Yi({pic:{value:Hi("sun")}},`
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
    }`,zn)),u=M_(n,ha);n.userData.tick=h=>{for(let y=0;y<a.length;y++){const S=h*(.041+.025*(.37*y%1))+y*.287,d=Math.floor(S),p=y*5+d;a[y].set(y?(.15+y*.141+d*.381)%1:.25+.003*Math.sin(p),y?.49+.131*Math.sin(p):.503+.001*Math.cos(p),p,S-d)}const g=n.position.length()/n.scale.x,f=g<19;s.visible=!f,l.material.uniforms.closeUp.value=1-we.smoothstep(g,1.05,1.7),l.rotation.y=.14*Math.sin(bn.time*.026)+bn.time*.004,c.lookAt(0,0,0),c.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-1/(g*g)))),u.material.uniforms.samples.value=t.loops[g<1.65?0:1],u.visible=f,u.rotation.y=l.rotation.y}}function O_(n){const e={value:1},t=jt(n,co,Yi({paths:{value:m_()},noise:{value:Hi("sun")},sky:{value:Hi("stars_milky_way")},origin:{value:n.position},unit:e},g_,{transparent:!0,side:en,depthWrite:!1}));t.scale.setScalar(12.1),t.renderOrder=80,n.userData.tick=()=>{e.value=n.scale.x;const i=Math.min(12.1*e.value,3200);t.scale.setScalar(i/e.value),t.position.copy(n.position).multiplyScalar((i/(12.1*e.value)-1)/e.value)}}function k_(n){const e=new Et,t=K(),i={value:0},r=_a(97241),s=new Xt;n.add(e);function o(){for(const[a,l]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const c={pic:{value:si(a+".jpg")},eye:{value:t},fade:i,tilt:{value:a==="m31"}},u=new En({...zn,side:en,uniforms:c,vertexShader:`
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
        }`}),h=new yr(uo,u,128);h.frustumCulled=!1;for(let g=0;g<h.count;g++){const f=g<25?320:g<65?880:2400,y=(g<25?.055:g<65?.027:.014)*(.5+r()*.75);s.position.set(r()*f,r()*f,r()*f),s.rotation.z=r()*6.28,s.scale.set(y,y*l*(.38+.62*r()),f),s.updateMatrix(),h.setMatrixAt(g,s.matrix),h.setColorAt(g,new it().setHSL(r()<.52?.55+.16*r():.04+.08*r(),.51,.74))}e.add(h)}}return a=>{const l=he.sun,c=Math.log1p(l.d/2e9),u=we.smoothstep(c,.012,1.8);e.visible=u>0,e.visible&&(e.children.length||o(),t.copy(l.delta).multiplyScalar(-c*1.14/l.d),i.value=u*(.59+.14*a))}}function jm(n,e,t,i){const r=Math.min(1350,e.length/3),s=new gm().copy(uo);s.instanceCount=r;const o=(l,c,u)=>s.setAttribute(l,new oc(new Float32Array(c),u));o("center",e.slice(0,r*3),3),o("tint",t.slice(0,r*3),3),o("radius",Array.from({length:r},()=>24e-5+.001*i()**6),1);const a=jt(n,s,new En({...zn,uniforms:{gain:{value:0}},vertexShader:`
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
    }`}));return a.frustumCulled=!1,a}function B_(n,e,t,i,r){const s=e.id==="m31",o=new Et;o.rotation.copy(pc[e.id]),n.add(o);const a=jt(o,new Tt(1.38,36,22),new En({transparent:!0,depthWrite:!1,side:en,defines:{STEPS:r.galaxySteps},uniforms:{survey:{value:t},blue:{value:s}},vertexShader:`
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
      }`,blending:bh,blendSrc:wh,blendDst:Jo}));a.renderOrder=-2;const l=[],c=[],u=new it;for(let y=0;y<56e3;y++){const S=i()<(s?.13:.39),d=i()*Math.PI*2,p=i()+i()+i()-1.5,x=S?i()**1.6*(s?.29:.54):s?(i()<.63?.59:.85)+p*.118-.035*Math.sin(2*d+p+7.7):.24+i()*.73,v=(i()+i()+i()-1.5)*(S?.045+.69*x:s?.048:.027);l.push(Math.cos(d)*x,Math.sin(d)*x,v),u.setHex(S||!s?i()<.35?16764050:16774122:i()<.13?16169983:i()<.46?11919103:4750846),c.push(...u.multiplyScalar(.14+.85*i()**4))}const h=Zi(o,l,c,3.1),g=ph(o,l,c,11250,16,r),f=jm(o,l,c,i);n.userData.tick=()=>{const y=n.position.length()/n.scale.x,S=1-we.smoothstep(y,.56,2.9),d=we.smoothstep(1/y,.035,.36);h.material.opacity=(s?.43:.17)*d+.98*S,g.material.opacity=(s?.11:.028)*d+.125*S,g.material.size=15+36*S,f.visible=S>.01,f.material.uniforms.gain.value=S}}function V_(n,e,t){const i=_a(369),r=[],s=[];if(e.id==="milky"){for(let y=0;y<54e3;y++){const S=i()**.84,d=y%4*Math.PI/2+(S-.52)*5.6+(i()+i()-1)*(.57+.22/S)+.085*Math.sin(48*S+y%4),p=(i()+i()-1)*(.046+.2*Math.exp(-12*S));r.push(S*Math.cos(d),S*Math.sin(d),p);const x=new it(S<.21?16768933:i()<.09?16742297:i()<.33?13626111:7970810);s.push(...x.multiplyScalar(.35+i()*.8))}Zi(n,r,s,3.3),ph(n,r,s,21e3,17,t).material.opacity=.085,Fr(n,16766626,.79,1.45),Fr(n,16772520,.24,1.3);const u=Fr(n,16757061,.092,2);u.position.x=.52;const h=jt(n,new Ht(.026,.0024,6,36),new At({color:16760131}));h.position.x=.52;const g=Vt(512,88,y=>{y.fillStyle="#ffdc88",y.font="bold 54px system-ui",y.textAlign="center",y.fillText(Be("太阳 · 猎户臂"),256,64,478)}),f=new Gh(new Lc({map:g,transparent:!0,depthWrite:!1}));n.add(f),f.scale.set(.42,.073,1),f.position.set(.52,.111,.05),n.rotation.x=-.79,n.userData.tick=()=>{const y=he.sun.d/qt,S=Math.max(n.userData.approach||0,we.smoothstep(Math.log10(1+y),1.1,4.63));u.visible=h.visible=S>.34,f.visible=S>.52&&!n.userData.quiet;for(const d of n.children)d.isPoints&&(d.material.opacity=(d.material.size>5?.19:1.7)*S);for(const d of n.children)d.isSprite&&d!==f&&d!==u&&(d.visible=S>.12)};return}const o=si(e.id+".jpg");if(pc[e.id])return B_(n,e,o,i,t);const a=jt(n,uo,Yi({mixPhoto:{value:1},pic:{value:o}},`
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
    }`,{...zn,side:$t})),l={heic0506a:.694,heic0602a:.782}[e.id];a.scale.set(1.32,1.32*l,1);const c=()=>{const u=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});u.canvas.width=u.canvas.height=256,u.drawImage(o.image,0,0,256,256);const h=u.getImageData(0,0,256,256).data;for(let d=0;d<196e3;d++){const p=i(),x=i(),v=4*((p*256|0)+(x*256|0)*256),m=Math.hypot(p-.5,x-.5);m>.47||i()<Math.max(0,(m-.3)*5.9)||h[v+1]<i()*265+15||(r.push((p-.5)*2.64,(.5-x)*2.64*l,(i()+i()-1)*.14),s.push(h[v]/255,h[v+1]/255,h[v+2]/220))}const g=Zi(n,r,s,3.2),f=ph(n,r,s,18e3,20,t),y=Zi(n,r.slice(0,4200),s.slice(0,4200),7),S=jm(n,r,s,i);n.userData.tick=()=>{const d=1-we.smoothstep(n.position.length()/n.scale.x,.82,2.21);a.material.uniforms.mixPhoto.value=1-d,a.visible=d<1,g.material.opacity=.68+d*1.7,f.material.opacity=.045+.23*d,f.material.size=18+65*d,y.material.opacity=d*1.65,S.visible=d>.01,S.material.uniforms.gain.value=d}};o.image?c():o.onUpdate=()=>{o.onUpdate=null,c()}}function H_(n){const e={value:0},t={value:0},i=jt(n,co,Yi({amount:e,exterior:t},`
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
    }`,{...zn,side:$t}));return i.material.forceSinglePass=!0,i.scale.setScalar(1.083),r=>{const s=he.tri.obj?.userData.start;i.visible=s!=null&&r>s+.85,t.value=we.smoothstep(he.tris.d/he.tris.r,1.1,1.7),i.visible&&(e.value=Math.min(1,(r-s-.85)/5.8))}}function G_(n){const e=_a(417),t=new Jt(.18,1,.18),i=new yr(t,new Ft({color:1055272,metalness:.72,roughness:.32}),220),r=new Xt,s=[],o=[];for(let w=0;w<220;w++){const R=w/220*Math.PI*2+(e()-.5)*.08,D=2.35+e()**1.3*3.4,F=Math.cos(R)*D,L=Math.sin(R)*D,O=Math.sin(R*5+1.2)*.5+.5,X=.32+e()**2.1*(.85+O*1.35),k=.45+e()*.9;if(r.position.set(F,X*.5-.62,L),r.rotation.set(0,-R,0),r.scale.set(k,X,k*.72),r.updateMatrix(),i.setMatrixAt(w,r.matrix),e()<.55){const te=X-.62;s.push(F,te+.02,L),o.push(e()<.28?1:.45,e()<.28?.72:.88,e()<.28?.38:1)}}n.add(i),Zi(n,s,o,3.6),Fr(n,1917560,3.6,.24).position.set(0,-.15,-1.6);const l=new Ft({color:923684,metalness:.78,roughness:.22}),c=new Ft({color:2834002,metalness:.7,roughness:.28}),u=new At({color:7923967}),h=new At({color:16763512}),g=new At({...zn,color:14218495,opacity:.32}),f=jt(n,new wt(1.62,1.88,.14,64),l);f.position.y=-.54;const y=jt(n,new wt(1.18,1.28,.06,64),c);y.position.y=-.45;for(const w of[-Math.PI*.5,Math.PI*.15,Math.PI*.85]){const R=jt(n,new Ht(1.38,.026,8,36,Math.PI*.36),c);R.rotation.set(0,-w,.18),R.position.set(Math.cos(w)*.72,-.46,Math.sin(w)*.72);const D=jt(n,new Ht(1.35,.006,6,36,Math.PI*.34),u);D.rotation.copy(R.rotation),D.position.copy(R.position)}for(let w=0;w<7;w++){const R=jt(n,new Ht(.28+.185*w,.0028,6,96),w%3===0?h:u);R.rotation.x=Math.PI/2,R.position.y=-.418}const S=[];for(let w=0;w<3;w++){const R=zy([8189439,16763764,11838719][w],w);R.position.set((w-1)*.84,-.46,w===1?-.74:.32),R.scale.setScalar(w===1?1.92:1.74),n.add(R),S.push(R)}const d=jt(n,new wt(.24,.38,.22,24),l);d.position.y=-.34;const p=jt(n,new Ht(.245,.012,8,48),h);p.rotation.x=Math.PI/2,p.position.y=-.23;const x=jt(n,new wt(.016,.095,.72,32,1,!0),g);x.position.y=.08;const v=new Et;n.add(v),v.position.set(0,.26,.22);const m=[];for(let w=0;w<4;w++){const R=jt(v,new Ht(.16+w*.036,.0032,6,72),w%2?u:h);R.rotation.set(w*1.12,.7+w*.62,0),jt(R,new Tt(.012,10,8),h).position.x=.16+w*.036,m.push(R)}const M=jt(n,new gs(.065,2),new At({color:15924223}));M.position.copy(v.position),Fr(M,10217727,.75,1.35);const E=jt(M,new gs(.112,1),new At({...zn,color:16764794,wireframe:!0})),T=[],C=[];for(let w=0;w<72;w++){const R=w*2.4;for(let D=0;D<32;D++)for(const F of[D,D+1]){const L=F/32,O=.012+L*L*(1.25+Math.sin(R*2)*.55);T.push(O*Math.cos(R+L*1.6),L*5.2,O*Math.sin(R+L*1.6)),C.push(.65+.35*L,.88,1)}}const _=new Rt;_.setAttribute("position",new ot(T,3)),_.setAttribute("color",new ot(C,3));const b=new Uc(_,new Ss({...zn,vertexColors:!0}));n.add(b),b.position.set(0,.26,.22),n.userData.tick=w=>{const R=w-(n.userData.start??1/0),D=we.smoothstep(R,0,2.2);S.forEach((L,O)=>{L.rotation.y=(1-O)*.68+.015*Math.sin(w*.38+O),L.userData.animate(w,D)});const F=1+D*3.2;m.forEach((L,O)=>{L.rotation.x+=.008*(O+1)*F,L.rotation.y+=.01*(O%2?1:-1)*F}),v.scale.setScalar(1+Math.sin(D*Math.PI)*.85-D*.82),M.rotation.y=w*.7,E.rotation.set(w*1.2,w*.8,0),M.position.y=.26+2.6*D*D,M.scale.setScalar(1-D*.975),x.material.opacity=.22+.48*Math.sin(D*Math.PI),b.visible=D>0,b.scale.setScalar(.02+.98*D),b.rotation.y=w*.55,b.material.opacity=(.18+.72*Math.sin(D*Math.PI))*D}}function W_(n){const e=["alpha","beta","proxima"].map((i,r)=>{const s=he[i].trail.points.length+1,o=new Rt,a=new it([16768141,16750675,16731447][r]),l=new Mn(new Float32Array(3*s),3).setUsage(xr),c=[];for(let h=0;h<s;h++)c.push(...a.clone().multiplyScalar((1-h/s)**1.5));o.setAttribute("color",new ot(c,3)),o.setAttribute("position",l);const u=new Ic(o,new Ss({...zn,vertexColors:!0,opacity:.87}));return u.frustumCulled=!1,n.add(u),{star:he[i],line:u,vertices:l}}),t=K();return()=>{const i=he.tris.d<2e6;for(const{star:r,line:s,vertices:o}of e){if(s.visible=i,!i)continue;const{points:a,next:l,count:c}=r.trail;for(let u=0;u<=c;u++)t.copy(r.delta),u&&t.sub(r.p).add(a[(l-u+a.length)%a.length]),t.setLength(1250+14*Math.log1p(t.length())),o.setXYZ(u,t.x,t.y,t.z);o.needsUpdate=!0,s.geometry.setDrawRange(0,c+1)}}}function X_(n,e,t,i=n){Wm=t.anisotropy;const r=P_(n),s=k_(n),o=W_(n),a=new cc(16773852,3.45);a.position.set(-4,6,4);const l=new cc(8960767,2);l.position.set(3,-4,-1),n.add(new ef(13492223,6257579,1.17),a,l,e);const c=Uy(),u=K();i.add(c);const h=Dy();Vu(h,t.environment,.3);const g=K(),f=new On;let y=0;e.add(h),h.scale.setScalar(.39);const S=[-1,1].map(q=>{const Z=Fr(h,4574975,.5,1);return Z.position.set(q*.3,-.34,.26),Z}),d=new Rt,p=new Float32Array(1080);d.setAttribute("position",new Mn(p,3).setUsage(xr));const x=new Uc(d,new Ss({...zn,color:10079999,opacity:.4}));x.frustumCulled=!1,n.add(x);const v=K(0,0,-1),m=new Et;n.add(m);const M=U_(m),E=M.clone();M.geometry=new Ei(.954,1.046,128),n.add(E);let T=0,C=0,_=null;const b=K(),w=K(),R=E_(n,Zi,Hi("moon"));function D(q){const Z=new Et;if(q.id==="station"){const Q=Ly(),z=Fy();Vu(Q,t.environment),Q.quaternion.copy(lo),z.quaternion.setFromRotationMatrix(new It().lookAt(K(0,0,1).applyQuaternion(lo),K(),K(0,1,0))),Z.add(Q,z),Z.userData.tick=se=>{z.visible=q.d<.11,Q.userData.tick(se),z.visible&&z.userData.tick(se)}}else if(q.id==="voyager"){const Q=Iy(si("record.jpg"));Vu(Q,t.environment),Z.add(Q),Z.userData.tick=z=>Q.userData.tick?.(z),Z.userData.ping=z=>{Q.userData.pingAt=z}}else q.id==="tri"?G_(Z):q.id==="hole"?O_(Z):q.id==="horizon"?Z.name="Observable horizon":q.id==="belt"?Z.name="Main belt waypoint":q.section===4?V_(Z,q,t):q.kind==="恒星"?z_(Z,q,t):N_(Z,q,t);q.section<3&&(Z.userData.kmPerUnit=hh(Z)),q.obj=Z,n.add(Z)}const F=new Map;let L=!1;function O(q,Z){let{d:Q,r:z,id:se}=q;const Y=T>0&&(ua.includes(se)||se==="moon"||se==="sun"),ee=_?.presentation&&_.target===he.tris&&(se==="alpha"||se==="beta"||se==="proxima"),ve=ee||_?.target===q||!(T>.02&&!Y&&q.section<3)&&!(se==="milky"&&he.sun.d<qt*12)&&(Y||(z/Q>.0012||q.kind==="恒星"&&z/Q>14e-5)&&!(se==="milky"&&Q<z*.06));if(q.section===4&&se!=="hole"&&z/Q<.074&&_?.target!==q||!ve){q.obj&&(q.obj.visible=!1);return}q.obj||D(q);const de=q.obj;if(de.visible=!0,z/Q>.06&&Vd(de.userData.maps),de.userData.maps)for(const je of de.userData.maps)F.set(je,Z);const Te=Math.min(1e3,(1250+14*Math.log1p(Q))/Math.max(Q,z));de.position.copy(q.delta).multiplyScalar(Te);const He=q.section<3?ll(q):1;if(de.scale.setScalar(Te*(se==="station"||se==="voyager"?.001:z*He)),se==="moon"&&de.scale.multiplyScalar(1+.7*C),Y){const je={sun:.21,jupiter:.16,saturn:.105,earth:.067,moon:.023,venus:.061,mercury:.047,mars:.059,neptune:.109,uranus:.111}[se];de.scale.lerp(b.setScalar(je*m.scale.x),T),se==="moon"?(w.subVectors(q.p,he.earth.p),w.y=0,w.setLength(Hd*m.scale.x).addScaledVector(M.position,m.scale.x).add(m.position)):w.copy(q.delta).multiplyScalar(m.scale.x/Pn),de.position.lerp(w,T)}if(ee){const je=we.smoothstep(_.p,.14,1),U=w.subVectors(q.p,he.tris.p);U.sub(_.end);const Qe=1250+14*Math.log1p(U.length());de.position.copy(U).setLength(Qe),de.scale.setScalar(Qe*z*je/U.length()),de.visible=je>0}else if(_?.target===q&&_.presentation){const{direction:je,start:U,end:Qe}=_.presentation,Pe=we.smoothstep(_.p,0,1),ze=we.lerp(U,Qe,Pe*(.26+.74*Pe)),V=Math.min(Q,Math.max(z,z/ze)),xe=Math.min(1e3*V,1250+14*Math.log1p(V));de.position.copy(je).multiplyScalar(xe),de.scale.setScalar(xe*ze*(se==="station"||se==="voyager"?.001/z:1))}else if(_?.target===q&&_.disc){const je=_.disc,U=we.smoothstep(_.p,0,1),Qe=Math.log(je.initial/Q)/je.logDistance,Pe=Number.isFinite(Qe)&&Math.abs(je.logDistance)>.2?we.clamp(Qe,0,1):U;je.last=Math.max(je.last,.72*Pe+.28*U),de.scale.setScalar(de.position.length()*je.start*Math.exp(je.logAngle*je.last))}if(_?.target===q&&_.sight&&!_.presentation&&!T){const je=de.position.length();de.position.copy(_.sight).multiplyScalar(je)}ee&&!de.visible||(de.userData.kmPerUnit&&(de.userData.kmPerUnit.value=Q/Math.max(1e-9,de.position.length()),q.angularRadius=de.scale.x*(se==="station"?z*1e3:1)/de.position.length()),de.userData.approach=_?.target===q&&_.presentation?we.smoothstep(_.p,.08,.46):0,de.userData.quiet=L,de.userData.tick?.(Z))}let X=0,k;function te(q,Z,Q){if(Q){if(Q.diagram=T,Q.moonBoost=C,!Q.dock&&Z!=="system"&&q.id!=="belt"&&q.id!=="horizon"&&q.d>Q.end.length()*5){const z=Y=>K().subVectors(Y.p,q.p).sub(Q.end).length(),se=q.r*ll(q,z)/Q.end.length();Q.presentation={direction:Q.sight||Q.end.clone().normalize().negate(),start:Math.min(se,q.r/q.d),end:se}}if(q.section<3&&(ua.includes(q.id)||q.id==="moon"||q.id==="sun")&&Z!=="system"){const z=ee=>K().subVectors(ee.p,q.p).sub(Q.end).length(),se=q.obj?.visible&&q.angularRadius||ll(q)*q.r/q.d,Y=ll(q,z)*q.r/Q.end.length();Q.disc={initial:q.d,start:se,logAngle:Math.log(Y/se),logDistance:Math.log(q.d/Q.end.length()),last:0}}}if(k&&(k.userData.focus=null),q.obj||D(q),k=q.obj,q.id==="moon"||q.id==="earth"){const z=Q&&(Q.landing||!Z&&!Q.guided);k.userData.approachFrom=z?{rotation:q.obj.children[0].quaternion.clone(),path:Q}:null}k.userData.holdFocus=Q?.guided||!!Z,k.userData.focus=mc[Z]??{jupiter:mc.storm,mars:[.284,.45]}[q.id]??(!Z&&!Q?.guided?{moon:[.5,.54],earth:[.89,.73]}[q.id]:null),Vd(q.obj.userData.maps)}function le(q,Z,Q,z,se){c.visible=!e.userData.hideBody&&!q.menu&&(q.active||!e.userData.suit),c.visible&&c.userData.pose(q.active?q.head:e.position,q.active?q.look:e.getWorldDirection(u),q.active?Z:null,Q,q.active?q.suitRotation:null,z,se)}return{draw:O,prepare:te,pose:le,update(q,Z,Q,z,se,Y,ee,ve=0,de=null){_=de,L=Z.active&&Z.source==="controller";const Te=de?g.set(0,0,-1).applyQuaternion(Z.active?Z.suitRotation:e.quaternion):ee;if(le(Z,Q,se,z,Te),x.visible=Y>.012,x.visible){X=(X+z*(.14+Y*1.46))%1,x.quaternion.setFromUnitVectors(v,de?.sight||ee),x.material.opacity=Y*(Z.active?.37:.68);for(let ae=0;ae<180;ae++){const be=ae*2.4,Ke=(ae*.61803+X)%1,mt=1.4+ae*.3781%1*4.5;for(let I=0;I<2;I++){const A=ae*6+I*3;p[A]=Math.cos(be)*mt,p[A+1]=Math.sin(be)*mt,p[A+2]=Ke*19-15+I*(.04+Y*1.85)}}d.attributes.position.needsUpdate=!0}for(const[ae,be]of F)q-be>t.keep&&(ae.dispose(),F.delete(ae));ha.value=q;const He=he.sun.d/Pn;o(),s(Y),r.visible=!0;const je=he.sun.d>qt*9e4;if(r.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*we.smoothstep(he.sun.d/qt,1e3,38e3)),r.userData.far!==je){r.userData.far=je,r.children[0].visible=!je;for(const ae of r.children.slice(1))ae.isPoints?ae.material.opacity=je?.32:1:ae.visible=!je}let Qe=we.smoothstep(Math.abs(he.sun.delta.y)/Pn,.65,3.4)*(1-we.smoothstep(He,16,38));if(Qe>0)for(const ae of on)(ae.section===2||ae.section===1)&&(Qe*=we.smoothstep(ae.d/ae.r,12,85));const Pe=he.earth,ze=he.moon.orbit.offset,V=we.smoothstep(Pe.d,52e3,82e3)*(1-we.smoothstep(Pe.d,25e4,42e4))*we.smoothstep(Math.abs(Pe.delta.y),34e3,76e3);if(_){const ae=we.smootherstep(_.p,0,1);T=_.diagram*(1-ae)+(_.detail==="system"?ae:0),C=_.moonBoost*(1-ae)+(_.detail==="earthMoon"?ae:0)}else T=z>0?we.damp(T,Qe,4.5,z):Qe,C=z>0?we.damp(C,V,4.5,z):V;if(E.visible=C>.01,E.visible){const ae=(1250+14*Math.log1p(Pe.d))/Pe.d;E.position.copy(Pe.delta),E.position.y+=ze.y,E.position.multiplyScalar(ae),E.scale.setScalar(Math.hypot(ze.x,ze.z)*ae)}R(T,ve),m.visible=T>.01,m.visible&&(m.scale.setScalar(1260/Math.max(He,3)),M.position.subVectors(he.earth.p,he.sun.p).divideScalar(Pn),M.position.y+=he.moon.orbit.offset.y/Pn,M.scale.setScalar(Hd),m.position.copy(he.sun.delta).multiplyScalar(m.scale.x/Pn));const xe=Math.min(1,e.aspect/1.26);if(h.position.set(-1.42*e.aspect,-.85+.026*Math.sin(q*1.4),-3.6),h.scale.setScalar(.39*xe*(_?.landing?1-we.smoothstep(_.p,.28,.56):1)),h.visible=!Z.active&&e.userData.suit&&!e.userData.cabin&&!_?.landing?.transfer,h.visible){y=we.damp(y,se,6,z),g.copy(Te).applyQuaternion(f.copy(e.quaternion).invert());const ae=se*g.x;h.rotation.x=we.damp(h.rotation.x,-.35-y*.46+se*g.y*.49,6,z),h.rotation.y=we.damp(h.rotation.y,.6-.9*ae,6,z),h.rotation.z=we.damp(h.rotation.z,-.32-.38*ae+.045*Math.sin(q*.97),6,z),S.forEach(be=>{be.scale.set(.38,.52+y*.82,1),be.material.opacity=.72+y*.95})}}}}const Gd={earth:"preview/earth_daymap.webp",moon:"preview/moon.webp",jupiter:"preview/jupiter.webp",sun:"preview/sun.webp",mercury:"2k_mercury.jpg",venus:"2k_venus_atmosphere.jpg",mars:"2k_mars.jpg",saturn:"2k_saturn.jpg",uranus:"2k_uranus.jpg",neptune:"2k_neptune.jpg",io:"io.webp",europa:"europa.webp",ganymede:"ganymede.webp",callisto:"callisto.webp",titan:"titan.webp",ceres:"ceres.webp",pluto:"pluto.webp"},lr=192,Gu=new Map;function q_(n,e){const r=document.createElement("canvas");r.width=256,r.height=128;const s=r.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,256,128);const o=s.getImageData(0,0,256,128).data,a=document.createElement("canvas");a.width=a.height=lr;const l=a.getContext("2d"),c=l.createImageData(lr,lr),u=lr/2-1;for(let h=0;h<lr;h++)for(let g=0;g<lr;g++){const f=(g+.5-lr/2)/u,y=(lr/2-h-.5)/u,S=f*f+y*y;if(S>1.02)continue;const d=Math.sqrt(Math.max(0,1-S)),p=Math.floor((.5+Math.atan2(f,d)/(2*Math.PI))*256)%256,x=Math.min(127,Math.floor((.5-Math.asin(Math.max(-1,Math.min(1,y)))/Math.PI)*128)),v=e?.12+1.1*Math.max(0,-.55*f+.5*y+.67*d):.55+.5*d,m=(x*256+p)*4,M=(h*lr+g)*4;for(let E=0;E<3;E++)c.data[M+E]=o[m+E]*v;c.data[M+3]=255*Math.min(1,Math.max(0,(1.02-S)/.04))}return l.putImageData(c,0,0),a}function Ym(n,e){if(!Gd[n])return null;const t=Gu.get(n);if(t)return t.canvas?e?.(t.canvas):e&&t.waiting.push(e),t.canvas;const i={canvas:null,waiting:e?[e]:[]};Gu.set(n,i);const r=new Image;return r.onload=()=>{i.canvas=q_(r,n!=="sun");for(const s of i.waiting)s(i.canvas);i.waiting=[]},r.onerror=()=>Gu.delete(n),r.src="./maps/"+Gd[n],null}const j_=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((n,e)=>(e?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(t=>n+"-"+t));function Y_(){const n=new Et,e=new Tt(1,10,8),t=new Ft({roughness:.68}),i=[0,1].map(()=>{const f=new yr(e,t,32);return f.frustumCulled=!1,f.userData.wrist=new N,f.userData.toward=new N,f.instanceMatrix.setUsage(xr),n.add(f),f}),r=new it,s=new Xt,o=new N(0,1,0),a=new N,l=a.clone(),c=a.clone(),u=a.clone(),h=a.clone();function g(f,y,S,d,p){for(const v of i)v.visible=!1;for(const v of d||S){let T=function(C,_,b,w){s.scale.set(_,b,w),s.updateMatrix(),M.setMatrixAt(E,s.matrix),M.setColorAt(E++,r.setHex(C))};var x=T;const m=d?v.s:v;if(!d&&!m.hand)continue;const M=i[m.handedness==="left"?0:1];let E=0;if(m.hand){const C=w=>{const R=m.hand.get(w);return R&&f.getJointPose(R,y)?.transform.position},_=C("wrist"),b=C("middle-finger-phalanx-proximal");if(!_||!b)continue;u.copy(_),h.subVectors(b,u).normalize();for(const w of j_){a.copy(u);for(let R=0;R<w.length;R++){const D=C(w[R]);if(!D)break;l.copy(D);const F=R<2?.019:.0115;s.position.lerpVectors(a,l,.5),s.quaternion.setFromUnitVectors(o,c.subVectors(l,a).normalize()),T(R===w.length-1?6385798:14936559,F,a.distanceTo(l)*.5+.009,F),a.copy(l)}}}else{const C=m.gripSpace&&f.getPose(m.gripSpace,y)?.transform;if(!C)continue;s.position.copy(C.position),s.quaternion.copy(C.orientation),T(14476780,.05,.065,.052),h.set(0,.6,-.8).applyQuaternion(s.quaternion),u.copy(s.position).addScaledVector(h,-.066);const _=m.handedness==="left"?-1:1;for(let b=0;b<4;b++)s.position.set(.009*_,.045-b*.027,-.039+.004*b).applyQuaternion(s.quaternion).add(C.position),T(15134453,.041,.014,.025);s.position.set(-.036*_,.034,-.011).applyQuaternion(s.quaternion).add(C.position),T(13029853,.023,.032,.044)}p&&u.distanceToSquared(p)<.2**2||(s.quaternion.setFromUnitVectors(o,h),s.position.copy(u).addScaledVector(h,.019),T(15265268,.047,.048,.047),s.position.copy(u),T(6583948,.052,.021,.052),M.userData.wrist.copy(u),M.userData.toward.copy(h),M.count=E,M.visible=!0,M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0)}}return{group:n,draw:g}}const cl=new N,js=new N,Wu=new On;function mh(n,e,t,i=0){if(Wu.copy(n.quaternion).invert(),js.subVectors(e,n.position).applyQuaternion(Wu),cl.copy(t).applyQuaternion(Wu),cl.z>=-.001||js.z<=0)return 1/0;const r=-js.z/cl.z;return js.addScaledVector(cl,r),Math.abs(js.x)<=n.scale.x/2+i&&Math.abs(js.y)<=n.scale.y/2+i?r:1/0}function Z_(n,e,t){const i=Object.entries(mc).map(([m,[M,E]])=>{const T=(E-.5)*Math.PI,C=M*2*Math.PI,_=K(-Math.cos(C)*Math.cos(T),Math.sin(T),Math.sin(C)*Math.cos(T));return{key:m,body:Si[m][1],title:Be(Si[m][0]),normal:_}});i.push({key:"cabin",body:"station",title:Be(Si.cabin[0]),local:K(0,0,9.02)},{key:"record",body:"voyager",title:Be("近看唱片"),local:K(0,.05,1.119)},{key:"rings",body:"saturn",title:Be(Si.rings[0]),local:K(1.7,0,0)});const r=K(),s=K(),o=K(),a=K(),l=K(),c=K(0,1,0),u=K(),h=[],g=new Et;n.add(g);const f=new an(1,1),y={transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1},S=new At({...y,color:16766608}),d=new bs(.14,16);function p(m){const M=Vt(512,122,_=>{_.fillStyle="#071625ef",_.strokeStyle="#ffd690",_.lineWidth=4,_.beginPath(),_.roundRect(3,3,506,116,38),_.fill(),_.stroke(),_.fillStyle="#fff4da",_.textBaseline="middle",_.font="600 54px system-ui",_.fillText(m.title,28,59,377),_.beginPath(),_.moveTo(430,79),_.lineTo(468,41),_.moveTo(436,41),_.lineTo(468,41),_.lineTo(468,73),_.stroke()}),E=new Mt(f,new At({...y,map:M}));E.name="site-"+m.key,E.scale.set(.49,.117,1);const T=new Mt(d,S);T.scale.set(.04,.04,1);const C=new Ic(new Rt().setFromPoints([K(),K()]),new Ss({...y,color:16767898,opacity:.78}));C.frustumCulled=!1,C.renderOrder=8001,T.renderOrder=8002,E.renderOrder=8003,g.add(C,T,E),Object.assign(m,{line:C,dot:T,name:E})}function x(m,M,E,T,C){if(!m.tag){const L=document.createElement("button");L.dataset.landmark=m.key;const O=document.createElement("span");O.textContent=m.title+"  ↗",L.append(O),L.onclick=()=>t(m.key),document.getElementById("markers").append(L),m.tag=L}const _=m.tag,b=innerWidth,w=innerHeight,R=T*Math.min(b*.15,158),D=we.clamp(M+R,68,b-68),F=we.clamp(Math.min(E-20,C.last-39),104,w-(b<690?288:188));F>C.last-35||(C.last=F,_.hidden=!1,_.style.transform="translate("+D+"px,"+F+"px) translate(-50%,-50%)",_.style.setProperty("--length",Math.hypot(M-D,E-F)+"px"),_.style.setProperty("--angle",Math.atan2(E-F,M-D)+"rad"))}function v(m,M){h.length=0;for(const _ of i)_.tag&&(_.tag.hidden=!0),_.name&&(_.name.visible=_.dot.visible=_.line.visible=!1);if(!m?.obj?.visible||m.d>7*m.r||m.d<m.r*1.38||!i.some(_=>_.body===m.id))return;const E=m.id==="saturn"?m.obj:m.obj.children[0];if(r.copy(m.obj.position).normalize(),M.active&&M.source==="controller"&&r.dot(M.rayDirection)<.76)return;s.crossVectors(r,c),s.lengthSq()<1e-6?s.set(1,0,0):s.normalize(),o.crossVectors(s,r),E.updateWorldMatrix(!0,!1),a.copy(M.active?M.head:e.position),E.worldToLocal(a),M.active||e.updateMatrixWorld();for(const _ of i)if(_.body===m.id){if(_.normal){if(a.dot(_.normal)<=1.01)continue}else if(_.key==="rings"){if(l.subVectors(_.local,a),u.copy(a).addScaledVector(l,we.clamp(-a.dot(l)/l.lengthSq(),0,1)).lengthSq()<1)continue}else if(a.z<_.local.z||_.key==="record"&&m.d<.0025)continue;if(u.copy(_.normal||_.local).applyMatrix4(E.matrixWorld),M.active){if(u.sub(M.head).normalize(),u.dot(M.look)<.38||u.dot(r)<.15)continue;const b=2.5/u.dot(r);_.x=u.dot(s)*b,_.y=u.dot(o)*b,(!_.side||Math.abs(_.x)>.035)&&(_.side=_.x<0?-1:1)}else{if(l.subVectors(u,e.position),l.transformDirection(e.matrixWorldInverse).z>=0||(u.project(e),Math.abs(u.x)>.99||Math.abs(u.y)>.99||u.z>1))continue;_.x=(1+u.x)*innerWidth/2,_.y=(1-u.y)*innerHeight/2,(!_.side||Math.abs(u.x)>.03)&&(_.side=u.x<0?-1:1)}h.push(_)}h.sort((_,b)=>M.active?_.y-b.y:b.y-_.y);let T=1/0,C;for(const _ of[-1,1]){const b={last:1/0};let w=-1/0;for(const R of h){if(R.side!==_)continue;if(!M.active){x(R,R.x,R.y,_,b);continue}R.name||p(R);const{name:D,dot:F,line:L,x:O,y:X}=R;D.visible=F.visible=L.visible=!0,F.position.copy(M.head).addScaledVector(r,2.5).addScaledVector(s,O).addScaledVector(o,X),F.lookAt(M.head);const k=Math.max(w+.154,X+.053);w=k,D.position.copy(F.position).addScaledVector(s,_*.39).addScaledVector(o,k-X),D.lookAt(M.head);const te=L.geometry.attributes.position;if(te.setXYZ(0,...F.position),te.setXYZ(1,...D.position),te.needsUpdate=!0,D.material.color.setHex(16777215),!M.trackingLabel)continue;const le=Math.min(mh(D,M.rayOrigin,M.rayDirection,.009),mh(F,M.rayOrigin,M.rayDirection));le<T&&(T=le,C=R)}}return C&&(C.name.material.color.setHex(7798752),M.placeCursor(T)),C?.key}return v}function J_(n){const e=new n.Vector3,t=new n.Vector3,i=new n.Vector3,r=new n.Vector3,s=new n.Vector3;let o=null,a=null,l=-1/0,c=-1/0;function u(){o=a=null,l=c=-1/0}function h(g,f,y,S,d){let p=!1,x=!1,v=!1,m=!1;for(const E of S){if(!E.hand)continue;const T=le=>{const q=E.hand.get(le);return q&&f.getJointPose(q,y)?.transform.position},C=T("wrist"),_=T("index-finger-phalanx-proximal"),b=_||T("middle-finger-phalanx-proximal")||C,w=E.handedness==="left",R=(w?a:o)!=null;if(!b){w?m=!0:E.handedness==="right"&&(v=!0);continue}const D=Math.hypot(b.x-d.x,b.z-d.z),F=d.y-b.y,L=D>=.11&&F<=(D>.24?.6:.48)+(R?.06:0);if(w){x=L;continue}if(E.handedness!=="right")continue;const O=T("index-finger-phalanx-intermediate"),X=_||O,k=T("index-finger-tip")||T("index-finger-phalanx-distal");if(!k||!X){v=!0;continue}e.subVectors(k,X);const te=e.length();if(te>(_?.03:.015)&&te<.16){if(e.normalize(),_&&O){const le=s.subVectors(O,_).length(),q=r.subVectors(k,O).length();if(te/Math.max(1e-5,le+q)<(R?.8:.84))continue}else if(C&&r.subVectors(X,C).normalize().dot(e)<-.18&&Math.abs(e.y)<.55)continue;if(!L){const le=Math.max(D,C?Math.hypot(C.x-d.x,C.z-d.z):0);if(!(F<(R?-.05:-.1)&&e.y>.75)&&(F>.95||le<(R?.08:.11)||e.y>(R?-.35:-.48))||te<(_?.042:.022))continue}o==null||g-l>180||t.dot(e)<-.95?t.copy(e):t.lerp(e,1-Math.exp((l-g)/18)).normalize(),p=!0}}if(!p)return(!v||g-l>180)&&u(),null;if(l=g,o??=g,x?(a??=g,c=g):(!m||g-c>180)&&(a=null),g-o<160)return null;const M=n.MathUtils.smoothstep(Math.hypot(t.x,t.z),.18,.42);return i.set(t.x*M,t.y,t.z*M).normalize(),{direction:i,boost:x&&a!=null&&g-a>=180}}return{sample:h,reset:u,get pointing(){return o!=null}}}function Zm(n){return n.targetRayMode==="tracked-pointer"&&!n.hand&&(n.gamepad||n.gripSpace)&&!n.profiles?.some(e=>e.includes("hand-select")||e.includes("hand-track"))}function K_(){const n=new Map;let e=null;function t(){n.clear(),e=null}function i(r,s,o,a,l=null,c=null){const u=[];for(const f of n.keys())a.includes(f)||n.delete(f);for(const f of a){if(!Zm(f))continue;const y=s.getPose(f.targetRaySpace,o)?.transform;if(!y){n.delete(f);continue}const S=f.gripSpace&&s.getPose(f.gripSpace,o)?.transform||y,{position:d,orientation:p}=S;let x=n.get(f);x||(x={p:d,q:p,last:-1/0},n.set(f,x));const v=Math.hypot(d.x-x.p.x,d.y-x.p.y,d.z-x.p.z),m=Math.abs(p.x*x.q.x+p.y*x.q.y+p.z*x.q.z+p.w*x.q.w),M=c&&d.y>c.y-.49&&Math.hypot(d.x-c.x,d.z-c.z)>.12,E=r-x.last<2800||f===e&&M,T=E?v>.008||m<.9998:v>.035||m<.996,C=f.gamepad?.buttons||[],_=f.gamepad?.axes||[],b=f===l||C.some(R=>R.pressed||R.value>.15),w=b||C.some(R=>R.touched)||_.some(R=>Math.abs(R)>.18);if((T||w)&&(x.last=r,x.p=d,x.q=p),E||T||w){const R=C[0]?.pressed||f===l?5:C[5]?.pressed?4:f===e?3:b?2:1;u.push({s:f,ray:y,buttons:C,axes:_,priority:R})}}let h=null;for(const f of u)(!h||f.priority>h.priority||f.priority===h.priority&&f.s===e)&&(h=f);const g=e!==(h?.s??null);return e=h?.s??null,{pointer:h,active:u,changed:g}}return{sample:i,reset:t}}const $_=1e3,Q_=.52,eM=.11,tM=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],nM=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z);function iM(n,e,t){if(!e.hand||e.handedness!=="left"&&e.handedness!=="right")return null;let i;try{i=tM.map(b=>{const w=e.hand.get(b);return w?n.getJointPose?.(w,t)?.transform.position:null})}catch{return null}if(!i.every(nM))return null;const[r,s,o,a,l,c]=i,u=o.x-a.x,h=o.y-a.y,g=o.z-a.z,f=s.x-r.x,y=s.y-r.y,S=s.z-r.z,d=Math.hypot(u,h,g),p=Math.hypot(f,y,S);if(d<.025||d>.16||p<.025||p>.19)return null;const x=h*S-g*y,v=g*f-u*S,m=u*y-h*f,M=Math.hypot(x,v,m);if(M<d*p*.42)return null;const E=e.handedness==="left"?-1:1,T={x:x/M*E,y:v/M*E,z:m/M*E},C=T.y,_=(b,w)=>{const R=b.x-w.x,D=b.y-w.y,F=b.z-w.z;return(R*f+D*y+F*S)/p>=p*.26};return{normal:T,normalY:C,openFingers:_(l,s)&&_(c,o),point:{x:(r.x+s.x)/2,y:(r.y+s.y)/2,z:(r.z+s.z)/2}}}function rM(){let n=null,e=null,t=0,i=null;const r=()=>{n=null,e=null,i=null,t=0};function s(o,a,l,c,u){let h=null,g=null,f=!1,y=!1;const S=u.position,d=u.matrix,p=-(d?.[8]??0),x=-(d?.[10]??1),v=Math.hypot(p,x);for(const M of c){const E=iM(a,M,l);if(!E)continue;f=!0;const{point:T,normal:C,normalY:_,openFingers:b}=E,w=T.x-S.x,R=T.z-S.z,D=T.y-S.y,F=Math.hypot(w,D,R)||1,L=(-w*C.x-D*C.y-R*C.z)/F,O=_>=Q_||_>=.28&&L>=.55,X=v<.2||(w*p+R*x)/v>.06,k=b&&O&&D>=-.5&&D<=.35&&X&&Math.hypot(w,R)<1.15;if(M.handedness===i&&!k&&(i=null),!!k){if(M.handedness===i){y=!0;continue}(!h||M===n)&&(h=M,g=T)}}if(!h)return n=null,e=null,{tracked:f,held:y,progress:0,anchor:null,open:!1};(n!==h||!e||o<t||Math.hypot(g.x-e.x,g.y-e.y,g.z-e.z)>eM)&&(n=h,e=g,t=o);const m=Math.max(0,Math.min(1,(o-t)/$_));return m===1?(i=h.handedness,n=null,e=null,{tracked:f,progress:m,anchor:g,side:i,open:!0}):{tracked:f,progress:m,anchor:g,side:h.handedness,open:!1}}return{reset:r,sample:s}}function Wd(){let n=null,e=0,t=!1;return(i,r,s=!1)=>{(n!==i||r<e)&&(n=i,e=r,t=!1);const o=n==null?0:Math.min(1,(r-e)/1e3),a=n!=null&&!t&&(s||o===1);return a&&(t=!0),{progress:o,fire:a}}}function vl(n,e){return Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)}function sM(n,e,t,i){const r=g=>{const f=e.hand.get(g);return f&&n.getJointPose(f,t)?.transform.position},s=r("thumb-tip"),o=r("index-finger-tip"),a=r("index-finger-metacarpal"),l=r("pinky-finger-metacarpal"),c=r("wrist"),u=r("middle-finger-phalanx-proximal"),h=c&&u?vl(c,u):a&&l?vl(a,l):0;return!!(s&&o&&h>.025&&vl(s,o)/h<(i?.46:.28))}function oM(n,e,t,i){const r=d=>{const p=e.hand.get(d);return p&&n.getJointPose(p,t)?.transform.position},s=r("wrist"),o=r("middle-finger-phalanx-proximal"),a=r("index-finger-tip");if(!s||!o||!a)return!1;const l=vl(s,o);if(l<.025)return!1;const c=(s.x+o.x)*.5,u=(s.y+o.y)*.5,h=(s.z+o.z)*.5,g=d=>Math.hypot(d.x-c,d.y-u,d.z-h);if(g(a)>=l*(i?.96:.76))return!1;const f=l*(i?1.05:.84);let y=0,S=0;for(const d of["middle-finger-tip","ring-finger-tip","pinky-finger-tip"]){const p=r(d);p&&(S++,g(p)<f&&y++)}return S>=2&&y>=Math.min(2,S)}const Ii=n=>Be(n.split("|")[0]),Ui=Math.PI*2,Xd=n=>Math.abs(n)>.18?n:0;function aM(n,e,t,i,r){const[s,o,a]=r.colors,l=new n.Group,c=new n.PerspectiveCamera(60,1,.045,i.far);c.layers.mask=i.layers.mask,l.add(c),r.gloves&&l.add(r.gloves.group),l.renderOrder=1e4;const u=()=>new n.Vector3,h=u(),g=u(),f=u(),y=u(),S=u();let d;const p=new n.Quaternion,x=new n.Vector3(0,1,0),v=new n.Quaternion,m=u().set(1,0,0),M=r.aimLimit??0,E={position:h,orientation:new n.Quaternion},T={orientation:new n.Quaternion},C=u(),_=u(),b=u();function w(ce,ue,me=1){if(ce.copy(ue.orientation),!M||!me)return;_.set(0,0,-1).applyQuaternion(ce);const H=Math.hypot(_.x,_.z);if(H<1e-6)return;const _e=Math.atan2(_.y,H),Fe=Math.min(Math.abs(_e),M,(Math.PI/2-Math.abs(_e))*.5);C.crossVectors(_,x).multiplyScalar(1/H),ce.premultiply(v.setFromAxisAngle(C,Math.sign(_e)*Fe*me))}let R=-1/0,D=!1,F=!1;const L=rM(),O=Wd(),X=Wd(),k=new Map,te=new Map,le=K_(),q=r.seal!==!1;let Z=null,Q=null;const z={head:u(),look:u(),suitRotation:new n.Quaternion,roomYaw:0,roomLook:u(),stickFlight:!1,orientation:new n.Quaternion,rayOrigin:u(),rayDirection:u(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:bt,draw:Nt,pulse(ce=.25,ue=30){z.source==="controller"&&Q?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(ce,ue)}};z.setFoveation=ce=>e.xr.setFoveation?.(ce),z.openMenu=()=>{d&&Ze(d)};let se,Y=!1,ee=0,ve=!0,de=!1,Te=!1,He=!1,je=!1,U=!1,Qe=-1,Pe=-1/0,ze,V,xe,ae=null,be;const Ke=document.createElement("button");Ke.type="button",Ke.className="pico-enter";const mt=Ii("进入全空间|Enter VR");Ke.textContent=mt,r.entryParent||(Ke.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${o};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${a};background:${s};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`),Ke.title=Ii("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),Ke.setAttribute("aria-label",mt+" · "+Ke.title),Ke.onpointerdown=ce=>ce.stopPropagation(),Ke.onclick=async ce=>{if(ce.stopPropagation(),Y||se)return;Y=!0,Ke.textContent=Ii("连接中…|Connecting…");let ue;try{if(ue=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:e.backend?.isWebGPUBackend?["webgpu"]:[]}),se=ue,se.supportedFrameRates?.includes(90)&&se.updateTargetFrameRate?.(90).then(()=>z.governor?.rate(se?.frameRate||90)).catch(()=>{}),ze=e.xr.enabled,V=e.autoClear,se.addEventListener("end",Se,{once:!0}),se.addEventListener("visibilitychange",Ge),se.addEventListener("selectstart",Ne),e.xr.enabled=!0,e.xr.setReferenceSpaceType("local"),e.xr.setFramebufferScaleFactor(r.quality?.scale??r.resolution??.72),await e.xr.setSession(se),z.setFoveation(r.quality?.foveation??.65),r.watch&&(z.governor??=r.watch(r.quality,{foveation:z.setFoveation,frameRate(me){(se.frameRate||90)>me&&se.supportedFrameRates?.includes(me)&&se.updateTargetFrameRate?.(me).then(()=>z.governor.rate(me)).catch(()=>{})}}),z.governor.start(se.frameRate||72)),se!==ue)return;xe=e.xr.getReferenceSpace(),xe.addEventListener?.("reset",Ge),ve=!0,z.roomYaw=z.turn=z.pitch=0,ee=0,t.add(l),z.active=!0,Ke.style.display="none",r.enter?.()}catch(me){console.warn("PICO XR",me),ue&&await ue.end().catch(()=>{}),Ke.style.display="block",Ke.textContent=Ii("重试全空间|Retry VR")}finally{Y=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(ce=>{ce&&(r.entryParent||document.body).append(Ke)}).catch(()=>{});const I=J_(n),A=u(),j=u(),ne=u();let pe=null,ie=!1,Ye=!1;function Ae(ce,ue){if(!ce){pe=null;return}const me=ue.getJointPose(ce.hand.get("middle-finger-phalanx-proximal")||ce.hand.get("wrist"),xe)?.transform.position;if(!me){pe=null;return}if(j.subVectors(me,h),ce!==pe){pe=ce,ie=!1,A.copy(j),ne.set(1,0,0).applyQuaternion(d.orientation).setY(0).normalize();return}j.sub(A);const H=j.dot(ne),_e=j.y,Fe=Math.hypot(H,_e);if(!ie&&Fe<=.012)return;const Zt=ie?1:1-.012/Fe;A.add(j),ie=!0,z.turn-=n.MathUtils.clamp(H*3.2*Zt,-.085,.085),z.pitch=n.MathUtils.clamp(z.pitch+n.MathUtils.clamp(_e*2.6*Zt,-.07,.07),-1.48,1.48)}function qe(){pe=null,Ye=!1,I.reset(),R=-1/0,D=!1,k.clear(),te.clear(),z.x=z.y=z.drive=z.steer=z.thrust=0,z.action=z.pressed=z.grip=!1,Te=!0,z.primaryHeld=de=U=je=!1,ae=null,O(null,0),X(null,0),L.reset()}function Ge(){le.reset(),Z=null,qe(),ve=!0,z.menu=!1,z.source="head",r.release?.()}function Se(){se.removeEventListener("visibilitychange",Ge),se.removeEventListener("selectstart",Ne),xe?.removeEventListener?.("reset",Ge),xe=se=null,z.active=!1,Ge(),l.removeFromParent(),e.xr.enabled=ze,e.autoClear=V,Ke.textContent=mt,Ke.style.display="block",r.leave?.()}function Ne(ce){const ue=ce.inputSource;if(!(!z.active||!xe||se.visibilityState!=="visible")){if(Zm(ue)){Z=ue;return}ue.hand||z.source==="controller"||(ae=ce.frame.getPose(ue.targetRaySpace,xe)?.transform,je=!0)}}function rt(ce,ue,me){const H=new n.Mesh(ce,new n.MeshBasicMaterial({color:ue,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:n.DoubleSide}));return H.frustumCulled=!1,H.renderOrder=1e4+me,l.add(H),H}function We(ce,ue,me,H,_e){const Fe=document.createElement("canvas");Fe.width=ce,Fe.height=ue;const Zt=rt(new n.PlaneGeometry(me,H),16777215,_e),hn=new n.CanvasTexture(Fe);return hn.colorSpace=n.SRGBColorSpace,hn.generateMipmaps=!1,hn.minFilter=n.LinearFilter,Zt.material.map=hn,{m:Zt,c:Fe.getContext("2d"),map:hn}}function Le(ce,ue,me,H,_e){ce.add(ue),ue.position.set(me,H,_e)}const et=new n.Group,B=new n.Group;l.add(et,B),et.renderOrder=B.renderOrder=1e4;const Me=rt(new n.CylinderGeometry(.085,.097,.04,r.sides??8),s,1);Me.rotation.x=Math.PI/2,Le(et,Me,0,0,0);const Re=rt(new n.TorusGeometry(.083,.004,6,48),o,2);Le(et,Re,0,0,.024);const ke=We(256,256,.145,.145,3);Le(et,ke.m,0,0,.027);const ge=!!r.atlas,oe=ge?912:640,De=ge?560:0,st=1152+De,Ot=st*1.08/1152,Ct=oe*1.08/1152,kn=We(st,oe,Ot,Ct,1);Le(B,kn.m,0,0,0);const nn=We(192,192,.058,.058,9),Qi=new n.Line(new n.BufferGeometry().setFromPoints([u(),u()]),new n.LineBasicMaterial({color:o,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));Qi.frustumCulled=!1,Qi.renderOrder=10008,l.add(Qi);const ti=u(),Mr=u();z.placeCursor=ce=>{if(nn.m.visible=!0,nn.m.position.copy(ti).addScaledVector(Mr,ce),nn.m.scale.setScalar(Math.max(.55,ce*.53)),Qi.visible){const ue=Qi.geometry.attributes.position;ue.setXYZ(0,...ti),ue.setXYZ(1,...nn.m.position),ue.needsUpdate=!0}};const Ci=We(192,192,.14,.14,10),er=We(192,192,.068,.068,8);et.visible=B.visible=nn.m.visible=Ci.m.visible=er.m.visible=!1;function Xr(ce,ue){const me=ce.c;me.translate(ue/2,ue/2),me.scale(ue/100,ue/100),me.lineJoin=me.lineCap="round",me.lineWidth=4,me.strokeStyle=a,me.shadowColor=o,me.shadowBlur=14,me.stroke(new Path2D(r.icon)),ce.map.needsUpdate=!0}Xr(ke,256),Xr(er,192);function vo(ce,ue){const me=Math.round(ue*60);if(ce.last===me)return;ce.last=me;const H=ce.c;H.clearRect(0,0,192,192),H.beginPath(),H.arc(96,96,76,0,Ui),H.strokeStyle=s,H.lineWidth=18,H.stroke(),H.strokeStyle=a,H.lineWidth=ce===nn?11:5,H.stroke(),H.beginPath(),H.arc(96,96,76,-Math.PI/2,Ui*ue-Math.PI/2),H.strokeStyle=o,H.lineWidth=14,H.stroke(),ce===nn&&(H.beginPath(),H.arc(96,96,22,0,Ui),H.fillStyle=a,H.fill(),H.strokeStyle=s,H.lineWidth=5,H.stroke()),ce.map.needsUpdate=!0}const Sr=ge?9:3,ni=[...r.actions,...Array(Sr-3).fill(["",()=>{}]),["回正|Recenter",()=>{z.roomYaw=z.turn=z.pitch=0,ve=!0,nt()}],["收起|Close",nt],["退出全空间|Exit VR",()=>se?.end()]].map(([ce,ue],me)=>({text:Ii(ce),run:ue,x:De+36+me%3*364,y:ge?[106,246,520,660][Math.floor(me/3)]:me<3?116:372,w:352,h:ge?122:136})),Sa=[{id:0,x:79,y:233,w:698,h:450},{id:1,x:935,y:233,w:698,h:450},{id:Sr+2,x:626,y:741,w:460,h:106}];let ba="",br=!1,qr=!1,wr=!1;const tr=De+212,P=728,G=De+176,J=91;function $(ce){const ue=r.page?.();if(ue)for(const[Je,[ct,$e]]of ue.actions.entries())ni[Je].text=ct,ni[Je].run=$e;br=!!ue?.chart,qr=ue?.slider!=null;const me=String(ue?.chart?.image.naturalWidth)+!!ue?.portrait+ce+z.source+(ue?.object?.id??"")+(ue?.range??"")+(ue?.title??"")+(ue?.hint??"")+ni.map(Je=>Je.text).join();if(ba===me)return;ba=me;const H=kn.c;H.clearRect(0,0,st,oe);function _e(Je,ct,$e,ut,Dt,gt,Gt){H.beginPath(),H.roundRect(Je,ct,$e,ut,Dt),H.fillStyle=gt,H.fill(),H.lineWidth=4,H.strokeStyle=Gt,H.stroke()}function Fe(Je,ct,$e,ut,Dt,gt){H.fillStyle=Dt,H.font="600 "+ut+"px system-ui,sans-serif",H.textAlign="center",H.textBaseline="middle",H.fillText(Be(Je),ct,$e,gt)}if(_e(6,6,st-12,oe-12,r.sides===4?12:58,s,o),ue?.choice){Fe(ue.title,st/2,102,62,a,1310);const Je=z.source==="controller";Fe(Je?"指向选项，按扳机确认":"用圆点对准选项，停留一秒或捏合确认",st/2,171,34,o,1320);for(const[ct,$e]of Sa.entries()){const ut=$e.x+$e.w/2,Dt=ce===$e.id;if(_e($e.x,$e.y,$e.w,$e.h,38,Dt?"#123f50":"#0b2438",Dt?a:"#2e7885"),ct===2){Fe("退出全空间",ut,794,37,Dt?a:o,400);continue}const gt=361,Gt=H.createRadialGradient(ut-29,gt-34,0,ut,gt,69);if(Gt.addColorStop(0,"#e4fffa"),Gt.addColorStop(.34,ct?"#7aa5ff":o),Gt.addColorStop(1,"#08152e"),H.fillStyle=Gt,H.beginPath(),H.arc(ut,gt,65,0,Ui),H.fill(),H.strokeStyle=ct?"#93bdff":o,H.lineWidth=4,H.beginPath(),H.ellipse(ut,gt,135,38,-.31,0,Ui),H.stroke(),ct)H.beginPath(),H.moveTo(ut-5,gt+13),H.lineTo(ut+37,gt-33),H.lineTo(ut+19,gt+28),H.lineTo(ut+10,gt+8),H.fillStyle=a,H.fill();else for(const xn of[.2,2.4,4.2])H.beginPath(),H.arc(ut+128*Math.cos(xn)+12*Math.sin(xn),gt-41*Math.cos(xn)+36*Math.sin(xn),10,0,Ui),H.fillStyle=a,H.fill();Fe(ni[ct].text,ut,504,59,a,606),Fe(ue.choice[ct],ut,595,36,o,608)}kn.map.needsUpdate=!0;return}if(Fe(ue?.title||Ii(r.title),De+576,61,46,a,1e3),ge){_e(28,28,525,oe-56,34,"#102d40","#245062");const Je=ue.object;Fe(ue.article?"目标档案":"当前位置",290,87,32,o,438);const ct=ue.color,$e=H.createRadialGradient(256,173,7,293,224,109);$e.addColorStop(0,"#ffffff"),$e.addColorStop(.33,ct),$e.addColorStop(1,"#061522"),ue.portrait?H.drawImage(ue.portrait,200,129,180,180):(H.fillStyle=$e,H.beginPath(),H.arc(290,219,90,0,Ui),H.fill()),H.strokeStyle=o,H.lineWidth=3,H.beginPath(),H.ellipse(290,219,163,47,-.34,0,Ui),H.stroke(),Fe(Je.name,290,366,55,a,468),Fe(Je.kind+"   ·   "+ue.range,290,429,32,o,466),H.textAlign="left",H.textBaseline="middle",H.fillStyle=a,H.font="34px system-ui,sans-serif";let ut="",Dt=508;const gt=Be(Je.info),Gt=gt.includes(" ")?gt.match(/\S+\s*/g)||[gt]:Array.from(gt);for(const xn of Gt)ut&&H.measureText(ut+xn).width>446&&(H.fillText(ut.trimEnd(),70,Dt),ut="",Dt+=49),ut+=xn;ut&&H.fillText(ut.trimEnd(),70,Dt),Fe(z.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   抬右手推进",290,828,30,o,452)}if(ue?.chart){const{image:Je,sites:ct,point:$e}=ue.chart;Je.naturalWidth&&H.drawImage(Je,G,J,800,400);for(const ut of[...ct,$e])H.beginPath(),H.arc(G+400+ut.lon*800/360,J+200-ut.lat*400/180,ut===$e?15:6,0,Ui),H.fillStyle=o,H.strokeStyle="#ffcc68",H.lineWidth=5,ut===$e?H.stroke():H.fill()}if(qr){for(const[ct,$e]of[[0,De+36],[2,De+980]])_e($e,106,136,122,28,ct===ce?o:s,o),Fe(ni[ct].text,$e+68,167,55,ct===ce?s:a,110);_e(tr,146,P,9,5,"#244d61","#244d61");const Je=ue.slider*P;H.fillStyle=o,H.fillRect(tr,146,Je,9),H.beginPath(),H.arc(tr+Je,150,ce===1?21:16,0,Ui),H.fill();for(const[ct,$e]of["0.01×","0.1×","1×","10×","100×"].entries())Fe($e,tr+ct*P/4,205,27,a,105)}for(const[Je,ct]of ni.entries()){if(qr&&Je<3||br&&Je<6||!ct.text)continue;_e(ct.x,ct.y,ct.w,ct.h,r.sides===4?8:36,Je===ce?o:s,Je===ce?a:o);const $e=ct.text.split(`
`);Fe($e[0],ct.x+ct.w/2,ct.y+ct.h/2-($e[1]?21:0),41,Je===ce?s:a,320),$e[1]&&Fe($e[1],ct.x+ct.w/2,ct.y+ct.h/2+25,28,Je===ce?s:o,329)}const Zt={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[z.source];br||Fe(Ii(Zt)+"  ·  "+Ii(z.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),De+543,oe/2,33,o,300),br||Fe(Ii("移出 1 秒收起|Aim away 1 s to hide"),De+901,oe/2,29,o,358);const hn=Be(ue?.hint)||Ii(z.source==="controller"&&r.controllerHint||r.hint);if(ue?.article)Fe("选择「飞往目标」启航   ·   从星图选择其他目的地",De+576,oe-72,31,o,1030);else if(hn.length<=34)Fe(hn,De+576,oe-72,31,a,1050);else{const Je=Math.ceil(hn.length/2);Fe(hn.slice(0,Je),De+576,oe-92,29,a,1050),Fe(hn.slice(Je),De+576,oe-52,29,a,1050)}kn.map.needsUpdate=!0}const W=new n.Quaternion,ye=u(),Ie=u();function Ve(ce,ue){if(W.copy(ce.quaternion).invert(),ye.copy(ue.position).sub(ce.position).applyQuaternion(W),Ie.set(0,0,-1).applyQuaternion(ue.orientation).applyQuaternion(W),Ie.z>=-.001||ye.z<=0)return-2;if(f.copy(ye).addScaledVector(Ie,-ye.z/Ie.z),ce===et)return f.lengthSq()<(Ye?.136:.108)**2?6:-2;const me=(f.x/Ot+.5)*st,H=(.5-f.y/Ct)*oe;if(me<0||H<0||me>st||H>oe)return-2;if(F){if(f.distanceToSquared(b)<.052**2)return-1;F=!1}return r.choosing?.()?Sa.find(_e=>me>=_e.x&&me<=_e.x+_e.w&&H>=_e.y&&H<=_e.y+_e.h)?.id??-1:qr&&(wr||H>=106&&H<=228)?(z.fraction=Math.max(0,Math.min(1,(me-tr)/P)),wr||me>=tr-32&&me<=tr+P+32?1:me>=De+36&&me<=De+172?0:me>=De+980&&me<=De+1116?2:-1):br&&H<512?(z.mapX=(me-G)/800,z.mapY=(H-J)/400,z.mapX>=0&&z.mapX<=1&&z.mapY>=0&&z.mapY<=1?0:-1):ni.findIndex(_e=>_e.text&&me>=_e.x&&me<=_e.x+_e.w&&H>=_e.y&&H<=_e.y+_e.h)}function Oe(ce,ue,me,H,_e){ce.quaternion.copy(ue.orientation),ce.position.set(me,H,_e).applyQuaternion(ce.quaternion).add(h)}function nt(){z.menu=!1,wr=!1,Te=!0,O(null,0),X(null,0),Qe=-1}function at(ce,ue){F=!ue,w(T.orientation,ce,ue?0:.5),Oe(B,T,0,0,-1.25),F&&(w(T.orientation,ce),W.copy(B.quaternion).invert(),b.set(0,0,-1).applyQuaternion(T.orientation).applyQuaternion(W),b.multiplyScalar(-1.25/b.z))}function Ze(ce,ue=z.source==="controller"){nt(),z.menu=!0,r.menuOpen?.(),at(ce,ue),r.release?.()}function bt(ce,ue=e.xr.getFrame()){if(!z.active||!ue||!xe)return!1;const me=ue.getViewerPose(xe)?.transform;if(!me||se.visibilityState!=="visible")return Ge(),!1;h.copy(me.position),z.roomLook.set(0,0,-1).applyQuaternion(me.orientation),d=me,z.dt=ee?Math.min(.05,Math.max(0,(ce-ee)/1e3)):0,(ce-ee>550||ee>ce)&&(qe(),r.release?.()),ee=ce,ve&&(y.copy(h),Oe(et,me,.87,-.56,-1.26),et.quaternion.setFromUnitVectors(g.set(0,0,1),f.subVectors(h,et.position).normalize()),ve=!1);const H=Array.from(se.inputSources),{pointer:_e,active:Fe,changed:Zt}=le.sample(ce,ue,xe,H,Z,h);Q=_e,r.gloves?.draw(ue,xe,H,_e?Fe:null,h);const hn=!!_e&&Z===_e.s;Z=null,Zt&&(qe(),Te=!_e,r.release?.());let Je={},ct,$e,ut=!1,Dt=!1,gt=!1,Gt=!1,xn=!1,Wn=!1,Jc=!1,Kc=!1,$c=0,Qc=0,Mf=0,Sf=0;const wa=r.choosing?.();wa&&!z.menu?(Ze(me,!!_e),$(-1)):Zt&&z.menu&&at(me,!!_e);const eu=z.menu?B:et;if(_e){xn=!!_e.buttons[0]?.pressed||hn,Wn=!!_e.buttons[5]?.pressed;for(const{s:rn,buttons:Li,axes:di}of Fe)if(Kc||=!!Li[3]?.pressed,Gt||=!!Li[4]?.pressed,Jc||=!!Li[1]?.pressed,di.length>=2){const As=Xd(di[di.length-2]),Pa=-Xd(di[di.length-1]);rn.handedness==="right"?(Mf=As,Sf=Pa):($c=As,Qc=Pa)}}else for(const rn of H)if(rn.hand){const Li=sM(ue,rn,xe,k.get(rn));k.set(rn,Li);const di=oM(ue,rn,xe,te.get(rn));te.set(rn,di),rn.handedness==="left"?gt||=Li:(Li&&(ut=!0),di&&(Dt=!0,$e=rn))}else rn.targetRayMode==="gaze"&&(ct=ue.getPose(rn.targetRaySpace,xe)?.transform);const v0=r.practising?.(),Ea=!_e&&ce<R;gt||ut||Dt||v0||Ea?L.reset():_e||(Je=L.sample(ce,ue,xe,H,me));const bf=!!Je.anchor&&Je.side==="right",wf=!_e&&!z.menu&&!ut&&!Dt&&!gt&&!ae&&!r.guided?.()&&!bf&&!Je.held;wf||I.reset();const Pi=wf&&I.sample(ce,ue,xe,H,h);(Pi||I.pointing&&!bf)&&(L.reset(),Je={});const Es=gt||ut||Wn||xn||je,x0=Es&&!de,y0=(gt||Wn)&&!z.primaryHeld;z.primaryHeld=gt||Wn,de=Es,!Es&&!Jc&&!$c&&!Qc&&(Te=!1);const Ta=Gt&&!U;U=Gt;const Aa=ct||me;E.position=Aa.position,w(E.orientation,Aa);const Ra=!!ae;let Ts=_e?.ray||(ct?E:ae||E);z.source=_e?"controller":ct?"gaze":Ra?"select":"head",Es||(wr=!1);const Ef=q&&!z.menu&&!_e&&!Ra&&Ve(et,Aa)>=0;Ef&&(Ts=Aa);const xo=q&&(Ef||!z.menu&&!_e&&Ve(et,Ts)>=0);Ye=xo,!z.menu&&!xo&&!ae&&!_e&&(D=!1);const _0=xo&&!D&&!Ea&&!I.pointing&&!Je.anchor&&!Es,nr=z.menu?Ve(B,Ts):_0?6:-2,tu=nr!==-2,Tf=(x0||je)&&(!Te||Zt&&!!_e);ae=null,je=!1;const nu=O(!_e&&nr>=0?z.source+nr:null,ce,Tf);wa&&(Ta||Je.open)?Ze(me,!!_e):Ta&&!wa?z.menu?nt():Ze(me):z.menu?!wa&&X(tu?null:"away",ce).fire?nt():wr&&nr===1?ni[1].run():nr>=0&&(_e?Tf:nu.fire)&&(wr=qr&&nr===1&&Es,r.feedback?.(),_e?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(.32,28),Pe=ce,ni[nr].run(),nr<Sr&&r.dismiss?.()&&nt(),Te=!0):Je.open?Ze(me):nu.fire&&(D=!0,Ze(ct||me));const Ca=eu===(z.menu?B:et)&&tu;if(Qe=Ca?nr:-1,et.visible=q&&!z.menu&&!_e,B.visible=z.menu,Re.scale.setScalar(1+.05*Math.sin(ce*.003)),ke.m.position.z=.031+.006*Math.sin(ce*.003),z.menu&&($(Qe),Oe(er.m,me,0,0,-1.16),er.m.rotateZ(.14*Math.sin(ce*.004)),er.m.scale.setScalar(1+.1*Math.sin(ce*.005)+(ce-Pe<230?.2:0))),er.m.visible=z.menu&&!!_e&&!br,z.trackingLabel=!z.menu&&!xo&&!Je.anchor&&!Ta&&!ut&&!Dt,Qi.visible=!!_e,ti.copy(Ts.position),Mr.set(0,0,-1).applyQuaternion(Ts.orientation),nn.m.visible=Ca||z.menu||!!_e,nn.m.quaternion.copy(me.orientation),nn.m.visible){const rn=Ca?f.applyQuaternion(eu.quaternion).add(eu.position).distanceTo(Ts.position):z.menu?1.24:3;z.placeCursor(rn)}vo(nn,Ca?nu.progress:0),Ci.m.visible=!z.menu&&!!Je.anchor,Ci.m.visible&&(Ci.m.position.copy(Je.anchor),Ci.m.position.y+=.055,Ci.m.quaternion.copy(me.orientation),vo(Ci,Je.progress));const fi=!z.menu&&!Te&&!tu&&!Je.anchor&&!Je.held&&!Ta;Ae(fi&&!gt?$e:null,ue),z.quick=fi&&Kc&&!He,He=Kc;const Af=rn=>Math.sign(rn)*Math.pow(Math.max(0,(Math.abs(rn)-.18)/.82),1.45);if(fi&&_e){const rn=Math.min(z.dt,.03333333333333333);z.turn-=Af(Mf)*rn*.79,z.pitch=n.MathUtils.clamp(z.pitch+Af(Sf)*rn*.62,-1.48,1.48)}else if(fi&&Pi&&!Dt&&Math.hypot(Pi.direction.x,Pi.direction.z)>.35){const Li=Math.atan2(-z.roomLook.x,-z.roomLook.z),di=Math.atan2(-Pi.direction.x,-Pi.direction.z),As=Math.atan2(Math.sin(di-Li),Math.cos(di-Li));if(Math.abs(As)>.3){const Pa=Math.sign(As)*(Math.abs(As)-.3),S0=Math.min(z.dt,1/30);z.turn+=n.MathUtils.clamp(Pa*.85,-.58,.58)*S0}}i.getWorldDirection(S);const M0=Math.atan2(-S.x,-S.z)+z.turn;p.setFromAxisAngle(x,M0).multiply(v.setFromAxisAngle(m,z.pitch)),z.suitRotation.copy(p),p.multiply(v.setFromAxisAngle(x,-z.roomYaw)),l.quaternion.copy(p),l.position.copy(i.position).sub(f.copy(y).applyQuaternion(p)),z.orientation.copy(me.orientation).premultiply(p),z.head.copy(h).applyQuaternion(p).add(l.position),z.look.set(0,0,-1).applyQuaternion(z.orientation),z.rayOrigin.copy(ti).applyQuaternion(p).add(l.position),z.rayDirection.copy(Mr).applyQuaternion(p),g.copy(Mr),z.aim=Math.atan2(g.x,-g.z)-z.turn,z.aim=Math.atan2(Math.sin(z.aim),Math.cos(z.aim)),z.elevation=g.y,z.action=fi&&!Ea&&(gt||Wn||Ra),z.pressed=!ut&&!Dt&&!xn&&fi&&!xo&&!Ea&&(y0||Ra),Je.held&&I.reset(),fi&&Pi&&(R=ce+320,z.rayDirection.copy(Pi.direction).applyQuaternion(p)),z.grip=fi&&(Jc||!!Pi?.boost),z.stickFlight=fi&&!!_e&&!xn,z.steer=fi&&!xn?$c:0,z.thrust=fi?xn||Pi?1:Qc:0;const Rf=Math.cos(z.aim),Cf=Math.sin(z.aim);return z.x=z.steer*Rf+z.thrust*Cf,z.y=z.thrust*Rf-z.steer*Cf,z.drive=z.steer||(z.thrust?Math.sign(z.aim)*Math.min(1,Math.max(0,Math.abs(z.aim)-.09)*1.6):0),be=e.getRenderTarget(),e.xr.enabled=!1,r.input?.(z),!0}function Nt(){if(!z.active)return;if(l.updateMatrixWorld(!0),e.getRenderTarget()!==be&&e.setRenderTarget(be),e.xr.enabled=!0,e.autoClear=!0,!e.reversedDepthBuffer||!e.backend?.isWebGLBackend){e.render(t,c);return}const ce=e.xr,ue=ce.cameraAutoUpdate;ce.updateCamera(c);for(const me of ce.getCamera().cameras){const{near:H,far:_e,projectionMatrix:Fe}=me;Fe.elements[10]=H/(_e-H),Fe.elements[14]=H*_e/(_e-H),me.projectionMatrixInverse.copy(Fe).invert()}ce.cameraAutoUpdate=!1;try{e.render(t,c)}finally{ce.cameraAutoUpdate=ue}}return z}const xs={smooth:{label:"流畅",scale:.81,foveation:.8,msaa:!1,earth:"2k_earth_daymap.jpg",clouds:"2k_earth_clouds.jpg",keep:4,anisotropy:2,loops:[4,8],galaxySteps:6,haze:.6,shadow:1024,reflections:!1},balanced:{label:"均衡",scale:.9,foveation:.6,msaa:!0,earth:"4k_earth_daymap.jpg",clouds:"2k_earth_clouds.jpg",keep:8,anisotropy:4,loops:[5,9],galaxySteps:8,haze:1,shadow:1024,reflections:!0},high:{label:"精细",scale:1,foveation:.4,msaa:!0,earth:"8k_earth_daymap.jpg",clouds:"clouds.webp",keep:12,anisotropy:8,loops:[7,12],galaxySteps:14,haze:1,shadow:2048,reflections:!0}},jo=["auto",...Object.keys(xs)],Jm="starflight.quality";function lM(n,e){const t=+(/Adreno\D*(\d{3})/i.exec(n||"")?.[1]||0);return t>=800?e?"high":"balanced":t>=700?"balanced":"smooth"}function cM({userAgent:n="",mobile:e=!1,gpu:t=()=>""}){return!e||/PICO\s*Space\s*Pro/i.test(n)?"high":/PICO\s*4\s*Ultra|Quest\s*3/i.test(n)?"balanced":/PICO\s*(4|Neo|G3)|Quest\s*(2|Pro)/i.test(n)?"smooth":lM(t(),/PICO|Quest|\bVR\b|XR|X11; Linux/i.test(n))}function uM(){try{const n=document.createElement("canvas").getContext("webgl2"),e=n.getExtension("WEBGL_debug_renderer_info"),t=n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER);return n.getExtension("WEBGL_lose_context")?.loseContext(),String(t)}catch{return""}}function hM(){let n;try{n=localStorage.getItem(Jm)}catch{}return[new URLSearchParams(globalThis.location?.search).get("quality"),n].find(t=>jo.includes(t))||"auto"}function Km(n){try{localStorage.setItem(Jm,n)}catch{}}function fM(n){const e=hM(),t=cM({userAgent:navigator.userAgent,mobile:n,gpu:uM}),i=e==="auto"?t:e;return{...xs[i],mode:e,auto:t,tier:i,mobile:n,loops:xs[i].loops.slice()}}function dM(n,e){let t=0,i=0,r=0,s=0,o=0,a=0;const l=[()=>e.foveation(Math.max(n.foveation,.8)),()=>{n.loops=[3,5],e.foveation(1)},()=>e.frameRate(72)];return{get level(){return o},start(c){t=1e3/(c||90),i=r=s=o=0,a=180,n.loops=xs[n.tier].loops.slice()},rate(c){c&&(t=1e3/c)},sample(c,u=!1){if(!(o>=l.length||!t)){if(u||c>250){a=90,i=r=0;return}if(a>0){a--;return}i++,c>t*1.4&&r++,!(i<120)&&(s=r>i*.2?s+1:0,i=r=0,!(s<2)&&(l[o++](),s=0,a=120))}}}}const re=n=>document.getElementById(n);document.documentElement.lang=hi;document.title=Be(document.title);_c(re("hud"));_c(re("panel"));_c(re("startup"));if(!hi.startsWith("zh")){for(const n of on){const e=Kt.findIndex(([t])=>t===n.id);n.info=Pf[n.id]||Kt[e][1]}for(const n of ji)n.info=Pf[n.id]||Kt.find(e=>e[2]===n.id)[1]}const Ce=new d_,$m=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),Hn=fM($m),ci=new wm({logarithmicDepthBuffer:!0,antialias:Hn.msaa,powerPreference:"high-performance",alpha:!1});document.body.prepend(ci.domElement);Hn.reflections&&(Hn.environment=T_(ci));const ho=ci.domElement,Dn=new Hh,xt=new Vn(60,1,.036,6e3);xt.rotation.order="YXZ";xt.userData.suit=!0;let xl=Math.min(devicePixelRatio,$m?1:1.6);function Gc(){ci.xr.isPresenting||(ci.setPixelRatio(xl),ci.setSize(innerWidth,innerHeight),xt.aspect=innerWidth/innerHeight,xt.fov=xt.aspect<1?82:60,xt.updateProjectionMatrix())}Gc();window.addEventListener("resize",Gc);const Hr=new Et;Dn.add(Hr);const yl=X_(Hr,xt,Hn,Dn);Dn.background=Hr.background;let Xe=null,Qt=null,gh=-1;const pM=c_(Dn);let zr=!0,Nr=null,Wc=!1,Gi,gc=!1,pt=he.station,Sn=0;const mM={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},Xc=n=>mM[n.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][n.section],Oi=new Set;function fo(){Oi.clear(),Nr=null,Wc=!1}window.addEventListener("blur",fo);document.addEventListener("visibilitychange",fo);function cs(n){const e=re("power");e.value=String(n),e.style.setProperty("--level",(3+Number(e.value))/7*100+"%"),Ce.throttle=10**e.value,Ce.locate(),re("factor").textContent="×"+Number(Ce.throttle.toPrecision(2))}re("less").onclick=()=>cs(Number(re("power").value)-.5);re("more").onclick=()=>cs(Number(re("power").value)+.5);re("power").oninput=n=>cs(n.target.value);ho.onwheel=n=>cs(Number(re("power").value)-Math.sign(n.deltaY)*.18);ho.onpointerdown=n=>{if(!re("panel").hidden){Ti();return}Nr=[n.clientX,n.clientY],ho.setPointerCapture(n.pointerId)};ho.onpointermove=n=>{Nr&&(Rn=null,xt.rotation.y-=(n.clientX-Nr[0])*.004,xt.rotation.x=we.clamp(xt.rotation.x-(n.clientY-Nr[1])*.004,-1.57079,1.57079),Nr=[n.clientX,n.clientY])};ho.onlostpointercapture=()=>Nr=null;re("fly").onpointerdown=n=>{Wc=!0,n.currentTarget.setPointerCapture(n.pointerId)};re("fly").onlostpointercapture=()=>Wc=!1;window.onkeydown=n=>{if(n.code==="Escape"){Ti(),ui();return}n.target.id==="orbitRate"||n.repeat||(n.code==="KeyR"&&re("panel").hidden&&o0(),n.code==="KeyM"&&(re("panel").hidden?Ma():Ti()),n.code==="KeyH"&&(re("hud").hidden=!re("hud").hidden),n.code==="KeyF"&&(gc=!gc,h0()),n.code==="KeyV"&&e0(),n.code==="KeyP"&&r0(),n.code==="Space"&&(ui(),n.preventDefault()),n.code==="Home"&&Qn(he.station),re("panel").hidden&&Oi.add(n.code))};window.onkeyup=n=>Oi.delete(n.code);const hf=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+n+"</svg>",ff={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',photo:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function ws(n,e,t,i=!1){const r=document.createElement("button");r.id=n,r.title=Be(e),r.setAttribute("aria-label",Be(e)),r.innerHTML=hf(ff[n]),r.onclick=t,r.classList.toggle("active",i),re("tools").append(r)}const Qm=n=>Be("画质")+" · "+(n==="auto"?Be("自动")+" ("+Be(xs[Hn.auto].label)+")":Be(xs[n].label));function gM(){const n=Hn.mode=jo[(jo.indexOf(Hn.mode)+1)%jo.length];Km(n);const e=Hn.tier=n==="auto"?Hn.auto:n,{scale:t,foveation:i,loops:r}=xs[e];Object.assign(Hn,{scale:t,foveation:i,loops:r.slice()}),fe.setFoveation(i)}function e0(){xt.userData.suit=!xt.userData.suit,re("suit").classList.toggle("active",xt.userData.suit)}function t0(){zr=!zr,re("labels").classList.toggle("active",zr)}ws("labels","天体标注",t0,!0);ws("suit","切换第一 / 第三人称 (V)",e0,!0);ws("photo","拍照 (P)",r0);ws("sound","背景音乐与音效",n0,!0);ws("settings","飞行设置",()=>{_r(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`);const n=document.createElement("select");n.id="languages",n.setAttribute("aria-label","Language");for(const[r,s]of["简体中文","繁體中文","English","Español","Français","Deutsch","日本語","한국어"].entries())n.add(new Option(s,xc[r]));n.value=hi,n.onchange=()=>{try{localStorage.setItem("picopako.language",n.value)}catch{}const r=new URL(location.href);r.searchParams.set("lang",n.value),location.replace(r)},re("content").prepend(n);const e=document.createElement("select");e.id="quality",e.setAttribute("aria-label",Be("画质"));for(const r of jo)e.add(new Option(Qm(r),r));e.value=Hn.mode,e.onchange=()=>{Km(e.value);const r=new URL(location.href);r.searchParams.delete("quality"),location.replace(r)},n.after(e);const t=re("orbitRate");function i(){t.value=Bn.fraction,t.style.setProperty("--level",t.value*100+"%"),re("rateValue").value=(bn.rate?"":Be("暂停")+" · ")+Bn.label,t.setAttribute("aria-valuetext",re("rateValue").value),re("freeze").textContent=Be(bn.rate?"暂停运转":"继续运转")}t.oninput=()=>{Bn.set(+t.value),i()},re("freeze").onclick=()=>{Bn.pause(),i()},re("normalRate").onclick=()=>{Bn.set(.5),i()},re("slower").onclick=()=>{Bn.nudge(-1),i()},re("faster").onclick=()=>{Bn.nudge(1),i()},i(),re("body").onclick=()=>{xt.userData.hideBody=!xt.userData.hideBody,Ti()}});ws("help","操作指南",SM);ws("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Or("当前浏览器不支持全屏")));re("atlas").innerHTML=hf(ff.map)+Be("星图导航");re("atlas").onclick=Ma;re("here").onclick=()=>Xe?_r("<small>"+Xe.site.coords+"</small><h2>"+Xe.site.name+"</h2><p>"+Xe.site.info+"</p>"+df(da(pt))):mf(pt);re("stop").onclick=ui;re("close").onclick=Ti;let Ln,as=!0;function qc(){!as||!window.AudioContext||(Ln||(Ln=By()),Ln.enable(!0))}function n0(){as=!as,as?qc():Ln?.enable(!1),re("sound").classList.toggle("active",as)}window.addEventListener("pointerdown",n=>{n.target.closest("#sound")||qc()},{capture:!0,once:!0});window.addEventListener("keydown",qc,{once:!0});document.addEventListener("visibilitychange",()=>Ln?.enable(!document.hidden&&as));document.addEventListener("click",n=>{n.target.closest("button")&&Ln?.cue("click")});function _r(n){fo(),re("panel").hidden=!1,re("content").innerHTML=n,_c(re("content")),re("panel").scrollTop=0;for(const e of document.querySelectorAll("[data-stop]"))e.onclick=()=>ys(e.dataset.stop)}function Ti(){re("panel").hidden=!0}function ys(n){if(n==="record")return Qn(he.voyager,!0);if(n==="landing")return xM();if(n==="rise"&&Xe?.site.id==="ce3"){Ti(),ui(),vf();return}if(n==="reset"){Ti(),Xe.reset(),xt.rotation.set(0,0,0),fe.roomYaw=fe.turn=fe.pitch=0;return}const[,e,t]=Si[n];Qn(he[e],t?n:!1)}function df(n){return'<div class="quick">'+n.map(e=>'<button data-stop="'+e+'">'+Si[e][0]+"</button>").join("")+"</div>"}let Vi=Vc(14,36);const Xu=new Image;function vM(){return Xu.src||(Xu.src="./maps/2k_moon.jpg"),{image:Xu,point:Vi,sites:ji}}function i0(){Vi=Vc(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function xM(){_r('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+ji.map((t,i)=>'<button data-pin="'+i+'" aria-label="'+t.name+'" style="left:'+(50+t.lon/3.6)+"%;top:"+(50-t.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(Xe?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+ji.map((t,i)=>'<button class="mission" data-site="'+t.id+'"><b>'+t.name+"</b>　"+t.kind+"<small>"+(Xe?af(Xe.location,t).text:t.year+"　 ·　 "+t.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=Ma;const n=document.querySelector(".lunarMap");function e(){n.style.setProperty("--u",50+Vi.lon/3.6+"%"),n.style.setProperty("--v",50-Vi.lat/1.8+"%"),re("coordinates").textContent=Be("选址　"+Vi.coords)}e(),n.onclick=t=>{if(t.target!==n)return;const i=n.getBoundingClientRect();Vi=Vc(90-180*(t.clientY-i.top)/i.height,360*(t.clientX-i.left)/i.width-180),e()},re("randomPoint").onclick=()=>{i0(),e()},re("choosePoint").onclick=()=>Yo(Vi),ji.forEach((t,i)=>{document.querySelector('[data-pin="'+i+'"]').onclick=()=>Yo(t),document.querySelector('[data-site="'+t.id+'"]').onclick=()=>Yo(t)})}function Yo(n){Qn(he.moon,n.custom?n:n.id)}let oi=null,qu=!1;const Yn=new Mt(new Tt(460,32,20),new At({color:66317,transparent:!0,side:en,depthWrite:!1}));Yn.renderOrder=92;function yM(n,e,t){const i=new Et;Dn.add(i,Yn);const r=n?Jy(i,ci,n,Hn):ky(i,e),s=e==="pale"?140:680,o=Hr.children.filter(y=>y.isLight).map(y=>[y,y.intensity]);function a(y){const S=new Map;return y.traverse(d=>{d.isGroup&&(d.renderOrder=100),d.material&&!S.has(d.material)&&(S.set(d.material,{transparent:d.material.transparent,opacity:d.material.opacity}),d.material.transparent=!0)}),S}const l=n&&a(i);if(!n)for(const y of i.children)y.renderOrder=100;let c,u;t&&(c=new Et,c.add(t.group,t.sky),Dn.add(c),u=a(c));function h(){t&&(t.dispose(),c.removeFromParent(),t=u=c=null,ci.shadowMap.enabled=!0)}function g(y){if(n){const d=t?1-we.smootherstep(y,.13,.35):0;if(t){const E=we.smoothstep(y,0,.41);c.position.set(0,-44*E,-82*E);for(const[T,C]of u)T.opacity=C.opacity*d;d||h()}const p=we.smootherstep(y,.47,.74);i.visible=p>0;const x=1-we.smoothstep(y,.42,1),v=-44*x**2,m=-110*x**2,M=Ce.route;if(M?.landing){const E=M.duration*(y-M.landing.last);if(E>0){const T=Math.hypot(v-i.position.y,m-i.position.z)/E/1e3;Ce.speed=we.lerp(Ce.speed,T,p)}M.landing.last=y,M.landing.altitude=r.altitude-v}i.position.set(0,v,m);for(const[E,T]of o)E.intensity=T*(1-p-d);for(const[E,T]of l)E.opacity=T.opacity*p;Yn.material.opacity=d+we.smoothstep(y,.53,.74),Yn.visible=p+d>0,Yn.scale.setScalar(11),Yn.material.depthFunc=Ko,Yn.material.depthWrite=!0;return}const S=we.smoothstep(y,.37,1);i.visible=S>0,i.position.z=-s*(1-S)**2,Yn.material.opacity=we.smoothstep(y,.43,.82),r.update(0),e==="pale"&&(re("aim").hidden=!0)}function f(y){if(h(),n){Yn.visible=!0,Yn.scale.setScalar(1),Yn.material.depthFunc=kr,Yn.material.depthWrite=!1;for(const[S,d]of l)S.transparent=d.transparent,S.opacity=d.opacity;i.traverse(S=>{S.isGroup&&(S.renderOrder=0)})}for(const[S,d]of o)S.intensity=d;return y?r.dispose():Dn.add(...i.children.slice()),Dn.remove(i,Yn),oi=null,re("aim").hidden=!1,r}return g(0),{approach:g,finish:f,site:n}}function pf(n=!1){oi?.finish(!0),!(!Xe&&!Qt)&&(Qt?.dispose(),Qt=null,gh=-1,re("aim").hidden=!1,n||Xe?.dispose(),Xe=null,Hr.visible=!0,Dn.background=Hr.background,mo="")}const Qs=new Set;try{for(const n of JSON.parse(localStorage.getItem("starflight.visited"))||[])he[n]&&Qs.add(n)}catch{}function _M(n){if(!Qs.has(n.id)){Qs.add(n.id);try{localStorage.setItem("starflight.visited",JSON.stringify([...Qs]))}catch{}}}function r0(){fe.active||(ci.render(Dn,xt),ho.toBlob(n=>{if(!n)return Or("照片保存失败");const e=document.createElement("a");e.href=URL.createObjectURL(n),e.download="starflight-"+(Xe?.site.id||pt.id)+".png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e4),Or("照片已保存")},"image/png"))}function Ma(){let n='<small>STAR ATLAS</small><h2>星图导航</h2><p id="explored">'+Be("已到访")+" "+Qs.size+" / "+on.length+'</p><input id="search" type="search" autocomplete="off" aria-label="'+Be("搜索地点")+'" placeholder="'+Be("搜索地点")+'"><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+df(["landing","cabin","system","earthMoon","rings","lab","arm","blueRing","dustLane","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[t,i]of hc.entries()){n+="<h3>"+i+"</h3>";for(const r of on.filter(s=>s.section===t))n+='<button class="row" data-id="'+r.id+'"><i class="orb" style="--dot:'+Xc(r)+'"></i>'+r.name+(Qs.has(r.id)?'<em class="seen" title="'+Be("已到访")+'">✓</em>':"")+"<span>"+Kn(r.d)+"</span> ›</button>"}_r(n),re("guidebook").onclick=s0;const e=[...document.querySelectorAll(".row")];re("search").oninput=t=>{const i=t.target.value.trim().toLowerCase();for(const r of e){const s=he[r.dataset.id];r.hidden=!!i&&![s.name,Be(s.name),Be(s.kind),s.id].some(o=>o.toLowerCase().includes(i))}for(const r of re("content").querySelectorAll(".quick,#guidebook"))r.hidden=!!i;for(const r of re("content").querySelectorAll("h3")){let s=r.nextElementSibling;for(;s?.classList.contains("row")&&s.hidden;)s=s.nextElementSibling;r.hidden=!s?.classList.contains("row")}},re("search").onkeydown=t=>{t.key==="Enter"&&e.find(i=>!i.hidden)?.click(),t.key!=="Escape"&&t.stopPropagation()};for(const t of document.querySelectorAll(".row"))t.onclick=()=>mf(he[t.dataset.id])}function MM(n){const e=a_(n.id);return e.length?'<dl class="facts">'+e.map(([t,i])=>"<div><dt>"+t+"</dt><dd>"+i+"</dd></div>").join("")+"</dl>":""}function mf(n){_r('<button class="back">‹ 星图导航</button><small>'+n.kind+"</small><h2>"+n.name+"</h2><p>"+n.info+"</p>"+MM(n)+df(da(n))+"<h3>距目标中心</h3>"+Kn(n.d)+($s(n)?"<h3>参考半径</h3>"+Kn(n.r):"")+'<button id="go" class="primary">'+hf(ff.map)+"飞往"+n.name+'</button><button id="look" class="secondary">对准目标</button>');const e=document.createElement("div");e.id="portrait",document.querySelector(".back").after(e),Ym(n.id,t=>e.replaceChildren(t)),document.querySelector(".back").onclick=Ma,re("go").onclick=()=>Qn(n),re("look").onclick=()=>{ui(),pf(),Ti(),Gi=n,xt.lookAt(n.delta),zr=!0,re("labels").classList.add("active")}}function SM(){if(!hi.startsWith("zh")){_r('<small>STARFLIGHT</small><h2>操作指南</h2><h3>自动漫游</h3><p>R · 继续漫游　 M · 星图导航　 V · 切换视角　 P · 拍照　 F · FPS</p><h3>自由飞行</h3><p>W A S D · 飞行　 Q E · 升降　 Shift · 加速　 Space · 中止航行</p><h3>手柄</h3><p>按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达</p><h3>手势</h3><p>右捏拖动转向 · 左捏金色标注直达 · 翻掌或注视徽记一秒开导航</p><button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank">查看影像与软件来源</a></p>'),re("home").onclick=()=>Qn(he.station);return}_r(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发。中断后按 R、点击「继续漫游」可续游。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率，P 保存当前画面。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>抬右手沿食指方向飞行，双手抬起加速，放下右手悬停。空手漫游时通过控制面确认退出。右手握拳拖动转向，左手捏合选取标注，金色箭头可直接飞往。悬停后在胸前翻掌朝上一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标或直达金色标注。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),re("home").onclick=()=>Qn(he.station)}let qd;function Or(n){re("message").textContent=Be(n),re("message").hidden=!1,clearTimeout(qd),qd=setTimeout(()=>re("message").hidden=!0,4e3)}let lt=-1,vh=-1,$n=!1,ai=0,pn=0,Qr=0,Ai=!1,fa=0;const ul=Math.ceil(Kt.length/5);try{const n=localStorage.getItem("starflight.route8");pn=Number(n)||0,Ai=n!=null&&!!Kt[pn]}catch{}(!Number.isInteger(pn)||!Kt[pn])&&(pn=0);function bM(n){pn=n;try{localStorage.setItem("starflight.route8",String(n))}catch{}}function bi(n){Ti(),lt=n-1,jc()}function s0(){_r("<small>STARFLIGHT   /   "+Kt.length+' STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+(pn+1)+" 站 · "+vs[pn][0]+"</button>"+vs.map(([n],e)=>'<button class="row" data-leg="'+e+'">'+String(e+1).padStart(2,"0")+"　"+n+"<span>›</span></button>").join("")),re("resumeTour").onclick=()=>bi(pn);for(const n of document.querySelectorAll("[data-leg]"))n.onclick=()=>bi(+n.dataset.leg)}function gf(){re("tour").textContent=Be(Ai?"继续漫游 · "+(pn+1):"自动漫游")}function jd(){return Ai&&!dn.lengthSq()&&fe.source==="controller"&&Sn<fa&&!Ce.route}function o0(){if(lt>=0){po();return}if(Ai){bi(pn);return}pt===he.station&&!Ce.cabin&&!Ce.route&&ys("cabin")}gf();function a0(n=!1){fa=0,Rn=null,lt>=0&&(Ai=!0,Xe&&(Xe.guided=0,Xe.rise=null),n&&(Yc=Sn+9)),gf(),lt=-1,$n=!1,ai=0,re("journey").hidden=!0,re("tour").hidden=!1}function po(){$n=!$n,re("pause").textContent=Be($n?"继续":"暂停")}let Rn=null;function l0(n,e){const t=fe.active?fe.turn:xt.rotation.y,i=zo(n-t);Rn=Math.abs(i)>.01?{t:0,duration:e,last:0,delta:i}:null}function vf(){Xe.guided=0,Xe.rise=0,Xe.earthrise(0),l0(0,1.8)}function jc(){if(lt+1===Kt.length){ui(!0),Ai=!1,pn=0,fa=0,gf(),Qt?.mode==="horizon"&&(yf=Sn+5);try{localStorage.removeItem("starflight.route8")}catch{}return}$n&&po();const[n,e,t]=Kt[++lt];bM(lt),Ai=!1,fa=0;const i=he[n];re("journey").hidden=!1,re("tour").hidden=!0,re("stage").textContent=lt+1+" / "+Kt.length+"　"+vs[lt][0],re("caption").textContent=vs[lt][1],re("skip").textContent=Be(lt===Kt.length-1?"完成":"下一站"),re("pause").textContent=Be("暂停"),ai=0,vh=-1,t==="rise"&&Xe?.site.id==="ce3"&&!Ce.route?(re("caption").textContent=e,vf(),ai=Kt[lt][3],re("special").replaceChildren(),mo=""):lt===0&&pt===i&&i.d<.08&&!Ce.route&&!Ce.cabin?(re("special").replaceChildren(),mo="",Gi=i,ai=Kt[0][3],re("caption").textContent=e):Qn(i,t,!0)}re("tour").onclick=()=>bi(Ai?pn:0);re("prev").onclick=()=>bi(Math.max(0,lt-1));re("legs").onclick=s0;re("pause").onclick=po;re("leaveTour").onclick=()=>ui(!0);re("skip").onclick=jc;function ui(n=!1){oi?.finish(!0),a0(n),Ce.route=null,Ce.stopMotion(),re("path").hidden=!0}const zo=n=>Math.atan2(Math.sin(n),Math.cos(n)),ju=n=>Math.atan2(-n.x,-n.z),Yu=n=>Math.atan2(n.y,Math.hypot(n.x,n.z));function wM(n){const e=n.end.clone().normalize().negate(),t=n.dock||!n.target.d?e:n.target.delta,i=fe.active?fe.roomYaw:0,r=fe.active?zo(ju(fe.roomLook)-i):0,s=fe.active?Yu(fe.roomLook):0,o=xt.rotation.y+(fe.active?fe.turn:0),a=fe.active?fe.pitch:xt.rotation.x,l=ju(t),c=Yu(t),u=ju(e),h=Yu(e),g=zo(u-o-r),f=h-s-a,y=zo(l-o-r-g*.5);n.turn={yaw:o,pitch:a,room:i,recenter:r,tilt:s,dy:g,dp:f,start:l,lift:c,bend:y,sweep:zo(u-l),rise:h-c},n.dock||(n.sight=t.clone().normalize()),n.duration=Math.max(n.duration,3.3+Math.abs(g)*1.37),fe.active&&(xt.rotation.y=o,fe.turn=0)}function EM(n){const e=n.turn,t=we.smootherstep(n.p,0,.46),i=e.start+e.sweep*t,r=e.lift+e.rise*t;n.sight?.set(-Math.sin(i)*Math.cos(r),Math.sin(r),-Math.cos(i)*Math.cos(r));const s=.38*t*(1-t),o=e.yaw+(e.dy+e.recenter)*t+s*e.bend;let a=e.pitch+(e.dp+(n.target===he.tris?.123:0))*t+s*(e.lift-e.pitch-e.tilt);if(n.landing){const l=we.smoothstep(n.p,.34,.64),c=we.smoothstep(n.p,.64,1);a+=l*we.lerp(-.26,n.landing.pitch,c)}xt.rotation.set(fe.active?0:a,o,0),fe.active&&(fe.roomYaw=e.room+e.recenter*t,fe.pitch+=a-(e.lastPitch??e.pitch),e.lastPitch=a)}function Qn(n,e=!1,t=!1){t||a0(),n===he.voyager&&Cm();const i=e?.custom?e:ji.find(u=>u.id===(e==="rise"?"ce3":e)),r=i&&Xe;pf(!!r),Ti(),fo(),Gi=n,Ln?.cue("launch");const s=Ce.cabin&&e!=="cabin",o=e==="cabin"&&(n.d>=.15||Ce.stationLocal.z<.00902&&!Ce.cabin),a=s||o?[n,e,t]:null;a&&(n=he.station,e=s?"undock":!1),Ce.goto(n,e),Mh=Sn+1.5;const l=Ce.route;l.next=a,l.guided=t,Ce.stopMotion(),wM(l);const c=a?null:i;(c||e==="pale"||n===he.horizon)&&(oi=yM(c,e==="pale"?"pale":"horizon",r),l.duration=Math.max(c?8.4:5.8,l.duration),c&&(l.landing={pitch:e==="rise"?.08:c.custom?-.31:c.china?-.063:.045,start:r?.9:Math.min(.99,n.r/n.d),last:0,transfer:r?af(r.location,c).km:0})),yl.prepare(n,e,Ce.route),c&&(n.obj.userData.focus=[.5+c.lon/360,.5+c.lat/180]),re("path").hidden=t,re("target").textContent=Be("飞往 "+(c?.name||n.name)),re("special").replaceChildren(),mo=""}function xh(n){if(n.id==="tri"){const e=n.obj.userData;e.start=e.start==null?Sn:null,e.start!=null&&(Ln?.cue("unfold"),fe.pulse(.35,140)),Or(e.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(n.id==="voyager"){if(fe.active){Qn(n,!0);return}_r('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),re("zoom").onclick=()=>Qn(n,!0),re("ping").onclick=()=>u0(re("answer"))}}let c0="";function u0(n){const e=i=>{c0=i,n?n.textContent=Be(i):Or(i)};e("上行信号已发送 · 等待模拟回波…");const t=Kn(he.voyager.d);he.voyager.obj?.userData.ping?.(Sn),fe.pulse(.22,35),Ln?.cue("ping"),setTimeout(()=>{e("收到模拟遥测 · 日心速度 17 km/s · 相距 "+t),fe.pulse(.18,28)},1450)}let yh="",mo="";function h0(){const n=pt,e=Xe?.site;if(Ce.route?.landing&&Ce.route.p>=.65?(re("region").textContent=Be(he.moon.name),re("place").textContent=Be(oi.site.name),re("meta").textContent=Be("高度 "+Ce.route.landing.altitude.toFixed(1)+" m")):e?(re("region").textContent=Be(e.custom?"月球  /  自由探索":e.year+"  /  "+e.kind+" · 任务重建"),re("place").textContent=Be(e.name),re("meta").textContent=Be(e.coords+" · 高度 "+Xe.altitude.toFixed(1)+" m"+(gc?" · "+yh:""))):(re("region").textContent=Be(hc[n.section]+"  /  "+n.kind),re("place").textContent=Be(Ce.cabin?"天和核心舱":n.name),re("meta").textContent=Be((n.id==="station"?"轨道高度 "+Kn(he.earth.d-he.earth.r):$s(n)?"距表面 "+Kn(Math.max(0,n.d-n.r)):"距中心 "+Kn(n.d))+(gc?" · "+yh:""))),!Ce.route){const i=lt<0&&!Ce.speed?e?.id||(Ce.cabin?"home":n.id):"";if(mo!==i){if(mo=i,re("special").replaceChildren(),i)for(const r of da(n)){const s=document.createElement("button");s.textContent=Be(e&&r==="landing"?"月面路标":Si[r][0]),s.onclick=()=>ys(r),re("special").append(s)}if(i==="voyager"||i==="tri"){const r=document.createElement("button");if(r.textContent=Be(i==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信"),r.onclick=()=>xh(n),re("special").append(r),i==="tri"){const s=document.createElement("button");s.textContent=Be("从轨道看"),s.onclick=()=>ys("outside"),re("special").append(s)}}}}}let un="main",xf=0,_h=!1,zi=null,Zu=0,es=0;const Ni=n=>()=>{un=n},Yd=n=>()=>{xf=on.indexOf(n),un="info"},cn=n=>()=>{_h=!0,n()},_n=n=>n==="landing"?["月面着陆",Ni("landing")]:[Si[n][0],cn(()=>ys(n))],da=n=>({station:[Ce.cabin?"home":"cabin"],voyager:["pale"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:Xe?["landing","reset","orbit",...Xe.site.id==="ce3"?["rise"]:[]]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["suns","lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"],m31:["blueRing","m31View"],opo0328a:["dustLane","hatView"]})[n.id]||[];let Zo=!1,sn=-1,hr=0,yf=0,Yc=0;function Zd(n){Zo=!1,n?lt<0?bi(0):$n&&po():(ui(),sn=0,hr=0)}const f0=.24;function TM(n){if(sn<0||sn>=2||fe.menu)return;hr=fe.thrust>0&&(fe.source!=="controller"||!fe.stickFlight)&&(!sn||fe.grip)?hr+n:Math.max(0,hr-n),hr>=f0&&(sn++,hr=0,Ln?.cue("arrive"))}const _f="这里可以循环飞行。要离开，请从星图选择目的地。";function d0(){if(sn<0)return Qt?.mode==="horizon"&&Sn<yf?{title:pt.name,hint:_f}:lt<0&&Sn<Yc&&!fe.menu?{title:"自由飞行",hint:fe.source==="controller"?"左摇杆或按住扳机飞行，右摇杆转向，按 A / X 打开控制面。":"伸直右手食指指向飞行，右手握拳拖动转向，胸前翻掌一秒打开控制面。"}:null;const e=fe.source==="controller"?["指向前方，按住扳机飞行。松开悬停。","按住扳机飞行，同时握住侧键加速。","松开扳机，按 A 或 X 打开控制面板。"]:["伸直右手食指，指哪飞哪。向下指可下降，收起食指悬停。","右手保持指向，同时抬起左手加速。","先悬停，再在胸前摊开手掌，掌心向上保持一秒打开面板。"];return{title:"飞行教学  "+(sn+1)+" / 3",hint:e[sn],progress:sn<2?hr/f0:null}}function AM(){const n=on[xf],e=f=>Array.from({length:9},(y,S)=>f[S]||["",()=>{}]),t=["主菜单",Ni("main")],i=["星图导航",Ni("groups")],r=["操作帮助",Ni("help")],s=["飞行设置",Ni("settings")],o=Xe?_n("orbit"):["本站介绍",Yd(pt)],a=pt.id==="tri"?[["展开 / 收回",cn(()=>xh(pt))],_n("outside")]:pt.id==="voyager"?[["近看唱片",cn(()=>xh(pt))],["模拟通信",()=>u0()],_n("pale")]:da(pt).map(_n),l=fe.source==="controller",c=l?"按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达":"右手握拳拖动转向 · 左捏金色标注直达 · 胸前翻掌一秒开导航",u=(f,y,S,d=!1)=>{const p=d?n:Xe?.site||pt;return{title:f,hint:y,actions:e(S),article:d,object:p,color:Xc(p.coords?he.moon:p),portrait:Ym(p.coords?"moon":p.id),range:p.coords||Kn(p.d)}};if(Zo)return{title:"选择飞行模式",choice:["跟随讲解游览 32 站","先练习飞行，再自由探索"],actions:e([["自动漫游",cn(()=>Zd(!0))],["自由活动",cn(()=>Zd(!1))]])};if(un==="practice"||un==="graduated"){const f=un==="graduated",y=()=>{sn=-1,hr=0};return u(f?"教学完成":"飞行教学",f?"从星图选择目的地，点「飞往目标」即可出发。":d0().hint,[[f?"开始探索":"继续练习",cn(()=>{f&&y()})],f?["星图导航",()=>{y(),un="groups"}]:["跳过教学",cn(y)],["重新练习",cn(()=>{sn=0,hr=0})]])}const h=["自动漫游",()=>{Qr=Math.floor(pn/5),un="journey"}],g=Ai?["继续漫游 · "+(pn+1),cn(()=>bi(pn))]:h;if(un==="journey"){const f=Qr*5,S=vs.slice(f,f+5).map(([d],p)=>[f+p+1+" · "+d,cn(()=>bi(f+p))]);for(;S.length<5;)S.push(["",()=>{}]);return u("星际漫游  /  行程目录   "+(Qr+1)+" / "+ul,"任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。",[[Ai||pn?"继续第 "+(pn+1)+" 站":"从天宫出发",cn(()=>bi(pn))],...S,["上一页",()=>Qr=(Qr+ul-1)%ul],t,["下一页",()=>Qr=(Qr+1)%ul]])}if(un==="chart"){const f=vM();return{...u("自由选址  /  "+Vi.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{Vi=Vc(90-fe.mapY*180,fe.mapX*360-180)}],null,null,null,null,null,["在此着陆",cn(()=>Yo(Vi))],["随机选址",i0],["月面路标",Ni("landing")]]),chart:f}}if(un==="landing")return u(Xe?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...ji.map(f=>[f.name+(Xe?`
`+af(Xe.location,f).text:""),cn(()=>Yo(f))]),["自由选址",Ni("chart")]]);if(un==="groups")return u("星图导航   /   "+on.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...hc.map((f,y)=>[f,()=>{Zu=y,es=0,un="catalog"}]),_n("system"),_n("galaxy"),_n("core"),t]);if(un==="catalog"){const f=on.filter(y=>y.section===Zu);return u(hc[Zu]+"  /  "+(1+es/6)+" · "+Math.ceil(f.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...e(f.slice(es,es+6).map(y=>[y.name,Yd(y)])).slice(0,6),i,f.length>6?[es?"上一页":"下一页",()=>{es=es?0:6}]:r,t])}return un==="info"?u(n.name+"  /  "+n.kind+"  ·  "+Kn(n.d),n.info,[["飞往目标",cn(()=>Qn(n))],i,t,...n===pt?a:da(n).map(_n)],!0):un==="settings"?{...u("自转与公转   "+(bn.rate?"":"暂停 · ")+Bn.label,"按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。",[["−",()=>Bn.nudge(-1)],["滑杆",()=>Bn.set(fe.fraction)],["+",()=>Bn.nudge(1)],[bn.rate?"暂停运转":"继续运转",()=>Bn.pause()],["恢复 1×",()=>Bn.set(.5)],t,["推力 ÷ 10",()=>cs(Number(re("power").value)-1)],["背包 ×"+Number(Ce.throttle.toPrecision(2))+`
重置为 1×`,()=>cs(0)],["推力 × 10",()=>cs(Number(re("power").value)+1)]]),slider:Bn.fraction}:un==="help"?u("操作帮助  /  "+(l?"手柄":"手势"),c+"。从星图选地点看介绍，抵达后再开面板进入近景。",[i,h,s,[xt.userData.hideBody?"显示身体":"隐藏身体",()=>xt.userData.hideBody=!xt.userData.hideBody],[zr?"关闭标注":"开启标注",t0],t,[as?"关闭声音":"开启声音",n0],_n("rings"),[Qm(Hn.mode).replace(" · ",`
`),gM]]):Qt?.mode==="horizon"?u(pt.name,_f,[i,h,s,o,r,lt>=0?[$n?"继续":"暂停",cn(po)]:[xt.userData.hideBody?"显示身体":"隐藏身体",()=>xt.userData.hideBody=!xt.userData.hideBody]]):un==="leave"&&lt>=0?u("自由飞行","确认退出漫游？",[["继续漫游",Ni("main")],null,null,null,null,null,["自由飞行",cn(()=>ui(!0))]]):lt>=0?u("自动漫游  "+(lt+1)+" / "+Kt.length,Kt[lt][1],[[$n?"继续":"暂停",cn(po)],[lt===Kt.length-1?"完成":"下一站",cn(jc)],["自由飞行",l?cn(()=>ui(!0)):Ni("leave")],["行程目录",h[1]],["重游本站",cn(()=>bi(lt))],s,i,o,r]):Xe?u("月面漫游  /  "+Xe.site.kind+" · "+(Xe.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+c,[i,["月面路标",Ni("landing")],_n("orbit"),_n("reset"),r,s,g,h,Xe.site.id==="ce3"?_n("rise"):_n("system")]):u("星图导航  /  "+(Ce.cabin?"天和核心舱":pt.name),pt.id==="voyager"&&c0||c,[i,o,r,a[0]||_n("system"),a[1]||_n("galaxy"),pt.id==="milky"?_n("arm"):pt.id==="moon"?_n("earthMoon"):_n("landing"),Ce.route?["停止航行",cn(ui)]:g,s,[xt.userData.hideBody?"显示身体":"隐藏身体",()=>xt.userData.hideBody=!xt.userData.hideBody]])}const _l=Y_(),fe=aM(Ey,ci,Dn,xt,{aimLimit:Math.abs(km),entryParent:document.querySelector("header"),practising:()=>sn===0||sn===1,title:"星海漫游",atlas:!0,seal:!1,gloves:_l,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"抬右手指向飞行 · 左捏选取",actions:[["星图",Ma],["速度",()=>{}],["互动",()=>{}]],choosing:()=>Zo,guided:()=>sn===2||lt>=0&&Qt?.mode!=="horizon",page:AM,feedback:()=>Ln?.cue("click"),menuOpen:()=>{Yc=0,un=sn===2?"graduated":sn>=0?"practice":"main",sn===2&&(sn=-1)},dismiss:()=>{const n=_h;return _h=!1,n},enter:()=>{qc(),Ti(),fo(),Zo=!0,un="main",re("hud").hidden=!0},leave:()=>{Zo=!1,sn=-1,re("hud").hidden=!1,Gc()},release:fo,quality:Hn,watch:dM}),p0=[];for(let n=-12;n<=12;n++){const e=document.createElement("i");n%3===0&&(e.className="major"),re("ticks").append(e),p0.push(e)}for(const n of on){const e=document.createElement("button");e.style.setProperty("--dot",Xc(n)),e.innerHTML="<i></i>"+Be(n.name)+"<small></small>",e.onclick=()=>mf(n),e.hidden=!0,n.tag=e,re("markers").append(e)}function RM(n){const e=Vt(512,104,i=>{i.fillStyle="#05121ecc",i.beginPath(),i.roundRect(0,0,512,104,32),i.fill(),i.fillStyle=Xc(n),i.beginPath(),i.arc(47,52,12,0,Math.PI*2),i.fill(),i.fillStyle="white",i.font="600 57px system-ui",i.textBaseline="middle",i.fillText(Be(n.name),84,52,411)}),t=new Mt(new an(1,1),new At({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.scale.set(.68,.14,1),t.renderOrder=8e3,Dn.add(t),n.sprite=t}const CM=Z_(Dn,xt,ys);let vc;const Io=K(),jn=K(),ts=[],Jd=new On;function Kd(){const n=zi;ts.length=0,zi=null;let e=1/0,t=1/0;for(const s of on)s.wasShown=s.show,s.show=!1;const i=fe.active&&fe.source==="controller";if(!Qt&&!Xe&&i&&fe.trackingLabel&&!Ce.cabin){for(const s of on){if(!s.obj?.visible||s.id==="milky"&&he.sun.d<qt*18e3)continue;jn.subVectors(s.obj.position,fe.rayOrigin);const o=s.obj.scale.x*(s.id==="station"||s.id==="voyager"?s.r*1e3:1),a=jn.dot(fe.rayDirection),l=jn.lengthSq()-a*a;if(a<=0||l>o*o)continue;const c=a-Math.sqrt(o*o-l),u=c*s.d/s.obj.position.length();c>0&&u<t&&(zi=s,e=c,t=u)}zi&&(e=Math.min(3,e))}if(lt<0&&!Qt&&!Xe&&!i&&zr&&!Ce.cabin&&!Ce.speed&&!Ce.route&&he.voyager.d>.0025){const s=he.sun.d>qt*14e3,o=s?[Gi,pt,he.hole,...on]:[Gi,pt,he.moon,he.sun,he.earth,...on];Jd.copy(xt.quaternion).invert();for(const a of o)if(!(!a||a.show||!a.d||ts.length>=3)&&!(s&&a.id==="sun")&&!(a===pt&&a.d/a.r<1.45)&&!(pt===he.station&&a!==pt&&a.r/a.d<.04)&&!((pt.id==="tri"||pt.id==="voyager")&&a!==pt)&&!(a===pt&&pt.id==="tri")&&!(Math.abs(he.sun.delta.y)>14e5&&he.sun.d<8e7&&a!==he.sun)&&!(a!==pt&&a!==Gi&&(s&&a.section<4&&a.id!=="sun"||a.id==="milky"&&a.d<a.r*.7||a.d>qt*1e3&&pt.section<4&&!s||a.section===3&&a.id!=="voyager"&&he.sun.d<gl*60||a.section===2&&a.kind==="卫星"&&a.d>gl*.3||a.d>gl*6&&a.r/a.d<1e-6&&pt.section<3&&a.id!=="voyager"||a.id==="station"&&a.d>1e4))&&(jn.copy(a.delta).normalize(),!on.some(l=>l!==a&&$s(l)&&l.obj?.visible&&l.d<a.d&&l.delta.dot(jn)>l.d*Math.sqrt(Math.max(0,1-(l.angularRadius??l.r/l.d)**2)))))if(fe.active){if(a!==Gi&&a!==pt&&jn.dot(fe.rayDirection)<.98||(a===pt&&(jn.y+=.37),jn.normalize(),fe.menu||jn.dot(fe.look)<(a.wasShown?.28:.37))||ts.some(u=>u.dot(jn)>(a.wasShown?.976:.97)))continue;a.sprite||RM(a);const l=a.sprite;l.position.copy(jn).multiplyScalar(3).add(fe.head),l.lookAt(fe.head);const c=mh(l,fe.rayOrigin,fe.rayDirection,a===n?.009:0);fe.trackingLabel&&c<e&&(zi=a,e=c),a.show=!0,ts.push(jn.clone())}else{if(Io.copy(jn).applyQuaternion(Jd),Io.z>=0)continue;Io.applyMatrix4(xt.projectionMatrix);let l=innerWidth*(.5+Io.x*.5)+21,c=innerHeight*(.5-Io.y*.5)-48;(a===pt||a.d<a.r*5)&&(l+=Math.min(106,innerWidth*.095),c-=Math.min(innerHeight*.185,innerHeight*a.r/a.d*.45));const u=innerWidth<690?113:184;if(l<26||c<88||l>innerWidth-40||c>innerHeight-(innerWidth<690?219:165)||(l=Math.min(l,innerWidth-u),ts.some(f=>Math.abs(f.x-l)<202&&Math.abs(f.y-c)<55))||ts.length>=(innerWidth<690?3:6))continue;ts.push({x:l,y:c}),a.show=!0,a.tag.style.transform="translate("+l.toFixed(1)+"px,"+c.toFixed(1)+"px)";const h=a.tag.lastChild,g=Be(Kn(a.d));h.textContent!==g&&(h.textContent=g)}}zi&&fe.placeCursor(e);const r=zr&&lt<0&&!Qt&&!Xe&&!Ce.cabin&&!Ce.speed&&!Ce.route&&!fe.menu&&sn<0;vc=CM(r?pt:null,fe),vc&&(zi=null);for(const s of on)s.sprite&&(s.sprite.visible=fe.active&&s.show,s.sprite.material.color.setHex(s===zi?8781789:16777215)),fe.active||(s.tag.hidden=!s.show)}let Mh=0,Ju=0,$d=0,Qd=0,Ku=0,hl=0,$u=0;const dn=K(),PM=K(1,0,0);function m0(){const n=Ce.speed;re("speed").textContent=Be(Fm($n?0:n));const e=Gi||pt,{angle:t,behind:i,aligned:r}=zm(Ce.route?.sight||e.delta,xt.quaternion),s=re("pointer");s.hidden=!!oi||!!Qt||!!Xe||r||!zr,s.hidden||(s.style.left=50+30*Math.sin(t)+"%",s.style.top=49-24*Math.cos(t)+"%",s.firstElementChild.style.transform="rotate("+(t-Math.PI/2)+"rad)",s.lastElementChild.textContent=Be(e.name+(i?" · 身后":""))),re("state").textContent=Be(Xe?.descent?"着陆中":$n?"暂停":!Ce.route&&!n&&pt.id==="voyager"?"跟飞":Om(Ce));const o=(-xt.rotation.y*180/Math.PI%360+360)%360;if(re("bearing").textContent=String(Math.round(o)%360).padStart(3,"0")+"°",p0.forEach((l,c)=>l.style.left=50+(c-12-o%15/5)*5+"%"),Ce.route){const{p:l,duration:c,target:u}=Ce.route;document.querySelector("progress").value=l,re("eta").textContent=Be("剩余")+" "+Math.max(1,Math.ceil((1-l)*c))+" s · "+Be(Kn(u.d))}if(lt>=0){const l=Kt[lt][3]||7,c=!Ce.route&&ai>0?Math.max(0,Math.min(100,(1-ai/l)*100)):0;re("dwellBar").style.setProperty("--dwell",c.toFixed(1)+"%"),re("prev").disabled=lt<=0}const a=!fe.active&&(!!Nr||Ce.speed>0||!!dn.lengthSq())&&lt<0&&!Ce.route;re("aim").classList.toggle("idle",!a),h0()}function g0(n,e){if(fe.active&&!fe.begin(n,e))return;fe.active&&fe.governor?.sample(n-Ju,Sn<Mh);const t=Math.min(.05,Math.max(0,(n-Ju)/1e3));if(Ju=n,Sn+=t,hl++,n-Ku>=1200){const u=hl*1e3/(n-Ku);yh=Math.round(u)+" FPS",!fe.active&&u<49&&hl>10&&xl>.8&&!document.hidden?++$u>=2&&(xl=Math.max(.8,xl*.85),Gc(),$u=0):$u=0,Ku=n,hl=0}if(fe.active)fe.stickFlight?dn.set(fe.steer,0,-fe.thrust).applyQuaternion(fe.suitRotation):dn.copy(fe.rayDirection).multiplyScalar(fe.thrust),Kd(),lt>=0&&Qt?.mode!=="horizon"&&fe.source!=="controller"&&dn.setScalar(0),TM(t),sn>=0?(fe.pressed&&fe.source==="controller"&&fe.openMenu(),sn===2||fe.menu?dn.setScalar(0):dn.multiplyScalar(.16)):fe.quick&&(lt>=0||!Ai||jd())?(o0(),dn.setScalar(0)):fe.pressed&&vc?(dn.setScalar(0),ys(vc)):fe.pressed&&(zi||fe.source==="controller")&&(xf=on.indexOf(zi||pt),dn.setScalar(0),fe.openMenu(),un=Xe?"main":"info");else{const u=h=>Number(Oi.has("Key"+h));dn.set(u("D")-u("A"),0,u("S")-u("W")-Number(Wc)).applyQuaternion(xt.quaternion),dn.y+=u("E")-u("Q")}qu&&(dn.lengthSq()?dn.setScalar(0):qu=!1),dn.lengthSq()&&(Yc=0);const i=Qt?.mode==="horizon";if(dn.lengthSq()&&!i){if(Ce.route||lt>=0){const u=lt>=0&&fe.active&&fe.source==="controller";ui(),u&&(fa=Sn+6)}Qt&&pf()}const r=!fe.menu&&!$n&&re("panel").hidden&&(fe.active||!document.hidden),s=fe.active?fe.menu&&un==="settings":!re("panel").hidden&&!!re("orbitRate");if(!Xe&&!Qt&&(r||s&&!$n&&!Ce.route)&&Ce.tick(t),r&&lt>=0&&!Ce.route&&(ai-=t)<=0&&jc(),lt>=0&&!Ce.route&&vh!==lt&&ai>0&&ai<=Kt[lt][3]/2){vh=lt;const u=r_(lt);if(u&&(re("caption").textContent=u),Xe?.site.id==="ce3"&&Xe.rise==null){const h=-4.2-Xe.eye.x,g=22.8-Xe.eye.z;l0(Math.atan2(-h,-g),2.6)}}if(Ce.route&&r){const u=Ce.route,h=u.detail,g=Ce.cruise(t);if(u.landing?.transfer&&(Ce.speed=u.landing.transfer*6*u.p*(1-u.p)/u.duration),EM(u),oi?.approach(u.p),g&&u.next){Qn(...u.next),fe.active&&fe.draw();return}if(g){Ln?.cue("arrive"),Mh=Sn+1.5,pt=g,Gi=g,_M(g),lt>=0&&(re("caption").textContent=Kt[lt][1],ai=Kt[lt][3],g===he.tri&&(g.obj.userData.start=Sn,Ln?.cue("unfold"),fe.pulse(.35,140))),re("path").hidden=!0,(h==="pale"||g===he.horizon)&&(Qt=oi.finish(!1),re("aim").hidden=!0,Hr.visible=!1,Dn.background=new it(66317));const f=h?.custom?h:ji.find(y=>y.id===(h==="rise"?"ce3":h));f&&(Xe=oi.finish(!1),Hr.visible=!1,Dn.background=new it(66054),h==="rise"&&(Xe.descent=0,Xe.eye.set(2.86,1.64,8.65),vf()),!fe.active&&lt<0&&Or(f.custom?"自由着陆 · 选择月面路标前往历史任务现场":f.kind+" · "+f.year+" 年任务现场"))}}else if(Xe){const u=Xe.descent;if(r&&lt>=0&&Xe.rise==null&&(Xe.guided=(Xe.guided||0)+t),r&&Xe.rise!=null&&Xe.earthrise(Xe.rise+=t),dn.lengthSq()&&(Rn=null),r&&Rn){Rn.t=Math.min(Rn.duration,Rn.t+t);const h=we.smootherstep(Rn.t,0,Rn.duration),g=(h-Rn.last)*Rn.delta;Rn.last=h,fe.active?fe.turn+=g:xt.rotation.y+=g,Rn.t>=Rn.duration&&(Rn=null)}r&&Xe.update(t,dn,Ce.throttle*(fe.grip||Oi.has("ShiftLeft")||Oi.has("ShiftRight")?4:1),fe.active),u&&!Xe.descent&&Xe.altitude<1.7?(Ln?.cue("touchdown"),fe.pulse(.45,85)):Xe.stepped&&(Ln?.cue("step"),fe.pulse(.16,22)),Ce.speed=Xe.speed}else if(i){const u=fe.grip||Oi.has("ShiftLeft")||Oi.has("ShiftRight");Ce.speed=r?Qt.fly(dn,t,Ce.throttle*(u?4:1)):0}else r&&Ce.move(dn,t,fe.grip||Oi.has("ShiftLeft")||Oi.has("ShiftRight"))==="board"&&(qu=!0,Qn(he.station,"cabin"));if(Qt){const u=Qt.update(r?t:0);if(Qt.mode==="horizon"&&u!==gh){gh=u;const h=u<0?Kt.at(-1)[1]:tp(Kt.length+u,Oy[u]);lt>=0?re("caption").textContent=h:u<0&&!Qt.helpShown?(Qt.helpShown=!0,yf=Sn+5,fe.active||Or(_f)):u>=0&&!fe.active&&Or(h)}}!Xe&&!Qt&&!Ce.route&&Ce.speed>0&&pt.d>pt.r*5&&pt!==Ce.nearest&&(pt=Ce.nearest);const o=Number(r&&Ce.speed>0),a=!r||Ce.route?.dock?0:Ce.route?Math.sin(Ce.route.p*Math.PI)**2*(oi?1-we.smoothstep(Ce.route.p,.32,.67):1):o*(.26+.74*Math.min(1,Math.log1p(Ce.speed/ca)*.25));if(Ln?.update(a,we.smoothstep(he.hole.r/he.hole.d,.012,.22)),_l.group.visible=!xt.userData.hideBody&&!fe.menu,xt.userData.cabin=Ce.cabin,!Xe&&!Qt){yl.update(Sn,fe,_l.group,t,o,a,Ce.heading,Ce.speed,Ce.route);for(const u of on)yl.draw(u,Sn);if(oi?.site){const{p:u,landing:h}=Ce.route,g=he.moon.obj,f=we.lerp(h.start,.992,we.smootherstep(u,0,.72)),y=we.smootherstep(u,.27,.65)+(h.transfer?1-we.smootherstep(u,.21,.44):0);g.position.setLength(2700).applyAxisAngle(PM,-(Math.asin(f)+.08)*y),g.scale.setScalar(2700*f)}oi&&Ce.route?.detail==="pale"&&(he.voyager.obj.position.y-=10*we.smoothstep(Ce.route.p,.12,.74))}else yl.pose(fe,_l.group,o,t);!fe.active&&n-$d>45&&(Kd(),$d=n),!fe.active&&n-Qd>90&&(m0(),Qd=n);const l=jd()?"按下摇杆继续 · "+vs[pn][0]:"",c=lt>=0&&!Ce.route&&ai>0?Math.max(0,Math.min(1,1-ai/(Kt[lt][3]||7))):null;pM(Sn,fe,Ce,Gi||pt,lt,$n,re("caption").textContent,l,d0(),c),fe.active?fe.draw():ci.render(Dn,xt)}m0();g0(performance.now());re("startup").hidden=!0;re("hud").hidden=!1;ci.setAnimationLoop(g0);
