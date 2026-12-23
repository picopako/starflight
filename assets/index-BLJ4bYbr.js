(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const nm={万:"萬",畅:"暢",与:"與",东:"東",两:"兩",个:"個",为:"為",么:"麼",乐:"樂",习:"習",于:"於",云:"雲",亚:"亞",仅:"僅",从:"從",们:"們",众:"眾",会:"會",传:"傳",伤:"傷",体:"體",侧:"側",倾:"傾",储:"儲",关:"關",养:"養",内:"內",写:"寫",冯:"馮",冲:"衝",决:"決",冻:"凍",减:"減",几:"幾",击:"擊",刚:"剛",剧:"劇",务:"務",动:"動",势:"勢",区:"區",医:"醫",单:"單",卫:"衛",却:"卻",历:"歷",压:"壓",参:"參",双:"雙",发:"發",变:"變",号:"號",后:"後",吗:"嗎",听:"聽",启:"啓",员:"員",团:"團",园:"園",围:"圍",国:"國",图:"圖",圆:"圓",场:"場",块:"塊",墙:"牆",声:"聲",壳:"殼",处:"處",备:"備",复:"復",头:"頭",奥:"奧",学:"學",宁:"寧",实:"實",宫:"宮",对:"對",寻:"尋",导:"導",将:"將",尔:"爾",尘:"塵",尽:"盡",层:"層",属:"屬",峡:"峽",帜:"幟",带:"帶",帧:"幀",帮:"幫",并:"並",广:"廣",应:"應",开:"開",张:"張",弯:"彎",强:"強",当:"當",录:"錄",径:"徑",态:"態",恒:"恆",悬:"懸",战:"戰",户:"戶",护:"護",拟:"擬",拥:"擁",择:"擇",换:"換",摇:"搖",摊:"攤",数:"數",断:"斷",无:"無",时:"時",显:"顯",暂:"暫",术:"術",机:"機",杆:"桿",条:"條",来:"來",极:"極",构:"構",标:"標",样:"樣",档:"檔",桥:"橋",梦:"夢",检:"檢",椭:"橢",横:"橫",欢:"歡",残:"殘",气:"氣",汇:"匯",汤:"湯",沉:"沈",浅:"淺",测:"測",浏:"瀏",浓:"濃",涡:"渦",温:"溫",湾:"灣",滚:"滾",满:"滿",灯:"燈",点:"點",炽:"熾",热:"熱",牵:"牽",状:"狀",独:"獨",狭:"狹",猎:"獵",环:"環",现:"現",电:"電",画:"畫",盐:"鹽",监:"監",盘:"盤",着:"著",砾:"礫",确:"確",离:"離",种:"種",积:"積",称:"稱",简:"簡",类:"類",红:"紅",约:"約",纬:"緯",纹:"紋",线:"線",练:"練",组:"組",细:"細",织:"織",绍:"紹",经:"經",结:"結",绕:"繞",络:"絡",统:"統",继:"繼",续:"續",维:"維",绿:"綠",缀:"綴",缘:"緣",缝:"縫",缩:"縮",网:"網",罗:"羅",脉:"脈",脚:"腳",舱:"艙",艺:"藝",节:"節",范:"範",蓝:"藍",虚:"虛",装:"裝",见:"見",观:"觀",规:"規",视:"視",览:"覽",触:"觸",认:"認",让:"讓",记:"記",讲:"講",许:"許",设:"設",访:"訪",试:"試",语:"語",说:"說",请:"請",谁:"誰",调:"調",质:"質",贯:"貫",资:"資",赶:"趕",踪:"蹤",车:"車",轨:"軌",转:"轉",轮:"輪",软:"軟",轴:"軸",轻:"輕",载:"載",较:"較",辆:"輛",辙:"轍",边:"邊",达:"達",过:"過",运:"運",还:"還",这:"這",进:"進",远:"遠",连:"連",迹:"跡",选:"選",递:"遞",遥:"遙",邻:"鄰",释:"釋",铁:"鐵",铜:"銅",银:"銀",铺:"鋪",锁:"鎖",错:"錯",键:"鍵",镀:"鍍",长:"長",门:"門",闭:"閉",问:"問",间:"間",阋:"鬩",阔:"闊",阳:"陽",阴:"陰",际:"際",陆:"陸",陨:"隕",随:"隨",隐:"隱",雾:"霧",静:"靜",页:"頁",顶:"頂",项:"項",颗:"顆",风:"風",飞:"飛",饮:"飲",马:"馬",驱:"驅",驳:"駁",驶:"駛",驾:"駕",验:"驗",鸟:"鳥",鹊:"鵲",鹰:"鷹",黄:"黃"},qc=["zh-CN","zh-TW","en","es","fr","de","ja","ko"];function Fg(i){for(const e of i){if(/^zh(-|$)/i.test(e))return/-Hant|-TW|-HK|-MO/i.test(e)?"zh-TW":"zh-CN";const t=e.toLowerCase().split("-")[0];if(qc.includes(t))return t}return"en"}function zg(){let i;try{i=localStorage.getItem("picopako.language")}catch{}const e=globalThis.navigator?.languages||[globalThis.navigator?.language||"zh-CN"];return Fg([new URLSearchParams(globalThis.location?.search).get("lang"),i,...e].filter(Boolean))}const xi=zg(),Kl=qc.indexOf(xi)-2,yr=new Map;function jc(i){for(const e of i.trim().split(`
`)){const[t,...n]=e.split("|");if(n.length!==6)throw Error("Translation columns: "+t);yr.set(t,n[Kl]||n[0])}}jc(`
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
`);jc(`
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
`);const Og=`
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
`).map(i=>i.split("|"));function im(i,e){return Kl<0?Oe(e):Og[i][Kl]}jc(`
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
`);for(const[i,e]of Object.entries({太阳活动:"太阳活动区",穿入土星环:"穿越冰环",大红斑风暴:"木星风暴",三日共舞:"三颗太阳",回望暗淡蓝点:"回望 · 暗淡蓝点",月面地出:"回望 · 月面地出",深入涡状星系:"深入旋臂",进入智子实验场:"智子实验场",旅行者金唱片:"金唱片",在此着陆:"在此着陆",全空间:"进入全空间"}))yr.set(i,yr.get(e));jc(`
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
`);const kg={"。从星图选地点看介绍，抵达后再开面板进入近景。":"",虹湾:"Sinus Iridum","冯·卡门撞击坑":"Von Kármán",风暴洋:"Oceanus Procellarum","弗拉·毛罗高地":"Fra Mauro",哈德利月溪:"Hadley Rille",笛卡尔高地:"Descartes","陶拉斯－利特罗谷":"Taurus–Littrow"," 号":""};for(const[i,e]of Object.entries(kg))yr.set(i,e);const Mf=Object.fromEntries(`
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
`).map(i=>{const[e,...t]=i.split("|");return[e,t[Kl]]})),Bg=new RegExp([...yr.keys()].sort((i,e)=>e.length-i.length).map(i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"gu");function Oe(i){return!i||xi==="zh-CN"||!/[一-鿿]/u.test(i)?i:xi==="zh-TW"?i.replace(/[一-鿿]/gu,e=>nm[e]||e):yr.get(i)??i.replace(Bg,e=>yr.get(e))}function Yc(i){if(xi==="zh-CN")return;const e=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(;e.nextNode();){const t=e.currentNode;t.nodeValue=Oe(t.nodeValue)}for(const t of["aria-label","alt"])for(const n of i.querySelectorAll("["+t+"]"))n.setAttribute(t,Oe(n.getAttribute(t)))}const Kc="180",sm=0,Ph=1,rm=2,rd=1,om=2,Ki=3,ls=0,Qt=1,Gt=2,ss=0,vr=1,Ii=2,Lh=3,Dh=4,od=5,Hs=100,am=101,lm=102,cm=103,um=104,hm=200,ad=201,dm=202,fm=203,Jl=204,Ma=205,pm=206,mm=207,gm=208,vm=209,xm=210,ym=211,_m=212,Mm=213,bm=214,Zl=0,ba=1,$l=2,js=3,Ql=4,ec=5,tc=6,nc=7,ld=0,Sm=1,wm=2,Es=0,Em=1,Tm=2,Am=3,Rm=4,Cm=5,Pm=6,Lm=7,Ih="attached",Dm="detached",cd=300,_r=301,Mr=302,ic=303,sc=304,za=306,yi=1e3,ws=1001,go=1002,On=1003,ud=1004,ao=1005,En=1006,la=1007,Ci=1008,Ui=1009,hd=1010,dd=1011,vo=1012,Jc=1013,Ys=1014,di=1015,Dr=1016,Zc=1017,$c=1018,xo=1020,fd=35902,pd=35899,md=1021,gd=1022,qn=1023,yo=1026,_o=1027,Oa=1028,Qc=1029,vd=1030,eu=1031,tu=1033,ca=33776,ua=33777,ha=33778,da=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,uc=37492,hc=37496,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,vc=37813,xc=37814,yc=37815,_c=37816,Mc=37817,bc=37818,Sc=37819,wc=37820,Ec=37821,Tc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,Lc=36285,Dc=36286,Mo=2300,bo=2301,Vl=2302,Uh=2400,Nh=2401,Fh=2402,Im=2500,Um=0,xd=1,Ic=2,Nm=3200,Fm=3201,yd=0,zm=1,Ms="",un="srgb",kn="srgb-linear",Sa="linear",Vt="srgb",hr=7680,zh=519,Om=512,km=513,Bm=514,_d=515,Vm=516,Hm=517,Gm=518,Wm=519,Uc=35044,Rs=35048,Oh="300 es",Pi=2e3,wa=2001;class Ir{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bf=1234567;const fa=Math.PI/180,So=180/Math.PI;function fi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function Md(i,e){return(i%e+e)%e}function Vg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hg(i,e,t){return i!==e?(t-i)/(e-i):0}function pa(i,e,t){return(1-t)*i+t*e}function Gg(i,e,t,n){return pa(i,e,1-Math.exp(-t*n))}function Wg(i,e=1){return e-Math.abs(Md(i,e*2)-e)}function Xg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yg(i,e){return i+Math.random()*(e-i)}function Kg(i){return i*(.5-Math.random())}function Jg(i){i!==void 0&&(bf=i);let e=bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zg(i){return i*fa}function $g(i){return i*So}function Qg(i){return(i&i-1)===0&&i!==0}function e1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function t1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function n1(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),y=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*y,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*y,a*c);break;case"ZYZ":i.set(l*y,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Se={DEG2RAD:fa,RAD2DEG:So,generateUUID:fi,clamp:St,euclideanModulo:Md,mapLinear:Vg,inverseLerp:Hg,lerp:pa,damp:Gg,pingpong:Wg,smoothstep:Xg,smootherstep:qg,randInt:jg,randFloat:Yg,randFloatSpread:Kg,seededRandom:Jg,degToRad:Zg,radToDeg:$g,isPowerOfTwo:Qg,ceilPowerOfTwo:e1,floorPowerOfTwo:t1,setQuaternionFromProperEuler:n1,normalize:Ht,denormalize:Ri};class Ee{constructor(e=0,t=0){Ee.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class An{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],y=r[o+2],M=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=y,e[t+3]=M;return}if(h!==M||l!==f||c!==d||u!==y){let p=1-a;const m=l*f+c*d+u*y+h*M,x=m>=0?1:-1,g=1-m*m;if(g>Number.EPSILON){const b=Math.sqrt(g),w=Math.atan2(b,m*x);p=Math.sin(p*w)/b,a=Math.sin(a*w)/b}const v=a*x;if(l=l*p+f*v,c=c*p+d*v,u=u*p+y*v,h=h*p+M*v,p===1-a){const b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],y=r[o+3];return e[t]=a*y+u*h+l*d-c*f,e[t+1]=l*y+u*f+c*h-a*d,e[t+2]=c*y+u*d+a*f-l*h,e[t+3]=u*y-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*y,this._y=c*d*h-f*u*y,this._z=c*u*y+f*d*h,this._w=c*u*h-f*d*y;break;case"YXZ":this._x=f*u*h+c*d*y,this._y=c*d*h-f*u*y,this._z=c*u*y-f*d*h,this._w=c*u*h+f*d*y;break;case"ZXY":this._x=f*u*h-c*d*y,this._y=c*d*h+f*u*y,this._z=c*u*y+f*d*h,this._w=c*u*h-f*d*y;break;case"ZYX":this._x=f*u*h-c*d*y,this._y=c*d*h+f*u*y,this._z=c*u*y-f*d*h,this._w=c*u*h+f*d*y;break;case"YZX":this._x=f*u*h+c*d*y,this._y=c*d*h+f*u*y,this._z=c*u*y-f*d*h,this._w=c*u*h-f*d*y;break;case"XZY":this._x=f*u*h-c*d*y,this._y=c*d*h-f*u*y,this._z=c*u*y+f*d*h,this._w=c*u*h+f*d*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cu.copy(this).projectOnVector(e),this.sub(Cu)}reflect(e){return this.sub(Cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cu=new F,Sf=new An;class Mt{constructor(e,t,n,s,r,o,a,l,c){Mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],y=n[8],M=s[0],p=s[3],m=s[6],x=s[1],g=s[4],v=s[7],b=s[2],w=s[5],E=s[8];return r[0]=o*M+a*x+l*b,r[3]=o*p+a*g+l*w,r[6]=o*m+a*v+l*E,r[1]=c*M+u*x+h*b,r[4]=c*p+u*g+h*w,r[7]=c*m+u*v+h*E,r[2]=f*M+d*x+y*b,r[5]=f*p+d*g+y*w,r[8]=f*m+d*v+y*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,y=t*h+n*f+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/y;return e[0]=h*M,e[1]=(s*c-u*n)*M,e[2]=(a*n-s*o)*M,e[3]=f*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pu.makeScale(e,t)),this}rotate(e){return this.premultiply(Pu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pu=new Mt;function Xm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qm(){const i=Ea("canvas");return i.style.display="block",i}const wf={};function Ta(i){i in wf||(wf[i]=!0,console.warn(i))}function i1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ef=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tf=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s1(){const i={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Vt&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ta("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ta("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kn]:{primaries:e,whitePoint:n,transfer:Sa,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:Ef,fromXYZ:Tf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}const At=s1();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vr;class jm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vr===void 0&&(Vr=Ea("canvas")),Vr.width=e.width,Vr.height=e.height;const s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ea("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ts(t[n]/255)*255):t[n]=Ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let r1=0;class nu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lu(s[o].image)):r.push(Lu(s[o]))}else r=Lu(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Lu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let o1=0;const Du=new F;class dn extends Ir{constructor(e=dn.DEFAULT_IMAGE,t=dn.DEFAULT_MAPPING,n=ws,s=ws,r=En,o=Ci,a=qn,l=Ui,c=dn.DEFAULT_ANISOTROPY,u=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=fi(),this.name="",this.source=new nu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case ws:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case ws:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=cd;dn.DEFAULT_ANISOTROPY=1;class Dt{constructor(e=0,t=0,n=0,s=1){Dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],y=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(y-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(y+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,v=(d+1)/2,b=(m+1)/2,w=(u+f)/4,E=(h+M)/4,C=(y+p)/4;return g>v&&g>b?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=w/n,r=E/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=C/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=C/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-y)*(p-y)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-y)/x,this.y=(h-M)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ym extends Ir{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new dn(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new nu(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ks extends Ym{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class bd extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Km extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cs{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),sl.subVectors(this.max,Go),Hr.subVectors(e.a,Go),Gr.subVectors(e.b,Go),Wr.subVectors(e.c,Go),Us.subVectors(Gr,Hr),Ns.subVectors(Wr,Gr),tr.subVectors(Hr,Wr);let t=[0,-Us.z,Us.y,0,-Ns.z,Ns.y,0,-tr.z,tr.y,Us.z,0,-Us.x,Ns.z,0,-Ns.x,tr.z,0,-tr.x,-Us.y,Us.x,0,-Ns.y,Ns.x,0,-tr.y,tr.x,0];return!Iu(t,Hr,Gr,Wr,sl)||(t=[1,0,0,0,1,0,0,0,1],!Iu(t,Hr,Gr,Wr,sl))?!1:(rl.crossVectors(Us,Ns),t=[rl.x,rl.y,rl.z],Iu(t,Hr,Gr,Wr,sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ps=[new F,new F,new F,new F,new F,new F,new F,new F],Si=new F,il=new cs,Hr=new F,Gr=new F,Wr=new F,Us=new F,Ns=new F,tr=new F,Go=new F,sl=new F,rl=new F,nr=new F;function Iu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){nr.fromArray(i,r);const a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=e.dot(nr),c=t.dot(nr),u=n.dot(nr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const a1=new cs,Wo=new F,Uu=new F;class ki{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):a1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);const t=Wo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(Uu)),this.expandByPoint(Wo.copy(e.center).sub(Uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ms=new F,Nu=new F,ol=new F,Fs=new F,Fu=new F,al=new F,zu=new F;class ka{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nu.copy(e).add(t).multiplyScalar(.5),ol.copy(t).sub(e).normalize(),Fs.copy(this.origin).sub(Nu);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ol),a=Fs.dot(this.direction),l=-Fs.dot(ol),c=Fs.lengthSq(),u=Math.abs(1-o*o);let h,f,d,y;if(u>0)if(h=o*l-a,f=o*a-l,y=r*u,h>=0)if(f>=-y)if(f<=y){const M=1/u;h*=M,f*=M,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-y?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=y?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nu).addScaledVector(ol,f),d}intersectSphere(e,t){ms.subVectors(e.center,this.origin);const n=ms.dot(this.direction),s=ms.dot(ms)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,n,s,r){Fu.subVectors(t,e),al.subVectors(n,e),zu.crossVectors(Fu,al);let o=this.direction.dot(zu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fs.subVectors(this.origin,e);const l=a*this.direction.dot(al.crossVectors(Fs,al));if(l<0)return null;const c=a*this.direction.dot(Fu.cross(Fs));if(c<0||l+c>o)return null;const u=-a*Fs.dot(zu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,y,M,p){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,y,M,p)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,y,M,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=y,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),o=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,y=a*u,M=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+y*c,t[5]=f-M*c,t[9]=-a*l,t[2]=M-f*c,t[6]=y+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,y=c*u,M=c*h;t[0]=f+M*a,t[4]=y*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-y,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,y=c*u,M=c*h;t[0]=f-M*a,t[4]=-o*h,t[8]=y+d*a,t[1]=d+y*a,t[5]=o*u,t[9]=M-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,d=o*h,y=a*u,M=a*h;t[0]=l*u,t[4]=y*c-d,t[8]=f*c+M,t[1]=l*h,t[5]=M*c+f,t[9]=d*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,y=a*l,M=a*c;t[0]=l*u,t[4]=M-f*h,t[8]=y*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+y,t[10]=f-M*h}else if(e.order==="XZY"){const f=o*l,d=o*c,y=a*l,M=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+M,t[5]=o*u,t[9]=d*h-y,t[2]=y*h-d,t[6]=a*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(l1,e,c1)}lookAt(e,t,n){const s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),zs.crossVectors(n,Yn),zs.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),zs.crossVectors(n,Yn)),zs.normalize(),ll.crossVectors(Yn,zs),s[0]=zs.x,s[4]=ll.x,s[8]=Yn.x,s[1]=zs.y,s[5]=ll.y,s[9]=Yn.y,s[2]=zs.z,s[6]=ll.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],y=n[2],M=n[6],p=n[10],m=n[14],x=n[3],g=n[7],v=n[11],b=n[15],w=s[0],E=s[4],C=s[8],_=s[12],S=s[1],T=s[5],R=s[9],N=s[13],V=s[2],L=s[6],k=s[10],B=s[14],O=s[3],Y=s[7],G=s[11],D=s[15];return r[0]=o*w+a*S+l*V+c*O,r[4]=o*E+a*T+l*L+c*Y,r[8]=o*C+a*R+l*k+c*G,r[12]=o*_+a*N+l*B+c*D,r[1]=u*w+h*S+f*V+d*O,r[5]=u*E+h*T+f*L+d*Y,r[9]=u*C+h*R+f*k+d*G,r[13]=u*_+h*N+f*B+d*D,r[2]=y*w+M*S+p*V+m*O,r[6]=y*E+M*T+p*L+m*Y,r[10]=y*C+M*R+p*k+m*G,r[14]=y*_+M*N+p*B+m*D,r[3]=x*w+g*S+v*V+b*O,r[7]=x*E+g*T+v*L+b*Y,r[11]=x*C+g*R+v*k+b*G,r[15]=x*_+g*N+v*B+b*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],y=e[3],M=e[7],p=e[11],m=e[15];return y*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+M*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+p*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+m*(-s*a*u-t*l*h+t*a*f+s*o*h-n*o*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],y=e[12],M=e[13],p=e[14],m=e[15],x=h*p*c-M*f*c+M*l*d-a*p*d-h*l*m+a*f*m,g=y*f*c-u*p*c-y*l*d+o*p*d+u*l*m-o*f*m,v=u*M*c-y*h*c+y*a*d-o*M*d-u*a*m+o*h*m,b=y*h*l-u*M*l-y*a*f+o*M*f+u*a*p-o*h*p,w=t*x+n*g+s*v+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=x*E,e[1]=(M*f*r-h*p*r-M*s*d+n*p*d+h*s*m-n*f*m)*E,e[2]=(a*p*r-M*l*r+M*s*c-n*p*c-a*s*m+n*l*m)*E,e[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*E,e[4]=g*E,e[5]=(u*p*r-y*f*r+y*s*d-t*p*d-u*s*m+t*f*m)*E,e[6]=(y*l*r-o*p*r-y*s*c+t*p*c+o*s*m-t*l*m)*E,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*E,e[8]=v*E,e[9]=(y*h*r-u*M*r-y*n*d+t*M*d+u*n*m-t*h*m)*E,e[10]=(o*M*r-y*a*r+y*n*c-t*M*c-o*n*m+t*a*m)*E,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*E,e[12]=b*E,e[13]=(u*M*s-y*h*s+y*n*f-t*M*f-u*n*p+t*h*p)*E,e[14]=(y*a*s-o*M*s-y*n*l+t*M*l+o*n*p-t*a*p)*E,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*f+t*a*f)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,y=r*h,M=o*u,p=o*h,m=a*h,x=l*c,g=l*u,v=l*h,b=n.x,w=n.y,E=n.z;return s[0]=(1-(M+m))*b,s[1]=(d+v)*b,s[2]=(y-g)*b,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+m))*w,s[6]=(p+x)*w,s[7]=0,s[8]=(y+g)*E,s[9]=(p-x)*E,s[10]=(1-(f+M))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Xr.set(s[0],s[1],s[2]).length();const o=Xr.set(s[4],s[5],s[6]).length(),a=Xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wi.copy(this);const c=1/r,u=1/o,h=1/a;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,t.setFromRotationMatrix(wi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Pi,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let y,M;if(l)y=r/(o-r),M=o*r/(o-r);else if(a===Pi)y=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===wa)y=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pi,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let y,M;if(l)y=1/(o-r),M=o/(o-r);else if(a===Pi)y=-2/(o-r),M=-(o+r)/(o-r);else if(a===wa)y=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=y,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Xr=new F,wi=new gt,l1=new F(0,0,0),c1=new F(1,1,1),zs=new F,ll=new F,Yn=new F,Af=new gt,Rf=new An;class Tn{constructor(e=0,t=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class Sd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let u1=0;const Cf=new F,qr=new An,gs=new gt,cl=new F,Xo=new F,h1=new F,d1=new An,Pf=new F(1,0,0),Lf=new F(0,1,0),Df=new F(0,0,1),If={type:"added"},f1={type:"removed"},jr={type:"childadded",child:null},Ou={type:"childremoved",child:null};class Ut extends Ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ut.DEFAULT_UP.clone();const e=new F,t=new Tn,n=new An,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Mt}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(Pf,e)}rotateY(e){return this.rotateOnAxis(Lf,e)}rotateZ(e){return this.rotateOnAxis(Df,e)}translateOnAxis(e,t){return Cf.copy(e).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pf,e)}translateY(e){return this.translateOnAxis(Lf,e)}translateZ(e){return this.translateOnAxis(Df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cl.copy(e):cl.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Xo,cl,this.up):gs.lookAt(cl,Xo,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(gs),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(If),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f1),Ou.child=e,this.dispatchEvent(Ou),Ou.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(If),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,h1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,d1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),y=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ut.DEFAULT_UP=new F(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new F,vs=new F,ku=new F,xs=new F,Yr=new F,Kr=new F,Uf=new F,Bu=new F,Vu=new F,Hu=new F,Gu=new Dt,Wu=new Dt,Xu=new Dt;class $n{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),vs.subVectors(n,t),ku.subVectors(e,t);const o=Ei.dot(Ei),a=Ei.dot(vs),l=Ei.dot(ku),c=vs.dot(vs),u=vs.dot(ku),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,y=(o*u-a*l)*f;return r.set(1-d-y,y,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gu.setScalar(0),Wu.setScalar(0),Xu.setScalar(0),Gu.fromBufferAttribute(e,t),Wu.fromBufferAttribute(e,n),Xu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gu,r.x),o.addScaledVector(Wu,r.y),o.addScaledVector(Xu,r.z),o}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),vs.subVectors(e,t),Ei.cross(vs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Ei.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return $n.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Yr.subVectors(s,n),Kr.subVectors(r,n),Bu.subVectors(e,n);const l=Yr.dot(Bu),c=Kr.dot(Bu);if(l<=0&&c<=0)return t.copy(n);Vu.subVectors(e,s);const u=Yr.dot(Vu),h=Kr.dot(Vu);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Yr,o);Hu.subVectors(e,r);const d=Yr.dot(Hu),y=Kr.dot(Hu);if(y>=0&&d<=y)return t.copy(r);const M=d*c-l*y;if(M<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(n).addScaledVector(Kr,a);const p=u*y-d*h;if(p<=0&&h-u>=0&&d-y>=0)return Uf.subVectors(r,s),a=(h-u)/(h-u+(d-y)),t.copy(s).addScaledVector(Uf,a);const m=1/(p+M+f);return o=M*m,a=f*m,t.copy(n).addScaledVector(Yr,o).addScaledVector(Kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},ul={h:0,s:0,l:0};function qu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=Md(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qu(o,r,e+1/3),this.g=qu(o,r,e),this.b=qu(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){const n=Jm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return At.workingToColorSpace(Dn.copy(this),e),Math.round(St(Dn.r*255,0,255))*65536+Math.round(St(Dn.g*255,0,255))*256+Math.round(St(Dn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Dn.copy(this),t);const n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=un){At.workingToColorSpace(Dn.copy(this),e);const t=Dn.r,n=Dn.g,s=Dn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Os),this.setHSL(Os.h+e,Os.s+t,Os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Os),e.getHSL(ul);const n=pa(Os.h,ul.h,t),s=pa(Os.s,ul.s,t),r=pa(Os.l,ul.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new Xe;Xe.NAMES=Jm;let p1=0;class pi extends Ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=vr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Ma,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(n.blending=this.blending),this.side!==ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==Hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class yt extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bs=m1();function m1(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function g1(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=St(i,-65504,65504),bs.floatView[0]=i;const e=bs.uint32View[0],t=e>>23&511;return bs.baseTable[t]+((e&8388607)>>bs.shiftTable[t])}function v1(i){const e=i>>10;return bs.uint32View[0]=bs.mantissaTable[bs.offsetTable[e]+(i&1023)]+bs.exponentTable[e],bs.floatView[0]}class Zm{static toHalfFloat(e){return g1(e)}static fromHalfFloat(e){return v1(e)}}const mn=new F,hl=new Ee;let x1=0;class fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uc&&(e.usage=this.usage),e}}class wd extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ed extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let y1=0;const oi=new gt,ju=new Ut,Jr=new F,Kn=new cs,qo=new cs,bn=new F;class Ct extends Ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xm(e)?Ed:wd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return ju.lookAt(e),ju.updateMatrix(),this.applyMatrix4(ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(Kn.min,qo.min),Kn.expandByPoint(bn),bn.addVectors(Kn.max,qo.max),Kn.expandByPoint(bn)):(Kn.expandByPoint(qo.min),Kn.expandByPoint(qo.max))}Kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)bn.fromBufferAttribute(a,c),l&&(Jr.fromBufferAttribute(e,c),bn.add(Jr)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new F,l[C]=new F;const c=new F,u=new F,h=new F,f=new Ee,d=new Ee,y=new Ee,M=new F,p=new F;function m(C,_,S){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,_),y.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),y.sub(f);const T=1/(d.x*y.y-y.x*d.y);isFinite(T)&&(M.copy(u).multiplyScalar(y.y).addScaledVector(h,-d.y).multiplyScalar(T),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-y.x).multiplyScalar(T),a[C].add(M),a[_].add(M),a[S].add(M),l[C].add(p),l[_].add(p),l[S].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,_=x.length;C<_;++C){const S=x[C],T=S.start,R=S.count;for(let N=T,V=T+R;N<V;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const g=new F,v=new F,b=new F,w=new F;function E(C){b.fromBufferAttribute(s,C),w.copy(b);const _=a[C];g.copy(_),g.sub(b.multiplyScalar(b.dot(_))).normalize(),v.crossVectors(w,_);const T=v.dot(l[C])<0?-1:1;o.setXYZW(C,g.x,g.y,g.z,T)}for(let C=0,_=x.length;C<_;++C){const S=x[C],T=S.start,R=S.count;for(let N=T,V=T+R;N<V;N+=3)E(e.getX(N+0)),E(e.getX(N+1)),E(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){const y=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,y),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,y=0;for(let M=0,p=l.length;M<p;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*u;for(let m=0;m<u;m++)f[y++]=c[d++]}return new fn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nf=new gt,ir=new ka,dl=new ki,Ff=new F,fl=new F,pl=new F,ml=new F,Yu=new F,gl=new F,zf=new F,vl=new F;class ft extends Ut{constructor(e=new Ct,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Yu.fromBufferAttribute(h,e),o?gl.addScaledVector(Yu,u):gl.addScaledVector(Yu.sub(t),u))}t.add(gl)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(dl.containsPoint(ir.origin)===!1&&(ir.intersectSphere(dl,Ff)===null||ir.origin.distanceToSquared(Ff)>(e.far-e.near)**2))&&(Nf.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,M=f.length;y<M;y++){const p=f[y],m=o[p.materialIndex],x=Math.max(p.start,d.start),g=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=x,b=g;v<b;v+=3){const w=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);s=xl(this,m,e,n,c,u,h,w,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const y=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let p=y,m=M;p<m;p+=3){const x=a.getX(p),g=a.getX(p+1),v=a.getX(p+2);s=xl(this,o,e,n,c,u,h,x,g,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,M=f.length;y<M;y++){const p=f[y],m=o[p.materialIndex],x=Math.max(p.start,d.start),g=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=x,b=g;v<b;v+=3){const w=v,E=v+1,C=v+2;s=xl(this,m,e,n,c,u,h,w,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const y=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let p=y,m=M;p<m;p+=3){const x=p,g=p+1,v=p+2;s=xl(this,o,e,n,c,u,h,x,g,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function _1(i,e,t,n,s,r,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ls,a),l===null)return null;vl.copy(a),vl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(vl);return c<t.near||c>t.far?null:{distance:c,point:vl.clone(),object:i}}function xl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,fl),i.getVertexPosition(l,pl),i.getVertexPosition(c,ml);const u=_1(i,e,t,n,fl,pl,ml,zf);if(u){const h=new F;$n.getBarycoord(zf,fl,pl,ml,h),s&&(u.uv=$n.getInterpolatedAttribute(s,a,l,c,h,new Ee)),r&&(u.uv1=$n.getInterpolatedAttribute(r,a,l,c,h,new Ee)),o&&(u.normal=$n.getInterpolatedAttribute(o,a,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new F,materialIndex:0};$n.getNormal(fl,pl,ml,f.normal),u.face=f,u.barycoord=h}return u}class ti extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;y("z","y","x",-1,-1,n,t,e,o,r,0),y("z","y","x",1,-1,n,t,-e,o,r,1),y("x","z","y",1,1,e,n,t,s,o,2),y("x","z","y",1,-1,e,n,-t,s,o,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2));function y(M,p,m,x,g,v,b,w,E,C,_){const S=v/E,T=b/C,R=v/2,N=b/2,V=w/2,L=E+1,k=C+1;let B=0,O=0;const Y=new F;for(let G=0;G<k;G++){const D=G*T-N;for(let W=0;W<L;W++){const ce=W*S-R;Y[M]=ce*x,Y[p]=D*g,Y[m]=V,c.push(Y.x,Y.y,Y.z),Y[M]=0,Y[p]=0,Y[m]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(W/E),h.push(1-G/C),B+=1}}for(let G=0;G<C;G++)for(let D=0;D<E;D++){const W=f+D+L*G,ce=f+D+L*(G+1),U=f+(D+1)+L*(G+1),ee=f+(D+1)+L*G;l.push(W,ce,ee),l.push(ce,U,ee),O+=6}a.addGroup(d,O,_),d+=O,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function wo(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vn(i){const e={};for(let t=0;t<i.length;t++){const n=wo(i[t]);for(const s in n)e[s]=n[s]}return e}function M1(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $m(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const Qm={clone:wo,merge:Vn};var b1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b1,this.fragmentShader=S1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=M1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Td extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ks=new F,Of=new Ee,kf=new Ee;class Un extends Td{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,Of,kf),t.subVectors(kf,Of)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zr=-90,$r=1;class e0 extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(Zr,$r,e,t);s.layers=this.layers,this.add(s);const r=new Un(Zr,$r,e,t);r.layers=this.layers,this.add(r);const o=new Un(Zr,$r,e,t);o.layers=this.layers,this.add(o);const a=new Un(Zr,$r,e,t);a.layers=this.layers,this.add(a);const l=new Un(Zr,$r,e,t);l.layers=this.layers,this.add(l);const c=new Un(Zr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}}class Ad extends dn{constructor(e=[],t=_r,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class t0 extends Ks{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ad(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:wo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ss});r.uniforms.tEquirect.value=t;const o=new ft(s,r),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=En),new e0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class It extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const w1={type:"move"};class Hl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const p=t.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,y=.005;c.inputState.pinching&&f>d+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Rd extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uc,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bn=new F;class Eo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Eo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class iu extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qr;const jo=new F,eo=new F,to=new F,no=new Ee,Yo=new Ee,n0=new gt,yl=new F,Ko=new F,_l=new F,Bf=new Ee,Ku=new Ee,Vf=new Ee;class Pd extends Ut{constructor(e=new iu){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new Ct;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cd(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new Eo(n,3,0,!1)),Qr.setAttribute("uv",new Eo(n,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new Ee(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),n0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-to.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ml(yl.set(-.5,-.5,0),to,o,eo,s,r),Ml(Ko.set(.5,-.5,0),to,o,eo,s,r),Ml(_l.set(.5,.5,0),to,o,eo,s,r),Bf.set(0,0),Ku.set(1,0),Vf.set(1,1);let a=e.ray.intersectTriangle(yl,Ko,_l,!1,jo);if(a===null&&(Ml(Ko.set(-.5,.5,0),to,o,eo,s,r),Ku.set(0,1),a=e.ray.intersectTriangle(yl,_l,Ko,!1,jo),a===null))return;const l=e.ray.origin.distanceTo(jo);l<e.near||l>e.far||t.push({distance:l,point:jo.clone(),uv:$n.getInterpolation(jo,yl,Ko,_l,Bf,Ku,Vf,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ml(i,e,t,n,s,r){no.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Yo.x=r*no.x-s*no.y,Yo.y=s*no.x+r*no.y):Yo.copy(no),i.copy(e),i.x+=Yo.x,i.y+=Yo.y,i.applyMatrix4(n0)}const Hf=new F,Gf=new Dt,Wf=new Dt,E1=new F,Xf=new gt,bl=new F,Ju=new ki,qf=new gt,Zu=new ka;class i0 extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ih,this.bindMatrix=new gt,this.bindMatrixInverse=new gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cs),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingBox.expandByPoint(bl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ki),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingSphere.expandByPoint(bl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ju.copy(this.boundingSphere),Ju.applyMatrix4(s),e.ray.intersectsSphere(Ju)!==!1&&(qf.copy(s).invert(),Zu.copy(e.ray).applyMatrix4(qf),!(this.boundingBox!==null&&Zu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Gf.fromBufferAttribute(s.attributes.skinIndex,e),Wf.fromBufferAttribute(s.attributes.skinWeight,e),Hf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Wf.getComponent(r);if(o!==0){const a=Gf.getComponent(r);Xf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(E1.copy(Hf).applyMatrix4(Xf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ld extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fo extends dn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=On,u=On,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jf=new gt,T1=new gt;class su{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new gt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new gt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:T1;jf.multiplyMatrices(a,t[r]),jf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new su(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Fo(t,e,e,qn,di);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ld),this.bones.push(o),this.boneInverses.push(new gt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Aa extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const io=new gt,Yf=new gt,Sl=[],Kf=new cs,A1=new gt,Jo=new ft,Zo=new ki;class Ni extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,A1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,io),Kf.copy(e.boundingBox).applyMatrix4(io),this.boundingBox.union(Kf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,io),Zo.copy(e.boundingSphere).applyMatrix4(io),this.boundingSphere.union(Zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(n),e.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,io),Yf.multiplyMatrices(n,io),Jo.matrixWorld=Yf,Jo.raycast(e,Sl);for(let o=0,a=Sl.length;o<a;o++){const l=Sl[o];l.instanceId=r,l.object=this,t.push(l)}Sl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fo(new Float32Array(s*this.count),s,this.count,Oa,di));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $u=new F,R1=new F,C1=new Mt;class Vs{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=$u.subVectors(n,t).cross(R1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta($u),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||C1.getNormalMatrix(e),s=this.coplanarPoint($u).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const sr=new ki,P1=new Ee(.5,.5),wl=new F;class ru{constructor(e=new Vs,t=new Vs,n=new Vs,s=new Vs,r=new Vs,o=new Vs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pi,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],y=r[8],M=r[9],p=r[10],m=r[11],x=r[12],g=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,m-y,b-x).normalize(),s[1].setComponents(c+o,d+u,m+y,b+x).normalize(),s[2].setComponents(c+a,d+h,m+M,b+g).normalize(),s[3].setComponents(c-a,d-h,m-M,b-g).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,d-f,m-p,b-v).normalize();else if(s[4].setComponents(c-l,d-f,m-p,b-v).normalize(),t===Pi)s[5].setComponents(c+l,d+f,m+p,b+v).normalize();else if(t===wa)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);const t=P1.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(wl.x=s.normal.x>0?e.max.x:e.min.x,wl.y=s.normal.y>0?e.max.y:e.min.y,wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $s extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Nc=new F,Fc=new F,Jf=new gt,$o=new ka,El=new ki,Qu=new F,Zf=new F;class zo extends Ut{constructor(e=new Ct,t=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Nc.fromBufferAttribute(t,s-1),Fc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Nc.distanceTo(Fc);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),El.radius+=r,e.ray.intersectsSphere(El)===!1)return;Jf.copy(s).invert(),$o.copy(e.ray).applyMatrix4(Jf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),y=Math.min(u.count,o.start+o.count);for(let M=d,p=y-1;M<p;M+=c){const m=u.getX(M),x=u.getX(M+1),g=Tl(this,e,$o,l,m,x,M);g&&t.push(g)}if(this.isLineLoop){const M=u.getX(y-1),p=u.getX(d),m=Tl(this,e,$o,l,M,p,y-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),y=Math.min(f.count,o.start+o.count);for(let M=d,p=y-1;M<p;M+=c){const m=Tl(this,e,$o,l,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){const M=Tl(this,e,$o,l,y-1,d,y-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Tl(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Nc.fromBufferAttribute(a,s),Fc.fromBufferAttribute(a,r),t.distanceSqToSegment(Nc,Fc,Qu,Zf)>n)return;Qu.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Qu);if(!(c<e.near||c>e.far))return{distance:c,point:Zf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const $f=new F,Qf=new F;class Ba extends zo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)$f.fromBufferAttribute(t,s),Qf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$f.distanceTo(Qf);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class s0 extends zo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Js extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ep=new gt,kh=new ka,Al=new ki,Rl=new F;class br extends Ut{constructor(e=new Ct,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,e.ray.intersectsSphere(Al)===!1)return;ep.copy(s).invert(),kh.copy(e.ray).applyMatrix4(ep);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let y=f,M=d;y<M;y++){const p=c.getX(y);Rl.fromBufferAttribute(h,p),tp(Rl,p,l,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let y=f,M=d;y<M;y++)Rl.fromBufferAttribute(h,y),tp(Rl,y,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function tp(i,e,t,n,s,r,o){const a=kh.distanceSqToPoint(i);if(a<t){const l=new F;kh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class r0 extends dn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dd extends dn{constructor(e,t,n=Ys,s,r,o,a=On,l=On,c,u=yo,h=1){if(u!==yo&&u!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Id extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Oo extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new F,u=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qt extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let y=0;const M=[],p=n/2;let m=0;x(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function x(){const v=new F,b=new F;let w=0;const E=(t-e)/n;for(let C=0;C<=r;C++){const _=[],S=C/r,T=S*(t-e)+e;for(let R=0;R<=s;R++){const N=R/s,V=N*l+a,L=Math.sin(V),k=Math.cos(V);b.x=T*L,b.y=-S*n+p,b.z=T*k,h.push(b.x,b.y,b.z),v.set(L,E,k).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-S),_.push(y++)}M.push(_)}for(let C=0;C<s;C++)for(let _=0;_<r;_++){const S=M[_][C],T=M[_+1][C],R=M[_+1][C+1],N=M[_][C+1];(e>0||_!==0)&&(u.push(S,T,N),w+=3),(t>0||_!==r-1)&&(u.push(T,R,N),w+=3)}c.addGroup(m,w,0),m+=w}function g(v){const b=y,w=new Ee,E=new F;let C=0;const _=v===!0?e:t,S=v===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,p*S,0),f.push(0,S,0),d.push(.5,.5),y++;const T=y;for(let R=0;R<=s;R++){const V=R/s*l+a,L=Math.cos(V),k=Math.sin(V);E.x=_*k,E.y=p*S,E.z=_*L,h.push(E.x,E.y,E.z),f.push(0,S,0),w.x=L*.5+.5,w.y=k*.5*S+.5,d.push(w.x,w.y),y++}for(let R=0;R<s;R++){const N=b+R,V=T+R;v===!0?u.push(V,V+1,N):u.push(V+1,V,N),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ou extends qt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ou(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Va extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const g=new F,v=new F,b=new F;for(let w=0;w<t.length;w+=3)d(t[w+0],g),d(t[w+1],v),d(t[w+2],b),l(g,v,b,x)}function l(x,g,v,b){const w=b+1,E=[];for(let C=0;C<=w;C++){E[C]=[];const _=x.clone().lerp(v,C/w),S=g.clone().lerp(v,C/w),T=w-C;for(let R=0;R<=T;R++)R===0&&C===w?E[C][R]=_:E[C][R]=_.clone().lerp(S,R/T)}for(let C=0;C<w;C++)for(let _=0;_<2*(w-C)-1;_++){const S=Math.floor(_/2);_%2===0?(f(E[C][S+1]),f(E[C+1][S]),f(E[C][S])):(f(E[C][S+1]),f(E[C+1][S+1]),f(E[C+1][S]))}}function c(x){const g=new F;for(let v=0;v<r.length;v+=3)g.x=r[v+0],g.y=r[v+1],g.z=r[v+2],g.normalize().multiplyScalar(x),r[v+0]=g.x,r[v+1]=g.y,r[v+2]=g.z}function u(){const x=new F;for(let g=0;g<r.length;g+=3){x.x=r[g+0],x.y=r[g+1],x.z=r[g+2];const v=p(x)/2/Math.PI+.5,b=m(x)/Math.PI+.5;o.push(v,1-b)}y(),h()}function h(){for(let x=0;x<o.length;x+=6){const g=o[x+0],v=o[x+2],b=o[x+4],w=Math.max(g,v,b),E=Math.min(g,v,b);w>.9&&E<.1&&(g<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,g){const v=x*3;g.x=e[v+0],g.y=e[v+1],g.z=e[v+2]}function y(){const x=new F,g=new F,v=new F,b=new F,w=new Ee,E=new Ee,C=new Ee;for(let _=0,S=0;_<r.length;_+=9,S+=6){x.set(r[_+0],r[_+1],r[_+2]),g.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),w.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),b.copy(x).add(g).add(v).divideScalar(3);const T=p(b);M(w,S+0,x,T),M(E,S+2,g,T),M(C,S+4,v,T)}}function M(x,g,v,b){b<0&&x.x===1&&(o[g]=x.x-1),v.x===0&&v.z===0&&(o[g]=b/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.vertices,e.indices,e.radius,e.details)}}class Bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ee:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,s=[],r=[],o=[],a=new F,l=new gt;for(let d=0;d<=e;d++){const y=d/e;s[d]=this.getTangentAt(y,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const y=Math.acos(St(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,y))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(St(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],d*y)),o[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class au extends Bi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class o0 extends au{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ud(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Cl=new F,eh=new Ud,th=new Ud,nh=new Ud;class To extends Bi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Cl.subVectors(s[0],s[1]).add(s[0]),c=Cl);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Cl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Cl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let y=Math.pow(c.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),y<1e-4&&(y=M),p<1e-4&&(p=M),eh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,y,M,p),th.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,y,M,p),nh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,y,M,p)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),th.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),nh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(eh.calc(l),th.calc(l),nh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function np(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function L1(i,e){const t=1-i;return t*t*e}function D1(i,e){return 2*(1-i)*i*e}function I1(i,e){return i*i*e}function ma(i,e,t,n){return L1(i,e)+D1(i,t)+I1(i,n)}function U1(i,e){const t=1-i;return t*t*t*e}function N1(i,e){const t=1-i;return 3*t*t*i*e}function F1(i,e){return 3*(1-i)*i*i*e}function z1(i,e){return i*i*i*e}function ga(i,e,t,n,s){return U1(i,e)+N1(i,t)+F1(i,n)+z1(i,s)}class Nd extends Bi{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ga(e,s.x,r.x,o.x,a.x),ga(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class a0 extends Bi{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ga(e,s.x,r.x,o.x,a.x),ga(e,s.y,r.y,o.y,a.y),ga(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fd extends Bi{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class l0 extends Bi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zd extends Bi{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ma(e,s.x,r.x,o.x),ma(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Od extends Bi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ma(e,s.x,r.x,o.x),ma(e,s.y,r.y,o.y),ma(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kd extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(np(a,l.x,c.x,u.x,h.x),np(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}}var Bh=Object.freeze({__proto__:null,ArcCurve:o0,CatmullRomCurve3:To,CubicBezierCurve:Nd,CubicBezierCurve3:a0,EllipseCurve:au,LineCurve:Fd,LineCurve3:l0,QuadraticBezierCurve:zd,QuadraticBezierCurve3:Od,SplineCurve:kd});class c0 extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Bh[s.type]().fromJSON(s))}return this}}class Vh extends c0{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Fd(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new zd(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Nd(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new kd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new au(e,t,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Bd extends Vh{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Vh().fromJSON(s))}return this}}function O1(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=u0(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=G1(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){const d=i[f],y=i[f+1];d<a&&(a=d),y<l&&(l=y),d>u&&(u=d),y>h&&(h=y)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Ra(r,o,t,a,l,c,0),o}function u0(i,e,t,n,s){let r;if(s===ev(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ip(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ip(o/n|0,i[o],i[o+1],r);return r&&Ao(r,r.next)&&(Pa(r),r=r.next),r}function Sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ao(t,t.next)||en(t.prev,t,t.next)===0)){if(Pa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ra(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Y1(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?B1(i,n,s,r):k1(i)){e.push(l.i,i.i,c.i),Pa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=V1(Sr(i),e),Ra(i,e,t,n,s,r,2)):o===2&&H1(i,e,t,n,s,r):Ra(Sr(i),e,t,n,s,r,1);break}}}function k1(i){const e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c);let y=n.next;for(;y!==e;){if(y.x>=u&&y.x<=f&&y.y>=h&&y.y<=d&&ra(s,a,r,l,o,c,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function B1(i,e,t,n){const s=i.prev,r=i,o=i.next;if(en(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),y=Math.min(u,h,f),M=Math.max(a,l,c),p=Math.max(u,h,f),m=Hh(d,y,e,t,n),x=Hh(M,p,e,t,n);let g=i.prevZ,v=i.nextZ;for(;g&&g.z>=m&&v&&v.z<=x;){if(g.x>=d&&g.x<=M&&g.y>=y&&g.y<=p&&g!==s&&g!==o&&ra(a,u,l,h,c,f,g.x,g.y)&&en(g.prev,g,g.next)>=0||(g=g.prevZ,v.x>=d&&v.x<=M&&v.y>=y&&v.y<=p&&v!==s&&v!==o&&ra(a,u,l,h,c,f,v.x,v.y)&&en(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;g&&g.z>=m;){if(g.x>=d&&g.x<=M&&g.y>=y&&g.y<=p&&g!==s&&g!==o&&ra(a,u,l,h,c,f,g.x,g.y)&&en(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=M&&v.y>=y&&v.y<=p&&v!==s&&v!==o&&ra(a,u,l,h,c,f,v.x,v.y)&&en(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function V1(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ao(n,s)&&d0(n,t,t.next,s)&&Ca(n,s)&&Ca(s,n)&&(e.push(n.i,t.i,s.i),Pa(t),Pa(t.next),t=i=s),t=t.next}while(t!==i);return Sr(t)}function H1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Z1(o,a)){let l=f0(o,a);o=Sr(o,o.next),l=Sr(l,l.next),Ra(o,e,t,n,s,r,0),Ra(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function G1(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=u0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(J1(c))}s.sort(W1);for(let r=0;r<s.length;r++)t=X1(s[r],t);return t}function W1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function X1(i,e){const t=q1(i,e);if(!t)return e;const n=f0(t,i);return Sr(n,n.next),Sr(t,t.next)}function q1(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Ao(i,t))return t;do{if(Ao(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&h0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Ca(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&j1(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function j1(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function Y1(i,e,t,n){let s=i;do s.z===0&&(s.z=Hh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,K1(s)}function K1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Hh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function J1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function h0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ra(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&h0(i,e,t,n,s,r,o,a)}function Z1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$1(i,e)&&(Ca(i,e)&&Ca(e,i)&&Q1(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||Ao(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ao(i,e){return i.x===e.x&&i.y===e.y}function d0(i,e,t,n){const s=Ll(en(i,e,t)),r=Ll(en(i,e,n)),o=Ll(en(t,n,i)),a=Ll(en(t,n,e));return!!(s!==r&&o!==a||s===0&&Pl(i,t,e)||r===0&&Pl(i,n,e)||o===0&&Pl(t,i,n)||a===0&&Pl(t,e,n))}function Pl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ll(i){return i>0?1:i<0?-1:0}function $1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&d0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ca(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function Q1(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function f0(i,e){const t=Gh(i.i,i.x,i.y),n=Gh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ip(i,e,t,n){const s=Gh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ev(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class tv{static triangulate(e,t,n=2){return O1(e,t,n)}}class uo{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return uo.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];sp(e),rp(n,e);let o=e.length;t.forEach(sp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,rp(n,t[l]);const a=tv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function sp(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class wr extends Va{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wr(e.radius,e.detail)}}class Ha extends Ct{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,h=new F,f=new Ee,d=new F,y=new F,M=new F;let p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-p,d.z=m*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-p,d.z=m*0,y.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(y)}for(let x=0;x<=t;x++){const g=n+x*u*s,v=Math.sin(g),b=Math.cos(g);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*v,h.y=e[w].y,h.z=e[w].x*b,o.push(h.x,h.y,h.z),f.x=x/t,f.y=w/(e.length-1),a.push(f.x,f.y);const E=l[3*w+0]*v,C=l[3*w+1],_=l[3*w+0]*b;c.push(E,C,_)}}for(let x=0;x<t;x++)for(let g=0;g<e.length-1;g++){const v=g+x*e.length,b=v,w=v+e.length,E=v+e.length+1,C=v+1;r.push(b,w,C),r.push(E,C,w)}this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(a,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.points,e.segments,e.phiStart,e.phiLength)}}class La extends Va{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new La(e.radius,e.detail)}}class on extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],y=[],M=[],p=[];for(let m=0;m<u;m++){const x=m*f-o;for(let g=0;g<c;g++){const v=g*h-r;y.push(v,-x,0),M.push(0,0,1),p.push(g/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const g=x+c*m,v=x+c*(m+1),b=x+1+c*(m+1),w=x+1+c*m;d.push(g,v,w),d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new ht(y,3)),this.setAttribute("normal",new ht(M,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fi extends Ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=e;const f=(t-e)/s,d=new F,y=new Ee;for(let M=0;M<=s;M++){for(let p=0;p<=n;p++){const m=r+p/n*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),y.x=(d.x/t+1)/2,y.y=(d.y/t+1)/2,u.push(y.x,y.y)}h+=f}for(let M=0;M<s;M++){const p=M*(n+1);for(let m=0;m<n;m++){const x=m+p,g=x,v=x+n+1,b=x+n+2,w=x+1;a.push(g,v,w),a.push(v,b,w)}}this.setIndex(a),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class lu extends Ct{constructor(e=new Bd([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(r,3)),this.setAttribute("uv",new ht(o,2));function c(u){const h=s.length/3,f=u.extractPoints(t);let d=f.shape;const y=f.holes;uo.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=y.length;p<m;p++){const x=y[p];uo.isClockWise(x)===!0&&(y[p]=x.reverse())}const M=uo.triangulateShape(d,y);for(let p=0,m=y.length;p<m;p++){const x=y[p];d=d.concat(x)}for(let p=0,m=d.length;p<m;p++){const x=d[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=M.length;p<m;p++){const x=M[p],g=x[0]+h,v=x[1]+h,b=x[2]+h;n.push(g,v,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return nv(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new lu(n,e.curveSegments)}}function nv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class xn extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new F,f=new F,d=[],y=[],M=[],p=[];for(let m=0;m<=n;m++){const x=[],g=m/n;let v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){const w=b/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+g*a),h.y=e*Math.cos(o+g*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+g*a),y.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),p.push(w+v,1-g),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const g=u[m][x+1],v=u[m][x],b=u[m+1][x],w=u[m+1][x+1];(m!==0||o>0)&&d.push(g,v,w),(m!==n-1||l<Math.PI)&&d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new ht(y,3)),this.setAttribute("normal",new ht(M,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hn extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new F,h=new F,f=new F;for(let d=0;d<=n;d++)for(let y=0;y<=s;y++){const M=y/s*r,p=d/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(M),h.y=(e+t*Math.cos(p))*Math.sin(M),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(y/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let y=1;y<=s;y++){const M=(s+1)*d+y-1,p=(s+1)*(d-1)+y-1,m=(s+1)*(d-1)+y,x=(s+1)*d+y;o.push(M,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Er extends Ct{constructor(e=new Od(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new F,l=new F,c=new Ee;let u=new F;const h=[],f=[],d=[],y=[];M(),this.setIndex(y),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(d,2));function M(){for(let g=0;g<t;g++)p(g);p(r===!1?t:0),x(),m()}function p(g){u=e.getPointAt(g/t,u);const v=o.normals[g],b=o.binormals[g];for(let w=0;w<=s;w++){const E=w/s*Math.PI*2,C=Math.sin(E),_=-Math.cos(E);l.x=_*v.x+C*b.x,l.y=_*v.y+C*b.y,l.z=_*v.z+C*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let g=1;g<=t;g++)for(let v=1;v<=s;v++){const b=(s+1)*(g-1)+(v-1),w=(s+1)*g+(v-1),E=(s+1)*g+v,C=(s+1)*(g-1)+v;y.push(b,w,C),y.push(w,E,C)}}function x(){for(let g=0;g<=t;g++)for(let v=0;v<=s;v++)c.x=g/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Er(new Bh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Rt extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yd,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vi extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class p0 extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class m0 extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Dl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function iv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sv(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function op(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function g0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class ko{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class v0 extends ko{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nh:r=e,a=2*t-n;break;case Fh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:o=e,l=2*n-t;break;case Fh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,y=(n-t)/(s-t),M=y*y,p=M*y,m=-f*p+2*f*M-f*y,x=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*y+1,g=(-1-d)*p+(1.5+d)*M+.5*y,v=d*p-d*M;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+x*o[c+b]+g*o[l+b]+v*o[h+b];return r}}class x0 extends ko{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}}class y0 extends ko{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class _i{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dl(t,this.TimeBufferType),this.values=Dl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dl(e.times,Array),values:Dl(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new y0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new x0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new v0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mo:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case Vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&iv(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{const h=a*n,f=h-n,d=h+n;for(let y=0;y!==n;++y){const M=t[h+y];if(M!==t[f+y]||M!==t[d+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=bo;class Ur extends _i{constructor(e,t,n){super(e,t,n)}}Ur.prototype.ValueTypeName="bool";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=Mo;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;class Vd extends _i{constructor(e,t,n,s){super(e,t,n,s)}}Vd.prototype.ValueTypeName="color";class Tr extends _i{constructor(e,t,n,s){super(e,t,n,s)}}Tr.prototype.ValueTypeName="number";class _0 extends ko{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let u=c+a;c!==u;c+=4)An.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Ar extends _i{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _0(this.times,this.values,this.getValueSize(),e)}}Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;class Nr extends _i{constructor(e,t,n){super(e,t,n)}}Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=Mo;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Rr extends _i{constructor(e,t,n,s){super(e,t,n,s)}}Rr.prototype.ValueTypeName="vector";class M0{constructor(e="",t=-1,n=[],s=Im){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ov(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(_i.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=sv(l);l=op(l,1,u),c=op(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Tr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,y,M){if(d.length!==0){const p=[],m=[];g0(d,p,m,y),p.length!==0&&M.push(new h(f,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let y;for(y=0;y<f.length;y++)if(f[y].morphTargets)for(let M=0;M<f[y].morphTargets.length;M++)d[f[y].morphTargets[M]]=-1;for(const M in d){const p=[],m=[];for(let x=0;x!==f[y].morphTargets.length;++x){const g=f[y];p.push(g.time),m.push(g.morphTarget===M?1:0)}s.push(new Tr(".morphTargetInfluence["+M+"]",p,m))}l=d.length*o}else{const d=".bones["+t[h].name+"]";n(Rr,d+".position",f,"pos",s),n(Ar,d+".quaternion",f,"rot",s),n(Rr,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function rv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Tr;case"vector":case"vector2":case"vector3":case"vector4":return Rr;case"color":return Vd;case"quaternion":return Ar;case"bool":case"boolean":return Ur;case"string":return Nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ov(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=rv(i.type);if(i.times===void 0){const t=[],n=[];g0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ts={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class b0{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],y=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const S0=new b0;class Fr{constructor(e){this.manager=e!==void 0?e:S0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Fr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ys={};class av extends Error{constructor(e,t){super(e),this.response=t}}class Hd extends Fr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ts.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ys[e]!==void 0){ys[e].push({onLoad:t,onProgress:n,onError:s});return}ys[e]=[],ys[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=ys[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,y=d!==0;let M=0;const p=new ReadableStream({start(m){x();function x(){h.read().then(({done:g,value:v})=>{if(g)m.close();else{M+=v.byteLength;const b=new ProgressEvent("progress",{lengthComputable:y,loaded:M,total:d});for(let w=0,E=u.length;w<E;w++){const C=u[w];C.onProgress&&C.onProgress(b)}m.enqueue(v),x()}},g=>{m.error(g)})}}});return new Response(p)}else throw new av(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(y=>d.decode(y))}}}).then(c=>{ts.add(`file:${e}`,c);const u=ys[e];delete ys[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=ys[e];if(u===void 0)throw this.manager.itemError(e),c;delete ys[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const so=new WeakMap;class w0 extends Fr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ts.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=so.get(o);h===void 0&&(h=[],so.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=Ea("img");function l(){u(),t&&t(this);const h=so.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}so.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ts.remove(`image:${e}`);const f=so.get(this)||[];for(let d=0;d<f.length;d++){const y=f[d];y.onError&&y.onError(h)}so.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ts.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class cu extends Fr{constructor(e){super(e)}load(e,t,n,s){const r=new dn,o=new w0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ga extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Gd extends Ga{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ih=new gt,ap=new F,lp=new F;class Wd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ru,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(ap),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ih,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class lv extends Wd{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=So*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class E0 extends Ga{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new lv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const cp=new gt,Qo=new F,sh=new F;class cv extends Wd{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qo),sh.copy(n.position),sh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(sh),n.updateMatrixWorld(),s.makeTranslation(-Qo.x,-Qo.y,-Qo.z),cp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cp,n.coordinateSystem,n.reversedDepth)}}class zc extends Ga{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class uu extends Td{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class uv extends Wd{constructor(){super(new uu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ro extends Ga{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new uv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ho{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class T0 extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const rh=new WeakMap;class A0 extends Fr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ts.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(rh.has(o)===!0)s&&s(rh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ts.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),rh.set(l,c),ts.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ts.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class R0 extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Xd="\\[\\]\\.:\\/",hv=new RegExp("["+Xd+"]","g"),qd="[^"+Xd+"]",dv="[^"+Xd.replace("\\.","")+"]",fv=/((?:WC+[\/:])*)/.source.replace("WC",qd),pv=/(WCOD+)?/.source.replace("WCOD",dv),mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qd),gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qd),vv=new RegExp("^"+fv+pv+mv+gv+"$"),xv=["material","materials","bones","map"];class yv{constructor(e,t,n){const s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class kt{constructor(e,t,n){this.path=t,this.parsedPath=n||kt.parseTrackName(t),this.node=kt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new kt.Composite(e,t,n):new kt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hv,"")}static parseTrackName(e){const t=vv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=kt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[s];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}kt.Composite=yv;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function up(i,e,t,n){const s=_v(n);switch(t){case md:return i*e;case Oa:return i*e/s.components*s.byteLength;case Qc:return i*e/s.components*s.byteLength;case vd:return i*e*2/s.components*s.byteLength;case eu:return i*e*2/s.components*s.byteLength;case gd:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case tu:return i*e*4/s.components*s.byteLength;case ca:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:case lc:return Math.max(i,16)*Math.max(e,8)/4;case rc:case ac:return Math.max(i,8)*Math.max(e,8)/2;case cc:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tc:case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _v(i){switch(i){case Ui:case hd:return{byteLength:1,components:1};case vo:case dd:case Dr:return{byteLength:2,components:1};case Zc:case $c:return{byteLength:2,components:4};case Ys:case Jc:case di:return{byteLength:4,components:1};case fd:case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kc);function C0(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mv(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,y)=>d.start-y.start);let f=0;for(let d=1;d<h.length;d++){const y=h[f],M=h[d];M.start<=y.start+y.count+1?y.count=Math.max(y.count,M.start+M.count-y.start):(++f,h[f]=M)}h.length=f+1;for(let d=0,y=h.length;d<y;d++){const M=h[d];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sv=`#ifdef USE_ALPHAHASH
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
#endif`,wv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Av=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rv=`#ifdef USE_AOMAP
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
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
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
#endif`,Lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nv=`#ifdef USE_IRIDESCENCE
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
#endif`,Fv=`#ifdef USE_BUMPMAP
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xv=`#define PI 3.141592653589793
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
} // validated`,qv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jv=`vec3 transformedNormal = objectNormal;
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
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$v="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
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
#endif`,_x=`struct PhysicalMaterial {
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
}`,Mx=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oy=`float getShadowMask() {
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
}`,ay=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,cy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const My=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,by=`uniform sampler2D t2D;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`#include <common>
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
}`,Ry=`#if DEPTH_PACKING == 3200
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
}`,Cy=`#define DISTANCE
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
}`,Py=`#define DISTANCE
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`uniform float scale;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,Fy=`uniform vec3 diffuse;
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
}`,zy=`#define LAMBERT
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
}`,Oy=`#define LAMBERT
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
}`,ky=`#define MATCAP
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
}`,By=`#define MATCAP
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
}`,Vy=`#define NORMAL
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
}`,Hy=`#define NORMAL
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
}`,Gy=`#define PHONG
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
}`,Wy=`#define PHONG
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
}`,Xy=`#define STANDARD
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
}`,qy=`#define STANDARD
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
}`,jy=`#define TOON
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
}`,Yy=`#define TOON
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
}`,Ky=`uniform float size;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,$y=`uniform vec3 color;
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
}`,Qy=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:bv,alphahash_pars_fragment:Sv,alphamap_fragment:wv,alphamap_pars_fragment:Ev,alphatest_fragment:Tv,alphatest_pars_fragment:Av,aomap_fragment:Rv,aomap_pars_fragment:Cv,batching_pars_vertex:Pv,batching_vertex:Lv,begin_vertex:Dv,beginnormal_vertex:Iv,bsdfs:Uv,iridescence_fragment:Nv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:zv,clipping_planes_pars_fragment:Ov,clipping_planes_pars_vertex:kv,clipping_planes_vertex:Bv,color_fragment:Vv,color_pars_fragment:Hv,color_pars_vertex:Gv,color_vertex:Wv,common:Xv,cube_uv_reflection_fragment:qv,defaultnormal_vertex:jv,displacementmap_pars_vertex:Yv,displacementmap_vertex:Kv,emissivemap_fragment:Jv,emissivemap_pars_fragment:Zv,colorspace_fragment:$v,colorspace_pars_fragment:Qv,envmap_fragment:ex,envmap_common_pars_fragment:tx,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ox,fog_fragment:ax,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:ux,lights_lambert_fragment:hx,lights_lambert_pars_fragment:dx,lights_pars_begin:fx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:vx,lights_phong_pars_fragment:xx,lights_physical_fragment:yx,lights_physical_pars_fragment:_x,lights_fragment_begin:Mx,lights_fragment_maps:bx,lights_fragment_end:Sx,logdepthbuf_fragment:wx,logdepthbuf_pars_fragment:Ex,logdepthbuf_pars_vertex:Tx,logdepthbuf_vertex:Ax,map_fragment:Rx,map_pars_fragment:Cx,map_particle_fragment:Px,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Ix,morphinstance_vertex:Ux,morphcolor_vertex:Nx,morphnormal_vertex:Fx,morphtarget_pars_vertex:zx,morphtarget_vertex:Ox,normal_fragment_begin:kx,normal_fragment_maps:Bx,normal_pars_fragment:Vx,normal_pars_vertex:Hx,normal_vertex:Gx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Yx,opaque_fragment:Kx,packing:Jx,premultiplied_alpha_fragment:Zx,project_vertex:$x,dithering_fragment:Qx,dithering_pars_fragment:ey,roughnessmap_fragment:ty,roughnessmap_pars_fragment:ny,shadowmap_pars_fragment:iy,shadowmap_pars_vertex:sy,shadowmap_vertex:ry,shadowmask_pars_fragment:oy,skinbase_vertex:ay,skinning_pars_vertex:ly,skinning_vertex:cy,skinnormal_vertex:uy,specularmap_fragment:hy,specularmap_pars_fragment:dy,tonemapping_fragment:fy,tonemapping_pars_fragment:py,transmission_fragment:my,transmission_pars_fragment:gy,uv_pars_fragment:vy,uv_pars_vertex:xy,uv_vertex:yy,worldpos_vertex:_y,background_vert:My,background_frag:by,backgroundCube_vert:Sy,backgroundCube_frag:wy,cube_vert:Ey,cube_frag:Ty,depth_vert:Ay,depth_frag:Ry,distanceRGBA_vert:Cy,distanceRGBA_frag:Py,equirect_vert:Ly,equirect_frag:Dy,linedashed_vert:Iy,linedashed_frag:Uy,meshbasic_vert:Ny,meshbasic_frag:Fy,meshlambert_vert:zy,meshlambert_frag:Oy,meshmatcap_vert:ky,meshmatcap_frag:By,meshnormal_vert:Vy,meshnormal_frag:Hy,meshphong_vert:Gy,meshphong_frag:Wy,meshphysical_vert:Xy,meshphysical_frag:qy,meshtoon_vert:jy,meshtoon_frag:Yy,points_vert:Ky,points_frag:Jy,shadow_vert:Zy,shadow_frag:$y,sprite_vert:Qy,sprite_frag:e_},Le={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Ti={basic:{uniforms:Vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Vn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Vn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Vn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Vn([Le.points,Le.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Vn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Vn([Le.common,Le.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Vn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Vn([Le.sprite,Le.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:Vn([Le.common,Le.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:Vn([Le.lights,Le.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Ti.physical={uniforms:Vn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};const Il={r:0,b:0,g:0},rr=new Tn,t_=new gt;function n_(i,e,t,n,s,r,o){const a=new Xe(0);let l=r===!0?0:1,c,u,h=null,f=0,d=null;function y(g){let v=g.isScene===!0?g.background:null;return v&&v.isTexture&&(v=(g.backgroundBlurriness>0?t:e).get(v)),v}function M(g){let v=!1;const b=y(g);b===null?m(a,l):b&&b.isColor&&(m(b,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(g,v){const b=y(v);b&&(b.isCubeTexture||b.mapping===za)?(u===void 0&&(u=new ft(new ti(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:wo(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),rr.copy(v.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(rr)),u.material.toneMapped=At.getTransfer(b.colorSpace)!==Vt,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ft(new on(2,2),new Pn({name:"BackgroundMaterial",uniforms:wo(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=At.getTransfer(b.colorSpace)!==Vt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function m(g,v){g.getRGB(Il,$m(i)),n.buffers.color.setClear(Il.r,Il.g,Il.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,v=1){a.set(g),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,m(a,l)},render:M,addToRenderList:p,dispose:x}}function i_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(S,T,R,N,V){let L=!1;const k=h(N,R,T);r!==k&&(r=k,c(r.object)),L=d(S,N,R,V),L&&y(S,N,R,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,v(S,T,R,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,T,R){const N=R.wireframe===!0;let V=n[S.id];V===void 0&&(V={},n[S.id]=V);let L=V[T.id];L===void 0&&(L={},V[T.id]=L);let k=L[N];return k===void 0&&(k=f(l()),L[N]=k),k}function f(S){const T=[],R=[],N=[];for(let V=0;V<t;V++)T[V]=0,R[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:N,object:S,attributes:{},index:null}}function d(S,T,R,N){const V=r.attributes,L=T.attributes;let k=0;const B=R.getAttributes();for(const O in B)if(B[O].location>=0){const G=V[O];let D=L[O];if(D===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(D=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(D=S.instanceColor)),G===void 0||G.attribute!==D||D&&G.data!==D.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function y(S,T,R,N){const V={},L=T.attributes;let k=0;const B=R.getAttributes();for(const O in B)if(B[O].location>=0){let G=L[O];G===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(G=S.instanceColor));const D={};D.attribute=G,G&&G.data&&(D.data=G.data),V[O]=D,k++}r.attributes=V,r.attributesNum=k,r.index=N}function M(){const S=r.newAttributes;for(let T=0,R=S.length;T<R;T++)S[T]=0}function p(S){m(S,0)}function m(S,T){const R=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;R[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),V[S]!==T&&(i.vertexAttribDivisor(S,T),V[S]=T)}function x(){const S=r.newAttributes,T=r.enabledAttributes;for(let R=0,N=T.length;R<N;R++)T[R]!==S[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function g(S,T,R,N,V,L,k){k===!0?i.vertexAttribIPointer(S,T,R,V,L):i.vertexAttribPointer(S,T,R,N,V,L)}function v(S,T,R,N){M();const V=N.attributes,L=R.getAttributes(),k=T.defaultAttributeValues;for(const B in L){const O=L[B];if(O.location>=0){let Y=V[B];if(Y===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){const G=Y.normalized,D=Y.itemSize,W=e.get(Y);if(W===void 0)continue;const ce=W.buffer,U=W.type,ee=W.bytesPerElement,J=U===i.INT||U===i.UNSIGNED_INT||Y.gpuType===Jc;if(Y.isInterleavedBufferAttribute){const Z=Y.data,oe=Z.stride,ne=Y.offset;if(Z.isInstancedInterleavedBuffer){for(let xe=0;xe<O.locationSize;xe++)m(O.location+xe,Z.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xe=0;xe<O.locationSize;xe++)p(O.location+xe);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let xe=0;xe<O.locationSize;xe++)g(O.location+xe,D/O.locationSize,U,G,oe*ee,(ne+D/O.locationSize*xe)*ee,J)}else{if(Y.isInstancedBufferAttribute){for(let Z=0;Z<O.locationSize;Z++)m(O.location+Z,Y.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Z=0;Z<O.locationSize;Z++)p(O.location+Z);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Z=0;Z<O.locationSize;Z++)g(O.location+Z,D/O.locationSize,U,G,D*ee,D/O.locationSize*Z*ee,J)}}else if(k!==void 0){const G=k[B];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(O.location,G);break;case 3:i.vertexAttrib3fv(O.location,G);break;case 4:i.vertexAttrib4fv(O.location,G);break;default:i.vertexAttrib1fv(O.location,G)}}}}x()}function b(){C();for(const S in n){const T=n[S];for(const R in T){const N=T[R];for(const V in N)u(N[V].object),delete N[V];delete T[R]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const T=n[S.id];for(const R in T){const N=T[R];for(const V in N)u(N[V].object),delete N[V];delete T[R]}delete n[S.id]}function E(S){for(const T in n){const R=n[T];if(R[S.id]===void 0)continue;const N=R[S.id];for(const V in N)u(N[V].object),delete N[V];delete R[S.id]}}function C(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:M,enableAttribute:p,disableUnusedAttributes:x}}function s_(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let y=0;y<h;y++)d+=u[y];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let y=0;y<c.length;y++)o(c[y],u[y],f[y]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let y=0;for(let M=0;M<h;M++)y+=u[M]*f[M];t.update(y,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function r_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ui&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==di&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=y>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:b,maxSamples:w}}function o_(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Vs,a=new Mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const y=h.clippingPlanes,M=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||y===null||y.length===0||r&&!p)r?u(null):c();else{const x=r?0:n,g=x*4;let v=m.clippingState||null;l.value=v,v=u(y,f,g,d);for(let b=0;b!==g;++b)v[b]=t[b];m.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,y){const M=h!==null?h.length:0;let p=null;if(M!==0){if(p=l.value,y!==!0||p===null){const m=d+M*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let g=0,v=d;g!==M;++g,v+=4)o.copy(h[g]).applyMatrix4(x,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}function a_(i){let e=new WeakMap;function t(o,a){return a===ic?o.mapping=_r:a===sc&&(o.mapping=Mr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ic||a===sc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new t0(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const lo=4,hp=[.125,.215,.35,.446,.526,.582],fr=20,oh=new uu,dp=new Xe;let ah=null,lh=0,ch=0,uh=!1;const dr=(1+Math.sqrt(5))/2,ro=1/dr,fp=[new F(-dr,ro,0),new F(dr,ro,0),new F(-ro,0,dr),new F(ro,0,dr),new F(0,dr,-ro),new F(0,dr,ro),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],l_=new F;class Oc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=l_}=r;ah=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ah,lh,ch),this._renderer.xr.enabled=uh,e.scissorTest=!1,Ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ah=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Dr,format:qn,colorSpace:kn,depthBuffer:!1},s=pp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pp(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c_(r)),this._blurMaterial=u_(r,e,t)}return s}_compileMaterial(e){const t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,n,s,r){const l=new Un(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(dp),h.toneMapping=Es,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const M=new yt({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),p=new ft(new ti,M);let m=!1;const x=e.background;x?x.isColor&&(M.color.copy(x),e.background=null,m=!0):(M.color.copy(dp),m=!0);for(let g=0;g<6;g++){const v=g%3;v===0?(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[g],r.y,r.z)):v===1?(l.up.set(0,0,c[g]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[g],r.z)):(l.up.set(0,c[g],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[g]));const b=this._cubeSize;Ul(s,v*b,g>2?b:0,b,b),h.setRenderTarget(s),m&&h.render(p,l),h.render(e,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===_r||e.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mp());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Ul(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,oh)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fp[(s-r-1)%fp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ft(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*fr-1),M=r/y,p=isFinite(r)?1+Math.floor(u*M):fr;p>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${fr}`);const m=[];let x=0;for(let E=0;E<fr;++E){const C=E/M,_=Math.exp(-C*C/2);m.push(_),E===0?x+=_:E<p&&(x+=2*_)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:g}=this;f.dTheta.value=y,f.mipInt.value=g-n;const v=this._sizeLods[s],b=3*v*(s>g-lo?s-g+lo:0),w=4*(this._cubeSize-v);Ul(t,b,w,3*v,2*v),l.setRenderTarget(t),l.render(h,oh)}}function c_(i){const e=[],t=[],n=[];let s=i;const r=i-lo+1+hp.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-lo?l=hp[o-i+lo-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,y=6,M=3,p=2,m=1,x=new Float32Array(M*y*d),g=new Float32Array(p*y*d),v=new Float32Array(m*y*d);for(let w=0;w<d;w++){const E=w%3*2/3-1,C=w>2?0:-1,_=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];x.set(_,M*y*w),g.set(f,p*y*w);const S=[w,w,w,w,w,w];v.set(S,m*y*w)}const b=new Ct;b.setAttribute("position",new fn(x,M)),b.setAttribute("uv",new fn(g,p)),b.setAttribute("faceIndex",new fn(v,m)),e.push(b),s>lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pp(i,e,t){const n=new Ks(i,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ul(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function u_(i,e,t){const n=new Float32Array(fr),s=new F(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jd(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function mp(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jd(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function gp(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function jd(){return`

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
	`}function h_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ic||l===sc,u=l===_r||l===Mr;if(c||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Oc(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Oc(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function d_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,e,t,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const y in f.attributes)e.remove(f.attributes[y]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,y=h.attributes.position;let M=0;if(d!==null){const x=d.array;M=d.version;for(let g=0,v=x.length;g<v;g+=3){const b=x[g+0],w=x[g+1],E=x[g+2];f.push(b,w,w,E,E,b)}}else if(y!==void 0){const x=y.array;M=y.version;for(let g=0,v=x.length/3-1;g<v;g+=3){const b=g+0,w=g+1,E=g+2;f.push(b,w,w,E,E,b)}}else return;const p=new(Xm(f)?Ed:wd)(f,1);p.version=M;const m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function p_(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,y){y!==0&&(i.drawElementsInstanced(n,d,r,f*o,y),t.update(d,n,y))}function u(f,d,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,y);let p=0;for(let m=0;m<y;m++)p+=d[m];t.update(p,n,1)}function h(f,d,y,M){if(y===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],M[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,M,0,y);let m=0;for(let x=0;x<y;x++)m+=d[x]*M[x];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function m_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,e,t){const n=new WeakMap,s=new Dt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const y=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],g=a.morphAttributes.color||[];let v=0;y===!0&&(v=1),M===!0&&(v=2),p===!0&&(v=3);let b=a.attributes.position.count*v,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const E=new Float32Array(b*w*4*h),C=new bd(E,b,w,h);C.type=di,C.needsUpdate=!0;const _=v*4;for(let T=0;T<h;T++){const R=m[T],N=x[T],V=g[T],L=b*w*4*T;for(let k=0;k<R.count;k++){const B=k*_;y===!0&&(s.fromBufferAttribute(R,k),E[L+B+0]=s.x,E[L+B+1]=s.y,E[L+B+2]=s.z,E[L+B+3]=0),M===!0&&(s.fromBufferAttribute(N,k),E[L+B+4]=s.x,E[L+B+5]=s.y,E[L+B+6]=s.z,E[L+B+7]=0),p===!0&&(s.fromBufferAttribute(V,k),E[L+B+8]=s.x,E[L+B+9]=s.y,E[L+B+10]=s.z,E[L+B+11]=V.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new Ee(b,w)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let y=0;for(let p=0;p<c.length;p++)y+=c[p];const M=a.morphTargetsRelative?1:1-y;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function v_(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const P0=new dn,vp=new Dd(1,1),L0=new bd,D0=new Km,I0=new Ad,xp=[],yp=[],_p=new Float32Array(16),Mp=new Float32Array(9),bp=new Float32Array(4);function Bo(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=xp[s];if(r===void 0&&(r=new Float32Array(s),xp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hu(i,e){let t=yp[e];t===void 0&&(t=new Int32Array(e),yp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function x_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function y_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function __(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function M_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function b_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;bp.set(n),i.uniformMatrix2fv(this.addr,!1,bp),_n(t,n)}}function S_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;Mp.set(n),i.uniformMatrix3fv(this.addr,!1,Mp),_n(t,n)}}function w_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;_p.set(n),i.uniformMatrix4fv(this.addr,!1,_p),_n(t,n)}}function E_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function T_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function A_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function R_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function C_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function L_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function D_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function I_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vp.compareFunction=_d,r=vp):r=P0,t.setTexture2D(e||r,s)}function U_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||D0,s)}function N_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||I0,s)}function F_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||L0,s)}function z_(i){switch(i){case 5126:return x_;case 35664:return y_;case 35665:return __;case 35666:return M_;case 35674:return b_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return F_}}function O_(i,e){i.uniform1fv(this.addr,e)}function k_(i,e){const t=Bo(e,this.size,2);i.uniform2fv(this.addr,t)}function B_(i,e){const t=Bo(e,this.size,3);i.uniform3fv(this.addr,t)}function V_(i,e){const t=Bo(e,this.size,4);i.uniform4fv(this.addr,t)}function H_(i,e){const t=Bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function G_(i,e){const t=Bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W_(i,e){const t=Bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X_(i,e){i.uniform1iv(this.addr,e)}function q_(i,e){i.uniform2iv(this.addr,e)}function j_(i,e){i.uniform3iv(this.addr,e)}function Y_(i,e){i.uniform4iv(this.addr,e)}function K_(i,e){i.uniform1uiv(this.addr,e)}function J_(i,e){i.uniform2uiv(this.addr,e)}function Z_(i,e){i.uniform3uiv(this.addr,e)}function $_(i,e){i.uniform4uiv(this.addr,e)}function Q_(i,e,t){const n=this.cache,s=e.length,r=hu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||P0,r[o])}function e2(i,e,t){const n=this.cache,s=e.length,r=hu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||D0,r[o])}function t2(i,e,t){const n=this.cache,s=e.length,r=hu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||I0,r[o])}function n2(i,e,t){const n=this.cache,s=e.length,r=hu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||L0,r[o])}function i2(i){switch(i){case 5126:return O_;case 35664:return k_;case 35665:return B_;case 35666:return V_;case 35674:return H_;case 35675:return G_;case 35676:return W_;case 5124:case 35670:return X_;case 35667:case 35671:return q_;case 35668:case 35672:return j_;case 35669:case 35673:return Y_;case 5125:return K_;case 36294:return J_;case 36295:return Z_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}class s2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z_(t.type)}}class r2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i2(t.type)}}class o2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const hh=/(\w+)(\])?(\[|\.)?/g;function Sp(i,e){i.seq.push(e),i.map[e.id]=e}function a2(i,e,t){const n=i.name,s=n.length;for(hh.lastIndex=0;;){const r=hh.exec(n),o=hh.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sp(t,c===void 0?new s2(a,i,e):new r2(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new o2(a),Sp(t,h)),t=h}}}class Gl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);a2(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function wp(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const l2=37297;let c2=0;function u2(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Ep=new Mt;function h2(i){At._getMatrix(Ep,At.workingColorSpace,i);const e=`mat3( ${Ep.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Sa:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tp(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+u2(i.getShaderSource(e),a)}else return r}function d2(i,e){const t=h2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function f2(i,e){let t;switch(e){case Em:t="Linear";break;case Tm:t="Reinhard";break;case Am:t="Cineon";break;case Rm:t="ACESFilmic";break;case Pm:t="AgX";break;case Lm:t="Neutral";break;case Cm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Nl=new F;function p2(){At.getLuminanceCoefficients(Nl);const i=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function g2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function v2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oa(i){return i!==""}function Ap(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const x2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(x2,_2)}const y2=new Map;function _2(i,e){let t=bt[e];if(t===void 0){const n=y2.get(e);if(n!==void 0)t=bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wh(t)}const M2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(i){return i.replace(M2,b2)}function b2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function S2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===om?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ki&&(e="SHADOWMAP_TYPE_VSM"),e}function w2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case Mr:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Mr&&(e="ENVMAP_MODE_REFRACTION"),e}function T2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ld:e="ENVMAP_BLENDING_MULTIPLY";break;case Sm:e="ENVMAP_BLENDING_MIX";break;case wm:e="ENVMAP_BLENDING_ADD";break}return e}function A2(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function R2(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=S2(t),c=w2(t),u=E2(t),h=T2(t),f=A2(t),d=m2(t),y=g2(r),M=s.createProgram();let p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(oa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(p=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Es?"#define TONE_MAPPING":"",t.toneMapping!==Es?bt.tonemapping_pars_fragment:"",t.toneMapping!==Es?f2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,d2("linearToOutputTexel",t.outputColorSpace),p2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=Wh(o),o=Ap(o,t),o=Rp(o,t),a=Wh(a),a=Ap(a,t),a=Rp(a,t),o=Cp(o),a=Cp(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const g=x+p+o,v=x+m+a,b=wp(s,s.VERTEX_SHADER,g),w=wp(s,s.FRAGMENT_SHADER,v);s.attachShader(M,b),s.attachShader(M,w),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function E(T){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(M)||"",N=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(w)||"",L=R.trim(),k=N.trim(),B=V.trim();let O=!0,Y=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,b,w);else{const G=Tp(s,b,"vertex"),D=Tp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+G+`
`+D)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(k===""||B==="")&&(Y=!1);Y&&(T.diagnostics={runnable:O,programLog:L,vertexShader:{log:k,prefix:p},fragmentShader:{log:B,prefix:m}})}s.deleteShader(b),s.deleteShader(w),C=new Gl(s,M),_=v2(s,M)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(M,l2)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c2++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=b,this.fragmentShader=w,this}let C2=0;class P2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new L2(e),t.set(e,n)),n}}class L2{constructor(e){this.id=C2++,this.code=e,this.usedTimes=0}}function D2(i,e,t,n,s,r,o){const a=new Sd,l=new P2,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,S,T,R,N){const V=R.fog,L=N.geometry,k=_.isMeshStandardMaterial?R.environment:null,B=(_.isMeshStandardMaterial?t:e).get(_.envMap||k),O=B&&B.mapping===za?B.image.height:null,Y=y[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const G=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,D=G!==void 0?G.length:0;let W=0;L.morphAttributes.position!==void 0&&(W=1),L.morphAttributes.normal!==void 0&&(W=2),L.morphAttributes.color!==void 0&&(W=3);let ce,U,ee,J;if(Y){const Pt=Ti[Y];ce=Pt.vertexShader,U=Pt.fragmentShader}else ce=_.vertexShader,U=_.fragmentShader,l.update(_),ee=l.getVertexShaderID(_),J=l.getFragmentShaderID(_);const Z=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),ne=N.isInstancedMesh===!0,xe=N.isBatchedMesh===!0,qe=!!_.map,Ve=!!_.matcap,z=!!B,tt=!!_.aoMap,De=!!_.lightMap,Ue=!!_.bumpMap,_e=!!_.normalMap,nt=!!_.displacementMap,fe=!!_.emissiveMap,Ze=!!_.metalnessMap,pt=!!_.roughnessMap,Tt=_.anisotropy>0,I=_.clearcoat>0,A=_.dispersion>0,K=_.iridescence>0,ie=_.sheen>0,pe=_.transmission>0,se=Tt&&!!_.anisotropyMap,je=I&&!!_.clearcoatMap,we=I&&!!_.clearcoatNormalMap,We=I&&!!_.clearcoatRoughnessMap,Be=K&&!!_.iridescenceMap,be=K&&!!_.iridescenceThicknessMap,Ie=ie&&!!_.sheenColorMap,it=ie&&!!_.sheenRoughnessMap,He=!!_.specularMap,Re=!!_.specularColorMap,$e=!!_.specularIntensityMap,H=pe&&!!_.transmissionMap,Me=pe&&!!_.thicknessMap,Te=!!_.gradientMap,ze=!!_.alphaMap,ge=_.alphaTest>0,ae=!!_.alphaHash,Ce=!!_.extensions;let st=Es;_.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(st=i.toneMapping);const Bt={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:ce,fragmentShader:U,defines:_.defines,customVertexShaderID:ee,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:xe,batchingColor:xe&&N._colorsTexture!==null,instancing:ne,instancingColor:ne&&N.instanceColor!==null,instancingMorph:ne&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:kn,alphaToCoverage:!!_.alphaToCoverage,map:qe,matcap:Ve,envMap:z,envMapMode:z&&B.mapping,envMapCubeUVHeight:O,aoMap:tt,lightMap:De,bumpMap:Ue,normalMap:_e,displacementMap:f&&nt,emissiveMap:fe,normalMapObjectSpace:_e&&_.normalMapType===zm,normalMapTangentSpace:_e&&_.normalMapType===yd,metalnessMap:Ze,roughnessMap:pt,anisotropy:Tt,anisotropyMap:se,clearcoat:I,clearcoatMap:je,clearcoatNormalMap:we,clearcoatRoughnessMap:We,dispersion:A,iridescence:K,iridescenceMap:Be,iridescenceThicknessMap:be,sheen:ie,sheenColorMap:Ie,sheenRoughnessMap:it,specularMap:He,specularColorMap:Re,specularIntensityMap:$e,transmission:pe,transmissionMap:H,thicknessMap:Me,gradientMap:Te,opaque:_.transparent===!1&&_.blending===vr&&_.alphaToCoverage===!1,alphaMap:ze,alphaTest:ge,alphaHash:ae,combine:_.combine,mapUv:qe&&M(_.map.channel),aoMapUv:tt&&M(_.aoMap.channel),lightMapUv:De&&M(_.lightMap.channel),bumpMapUv:Ue&&M(_.bumpMap.channel),normalMapUv:_e&&M(_.normalMap.channel),displacementMapUv:nt&&M(_.displacementMap.channel),emissiveMapUv:fe&&M(_.emissiveMap.channel),metalnessMapUv:Ze&&M(_.metalnessMap.channel),roughnessMapUv:pt&&M(_.roughnessMap.channel),anisotropyMapUv:se&&M(_.anisotropyMap.channel),clearcoatMapUv:je&&M(_.clearcoatMap.channel),clearcoatNormalMapUv:we&&M(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&M(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&M(_.iridescenceMap.channel),iridescenceThicknessMapUv:be&&M(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&M(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&M(_.sheenRoughnessMap.channel),specularMapUv:He&&M(_.specularMap.channel),specularColorMapUv:Re&&M(_.specularColorMap.channel),specularIntensityMapUv:$e&&M(_.specularIntensityMap.channel),transmissionMapUv:H&&M(_.transmissionMap.channel),thicknessMapUv:Me&&M(_.thicknessMap.channel),alphaMapUv:ze&&M(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_e||Tt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(qe||ze),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:N.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:W,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:qe&&_.map.isVideoTexture===!0&&At.getTransfer(_.map.colorSpace)===Vt,decodeVideoTextureEmissive:fe&&_.emissiveMap.isVideoTexture===!0&&At.getTransfer(_.emissiveMap.colorSpace)===Vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Gt,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ce&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&_.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function m(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)S.push(T),S.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(x(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function x(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){const S=y[_.type];let T;if(S){const R=Ti[S];T=Qm.clone(R.uniforms)}else T=_.uniforms;return T}function b(_,S){let T;for(let R=0,N=u.length;R<N;R++){const V=u[R];if(V.cacheKey===S){T=V,++T.usedTimes;break}}return T===void 0&&(T=new R2(i,S,_,r),u.push(T)),T}function w(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function E(_){l.remove(_)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:C}}function I2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function U2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dp(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,y,M,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:y,renderOrder:h.renderOrder,z:M,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=y,m.renderOrder=h.renderOrder,m.z=M,m.group=p),e++,m}function a(h,f,d,y,M,p){const m=o(h,f,d,y,M,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(h,f,d,y,M,p){const m=o(h,f,d,y,M,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||U2),n.length>1&&n.sort(f||Lp),s.length>1&&s.sort(f||Lp)}function u(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function N2(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Dp,i.set(n,[o])):s>=r.length?(o=new Dp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function F2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Xe};break;case"SpotLight":t={position:new F,direction:new F,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function z2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let O2=0;function k2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function B2(i){const e=new F2,t=z2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new gt,o=new gt;function a(c){let u=0,h=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,y=0,M=0,p=0,m=0,x=0,g=0,v=0,b=0,w=0,E=0;c.sort(k2);for(let _=0,S=c.length;_<S;_++){const T=c[_],R=T.color,N=T.intensity,V=T.distance,L=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=R.r*N,h+=R.g*N,f+=R.b*N;else if(T.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(T.sh.coefficients[k],N);E++}else if(T.isDirectionalLight){const k=e.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const B=T.shadow,O=t.get(T);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=T.shadow.matrix,x++}n.directional[d]=k,d++}else if(T.isSpotLight){const k=e.get(T);k.position.setFromMatrixPosition(T.matrixWorld),k.color.copy(R).multiplyScalar(N),k.distance=V,k.coneCos=Math.cos(T.angle),k.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),k.decay=T.decay,n.spot[M]=k;const B=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,B.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[M]=B.matrix,T.castShadow){const O=t.get(T);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.spotShadow[M]=O,n.spotShadowMap[M]=L,v++}M++}else if(T.isRectAreaLight){const k=e.get(T);k.color.copy(R).multiplyScalar(N),k.halfWidth.set(T.width*.5,0,0),k.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=k,p++}else if(T.isPointLight){const k=e.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),k.distance=T.distance,k.decay=T.decay,T.castShadow){const B=T.shadow,O=t.get(T);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,n.pointShadow[y]=O,n.pointShadowMap[y]=L,n.pointShadowMatrix[y]=T.shadow.matrix,g++}n.point[y]=k,y++}else if(T.isHemisphereLight){const k=e.get(T);k.skyColor.copy(T.color).multiplyScalar(N),k.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[m]=k,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==y||C.spotLength!==M||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==x||C.numPointShadows!==g||C.numSpotShadows!==v||C.numSpotMaps!==b||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=p,n.point.length=y,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.directionalLength=d,C.pointLength=y,C.spotLength=M,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=x,C.numPointShadows=g,C.numSpotShadows=v,C.numSpotMaps=b,C.numLightProbes=E,n.version=O2++)}function l(c,u){let h=0,f=0,d=0,y=0,M=0;const p=u.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const g=c[m];if(g.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),h++}else if(g.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(g.isRectAreaLight){const v=n.rectArea[y];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(g.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(g.width*.5,0,0),v.halfHeight.set(0,g.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),y++}else if(g.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(p),f++}else if(g.isHemisphereLight){const v=n.hemi[M];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(p),M++}}}return{setup:a,setupView:l,state:n}}function Ip(i){const e=new B2(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function V2(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Ip(i),e.set(s,[a])):r>=o.length?(a=new Ip(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const H2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G2=`uniform sampler2D shadow_pass;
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
}`;function W2(i,e,t){let n=new ru;const s=new Ee,r=new Ee,o=new Dt,a=new p0({depthPacking:Fm}),l=new m0,c={},u=t.maxTextureSize,h={[ls]:Qt,[Qt]:ls,[Gt]:Gt},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:H2,fragmentShader:G2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const y=new Ct;y.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ft(y,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rd;let m=this.type;this.render=function(w,E,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const _=i.getRenderTarget(),S=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ss),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const N=m!==Ki&&this.type===Ki,V=m===Ki&&this.type!==Ki;for(let L=0,k=w.length;L<k;L++){const B=w[L],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const Y=O.getFrameExtents();if(s.multiply(Y),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,O.mapSize.y=r.y)),O.map===null||N===!0||V===!0){const D=this.type!==Ki?{minFilter:On,magFilter:On}:{};O.map!==null&&O.map.dispose(),O.map=new Ks(s.x,s.y,D),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const G=O.getViewportCount();for(let D=0;D<G;D++){const W=O.getViewport(D);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),R.viewport(o),O.updateMatrices(B,D),n=O.getFrustum(),v(E,C,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===Ki&&x(O,C),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(_,S,T)};function x(w,E){const C=e.update(M);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ks(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,M,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,C,d,M,null)}function g(w,E,C,_){let S=null;const T=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)S=T;else if(S=C.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const R=S.uuid,N=E.uuid;let V=c[R];V===void 0&&(V={},c[R]=V);let L=V[N];L===void 0&&(L=S.clone(),V[N]=L,E.addEventListener("dispose",b)),S=L}if(S.visible=E.visible,S.wireframe=E.wireframe,_===Ki?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const R=i.properties.get(S);R.light=C}return S}function v(w,E,C,_,S){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Ki)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const N=e.update(w),V=w.material;if(Array.isArray(V)){const L=N.groups;for(let k=0,B=L.length;k<B;k++){const O=L[k],Y=V[O.materialIndex];if(Y&&Y.visible){const G=g(w,Y,_,S);w.onBeforeShadow(i,w,E,C,N,G,O),i.renderBufferDirect(C,null,N,G,w,O),w.onAfterShadow(i,w,E,C,N,G,O)}}}else if(V.visible){const L=g(w,V,_,S);w.onBeforeShadow(i,w,E,C,N,L,null),i.renderBufferDirect(C,null,N,L,w,null),w.onAfterShadow(i,w,E,C,N,L,null)}}const R=w.children;for(let N=0,V=R.length;N<V;N++)v(R[N],E,C,_,S)}function b(w){w.target.removeEventListener("dispose",b);for(const C in c){const _=c[C],S=w.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}const X2={[Zl]:ba,[$l]:tc,[Ql]:nc,[js]:ec,[ba]:Zl,[tc]:$l,[nc]:Ql,[ec]:js};function q2(i,e){function t(){let H=!1;const Me=new Dt;let Te=null;const ze=new Dt(0,0,0,0);return{setMask:function(ge){Te!==ge&&!H&&(i.colorMask(ge,ge,ge,ge),Te=ge)},setLocked:function(ge){H=ge},setClear:function(ge,ae,Ce,st,Bt){Bt===!0&&(ge*=st,ae*=st,Ce*=st),Me.set(ge,ae,Ce,st),ze.equals(Me)===!1&&(i.clearColor(ge,ae,Ce,st),ze.copy(Me))},reset:function(){H=!1,Te=null,ze.set(-1,0,0,0)}}}function n(){let H=!1,Me=!1,Te=null,ze=null,ge=null;return{setReversed:function(ae){if(Me!==ae){const Ce=e.get("EXT_clip_control");ae?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),Me=ae;const st=ge;ge=null,this.setClear(st)}},getReversed:function(){return Me},setTest:function(ae){ae?Z(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(ae){Te!==ae&&!H&&(i.depthMask(ae),Te=ae)},setFunc:function(ae){if(Me&&(ae=X2[ae]),ze!==ae){switch(ae){case Zl:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case $l:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Ql:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case tc:i.depthFunc(i.GREATER);break;case nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ze=ae}},setLocked:function(ae){H=ae},setClear:function(ae){ge!==ae&&(Me&&(ae=1-ae),i.clearDepth(ae),ge=ae)},reset:function(){H=!1,Te=null,ze=null,ge=null,Me=!1}}}function s(){let H=!1,Me=null,Te=null,ze=null,ge=null,ae=null,Ce=null,st=null,Bt=null;return{setTest:function(Pt){H||(Pt?Z(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Pt){Me!==Pt&&!H&&(i.stencilMask(Pt),Me=Pt)},setFunc:function(Pt,Gn,tn){(Te!==Pt||ze!==Gn||ge!==tn)&&(i.stencilFunc(Pt,Gn,tn),Te=Pt,ze=Gn,ge=tn)},setOp:function(Pt,Gn,tn){(ae!==Pt||Ce!==Gn||st!==tn)&&(i.stencilOp(Pt,Gn,tn),ae=Pt,Ce=Gn,st=tn)},setLocked:function(Pt){H=Pt},setClear:function(Pt){Bt!==Pt&&(i.clearStencil(Pt),Bt=Pt)},reset:function(){H=!1,Me=null,Te=null,ze=null,ge=null,ae=null,Ce=null,st=null,Bt=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],y=null,M=!1,p=null,m=null,x=null,g=null,v=null,b=null,w=null,E=new Xe(0,0,0),C=0,_=!1,S=null,T=null,R=null,N=null,V=null;const L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,B=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=B>=2);let Y=null,G={};const D=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),ce=new Dt().fromArray(D),U=new Dt().fromArray(W);function ee(H,Me,Te,ze){const ge=new Uint8Array(4),ae=i.createTexture();i.bindTexture(H,ae),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<Te;Ce++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(Me+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ae}const J={};J[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(js),Ue(!1),_e(Ph),Z(i.CULL_FACE),tt(ss);function Z(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function oe(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function ne(H,Me){return h[H]!==Me?(i.bindFramebuffer(H,Me),h[H]=Me,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Me),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function xe(H,Me){let Te=d,ze=!1;if(H){Te=f.get(Me),Te===void 0&&(Te=[],f.set(Me,Te));const ge=H.textures;if(Te.length!==ge.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Ce=ge.length;ae<Ce;ae++)Te[ae]=i.COLOR_ATTACHMENT0+ae;Te.length=ge.length,ze=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,ze=!0);ze&&i.drawBuffers(Te)}function qe(H){return y!==H?(i.useProgram(H),y=H,!0):!1}const Ve={[Hs]:i.FUNC_ADD,[am]:i.FUNC_SUBTRACT,[lm]:i.FUNC_REVERSE_SUBTRACT};Ve[cm]=i.MIN,Ve[um]=i.MAX;const z={[hm]:i.ZERO,[ad]:i.ONE,[dm]:i.SRC_COLOR,[Jl]:i.SRC_ALPHA,[xm]:i.SRC_ALPHA_SATURATE,[gm]:i.DST_COLOR,[pm]:i.DST_ALPHA,[fm]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[vm]:i.ONE_MINUS_DST_COLOR,[mm]:i.ONE_MINUS_DST_ALPHA,[ym]:i.CONSTANT_COLOR,[_m]:i.ONE_MINUS_CONSTANT_COLOR,[Mm]:i.CONSTANT_ALPHA,[bm]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(H,Me,Te,ze,ge,ae,Ce,st,Bt,Pt){if(H===ss){M===!0&&(oe(i.BLEND),M=!1);return}if(M===!1&&(Z(i.BLEND),M=!0),H!==od){if(H!==p||Pt!==_){if((m!==Hs||v!==Hs)&&(i.blendEquation(i.FUNC_ADD),m=Hs,v=Hs),Pt)switch(H){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,g=null,b=null,w=null,E.set(0,0,0),C=0,p=H,_=Pt}return}ge=ge||Me,ae=ae||Te,Ce=Ce||ze,(Me!==m||ge!==v)&&(i.blendEquationSeparate(Ve[Me],Ve[ge]),m=Me,v=ge),(Te!==x||ze!==g||ae!==b||Ce!==w)&&(i.blendFuncSeparate(z[Te],z[ze],z[ae],z[Ce]),x=Te,g=ze,b=ae,w=Ce),(st.equals(E)===!1||Bt!==C)&&(i.blendColor(st.r,st.g,st.b,Bt),E.copy(st),C=Bt),p=H,_=!1}function De(H,Me){H.side===Gt?oe(i.CULL_FACE):Z(i.CULL_FACE);let Te=H.side===Qt;Me&&(Te=!Te),Ue(Te),H.blending===vr&&H.transparent===!1?tt(ss):tt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const ze=H.stencilWrite;a.setTest(ze),ze&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(H){S!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),S=H)}function _e(H){H!==sm?(Z(i.CULL_FACE),H!==T&&(H===Ph?i.cullFace(i.BACK):H===rm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),T=H}function nt(H){H!==R&&(k&&i.lineWidth(H),R=H)}function fe(H,Me,Te){H?(Z(i.POLYGON_OFFSET_FILL),(N!==Me||V!==Te)&&(i.polygonOffset(Me,Te),N=Me,V=Te)):oe(i.POLYGON_OFFSET_FILL)}function Ze(H){H?Z(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function pt(H){H===void 0&&(H=i.TEXTURE0+L-1),Y!==H&&(i.activeTexture(H),Y=H)}function Tt(H,Me,Te){Te===void 0&&(Y===null?Te=i.TEXTURE0+L-1:Te=Y);let ze=G[Te];ze===void 0&&(ze={type:void 0,texture:void 0},G[Te]=ze),(ze.type!==H||ze.texture!==Me)&&(Y!==Te&&(i.activeTexture(Te),Y=Te),i.bindTexture(H,Me||J[H]),ze.type=H,ze.texture=Me)}function I(){const H=G[Y];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function We(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Be(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(H){ce.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ce.copy(H))}function it(H){U.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),U.copy(H))}function He(H,Me){let Te=c.get(Me);Te===void 0&&(Te=new WeakMap,c.set(Me,Te));let ze=Te.get(H);ze===void 0&&(ze=i.getUniformBlockIndex(Me,H.name),Te.set(H,ze))}function Re(H,Me){const ze=c.get(Me).get(H);l.get(Me)!==ze&&(i.uniformBlockBinding(Me,ze,H.__bindingPointIndex),l.set(Me,ze))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,G={},h={},f=new WeakMap,d=[],y=null,M=!1,p=null,m=null,x=null,g=null,v=null,b=null,w=null,E=new Xe(0,0,0),C=0,_=!1,S=null,T=null,R=null,N=null,V=null,ce.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:oe,bindFramebuffer:ne,drawBuffers:xe,useProgram:qe,setBlending:tt,setMaterial:De,setFlipSided:Ue,setCullFace:_e,setLineWidth:nt,setPolygonOffset:fe,setScissorTest:Ze,activeTexture:pt,bindTexture:Tt,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:K,texImage2D:Be,texImage3D:be,updateUBOMapping:He,uniformBlockBinding:Re,texStorage2D:we,texStorage3D:We,texSubImage2D:ie,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:je,scissor:Ie,viewport:it,reset:$e}}function j2(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,A){return d?new OffscreenCanvas(I,A):Ea("canvas")}function M(I,A,K){let ie=1;const pe=Tt(I);if((pe.width>K||pe.height>K)&&(ie=K/Math.max(pe.width,pe.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const se=Math.floor(ie*pe.width),je=Math.floor(ie*pe.height);h===void 0&&(h=y(se,je));const we=A?y(se,je):h;return we.width=se,we.height=je,we.getContext("2d").drawImage(I,0,0,se,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+se+"x"+je+")."),we}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(I,A,K,ie,pe=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let se=A;if(A===i.RED&&(K===i.FLOAT&&(se=i.R32F),K===i.HALF_FLOAT&&(se=i.R16F),K===i.UNSIGNED_BYTE&&(se=i.R8)),A===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.R8UI),K===i.UNSIGNED_SHORT&&(se=i.R16UI),K===i.UNSIGNED_INT&&(se=i.R32UI),K===i.BYTE&&(se=i.R8I),K===i.SHORT&&(se=i.R16I),K===i.INT&&(se=i.R32I)),A===i.RG&&(K===i.FLOAT&&(se=i.RG32F),K===i.HALF_FLOAT&&(se=i.RG16F),K===i.UNSIGNED_BYTE&&(se=i.RG8)),A===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RG8UI),K===i.UNSIGNED_SHORT&&(se=i.RG16UI),K===i.UNSIGNED_INT&&(se=i.RG32UI),K===i.BYTE&&(se=i.RG8I),K===i.SHORT&&(se=i.RG16I),K===i.INT&&(se=i.RG32I)),A===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RGB8UI),K===i.UNSIGNED_SHORT&&(se=i.RGB16UI),K===i.UNSIGNED_INT&&(se=i.RGB32UI),K===i.BYTE&&(se=i.RGB8I),K===i.SHORT&&(se=i.RGB16I),K===i.INT&&(se=i.RGB32I)),A===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),K===i.UNSIGNED_INT&&(se=i.RGBA32UI),K===i.BYTE&&(se=i.RGBA8I),K===i.SHORT&&(se=i.RGBA16I),K===i.INT&&(se=i.RGBA32I)),A===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),A===i.RGBA){const je=pe?Sa:At.getTransfer(ie);K===i.FLOAT&&(se=i.RGBA32F),K===i.HALF_FLOAT&&(se=i.RGBA16F),K===i.UNSIGNED_BYTE&&(se=je===Vt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(I,A){let K;return I?A===null||A===Ys||A===xo?K=i.DEPTH24_STENCIL8:A===di?K=i.DEPTH32F_STENCIL8:A===vo&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ys||A===xo?K=i.DEPTH_COMPONENT24:A===di?K=i.DEPTH_COMPONENT32F:A===vo&&(K=i.DEPTH_COMPONENT16),K}function b(I,A){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==On&&I.minFilter!==En?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){const A=I.target;A.removeEventListener("dispose",w),C(A),A.isVideoTexture&&u.delete(A)}function E(I){const A=I.target;A.removeEventListener("dispose",E),S(A)}function C(I){const A=n.get(I);if(A.__webglInit===void 0)return;const K=I.source,ie=f.get(K);if(ie){const pe=ie[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&_(I),Object.keys(ie).length===0&&f.delete(K)}n.remove(I)}function _(I){const A=n.get(I);i.deleteTexture(A.__webglTexture);const K=I.source,ie=f.get(K);delete ie[A.__cacheKey],o.memory.textures--}function S(I){const A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(A.__webglFramebuffer[ie]))for(let pe=0;pe<A.__webglFramebuffer[ie].length;pe++)i.deleteFramebuffer(A.__webglFramebuffer[ie][pe]);else i.deleteFramebuffer(A.__webglFramebuffer[ie]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ie])}else{if(Array.isArray(A.__webglFramebuffer))for(let ie=0;ie<A.__webglFramebuffer.length;ie++)i.deleteFramebuffer(A.__webglFramebuffer[ie]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ie=0;ie<A.__webglColorRenderbuffer.length;ie++)A.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ie]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const K=I.textures;for(let ie=0,pe=K.length;ie<pe;ie++){const se=n.get(K[ie]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(K[ie])}n.remove(I)}let T=0;function R(){T=0}function N(){const I=T;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function V(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function L(I,A){const K=n.get(I);if(I.isVideoTexture&&Ze(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){const ie=I.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(K,I,A);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+A)}function k(I,A){const K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){J(K,I,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+A)}function B(I,A){const K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){J(K,I,A);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+A)}function O(I,A){const K=n.get(I);if(I.version>0&&K.__version!==I.version){Z(K,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+A)}const Y={[yi]:i.REPEAT,[ws]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},G={[On]:i.NEAREST,[ud]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},D={[Om]:i.NEVER,[Wm]:i.ALWAYS,[km]:i.LESS,[_d]:i.LEQUAL,[Bm]:i.EQUAL,[Gm]:i.GEQUAL,[Vm]:i.GREATER,[Hm]:i.NOTEQUAL};function W(I,A){if(A.type===di&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===En||A.magFilter===la||A.magFilter===ao||A.magFilter===Ci||A.minFilter===En||A.minFilter===la||A.minFilter===ao||A.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Y[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Y[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Y[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,G[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,G[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,D[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===On||A.minFilter!==ao&&A.minFilter!==Ci||A.type===di&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ce(I,A){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));const ie=A.source;let pe=f.get(ie);pe===void 0&&(pe={},f.set(ie,pe));const se=V(A);if(se!==I.__cacheKey){pe[se]===void 0&&(pe[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),pe[se].usedTimes++;const je=pe[I.__cacheKey];je!==void 0&&(pe[I.__cacheKey].usedTimes--,je.usedTimes===0&&_(A)),I.__cacheKey=se,I.__webglTexture=pe[se].texture}return K}function U(I,A,K){return Math.floor(Math.floor(I/K)/A)}function ee(I,A,K,ie){const se=I.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,K,ie,A.data);else{se.sort((be,Ie)=>be.start-Ie.start);let je=0;for(let be=1;be<se.length;be++){const Ie=se[je],it=se[be],He=Ie.start+Ie.count,Re=U(it.start,A.width,4),$e=U(Ie.start,A.width,4);it.start<=He+1&&Re===$e&&U(it.start+it.count-1,A.width,4)===Re?Ie.count=Math.max(Ie.count,it.start+it.count-Ie.start):(++je,se[je]=it)}se.length=je+1;const we=i.getParameter(i.UNPACK_ROW_LENGTH),We=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let be=0,Ie=se.length;be<Ie;be++){const it=se[be],He=Math.floor(it.start/4),Re=Math.ceil(it.count/4),$e=He%A.width,H=Math.floor(He/A.width),Me=Re,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,$e,H,Me,Te,K,ie,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,we),i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function J(I,A,K){let ie=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ie=i.TEXTURE_3D);const pe=ce(I,A),se=A.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+K);const je=n.get(se);if(se.version!==je.__version||pe===!0){t.activeTexture(i.TEXTURE0+K);const we=At.getPrimaries(At.workingColorSpace),We=A.colorSpace===Ms?null:At.getPrimaries(A.colorSpace),Be=A.colorSpace===Ms||we===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let be=M(A.image,!1,s.maxTextureSize);be=pt(A,be);const Ie=r.convert(A.format,A.colorSpace),it=r.convert(A.type);let He=g(A.internalFormat,Ie,it,A.colorSpace,A.isVideoTexture);W(ie,A);let Re;const $e=A.mipmaps,H=A.isVideoTexture!==!0,Me=je.__version===void 0||pe===!0,Te=se.dataReady,ze=b(A,be);if(A.isDepthTexture)He=v(A.format===_o,A.type),Me&&(H?t.texStorage2D(i.TEXTURE_2D,1,He,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,He,be.width,be.height,0,Ie,it,null));else if(A.isDataTexture)if($e.length>0){H&&Me&&t.texStorage2D(i.TEXTURE_2D,ze,He,$e[0].width,$e[0].height);for(let ge=0,ae=$e.length;ge<ae;ge++)Re=$e[ge],H?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,Ie,it,Re.data):t.texImage2D(i.TEXTURE_2D,ge,He,Re.width,Re.height,0,Ie,it,Re.data);A.generateMipmaps=!1}else H?(Me&&t.texStorage2D(i.TEXTURE_2D,ze,He,be.width,be.height),Te&&ee(A,be,Ie,it)):t.texImage2D(i.TEXTURE_2D,0,He,be.width,be.height,0,Ie,it,be.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){H&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,He,$e[0].width,$e[0].height,be.depth);for(let ge=0,ae=$e.length;ge<ae;ge++)if(Re=$e[ge],A.format!==qn)if(Ie!==null)if(H){if(Te)if(A.layerUpdates.size>0){const Ce=up(Re.width,Re.height,A.format,A.type);for(const st of A.layerUpdates){const Bt=Re.data.subarray(st*Ce/Re.data.BYTES_PER_ELEMENT,(st+1)*Ce/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,st,Re.width,Re.height,1,Ie,Bt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,be.depth,Ie,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,He,Re.width,Re.height,be.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Re.width,Re.height,be.depth,Ie,it,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,He,Re.width,Re.height,be.depth,0,Ie,it,Re.data)}else{H&&Me&&t.texStorage2D(i.TEXTURE_2D,ze,He,$e[0].width,$e[0].height);for(let ge=0,ae=$e.length;ge<ae;ge++)Re=$e[ge],A.format!==qn?Ie!==null?H?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,Ie,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,He,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Re.width,Re.height,Ie,it,Re.data):t.texImage2D(i.TEXTURE_2D,ge,He,Re.width,Re.height,0,Ie,it,Re.data)}else if(A.isDataArrayTexture)if(H){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,He,be.width,be.height,be.depth),Te)if(A.layerUpdates.size>0){const ge=up(be.width,be.height,A.format,A.type);for(const ae of A.layerUpdates){const Ce=be.data.subarray(ae*ge/be.data.BYTES_PER_ELEMENT,(ae+1)*ge/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,be.width,be.height,1,Ie,it,Ce)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ie,it,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,be.width,be.height,be.depth,0,Ie,it,be.data);else if(A.isData3DTexture)H?(Me&&t.texStorage3D(i.TEXTURE_3D,ze,He,be.width,be.height,be.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ie,it,be.data)):t.texImage3D(i.TEXTURE_3D,0,He,be.width,be.height,be.depth,0,Ie,it,be.data);else if(A.isFramebufferTexture){if(Me)if(H)t.texStorage2D(i.TEXTURE_2D,ze,He,be.width,be.height);else{let ge=be.width,ae=be.height;for(let Ce=0;Ce<ze;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,He,ge,ae,0,Ie,it,null),ge>>=1,ae>>=1}}else if($e.length>0){if(H&&Me){const ge=Tt($e[0]);t.texStorage2D(i.TEXTURE_2D,ze,He,ge.width,ge.height)}for(let ge=0,ae=$e.length;ge<ae;ge++)Re=$e[ge],H?Te&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ie,it,Re):t.texImage2D(i.TEXTURE_2D,ge,He,Ie,it,Re);A.generateMipmaps=!1}else if(H){if(Me){const ge=Tt(be);t.texStorage2D(i.TEXTURE_2D,ze,He,ge.width,ge.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,it,be)}else t.texImage2D(i.TEXTURE_2D,0,He,Ie,it,be);p(A)&&m(ie),je.__version=se.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Z(I,A,K){if(A.image.length!==6)return;const ie=ce(I,A),pe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);const se=n.get(pe);if(pe.version!==se.__version||ie===!0){t.activeTexture(i.TEXTURE0+K);const je=At.getPrimaries(At.workingColorSpace),we=A.colorSpace===Ms?null:At.getPrimaries(A.colorSpace),We=A.colorSpace===Ms||je===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);const Be=A.isCompressedTexture||A.image[0].isCompressedTexture,be=A.image[0]&&A.image[0].isDataTexture,Ie=[];for(let ae=0;ae<6;ae++)!Be&&!be?Ie[ae]=M(A.image[ae],!0,s.maxCubemapSize):Ie[ae]=be?A.image[ae].image:A.image[ae],Ie[ae]=pt(A,Ie[ae]);const it=Ie[0],He=r.convert(A.format,A.colorSpace),Re=r.convert(A.type),$e=g(A.internalFormat,He,Re,A.colorSpace),H=A.isVideoTexture!==!0,Me=se.__version===void 0||ie===!0,Te=pe.dataReady;let ze=b(A,it);W(i.TEXTURE_CUBE_MAP,A);let ge;if(Be){H&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,$e,it.width,it.height);for(let ae=0;ae<6;ae++){ge=Ie[ae].mipmaps;for(let Ce=0;Ce<ge.length;Ce++){const st=ge[Ce];A.format!==qn?He!==null?H?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,0,0,st.width,st.height,He,st.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,$e,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,0,0,st.width,st.height,He,Re,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce,$e,st.width,st.height,0,He,Re,st.data)}}}else{if(ge=A.mipmaps,H&&Me){ge.length>0&&ze++;const ae=Tt(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,$e,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(be){H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ie[ae].width,Ie[ae].height,He,Re,Ie[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,$e,Ie[ae].width,Ie[ae].height,0,He,Re,Ie[ae].data);for(let Ce=0;Ce<ge.length;Ce++){const Bt=ge[Ce].image[ae].image;H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,0,0,Bt.width,Bt.height,He,Re,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,$e,Bt.width,Bt.height,0,He,Re,Bt.data)}}else{H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,He,Re,Ie[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,$e,He,Re,Ie[ae]);for(let Ce=0;Ce<ge.length;Ce++){const st=ge[Ce];H?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,0,0,He,Re,st.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ce+1,$e,He,Re,st.image[ae])}}}p(A)&&m(i.TEXTURE_CUBE_MAP),se.__version=pe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function oe(I,A,K,ie,pe,se){const je=r.convert(K.format,K.colorSpace),we=r.convert(K.type),We=g(K.internalFormat,je,we,K.colorSpace),Be=n.get(A),be=n.get(K);if(be.__renderTarget=A,!Be.__hasExternalTextures){const Ie=Math.max(1,A.width>>se),it=Math.max(1,A.height>>se);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,se,We,Ie,it,A.depth,0,je,we,null):t.texImage2D(pe,se,We,Ie,it,0,je,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),fe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,pe,be.__webglTexture,0,nt(A)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,pe,be.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(I,A,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){const ie=A.depthTexture,pe=ie&&ie.isDepthTexture?ie.type:null,se=v(A.stencilBuffer,pe),je=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=nt(A);fe(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,se,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,je,i.RENDERBUFFER,I)}else{const ie=A.textures;for(let pe=0;pe<ie.length;pe++){const se=ie[pe],je=r.convert(se.format,se.colorSpace),we=r.convert(se.type),We=g(se.internalFormat,je,we,se.colorSpace),Be=nt(A);K&&fe(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,We,A.width,A.height):fe(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,We,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,We,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=n.get(A.depthTexture);ie.__renderTarget=A,(!ie.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);const pe=ie.__webglTexture,se=nt(A);if(A.depthTexture.format===yo)fe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(A.depthTexture.format===_o)fe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function qe(I){const A=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const ie=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ie){const pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ie.removeEventListener("dispose",pe)};ie.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=ie}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");const ie=I.texture.mipmaps;ie&&ie.length>0?xe(A.__webglFramebuffer[0],I):xe(A.__webglFramebuffer,I)}else if(K){A.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ie]),A.__webglDepthbuffer[ie]===void 0)A.__webglDepthbuffer[ie]=i.createRenderbuffer(),ne(A.__webglDepthbuffer[ie],I,!1);else{const pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}else{const ie=I.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ne(A.__webglDepthbuffer,I,!1);else{const pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(I,A,K){const ie=n.get(I);A!==void 0&&oe(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&qe(I)}function z(I){const A=I.texture,K=n.get(I),ie=n.get(A);I.addEventListener("dispose",E);const pe=I.textures,se=I.isWebGLCubeRenderTarget===!0,je=pe.length>1;if(je||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=A.version,o.memory.textures++),se){K.__webglFramebuffer=[];for(let we=0;we<6;we++)if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[we]=[];for(let We=0;We<A.mipmaps.length;We++)K.__webglFramebuffer[we][We]=i.createFramebuffer()}else K.__webglFramebuffer[we]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let we=0;we<A.mipmaps.length;we++)K.__webglFramebuffer[we]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(je)for(let we=0,We=pe.length;we<We;we++){const Be=n.get(pe[we]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&fe(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let we=0;we<pe.length;we++){const We=pe[we];K.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[we]);const Be=r.convert(We.format,We.colorSpace),be=r.convert(We.type),Ie=g(We.internalFormat,Be,be,We.colorSpace,I.isXRRenderTarget===!0),it=nt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,Ie,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,K.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),W(i.TEXTURE_CUBE_MAP,A);for(let we=0;we<6;we++)if(A.mipmaps&&A.mipmaps.length>0)for(let We=0;We<A.mipmaps.length;We++)oe(K.__webglFramebuffer[we][We],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,We);else oe(K.__webglFramebuffer[we],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);p(A)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let we=0,We=pe.length;we<We;we++){const Be=pe[we],be=n.get(Be);let Ie=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ie=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,be.__webglTexture),W(Ie,Be),oe(K.__webglFramebuffer,I,Be,i.COLOR_ATTACHMENT0+we,Ie,0),p(Be)&&m(Ie)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ie.__webglTexture),W(we,A),A.mipmaps&&A.mipmaps.length>0)for(let We=0;We<A.mipmaps.length;We++)oe(K.__webglFramebuffer[We],I,A,i.COLOR_ATTACHMENT0,we,We);else oe(K.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,we,0);p(A)&&m(we),t.unbindTexture()}I.depthBuffer&&qe(I)}function tt(I){const A=I.textures;for(let K=0,ie=A.length;K<ie;K++){const pe=A[K];if(p(pe)){const se=x(I),je=n.get(pe).__webglTexture;t.bindTexture(se,je),m(se),t.unbindTexture()}}}const De=[],Ue=[];function _e(I){if(I.samples>0){if(fe(I)===!1){const A=I.textures,K=I.width,ie=I.height;let pe=i.COLOR_BUFFER_BIT;const se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,je=n.get(I),we=A.length>1;if(we)for(let Be=0;Be<A.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer);const We=I.texture.mipmaps;We&&We.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Be=0;Be<A.length;Be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,je.__webglColorRenderbuffer[Be]);const be=n.get(A[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,K,ie,0,0,K,ie,pe,i.NEAREST),l===!0&&(De.length=0,Ue.length=0,De.push(i.COLOR_ATTACHMENT0+Be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(De.push(se),Ue.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Be=0;Be<A.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,je.__webglColorRenderbuffer[Be]);const be=n.get(A[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function nt(I){return Math.min(s.maxSamples,I.samples)}function fe(I){const A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ze(I){const A=o.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function pt(I,A){const K=I.colorSpace,ie=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==kn&&K!==Ms&&(At.getTransfer(K)===Vt?(ie!==qn||pe!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),A}function Tt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=R,this.setTexture2D=L,this.setTexture2DArray=k,this.setTexture3D=B,this.setTextureCube=O,this.rebindTextures=Ve,this.setupRenderTarget=z,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=fe}function U0(i,e){function t(n,s=Ms){let r;const o=At.getTransfer(s);if(n===Ui)return i.UNSIGNED_BYTE;if(n===Zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hd)return i.BYTE;if(n===dd)return i.SHORT;if(n===vo)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===Ys)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===Dr)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===qn)return i.RGBA;if(n===yo)return i.DEPTH_COMPONENT;if(n===_o)return i.DEPTH_STENCIL;if(n===Oa)return i.RED;if(n===Qc)return i.RED_INTEGER;if(n===vd)return i.RG;if(n===eu)return i.RG_INTEGER;if(n===tu)return i.RGBA_INTEGER;if(n===ca||n===ua||n===ha||n===da)if(o===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===uc||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===uc)return o===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===vc||n===xc||n===yc||n===_c||n===Mc||n===bc||n===Sc||n===wc||n===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===Ac||n===Rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return o===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Pc||n===Lc||n===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K2=`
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

}`;class J2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Id(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pn({vertexShader:Y2,fragmentShader:K2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z2 extends Ir{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,y=null;const M=typeof XRWebGLBinding<"u",p=new J2,m={},x=t.getContextAttributes();let g=null,v=null;const b=[],w=[],E=new Ee;let C=null;const _=new Un;_.viewport=new Dt;const S=new Un;S.viewport=new Dt;const T=[_,S],R=new R0;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Z=b[J];return Z===void 0&&(Z=new Hl,b[J]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(J){let Z=b[J];return Z===void 0&&(Z=new Hl,b[J]=Z),Z.getGripSpace()},this.getHand=function(J){let Z=b[J];return Z===void 0&&(Z=new Hl,b[J]=Z),Z.getHandSpace()};function L(J){const Z=w.indexOf(J.inputSource);if(Z===-1)return;const oe=b[Z];oe!==void 0&&(oe.update(J.inputSource,J.frame,c||o),oe.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",B);for(let J=0;J<b.length;J++){const Z=w[J];Z!==null&&(w[J]=null,b[J].disconnect(Z))}N=null,V=null,p.reset();for(const J in m)delete m[J];e.setRenderTarget(g),d=null,f=null,h=null,s=null,v=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",k),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ne=null,xe=null;x.depth&&(xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?_o:yo,ne=x.stencil?xo:Ys);const qe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Ks(f.textureWidth,f.textureHeight,{format:qn,type:Ui,depthTexture:new Dd(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ks(d.framebufferWidth,d.framebufferHeight,{format:qn,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(J){for(let Z=0;Z<J.removed.length;Z++){const oe=J.removed[Z],ne=w.indexOf(oe);ne>=0&&(w[ne]=null,b[ne].disconnect(oe))}for(let Z=0;Z<J.added.length;Z++){const oe=J.added[Z];let ne=w.indexOf(oe);if(ne===-1){for(let qe=0;qe<b.length;qe++)if(qe>=w.length){w.push(oe),ne=qe;break}else if(w[qe]===null){w[qe]=oe,ne=qe;break}if(ne===-1)break}const xe=b[ne];xe&&xe.connect(oe)}}const O=new F,Y=new F;function G(J,Z,oe){O.setFromMatrixPosition(Z.matrixWorld),Y.setFromMatrixPosition(oe.matrixWorld);const ne=O.distanceTo(Y),xe=Z.projectionMatrix.elements,qe=oe.projectionMatrix.elements,Ve=xe[14]/(xe[10]-1),z=xe[14]/(xe[10]+1),tt=(xe[9]+1)/xe[5],De=(xe[9]-1)/xe[5],Ue=(xe[8]-1)/xe[0],_e=(qe[8]+1)/qe[0],nt=Ve*Ue,fe=Ve*_e,Ze=ne/(-Ue+_e),pt=Ze*-Ue;if(Z.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(pt),J.translateZ(Ze),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),xe[10]===-1)J.projectionMatrix.copy(Z.projectionMatrix),J.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Tt=Ve+Ze,I=z+Ze,A=nt-pt,K=fe+(ne-pt),ie=tt*z/I*Tt,pe=De*z/I*Tt;J.projectionMatrix.makePerspective(A,K,ie,pe,Tt,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function D(J,Z){Z===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Z.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Z=J.near,oe=J.far;p.texture!==null&&(p.depthNear>0&&(Z=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),R.near=S.near=_.near=Z,R.far=S.far=_.far=oe,(N!==R.near||V!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,V=R.far),R.layers.mask=J.layers.mask|6,_.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;const ne=J.parent,xe=R.cameras;D(R,ne);for(let qe=0;qe<xe.length;qe++)D(xe[qe],ne);xe.length===2?G(R,_,S):R.projectionMatrix.copy(_.projectionMatrix),W(J,R,ne)};function W(J,Z,oe){oe===null?J.matrix.copy(Z.matrixWorld):(J.matrix.copy(oe.matrixWorld),J.matrix.invert(),J.matrix.multiply(Z.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Z.projectionMatrix),J.projectionMatrixInverse.copy(Z.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=So*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(J){return m[J]};let ce=null;function U(J,Z){if(u=Z.getViewerPose(c||o),y=Z,u!==null){const oe=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ne=!1;oe.length!==R.cameras.length&&(R.cameras.length=0,ne=!0);for(let z=0;z<oe.length;z++){const tt=oe[z];let De=null;if(d!==null)De=d.getViewport(tt);else{const _e=h.getViewSubImage(f,tt);De=_e.viewport,z===0&&(e.setRenderTargetTextures(v,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(v))}let Ue=T[z];Ue===void 0&&(Ue=new Un,Ue.layers.enable(z),Ue.viewport=new Dt,T[z]=Ue),Ue.matrix.fromArray(tt.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(tt.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(De.x,De.y,De.width,De.height),z===0&&(R.matrix.copy(Ue.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ne===!0&&R.cameras.push(Ue)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();const z=h.getDepthInformation(oe[0]);z&&z.isValid&&z.texture&&p.init(z,s.renderState)}if(xe&&xe.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let z=0;z<oe.length;z++){const tt=oe[z].camera;if(tt){let De=m[tt];De||(De=new Id,m[tt]=De);const Ue=h.getCameraImage(tt);De.sourceTexture=Ue}}}}for(let oe=0;oe<b.length;oe++){const ne=w[oe],xe=b[oe];ne!==null&&xe!==void 0&&xe.update(ne,Z,c||o)}ce&&ce(J,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),y=null}const ee=new C0;ee.setAnimationLoop(U),this.setAnimationLoop=function(J){ce=J},this.dispose=function(){}}}const or=new Tn,$2=new gt;function Q2(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,$m(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,g,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),y(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,g):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Qt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Qt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=e.get(m),g=x.envMap,v=x.envMapRotation;g&&(p.envMap.value=g,or.copy(v),or.x*=-1,or.y*=-1,or.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),p.envMapRotation.value.setFromMatrix4($2.makeRotationFromEuler(or)),p.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,g){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=g*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){const x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eM(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,g){const v=g.program;n.uniformBlockBinding(x,v)}function c(x,g){let v=s[x.id];v===void 0&&(y(x),v=u(x),s[x.id]=v,x.addEventListener("dispose",p));const b=g.program;n.updateUBOMapping(x,b);const w=e.render.frame;r[x.id]!==w&&(f(x),r[x.id]=w)}function u(x){const g=h();x.__bindingPointIndex=g;const v=i.createBuffer(),b=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const g=s[x.id],v=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let w=0,E=v.length;w<E;w++){const C=Array.isArray(v[w])?v[w]:[v[w]];for(let _=0,S=C.length;_<S;_++){const T=C[_];if(d(T,w,_,b)===!0){const R=T.__offset,N=Array.isArray(T.value)?T.value:[T.value];let V=0;for(let L=0;L<N.length;L++){const k=N[L],B=M(k);typeof k=="number"||typeof k=="boolean"?(T.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,R+V,T.__data)):k.isMatrix3?(T.__data[0]=k.elements[0],T.__data[1]=k.elements[1],T.__data[2]=k.elements[2],T.__data[3]=0,T.__data[4]=k.elements[3],T.__data[5]=k.elements[4],T.__data[6]=k.elements[5],T.__data[7]=0,T.__data[8]=k.elements[6],T.__data[9]=k.elements[7],T.__data[10]=k.elements[8],T.__data[11]=0):(k.toArray(T.__data,V),V+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,g,v,b){const w=x.value,E=g+"_"+v;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{const C=b[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return b[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function y(x){const g=x.uniforms;let v=0;const b=16;for(let E=0,C=g.length;E<C;E++){const _=Array.isArray(g[E])?g[E]:[g[E]];for(let S=0,T=_.length;S<T;S++){const R=_[S],N=Array.isArray(R.value)?R.value:[R.value];for(let V=0,L=N.length;V<L;V++){const k=N[V],B=M(k),O=v%b,Y=O%B.boundary,G=O+Y;v+=Y,G!==0&&b-G<B.storage&&(v+=b-G),R.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=B.storage}}}const w=v%b;return w>0&&(v+=b-w),x.__size=v,x.__cache={},this}function M(x){const g={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(g.boundary=4,g.storage=4):x.isVector2?(g.boundary=8,g.storage=8):x.isVector3||x.isColor?(g.boundary=16,g.storage=12):x.isVector4?(g.boundary=16,g.storage=16):x.isMatrix3?(g.boundary=48,g.storage=48):x.isMatrix4?(g.boundary=64,g.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),g}function p(x){const g=x.target;g.removeEventListener("dispose",p);const v=o.indexOf(g.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class N0{constructor(e={}){const{canvas:t=qm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const y=new Uint32Array(4),M=new Int32Array(4);let p=null,m=null;const x=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let b=!1;this._outputColorSpace=un;let w=0,E=0,C=null,_=-1,S=null;const T=new Dt,R=new Dt;let N=null;const V=new Xe(0);let L=0,k=t.width,B=t.height,O=1,Y=null,G=null;const D=new Dt(0,0,k,B),W=new Dt(0,0,k,B);let ce=!1;const U=new ru;let ee=!1,J=!1;const Z=new gt,oe=new F,ne=new Dt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Ve(){return C===null?O:1}let z=n;function tt(P,q){return t.getContext(P,q)}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kc}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",ge,!1),z===null){const q="webgl2";if(z=tt(q,P),z===null)throw tt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let De,Ue,_e,nt,fe,Ze,pt,Tt,I,A,K,ie,pe,se,je,we,We,Be,be,Ie,it,He,Re,$e;function H(){De=new d_(z),De.init(),He=new U0(z,De),Ue=new r_(z,De,e,He),_e=new q2(z,De),Ue.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),nt=new m_(z),fe=new I2,Ze=new j2(z,De,_e,fe,Ue,He,nt),pt=new a_(v),Tt=new h_(v),I=new Mv(z),Re=new i_(z,I),A=new f_(z,I,nt,Re),K=new v_(z,A,I,nt),be=new g_(z,Ue,Ze),we=new o_(fe),ie=new D2(v,pt,Tt,De,Ue,Re,we),pe=new Q2(v,fe),se=new N2,je=new V2(De),Be=new n_(v,pt,Tt,_e,K,d,l),We=new W2(v,K,Ue),$e=new eM(z,nt,Ue,_e),Ie=new s_(z,De,nt),it=new p_(z,De,nt),nt.programs=ie.programs,v.capabilities=Ue,v.extensions=De,v.properties=fe,v.renderLists=se,v.shadowMap=We,v.state=_e,v.info=nt}H();const Me=new Z2(v,z);this.xr=Me,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const P=De.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=De.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(k,B,!1))},this.getSize=function(P){return P.set(k,B)},this.setSize=function(P,q,$=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,B=q,t.width=Math.floor(P*O),t.height=Math.floor(q*O),$===!0&&(t.style.width=P+"px",t.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(k*O,B*O).floor()},this.setDrawingBufferSize=function(P,q,$){k=P,B=q,O=$,t.width=Math.floor(P*$),t.height=Math.floor(q*$),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(D)},this.setViewport=function(P,q,$,te){P.isVector4?D.set(P.x,P.y,P.z,P.w):D.set(P,q,$,te),_e.viewport(T.copy(D).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(W)},this.setScissor=function(P,q,$,te){P.isVector4?W.set(P.x,P.y,P.z,P.w):W.set(P,q,$,te),_e.scissor(R.copy(W).multiplyScalar(O).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(P){_e.setScissorTest(ce=P)},this.setOpaqueSort=function(P){Y=P},this.setTransparentSort=function(P){G=P},this.getClearColor=function(P){return P.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,$=!0){let te=0;if(P){let j=!1;if(C!==null){const ve=C.texture.format;j=ve===tu||ve===eu||ve===Qc}if(j){const ve=C.texture.type,Pe=ve===Ui||ve===Ys||ve===vo||ve===xo||ve===Zc||ve===$c,ke=Be.getClearColor(),Fe=Be.getClearAlpha(),et=ke.r,rt=ke.g,Ye=ke.b;Pe?(y[0]=et,y[1]=rt,y[2]=Ye,y[3]=Fe,z.clearBufferuiv(z.COLOR,0,y)):(M[0]=et,M[1]=rt,M[2]=Ye,M[3]=Fe,z.clearBufferiv(z.COLOR,0,M))}else te|=z.COLOR_BUFFER_BIT}q&&(te|=z.DEPTH_BUFFER_BIT),$&&(te|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Be.dispose(),se.dispose(),je.dispose(),fe.dispose(),pt.dispose(),Tt.dispose(),K.dispose(),Re.dispose(),$e.dispose(),ie.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",tn),Me.removeEventListener("sessionend",us),si.stop()};function Te(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const P=nt.autoReset,q=We.enabled,$=We.autoUpdate,te=We.needsUpdate,j=We.type;H(),nt.autoReset=P,We.enabled=q,We.autoUpdate=$,We.needsUpdate=te,We.type=j}function ge(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ae(P){const q=P.target;q.removeEventListener("dispose",ae),Ce(q)}function Ce(P){st(P),fe.remove(P)}function st(P){const q=fe.get(P).programs;q!==void 0&&(q.forEach(function($){ie.releaseProgram($)}),P.isShaderMaterial&&ie.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,$,te,j,ve){q===null&&(q=xe);const Pe=j.isMesh&&j.matrixWorld.determinant()<0,ke=Ya(P,q,$,te,j);_e.setMaterial(te,Pe);let Fe=$.index,et=1;if(te.wireframe===!0){if(Fe=A.getWireframeAttribute($),Fe===void 0)return;et=2}const rt=$.drawRange,Ye=$.attributes.position;let wt=rt.start*et,Ot=(rt.start+rt.count)*et;ve!==null&&(wt=Math.max(wt,ve.start*et),Ot=Math.min(Ot,(ve.start+ve.count)*et)),Fe!==null?(wt=Math.max(wt,0),Ot=Math.min(Ot,Fe.count)):Ye!=null&&(wt=Math.max(wt,0),Ot=Math.min(Ot,Ye.count));const le=Ot-wt;if(le<0||le===1/0)return;Re.setup(j,te,ke,$,Fe);let ue,me=Ie;if(Fe!==null&&(ue=I.get(Fe),me=it,me.setIndex(ue)),j.isMesh)te.wireframe===!0?(_e.setLineWidth(te.wireframeLinewidth*Ve()),me.setMode(z.LINES)):me.setMode(z.TRIANGLES);else if(j.isLine){let X=te.linewidth;X===void 0&&(X=1),_e.setLineWidth(X*Ve()),j.isLineSegments?me.setMode(z.LINES):j.isLineLoop?me.setMode(z.LINE_LOOP):me.setMode(z.LINE_STRIP)}else j.isPoints?me.setMode(z.POINTS):j.isSprite&&me.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ta("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))me.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const X=j._multiDrawStarts,ye=j._multiDrawCounts,Ne=j._multiDrawCount,Jt=Fe?I.get(Fe).bytesPerElement:1,pn=fe.get(te).currentProgram.getUniforms();for(let Ke=0;Ke<Ne;Ke++)pn.setValue(z,"_gl_DrawID",Ke),me.render(X[Ke]/Jt,ye[Ke])}else if(j.isInstancedMesh)me.renderInstances(wt,le,j.count);else if($.isInstancedBufferGeometry){const X=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ye=Math.min($.instanceCount,X);me.renderInstances(wt,le,ye)}else me.render(wt,le)};function Bt(P,q,$){P.transparent===!0&&P.side===Gt&&P.forceSinglePass===!1?(P.side=Qt,P.needsUpdate=!0,Ls(P,q,$),P.side=ls,P.needsUpdate=!0,Ls(P,q,$),P.side=Gt):Ls(P,q,$)}this.compile=function(P,q,$=null){$===null&&($=P),m=je.get($),m.init(q),g.push(m),$.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),P!==$&&P.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();const te=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const ve=j.material;if(ve)if(Array.isArray(ve))for(let Pe=0;Pe<ve.length;Pe++){const ke=ve[Pe];Bt(ke,$,j),te.add(ke)}else Bt(ve,$,j),te.add(ve)}),m=g.pop(),te},this.compileAsync=function(P,q,$=null){const te=this.compile(P,q,$);return new Promise(j=>{function ve(){if(te.forEach(function(Pe){fe.get(Pe).currentProgram.isReady()&&te.delete(Pe)}),te.size===0){j(P);return}setTimeout(ve,10)}De.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Pt=null;function Gn(P){Pt&&Pt(P)}function tn(){si.stop()}function us(){si.start()}const si=new C0;si.setAnimationLoop(Gn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(P){Pt=P,Me.setAnimationLoop(P),P===null?si.stop():si.start()},Me.addEventListener("sessionstart",tn),Me.addEventListener("sessionend",us),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(q),q=Me.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,q,C),m=je.get(P,g.length),m.init(q),g.push(m),Z.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),U.setFromProjectionMatrix(Z,Pi,q.reversedDepth),J=this.localClippingEnabled,ee=we.init(this.clippingPlanes,J),p=se.get(P,x.length),p.init(),x.push(p),Me.enabled===!0&&Me.isPresenting===!0){const ve=v.xr.getDepthSensingMesh();ve!==null&&Ps(ve,q,-1/0,v.sortObjects)}Ps(P,q,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(Y,G),qe=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,qe&&Be.addToRenderList(p,P),this.info.render.frame++,ee===!0&&we.beginShadows();const $=m.state.shadowsArray;We.render($,P,q),ee===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=p.opaque,j=p.transmissive;if(m.setupLights(),q.isArrayCamera){const ve=q.cameras;if(j.length>0)for(let Pe=0,ke=ve.length;Pe<ke;Pe++){const Fe=ve[Pe];hs(te,j,P,Fe)}qe&&Be.render(P);for(let Pe=0,ke=ve.length;Pe<ke;Pe++){const Fe=ve[Pe];Hi(p,P,Fe,Fe.viewport)}}else j.length>0&&hs(te,j,P,q),qe&&Be.render(P),Hi(p,P,q);C!==null&&E===0&&(Ze.updateMultisampleRenderTarget(C),Ze.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(v,P,q),Re.resetDefaultState(),_=-1,S=null,g.pop(),g.length>0?(m=g[g.length-1],ee===!0&&we.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Ps(P,q,$,te){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||U.intersectsSprite(P)){te&&ne.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Z);const Pe=K.update(P),ke=P.material;ke.visible&&p.push(P,Pe,ke,$,ne.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||U.intersectsObject(P))){const Pe=K.update(P),ke=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ne.copy(P.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ne.copy(Pe.boundingSphere.center)),ne.applyMatrix4(P.matrixWorld).applyMatrix4(Z)),Array.isArray(ke)){const Fe=Pe.groups;for(let et=0,rt=Fe.length;et<rt;et++){const Ye=Fe[et],wt=ke[Ye.materialIndex];wt&&wt.visible&&p.push(P,Pe,wt,$,ne.z,Ye)}}else ke.visible&&p.push(P,Pe,ke,$,ne.z,null)}}const ve=P.children;for(let Pe=0,ke=ve.length;Pe<ke;Pe++)Ps(ve[Pe],q,$,te)}function Hi(P,q,$,te){const j=P.opaque,ve=P.transmissive,Pe=P.transparent;m.setupLightsView($),ee===!0&&we.setGlobalState(v.clippingPlanes,$),te&&_e.viewport(T.copy(te)),j.length>0&&Qs(j,q,$),ve.length>0&&Qs(ve,q,$),Pe.length>0&&Qs(Pe,q,$),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function hs(P,q,$,te){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[te.id]===void 0&&(m.state.transmissionRenderTarget[te.id]=new Ks(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?Dr:Ui,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const ve=m.state.transmissionRenderTarget[te.id],Pe=te.viewport||T;ve.setSize(Pe.z*v.transmissionResolutionScale,Pe.w*v.transmissionResolutionScale);const ke=v.getRenderTarget(),Fe=v.getActiveCubeFace(),et=v.getActiveMipmapLevel();v.setRenderTarget(ve),v.getClearColor(V),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),qe&&Be.render($);const rt=v.toneMapping;v.toneMapping=Es;const Ye=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),m.setupLightsView(te),ee===!0&&we.setGlobalState(v.clippingPlanes,te),Qs(P,$,te),Ze.updateMultisampleRenderTarget(ve),Ze.updateRenderTargetMipmap(ve),De.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Ot=0,le=q.length;Ot<le;Ot++){const ue=q[Ot],me=ue.object,X=ue.geometry,ye=ue.material,Ne=ue.group;if(ye.side===Gt&&me.layers.test(te.layers)){const Jt=ye.side;ye.side=Qt,ye.needsUpdate=!0,Vo(me,$,te,X,ye,Ne),ye.side=Jt,ye.needsUpdate=!0,wt=!0}}wt===!0&&(Ze.updateMultisampleRenderTarget(ve),Ze.updateRenderTargetMipmap(ve))}v.setRenderTarget(ke,Fe,et),v.setClearColor(V,L),Ye!==void 0&&(te.viewport=Ye),v.toneMapping=rt}function Qs(P,q,$){const te=q.isScene===!0?q.overrideMaterial:null;for(let j=0,ve=P.length;j<ve;j++){const Pe=P[j],ke=Pe.object,Fe=Pe.geometry,et=Pe.group;let rt=Pe.material;rt.allowOverride===!0&&te!==null&&(rt=te),ke.layers.test($.layers)&&Vo(ke,q,$,Fe,rt,et)}}function Vo(P,q,$,te,j,ve){P.onBeforeRender(v,q,$,te,j,ve),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(v,q,$,te,P,ve),j.transparent===!0&&j.side===Gt&&j.forceSinglePass===!1?(j.side=Qt,j.needsUpdate=!0,v.renderBufferDirect($,q,te,j,P,ve),j.side=ls,j.needsUpdate=!0,v.renderBufferDirect($,q,te,j,P,ve),j.side=Gt):v.renderBufferDirect($,q,te,j,P,ve),P.onAfterRender(v,q,$,te,j,ve)}function Ls(P,q,$){q.isScene!==!0&&(q=xe);const te=fe.get(P),j=m.state.lights,ve=m.state.shadowsArray,Pe=j.state.version,ke=ie.getParameters(P,j.state,ve,q,$),Fe=ie.getProgramCacheKey(ke);let et=te.programs;te.environment=P.isMeshStandardMaterial?q.environment:null,te.fog=q.fog,te.envMap=(P.isMeshStandardMaterial?Tt:pt).get(P.envMap||te.environment),te.envMapRotation=te.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,et===void 0&&(P.addEventListener("dispose",ae),et=new Map,te.programs=et);let rt=et.get(Fe);if(rt!==void 0){if(te.currentProgram===rt&&te.lightsStateVersion===Pe)return ri(P,ke),rt}else ke.uniforms=ie.getUniforms(P),P.onBeforeCompile(ke,v),rt=ie.acquireProgram(ke,Fe),et.set(Fe,rt),te.uniforms=ke.uniforms;const Ye=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ye.clippingPlanes=we.uniform),ri(P,ke),te.needsLights=Ds(P),te.lightsStateVersion=Pe,te.needsLights&&(Ye.ambientLightColor.value=j.state.ambient,Ye.lightProbe.value=j.state.probe,Ye.directionalLights.value=j.state.directional,Ye.directionalLightShadows.value=j.state.directionalShadow,Ye.spotLights.value=j.state.spot,Ye.spotLightShadows.value=j.state.spotShadow,Ye.rectAreaLights.value=j.state.rectArea,Ye.ltc_1.value=j.state.rectAreaLTC1,Ye.ltc_2.value=j.state.rectAreaLTC2,Ye.pointLights.value=j.state.point,Ye.pointLightShadows.value=j.state.pointShadow,Ye.hemisphereLights.value=j.state.hemi,Ye.directionalShadowMap.value=j.state.directionalShadowMap,Ye.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ye.spotShadowMap.value=j.state.spotShadowMap,Ye.spotLightMatrix.value=j.state.spotLightMatrix,Ye.spotLightMap.value=j.state.spotLightMap,Ye.pointShadowMap.value=j.state.pointShadowMap,Ye.pointShadowMatrix.value=j.state.pointShadowMatrix),te.currentProgram=rt,te.uniformsList=null,rt}function Mu(P){if(P.uniformsList===null){const q=P.currentProgram.getUniforms();P.uniformsList=Gl.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function ri(P,q){const $=fe.get(P);$.outputColorSpace=q.outputColorSpace,$.batching=q.batching,$.batchingColor=q.batchingColor,$.instancing=q.instancing,$.instancingColor=q.instancingColor,$.instancingMorph=q.instancingMorph,$.skinning=q.skinning,$.morphTargets=q.morphTargets,$.morphNormals=q.morphNormals,$.morphColors=q.morphColors,$.morphTargetsCount=q.morphTargetsCount,$.numClippingPlanes=q.numClippingPlanes,$.numIntersection=q.numClipIntersection,$.vertexAlphas=q.vertexAlphas,$.vertexTangents=q.vertexTangents,$.toneMapping=q.toneMapping}function Ya(P,q,$,te,j){q.isScene!==!0&&(q=xe),Ze.resetTextureUnits();const ve=q.fog,Pe=te.isMeshStandardMaterial?q.environment:null,ke=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:kn,Fe=(te.isMeshStandardMaterial?Tt:pt).get(te.envMap||Pe),et=te.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,rt=!!$.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ye=!!$.morphAttributes.position,wt=!!$.morphAttributes.normal,Ot=!!$.morphAttributes.color;let le=Es;te.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(le=v.toneMapping);const ue=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,me=ue!==void 0?ue.length:0,X=fe.get(te),ye=m.state.lights;if(ee===!0&&(J===!0||P!==S)){const vt=P===S&&te.id===_;we.setState(te,P,vt)}let Ne=!1;te.version===X.__version?(X.needsLights&&X.lightsStateVersion!==ye.state.version||X.outputColorSpace!==ke||j.isBatchedMesh&&X.batching===!1||!j.isBatchedMesh&&X.batching===!0||j.isBatchedMesh&&X.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&X.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&X.instancing===!1||!j.isInstancedMesh&&X.instancing===!0||j.isSkinnedMesh&&X.skinning===!1||!j.isSkinnedMesh&&X.skinning===!0||j.isInstancedMesh&&X.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&X.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&X.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&X.instancingMorph===!1&&j.morphTexture!==null||X.envMap!==Fe||te.fog===!0&&X.fog!==ve||X.numClippingPlanes!==void 0&&(X.numClippingPlanes!==we.numPlanes||X.numIntersection!==we.numIntersection)||X.vertexAlphas!==et||X.vertexTangents!==rt||X.morphTargets!==Ye||X.morphNormals!==wt||X.morphColors!==Ot||X.toneMapping!==le||X.morphTargetsCount!==me)&&(Ne=!0):(Ne=!0,X.__version=te.version);let Jt=X.currentProgram;Ne===!0&&(Jt=Ls(te,q,j));let pn=!1,Ke=!1,at=!1;const Je=Jt.getUniforms(),lt=X.uniforms;if(_e.useProgram(Jt.program)&&(pn=!0,Ke=!0,at=!0),te.id!==_&&(_=te.id,Ke=!0),pn||S!==P){_e.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Je.setValue(z,"projectionMatrix",P.projectionMatrix),Je.setValue(z,"viewMatrix",P.matrixWorldInverse);const Wt=Je.map.cameraPosition;Wt!==void 0&&Wt.setValue(z,oe.setFromMatrixPosition(P.matrixWorld)),Ue.logarithmicDepthBuffer&&Je.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Je.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Ke=!0,at=!0)}if(j.isSkinnedMesh){Je.setOptional(z,j,"bindMatrix"),Je.setOptional(z,j,"bindMatrixInverse");const vt=j.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),Je.setValue(z,"boneTexture",vt.boneTexture,Ze))}j.isBatchedMesh&&(Je.setOptional(z,j,"batchingTexture"),Je.setValue(z,"batchingTexture",j._matricesTexture,Ze),Je.setOptional(z,j,"batchingIdTexture"),Je.setValue(z,"batchingIdTexture",j._indirectTexture,Ze),Je.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&Je.setValue(z,"batchingColorTexture",j._colorsTexture,Ze));const Ft=$.morphAttributes;if((Ft.position!==void 0||Ft.normal!==void 0||Ft.color!==void 0)&&be.update(j,$,Jt),(Ke||X.receiveShadow!==j.receiveShadow)&&(X.receiveShadow=j.receiveShadow,Je.setValue(z,"receiveShadow",j.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(lt.envMap.value=Fe,lt.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&q.environment!==null&&(lt.envMapIntensity.value=q.environmentIntensity),Ke&&(Je.setValue(z,"toneMappingExposure",v.toneMappingExposure),X.needsLights&&Ka(lt,at),ve&&te.fog===!0&&pe.refreshFogUniforms(lt,ve),pe.refreshMaterialUniforms(lt,te,O,B,m.state.transmissionRenderTarget[P.id]),Gl.upload(z,Mu(X),lt,Ze)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Gl.upload(z,Mu(X),lt,Ze),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Je.setValue(z,"center",j.center),Je.setValue(z,"modelViewMatrix",j.modelViewMatrix),Je.setValue(z,"normalMatrix",j.normalMatrix),Je.setValue(z,"modelMatrix",j.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const vt=te.uniformsGroups;for(let Wt=0,Mn=vt.length;Wt<Mn;Wt++){const jn=vt[Wt];$e.update(jn,Jt),$e.bind(jn,Jt)}}return Jt}function Ka(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function Ds(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,q,$){const te=fe.get(P);te.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),fe.get(P.texture).__webglTexture=q,fe.get(P.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:$,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,q){const $=fe.get(P);$.__webglFramebuffer=q,$.__useDefaultFramebuffer=q===void 0};const er=z.createFramebuffer();this.setRenderTarget=function(P,q=0,$=0){C=P,w=q,E=$;let te=!0,j=null,ve=!1,Pe=!1;if(P){const Fe=fe.get(P);if(Fe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(z.FRAMEBUFFER,null),te=!1;else if(Fe.__webglFramebuffer===void 0)Ze.setupRenderTarget(P);else if(Fe.__hasExternalTextures)Ze.rebindTextures(P,fe.get(P.texture).__webglTexture,fe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ye=P.depthTexture;if(Fe.__boundDepthTexture!==Ye){if(Ye!==null&&fe.has(Ye)&&(P.width!==Ye.image.width||P.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(P)}}const et=P.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Pe=!0);const rt=fe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(rt[q])?j=rt[q][$]:j=rt[q],ve=!0):P.samples>0&&Ze.useMultisampledRTT(P)===!1?j=fe.get(P).__webglMultisampledFramebuffer:Array.isArray(rt)?j=rt[$]:j=rt,T.copy(P.viewport),R.copy(P.scissor),N=P.scissorTest}else T.copy(D).multiplyScalar(O).floor(),R.copy(W).multiplyScalar(O).floor(),N=ce;if($!==0&&(j=er),_e.bindFramebuffer(z.FRAMEBUFFER,j)&&te&&_e.drawBuffers(P,j),_e.viewport(T),_e.scissor(R),_e.setScissorTest(N),ve){const Fe=fe.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Fe.__webglTexture,$)}else if(Pe){const Fe=q;for(let et=0;et<P.textures.length;et++){const rt=fe.get(P.textures[et]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+et,rt.__webglTexture,$,Fe)}}else if(P!==null&&$!==0){const Fe=fe.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fe.__webglTexture,$)}_=-1},this.readRenderTargetPixels=function(P,q,$,te,j,ve,Pe,ke=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=fe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe){_e.bindFramebuffer(z.FRAMEBUFFER,Fe);try{const et=P.textures[ke],rt=et.format,Ye=et.type;if(!Ue.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-te&&$>=0&&$<=P.height-j&&(P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ke),z.readPixels(q,$,te,j,He.convert(rt),He.convert(Ye),ve))}finally{const et=C!==null?fe.get(C).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(P,q,$,te,j,ve,Pe,ke=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=fe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pe!==void 0&&(Fe=Fe[Pe]),Fe)if(q>=0&&q<=P.width-te&&$>=0&&$<=P.height-j){_e.bindFramebuffer(z.FRAMEBUFFER,Fe);const et=P.textures[ke],rt=et.format,Ye=et.type;if(!Ue.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const wt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.bufferData(z.PIXEL_PACK_BUFFER,ve.byteLength,z.STREAM_READ),P.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ke),z.readPixels(q,$,te,j,He.convert(rt),He.convert(Ye),0);const Ot=C!==null?fe.get(C).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,Ot);const le=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await i1(z,le,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ve),z.deleteBuffer(wt),z.deleteSync(le),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,q=null,$=0){const te=Math.pow(2,-$),j=Math.floor(P.image.width*te),ve=Math.floor(P.image.height*te),Pe=q!==null?q.x:0,ke=q!==null?q.y:0;Ze.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Pe,ke,j,ve),_e.unbindTexture()};const Is=z.createFramebuffer(),ds=z.createFramebuffer();this.copyTextureToTexture=function(P,q,$=null,te=null,j=0,ve=null){ve===null&&(j!==0?(Ta("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=j,j=0):ve=0);let Pe,ke,Fe,et,rt,Ye,wt,Ot,le;const ue=P.isCompressedTexture?P.mipmaps[ve]:P.image;if($!==null)Pe=$.max.x-$.min.x,ke=$.max.y-$.min.y,Fe=$.isBox3?$.max.z-$.min.z:1,et=$.min.x,rt=$.min.y,Ye=$.isBox3?$.min.z:0;else{const Ft=Math.pow(2,-j);Pe=Math.floor(ue.width*Ft),ke=Math.floor(ue.height*Ft),P.isDataArrayTexture?Fe=ue.depth:P.isData3DTexture?Fe=Math.floor(ue.depth*Ft):Fe=1,et=0,rt=0,Ye=0}te!==null?(wt=te.x,Ot=te.y,le=te.z):(wt=0,Ot=0,le=0);const me=He.convert(q.format),X=He.convert(q.type);let ye;q.isData3DTexture?(Ze.setTexture3D(q,0),ye=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ze.setTexture2DArray(q,0),ye=z.TEXTURE_2D_ARRAY):(Ze.setTexture2D(q,0),ye=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);const Ne=z.getParameter(z.UNPACK_ROW_LENGTH),Jt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),pn=z.getParameter(z.UNPACK_SKIP_PIXELS),Ke=z.getParameter(z.UNPACK_SKIP_ROWS),at=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ue.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ue.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,et),z.pixelStorei(z.UNPACK_SKIP_ROWS,rt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ye);const Je=P.isDataArrayTexture||P.isData3DTexture,lt=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){const Ft=fe.get(P),vt=fe.get(q),Wt=fe.get(Ft.__renderTarget),Mn=fe.get(vt.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Wt.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let jn=0;jn<Fe;jn++)Je&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fe.get(P).__webglTexture,j,Ye+jn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fe.get(q).__webglTexture,ve,le+jn)),z.blitFramebuffer(et,rt,Pe,ke,wt,Ot,Pe,ke,z.DEPTH_BUFFER_BIT,z.NEAREST);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||P.isRenderTargetTexture||fe.has(P)){const Ft=fe.get(P),vt=fe.get(q);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Is),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,ds);for(let Wt=0;Wt<Fe;Wt++)Je?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.__webglTexture,j,Ye+Wt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ft.__webglTexture,j),lt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vt.__webglTexture,ve,le+Wt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,ve),j!==0?z.blitFramebuffer(et,rt,Pe,ke,wt,Ot,Pe,ke,z.COLOR_BUFFER_BIT,z.NEAREST):lt?z.copyTexSubImage3D(ye,ve,wt,Ot,le+Wt,et,rt,Pe,ke):z.copyTexSubImage2D(ye,ve,wt,Ot,et,rt,Pe,ke);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else lt?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(ye,ve,wt,Ot,le,Pe,ke,Fe,me,X,ue.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(ye,ve,wt,Ot,le,Pe,ke,Fe,me,ue.data):z.texSubImage3D(ye,ve,wt,Ot,le,Pe,ke,Fe,me,X,ue):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ve,wt,Ot,Pe,ke,me,X,ue.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ve,wt,Ot,ue.width,ue.height,me,ue.data):z.texSubImage2D(z.TEXTURE_2D,ve,wt,Ot,Pe,ke,me,X,ue);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ne),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Jt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,pn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),z.pixelStorei(z.UNPACK_SKIP_IMAGES,at),ve===0&&q.generateMipmaps&&z.generateMipmap(ye),_e.unbindTexture()},this.initRenderTarget=function(P){fe.get(P).__webglFramebuffer===void 0&&Ze.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ze.setTextureCube(P,0):P.isData3DTexture?Ze.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ze.setTexture2DArray(P,0):Ze.setTexture2D(P,0),_e.unbindTexture()},this.resetState=function(){w=0,E=0,C=null,_e.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}const tM=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Rm,AddEquation:Hs,AddOperation:wm,AdditiveBlending:Ii,AgXToneMapping:Pm,AlphaFormat:md,AlwaysCompare:Wm,AlwaysDepth:ba,AlwaysStencilFunc:zh,AnimationClip:M0,ArcCurve:o0,ArrayCamera:R0,AttachedBindMode:Ih,BackSide:Qt,BasicDepthPacking:Nm,Bone:Ld,BooleanKeyframeTrack:Ur,Box3:cs,BoxGeometry:ti,BufferAttribute:fn,BufferGeometry:Ct,ByteType:hd,Cache:ts,Camera:Td,CanvasTexture:r0,CatmullRomCurve3:To,CineonToneMapping:Am,CircleGeometry:Oo,ClampToEdgeWrapping:ws,Color:Xe,ColorKeyframeTrack:Vd,ColorManagement:At,ConeGeometry:ou,ConstantAlphaFactor:Mm,ConstantColorFactor:ym,CubeCamera:e0,CubeReflectionMapping:_r,CubeRefractionMapping:Mr,CubeTexture:Ad,CubeUVReflectionMapping:za,CubicBezierCurve:Nd,CubicBezierCurve3:a0,CubicInterpolant:v0,CullFaceBack:Ph,CullFaceFront:rm,CullFaceNone:sm,Curve:Bi,CurvePath:c0,CustomBlending:od,CustomToneMapping:Cm,CylinderGeometry:qt,Data3DTexture:Km,DataArrayTexture:bd,DataTexture:Fo,DataUtils:Zm,DefaultLoadingManager:S0,DepthFormat:yo,DepthStencilFormat:_o,DepthTexture:Dd,DetachedBindMode:Dm,DirectionalLight:Ro,DiscreteInterpolant:y0,DoubleSide:Gt,DstAlphaFactor:pm,DstColorFactor:gm,DynamicDrawUsage:Rs,EllipseCurve:au,EqualCompare:Bm,EqualDepth:Ql,EquirectangularReflectionMapping:ic,EquirectangularRefractionMapping:sc,Euler:Tn,EventDispatcher:Ir,ExternalTexture:Id,FileLoader:Hd,Float32BufferAttribute:ht,FloatType:di,FrontSide:ls,Frustum:ru,GLSL3:Oh,GreaterCompare:Vm,GreaterDepth:tc,GreaterEqualCompare:Gm,GreaterEqualDepth:ec,Group:It,HalfFloatType:Dr,HemisphereLight:Gd,IcosahedronGeometry:wr,ImageBitmapLoader:A0,ImageLoader:w0,ImageUtils:jm,InstancedBufferAttribute:Aa,InstancedBufferGeometry:T0,InstancedMesh:Ni,IntType:Jc,InterleavedBuffer:Cd,InterleavedBufferAttribute:Eo,Interpolant:ko,InterpolateDiscrete:Mo,InterpolateLinear:bo,InterpolateSmooth:Vl,KeepStencilOp:hr,KeyframeTrack:_i,LatheGeometry:Ha,Layers:Sd,LessCompare:km,LessDepth:$l,LessEqualCompare:_d,LessEqualDepth:js,Light:Ga,Line:zo,LineBasicMaterial:$s,LineCurve:Fd,LineCurve3:l0,LineLoop:s0,LineSegments:Ba,LinearFilter:En,LinearInterpolant:x0,LinearMipmapLinearFilter:Ci,LinearMipmapNearestFilter:la,LinearSRGBColorSpace:kn,LinearToneMapping:Em,LinearTransfer:Sa,Loader:Fr,LoaderUtils:ho,LoadingManager:b0,Material:pi,MathUtils:Se,Matrix3:Mt,Matrix4:gt,MaxEquation:um,Mesh:ft,MeshBasicMaterial:yt,MeshDepthMaterial:p0,MeshDistanceMaterial:m0,MeshPhysicalMaterial:Vi,MeshStandardMaterial:Rt,MinEquation:cm,MirroredRepeatWrapping:go,MixOperation:Sm,MultiplyBlending:Dh,MultiplyOperation:ld,NearestFilter:On,NearestMipmapLinearFilter:ao,NearestMipmapNearestFilter:ud,NeutralToneMapping:Lm,NeverCompare:Om,NeverDepth:Zl,NoBlending:ss,NoColorSpace:Ms,NoToneMapping:Es,NormalAnimationBlendMode:Im,NormalBlending:vr,NotEqualCompare:Hm,NotEqualDepth:nc,NumberKeyframeTrack:Tr,Object3D:Ut,ObjectSpaceNormalMap:zm,OctahedronGeometry:La,OneFactor:ad,OneMinusConstantAlphaFactor:bm,OneMinusConstantColorFactor:_m,OneMinusDstAlphaFactor:mm,OneMinusDstColorFactor:vm,OneMinusSrcAlphaFactor:Ma,OneMinusSrcColorFactor:fm,OrthographicCamera:uu,PCFShadowMap:rd,PCFSoftShadowMap:om,PMREMGenerator:Oc,Path:Vh,PerspectiveCamera:Un,Plane:Vs,PlaneGeometry:on,PointLight:zc,Points:br,PointsMaterial:Js,PolyhedronGeometry:Va,PropertyBinding:kt,QuadraticBezierCurve:zd,QuadraticBezierCurve3:Od,Quaternion:An,QuaternionKeyframeTrack:Ar,QuaternionLinearInterpolant:_0,RED_GREEN_RGTC2_Format:Lc,RED_RGTC1_Format:Cc,REVISION:Kc,RGBADepthPacking:Fm,RGBAFormat:qn,RGBAIntegerFormat:tu,RGBA_ASTC_10x10_Format:Sc,RGBA_ASTC_10x5_Format:_c,RGBA_ASTC_10x6_Format:Mc,RGBA_ASTC_10x8_Format:bc,RGBA_ASTC_12x10_Format:wc,RGBA_ASTC_12x12_Format:Ec,RGBA_ASTC_4x4_Format:dc,RGBA_ASTC_5x4_Format:fc,RGBA_ASTC_5x5_Format:pc,RGBA_ASTC_6x5_Format:mc,RGBA_ASTC_6x6_Format:gc,RGBA_ASTC_8x5_Format:vc,RGBA_ASTC_8x6_Format:xc,RGBA_ASTC_8x8_Format:yc,RGBA_BPTC_Format:Tc,RGBA_ETC2_EAC_Format:hc,RGBA_PVRTC_2BPPV1_Format:lc,RGBA_PVRTC_4BPPV1_Format:ac,RGBA_S3TC_DXT1_Format:ua,RGBA_S3TC_DXT3_Format:ha,RGBA_S3TC_DXT5_Format:da,RGBFormat:gd,RGB_BPTC_SIGNED_Format:Ac,RGB_BPTC_UNSIGNED_Format:Rc,RGB_ETC1_Format:cc,RGB_ETC2_Format:uc,RGB_PVRTC_2BPPV1_Format:oc,RGB_PVRTC_4BPPV1_Format:rc,RGB_S3TC_DXT1_Format:ca,RGFormat:vd,RGIntegerFormat:eu,Ray:ka,RedFormat:Oa,RedIntegerFormat:Qc,ReinhardToneMapping:Tm,RenderTarget:Ym,RepeatWrapping:yi,ReverseSubtractEquation:lm,RingGeometry:Fi,SIGNED_RED_GREEN_RGTC2_Format:Dc,SIGNED_RED_RGTC1_Format:Pc,SRGBColorSpace:un,SRGBTransfer:Vt,Scene:Rd,ShaderChunk:bt,ShaderLib:Ti,ShaderMaterial:Pn,Shape:Bd,ShapeGeometry:lu,ShapeUtils:uo,ShortType:dd,Skeleton:su,SkinnedMesh:i0,Source:nu,Sphere:ki,SphereGeometry:xn,SplineCurve:kd,SpotLight:E0,Sprite:Pd,SpriteMaterial:iu,SrcAlphaFactor:Jl,SrcAlphaSaturateFactor:xm,SrcColorFactor:dm,StaticDrawUsage:Uc,StringKeyframeTrack:Nr,SubtractEquation:am,SubtractiveBlending:Lh,TangentSpaceNormalMap:yd,Texture:dn,TextureLoader:cu,TorusGeometry:hn,Triangle:$n,TriangleFanDrawMode:Ic,TriangleStripDrawMode:xd,TrianglesDrawMode:Um,TubeGeometry:Er,UVMapping:cd,Uint16BufferAttribute:wd,Uint32BufferAttribute:Ed,UniformsLib:Le,UniformsUtils:Qm,UnsignedByteType:Ui,UnsignedInt101111Type:pd,UnsignedInt248Type:xo,UnsignedInt5999Type:fd,UnsignedIntType:Ys,UnsignedShort4444Type:Zc,UnsignedShort5551Type:$c,UnsignedShortType:vo,VSMShadowMap:Ki,Vector2:Ee,Vector3:F,Vector4:Dt,VectorKeyframeTrack:Rr,WebGLCoordinateSystem:Pi,WebGLCubeRenderTarget:t0,WebGLRenderTarget:Ks,WebGLRenderer:N0,WebGLUtils:U0,WebGPUCoordinateSystem:wa,WebXRController:Hl,WrapAroundEnding:Fh,ZeroCurvatureEnding:Uh,ZeroFactor:hm,ZeroSlopeEnding:Nh,createCanvasElement:qm},Symbol.toStringTag,{value:"Module"}));function nM(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ct;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let y=0;y<d.count;++y)h.push(d.getX(y)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Up(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let M=0;M<o[u].length;++M)d.push(o[u][M][f]);const y=Up(d);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(y)}}return l}function Up(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new fn(o,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=u.count;f<d;f++)for(let y=0;y<t;y++){const M=u.getComponent(f,y);a.setComponent(f+h,y,M)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function iM(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const a=Object.keys(i.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let x=0,g=a.length;x<g;x++){const v=a[x],b=i.attributes[v];l[v]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);const w=i.morphAttributes[v];w&&(c[v]||(c[v]=[]),w.forEach((E,C)=>{const _=new E.array.constructor(E.count*E.itemSize);c[v][C]=new E.constructor(_,E.itemSize,E.normalized)}))}const d=e*.5,y=Math.log10(1/e),M=Math.pow(10,y),p=d*M;for(let x=0;x<r;x++){const g=n?n.getX(x):x;let v="";for(let b=0,w=a.length;b<w;b++){const E=a[b],C=i.getAttribute(E),_=C.itemSize;for(let S=0;S<_;S++)v+=`${~~(C[h[S]](g)*M+p)},`}if(v in t)u.push(t[v]);else{for(let b=0,w=a.length;b<w;b++){const E=a[b],C=i.getAttribute(E),_=i.morphAttributes[E],S=C.itemSize,T=l[E],R=c[E];for(let N=0;N<S;N++){const V=h[N],L=f[N];if(T[L](o,C[V](g)),_)for(let k=0,B=_.length;k<B;k++)R[k][L](o,_[k][V](g))}}t[v]=o,u.push(o),o++}}const m=i.clone();for(const x in i.attributes){const g=l[x];if(m.setAttribute(x,new g.constructor(g.array.slice(0,o*g.itemSize),g.itemSize,g.normalized)),x in c)for(let v=0;v<c[x].length;v++){const b=c[x][v];m.morphAttributes[x][v]=new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)}}return m.setIndex(u),m}function Np(i,e){if(e===Um)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ic||e===xd){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Ic)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const ea=new F;function ai(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ea.copy(e),ea[n]=0,ea.normalize();const c=.5*o/(o+a),u=1-ea.angleTo(i)/l;return Math.sign(ea[t])===1?u*c:a/(o+a)+c+c*(1-u)}class Yd extends ti{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new F,c=new F,u=new F(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,y=h.length/6,M=new F,p=.5/o;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/y)){case 0:M.set(1,0,0),d[x+0]=ai(M,c,"z","y",r,n),d[x+1]=1-ai(M,c,"y","z",r,t);break;case 1:M.set(-1,0,0),d[x+0]=1-ai(M,c,"z","y",r,n),d[x+1]=1-ai(M,c,"y","z",r,t);break;case 2:M.set(0,1,0),d[x+0]=1-ai(M,c,"x","z",r,e),d[x+1]=ai(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),d[x+0]=1-ai(M,c,"x","z",r,e),d[x+1]=1-ai(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),d[x+0]=1-ai(M,c,"x","y",r,e),d[x+1]=1-ai(M,c,"y","x",r,t);break;case 5:M.set(0,0,-1),d[x+0]=ai(M,c,"x","y",r,e),d[x+1]=1-ai(M,c,"y","x",r,t);break}}static fromJSON(e){return new Yd(e.width,e.height,e.depth,e.segments,e.radius)}}const Q=(...i)=>new F(...i),Wl=1495978707e-1,jt=946073e7,Da=299792.458,Nn=44e5,sM=new Map([[.387,.51],[.723,.75],[1.52,1.25]]),Kd=i=>Nn*(sM.get(i)??i**.43),rn=[],he={},kc=["近地轨道","太阳系","卫星与矮行星","星际航程","银河与河外"];let Wa=0;function zt(i,e,t,n,s,r,o=3.05){const a={id:i,name:e,kind:t,r:n,p:s,info:r,section:Wa,view:o,delta:Q()};return rn.push(a),he[i]=a,s}zt("station","天宫空间站","空间站",.022,Q(),"天和核心舱连接问天和梦天实验舱，构成 T 字形的中国空间站。沿太阳翼飞到背面，能看到对接的飞船。",2.55);const F0=zt("earth","地球","行星",6371,Q(1740,-6420,-1320),"薄薄的蓝色大气层把海洋和太空隔开。极地上空有流动的极光，热带海面上有旋转的台风和短暂照亮云层的雷暴。");zt("moon","月球","卫星",1737,F0.clone().add(Q(-.72,-.25,1).setLength(35500)),"月海是古老的玄武岩平原。月球自转一周的时间和绕地球公转一周相同。");Wa++;const z0=zt("sun","太阳","恒星",696340,F0.clone().add(Q(-.48,0,-1).setLength(Nn)),"黑子是磁场强烈、温度较低的区域。沿日面边缘看，弧形的日珥和突然变亮的耀斑都与磁场活动有关。",3.15);function ii(i,e,t=0){return Q(Math.cos(e),t,Math.sin(e)).setLength(Kd(i)).add(z0)}zt("mercury","水星","行星",2440,ii(.387,-.7,.04),"最靠近太阳的行星。斑驳的撞击坑之间，巨大的陡崖记录了水星冷却收缩的历史。");zt("venus","金星","行星",6052,ii(.723,2.6),"浓密的二氧化碳大气和硫酸云包住了金星。它自转的方向与地球相反。");zt("mars","火星","行星",3390,ii(1.52,-.28),"氧化铁让沙土呈现红色。赤道附近横贯数千公里的水手峡谷在太空中也清晰可见。");zt("belt","小行星带","岩石群",.6,ii(2.68,1.2),"火星和木星之间散布着早期太阳系的残余岩块。这里提高了局部密度，方便穿行观察。",4);const du=zt("jupiter","木星","行星",69911,ii(5.2,-1.95),"浅色的带和暗色的条纹是不同高度的云层。南半球的大红斑是一场持续了数百年的风暴。",2.78),rM=zt("saturn","土星","行星",58232,ii(9.58,2.2,.06),"无数冰粒组成了土星环。A 环和 B 环之间的深色缝隙叫卡西尼环缝。",4.35);zt("uranus","天王星","行星",25362,ii(19.2,-.96),"自转轴几乎躺在公转平面内。甲烷吸收了红光，留下淡淡的蓝绿色。");zt("neptune","海王星","行星",24622,ii(30,1.45),"太阳系最外侧的行星。冰巨星的大气层里吹着超音速的风。");Wa++;function Xa(i,e,t,n,s,r,o,a){zt(i,e,"卫星",t,Q(r,o,1).setLength(s).add(n),a)}Xa("io","木卫一",1822,du,115e3,-.69,.26,"木星和邻近卫星的引力反复拉伸它的内部，驱动密集的火山活动。");Xa("europa","木卫二",1561,du,126e3,.58,.24,"交错的裂纹横跨冰壳。冰壳下面可能有一个全球性的咸水海洋。");Xa("ganymede","木卫三",2634,du,14e4,-.45,-.24,"太阳系最大的卫星，比水星还大，也拥有自己的磁场。");Xa("callisto","木卫四",2410,du,148e3,.42,-.28,"古老的表面布满撞击坑，巨大的多环盆地保留着早期撞击的痕迹。");Xa("titan","土卫六",2575,rM,176e3,.7,.24,"金色雾霾下，液态甲烷和乙烷汇成湖海，甲烷也会像地球上的水一样落成雨。");zt("ceres","谷神星","矮行星",470,ii(2.77,.2),"小行星带里最大的天体。奥卡托坑中明亮的斑点是盐类沉积。");zt("pluto","冥王星","矮行星",1188,ii(39.5,-2.7,.2),"心形的汤博区内有广阔的氮冰平原。新视野号在 2015 年飞掠了它。");zt("haumea","妊神星","矮行星",800,ii(43.2,.42,-.33),"高速自转让它呈现出细长的椭球形状。环和两颗卫星围绕着它。表面为艺术想象。");zt("makemake","鸟神星","矮行星",715,ii(45.7,1.9,.44),"位于柯伊伯带，表面有冻结的甲烷。这里用艺术模型表现它的红褐色外观。");zt("eris","阋神星","矮行星",1163,ii(67.8,-1.5,-.6),"它的质量超过冥王星，轨道倾角很大。明亮的冰面为艺术想象。");Wa++;zt("voyager","旅行者 1 号","探测器",.003,Q(.31,.52,-1).setLength(Da*86400).add(z0),"1977 年发射，2012 年进入星际空间。以约 17 km/s 飞离太阳，抵达后自动跟飞。天线下方的金唱片收录了地球的声音、图像和问候。",2.45);const O0=zt("tris","三体星","行星",8440,Q(-.53,.13,-1).setLength(4.37*jt),"虚构的三日世界。明亮的经纬线是跨越大陆的信息网络，极地的晶塔把光脉冲传向轨道上的实验场。行星沿起伏的轨道绕三颗恒星的共同中心公转。");zt("tri","智子实验场","科幻场景",.012,O0.clone().add(Q(0,8480,0)),"在三体星极地上空，观测者通过面部光纹传递信号。启动实验，抬头看质子铺满天空，或从轨道观察包裹整颗行星的电路。",2.35);for(const[i,e,t]of[["alpha","南门二 A",85e4],["beta","南门二 B",6e5],["proxima","比邻星",107e3]])zt(i,e,"恒星",t,O0.clone(),"半人马座 α 是离太阳最近的恒星系统。A 和 B 组成双星，比邻星是一颗红矮星。这里为三日同天的虚构布局。");zt("sirius","天狼星","恒星",119e4,Q(.82,.47,-1).setLength(8.6*jt),"大犬座的双星系统。主星是地球夜空中最亮的恒星，伴星是一颗白矮星。");zt("vega","织女星","恒星",164e4,Q(-.19,.38,1).setLength(25*jt),"天琴座的蓝白色亮星，与牛郎星、天津四一起组成夏季大三角。");Wa++;const k0=Q(-26e3*jt,0,0);zt("milky","银河系","棒旋星系",5e4*jt,k0,"太阳在猎户臂上，距银心约 2.6 万光年。金色信标标出了太阳系，向中心飞行可以接近人马座 A*。",2.35);zt("hole","人马座 A*","超大质量黑洞",127e5,k0,"银河系中心的黑洞，质量约为太阳的四百万倍。这里假想它拥有明亮的吸积盘，背面的光弯曲到黑洞上下方。",9.1);zt("m31","仙女座星系","M31",105e3*jt,Q(.52,-.23,-1).setLength(25e5*jt),"与银河系同属本星系群。紫外观测突出了环状旋臂上大量年轻炽热的恒星。");zt("heic0506a","涡状星系","M51",38e3*jt,Q(-.34,.26,-1).setLength(23e6*jt),"蓝色旋臂上点缀着粉色恒星形成区。跟随一条旋臂，可以找到与它相互作用的伴星系。");zt("opo0328a","草帽星系","M104",25e3*jt,Q(.87,.12,.44).setLength(29e6*jt),"我们几乎从侧面看着这个星系。一道深色尘埃带横在明亮的中央隆起前方。");zt("heic0602a","风车星系","M101",85e3*jt,Q(-.67,-.32,.98).setLength(21e6*jt),"从正面看，旋臂明显不对称。明亮的蓝色星团沿着旋臂分布。");zt("horizon","宇宙的尽头","空间形态想象",1e6*jt,Q(.05,.03,-1).setLength(46e9*jt),"可观测宇宙的视界由光传播的时间决定。它并非已发现的实体边界。这里用三种几何模型想象视界之外，距离仅作演示。");function Qn(i){for(const[e,t]of[[jt*1e6,"百万光年"],[jt,"光年"],[Da*86400,"光日"],[Wl,"AU"],[1e4,"万公里"],[1,"km"],[.001,"m"]])if(i>=e*.99999||e===.001)return(i/e).toLocaleString("en-US",{maximumFractionDigits:i/e<10?2:1})+" "+t}const dt=15001320,Qe=9543342,Yt=1516082,Hn=13144133,Bc=14495780;function Kt(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new r0(n);return s.colorSpace=un,s.anisotropy=4,s}const As=i=>new yt({color:i});function mi(){const i=new Map,e=new It;function t(c,u,h,f,d,y=0,M=0,p=0){const m=c.index?c.toNonIndexed():c;m.rotateX(y).rotateY(M).rotateZ(p).translate(h,f,d),i.has(u)||i.set(u,[]),i.get(u).push(m)}const n=(c,u,h,f,...d)=>t(new ti(u,h,f),c,...d),s=(c,u,h,f,d,...y)=>t(new Yd(u,h,f,2,d),c,...y),r=(c,u,h,...f)=>t(new qt(u,u,h,24),c,...f),o=(c,u,h,f,...d)=>t(new xn(1,24,16).scale(u,h,f),c,...d);function a(c,u,h,f){const d=Q(...h),y=Q(...f),M=y.clone().sub(d),p=new qt(u,u,M.length(),8);p.applyQuaternion(new An().setFromUnitVectors(Q(0,1),M.normalize())),t(p,c,...d.lerp(y,.5))}function l(){for(const[c,u]of i){const h=c.isMaterial?c:new Rt({color:c,roughness:c===Hn?.31:.59,metalness:c===Hn?.45:.16});e.add(new ft(nM(u),h))}return e}return{put:t,box:n,pad:s,cyl:r,ball:o,rod:a,end:l}}const Nt=Math.PI/2;function Jd(i,e,t,n){i.fillStyle="#eb2119",i.fillRect(e,t,n,n*2/3),i.fillStyle="#ffdf41";for(const[s,r,o]of[[.17,.17,.1],[.34,.064,.039],[.41,.145,.039],[.41,.242,.039],[.34,.325,.039]]){i.beginPath();for(let a=0;a<10;a++){let l=a*Math.PI/5-Nt,c=n*o*(a%2?.42:1);i.lineTo(e+s*n+Math.cos(l)*c,t+r*n+Math.sin(l)*c)}i.fill()}}function oM(){return new Rt({roughness:.5,metalness:.12,map:Kt(1024,512,i=>{i.fillStyle="#e6e8ea",i.fillRect(0,0,1024,512);for(let e=0;e<16;e++)for(let t=0;t<6;t++){const n=(e*37+t*61)%11,s=e*64,r=t*512/6,o=512/6;i.fillStyle=n<2?"#d3d8dd":n<4?"#dfe2e4":n===5?"#f2f2ef":"#e6e8ea",i.fillRect(s,r,64,o),i.strokeStyle="#9aa4af",i.lineWidth=2,i.strokeRect(s,r,64,o),i.fillStyle="#a9b2bb";for(const a of[7,57])for(const l of[8,o-8])i.fillRect(s+a-1,r+l-1,3,3);n===7&&(i.strokeStyle="#77828e",i.strokeRect(s+15,r+20,34,o-40)),n===9&&(i.fillStyle="#c39a4e",i.fillRect(s+12,r+26,40,9))}})})}function aM(){const{box:i,cyl:e,ball:t,rod:n,put:s,end:r}=mi(),o=oM(),a=new Rt({map:Kt(256,512,p=>{p.fillStyle="#8590b7",p.fillRect(0,0,256,512);for(let m=0;m<12;m++)for(let x=0;x<40;x++)p.fillStyle=["#243874","#263992","#1b2861","#304783"][(m*17+x*3)%4],p.fillRect(m*21+2,x*12.7+2,20.4,11.8);p.fillStyle="#c7b68c";for(let m=1;m<5;m++)p.fillRect(0,m*102,256,3)}),metalness:.26,roughness:.42,emissive:726852}),l=new yt({map:Kt(512,128,p=>{p.fillStyle="#e5e5e4",p.fillRect(0,0,512,128),Jd(p,8,11,156),p.fillStyle="#161c35",p.font="bold 59px sans-serif",p.fillText("中国空间站",189,72),p.font="21px sans-serif",p.fillText("C H I N A   S P A C E   S T A T I O N",190,108,290)})}),c=As(6811647);function u(p,m,x,g=o){e(g,m,x,p,0,0,0,0,Nt);for(let v of[-1,1])for(let b of[.07,.24,.46])e(b===.24?Yt:Qe,m+.04,.085,p+v*(x/2-b),0,0,0,0,Nt);for(let v=0;v<12;v++){const b=v*Math.PI/6;i(Qe,x,.035,.045,p,m*Math.cos(b),m*Math.sin(b),b)}}const h=(p,m,x,g)=>s(new qt(m,m,x,56,1,!0),p,0,0,g,Nt);h(o,2.12,17.5,-3.06);for(const p of[-1,1])u(p*2.01,1.56,.44);for(const p of[-1,1]){u(p*6.25,1.63,8),u(p*11.12,1.36,1.8,Hn),u(p*13.1,1.03,2.3),u(p*15.1,.65,1.7,Yt),e(Yt,.4,5,p*17,0,0,0,0,Nt);for(let m=0;m<7;m++)i(m%3?dt:Qe,.88,.14,1.52,p*(2.8+m),1.56,0),i(m%2?13817563:dt,.94,1.1,.13,p*(2.7+m),.07,1.6),i(Hn,.07,.07,1.2,p*(3+m),1.9,.3),n(Qe,.045,[p*(2.5+m),1.6,0],[p*(3+m),1.9,.3]);s(new on(3.8,.95),l,p*6.1,.12,1.7);for(const m of[-1,1]){const x=p*17.3;for(let g=0;g<3;g++){let v=m*(3.94+5.8*g);i(a,4.15,5.68,.07,x,v,0);for(const b of[-1,1])i(Qe,.047,5.76,.095,x+b*2.08,v,0);i(Hn,4.2,.065,.1,x,v+m*2.87,0)}i(Qe,.15,18,.15,x,m*9.7,-.12),i(Hn,.46,1.3,.55,x,m*.6,0),t(c,.095,.095,.095,x,m*18.47,.11)}e(Qe,.23,2,p*9,2.2,0),t(dt,.84,.22,.84,p*9,3.24,0,.61)}for(const[p,m,x,g]of[[-5.6,1.6,8,o],[-11,2.07,5.4,o],[-14.2,1.55,1.3,Hn],[-17,1.1,4,Qe],[2.5,1,2,Hn],[4.4,1.26,2.3,dt],[6.7,1.05,2.5,Yt],[8.4,.98,1,dt]]){p<-12?e(g,m,x,0,0,p,Nt):p>5.6&&h(g,m,x,p);for(let v of[-.47,-.39,.4,.47])h(Qe,p<5.6&&p>-12?2.16:m+.07,.105,p+x*v)}for(const p of[-1,1]){for(const m of[-17,4.5])i(Qe,5.4,.09,.12,p*4.6,0,m),i(a,4.6,1.77,.05,p*4.2,0,m,.5);for(let m=0;m<2;m++)i(a,4.3,.08,3.56,p*(4.6+m*4.46),0,-11);e(Qe,.22,8,p*8,0,-11,0,0,Nt),n(dt,.15,[p*1.58,1.48,-4],[p*3,3,-6]),n(dt,.15,[p*3,3,-6],[p*7,2,-7])}for(let p=0;p<3;p++)s(new hn(.91+p*.133,.058,8,48),p===1?c:Qe,0,0,9.02);s(new Fi(.855,1.18,64),Qe,0,0,9.01),s(new Fi(.87,2.12,64),dt,0,0,5.697);const f=new Rt({color:7504540,side:Qt});h(f,.875,3.38,7.335);for(let p=0;p<7;p++)s(new hn(.852,.024,8,64),p%3?Yt:c,0,0,8.89-p*.49);for(let p=0;p<8;p++){const m=p*Math.PI/4;i(p%2?As(13891327):Qe,.033,.048,3.22,.836*Math.cos(m),.836*Math.sin(m),7.33,0,0,m)}for(let p=0;p<4;p++){const m=p*Nt;i(c,.44,.09,.06,1.48*Math.cos(m),1.48*Math.sin(m),9.06,0,0,m)}const d=r(),y=new xn(.13,10,8),M=[[16726832,-19.6,0,0,0],[3735418,19.6,0,0,0],[16777215,0,2.35,-9,1],[16777215,0,-2.35,-9,1]].map(([p,m,x,g,v])=>{const b=new ft(y,As(p));return b.position.set(m,x,g),d.add(b),{lamp:b,flash:v}});return d.userData.tick=p=>{const m=p%1.6;for(const{lamp:x,flash:g}of M)x.scale.setScalar(g?m<.07||m>.2&&m<.27?1.5:.35:.8+.25*Math.sin(p*2.6))},d}function lM(){const{pad:i,cyl:e,ball:t,rod:n,box:s,end:r}=mi(),o=As(7928575),a=new yt({map:Kt(192,128,l=>Jd(l,0,0,192))});i(dt,.54,.64,.37,.14,0,.1,0),t(dt,.26,.265,.265,0,.57,0),t(Yt,.255,.215,.24,0,.57,-.065),t(Hn,.249,.195,.24,0,.57,-.081),e(Qe,.235,.07,0,.36,0),i(Yt,.54,.7,.28,.055,0,.07,.21),i(dt,.495,.65,.26,.05,0,.08,.265),i(Qe,.4,.27,.04,.015,0,.212,.399),s(a,.25,.16,.012,0,.225,.426);for(let l=0;l<5;l++)s(Yt,.29,.014,.012,0,-.055-l*.026,.401);for(const l of[-1,1]){t(dt,.146,.155,.16,l*.29,.24,0),n(dt,.115,[.31*l,.23,0],[.457*l,-.06,-.08]),n(Bc,.119,[.34*l,.17,-.017],[.36*l,.13,-.028]),t(Qe,.111,.108,.11,.46*l,-.06,-.08),n(dt,.104,[.46*l,-.06,-.08],[.59*l,-.15,-.305]),t(dt,.09,.092,.145,l*.6,-.16,-.34),i(dt,.24,.46,.25,.096,.148*l,-.336,0,0,0,l*.12),t(Qe,.116,.12,.12,l*.18,-.534,.025),i(dt,.212,.37,.21,.067,.2*l,-.67,.135,-.55,0,l*.1),e(Bc,.11,.045,l*.2,-.71,.16,-.55),i(dt,.216,.19,.34,.045,l*.22,-.85,.17,-.5),i(Yt,.22,.05,.35,.015,l*.22,-.94,.202,-.5),e(Qe,.077,.53,.302*l,.04,.25),e(Yt,.085,.125,.302*l,-.187,.25),e(o,.089,.03,.302*l,-.237,.25),s(o,.048,.022,.03,.173*l,-.164,.405);for(let c=0;c<5;c++)e(12830407,.125,.018,l*.149,-.32-c*.035,0)}return r()}function cM(i){const{put:e,box:t,cyl:n,rod:s,end:r}=mi(),o=11765828,a=2435129;for(let x=0;x<24;x++){const g=x*Math.PI/12,v=Math.cos(g),b=Math.sin(g),w=E=>[E*v,.82+.523*E*E*.205-.852*E*b,.852*E*E*.205+.523*E*b];s(Qe,.009,w(.16),w(.9)),s(Qe,.009,w(.9),w(1.84)),x%6===3&&s(Qe,.025,w(1.8),[0,1.69,1.53]),t(x%3?o:a,.216,.39,.076,.93*v,.038,.93*b,0,Nt-g);for(let E=0;E<3;E++)t(Qe,.17,.015,.02,.975*v,.22-E*.06,.975*b,0,Nt-g);n(Qe,.006,.01,.224*v,.05+.224*b,1.119,Nt)}e(new hn(1.84,.026,8,88),Qe,0,1.183,.592,1.02-Nt);for(let x=0;x<4;x++)n(x%2?Hn:a,.094-x*.01,.085,0,1.747+x*.046,1.624+x*.073,1.02);for(let x of[-1,1]){for(let g=0;g<3;g++){const v=(b,w)=>[x*(.83+b*.21),.19*Math.sin(w*2.094),.19*Math.cos(w*2.094)];for(let b=0;b<11;b++)s(Qe,.012,v(b,g),v(b+1,g)),s(o,.011,v(b,g),v(b+1,g+1));t(a,.24,.23,.31,x*3.54,.27-g*.195,.24),n(Qe,.09,.17,x*3.54,.27-g*.195,.45,Nt),n(397353,.073,.018,x*3.54,.27-g*.195,.54,Nt)}for(let g=0;g<9;g++)t(g%2?Qe:o,.14,.022,.012,x*.345,-.155+g*.048,1.077);for(let g=0;g<4;g++)s(g%2?Qe:Hn,.007,[x*.46,.19-g*.027,1.02],[x*.675,-.26,.78])}for(let x=0;x<3;x++){const g=-2.98-x*.49;n(a,.189,.46,g,0,0,0,0,Nt),n(As(5380104),.193,.12,g,0,0,0,0,Nt);for(let v=0;v<10;v++)t(Qe,.442,.025,.55,g,0,0,v*.314)}for(let x=0;x<32;x++){const g=(v,b)=>[-.7-v*.262,.23+v*.127+b*.074,-v*.0625];s(Qe,.009,g(x,1),g(x+1,1)),s(Qe,.007,g(x,x%2),g(x+1,1-x%2))}const l=[];for(let x=0;x<24;x++)l.push(new Ee(x*.08,(x*.08)**2*.205));e(new Ha(l,72),new Rt({color:dt,roughness:.58,metalness:.14,side:Gt}),0,.82,0,1.02),n(Yt,.92,.67,0,.05,0),n(Hn,.96,.12,0,.36,0),n(Hn,.96,.08,0,-.28,0),t(Yt,.93,.55,.52,0,.04,.805);const c=new Rt({color:14198856,metalness:.84,roughness:.24});n(c,.236,.072,0,.05,1.08,Nt),e(new hn(.226,.014,10,64),c,0,.05,1.116);for(let x=0;x<16;x++){const g=x*Math.PI/8;n(Qe,.0065,.018,.227*Math.cos(g),.05+.227*Math.sin(g),1.124,Nt)}const u=new Oo(.214,72),h=u.attributes.uv;for(let x=0;x<h.count;x++)h.setXY(x,.238+(h.getX(x)-.5)*.456,.51+(h.getY(x)-.5)*.807);const f={value:0},d=new Pn({uniforms:{pic:{value:i},time:f},vertexShader:`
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
      }`});e(u,d,0,.05,1.119);for(let x of[-1,1]){s(dt,.032,[x*1.4,1.13,.54],[0,1.69,1.53]),s(Qe,.016,[x*.53,-.19,0],[x*4,-3.55,.5]);for(let g=0;g<3;g++)s(Qe,.018,[x*.8,.21*Math.cos(g*2),.19*Math.sin(g*2)],[x*3.14,0,0]);for(let g=0;g<12;g++)s(Qe,.013,[x*(.92+.18*g),-.13,0],[x*(1.13+.18*g),.13,0])}n(Hn,.115,.26,0,1.69,1.53,1.02);for(let x=0;x<15;x++)n(Yt,.21,.079,-2.73-.098*x,0,0,0,0,Nt);for(let x=0;x<3;x++)t(Hn,.31,.25,.56,2.82+x*.32,0,0);s(Qe,.025,[-.7,.23,0],[-9.1,4.3,-2]);const y=r(),M=new yt({color:8189439,transparent:!0,opacity:0,blending:Ii,depthWrite:!1,side:Gt}),p=new ft(new Fi(.22,.28,48),M);p.position.set(0,1.78,1.68),p.rotation.x=1.02-Nt,y.add(p);const m=new ft(new xn(.032,12,8),As(7927295));return m.position.set(0,1.84,1.76),y.add(m),y.userData.pingAt=-1/0,y.userData.tick=x=>{f.value=x,m.scale.setScalar(.8+.35*Math.sin(x*3.2));const g=x-y.userData.pingAt;if(p.visible=g>=0&&g<2.4,p.visible){const v=g/2.4;p.scale.setScalar(1+v*14),p.position.set(0,1.78+v*1.8,1.68+v*2.8),M.opacity=(1-v)*(1-v)*.85}},y}function uM(){const{box:i,pad:e,cyl:t,ball:n,end:s}=mi(),r=As(5369087);e(dt,.46,.54,.31,.1,0,-.455,.1),e(Qe,.43,.58,.24,.046,0,-.45,.31);for(const W of[-1,1])t(dt,.079,.49,.236*W,-.47,.32),t(Yt,.06,.062,.236*W,-.742,.32);e(Yt,.39,.2,.145,.04,0,-.36,-.075),e(Qe,.36,.165,.135,.023,0,-.36,-.097),e(Yt,.228,.15,.092,.019,0,-.335,-.14);for(let W=0;W<6;W++)i(r,.021,.006,.034,(W-2.5)*.031,-.257,-.15);for(const W of[-1,1])t(Yt,.029,.038,W*.154,-.275,-.118),t(r,.025,.012,W*.154,-.252,-.118),n(dt,.115,.12,.12,W*.235,-.275,.049);const o=s(),a=mi();for(const W of[-1,1]){const{rod:ce,cyl:U,ball:ee,pad:J,box:Z}=a;ce(dt,.105,[W*.111,-.625,.06],[W*.174,-1.014,-.163]);for(let oe=0;oe<6;oe++)U(oe===4?Bc:Qe,.109,.015,W*(.14+oe*.005),-.82-oe*.03,-.045-oe*.016,.52);ee(Yt,.1,.123,.118,W*.175,-1.022,-.17),J(dt,.215,.17,.162,.047,W*.174,-1.02,-.222,.24),ce(dt,.097,[W*.176,-1.06,-.163],[W*.21,-1.38,-.46]),U(Bc,.1,.044,W*.202,-1.31,-.399,.74),J(dt,.218,.204,.348,.063,W*.216,-1.445,-.525,.34),J(Yt,.227,.057,.354,.018,W*.216,-1.547,-.542,.34);for(let oe=0;oe<4;oe++)Z(Qe,.14,.014,.014,W*.216,-1.324-oe*.008,-.54-oe*.023)}const l=a.end();l.position.set(0,-.625,.06);for(const W of l.children)W.position.sub(l.position);o.add(l);const c=new qt(1,1,1,16),u=new Ni(c,new Rt({roughness:.7}),12);u.frustumCulled=!1,u.instanceMatrix.setUsage(Rs);const h=new Ni(new xn(1,16,12),u.material,4);h.frustumCulled=!1,h.instanceMatrix.setUsage(Rs),o.add(u,h);const f=[-1,1].map(W=>{const{pad:ce,ball:U,end:ee}=mi();ce(dt,.104,.083,.12,.037,0,0,0),ce(Yt,.082,.013,.064,.006,0,.043,0);for(let Z=0;Z<4;Z++)U(dt,.014,.028,.052,.023*(Z-1.5),-.006,-.078+.007*Math.abs(Z-1.5));U(dt,.026,.026,.047,-W*.05,-.01,-.024,.2,W*.5);const J=ee();return o.add(J),J}),d=new Ut,y=new Xe,M=Q(0,1),p=Q(),m=Q(),x=Q(),g=Q(),v=Q();let b=0;function w(W,ce,U,ee){d.position.lerpVectors(W,ce,.5),d.quaternion.setFromUnitVectors(M,p.subVectors(ce,W).normalize()),d.scale.set(U,W.distanceTo(ce)+.012,U),d.updateMatrix(),u.setMatrixAt(b,d.matrix),u.setColorAt(b++,y.setHex(ee))}function E(W,ce,U,ee){d.position.copy(ce),d.scale.setScalar(U),d.updateMatrix(),h.setMatrixAt(W,d.matrix),h.setColorAt(W,y.setHex(ee))}const C=Q(),_=new An,S=Q(),T=Q(),R=Q(),N=Q(),V=Q(),L=[Q(-.75,-1,.45).normalize(),Q(.75,-1,.45).normalize()],k=new Tn(0,0,0,"YXZ");let B=0,O=0,Y=0,G=0;o.userData.pose=(W,ce,U,ee,J,Z=0,oe)=>{J?o.quaternion.copy(J):o.quaternion.identity(),_.copy(o.quaternion).invert(),S.copy(ce).applyQuaternion(_);const ne=Se.smoothstep(-S.y,.22,.96),xe=ee&&oe;xe&&T.copy(oe).applyQuaternion(_);const qe=xe?T:S,Ve=Se.smoothstep(Math.hypot(qe.x,qe.z),.32,.62),z=Math.atan2(-qe.x,-qe.z),tt=xe||!J?z:z*Se.smoothstep(Math.abs(z),.23,1.36),De=1-Math.exp(-Z*5),Ue=Math.atan2(Math.sin(tt-B),Math.cos(tt-B))*De;B+=(xe?Se.clamp(Ue,-2.4*Z,2.4*Z):Ue)*Ve,O+=((xe?-.48+.53*T.y:-.13*ne)-O)*De,G+=((xe?0:ne)-G)*De,l.rotation.x=.51*G,l.visible=S.y<-.18,Y+=((xe?-.15*T.x*Ve:0)-Y)*De,o.position.set(0,-.27,.062+.234*G).applyAxisAngle(M,B).applyQuaternion(o.quaternion).add(W),o.quaternion.multiply(_.setFromEuler(k.set(O,B,Y))),o.position.sub(C.set(0,-.27,.048).applyQuaternion(o.quaternion));for(const _e of o.children)_e.isMesh&&_e!==u&&_e!==h&&(_e.visible=S.y<-.18);o.updateMatrixWorld(!0),_.copy(o.quaternion).invert(),b=0;for(let _e=0;_e<2;_e++){const nt=_e===0?-1:1,fe=U?.children[_e];g.set(nt*.235,-.27,.048),f[_e].visible=!fe?.visible,fe?.visible?(m.copy(fe.userData.wrist),o.worldToLocal(fe.localToWorld(m)),V.copy(fe.userData.toward).transformDirection(fe.matrixWorld).applyQuaternion(_)):(m.set((.42+.09*ne)*nt,-.61,-.29+.095*ne),f[_e].rotation.set(-.18,nt*.32,nt*-.46),V.set(0,0,-1).applyQuaternion(f[_e].quaternion),f[_e].position.copy(m).addScaledVector(V,.045)),R.subVectors(m,g);const Ze=R.length();Ze<1e-5?R.set(0,0,-1):R.divideScalar(Ze),g.addScaledVector(R,.065*Se.smoothstep(Ze,.49,.71));const pt=Math.max(1e-5,g.distanceTo(m)),Tt=.33,I=Math.max(.3,Tt-pt*.5),A=pt>Tt+I?pt*Tt/(Tt+I):(Tt**2-I**2+pt*pt)/(2*pt),K=Math.sqrt(Math.max(0,Tt**2-A**2)),ie=L[_e];N.set(nt*.89,-.97,.59).addScaledVector(V,-.65),N.addScaledVector(R,-N.dot(R)).normalize(),ie.lerp(N,1-Math.exp(-Z*18)),ie.addScaledVector(R,-ie.dot(R)).normalize(),ie.lengthSq()<.01&&ie.crossVectors(R,Math.abs(R.y)<.9?M:p.set(0,0,1)).normalize(),x.copy(g).addScaledVector(R,A).addScaledVector(ie,K),w(g,x,.083,dt),w(g,v.lerpVectors(g,x,.3),.085,Qe),w(v.lerpVectors(g,x,.35),D.lerpVectors(g,x,.43),.086,665e4),E(_e*2,x,.085,Qe),w(x,m,.067,dt),w(v.lerpVectors(x,m,.76),D.lerpVectors(x,m,.94),.071,Yt),w(v.lerpVectors(x,m,.8),D.lerpVectors(x,m,.85),.072,Qe),E(_e*2+1,m,.068,Yt)}u.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0,u.instanceColor.version===0&&(u.instanceColor.needsUpdate=h.instanceColor.needsUpdate=!0)};const D=Q();return o}function hM(i){const e=Kt(2048,2048,n=>{function s(c,u,h,f,d){n.fillStyle=d,n.fillRect(c,u,h,f)}function r(c,u,h,f,d){n.fillStyle=d,n.font="bold "+f+"px system-ui",n.fillText(c,u,h)}function o(c,u,h,f){for(let d=0;d<f;d++){s(c,u+9*d,h,6,"#63717e"),s(c,u+9*d,h,2,"#2a3544");for(let y=32;y<h;y+=44)s(c+y,u+9*d,4,6,"#acb9bf")}}function a(c,u,h,f){s(c,u,h,f,"#71808c"),s(c+2,u+3,h-4,f-5,"#faf9f5");const d=n.createLinearGradient(0,u,0,u+f);for(const[y,M]of[[0,"#aebbc5"],[.05,"#f5f5ef"],[.88,"#dfe4e6"],[1,"#a9b5c2"]])d.addColorStop(y,M);s(c+4,u+6,h-8,f-9,d);for(const y of[c+12,c+h-12])for(const M of[u+13,u+f-14])n.beginPath(),n.arc(y,M,4,0,Math.PI*2),n.fillStyle="#869298",n.fill(),s(y-2,M-1,5,2,"#40505b")}const l=["环境控制","热控系统","在轨维护","空间材料","生物培养","科学载荷","应急设备","通信系统","饮水装置","医监医保","食品储存","乘组用品"];for(let c=0;c<16;c++){if(n.save(),n.translate(c%4*512,Math.floor(c/4)*512),s(0,0,512,512,"#647684"),c<12){a(2,2,508,508);const u=c===6?"#c43d29":c>7?"#167d84":"#215b96";if(s(21,23,470,52,u),r("TH  "+(c+1).toString().padStart(2,"0")+"   /   "+l[c],31,60,28,"white"),c%3===0)for(let h=0;h<3;h++)a(19,88+h*121,306,115),o(45,114+h*121,110,6),s(188,133+h*121,85,20,"#536778"),s(192,136+h*121,77,9,"#aec4d3");else if(c%3===1){s(32,96,291,337,"#8a959e");for(let h=0;h<4;h++)for(let f=0;f<3;f++){const d=44+h*69,y=116+f*102;s(d,y,55,69,"#1e3043"),s(d+9,y+14,38,14,f===2?"#e6a13b":"#68ecc6"),r("K"+(f*4+h+1),d+9,y+55,18,"#dcecf6")}}else{a(19,91,306,346),s(55,130,214,172,"#f6f6ef"),r("操作规程",73,165,22,u);for(let h=0;h<8;h++)s(75,179+h*14,164-h%3*20,4,"#94a2ad");o(60,337,211,7)}a(337,91,154,348),o(359,122,106,9);for(let h=0;h<2;h++){const f=263+h*102;s(355,f,118,50,"#4a5a69"),s(363,f+8,102,16,"#adbabe"),r(h?"备用":"电源",396,f-8,17,"#314763")}for(let h=0;h<53;h++)s(346+h*2.4,456,h%3===0?3:1,25,"#354656");r("CSS  /  "+(c+21)+"B",31,485,18,"#536377")}else if(c<14){for(let u=0;u<3;u++){a(2+u*170,2,168,508);for(const h of[41,370])o(20+u*170,h,131,11);s(32+u*170,223,106,56,"#a0acb8"),s(44+u*170,234,82,23,"#4d5e6d"),s(44+u*170,247,82,16,"#dbe3e5")}if(c===13)for(let u=0;u<32;u++)s(0,u*16,512,7,"#72879d70")}else if(c===14){s(0,0,512,512,"#dddace");for(let u=0;u<512;u+=12)s(u,0,1,512,"#c9c6ba"),s(0,u,512,2,"#e9e6d8");s(74,105,364,306,"#f6f4ed"),s(82,113,348,290,"#2d5481"),s(88,121,336,273,"#f6f4ed"),r("天和   /   TIANHE",116,190,32,"#1e4774"),r("在轨物资",116,273,56,"#1e4774");for(let u=0;u<69;u++)s(118+u*4,300,u%3===0?5:2,60,"#26394d")}else{s(0,0,512,512,"#d1dae2");for(let u=0;u<6;u++)for(let h=0;h<14;h++){const f=h*36+5,d=u*79+24;s(f,d,32,66,"#1d2c3a"),s(f+2,d+2,28,56,"#455361"),r(String.fromCharCode(65+(u*14+h)%26),f+7,d+36,18,"white")}}n.restore()}}),t=new yt({map:e});return(n,s,r,...o)=>{const a=new on(s,r),l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,(n%4+.008+.984*l.getX(c))/4,(3-Math.floor(n/4)+.008+.984*l.getY(c))/4);i(a,t,...o)}}function dM(){const{box:i,put:e,rod:t,cyl:n,pad:s,end:r}=mi(),o=2118806,a=As(14875391),l=As(3931608),c=new yt({map:Kt(512,320,g=>{g.fillStyle="#062241",g.fillRect(0,0,512,320),g.fillStyle="#1484c1",g.fillRect(0,0,512,52),g.fillStyle="white",g.font="bold 27px sans-serif",g.fillText("天和  /  TIANGONG    ·    01",18,36);for(let v=0;v<6;v++){g.fillStyle=v%2?"#17456a":"#123657",g.fillRect(10,66+40*v,490,36),g.fillStyle="#62ffe3",g.font="23px monospace",g.fillText(["O₂    21.0 %","CO₂    0.04 %","TEMP  23.5 °C","CAB   101 kPa","ALT    410 km","LINK   ONLINE"][v],24,92+40*v);for(let b=0;b<60;b++)g.fillRect(251+3.8*b,82+40*v+9*Math.sin(.26*b+v),3,3)}})}),u=new yt({map:Kt(512,100,g=>{g.fillStyle="#132d54",g.fillRect(0,0,512,100),Jd(g,15,12,110),g.fillStyle="white",g.font="bold 42px sans-serif",g.fillText("天和   TIANHE",160,65)})}),h=hM(e),f=14840878,d=5990523,y=14210503,M=new yt({map:Kt(768,480,g=>{g.fillStyle="#092438",g.fillRect(0,0,768,480),g.fillStyle="#17799e",g.fillRect(0,0,768,60),g.font="bold 30px sans-serif",g.fillStyle="#fff",g.fillText("轨道跟踪     /     TIANHE     +  410 km",26,42);for(let v=0;v<23;v++)for(let b=0;b<11;b++)g.fillStyle="#16526c",g.fillRect(22+32*v,80+32*b,30,30);for(let v=0;v<720;v++){const b=240-126*Math.sin(v*.012);g.fillStyle="#ffca60",g.fillRect(22+v,b,4,5),g.fillStyle="#7bdcd0",g.fillRect(22+v,240-126*Math.sin(v*.012+1.7),3,4)}g.fillStyle="white",g.fillRect(367,337,19,19),g.fillText("遥测正常        7.67 km/s       41.5°",26,460)})}),p=(g,v,...b)=>e(new Er(new To(b.map(w=>Q(...w))),22,v,6,!1),g,0,0,0);for(const g of[-1,1]){i(d,.08,3.28,18,g*1.74,0,-3),i(d,3.46,.08,18,0,g*1.61,-3);for(const v of[-1,1]){i(Qe,.52,.54,18,g*1.49,v*1.37,-3,0,0,Math.PI/4);for(let b=0;b<3;b++){const w=g*(1.19+b*.064),E=v*(1.14-b*.054);t([o,dt,d][b],.023,[w,E,6],[w,E,-12])}}for(let v=0;v<10;v++){const b=5-v*1.69,w=v<2?0:v<5?1:2,E=v===1&&g===1||v===3&&g>0||v===6&&g<0||v===9,C=g<0?v===2||v===8:v===4||v===6;for(let _=0;_<3;_++){const S=(_-1)*.76;for(let T=0;T<2;T++){const R=b+(T-.5)*.807;i(dt,.14,.738,.795,g*1.59,S,R),h(4*w+(v+_+2*T+(g===1?1:0))%4,.783,.722,g*1.517,S,R,0,-g*Nt);for(const N of[-1,1])i(Qe,.084,.037,.035,g*1.476,S+N*.095,R+.29);i(o,.04,.224,.04,g*1.424,S,R+.29)}if(_===1){i(Qe,.11,.235,.38,g*1.462,S+.095,b-.4),i(Yt,.04,.2,.34,g*1.392,S+.095,b-.4);for(let T=0;T<4;T++)i(T===3?l:f,.033,.029,.043,g*1.363,S+.155,b-.5+T*.068),n(Qe,.02,.04,g*1.355,S+.058,b-.5+T*.068,0,0,Nt)}}i(13095897,2.16,.07,1.61,0,g*1.535,b),h(g>0?12:13,2.14,1.626,0,g*1.496,b,g*Nt);for(const _ of[-1,1]){i(_>0?a:o,.158,.06,1.59,g*1.07,_*1.394,b,0,0,-g*_*.6),i(dt,.115,.1,.065,g*1.19,_*1.15,b-.58),t(o,.023,[g*.88,_*1.356,b-.5],[g*.88,_*1.356,b+.5]);for(const S of[-1,1])t(Qe,.025,[g*.88,_*1.355,b+S*.49],[g*.88,_*1.5,b+S*.49])}if(E)for(let _=0;_<(v===3?2:1);_++){const S=-.78+_*.625;s(y,.39,.6,.8,.055,g*1.298,S,b),h(14,.63,.44,g*1.1,S,b,0,-g*Nt),h(14,.304,.38,g*1.3,S,b+.401);for(const T of[-1,1])i(dt,.42,.61,.055,g*1.298,S,b+.265*T);i(o,.032,.08,.38,g*1.081,S+.22,b)}if(g<0&&v===3){s(dt,.415,.77,1.18,.044,-1.303,-.23,b),i(1520715,.061,.56,1.03,-1.091,-.21,b),i(a,.23,.034,1.03,-1.015,.065,b);for(const _ of[-1,1])i(Qe,.25,.61,.033,-1.01,-.216,b+_*.517);for(let _=0;_<5;_++){const S=b+(_-2)*.187;n(o,.079,.115,-.976,-.419,S);for(let T=0;T<4;T++){const R=T*1.571+_,N=[-.977+Math.cos(R)*.05,-.175+.067*Math.sin(_*3+T),S+.07*Math.sin(R)];t(7316295,.007,[-.976,-.36,S],N),e(new xn(1,8,5).scale(.055,.014,.033),T%2?9357407:5746025,...N,0,R,.53)}}i(dt,.258,.063,1.08,-1.01,-.51,b),i(o,.026,.039,1.07,-.884,-.356,b)}if(C){const _=-g*.83;i(Yt,.62,.423,.046,g*1.192,.102,b,0,_),e(new on(.58,.373),g>0?M:c,g*1.173,.105,b+.019,0,_),i(Qe,.61,.034,.362,g*1.051,-.124,b+.13,0,_),h(15,.551,.22,g*1.042,-.104,b+.131,-Nt,_),p(Yt,.012,[g*1.29,-.12,b+.2],[g*1.305,-.38,b+.42],[g*1.22,-.48,b+.21],[g*1.397,.06,b-.42])}if(v%3!==0)for(let _=0;_<3;_++)p([d,dt,f][_],.014,[g*1.32,1.07,b+.805],[g*(1.21+_*.05),.89-_*.08,b+.29],[g*(1.22+_*.06),.72-_*.084,b-.17],[g*1.45,.906-_*.074,b-.58]);if(v===2&&g>0||v===7&&g<0){s(dt,.19,.63,.88,.028,g*1.395,.2,b);for(let _=0;_<3;_++){const S=b+.235*(_-1);n(d,.085,.17,g*1.276,.26,S,0,0,Nt),n([o,f,Qe][_],.078,.1,g*1.181,.26,S,0,0,Nt),p(_===1?o:y,.033,[g*1.13,.26,S],[g*1.03,.18,S],[g*1.07,-.33-_*.07,S-.18],[g*1.43,-.57,S-.22])}}if(v===7&&g<0){s(6390955,.31,1.72,1.27,.117,-1.316,-.104,b),s(dt,.18,.38,.79,.08,-1.17,.467,b);for(let _=0;_<7;_++)s(12964315,.18,.149,.83,.045,-1.15,.169-_*.157,b);for(const _ of[-1,1])i(o,.04,1.3,.062,-1.042,-.246,b+_*.313),i(f,.039,.095,.113,-1.02,-.15,b+_*.313)}if(v===4&&g<0||v===7&&g>0){s(dt,.55,.063,.98,.019,g*1.236,-.36,b);for(let _=0;_<4;_++){const S=b+(_-1.5)*.207;n(Qe,.074,.24,g*1.21,-.2,S),n(_%2?o:f,.078,.039,g*1.21,-.065,S),n(dt,.075,.097,g*1.21,-.195,S)}t(o,.015,[g*1.103,-.17,b-.46],[g*1.103,-.17,b+.46])}}}for(const g of[5.68,-3.2,-11.6]){for(const v of[-1,1])i(dt,.64,3.2,.18,v*1.41,0,g),i(dt,2.42,.57,.18,0,v*1.37,g);for(let v=0;v<4;v++)e(new hn(1.05+v*.075,.061,8,56),[o,dt,Qe,dt][v],0,0,g);for(let v=0;v<24;v++){const b=v*Math.PI/12,w=Math.cos(b),E=Math.sin(b);n(d,.035,.17,1.136*w,1.136*E,g+.063,Nt),n(dt,.019,.025,1.136*w,1.136*E,g+.154,Nt),v%3===1&&(i(Qe,.095,.139,.151,1.024*w,1.024*E,g+.071,0,0,b),i(f,.058,.109,.074,1.017*w,1.017*E,g+.175,0,0,b))}for(const v of[-1,1]){e(new hn(.932,.028,6,19,.66),o,0,0,g+.216,0,0,v===1?-.33:Math.PI-.33);for(const b of[-.297,.297])t(Qe,.022,[.89*v,b,g+.216],[1.06*v,b,g+.08]);for(let b=0;b<3;b++)i(b===2?l:a,.065,.09,.04,v*(1.07+b*.093),.74,g+.11)}e(new on(1.13,.219),u,0,1.285,g+.16)}n(Qe,1.7,.08,0,0,-11.81,Nt),n(o,.7,.09,0,0,-11.7,Nt),n(Yt,.6,.1,0,0,-11.64,Nt),e(new on(.78,.48),M,0,0,-11.565);for(let g=0;g<2;g++){const v=g?-5.61:.54;for(const b of[-1,1]){const w=b*.24;i(d,.32,.078,.52,w,-1.442,v),p(o,.034,[w-.13,-1.4,v],[w-.12,-1.27,v],[w+.12,-1.27,v],[w+.13,-1.4,v])}}const m=r(),x=new ft(new xn(.014,8,6),l);return m.add(x),m.userData.tick=g=>{const v=g*.052%1*720;x.position.set((v-362)*.78/768,.126*Math.sin(v*.012),-11.549)},m}function fM(i,e){const t=new It,{put:n,ball:s,end:r}=mi(),o=new Rt({color:14477554,roughness:.14,metalness:.88,side:Gt}),a=new Rt({color:[792356,1316648,1120806][e],metalness:.78,roughness:.18,side:Gt}),l=new Rt({color:9413560,metalness:.72,roughness:.28}),c=new Rt({color:14203260,metalness:.82,roughness:.22}),u=new yt({color:i}),h=new yt({color:i,transparent:!0,opacity:.48,blending:Ii,depthWrite:!1});function f(T,R,N,V){const L=new To(N.map(W=>Q(...W))),k=4*(V.length-1),B=new Er(L,k,1,10,!1),O=B.attributes.position,Y=B.attributes.normal,G=Q(),D=Q();for(let W=0;W<=k;W++){L.getPointAt(W/k,G);const ce=Math.min(V.length-2,Math.floor(W/4)),U=Se.lerp(V[ce],V[ce+1],W/4-ce);for(let ee=W*11;ee<W*11+11;ee++)D.fromBufferAttribute(Y,ee).multiplyScalar(U).add(G),O.setXYZ(ee,D.x,D.y,D.z)}B.computeVertexNormals(),T.put(B,R,0,0,0)}const d={put:n},y=mi();function M(T,R,N=1,V=.76){n(new Ha(T.map(([L,k])=>new Ee(L,k)),40).scale(N,1,V),R,0,0,0)}M([[.002,.04],[.028,.075],[.062,.16],[.054,.29],[.046,.39],[.078,.46],[.056,.495],[.024,.515]],a),M([[.034,.475],[.095,.46],[.106,.488],[.066,.525],[.036,.548],[.022,.56]],o,1.06,.78);for(const T of[-1,1]){for(const[k,B,O]of[[.14,o,.0032],[.36,c,.0022],[.62,l,.0028]]){const Y=[.08,.18,.31,.42,.49].map(G=>{const D=.038+.048*Math.sin((G-.04)*5.1),W=.18+k*1.15;return[T*D*Math.sin(W),G,D*.78*Math.cos(W)]});f(d,B,Y,[5e-4,O,O,8e-4])}const R=[.12,.22,.33,.43,.48].map(k=>{const B=.041+.047*Math.sin((k-.04)*5.1);return[T*B*.38,k,B*.79]});f(d,u,R,[3e-4,.0018,.0022,.0012,4e-4]);const N=[T*.098,.462,-.005],V=[T*.136,.332,.038],L=[T*.076,.368,.168];f(d,a,[N,[T*.126,.398,.014],V],[.015,.019,.015,.011]),s(c,.013,.013,.013,...V),f(y,o,[V,[T*.118,.344,.106],L],[.011,.015,.013,.009,.008]),f(y,u,[[T*.142,.344,.052],[T*.122,.356,.108],[T*.084,.376,.162]],[3e-4,.0015,4e-4]),y.ball(c,.011,.01,.008,...L,0,-T*.45);for(const k of[-1,0,1]){const B=k===-1,O=.064+.014*k,Y=.182+.006*k,G=[[T*O,.368,Y-.008],[T*(O-.005),.374,Y+.009],[T*(O-.012+.005*k),B?.39:.381,Y+.026],[T*(O-.021+.007*k),B?.398:.395-.005*k,Y+(B?.032:.046-.005*k*k)]];f(y,a,G,[.0038,.0042,.003,.0016]),f(y,o,G.slice(0,3),[.0042,.0048,.0034]),y.ball(u,.0028,.0032,.0028,...G[3])}}n(new La(.016,0),u,0,.432,.064),n(new hn(.032,.0018,6,32),c,0,.432,.061);const p=[];for(let T=0;T<2;T++){const R=new ft(new hn(.052+T*.028,.0022,6,48),T?h:u);R.rotation.x=Math.PI/2,R.position.y=.026-T*.016,t.add(R),p.push(R)}const m=y.end(),x=new It;x.position.set(0,.332,.038),m.position.copy(x.position).negate(),x.add(m),t.add(x);const g=new It;g.position.set(0,.415,.225).sub(x.position);const v=new ft(new La(.017,0),u),b=new ft(new hn(.034,.0016,6,36),c),w=new ft(new hn(.044,.0013,6,36),h);w.rotation.x=Math.PI/2.4,g.add(v,b,w),x.add(g),t.add(r());const E=mi();E.ball(o,.051,.086,.058,0,.012,0),E.ball(a,.044,.068,.038,0,.008,.031);for(const T of[-1,1])for(let R=0;R<3;R++){const N=[.006,.016,.027,.036].map((V,L)=>{const k=.014+.005*L-.011*R;return[T*V,k,.032+.038*Math.sqrt(Math.max(.02,1-(V/.046)**2-((k-.008)/.068)**2))]});f(E,u,N,[3e-4,R===0?.0024:.0012,8e-4,2e-4])}E.ball(c,.004,.028,.006,0,.066,.042),E.ball(u,.0022,.018,.004,0,.065,.047);const C=new ft(new hn(.082,.0022,6,48),c);C.position.set(0,.032,-.024),C.rotation.x=.32;const _=E.end();_.add(C),_.position.y=.575,t.add(_);const S=new Xe(i);return t.userData.animate=(T,R)=>{const N=T*.78+e*2.1;t.position.y=-.46+.018*Math.sin(N)+.065*R,x.rotation.x=-.08*Math.sin(N)-.44*R,v.rotation.set(N*1.3,N*2.1,0),b.rotation.set(N*1.6,N*.9,0),w.rotation.set(-N*1.1,N*1.8,0),g.position.y=.083+.012*Math.sin(N*2)+.03*R,g.scale.setScalar(1+.45*R),_.rotation.set(.12-.48*R+.02*Math.sin(N),.09*Math.sin(N*.45),0),C.rotation.z=T*.35+e;for(let V=0;V<p.length;V++)p[V].scale.setScalar(1+.08*Math.sin(N*2+V)+.25*R);u.color.copy(S).multiplyScalar(.85+.18*Math.sin(N*1.5)+R*1.1)},t}const pM=["猜想一 · 无限延伸　穿过星系织成的网，更远处也许还有同样的星空。","猜想二 · 有限无边　想象沿球面前进，不遇到墙，也能绕回原处。","猜想三 · 周期空间　如果相对的面相连，远方也许是同一星系的多重影像。"];let va;function B0(){va||(va=new Image,va.src="./maps/pale-blue-dot.jpg")}function mM(i,e){const t=new It;i.add(t);const n=Q();let s=0,r;if(e==="pale"){B0();const a=Kt(1584,1568,()=>{}),l=new ft(new on(10.1,10),new yt({map:a}));t.add(l),l.position.set(0,.64,-11);const c=new ft(new Fi(.13,.142,64),new yt({transparent:!0,color:16768926}));c.position.set(.95,.44,-10.97),t.add(c);const u=Kt(1024,92,d=>{d.fillStyle="white",d.font="500 31px system-ui",d.textAlign="center",d.fillText("VOYAGER 1    /    1990.02.14     ·     NASA / JPL-Caltech",512,60)}),h=new ft(new on(6.9,.62),new yt({map:u,transparent:!0}));h.position.set(0,4.49,-10.98),t.add(h);let f=!1;r=d=>{!f&&va.naturalWidth&&(a.image.getContext("2d").drawImage(va,0,0,1584,1568),a.needsUpdate=!0,f=!0),c.visible=f&&d<9,c.material.opacity=Math.min(1,Math.max(0,(d-1)*.8),Math.max(0,9-d)),c.scale.setScalar(1+2.2*Math.exp(-d*.85)),t.scale.setScalar(.99)}}else{let u=function(_,S,T,R){const N=new Ct;N.setAttribute("position",new ht(_,3)),N.setAttribute("color",new ht(S,3));const V=new br(N,new Js({map:c,size:T,vertexColors:!0,blending:Ii,transparent:!0,depthWrite:!1}));return V.frustumCulled=!1,V.material.onBeforeCompile=L=>{L.uniforms.travel={value:n},L.uniforms.period={value:R},L.uniforms.center={value:V.position},L.vertexShader=`uniform vec3 travel,period,center;
`+L.vertexShader.replace("#include <begin_vertex>",`
            mat3 spin=mat3(modelMatrix);
            vec3 delta=mod(spin*position+center-travel+.5*period,period)-.5*period;
            vec3 transformed=transpose(spin)*(delta-center);
            vec3 edge=abs(delta)/period;
            vColor*=1.-smoothstep(.37,.499,max(edge.x,max(edge.y,edge.z)));
          `).replace("#include <logdepthbuf_vertex>",`
            gl_PointSize=min(gl_PointSize,92.);
            #include <logdepthbuf_vertex>
          `)},t.add(V),V};var o=u;let a=3432;const l=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,c=Kt(64,64,_=>{const S=_.createRadialGradient(32,32,0,32,32,32);for(const[T,R]of[[0,1],[.09,.91],[.2,.4],[.45,.1],[1,0]])S.addColorStop(T,"rgba(255,255,255,"+R+")");_.fillStyle=S,_.fillRect(0,0,64,64)}),h=[],f=[],d=[],y=[],M=Array.from({length:382},()=>Q(l()-.5,l()-.5,l()-.5).multiplyScalar(110)).filter(_=>_.length()<55);M.push(Q(0,1,-31),Q(-9,5,-38),Q(7,-5,-40),Q(12,9,-45),Q(-6,-8,-25));for(const _ of M){const S=M.slice().sort((T,R)=>T.distanceToSquared(_)-R.distanceToSquared(_));for(const T of S.slice(1,5)){const R=l();for(let N=0;N<54;N++){const V=l(),L=.12+l()**3*2.7,k=_.clone().lerp(T,V);k.y+=Math.sin(Math.PI*V)*.087*_.distanceTo(T),k.addScaledVector(Q(l()-.5,l()-.5,l()-.5),L),h.push(...k),f.push(.25+.57*R,.35+.21*R,1-.46*R)}}d.push(..._),y.push(1,.55,.18)}const p=u(h,f,.43,Q(110,110,110)),m=u(d,y,3.3,Q(110,110,110)),x=[],g=[],v=[],b=[];for(let _=0;_<34e3;_++){const S=_%24,T=l()*Math.PI*2,R=Q(Math.cos(T),Math.sin(T),0).multiplyScalar(8+l()**5*.42);R.applyAxisAngle(Q(0,1,0),S*Math.PI/24).applyAxisAngle(Q(0,0,1),.49),x.push(...R),g.push(.21+.72*Math.abs(Math.cos(T)),.78,.99)}const w=u(x,g,.126,Q(78,78,78)),E=Array.from({length:850},(_,S)=>{const T=l()**1.55*2.2,R=T*3.2+S%2*Math.PI+l()*.53;return Q(T*Math.cos(R),T*Math.sin(R),.14*(l()-.5)).applyAxisAngle(Q(1,0,0),.93)});for(let _=-2;_<=2;_++)for(let S=-1;S<=1;S++)for(let T=-2;T<=1;T++)for(const R of E){v.push(R.x+_*8,R.y+S*6,R.z+T*9);const N=R.length()*.45;b.push(1-.65*N,.64,.34+.66*N)}const C=u(v,b,.16,Q(40,18,36));r=_=>{const S=_%34,T=Se.smoothstep(S,11,13)*(1-Se.smoothstep(S,21,23)),R=Se.smoothstep(S,21,23)*(1-Se.smoothstep(S,32,34));for(const N of[p,m])N.position.z=6+Math.sin(_*.1)*9,N.rotation.y=_*.026,N.material.opacity=.19+.81*(1-T-R);w.visible=T>0,w.material.opacity=T,w.position.set(0,.9,-23),w.rotation.set(.14+_*.06,_*.19,_*.04),C.visible=R>0,C.material.opacity=R,C.position.set(0,0,-8+(S-21)*.83),C.rotation.z=.32}}return{mode:e,fly(a,l,c){const u=Math.min(1,a.length())*Se.clamp(4*c,.24,31);return u&&n.addScaledVector(a,u*l/a.length()),u/1e3},update(a){s+=a,r(s);const l=s%34;return l<4?-1:l<12?0:l<22?1:2},dispose(){t.removeFromParent(),t.traverse(a=>{a.geometry?.dispose(),a.material?.map?.dispose(),a.material?.dispose()})}}}function gM(){const i=new AudioContext,e=i.createGain(),t=i.createGain(),n=i.createDelay(2),s=i.createGain(),r=i.createBiquadFilter();t.gain.value=0,t.connect(i.destination),e.connect(t),n.delayTime.value=.63,r.frequency.value=1850,s.gain.value=.36,e.connect(n).connect(r).connect(s),s.connect(t),s.connect(n);function o(v,b,w,E,C,_="sine",S=v){const T=i.createOscillator(),R=i.createGain();T.type=_,T.frequency.setValueAtTime(v,b),T.frequency.exponentialRampToValueAtTime(S,b+E),R.gain.setValueAtTime(1e-5,b),R.gain.exponentialRampToValueAtTime(C,b+w),R.gain.exponentialRampToValueAtTime(1e-5,b+E),T.connect(R).connect(e),T.start(b),T.stop(b+E+.1)}const a=[[0,7,14,15,22],[-5,2,10,14,19],[-9,-2,7,10,15],[-2,5,12,17,21]],l=v=>110*2**(v/12);let c=0,u=0;function h(){if(!(i.state!=="running"||document.hidden))for(u<i.currentTime&&(u=i.currentTime+.03);u<i.currentTime+1.8;){const v=a[c%4];for(const[b,w]of v.entries())for(const E of[.997,1.003])o(l(w)*E,u,1.9+b*.23,19,.051/(1+b*.63));for(let b=0;b<4;b++){const w=v[2+(b*2+c)%3]+(b===1?12:0),E=u+[.13,2.52,4.2,6.72][b];o(l(w),E,.085,6,.036),o(l(w)*2.005,E,.033,2.2,.008)}u+=8.4,c++}}const f=i.createBuffer(1,i.sampleRate*3,i.sampleRate),d=f.getChannelData(0);for(let v=0;v<d.length;v++)d[v]=Math.random()*2-1;const y=i.createBufferSource(),M=i.createBiquadFilter(),p=i.createGain();y.buffer=f,y.loop=!0,p.gain.value=0,y.connect(M).connect(p).connect(t),y.start();const m=i.createOscillator(),x=i.createGain();m.frequency.value=54.9,x.gain.value=0,m.connect(x).connect(t),m.start(),i.onstatechange=h,setInterval(h,750);let g=-1;return{enable(v){v&&(i.resume().then(h),h()),t.gain.setTargetAtTime(v?.85:0,i.currentTime,.09)},update(v,b){const w=i.currentTime;w-g<.06||(g=w,p.gain.setTargetAtTime(.54*v,w,.18),M.frequency.setTargetAtTime(135+v*1210,w,.2),x.gain.setTargetAtTime(b*.12,w,.32))},cue(v){const b=i.currentTime+.01;if(v==="launch"&&o(72,b,.14,2.35,.15,"sine",303),v==="click"&&o(660,b,.009,.24,.043,"sine",875),v==="touchdown"&&o(125,b,.023,.88,.16,"sine",40),v==="step"&&o(92,b,.012,.22,.065,"triangle",46),v==="unfold"&&(o(110,b,.45,4.8,.09,"sine",440),o(220.5,b+.35,.6,4.6,.055,"triangle",659),o(880,b+1.05,.25,3.4,.032,"sine",1318)),v==="ping")for(const[w,E]of[[0,740],[.11,990],[1.45,1100],[1.58,830]])o(E,b+w,.013,.26,.094);if(v==="arrive")for(const[w,E]of[330,494,660].entries())o(E,b+w*.17,.058,2.3,.066)}}}class vM extends Fr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new DM(t)}),this.register(function(t){return new IM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new TM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new RM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new LM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new NM(t)}),this.register(function(t){return new FM(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=ho.extractUrlBase(e);o=ho.resolveURL(c,this.path)}else o=ho.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Hd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===V0){try{o[Et.KHR_BINARY_GLTF]=new zM(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new JM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Et.KHR_MATERIALS_UNLIT:o[h]=new _M;break;case Et.KHR_DRACO_MESH_COMPRESSION:o[h]=new OM(r,this.dracoLoader);break;case Et.KHR_TEXTURE_TRANSFORM:o[h]=new kM;break;case Et.KHR_MESH_QUANTIZATION:o[h]=new BM;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function xM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const Et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yM{constructor(e){this.parser=e,this.name=Et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Xe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],kn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ro(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zc(u),c.distance=h;break;case"spot":c=new E0(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class _M{constructor(){this.name=Et.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(e,t,n){const s=[];e.color=new Xe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],kn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,un))}return Promise.all(s)}}class MM{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class bM{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(a,a)}return Promise.all(r)}}class SM{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class wM{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class EM{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],kn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,un)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class TM{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class AM{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(a[0],a[1],a[2],kn),Promise.all(r)}}class RM{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class CM{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(a[0],a[1],a[2],kn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,un)),Promise.all(r)}}class PM{constructor(e){this.parser=e,this.name=Et.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class LM{constructor(e){this.parser=e,this.name=Et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Vi}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class DM{constructor(e){this.parser=e,this.name=Et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class IM{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class UM{constructor(e){this.parser=e,this.name=Et.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class NM{constructor(e){this.name=Et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}}class FM{constructor(e){this.name=Et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==li.TRIANGLES&&c.mode!==li.TRIANGLE_STRIP&&c.mode!==li.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(const y of h){const M=new gt,p=new F,m=new An,x=new F(1,1,1),g=new Ni(y.geometry,y.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&x.fromBufferAttribute(l.SCALE,v),g.setMatrixAt(v,M.compose(p,m,x));for(const v in l)if(v==="_COLOR_0"){const b=l[v];g.instanceColor=new Aa(b.array,b.itemSize,b.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&y.geometry.setAttribute(v,l[v]);Ut.prototype.copy.call(g,y),this.parser.assignFinalMaterial(g),d.push(g)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const V0="glTF",ta=12,Fp={JSON:1313821514,BIN:5130562};class zM{constructor(e){this.name=Et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==V0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ta,r=new DataView(e,ta);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Fp.JSON){const c=new Uint8Array(e,ta+o,a);this.content=n.decode(c)}else if(l===Fp.BIN){const c=ta+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class OM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const h=Xh[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=Xh[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=fo[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(const y in d.attributes){const M=d.attributes[y],p=l[y];p!==void 0&&(M.normalized=p)}h(d)},a,c,kn,f)})})}}class kM{constructor(){this.name=Et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class BM{constructor(){this.name=Et.KHR_MESH_QUANTIZATION}}class H0 extends ko{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,y=e*c,M=y-c,p=-2*d+3*f,m=d-f,x=1-p,g=m-f+h;for(let v=0;v!==a;v++){const b=o[M+v+a],w=o[M+v+l]*u,E=o[y+v+a],C=o[y+v]*u;r[v]=x*b+g*w+p*E+m*C}return r}}const VM=new An;class HM extends H0{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return VM.fromArray(r).normalize().toArray(r),r}}const li={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zp={9728:On,9729:En,9984:ud,9985:la,9986:ao,9987:Ci},Op={33071:ws,33648:go,10497:yi},dh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},GM={CUBICSPLINE:void 0,LINEAR:bo,STEP:Mo},fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function WM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ls})),i.DefaultMaterial}function ar(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function XM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function qM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jM(i){let e;const t=i.extensions&&i.extensions[Et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ph(t.attributes):e=i.indices+":"+ph(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ph(i.targets[n]);return e}function ph(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function qh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function YM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const KM=new gt;class JM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new cu(this.options.manager):this.textureLoader=new A0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ar(r,a,s),Ji(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Et.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(ho.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=dh[s.type],a=fo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new fn(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=dh[s.type],c=fo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,y=s.normalized===!0;let M,p;if(d&&d!==h){const m=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let g=t.cache.get(x);g||(M=new c(a,m*d,s.count*d/u),g=new Cd(M,d/u),t.cache.add(x,g)),p=new Eo(g,l,f%d/u,y)}else a===null?M=new c(s.count*l):M=new c(a,f,s.count*l),p=new fn(M,l,y);if(s.sparse!==void 0){const m=dh.SCALAR,x=fo[s.sparse.indices.componentType],g=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,b=new x(o[1],g,s.sparse.count*m),w=new c(o[2],v,s.sparse.count*l);a!==null&&(p=new fn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,C=b.length;E<C;E++){const _=b[E];if(p.setX(_,w[E*l]),l>=2&&p.setY(_,w[E*l+1]),l>=3&&p.setZ(_,w[E*l+2]),l>=4&&p.setW(_,w[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=y}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=zp[f.magFilter]||En,u.minFilter=zp[f.minFilter]||Ci,u.wrapS=Op[f.wrapS]||yi,u.wrapT=Op[f.wrapT]||yi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==On&&u.minFilter!==En,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let y=f;t.isImageBitmapLoader===!0&&(y=function(M){const p=new dn(M);p.needsUpdate=!0,f(p)}),t.load(ho.resolveURL(h,r.path),y,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Ji(h,o),h.userData.mimeType=o.mimeType||YM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Et.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[Et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Js,pi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new $s,pi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Rt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[Et.KHR_MATERIALS_UNLIT]){const h=s[Et.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],kn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,un)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Gt);const u=r.alphaMode||fh.OPAQUE;if(u===fh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===fh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==yt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==yt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==yt){const h=r.emissiveFactor;a.emissive=new Xe().setRGB(h[0],h[1],h[2],kn)}return r.emissiveTexture!==void 0&&o!==yt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,un)),Promise.all(c).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Ji(h,r),t.associations.set(h,{materials:e}),r.extensions&&ar(s,h,r),h})}createUniqueName(e){const t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return kp(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=jM(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Et.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=kp(new Ct,c,t),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?WM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,y=u.length;d<y;d++){const M=u[d],p=o[d];let m;const x=c[d];if(p.mode===li.TRIANGLES||p.mode===li.TRIANGLE_STRIP||p.mode===li.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new i0(M,x):new ft(M,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===li.TRIANGLE_STRIP?m.geometry=Np(m.geometry,xd):p.mode===li.TRIANGLE_FAN&&(m.geometry=Np(m.geometry,Ic));else if(p.mode===li.LINES)m=new Ba(M,x);else if(p.mode===li.LINE_STRIP)m=new zo(M,x);else if(p.mode===li.LINE_LOOP)m=new s0(M,x);else if(p.mode===li.POINTS)m=new br(M,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&qM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ji(m,r),p.extensions&&ar(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,y=h.length;d<y;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&ar(s,h[0],r),h[0];const f=new It;r.extensions&&ar(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,y=h.length;d<y;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Un(Se.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new uu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ji(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const h=o[c];if(h){a.push(h);const f=new gt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new su(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const d=s.channels[h],y=s.samplers[d.sampler],M=d.target,p=M.node,m=s.parameters!==void 0?s.parameters[y.input]:y.input,x=s.parameters!==void 0?s.parameters[y.output]:y.output;M.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(y),u.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],y=h[2],M=h[3],p=h[4],m=[];for(let g=0,v=f.length;g<v;g++){const b=f[g],w=d[g],E=y[g],C=M[g],_=p[g];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const S=n._createAnimationTracks(b,w,E,C,_);if(S)for(let T=0;T<S.length;T++)m.push(S[T])}const x=new M0(r,void 0,m);return Ji(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,KM)});for(let d=0,y=h.length;d<y;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ld:c.length>1?u=new It:c.length===1?u=c[0]:u=new Ut,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ji(u,r),r.extensions&&ar(n,u,r),r.matrix!==void 0){const h=new gt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new It;n.name&&(r.name=s.createUniqueName(n.name)),Ji(r,n),n.extensions&&ar(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);const c=u=>{const h=new Map;for(const[f,d]of s.associations)(f instanceof pi||f instanceof dn)&&h.set(f,d);return u.traverse(f=>{const d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];Bs[r.path]===Bs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Bs[r.path]){case Bs.weights:c=Tr;break;case Bs.rotation:c=Ar;break;case Bs.translation:case Bs.scale:c=Rr;break;default:n.itemSize===1?c=Tr:c=Rr;break}const u=s.interpolation!==void 0?GM[s.interpolation]:bo,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const y=new c(l[f]+"."+Bs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=qh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Ar?HM:H0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ZM(i,e,t){const n=e.attributes,s=new cs;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){const u=qh(fo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new F,l=new F;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,y=f.max;if(d!==void 0&&y!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(y[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(y[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(y[2]))),f.normalized){const M=qh(fo[f.componentType]);l.multiplyScalar(M)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new ki;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function kp(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=Xh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return At.workingColorSpace!==kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${At.workingColorSpace}" not supported.`),Ji(i,e),ZM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?XM(i,e.targets,t):i})}function $M(i){const e=new It,t=-4.2,n=22.8;e.position.set(t,i(t,n),n),e.rotation.y=2.84;const s=new zc(16764802,4.2,18,1.5);s.position.set(0,3.2,3.6),e.add(s);const r=new zc(13953791,1.8,16,1.6);r.position.set(-1.5,2.4,5.4),e.add(r);const o={wgTorso:null,wgArms:null,notch:null,rabUpper:null,rabPestle:null,ceRoot:null,ceHead:null,ceArmL:null,ceArmR:null,ribbons:[],lanterns:[]};let a=null,l=!1;new vM().load("./models/guanghan.glb",G=>{l||(a=G.scene,a.visible=!1,a.traverse(D=>{D.isMesh&&(D.castShadow=D.receiveShadow=!0,D.name==="OsmanthusFoliage"?(D.material.alphaTest=.22,D.material.transparent=!1,D.material.side=Gt,D.castShadow=!1):D.name.startsWith("ChangE_Ribbon")&&(D.material=D.material.clone(),D.material.side=Gt,D.material.transparent=!0,D.material.opacity=.88,o.ribbons.push({mesh:D,base:new Float32Array(D.geometry.attributes.position.array)}))),D.name==="WuGang_Torso"?o.wgTorso=D:D.name==="WuGang_Arms"?o.wgArms=D:D.name==="AxeNotchGlow"?o.notch=D:D.name==="Rabbit_Upper"?o.rabUpper=D:D.name==="Rabbit_Pestle"?o.rabPestle=D:D.name==="ChangE"?o.ceRoot=D:D.name==="ChangE_Head"?o.ceHead=D:D.name==="ChangE_ArmL"?o.ceArmL=D:D.name==="ChangE_ArmR"?o.ceArmR=D:D.name.startsWith("Lantern_")&&o.lanterns.push(D)}),e.add(a))});const u=28,h=new qt(.012,.042,.19,5);h.scale(1.3,1,.45);const f=new Rt({color:14195274,roughness:.58,metalness:.1,emissive:7027978,emissiveIntensity:.45}),d=new Ni(h,f,u);d.castShadow=!0,d.frustumCulled=!1,e.add(d);const y=Array.from({length:u},()=>({pos:new F(0,-99,0),vel:new F,rot:new Tn,ang:new F,scale:1,life:0})),M=new Ut;function p(){for(let G=0;G<u;G++){const D=y[G];D.pos.set(4.94+(Math.random()-.5)*.16,1.18+(Math.random()-.5)*.18,1.87+(Math.random()-.5)*.16);const W=(Math.random()-.5)*1.7,ce=1.35+Math.random()*2.35;D.vel.set(-Math.cos(W)*ce*.9-.4,1.25+Math.random()*1.85,Math.sin(W)*ce*.9+.35),D.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),D.ang.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),D.scale=.65+Math.random()*.85,D.life=1.15+Math.random()*.75}}const m=Kt(128,128,G=>{const D=G.createRadialGradient(64,64,6,64,64,60);D.addColorStop(0,"rgba(255,244,204,0.58)"),D.addColorStop(.45,"rgba(216,248,242,0.26)"),D.addColorStop(1,"rgba(200,235,240,0)"),G.fillStyle=D,G.fillRect(0,0,128,128)}),x=[];for(let G=0;G<14;G++){const D=new ft(new on(.44,.44),new yt({map:m,transparent:!0,opacity:0,depthWrite:!1,blending:Ii,side:Gt}));D.renderOrder=4,e.add(D),x.push({mesh:D,phase:G/14,seed:G*2.17})}const g=Kt(512,140,G=>{const D=G.createLinearGradient(0,0,512,0);D.addColorStop(0,"rgba(12,32,52,0)"),D.addColorStop(.12,"rgba(14,38,60,0.86)"),D.addColorStop(.88,"rgba(14,38,60,0.86)"),D.addColorStop(1,"rgba(12,32,52,0)"),G.fillStyle=D,G.beginPath(),G.roundRect(14,16,484,108,30),G.fill(),G.strokeStyle="rgba(245,212,130,0.85)",G.lineWidth=3.5,G.beginPath(),G.roundRect(24,24,464,92,24),G.stroke(),G.fillStyle="#ffefc0",G.font='bold 44px "Songti SC","Noto Serif SC",serif',G.textAlign="center",G.textBaseline="middle",G.shadowColor="#ffb84d",G.shadowBlur=10,G.fillText("广寒宫欢迎你",256,72)}),v=new ft(new on(1.95,.54),new yt({map:g,transparent:!0,depthWrite:!1,side:Gt}));v.position.set(-1.32,2.82,2.38),v.rotation.y=.24,e.add(v);const b=new It;b.position.set(-4.95,0,2.1),b.rotation.y=.34;const w=new Rt({color:15253090,metalness:.68,roughness:.28,emissive:4862216,emissiveIntensity:.35}),E=new ft(new ti(2.12,2.34,.1),w);E.position.set(0,1.42,0),b.add(E);const C=new ft(new ti(2.34,.14,.22),new Rt({color:2059386,roughness:.45}));C.position.set(0,2.62,0),b.add(C);for(const G of[-1,1]){const D=new ft(new qt(.045,.055,.4,8),w);D.position.set(G*.82,.2,0),b.add(D)}const _=Kt(640,720,G=>{const D=G.createLinearGradient(0,0,0,720);D.addColorStop(0,"#0d2236"),D.addColorStop(1,"#091726"),G.fillStyle=D,G.fillRect(0,0,640,720),G.strokeStyle="#e8be63",G.lineWidth=10,G.strokeRect(14,14,612,692),G.strokeStyle="#f8df9c",G.lineWidth=2.5,G.strokeRect(28,28,584,664),G.fillStyle="#ffeaad",G.font='bold 42px "Songti SC","Noto Serif SC",serif',G.textAlign="center",G.fillText("玉兔之名 · 广寒传说",320,96),G.strokeStyle="#e8be63",G.lineWidth=2,G.beginPath(),G.moveTo(86,126),G.lineTo(554,126),G.stroke(),G.fillStyle="#e8f3ff",G.font="28px system-ui,sans-serif",G.textAlign="left",["古传嫦娥奔月，居于广寒宫，","白玉兔常伴左右捣制长生药。","吴刚则在月宫金桂树下挥斧不止，","桂树随砍随合，清香万里。","","2013 年，中国探月工程全球征名，","首辆月球车正式定名「玉兔号」，","随「嫦娥三号」软着陆于雨海，","让千年神话与现代航天在此相逢。"].forEach((ce,U)=>G.fillText(ce,56,186+U*52))}),S=new ft(new on(1.98,2.2),new yt({map:_}));S.position.set(0,1.42,.058),b.add(S),e.add(b);const T=70,R=new Float32Array(T*3),N=Array.from({length:T},(G,D)=>({x:2.2+D*1.61803%1*5.4,y:D/T*5.2,z:-1.2+D*.731%1*4.6,phase:D*2.399,spd:.14+D*.29%1*.16})),V=new Ct;V.setAttribute("position",new fn(R,3).setUsage(Rs));const L=Kt(32,32,G=>{const D=G.createRadialGradient(16,16,1,16,16,14);D.addColorStop(0,"#fff7c2"),D.addColorStop(.55,"#ffd54f"),D.addColorStop(1,"rgba(255,213,79,0)"),G.fillStyle=D,G.fillRect(0,0,32,32)}),k=new br(V,new Js({map:L,size:.18,transparent:!0,opacity:.9,depthWrite:!1,blending:Ii,color:16770170}));e.add(k);let B=0,O=-1;function Y(G){G>0&&a&&!a.visible&&(a.visible=!0),B+=G;const D=1.55,W=B*D%1,ce=Math.floor(B*D),U=W<.58?-Math.sin(W/.58*Math.PI*.5):W<.74?Se.lerp(-1,1,(W-.58)/.16):Math.cos((W-.74)/.26*Math.PI*.5),ee=W>=.73&&W<.95?Math.sin((W-.73)/.22*Math.PI):0;W>=.73&&O!==ce&&(O=ce,p()),o.wgTorso&&(o.wgTorso.rotation.z=U*.22,o.wgTorso.rotation.y=-U*.18),o.wgArms&&(o.wgArms.rotation.z=.22-U*.82),o.notch&&o.notch.scale.setScalar(.85+.45*ee);for(let oe=0;oe<u;oe++){const ne=y[oe];if(ne.life>0){ne.life=Math.max(0,ne.life-G),ne.pos.addScaledVector(ne.vel,G),ne.vel.y-=1.62*G,ne.pos.y<.04&&(ne.pos.y=.04,ne.vel.y*=-.35,ne.vel.x*=.65,ne.vel.z*=.65),ne.rot.x+=ne.ang.x*G,ne.rot.y+=ne.ang.y*G,ne.rot.z+=ne.ang.z*G;const xe=ne.scale*Math.min(1,ne.life*2.5);M.position.copy(ne.pos),M.rotation.copy(ne.rot),M.scale.setScalar(xe)}else M.position.set(0,-99,0),M.scale.setScalar(0);M.updateMatrix(),d.setMatrixAt(oe,M.matrix)}d.instanceMatrix.needsUpdate=!0;const J=B*4,Z=Math.sin(J);o.rabUpper&&(o.rabUpper.rotation.x=.08+Z*.14),o.rabPestle&&(o.rabPestle.rotation.x=Z*.34,o.rabPestle.position.y=.2-Z*.04);for(const oe of x){const ne=(B*.34+oe.phase)%1,xe=Math.sin(B*1.9+oe.seed)*(.07+ne*.24);oe.mesh.position.set(.58+xe,.52+ne*1.25,3.58+Math.cos(B*1.4+oe.seed)*.12),oe.mesh.scale.setScalar(.42+ne*1.32),oe.mesh.rotation.z=B*.42+oe.seed,oe.mesh.material.opacity=Math.sin(ne*Math.PI)*.54}o.ceHead&&(o.ceHead.rotation.y=Math.sin(B*.9)*.1),o.ceArmL&&(o.ceArmL.rotation.x=Math.sin(B*1.4)*.14),o.ceArmR&&(o.ceArmR.rotation.x=-.15+Math.sin(B*1.6+.5)*.22);for(const oe of o.ribbons){const ne=oe.mesh.geometry.attributes.position,xe=oe.base;for(let qe=0;qe<ne.count;qe++){const Ve=xe[qe*3],z=xe[qe*3+1],tt=xe[qe*3+2],De=Math.hypot(Ve,z-1.35),Ue=Math.sin(B*2.6-De*4.2)*.075*Math.min(1,De);ne.setXYZ(qe,Ve+Ue*.4,z+Ue*.35,tt+Ue)}ne.needsUpdate=!0}v.position.y=2.82+Math.sin(B*1.8)*.045;for(let oe=0;oe<o.lanterns.length;oe++)o.lanterns[oe].rotation.z=Math.sin(B*1.4+oe*1.3)*.06;s.intensity=3.8+.5*Math.sin(B*1.8);for(let oe=0;oe<T;oe++){const ne=N[oe],xe=((ne.y-B*ne.spd)%5.2+5.2)%5.2+.25;R[oe*3]=ne.x+Math.sin(B*.9+ne.phase)*.38,R[oe*3+1]=xe,R[oe*3+2]=ne.z+Math.cos(B*.7+ne.phase)*.26}V.attributes.position.needsUpdate=!0}return Y(0),{group:e,update:Y,dispose:()=>{l=!0}}}const rs=[["a11","阿波罗 11 号","静海",1969,.67416,23.47314,1,"鹰号载人登月舱。沿梯子下方的靴印走向旗帜，附近布设了激光反射器。"],["ce3","玉兔号","雨海",2013,44.1214,-19.5116,1.4,"嫦娥三号释放了中国第一辆月球车。名称源自“嫦娥奔月、玉兔捣药”的传统神话；转身回望，可见国风漫画风格的广寒宫、嫦娥、吴刚、金桂树与玉兔。"],["ce4","玉兔二号","冯·卡门撞击坑",2019,-45.4446,177.5991,3.3,"嫦娥四号在月背软着陆。这里看不到地球，月球车通过鹊桥中继星与地面通信。"],["a12","阿波罗 12 号","风暴洋",1969,-3.0128,-23.4219,.85,"无畏号在勘测者三号附近着陆。宇航员步行到探测器旁，取回了它的部分零件。"],["a14","阿波罗 14 号","弗拉·毛罗高地",1971,-3.64589,-17.47194,2,"安塔瑞斯号降落在起伏的高地。宇航员用双轮手推车运送工具和岩样。"],["a15","阿波罗 15 号","哈德利月溪",1971,26.13239,3.6333,4.5,"猎鹰号在亚平宁山脉脚下着陆。宇航员首次驾驶月球车考察月溪和山麓。"],["a16","阿波罗 16 号","笛卡尔高地",1972,-8.9734,15.5011,2.8,"猎户座号降落在明亮的月球高地。宇航员开车考察撞击坑，带回大量角砾岩。"],["a17","阿波罗 17 号","陶拉斯－利特罗谷",1972,20.1911,30.7723,5.2,"挑战者号在群山之间着陆。地质学家施密特在短坑附近发现橙色月壤。"]].map(([i,e,t,n,s,r,o,a],l)=>({id:i,name:e,kind:t,lat:s,lon:r,year:n,relief:o,info:a,seed:362+l*31,china:i.startsWith("ce"),rover:l>=5,coords:Math.abs(s).toFixed(3)+"°"+(s<0?"S":"N")+"  "+Math.abs(r).toFixed(3)+"°"+(r<0?"W":"E")})),ut=Math.PI,pr=Se.clamp,mr=Se.smoothstep;function fu(i,e){i=pr(i,-90,90),e=pr(e,-180,180);const t=Math.imul(Math.round((i+90)*1e4),73856093)^Math.imul(Math.round((e+180)*1e4),19349663);return{id:"wild",custom:!0,name:"自由着陆点",kind:"月面探测",lat:i,lon:e,seed:t,relief:1.4+(t>>>0)%310/100,coords:Math.abs(i).toFixed(3)+"°"+(i<0?"S":"N")+"  "+Math.abs(e).toFixed(3)+"°"+(e<0?"W":"E"),info:"点选月面路标查看方位与距离。环形山由此处的经纬度生成，重访时地形保持一致。"}}function Zd(i,e){const t=i.lat*ut/180,n=e.lat*ut/180,s=(e.lon-i.lon)*ut/180,r=Math.sin(s)*Math.cos(n),o=Math.cos(t)*Math.sin(n)-Math.sin(t)*Math.cos(n)*Math.cos(s),a=1737*Math.atan2(Math.hypot(o,r),Math.sin(t)*Math.sin(n)+Math.cos(t)*Math.cos(n)*Math.cos(s)),l=(360+Math.atan2(r,o)*180/ut)%360,u=(xi.startsWith("zh")?["北","东北","东","东南","南","西南","西","西北"]:["N","NE","E","SE","S","SW","W","NW"])[Math.round(l/45)%8];return{km:a,deg:l,text:a<.001?Oe("当前地点"):u+" "+Math.round(l)%360+"° · "+(a<1?Math.round(a*1e3)+" m":a.toFixed(1)+" km")}}const ct=12040377,xt=1645602,Xt=15591900,an=7502211;function QM(i,e){const{box:t,rod:n,ball:s,cyl:r,put:o,end:a}=mi(),l=Kt(256,256,x=>{x.fillStyle="#cd872a",x.fillRect(0,0,256,256);for(let g=0;g<3100;g++){const v=e()*256,b=e()*256,w=2+e()*28;x.fillStyle=e()<.5?"#ffea8366":"#5e210756",x.beginPath(),x.moveTo(v,b),x.lineTo(v+e()*w,b+e()*w),x.lineTo(v-w,b+3),x.fill()}});l.wrapS=l.wrapT=yi,l.repeat.set(3,2);const c=new Rt({map:l,bumpMap:l,bumpScale:.068,metalness:.58,roughness:.34}),u=new Rt({map:Kt(512,256,x=>{x.fillStyle="#bac1cb",x.fillRect(0,0,512,256);for(let g=0;g<512;g+=32)for(let v=0;v<256;v+=32)x.fillStyle=e()<.5?"#152855":"#243970",x.fillRect(g+1,v+1,31,31),x.fillStyle="#779ade",x.fillRect(g+16,v,1,32)}),metalness:.35,roughness:.28,side:Gt}),h=Kt(384,240,x=>{x.fillStyle=i.china?"#d92222":"#a82432",x.fillRect(0,0,384,240);function g(v,b,w,E=0){x.beginPath();for(let C=0;C<10;C++){const _=C*ut/5+E,S=C%2?w*.39:w;x.lineTo(v+Math.sin(_)*S,b-Math.cos(_)*S)}x.fill()}if(i.china){x.fillStyle="#f6de48",g(64,60,36);for(const[v,b]of[[128,24],[154,48],[154,84],[128,108]])g(v,b,12,Math.atan2(64-v,b-60))}else{x.fillStyle="#ebe8df";for(let v=1;v<13;v+=2)x.fillRect(0,240*v/13,384,240/13);x.fillStyle="#193566",x.fillRect(0,0,159,130),x.fillStyle="#ebe8df";for(let v=0;v<9;v++)for(let b=0;b<6-v%2;b++)g(13+26*b+13*(v%2),7+14.4*v,5.6)}}),f=new Rt({side:Gt,map:h,roughness:.84,metalness:.04});function d(x,g,v,b){n(ct,.022,[x,g-.77,v],[x,g,v]),o(new xn(b,24,8,0,2*ut,0,1.25).scale(1,.43,1),Xt,x,g,v,-2.36),s(an,b*.75,b*.08,b*.75,x,g+.09*b,v+.09*b,.79);for(let w=0;w<3;w++){const E=w*2*ut/3;n(xt,.009,[x+b*.79*Math.cos(E),g+b*.6*Math.sin(E),v-b*.6*Math.sin(E)],[x,g+b*.64,v+b*.64])}s(c,.055,.05,.055,x,g+b*.64,v+b*.64)}const y=i.china,M=y?1.05:2.08,p=y?1.32:2.35;o(new qt(M,M,y?1.04:1.72,8),c,0,p,0,0,ut/8);for(const x of[-1,1])for(const g of[-1,1]){const v=x*M*1.5,b=g*M*1.5;r(c,y?.24:.46,.1,v,.068,b),r(an,y?.13:.31,.07,v,.15,b),o(new qt(y?.105:.18,y?.24:.46,.09,22),c,v,.124,b);for(const w of[.165,.29,.63,.72]){const E=C=>[v*(1-.58*C),.18+C*(p+.1),b*(1-.58*C)];n(w>.5?xt:ct,y?.089:.118,E(w),E(w+.039))}for(const w of[-1,1])n(ct,.025,[v,.16,b],[v*.48+w*.16,p*.71,b*.48-w*.16]),n(xt,.019,[v*.75,.52*p,b*.75],[v*.39+w*.34,p*.86,b*.39-w*.34]);n(ct,.068,[v,.18,b],[v*.42,p+.28,b*.42]),n(c,.105,[v*.8,p*.32,b*.8],[v*.5,p,b*.5]);for(const w of[0,1])n(xt,.045,[v,.19,b],[w?0:v*.55,p*.68,w?b*.55:0]);t(xt,.13,p*.67,.13,x*.65*M,p,g*.65*M)}if(o(new qt(.21*M,.43*M,p*.41,24),an,0,p*.49,0),y){t(ct,1.92,.12,1.92,0,1.89,0);for(const x of[-1,1]){t(xt,1.56,.055,1.39,1.83*x,1.89,0,.25),t(u,1.49,.059,1.34,1.83*x,1.9,0,.25);for(const g of[-.55,.55])n(ct,.026,[.8*x,1.21,g],[2*x,1.83,g]);n(ct,.022,[.79*x,1.89,-.68],[.79*x,2.83,-.68]),t(ct,.28,.075,3.82,.44*x,.73,2.64,.395);for(let g=0;g<21;g++)t(an,.31,.05,.035,.44*x,1.48-g*.068,1.02+g*.164,.395)}for(const x of[-1,1]){for(let g=0;g<4;g++)t(ct,.052,.055,1.41,x*(1.059+g*.513),1.912,0,.25),t(xt,.043,.09,.07,x*.44,1.43-g*.48,1.12+g*1.15,.395);t(Xt,.39,.51,.14,x*.61,1.45,.818);for(let g=0;g<7;g++)t(an,.304,.023,.057,x*.61,1.265+g*.057,.894);t(c,.21,.146,.264,x*.81,2.01,.624),r(xt,.058,.102,x*.81,2.01,.778,ut/2);for(const g of[0,1,2])n(Xt,.011,[x*.79,2.74-g*.08,-.68],[x*(1.09-g*.06),2.74-g*.08,-.68])}for(let x=0;x<19;x++)t(ct,.029,.028,.25,-.86+x*.095,1.971,.816);t(Xt,.53,.48,.68,-.44,2.13,0),d(.45,2.68,-.13,.44),t(f,.53,.32,.01,0,1.64,.975)}else{o(new qt(1.85,2.17,.26,8),xt,0,3.26,0,0,ut/8),t(an,2.3,2.1,2.6,0,4.48,-.36);const x=Kt(512,512,L=>{L.fillStyle="#b8b9b2",L.fillRect(0,0,512,512);for(let k=0;k<512;k+=128)for(let B=0;B<512;B+=86){L.fillStyle=e()<.5?"#d5d5ca":"#b9bcb9",L.fillRect(B+1,k+1,84,126),L.strokeStyle="#676965",L.strokeRect(B+1,k+1,84,126);for(let O=0;O<8;O++)L.fillStyle="#565752",L.fillRect(B+4+O*11,k+4,2,2),L.fillRect(B+4+O*11,k+122,2,2)}}),g=new Rt({map:x,bumpMap:x,bumpScale:.014,metalness:.19,roughness:.51});o(new qt(1.43,1.43,1.75,8),g,0,4.64,.74,ut/2,0,ut/8);for(const L of[-1,1]){t(xt,.99,1.53,1.75,1.37*L,4.46,-.69),s(L<0?c:ct,.53,.74,.69,1.54*L,4.8,.35),t(an,.62,.9,.66,L*.93,5.48,-.48);for(const k of[-.95,.56])r(xt,.11,.37,L*1.91,4.27,k);n(ct,.021,[L*.72,5.43,0],[L*.72,6.98,0]),n(Xt,.025,[L*.52,6.83,0],[L*.92,6.83,0]),n(ct,.037,[L*.27,3.38,2.11],[L*.27,.28,3.58])}for(let L=0;L<6;L++)t(xt,.033,1.57,.045,-1.36+L*.54,2.38,1.93),t(ct,.28,.114,.12,-.74+L*.296,5.56,1.42);for(const L of[-1,1]){for(let k=0;k<4;k++)t(ct,.024,.91,.04,L*(1.2+k*.11),4.41,.96);n(Xt,.024,[L*.54,3.51,2.39],[L*.54,4.06,2.39]),n(Xt,.024,[L*.54,4.06,2.39],[L*.54,4.28,1.61]),n(ct,.039,[L*.6,3.51,2.39],[L*.6,3.02,1.91])}t(xt,1.01,1.14,.14,0,4.05,1.675),t(Xt,.93,1.06,.14,0,4.05,1.68),t(f,.56,.32,.025,0,4.17,1.77),t(ct,1.34,.12,1.06,0,3.46,2.01);for(let L=0;L<10;L++)t(ct,.53,.044,.095,0,.43+L*.305,3.5-L*.145);d(-.75,6.35,-.48,.57),d(-1.43,6.76,.41,.53),n(ct,.033,[-1.43,6.76,.41],[-.74,5.78,.11]),n(xt,.023,[-1.43,6.76,.41],[-1.5,4.9,.41]),t(xt,.71,.143,.17,.27,5.86,1.527);for(let L=0;L<6;L++)t(ct,.043,.14,.038,.012+.099*L,5.86,1.621);for(const L of[-1,1]){t(xt,1.09,.072,.41,L*.7,5.412,1.778,0,0,-L*.149),t(ct,1.113,.026,.408,L*.7,5.461,1.775,0,0,-L*.149),t(xt,.16,.78,.26,L*1.228,4.976,1.55,0,0,L*.21),t(c,.225,.62,.25,L*1.183,4.12,1.41);for(let k=0;k<7;k++)t(k%2===0?an:xt,.031,.55,.33,L*(.46+.132*k),5.691,.787);n(ct,.021,[L*.18,5.56,1.652],[L*.14,4.68,1.659]),t(xt,.36,.22,.1,L*.69,4.303,1.68);for(let k=0;k<4;k++)t(ct,.31,.017,.028,L*.69,4.227+k*.05,1.74)}const v=new Rt({color:993337,roughness:.16,metalness:.45,emissive:200731});for(const L of[-1,1]){const B=[[.22,5.34],[1.16,5.21],[.63,4.71],[.26,4.86]].map(([O,Y])=>new Ee(L*O,Y));o(new lu(new Bd(B)),v,0,0,1.686);for(let O=0;O<4;O++){const Y=B[O],G=B[(O+1)%4];n(xt,.055,[Y.x,Y.y,1.68],[G.x,G.y,1.68]),n(an,.016,[Y.x,Y.y,1.734],[G.x,G.y,1.734])}for(let O=0;O<4;O++)t(an,.035,.31,.043,L*(.71+.095*O),4.24,1.646);n(Xt,.024,[L*.46,4.59,1.78],[L*1.21,4.53,1.68]),t(an,.13,.44,.06,L*.49,4.04,1.764);for(const O of[3.69,4.39])t(ct,.21,.09,.065,L*.45,O,1.8);n(xt,.045,[L*.44,3.34,2.42],[L*.44,.32,3.76]);for(const O of[-1.12,.86]){t(c,.43,.4,.52,L*1.91,4.55,O);for(const Y of[-1,1])o(new qt(.079,.145,.24,12),an,L*2.15,4.55+Y*.11,O,0,0,L*ut/2),r(xt,.14,.01,L*2.276,4.55+Y*.11,O,0,0,ut/2),o(new qt(.065,.133,.24,12),xt,L*1.89,4.55+.31*Y,O,0,0,Y>0?ut:0)}for(let O=0;O<3;O++)t(O===1?xt:c,.49,.51,.19,L*1.26,1.77+O*.55,1.62),t(an,.54,.03,.22,L*1.26,1.54+O*.55,1.62)}for(let L=0;L<11;L++)t(an,.7,.021,.018,0,3.535,1.65+.084*L);t(xt,.34,.107,.049,0,3.782,1.77),n(ct,.02,[-.126,3.786,1.808],[.126,3.786,1.808]),o(new qt(.55,.71,.31,24),xt,0,6.01,.74),r(ct,.56,.065,0,6.195,.74),r(xt,.41,.067,0,6.206,.74);for(let L=0;L<24;L++){const k=L*ut/12;r(Xt,.021,.048,.497*Math.cos(k),6.24,.74+.497*Math.sin(k))}const b=[];for(let L=0;L<30;L++)b.push(Q(-3.76-.097*L,.016,5+.36*Math.sin(L*.41)));o(new Er(new To(b),54,.014,5),xt,0,0,0),o(new qt(.28,.56,.17,12),Xt,-6.64,.11,4.78),r(c,.24,.34,-6.64,.36,4.78),r(ct,.26,.057,-6.64,.55,4.78);for(let L=0;L<3;L++){const k=L*ut*2/3;n(xt,.018,[-6.64,.31,4.78],[-6.64+.63*Math.sin(k),.015,4.78+.63*Math.cos(k)])}const w=new on(1.52,.94,32,6),E=w.attributes.position;for(let L=0;L<E.count;L++)E.setZ(L,.067*Math.sin(14*E.getX(L)+E.getY(L)*3)+.04*Math.cos(E.getX(L)*8));o(w,f,5.49,1.91,3),r(ct,.022,2.48,4.72,1.24,3),t(ct,1.57,.025,.025,5.49,2.39,3),t(Xt,.85,.08,.63,-3.8,.41,5,.7);for(let L=0;L<10;L++)for(let k=0;k<6;k++)t(11720427,.06,.04,.062,-4.16+.08*L,.61-.062*k,4.85+.074*k,.7);for(const L of[-1,1])n(ct,.026,[-3.8+L*.34,0,5.29],[-3.8+L*.34,.46,4.93]);const C=-5.2,_=7.8;for(let L=0;L<3;L++){const k=L*ut*2/3+.3;n(ct,.014,[C+.42*Math.cos(k),0,_+.42*Math.sin(k)],[C,1.18,_])}t(Xt,.28,.22,.44,C,1.3,_,0,.45),r(xt,.065,.14,C+.11,1.3,_-.21,ut/2,0,-.45);const S=3.3,T=6.4;r(ct,.014,1.65,S,.82,T),t(ct,.36,.016,.016,S,1.62,T,0,.35);const R=new Rt({color:15594231,metalness:.38,roughness:.28,side:Gt});o(new on(.32,1.22),R,S,.98,T,0,.35);const N=-6.8,V=-1.8;for(let L=0;L<3;L++){const k=L*ut*2/3;n(ct,.018,[N+.62*Math.cos(k),0,V+.62*Math.sin(k)],[N,1.42,V])}o(new xn(.86,20,8,0,2*ut,0,1.08).scale(1,.36,1),new Rt({color:13222578,metalness:.55,roughness:.42,wireframe:!0}),N,1.92,V,-2.25),n(c,.026,[N,1.42,V],[N,2.24,V+.34]),t(ct,.48,.22,.32,1.65,.11,4.85,0,-.22),t(xt,.46,.04,.3,1.65,.23,4.85,0,-.22)}if(i.id==="a12"){for(let v=0;v<3;v++){const b=v*ut*2/3,w=Math.cos(b),E=Math.sin(b);r(Xt,.28,.09,8+w*1.9,.05,-7+E*1.9),n(Xt,.05,[8+1.9*w,.1,-7+1.9*E],[8,1.48,-7]),n(Xt,.038,[8+1.9*w,.1,-7+1.9*E],[8,.71,-7])}t(Xt,1.05,.58,.92,8,1.04,-7),r(Xt,.052,2.07,8,2.02,-7),d(8+.41,1.93,-7,.47),t(u,1.97,.08,1.06,8,3.04,-7,.75)}if(i.id==="a14"){for(const x of[-1,1])r(xt,.26,.134,6.4+.48*x,.263,5,0,0,ut/2),r(ct,.17,.14,6.4+.48*x,.263,5,0,0,ut/2),n(ct,.022,[6.4+.41*x,.34,5],[6.4+.28*x,.89,6.28]);t(ct,.58,.04,.04,6.4,.89,6.28),t(Xt,.94,.26,1.16,6.4,.52,5);for(let x=0;x<4;x++)r(an,.07,.72,6.08+x*.17,.91,4.57);t(c,.61,.34,.51,6.48,.79,5.11)}if(y||i.rover){const x=y?4:6.7,g=y?5.4:6.5,v=y?.58:.92,b=y?3:2;for(const w of[-1,1])for(let E=0;E<b;E++){const C=(E/(b-1)-.5)*(y?1.03:2.26),_=y?.165:.39;r(xt,_,.19,x+v*w,_,g+C,0,0,ut/2),r(y?c:an,_*.65,.2,x+v*w,_,g+C,0,0,ut/2);for(let S=0;S<18;S++){const T=S*ut/9;t(ct,.205,.02,.024,x+v*w,_+_*Math.cos(T),g+C+_*Math.sin(T),T)}n(ct,.032,[x+v*w,_,g+C],[x,.48,g+C*.61])}if(t(c,v*1.58,.36,y?1.38:2.65,x,.5,g),y){for(const E of[-1,1])t(u,.71,.038,1.28,x+.86*E,.72,g,0,0,.12*E),t(xt,.71,.025,1.29,x+.86*E,.687,g,0,0,.12*E);t(Xt,.85,.055,1.29,x,.71,g),t(f,.39,.23,.01,x,.5,g+.695),r(ct,.038,.72,x,1.03,g+.38),t(Xt,.4,.16,.18,x,1.41,g+.38),t(xt,.47,.18,.123,x,1.416,g+.45);for(const E of[-1,1]){const C=x+.134*E;for(const[_,S,T]of[[.087,.53,ct],[.073,.55,xt],[.047,.564,2707820],[.029,.57,xt]])r(T,_,.02,C,1.414,g+S,ut/2);t(an,.045,.39,1.42,x+.454*E,.51,g),t(Xt,.146,.104,.092,x+.332*E,.606,g+.713),r(xt,.035,.056,x+.332*E,.606,g+.78,ut/2);for(const _ of[-.64,0,.64])t(ct,.697,.046,.019,x+.86*E,.723,g+_,0,0,.12*E);for(const _ of[.51,1.21])t(ct,.017,.052,1.303,x+_*E,.718+(_-.86)*.12,g);for(let _=0;_<3;_++){const S=x+v*E,T=(_-1)*.515;n(Xt,.036,[S,.17,g+T],[x+.51*E,.42,g+T*.54]),n(an,.022,[S,.184,g+T],[x+.51*E,.39,g+T*.54-.18]),r(ct,.062,.253,S,.165,g+T,0,0,ut/2);for(let R=0;R<8;R++){const N=R*ut/4;n(an,.009,[S+E*.106,.165,g+T],[S+E*.106,.165+.136*Math.sin(N),g+T+.136*Math.cos(N)])}}}for(let E=0;E<9;E++)r(E%3?ct:xt,.048,.027,x,.784+E*.063,g+.38);const w=[Q(x-.13,.75,g+.25),Q(x-.059,.86,g+.42),Q(x-.071,1.2,g+.42),Q(x,1.376,g+.39)];o(new Er(new To(w),14,.013,6),xt,0,0,0),r(Xt,.155,.079,x,.77,g+.38),t(an,.42,.095,.31,x+.18,.781,g-.27);for(let E=0;E<8;E++)t(xt,.022,.021,.265,x+.028+E*.044,.836,g-.27);r(ct,.011,.643,x+.326,1.053,g-.49),s(Xt,.03,.03,.03,x+.326,1.37,g-.49),d(x-.2,1.12,g-.37,.24),n(ct,.024,[x-.22,.46,g+.68],[x-.34,.52,g+1.04]),n(c,.019,[x-.34,.52,g+1.04],[x-.26,.34,g+1.28]),r(xt,.052,.09,x-.26,.28,g+1.31,.4),r(ct,.04,.44,-.32,2.52,.36),t(Xt,.24,.16,.2,-.32,2.78,.36),r(xt,.048,.06,-.32,2.78,.48,ut/2)}else{for(const w of[-1,1])t(Xt,.55,.64,.1,x+w*.39,1,g-.34,-.21);d(x+.58,1.71,g+.9,.42),r(an,.023,2,x-.62,1.37,g+.94)}}const m=a();for(const x of m.children)x.castShadow=x.receiveShadow=!0;return m}function eb(i){const e=mi();if(!i.china)for(let t=0;t<39;t++){const n=t/38,s=n<.47?n*10:4.7+(n-.47)*5,r=3.84+Math.sin(n*ut)*1.65+(t%2?.11:-.11)+Math.max(n-.48,0)*11,o=n<.47?-.33:-1.12;for(let a=0;a<9;a++)e.box(4802372,.023,.006,.119,s+(a-4)*.032*Math.cos(o),.006,r-(a-4)*.032*Math.sin(o),0,o)}if(i.rover||i.china){const t=i.china?4:6.7,n=i.china?5.4:6.5;if(i.china)for(let s=0;s<12;s++)for(const r of[-1,1])e.box(6841186,.17,.004,.026,(.46+s*.01)*r,.0045,4.4+s*.05);for(let s=0;s<104;s++){const r=s/104,o=r*ut,a=t*.5;for(const l of[-1,1]){const c=a+l*(i.china?.58:.92);e.box(s%3?6578783:5525582,.169,.004,.023,a-c*Math.cos(o),.0045,n-.4+c*Math.sin(o),0,o)}}}return e.end()}function tb(i,e,t){const n=Array.from({length:37},()=>{const p=t()*ut*2,m=2+t()**2*28,x=22+m+t()*114;return[x*Math.sin(p),x*Math.cos(p),m]});if(e.custom){n.push([-.5,-14,10.3],[21,2,8.7],[-17,6,6.9]);for(let p=0;p<22;p++){const m=t()*2*ut,x=1.9+5*t(),g=13+x+t()*47;n.push([Math.sin(m)*g,Math.cos(m)*g,x])}}function s(p,m){const x=Math.hypot(p,m);if(!e.custom&&x<14)return 0;let g=.28*Math.sin(p*.43+m*.16)*Math.sin(m*.25)+.082*Math.sin(p*1.18-m*1.31);g+=e.relief*.47*Math.sin(p*.082)*Math.cos(m*.046);for(const[E,C,_]of n){const S=((p-E)**2+(m-C)**2)/(_*_);S<2.25&&(g+=_*(.075*Math.exp(-12*(S-1)**2)-.24*(1-mr(S,0,1))))}const v=Math.atan2(p,m),b=e.seed,w=1.7+.58*Math.sin(7*v+b)+.32*Math.cos(v*21)+.13*Math.cos(v*49+b)+.06*Math.cos(133*v);return g*(e.custom?mr(x,2,6):mr(x,14,32))+e.relief*w*3.7*mr(x,75+17*Math.sin(8*v),212+16*Math.sin(19*v))}const r=new on(520,520,244,244).rotateX(-ut/2),o=r.attributes.position,a=[];for(let p=0;p<o.count;p++){const m=o.getX(p),x=o.getZ(p),g=s(m,x);o.setY(p,g),r.attributes.uv.setXY(p,m/8,x/8);const v=e.custom?0:Math.exp(-.087*(m*m+x*x)),b=(e.id==="a16"?1:.82)*(.9-.37*v+.17*t()+.13*Math.sin(.43*m)*Math.cos(.25*x));a.push(b,b*.968,b*.95)}r.setAttribute("color",new ht(a,3)),r.computeVertexNormals();const l=Kt(1024,1024,(p,m,x)=>{const g=p.createImageData(m,x);for(let v=0;v<g.data.length;v+=4){const b=124+74*t()+34*t();g.data.set([b,b*.985,b*.97,255],v)}p.putImageData(g,0,0);for(let v=0;v<620;v++){const b=t()*m,w=t()*x,E=t()*84+8,C=p.createRadialGradient(b,w,0,b,w,E);C.addColorStop(0,t()<.52?"#2c2a2e28":"#ebe5db24"),C.addColorStop(1,"#88888800"),p.fillStyle=C,p.fillRect(b-E,w-E,2*E,2*E)}for(let v=0;v<190;v++){const b=t()*m,w=t()*x,E=3+t()**2.4*22,C=p.createRadialGradient(b-E*.22,w-E*.22,E*.35,b,w,E*1.25);C.addColorStop(0,"rgba(28,28,34,0.34)"),C.addColorStop(.68,"rgba(110,108,105,0.06)"),C.addColorStop(.86,"rgba(242,238,230,0.28)"),C.addColorStop(1,"rgba(140,140,140,0)"),p.fillStyle=C,p.beginPath(),p.arc(b,w,E*1.25,0,2*ut),p.fill()}for(let v=0;v<18e3;v++){const b=t()*m,w=t()*x,E=.45+t()**7.5*5.2;p.fillStyle="#20212662",p.beginPath(),p.ellipse(b+E*.62,w,E*1.28,E*.66,-.3,0,2*ut),p.fill(),p.fillStyle="#ece8e178",p.beginPath(),p.arc(b,w,E*.72,0,2*ut),p.fill()}});l.wrapT=l.wrapS=yi,l.anisotropy=8;const c=new Rt({vertexColors:!0,map:l,bumpMap:l,bumpScale:.052,roughness:.96});if(e.id==="a17"){const p=new ft(new Oo(1.2,29),new Rt({map:l,color:11626561}));p.rotation.x=-ut/2,p.position.set(-5.6,.003,2.7),p.scale.y=.57,p.receiveShadow=!0,i.add(p)}const u=new ft(r,c);u.receiveShadow=!0,i.add(u);const h=new wr(1,2),f=h.attributes.position;for(let p=0;p<f.count;p++){const m=f.getX(p),x=f.getY(p),g=f.getZ(p),v=.86+.15*Math.sin(5*m+3*g)*Math.cos(7*x)+.084*Math.cos(11*g-3*x);f.setXYZ(p,m*v+.21*x,Math.min(.61,x*v),g*v)}h.computeVertexNormals();const d=new Ni(h,new Rt({map:l,bumpMap:l,bumpScale:.085,roughness:.94}),2700),y=new Ut,M=new Xe;for(let p=0;p<d.count;p++){const m=t()*ut*2,x=1+t()**2*103;let g=Math.cos(m)*x,v=Math.sin(m)*x;e.id==="ce3"&&Math.hypot(g+4.2,v-22.8)<8.4&&(g+=18,v-=12);const b=.018+t()**7*(x<11?.14:x<21?.42:1.56);y.position.set(g,s(g,v)-b*.18,v),y.scale.set(b*(1+t()*.88),b*.77,b),y.rotation.set(t(),t()*6,t()*.7),y.updateMatrix(),d.setMatrixAt(p,y.matrix),d.setColorAt(p,M.setScalar(.22+t()*.48))}return d.castShadow=d.receiveShadow=!0,i.add(d),s}function nb(i,e,t,n){let s=t.seed;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=new It;i.add(o);const a=tb(o,t,r);t.custom||o.add(QM(t,r),eb(t));const l=t.id==="ce3"?$M(a):null;l&&o.add(l.group);const c=new Ro(16774890,3.62);c.position.set(-33,17,13),c.castShadow=!0;const u=c.shadow;u.mapSize.setScalar(n.shadow),Object.assign(u.camera,{left:-26,right:26,top:26,bottom:-26,near:.2,far:89}),u.camera.updateProjectionMatrix(),u.bias=-15e-5,u.normalBias=.023,u.autoUpdate=!1,u.needsUpdate=!0,e.shadowMap.enabled=!0;const h=new Ro(7910143,.44);h.position.set(22,28,-24),o.add(c,c.target,h,new Gd(10466526,12498860,.36));const f=new It;i.add(f);const d=[];for(let U=0;U<3e3;U++)d.push(...Q().setFromSphericalCoords(2700,Math.acos(r()),r()*ut*2));const y=new Ct;y.setAttribute("position",new ht(d,3)),f.add(new br(y,new Js({color:8489121,size:1.1,sizeAttenuation:!1})));const M=Math.asin(Math.cos(t.lat*ut/180)*Math.cos(t.lon*ut/180));let p;if(M>0){const U=new cu().load("./maps/2k_earth_daymap.jpg");U.colorSpace=un,p=new It;const ee=new ft(new xn(28,48,32),new Rt({map:U,emissiveMap:U,emissive:8165320,roughness:.72})),J=new ft(new xn(29.8,36,24),new yt({color:5089535,transparent:!0,opacity:.26,side:Qt,blending:Ii,depthWrite:!1}));p.add(ee,J),p.position.set(.35*Math.cos(M),Math.sin(M),-.94*Math.cos(M)).setLength(1580),ee.rotation.set(.46,-.74,-.3),f.add(p)}const m=180,x=new Float32Array(m*3),g=new Float32Array(m*3),v=new Float32Array(m),b=new Ct;b.setAttribute("position",new fn(x,3).setUsage(Rs));const w=Kt(64,64,U=>{const ee=U.createRadialGradient(32,32,0,32,32,32);ee.addColorStop(0,"rgba(225,220,210,0.65)"),ee.addColorStop(.5,"rgba(175,170,162,0.22)"),ee.addColorStop(1,"rgba(140,136,130,0)"),U.fillStyle=ee,U.fillRect(0,0,64,64)}),E=new Js({map:w,size:.42,transparent:!0,opacity:.55,depthWrite:!1,color:14341320}),C=new br(b,E);C.frustumCulled=!1,o.add(C);let _=0;function S(U,ee,J,Z,oe,ne){for(let xe=0;xe<Z;xe++){const qe=_++%m,Ve=qe*3,z=r()*ut*2,tt=.15+r()*oe;x[Ve]=U+Math.cos(z)*tt,x[Ve+1]=ee+.05,x[Ve+2]=J+Math.sin(z)*tt;const De=.6+r()*1.8;g[Ve]=Math.cos(z)*De*oe,g[Ve+1]=ne*(.45+r()*.75),g[Ve+2]=Math.sin(z)*De*oe,v[qe]=.65+r()*.55}}function T(U){let ee=!1;for(let J=0;J<m;J++){const Z=J*3;if(v[J]>0){ee=!0,v[J]=Math.max(0,v[J]-U),x[Z]+=g[Z]*U,x[Z+1]+=g[Z+1]*U,x[Z+2]+=g[Z+2]*U,g[Z+1]-=1.62*U;const oe=a(x[Z],x[Z+2])+.02;x[Z+1]<oe&&(x[Z+1]=oe,v[J]=0)}else x[Z+1]=-999}C.visible=ee,ee&&(b.attributes.position.needsUpdate=!0)}const R=Q(),N=Q(),V=t.custom?0:t.china?10.9:t.rover?17:14,L={site:t,group:o,sky:f,location:t,altitude:0,speed:0,descent:0,stepped:!1,eye:R,reset:D,update:W,dispose:ce};let k=0,B=0,O=0,Y=0,G=!1;L.earthrise=U=>{if(!p)return;const ee=-.04+.32*mr(U,0,9);p.position.set(-.24,Math.sin(ee),-Math.cos(ee)).setLength(1580),p.scale.setScalar(1.52)};function D(){p&&(p.scale.setScalar(1),p.position.set(.35*Math.cos(M),Math.sin(M),-.94*Math.cos(M)).setLength(1580)),L.rise=null,L.descent=4,L.stepped=!1,k=B=O=Y=0,G=!1,v.fill(0),R.set(t.custom?0:t.china?1.8:t.rover?2.93:1.74,8,V+14),W(0,Q(),1)}function W(U,ee,J,Z=!1){if(N.copy(R),L.stepped=!1,ee.lengthSq()&&(L.descent=0),L.descent){const tt=L.descent;L.descent=Math.max(0,L.descent-U);const De=mr(L.descent,0,4);R.z=V+14*De,R.y=1.64+(t.custom?22:6.36)*De,U>0&&L.descent>0&&L.descent<2.6&&!t.custom&&S(0,a(0,0),0,Math.ceil(3+4*(1-L.descent/2.6)),2.4,.55),tt>0&&L.descent===0&&S(R.x,a(R.x,R.z),R.z,18,1.5,.7)}else{if(L.guided&&ee.lengthSq()===0){const Ue=mr(L.guided,4,10);R.z=V-(t.china?2.25:5.7)*Ue,R.x=t.china?1.8+1.06*Ue:1.74-1.96*Ue,k=L.guided>4&&L.guided<10?Math.pow(Math.abs(Math.sin((L.guided-4)*1.55)),.75)*(Z?.16:.36):Se.damp(k,0,7,U)}else{const Ue=ee.length(),_e=U*pr(J*1.9,.06,18)/Math.max(1,Ue),nt=Math.hypot(ee.x,ee.z),fe=a(R.x,R.z)+1.64;if(ee.y>.22||R.y-k-O>fe+.95)k=Se.damp(k,0,10,U),B=0,O=Se.damp(O,0,10,U),G=!1,R.addScaledVector(ee,_e);else{R.x+=ee.x*_e,R.z+=ee.z*_e,ee.y<-.22&&(R.y+=ee.y*_e),nt>.04&&U>0&&(Y+=U*1.9,k<=.001&&B<=0&&(B=Z?pr(1.16+Math.log1p(J)*.12,1.12,1.36):pr(1.56+Math.log1p(J)*.2,1.5,1.98),G=!0)),(k>0||B>0)&&(B-=1.62*U,k+=B*U,k<=0&&(k=0,B=0,G&&(G=!1,O=Z?-.03:-.09,L.stepped=!0,S(R.x,a(R.x,R.z),R.z,12,.52,.55)))),O=Se.damp(O,0,8,U);const pt=a(R.x,R.z)+1.64;R.y=pt+k+O}}const tt=Math.hypot(R.x,R.z);tt>108&&(R.x*=108/tt,R.z*=108/tt);const De=t.china?1.46:2.41;if(!t.custom&&R.y<(t.china?3.2:6.6)&&Math.hypot(R.x,R.z)<De){const Ue=Math.atan2(R.z,R.x);R.x=Math.cos(Ue)*De,R.z=Math.sin(Ue)*De}R.y=pr(R.y,a(R.x,R.z)+1.52,52)}U>0&&(T(U),l?.update(U));const oe=t.lat*ut/180,ne=Math.hypot(R.x,R.z-V)/1737e3,xe=Math.atan2(R.x,V-R.z),qe=Math.asin(pr(Math.sin(oe)*Math.cos(ne)+Math.cos(oe)*Math.sin(ne)*Math.cos(xe),-1,1)),Ve=t.lon+Math.atan2(Math.sin(xe)*Math.sin(ne)*Math.cos(oe),Math.cos(ne)-Math.sin(oe)*Math.sin(qe))*180/ut;L.location={lat:qe*180/ut,lon:(Ve+540)%360-180},L.altitude=Math.max(1.64,R.y-a(R.x,R.z)),L.speed=U?N.distanceTo(R)/U/1e3:0;const z=!Z&&k>0?Math.sin(Y)*.045*Math.min(1,k*4):0;o.position.set(-(R.x+z),-R.y,-R.z),o.updateMatrixWorld(),u.updateMatrices(c)}function ce(){l?.dispose?.();const U=new Set;for(const ee of[o,f])ee.removeFromParent(),ee.traverse(J=>{J.geometry?.dispose(),J.material&&U.add(J.material)});for(const ee of U)ee.map?.dispose(),ee.dispose();u.dispose(),e.shadowMap.enabled=!1}return D(),L}function ib(){const i=[new F(-.97,.243,0),new F(.97,-.243,0),new F],e=[new F(.5062,.4324,.06),new F(.4422,.4324,-.06),new F(-.9484,-.8648,0)],t=new F;function n(h){for(let f=1;f<3;f++)for(let d=0;d<f;d++){t.subVectors(i[d],i[f]);const y=h/(t.lengthSq()*t.length());e[f].addScaledVector(t,y),e[d].addScaledVector(t,-y)}}function s(h){for(let f=0;f<3;f++)i[f].addScaledVector(e[f],h)}const r=1/128,o=r/(2-Math.cbrt(2)),a=r-2*o;let l=0,c=0;function u(h,f){for(l+=h;l>=r;)n(o/2),s(o),n((o+a)/2),s(a),n((o+a)/2),s(o),n(o/2),l-=r,++c%4===0&&f?.(i)}return{p:i,v:e,advance:u}}const Cn={rate:1,time:0};let mh=1;const Wn={get value(){return Cn.rate||mh},get label(){return Number(this.value.toPrecision(4))+"×"},get fraction(){return(Math.log10(this.value)+2)/4},set(i){Cn.rate=mh=10**(Math.max(0,Math.min(1,i))*4-2)},nudge(i){this.set(this.fraction+i/400)},pause(){Cn.rate=Cn.rate?0:mh}},Ia=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],jh=Q(0,1,0),G0=[];function pu(i,e,t){for(const[n,s]of i.entries()){const r=he[s],o=he[e].p,a=r.p.clone().sub(o);r.orbit={center:o,offset:a,angle:0,omega:2*Math.PI/t[n]},G0.push(r)}}pu(Ia,"sun",[45,67,98,130,178,242,311,402]);pu(["station","moon"],"earth",[1/0,32]);pu(["io","europa","ganymede","callisto"],"jupiter",[37,48,62,78]);pu(["titan"],"saturn",[65]);const $d=["alpha","beta","proxima"].map(i=>he[i]),Qd=he.tris.p.clone().add(Q(0,38e5,-125e5)),sb=he.tris.p.clone().sub(Qd),rb=he.tri.p.clone().sub(he.tris.p),Bp=ib(),ob=new An().setFromEuler(new Tn(.68,-.34,.22)),W0=()=>Cn.time*.008;for(const i of $d)i.trail={points:Array.from({length:128},()=>Q()),next:0,count:0};function X0(i,e){i.copy(e).applyQuaternion(ob).multiplyScalar(445e4).add(Qd)}function ab(i){for(let e=0;e<3;e++){const t=$d[e].trail;X0(t.points[t.next],i[e]),t.next=(t.next+1)%t.points.length,t.count=Math.min(t.count+1,t.points.length)}}function q0(i){Bp.advance(i*2.6,ab);for(let e=0;e<3;e++)X0($d[e].p,Bp.p[e])}q0(0);function lb(i){const e=Cn.time+=i*Cn.rate;for(const t of G0){const n=t.orbit;n.angle=e*n.omega,t.p.copy(n.offset).applyAxisAngle(jh,n.angle).add(n.center)}he.tris.p.copy(sb).applyAxisAngle(jh,W0()).multiplyScalar(.93+.07*Math.cos(e*.05)).add(Qd),he.tri.p.copy(he.tris.p).add(rb),q0(i*Cn.rate)}const Co=new An().setFromEuler(new Tn(.4,-.51,.3,"ZYX")),Vc=Q(0,0,1).applyQuaternion(Co),Hc={m31:new Tn(-Math.acos(.34),0,-.976,"ZYX"),opo0328a:new Tn(-Math.acos(.127),0,-.1,"ZYX")},Gc={aurora:[.865,.879],typhoon:[.903,.605],storm:[.647,.373]};for(const i of rs)Gc[i.id]=[.5+i.lon/360,.5+i.lat/180];const Li={blueRing:["进入蓝色星环","m31",()=>Q(.19,-.57,.114).applyEuler(Hc.m31).multiplyScalar(he.m31.r)],dustLane:["穿越尘埃带","opo0328a",()=>Q(-.25,-.71,.066).applyEuler(Hc.opo0328a).multiplyScalar(he.opo0328a.r)],m31View:["星系全景","m31"],hatView:["星系全景","opo0328a"],landing:["月面着陆","moon"],orbit:["返回月轨","moon"],reset:["回到着陆点","moon"],activeSun:["太阳活动","sun",()=>Q(0,0,he.sun.r*2.75)],storm:["大红斑风暴","jupiter",()=>Q(0,0,he.jupiter.r*1.32)],typhoon:["台风与雷暴","earth",()=>Q(0,0,he.earth.r*1.36)],aurora:["极地极光","earth",()=>Q(0,0,he.earth.r*1.44)],cabin:["进入天和核心舱","station",()=>Vc.clone().multiplyScalar(.003)],system:["俯瞰太阳系","sun",()=>Q(0,7.5,3.6).multiplyScalar(Nn)],earthMoon:["地月公转","earth",()=>Q(0,89500,24e3)],rings:["穿入土星环","saturn",()=>Q(0,-Math.sin(.331),Math.cos(.331)).multiplyScalar(1.58*he.saturn.r).applyAxisAngle(Q(0,0,1),.2)],arm:["深入涡状星系","heic0506a",()=>Q(-.21,.046,.085).multiplyScalar(he.heic0506a.r)],outside:["从轨道看","tris"],suns:["三日共舞","tris",()=>Q(0,0,he.tris.r*9.5).applyAxisAngle(jh,W0())],pale:["回望暗淡蓝点","voyager",()=>Q(0,0,.008)],rise:["月面地出","moon",()=>Q(0,0,he.moon.r*1.008)],lab:["进入智子实验场","tri"],galaxy:["银河与猎户臂","milky"],core:["银心黑洞","hole"],photon:["靠近光子环","hole",()=>Q(0,0,he.hole.r*5.1)],disk:["俯瞰吸积盘","hole",()=>Q(0,4.3,6.3).multiplyScalar(he.hole.r)],home:["返回舱外","station"]};for(const i of rs)Li[i.id]=[i.name,"moon",()=>Q(0,0,he.moon.r*1.008)];for(const i of["sun","earth","moon","saturn","jupiter","tris"])Li[i]=["近看"+he[i].name,i,()=>Q(0,0,he[i].r*1.055)];function Fl(i,e=t=>t.d){const t=(r,o,a)=>{const l=Math.max(0,Math.min(1,(r-o)/(a-o)));return 1-l*l*l*(l*(l*6-15)+10)};if(i===he.earth||i===he.moon){const r=i===he.earth,o=r?he.moon:he.earth;return 1-(r?.922:.72)*t(e(o),o.r*3.2,o.r*3.2+24e3)}if(i!==he.sun)return 1;let n=0,s=1;for(const r of Ia){const o=he[r],a=t(e(o),Math.max(76e3,o.r*6),Math.max(14e5,o.r*34));a>n&&(n=a,s=Math.min(1,.015*Math.sqrt(Nn*e(i))/i.r))}return 1-(1-s)*n}Object.assign(nm,{钟:"鐘",厘:"釐",旷:"曠",篮:"籃",宽:"寬",摄:"攝",亿:"億",题:"題",没:"沒",龙:"龍",氢:"氫"});const j0=`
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
`).map(i=>i.split("|")),cb=5;function ub(i){const e=j0[i];return e?xi.startsWith("zh")?Oe(e[0]):e[qc.indexOf(xi)-1]:""}const hb={sun:[1392700,28,"25 d","5,500"],mercury:[4879,.38,"59 d","−180 … 430","3.2 min"],venus:[12104,.91,"243 d","465","6 min"],earth:[12742,1,"23.9 h","15","8.3 min"],moon:[3475,.17,"27.3 d","−173 … 127","8.3 min"],mars:[6779,.38,"24.6 h","−65","12.7 min"],jupiter:[139820,2.53,"9.9 h","−110","43 min"],saturn:[116460,1.07,"10.7 h","−140","80 min"],uranus:[50724,.89,"17.2 h","−195","2.7 h"],neptune:[49244,1.14,"16.1 h","−200","4.2 h"],io:[3643,.18,"1.8 d","−130","43 min"],europa:[3122,.13,"3.6 d","−160","43 min"],ganymede:[5268,.15,"7.2 d","−160","43 min"],callisto:[4821,.13,"16.7 d","−140","43 min"],titan:[5150,.14,"15.9 d","−179","80 min"],ceres:[940,.03,"9.1 h","−105","23 min"],pluto:[2377,.06,"6.4 d","−230","5.5 h"]},db=["直径","重力","自转周期","温度","阳光抵达"];function fb(i){const e=hb[i];return e?e.map((t,n)=>[Oe(db[n]),n===0?t.toLocaleString("en-US")+" km":n===1?t+" g":n===3?t+" °C":t]):[]}const Y0=[["station","天宫出舱","欢迎登上星际航班。","从地球的蓝色边缘出发。前方亮着青色灯环的地方是天和舱门。"],["station","天和核心舱","穿过对接口，我们要进入航天员的家。","左侧是植物培养架，右侧是软管接头。穿过圆形舱门就是生活区。","cabin",9],["moon","月海与地球","跨过地月之间的黑暗，下一站是月球轨道。","深色的月海是凝固的熔岩平原。找找月球旁那颗蓝色的地球。"],["moon","静海 · 阿波罗 11 号","我们将降落在静海。1969 年，人类在这里第一次踏上月球。","沿金色登月舱的舷梯向下看，第一批靴印就留在这一带。","a11",13],["moon","雨海 · 玉兔号","飞越月海，前往嫦娥三号的着陆点。","沿两排车辙找找玉兔号。它从嫦娥三号的坡道驶上月面。","ce3",13],["moon","回望 · 月面地出","留在雨海，望向远处的山脊。","想象地球从山后升起。这是艺术演示，雨海的地球通常悬在高处。","rise",11],["sun","太阳活动区","朝太阳靠近。明亮的光球上，有些地方比周围暗。","黑子比周围冷。看太阳边缘，炽热的气体沿磁场拱起又落下。","activeSun",10],["sun","俯瞰太阳系","我们正在离开黄道面，把太阳系收入眼底。","沿轨道由内向外看。绕着地球转的小圆环是月球的轨道。","system"],["mercury","水星","从最靠近太阳的行星开始。","陨石撞击留下的环形山，在水星稀薄的大气下保存了很久。"],["venus","金星","前方的金色世界有一层厚厚的云。","我们看到的是云顶。金星的自转方向与地球相反。"],["earth","地球","离开金星，回到我们最熟悉的蓝色星球。","看白云下的海洋。等我们追上旅行者，整颗地球会缩成一个光点。"],["mars","火星峡谷","下一站是火星。红色的尘埃下藏着一道巨大的伤痕。","赤道附近的水手峡谷横跨数千公里。"],["belt","小行星带","穿过火星与木星之间的岩石群。","这些碎块来自太阳系形成的早期。这里为游览放大了岩石的密度。"],["jupiter","木星风暴","前方的气态巨行星能装下一千多个地球。","云带间的红色漩涡是一场持续了数百年的巨大风暴。"],["saturn","土星环缝","远看像一整张唱片的土星环，其实有无数条细环。","注意环上那条深色弧线，它叫卡西尼环缝。"],["saturn","穿越冰环","现在降低高度，看看光环由什么组成。","近处的冰岩和远处的细粒以不同速度掠过。","rings",10],["uranus","天王星","接下来是一颗几乎躺着自转的冰巨星。","沿细环观察它倾斜的自转轴。天王星的一个季节长达二十多年。"],["neptune","海王星","现在抵达八大行星中最外侧的一颗。","蓝色云层之下是剧烈的大气运动，风速可超过音速。"],["pluto","冥王星","越过海王星，进入柯伊伯带。","在这颗矮行星上找找心形的汤博区，左半边是广阔的氮冰平原。"],["voyager","旅行者 1 号","加速追赶一艘在 1977 年离开地球的飞船。","我们已与旅行者并肩飞行。它的高增益天线仍朝向遥远的家园。"],["voyager","金唱片","随船出发的还有地球上的声音、音乐和问候。","唱片封套上刻着播放说明。谁会是下一位听众？",!0],["voyager","回望 · 暗淡蓝点","让我们调出旅行者 1 号在 1990 年拍下的照片。","光束里那个不到一个像素的蓝点，就是地球。我们都曾在那里。","pale",13],["tris","三颗太阳","进入虚构的三体世界。三颗恒星在引力中立体翻滚，牵引出难以预测的乱纪元。","三色阳光交替炙烤行星表面。试着追踪其中一颗，猜猜它下一次转向。","suns",16],["tris","三体星","向下靠近三体星，三颗太阳正同时照亮这颗饱经炙烤与冰封的行星。","高纬极地透出冷冽的信息脉络，观测者正在实验场同步磁约束环。"],["tri","智子实验场","前方是三体极地粒子加速器。镜面观测者正准备启动质子二维展开。","抬头看，银白镜面与蚀刻电路正覆盖整片苍穹，高维褶皱在天顶闪现。","lab",15],["milky","寻找太阳","回望银河系。刚刚启程的地方，已经小到只剩一个光点。","金色信标指向猎户臂上的太阳。下一站就在银河系的明亮中心。"],["hole","银心黑洞","我们正驶向人马座 A*。留意星光如何绕过中央的阴影。","吸积盘背面发出的光绕过黑洞，在轮廓上下形成亮弧。",!1,10],["m31","仙女座星系","从仙女座出发的光，要走约两百五十万年才能到达地球。","穿过明亮的蓝色星环，我们已来到银河系之外。",!1,10],["heic0506a","涡状星系","下一站是一对相互牵引的星系。","循着旋臂，找找涡状星系旁的小伴星系。"],["heic0506a","深入旋臂","现在穿进旋臂，蓝色区域聚集着年轻的恒星。","向身后看，星团已将我们包围。","arm",10],["opo0328a","草帽星系","接下来，从侧面接近一个星系。","那条狭长的尘埃带遮住了部分星光，勾勒出草帽的轮廓。"],["horizon","宇宙的尽头","我们能看到的最远处，会是宇宙的边缘吗？","光来得及抵达的范围是观测边界。接下来是三种空间形态的猜想。",!1,34]],Zt=Y0.map(([i,,,e,t=!1,n=7],s)=>[i,im(s,e),t,n+(j0[s]?cb:0)]),Cr=Y0.map(([,i,e])=>[Oe(i),xi.startsWith("zh")?Oe(e):Oe("下一站 · ")+Oe(i)]);function K0(i){return i>jt?Number((i/jt).toPrecision(3))+" 光年/s":i>Da?Number((i/Da).toPrecision(3)).toLocaleString("en-US")+" c":i<1?(i*1e3).toFixed(1)+" m/s":Qn(i)+"/s"}const na=Q(),pb=new An;function J0(i,e){return na.copy(i).normalize().applyQuaternion(pb.copy(e).invert()),{angle:Math.atan2(na.x,na.y),behind:na.z>0,aligned:na.z<-.988}}function Z0(i){return i.route?i.route.p<.5?"加速":"减速":i.speed?"推进":"悬停"}const $0=-Math.atan2(.62,1.62);function mb(i){const e=Kt(1024,232,()=>{});e.generateMipmaps=!1,e.minFilter=En;const t=e.image.getContext("2d"),n=new It;i.add(n);const s={transparent:!0,depthTest:!1,depthWrite:!1},r=new ft(new on(1.12,.254),new yt({...s,map:e}));r.position.set(0,-.62,-1.62),r.rotation.x=$0,r.renderOrder=8090;const o=new ft(new ou(.023,.07,4),new yt({...s,color:16761451}));o.renderOrder=8091,n.add(r,o);let a="",l=0;return function(u,h,f,d,y,M,p,m,x,g=null){if(n.visible=h.active&&!h.menu&&(!!x||y>=0||!!m||h.source!=="controller"&&!!f.route),!n.visible)return;n.position.copy(h.head),n.quaternion.copy(h.orientation);const{angle:v,behind:b,aligned:w}=J0(f.route?.sight||d.delta,h.orientation),C=d.id==="voyager"&&y>=0&&Zt[y][2]===!0?Se.clamp(-d.delta.z*1e3-1.119+h.head.z,.48,1.62):1.62;if(r.position.set(0,-.62,-1.62).multiplyScalar(C/1.62),r.scale.setScalar((y>=0?1.22:1)*C/1.62),o.visible=!x&&!w&&y<0&&!m,o.rotation.z=-v,o.position.set(.53*Math.sin(v),.37*Math.cos(v),-1.35),u<l)return;l=u+(x?.progress!=null?.05:.16);const _=(Math.round(Math.atan2(h.look.x,-h.look.z)*180/Math.PI)+360)%360,S=x?x.title:m?"星际漫游  ·  旅程已中断":y>=0?"星际漫游   "+String(y+1).padStart(2,"0")+" / "+Zt.length+"     "+Cr[y][0]+"   ·   "+(M?"已暂停":f.route?"前往途中":"到站观景"):d.name+(b?" · 身后":"")+"    "+_+"°   "+(M?"暂停":Z0(f))+"  "+K0(M?0:f.speed),T=x?.hint||m||(y>=0?M?h.source==="controller"?"在控制面选择继续或换站，推进即可自由飞行":"翻掌打开控制面，选择继续或自由飞行":p:f.route?"距目标 "+Qn(d.d):h.source==="controller"?"扳机前进  ·  B / Y 查看  ·  A / X 导航":"抬右手指向飞行  ·  左捏选取  ·  翻掌导航"),R=Oe(S),N=p===T?T:Oe(T),V=x?.progress??g,L=Math.round(448*(V||0)),k=R+N+(V!=null?L:-1);if(k===a)return;a=k,t.clearRect(0,0,1024,232),t.font="500 46px system-ui";const B=t.measureText(N).width>944,O=B?0:28;if(t.fillStyle="#03142358",t.beginPath(),t.roundRect(0,O,1024,232-2*O,32),t.fill(),t.shadowBlur=6,t.shadowColor="#000",t.shadowOffsetY=2,t.textAlign="center",t.fillStyle="#9fffe7",t.font="600 39px system-ui",t.fillText(R,512,O+56,954),t.fillStyle="#f5fbff",t.font="500 46px system-ui",B){let Y=Math.ceil(N.length/2);if(N.includes(" ")){let G=Y,D=1/0;for(let W=1;W<N.length-1;W++)N[W]===" "&&Math.abs(W-Y)<D&&(D=Math.abs(W-Y),G=W+1);Y=G}else{for(let G=Y-3;G<=Y+3;G++)if("。！？，、 ".includes(N[G])){Y=G+1;break}"。！？，、".includes(N[Y])&&Y++}t.fillText(N.slice(0,Y).trimEnd(),512,127,952),t.fillText(N.slice(Y).trimStart(),512,188,952)}else t.fillText(N,512,155,952);t.shadowBlur=0,t.shadowOffsetY=0,V!=null&&(t.fillStyle="#ffffff38",t.fillRect(288,218-O,448,5),t.fillStyle="#9fffe7",t.fillRect(288,218-O,L,5)),e.needsUpdate=!0}}function gb(i){const e=2*Math.min(i,1-i);return e<=0?0:.5*Math.exp(2-2/e)}const po=i=>["行星","卫星","矮行星","恒星","超大质量黑洞"].includes(i.kind),vb=Vc.clone().multiplyScalar(.00902),gh=Co.clone().invert();function Vp(i,e,t,n,s){const r=e.x*e.x+e.y*e.y,o=i.x*e.x+i.y*e.y,a=i.x*i.x+i.y*i.y-t*t,l=o*o-r*a;if(l<0||r<1e-12&&a>0)return 1/0;let c=r<1e-12?-1/0:(-o-Math.sqrt(l))/r,u=r<1e-12?1/0:(-o+Math.sqrt(l))/r;if(Math.abs(e.z)<1e-9){if(i.z<n||i.z>s)return 1/0}else{const h=(n-i.z)/e.z,f=(s-i.z)/e.z;c=Math.max(c,Math.min(h,f)),u=Math.min(u,Math.max(h,f))}return c>=0&&c<=u?Math.max(0,c-5e-5):1/0}const xb=he.voyager.p.clone().sub(he.sun.p).setLength(17);class yb{stationLocal=Q();anchor=he.station;offset=Q(0,0,this.anchor.r*this.anchor.view);heading=Q(0,0,-1);velocity=Q();speed=0;throttle=1;nearest=this.anchor;route=null;constructor(){this.locate()}stopMotion(){this.velocity.setScalar(0),this.speed=0}tick(e){he.voyager.p.addScaledVector(xb,e),this.route||lb(e),this.locate()}locate(){let e=1/0;for(const n of rn){n.delta.subVectors(n.p,this.anchor.p).sub(this.offset),n.d=n.delta.length();let s=po(n)?n.d-n.r:n.d;n.id==="milky"&&n.d<n.r*.75||s<e&&(e=s,this.nearest=n)}const t=this.stationLocal.copy(he.station.delta).negate().applyQuaternion(gh);if(this.cabin=t.z<.00902&&t.z>-.0118&&Math.hypot(t.x,t.y)<(t.z>.00568?86e-5:.0015),this.nearest.section===4&&this.nearest!==he.hole&&(e=Math.max(e,this.nearest.r*.058)),this.stepSpeed=Math.max(18e-5,e*.26)*this.throttle,this.nearest===he.saturn){const n=he.saturn,s=Math.abs(n.delta.x*-.188+n.delta.y*.927+n.delta.z*.325)/n.r,r=Math.hypot(n.delta.x,n.delta.y,n.delta.z)/n.r;r>1.14&&r<2.39&&(this.stepSpeed*=.061+.939*Se.smoothstep(s,.035,.31))}this.cabin?this.stepSpeed=.001*this.throttle:(this.nearest.id==="voyager"||this.nearest.id==="station"||this.nearest.id==="tri")&&(this.stepSpeed*=.52)}goto(e,t=!1){const n=t?.custom?Q(0,0,e.r*1.008):Li[t]?.[2]?.()??(t===!0?Q(0,5e-5,.00169):Q(0,0,e.r*e.view)),s=e.id==="moon"&&!t?e.orbit.angle:0;if(s&&n.applyAxisAngle(Q(0,1,0),s),t==="undock"||t==="cabin"&&e.d<.15){const _=t==="undock";_&&n.copy(Vc).multiplyScalar(.022);const S=this.stationLocal.clone(),T=S.distanceTo(Q(0,0,_?.022:.003));this.route={target:e,detail:t,end:n,from:S,dock:!0,yaw:Math.atan2(n.x,n.z),p:0,duration:Se.clamp(T*92+2.5,3,7),length:T};return}const r=e.d,o=_=>po(_)||_===he.station&&e===_&&r>.026&&t!=="cabin",a=Math.max(r,n.length()),l=Math.min(a,Math.max(5e-4,this.nearest.d*.19)),c=e.delta.clone().add(n),u=c.clone().multiplyScalar(.5),h=Q(),f=(_,S)=>{const T=_.clone().normalize(),R=_.length();for(const N of rn){if(!o(N))continue;const V=S?Q().subVectors(N.p,e.p).sub(n):N.delta.clone(),L=N.r*(N.id==="haumea"?1.4:1.002);if(V.addScaledVector(T,-Se.clamp(V.dot(T),0,R)).length()<L*.999999)return!1}return!0},d=c.clone().normalize(),y=Q().crossVectors(d,Math.abs(d.y)<.9?Q(0,1,0):Q(1,0,0)).normalize();for(let _=0;_<256&&(h.subVectors(u,c),!(f(u,!1)&&f(h,!0)));_++){const S=a*.035*1.77**Math.floor(_/32);u.copy(c).multiplyScalar(.5).addScaledVector(y.clone().applyAxisAngle(d,_*2.4),S)}h.subVectors(u,c);const M=u.length(),p=h.length(),m=u.normalize(),x=h.normalize().negate();let g=Math.min(M,p)*.91;for(const _ of rn)if(o(_)){const S=_.delta.clone().addScaledVector(m,-M).length()-_.r*(_.id==="haumea"?1.4:1.002);g=Math.min(g,Math.max(0,S*.97))}const v=[0];for(let _=0;_<80;_++){const S=(_+.5)/80;v.push(v[_]+2*g/80*Q().lerpVectors(m,x,S).length())}const b=M-g,w=p-g,E=b+v[80]+w,C=Math.log10(1+E/Math.min(l,n.length()));this.route={detail:t,yaw:s,target:e,end:n,origin:this.anchor,from:this.offset.clone(),u:m,v:x,arc:v,cut:g,first:b,last:w,length:E,duration:Se.clamp(3.1+C*.36,3.1,10.5),p:0}}cruise(e){const t=this.route;t.p=Math.min(1,t.p+e/t.duration);const n=gb(t.p),s=(t.p<.5?n:1-n)*t.length,r=(t.p>=.5?n:1-n)*t.length;if(t.dock){this.anchor=t.target;const a=Se.smoothstep(t.p,0,1),l=t.detail==="undock",c=Se.smoothstep(t.p,0,l?.32:.52),u=Math.hypot(t.from.x,t.from.y)>65e-5&&!l,h=Se.lerp(t.from.z,l?.022:.003,a),f=u?Se.lerp(Se.lerp(t.from.z,Math.min(.013,t.from.z),c),.003,Se.smoothstep(t.p,.52,1)):h;this.offset.set(t.from.x*(1-c),t.from.y*(1-c),f).applyQuaternion(Co),this.heading.copy(Vc).multiplyScalar(l?1:-1)}else if(r<=t.last||t.p===1)this.anchor=t.target,this.offset.copy(t.end).addScaledVector(t.v,-r),this.heading.copy(t.v);else if(this.anchor=t.origin,this.offset.copy(t.from).addScaledVector(t.u,Math.min(s,t.first)),this.heading.copy(t.u),s>t.first){const a=s-t.first;let l=0;for(;l<79&&t.arc[l+1]<a;)l++;const c=(l+(a-t.arc[l])/(t.arc[l+1]-t.arc[l]||1))/80;this.offset.addScaledVector(t.u,t.cut*c*(2-c)).addScaledVector(t.v,t.cut*c*c),this.heading.lerp(t.v,c).normalize()}const o=2*Math.min(t.p,1-t.p);if(this.speed=o>0?4*n*t.length/(t.duration*o*o):0,this.locate(),t.p===1)return this.route=null,this.stopMotion(),t.target}move(e,t,n){const s=e.lengthSq()>0;if(!s&&this.velocity.lengthSq()<1e-12){this.stopMotion();return}this.route=null,this.anchor!==this.nearest&&(this.anchor=this.nearest,this.offset.copy(this.anchor.delta).negate());const r=this.stepSpeed*(n?4:1);let o,a;if(s){o=e.clone().normalize();const c=r*Math.min(1,e.length()),u=this.velocity.length(),h=t>0&&t<.06&&u>0?1-Math.exp(-t*12):1;this.velocity.lerp(o.clone().multiplyScalar(c),h),a=this.velocity.length(),o.copy(this.velocity).divideScalar(Math.max(1e-12,a))}else{const c=Math.exp(-t*16);if(this.velocity.multiplyScalar(c),a=this.velocity.length(),a<r*.015||a<1e-6){this.stopMotion();return}o=this.velocity.clone().divideScalar(a)}this.heading.copy(o);let l=Math.min(a*t,jt*2e7);for(const c of rn){if(!po(c))continue;const u=c.delta.dot(o);if(u<=0)continue;const h=c.r*(c.id==="hole"?1.18:c.id==="haumea"?1.4:1.002),f=c.delta.lengthSq()-u*u;f<h*h&&(l=Math.min(l,Math.max(0,u-Math.sqrt(h*h-f))))}if(!this.cabin&&this.anchor===he.station){const c=vb.clone().sub(this.offset),u=c.dot(o);if(u>0&&this.stationLocal.z>.00902&&c.addScaledVector(o,-Math.min(l,u)).length()<75e-5)return this.offset.addScaledVector(o,Math.min(l,Math.max(0,u-75e-5))),this.stopMotion(),this.locate(),"board";const h=o.clone().applyQuaternion(gh);l=Math.min(l,Vp(this.stationLocal,h,.0022,-.0137,.0058),Vp(this.stationLocal,h,.00118,.0057,.00902))}if(this.offset.addScaledVector(o,l),this.cabin&&this.anchor===he.station){this.offset.applyQuaternion(gh),this.offset.x=Se.clamp(this.offset.x,-735e-6,735e-6),this.offset.y=Se.clamp(this.offset.y,-.00108,.00108),this.offset.z=Math.max(-.0105,this.offset.z);const c=Math.min(Math.abs(this.offset.z+.0032),Math.abs(this.offset.z-.00568)),h=(this.offset.z>.0054?62e-5:75e-5+6e-4*Se.smoothstep(c,24e-5,95e-5))/Math.hypot(this.offset.x,this.offset.y);h<1&&(this.offset.x*=h,this.offset.y*=h),this.offset.applyQuaternion(Co)}this.speed=l/(t||1),l<1e-9&&!s&&this.stopMotion(),this.locate()}}const _b=Math.sqrt(27)/2;function Mb(i=768,e=512){const t=new Uint16Array(i*e*4),n=Zm.toHalfFloat,s=4*Math.PI/(e-1),r=s/4;for(let a=0;a<i;a++){const l=2*a/(i-1)-1,c=_b*Math.exp(4*l*Math.abs(l));let u=0,h=1,f=4*Math.PI,d=0,y=0;for(let M=0;M<e;M++){const p=M*s;if(t[(M*i+a)*4]=n(u),!(p>=f))for(let m=0;m<4;m++){const x=1.5*u*u/c-u,g=u+r*h/2,v=h+r*x/2,b=1.5*g*g/c-g,w=u+r*v/2,E=h+r*b/2,C=1.5*w*w/c-w,_=u+r*E,S=h+r*C,T=1.5*_*_/c-_,R=u;u+=r*(h+2*v+2*E+S)/6,h+=r*(x+2*b+2*C+T)/6;const N=Math.atan2(u*Math.sqrt(Math.max(0,1-u/c)),h);for(;y<e&&y*Math.PI/2/(e-1)<=N;){const V=(y*Math.PI/2/(e-1)-d)/Math.max(1e-10,N-d);t[(y*i+a)*4+1]=n(p+r*(m+V)),y++}if(d=N,u<0||u>c){u=u<0?0:c,f=p+r*(m+(u-R)/Math.max(1e-10,Math.abs(h*r))*Math.sign(h));break}}}for(let M=0;M<e;M++)t[(M*i+a)*4+2]=n(f)}const o=new Fo(t,i,e,qn,Dr);return o.minFilter=o.magFilter=En,o.needsUpdate=!0,o}const bb=`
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
  }`,Sb=`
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
`,Q0={transparent:!0,depthWrite:!1,blending:Ii},wb=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 emission;
  varying float opacity;
`;function Eb(i,e){return new Pn({...Q0,side:Gt,forceSinglePass:!0,uniforms:{time:i},vertexShader:wb+e+`
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec3 emission;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(emission,opacity);
        #include <logdepthbuf_fragment>
      }`})}function Tb(i,e){const t=Eb(e,`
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
    `),n=new Ct,s=[],r=[];for(const a of[-2,-1,1,2])for(let l=0;l<=800;l++){const c=s.length/3;for(let u=0;u<=3;u++){const h=c+u;l&&u&&r.push(h-5,h-4,h-1,h-1,h-4,h),s.push(l*Math.PI/400,u/3,a)}}n.setAttribute("position",new ht(s,3)),n.setAttribute("polar",n.attributes.position),n.setIndex(r);const o=new ft(n,t);return o.frustumCulled=!1,i.add(o),o}function Ab(i,e){const t=new Uint8Array(262144);let n=295;for(let a=0;a<t.length;a++)t[a]=(n=Math.imul(n,1664525)+1013904223)>>>24;const s=new Fo(t,256,256);s.wrapS=s.wrapT=yi,s.magFilter=s.minFilter=En,s.needsUpdate=!0;const r=new Pn({...Q0,uniforms:{time:e,noise:{value:s},samples:{value:9}},vertexShader:`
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
    }`}),o=new Ni(new ti(1,1,1),r,16);return o.frustumCulled=!1,i.add(o),o}function Yh(i){const e={value:1};return i.traverse(t=>{const n=t.material;!n||!n.depthTest||(n.onBeforeCompile=s=>{s.uniforms.kmPerUnit=e,s.fragmentShader=`uniform float kmPerUnit;
`+s.fragmentShader.replace("#include <logdepthbuf_fragment>",`
        #ifdef USE_LOGARITHMIC_DEPTH_BUFFER
          float metres=max(0.,vFragDepth-1.)*kmPerUnit*1000.;
          gl_FragDepth=.33+log2(1.+metres)/68.;
        #endif`)})}),e}const Ai=Se.smoothstep,vh=Q(),Qi=Q(),ia=new Ut,Hp=new Xe;function ef(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const xh=new Map;function Rb(i,e){const t=i*13+e;if(xh.has(t))return xh.get(t);const n=new wr(1,i),s=n.attributes.position,r=Q(),o=ef(71+e),a=[];for(let u=0;u<12;u++)a.push([Q().setFromSphericalCoords(1,Math.acos(2*o()-1),o()*6.283),.08+o()*.32]);const l=[];for(let u=0;u<s.count;u++){r.fromBufferAttribute(s,u);const{x:h,y:f,z:d}=r;let y=1+.097*Math.sin(4*h+3*d+e)*Math.cos(2*f-1)+.067*Math.sin(6*f-5*d);y+=.028*Math.sin(12*h+4*d)*Math.cos(7*f+e)+.014*Math.cos(24*d+13*h);for(const[p,m]of a){const x=r.distanceTo(p)/m;x<1.28&&(y+=m*(.07*(1-Ai(Math.abs(x-1),0,.29))-.24*(1-Ai(x,.26,1))))}const M=Math.max(.26,.76+(y-1)*1.82+.08*Math.sin(22*f+10*d));l.push(M,M,M),s.setXYZ(u,...r.multiplyScalar(y))}n.setAttribute("color",new ht(l,3)),n.deleteAttribute("normal");const c=iM(n,1e-4);return c.computeVertexNormals(),xh.set(t,c),c}function eg(i,e,t,n){const s=[],r=new Rt({vertexColors:!0,roughness:t?.55:.94,metalness:t?.14:.04,bumpMap:n,bumpScale:t?.12:.18});for(const o of[3,10])for(let a=0;a<3;a++){const l=new Ni(Rb(o,a),r,o===3?e:56);l.frustumCulled=!1,l.instanceMatrix.setUsage(Rs),i.add(l),s.push(l)}return{clear(){for(const o of s)o.count=0},draw(o,a,l,c,u,h,f){const d=s[o%3+(u>h*.026?3:0)];if(d.count>=d.instanceMatrix.count)return;const y=o*.75487766%1;ia.position.set(a,l,c),ia.quaternion.copy(f),ia.scale.set(u*(.76+.36*y),u*(.55+.45*(o*.317%1)),u*.92),ia.updateMatrix(),d.setMatrixAt(d.count,ia.matrix),Hp.setHex(t?[13753314,9149356,16771788,12506079][o%4]:[11835261,9538438,7628385,13678237][o%4]),d.setColorAt(d.count++,Hp.multiplyScalar(.66+.38*y))},flush(){for(const o of s)(o.visible=o.count>0)&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}}function tg(i){return new An().setFromEuler(new Tn(i()*6,i()*6,i()*6))}function Cb(i,e,t,n){const s=ef(129),r=new It,o=[],a=[],l=[],c=eg(r,590,!0,n);for(let h=0;h<41e3;h++){const f=s()*6.283,d=1.18+s()*1.12;if(d>1.93&&d<2.01||Math.sin(d*122)>.83&&s()<.8)continue;const y=Q(d*Math.cos(f),d*Math.sin(f),(s()+s()-1)*.055);o.push(...y),a.push(.94,.87,.75),h<19200&&l.push({p:y,size:.0014+.013*s()**6,q:tg(s)})}const u=t(r,o,a,2.7);return i.add(r),()=>{Qi.copy(e.delta).multiplyScalar(-1/e.r).applyAxisAngle(vh.set(0,0,1),-.2).applyAxisAngle(vh.set(1,0,0),1.24);const h=Math.hypot(Qi.x,Qi.y),f=Math.hypot(Qi.z,Math.max(0,1.18-h,h-2.3)),d=1-Ai(f,.035,.45);if(r.visible=d>0,i.material.uniforms.strength.value=1-d*.98,!!r.visible){u.material.opacity=.84*d,r.rotation.z=Cn.time*.006,Qi.applyAxisAngle(vh.set(0,0,1),-r.rotation.z),c.clear();for(let y=0;y<l.length;y++){const{p:M,size:p,q:m}=l[y],x=M.distanceToSquared(Qi);if(x>.48||x>p*p*42e3)continue;const g=Math.sqrt(x),v=d*(1-Ai(g,.36,.69))*Ai(g/p,1.05,2.6);v>.01&&c.draw(y,M.x,M.y,M.z,p*v,g,m)}c.flush()}}}const Kh=Kd(2.1),ng=Kd(3.28);function Pb(i){const e=Math.hypot(i.x,i.z);return Math.hypot(i.y,Math.max(0,Kh-e,e-ng))}function Lb(i,e,t){const n=ef(837),s=[],r=[],o=new It;i.add(o);for(let d=0;d<16200;d++){const y=6.283*n(),M=(Kh+n()*(ng-Kh))/Nn;s.push(Math.cos(y)*M,(n()+n()-1)*.103,Math.sin(y)*M),r.push(.83,.68,.53)}const a=e(o,s,r,2.85),l=Yh(o),c=[];function u(d,y){const M=new It,p=[],m=eg(M,240,!1,t);for(let g=0;g<520;g++){const v=Q(n()*2-1,n()*2-1,n()*2-1);p.push({p:v,q:tg(n),r:.002+.039*n()**5})}i.add(M);const x=Math.min(1e3,1060/d);M.scale.setScalar(d*x),Yh(M).value=1/x,c[y]={group:M,field:m,seeds:p,radius:d}}const h=[18e5,9e4,4200,210,11],f=d=>d-2*Math.floor((d+1)*.5);return(d,y)=>{const M=he.sun,p=M.d/Nn;if(o.visible=p<32,!o.visible){for(const g of c)g&&(g.group.visible=!1);return}const m=1260/Math.max(3,p);o.scale.setScalar(m),o.position.copy(M.delta).multiplyScalar(m/Nn),l.value=Nn/m;const x=Pb(M.delta);a.material.opacity=(.14+.57*d+.66*(1-Ai(x,13e4,19e5)))*(1-Ai(p,17,32));for(let g=0;g<h.length;g++){const v=h[g],b=(1-Ai(x,1e5+v*.09,32e4+v*.47))*(1-Ai(y/v,.35,2.5))*(1-d);if(b<=0){c[g]&&(c[g].group.visible=!1);continue}c[g]||u(v,g);const{field:w,group:E,seeds:C}=c[g];E.visible=!0,Qi.copy(M.delta).divideScalar(v),w.clear();for(let _=0;_<C.length;_++){const{p:S,r:T,q:R}=C[_],N=f(Qi.x+S.x),V=f(Qi.y+S.y),L=f(Qi.z+S.z),k=N*N+V*V+L*L;if(k>1)continue;const B=Math.sqrt(k),O=(1-Ai(B,.63,1))*Ai(B/T,1.2,3.6),Y=g===h.length-1?1:.48;O>.02&&w.draw(_,N,V,L,T*O*b*Y,B,R)}w.flush()}}}function Db(i){const e=new Rd,t=new ft(new xn(10,48,32),new Pn({side:Qt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec3 dir;
      void main(){
        vec3 d=normalize(dir);
        float sun=dot(d,normalize(vec3(-.55,.75,.5)));
        vec3 c=vec3(.012,.018,.034);
        c+=vec3(.12,.3,.62)*smoothstep(-.05,-.75,d.y);
        c+=vec3(.42,.66,.95)*exp(-pow((d.y+.12)*11.,2.))*.7;
        c+=vec3(1.,.93,.8)*(14.*smoothstep(.985,.995,sun)+.5*pow(max(0.,sun),24.));
        gl_FragColor=vec4(c,1.);
      }`}));e.add(t);const n=new Oc(i),s=n.fromScene(e,.02).texture;return n.dispose(),t.geometry.dispose(),t.material.dispose(),s}function zl(i,e,t=.5){e&&i.traverse(n=>{n.material?.isMeshStandardMaterial&&(n.material.envMap=e,n.material.envMapIntensity=t)})}let ig=4;const Ib=new cu,yh=new Map,Ub={"8k_earth_daymap.jpg":"earth_daymap","4k_earth_daymap.jpg":"earth_daymap","2k_earth_daymap.jpg":"earth_daymap","clouds.webp":"earth_clouds","2k_earth_clouds.jpg":"earth_clouds","2k_moon.jpg":"moon","jupiter-opal.jpg":"jupiter","sun-detail.jpg":"sun"},Jh=new Map;function Gp(i){for(const e of i||[])Jh.get(e)?.()}function ci(i){if(!yh.has(i)){const e=Ub[i],t="./maps/"+i,n=e?new dn:Ib.load(t);if(e){let s=!1,r=!1;const o=c=>{n.image&&n.dispose(),n.image=c,n.needsUpdate=!0},a=()=>{if(s=!0,!r)return;Jh.delete(n);const c=new Image;c.fetchPriority="low",c.onload=()=>o(c),c.src=t};Jh.set(n,a);const l=new Image;l.fetchPriority="high",l.onload=()=>{o(l),r=!0,s&&a()},l.onerror=()=>{r=!0,a()},l.src="./maps/preview/"+e+".webp"}n.colorSpace=un,n.wrapS=yi,n.anisotropy=ig,yh.set(i,n)}return yh.get(i)}const ns=i=>ci("2k_"+i+".jpg"),Po=new xn(1,112,72),Lo=new on(2,2),wn={transparent:!0,depthWrite:!1,blending:Ii},Ua={value:0};function Lt(i,e,t){const n=new ft(e,t);return i.add(n),n}const Nb=`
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
}`;function os(i,e,t={}){return new Pn({uniforms:{time:Ua,...i},vertexShader:Nb,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 vUv;
    varying vec3 N,E;
    uniform float time;
    ${e}
    void main(){
      paintSurface();
      #include <logdepthbuf_fragment>
    }
  `,...t})}const sg=Kt(256,256,i=>{const e=i.createRadialGradient(128,128,0,128,128,128);[[0,1],[.06,.83],[.18,.4],[.36,.155],[.68,.035],[1,0]].forEach(([t,n])=>e.addColorStop(t,"rgba(255,255,255,"+n+")")),i.fillStyle=e,i.fillRect(0,0,256,256)});function Ws(i,e,t,n=1){const s=new Pd(new iu({...wn,map:sg,color:e,opacity:n}));return s.scale.setScalar(t),i.add(s),s}function qa(i=837){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function as(i,e,t,n){const s=new Ct;s.setAttribute("position",new ht(e,3)),s.setAttribute("color",new ht(t,3));const r=new br(s,new Js({...wn,vertexColors:!0,map:sg,size:n,sizeAttenuation:!1}));return i.add(r),r}function Zh(i,e,t,n,s,r){const o=Math.round(n*r.haze)*3;return as(i,e.slice(0,o),t.slice(0,o).map(a=>a/r.haze),s)}function Fb(i){i.background=new Xe(132368);const e=new It;i.add(e);const t=Lt(e,Po,new yt({map:ns("stars_milky_way"),side:Qt,depthWrite:!1,color:11255803}));t.scale.setScalar(4900),t.rotation.set(.16,1.1,-.48),t.renderOrder=-100;const n=qa(),s=[],r=[];for(let o=0;o<17500;o++){s.push(...Q().setFromSphericalCoords(4250,Math.acos(2*n()-1),n()*6.283));let a=.15+Math.pow(n(),6)*1.8;r.push(a*(.55+n()*.55),a*.85,a*(.65+n()*.8))}as(e,s,r,3.25),as(e,s.slice(0,651),r.slice(0,651),7);for(const[o,a,l,c,u,h,f]of[["eso1208a",-.43,.31,-1,1.17,.78,.32],["heic0910e",.8,.15,.7,.75,.5,.6],["heic0515a",-.98,-.4,.35,.65,.65,.4]]){const d=Lt(e,Lo,os({pic:{value:ci(o+".jpg")},opacity:{value:f}},`
      uniform sampler2D pic;
      uniform float opacity;
      void paintSurface(){
        vec2 p=2.*vUv-1.;
        vec3 rgb=texture2D(pic,vUv).rgb;
        gl_FragColor=vec4(rgb*vec3(.57,.76,1.27),opacity*(1.-smoothstep(.16,1.,length(p))));
        #include <colorspace_fragment>
      }`,wn));d.position.set(a,l,c).setLength(3e3),d.lookAt(0,0,0),d.scale.set(u*3e3,h*3e3,1),d.renderOrder=-4}return e.renderOrder=-100,e.traverse(o=>{o.material&&(o.material.transparent=!1,o.material.depthTest=!1,o.material.depthWrite=!1)}),e}const rg=`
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
`,zb={mars:[.4,.23,.13],venus:[.62,.5,.27],titan:[.85,.47,.12],uranus:[.16,.44,.5],neptune:[.1,.24,.68],pluto:[.05,.11,.22],saturn:[.27,.22,.13]},Ob=["moon","mercury","callisto"],kb=["mars","ganymede","pluto","ceres","eris","makemake","haumea"],Wp=.132;function Bb(i){const e=[];for(const o of Ia){const a=he[o].orbit,l=Math.hypot(a.offset.x,a.offset.z)/Nn;for(let c=0;c<192;c++)for(const u of[c,c+1]){const h=u*Math.PI/96;e.push(l*Math.cos(h),a.offset.y/Nn,l*Math.sin(h))}}const t=new Ct;t.setAttribute("position",new ht(e,3));const n=new Ba(t,new $s({color:8438765,transparent:!0,opacity:.43,depthWrite:!1}));i.add(n);const s=new Fi(.991,1.01,128),r=new ft(s,new yt({side:Gt,color:11525876,transparent:!0,opacity:.56,depthWrite:!1}));return r.rotation.x=-Math.PI/2,i.add(r),r}function Vb(i,e,t){const{id:n}=e,s=n==="earth",r={haumea:16772567,eris:14872063,makemake:16034692,titan:16759648};let o;n==="tris"?o=ns("mercury"):n==="jupiter"?o=ci("jupiter-opal.jpg"):s?o=ci(t.earth):["io","europa","ganymede","callisto","ceres","titan","pluto"].includes(n)?o=ci(n+".webp"):o=ns({venus:"venus_atmosphere",haumea:"moon",makemake:"mercury",eris:"moon"}[n]||n);const a=os({polarNight:{value:!1},nearby:{value:0},moon:{value:Ob.includes(n)},rocky:{value:kb.includes(n)},ice:{value:n==="uranus"||n==="neptune"},air:{value:Q(...zb[n]||[0,0,0])},rings:{value:n==="saturn"?ci("2k_saturn_ring_alpha.png"):null},tris:{value:n==="tris"},io:{value:n==="io"},europa:{value:n==="europa"},sunA:{value:Q(1,0,0)},sunB:{value:Q(-1,0,0)},sunC:{value:Q(0,1,0)},day:{value:o},night:{value:s?ns("earth_nightmap"):null},clouds:{value:s?ci(t.clouds):null},tint:{value:new Xe(r[n]||16777215)},earth:{value:s},saturn:{value:n==="saturn"},jupiter:{value:n==="jupiter"}},`
    ${rg}
    uniform bool moon,rocky,ice,tris,io,europa; uniform vec3 air; uniform sampler2D rings; uniform float nearby;
    uniform vec3 sunA,sunB,sunC;
    uniform sampler2D day,night,clouds;
    uniform bool earth,saturn,jupiter,polarNight;
    ${Sb}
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
    }`);a.transparent=!1,a.depthTest=!0,a.depthWrite=!0,a.blending=ss,i.userData.maps=[o,a.uniforms.night.value,a.uniforms.clouds.value].filter(Boolean);const l=Lt(i,Po,a);l.rotation.y={earth:-.72,jupiter:-2.42,mars:-1.1,pluto:2.31}[n]??.75,n==="jupiter"&&(l.rotation.x=-.205,l.scale.y=.935),n==="haumea"&&l.scale.set(1.38,.65,.84),s&&(l.rotation.x=1.03,Lt(i,Po,os({},`
      void paintSurface(){
        float edge=abs(dot(normalize(N),normalize(E)));
        float sun=dot(normalize(N),normalize(vec3(-.83,.6,.52)));
        gl_FragColor=vec4(.125,.52,1.,smoothstep(0.,.228,edge)*smoothstep(-.48,.44,sun));
      }`,{...wn,side:Qt})).scale.setScalar(1.021));let c;if(["saturn","uranus","haumea"].includes(n)){const M=n==="saturn",p=M?1.18:1.72,m=M?2.3:1.86,x=new Fi(p,m,240,1),g=x.attributes.position;for(let b=0;b<g.count;b++)x.attributes.uv.setXY(b,(Math.hypot(g.getX(b),g.getY(b))-p)/(m-p),.5);const v=Lt(i,x,os({rings:{value:ci("2k_saturn_ring_alpha.png")},strength:{value:M?1:.42}},`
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
      }`,{transparent:!0,side:Gt,depthWrite:!1}));v.rotation.x=-1.24,M&&(c=Cb(v,e,as,ns("moon"))),i.rotation.z=n==="uranus"?1.33:.2}const u=n==="tris"?Yb(i):null,h=s?Tb(l,Ua):null,f=n==="jupiter"?.022:s?.014:n==="moon"?.003:.011;let d=l.rotation.x,y=l.rotation.y;i.userData.tick=()=>{if(a.uniforms.nearby.value=1-Se.smoothstep(e.d/e.r,1.035,1.68),l.rotation.y=y+Cn.time*f,l.rotation.x=d,h&&(h.visible=e.d/e.r<7,a.uniforms.polarNight.value=i.userData.focus?.[1]>.8),i.userData.focus){const[M,p]=i.userData.focus;if(l.rotation.set(Math.atan(Math.tan((p-.5)*Math.PI)*l.scale.y),(.25-M)*Math.PI*2,0),i.userData.approachFrom){const{rotation:m,path:x}=i.userData.approachFrom;x.p>=.43?i.userData.approachFrom=null:l.quaternion.slerp(m,1-Se.smootherstep(x.p,0,.43))}!i.userData.approachFrom&&(n==="mars"||n==="jupiter"||!i.userData.holdFocus)&&(d=l.rotation.x,y=l.rotation.y-Cn.time*f,i.userData.holdFocus||(i.userData.focus=null))}n==="tris"&&(a.uniforms.sunA.value.subVectors(he.alpha.p,e.p),a.uniforms.sunB.value.subVectors(he.beta.p,e.p),a.uniforms.sunC.value.subVectors(he.proxima.p,e.p)),c?.(),u?.(Ua.value)}}let Xi;function Hb(){if(Xi)return Xi;const i=qa(412),e=Float32Array.from({length:2048},()=>.09+.82*i()),t=new Uint8Array(256*256);for(let n=0;n<256;n++)for(let s=0;s<256;s++){let r=5,o=5;for(let a=(n>>3)-1;a<=(n>>3)+1;a++)for(let l=(s>>3)-1;l<=(s>>3)+1;l++){const c=((a&31)*32+(l&31))*2,u=(l+e[c]-s/8)**2+(a+e[c+1]-n/8)**2;o=Math.min(o,Math.max(r,u)),r=Math.min(r,u)}t[n*256+s]=255*Math.min(1,(Math.sqrt(o)-Math.sqrt(r))*2.8)}return Xi=new Fo(t,256,256,Oa),Xi.generateMipmaps=!0,Xi.wrapS=Xi.wrapT=yi,Xi.minFilter=Ci,Xi.magFilter=En,Xi.needsUpdate=!0,Xi}function Gb(i,e,t){const n=e.id==="sun",s={alpha:16769202,beta:16745793,proxima:16727058,sirius:10145023,vega:10471167}[e.id]||16741912;Ws(i,s,6.8,1);const r=Ws(i,16768940,19,.59),o=n?ci("sun-detail.jpg"):ns("sun");n&&(o.anisotropy=1,o.wrapT=go,i.userData.maps=[o]);const a=Array.from({length:11},()=>new Dt),l=Lt(i,Po,os({spots:{value:a},cells:{value:n?Hb():null},closeUp:{value:0},pic:{value:o},tint:{value:new Xe(s)},solar:{value:n}},`
    uniform sampler2D pic;
    ${rg}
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
    }`));if(!n){const h=Lt(i,Lo,os({tint:{value:new Xe(s)}},`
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
      }`,wn));i.userData.tick=f=>{l.rotation.y=f*.024;const d=i.position.length()/Math.max(1e-6,i.scale.x);r.visible=e.d>38*e.r,h.visible=d<48,h.visible&&(h.lookAt(0,0,0),h.scale.setScalar(2.05/Math.sqrt(Math.max(.04,1-1/(d*d)))))};return}const c=Lt(i,Lo,os({pic:{value:ns("sun")}},`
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
    }`,wn)),u=Ab(i,Ua);i.userData.tick=h=>{for(let y=0;y<a.length;y++){const M=h*(.041+.025*(.37*y%1))+y*.287,p=Math.floor(M),m=y*5+p;a[y].set(y?(.15+y*.141+p*.381)%1:.25+.003*Math.sin(m),y?.49+.131*Math.sin(m):.503+.001*Math.cos(m),m,M-p)}const f=i.position.length()/i.scale.x,d=f<19;r.visible=!d,l.material.uniforms.closeUp.value=1-Se.smoothstep(f,1.05,1.7),l.rotation.y=.14*Math.sin(Cn.time*.026)+Cn.time*.004,c.lookAt(0,0,0),c.scale.setScalar(1.9/Math.sqrt(Math.max(.04,1-1/(f*f)))),u.material.uniforms.samples.value=t.loops[f<1.65?0:1],u.visible=d,u.rotation.y=l.rotation.y}}function Wb(i){const e={value:1},t=Lt(i,Po,os({paths:{value:Mb()},noise:{value:ns("sun")},sky:{value:ns("stars_milky_way")},origin:{value:i.position},unit:e},bb,{transparent:!0,side:Qt,depthWrite:!1}));t.scale.setScalar(12.1),t.renderOrder=80,i.userData.tick=()=>{e.value=i.scale.x;const n=Math.min(12.1*e.value,3200);t.scale.setScalar(n/e.value),t.position.copy(i.position).multiplyScalar((n/(12.1*e.value)-1)/e.value)}}function Xb(i){const e=new It,t=Q(),n={value:0},s=qa(97241),r=new Ut;i.add(e);function o(){for(const[a,l]of[["m31",1],["heic0602a",.78],["heic0506a",.694],["opo0328a",.56]]){const c={pic:{value:ci(a+".jpg")},eye:{value:t},fade:n,tilt:{value:a==="m31"}},u=new Pn({...wn,side:Qt,uniforms:c,vertexShader:`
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
        }`}),h=new Ni(Lo,u,128);h.frustumCulled=!1;for(let f=0;f<h.count;f++){const d=f<25?320:f<65?880:2400,y=(f<25?.055:f<65?.027:.014)*(.5+s()*.75);r.position.set(s()*d,s()*d,s()*d),r.rotation.z=s()*6.28,r.scale.set(y,y*l*(.38+.62*s()),d),r.updateMatrix(),h.setMatrixAt(f,r.matrix),h.setColorAt(f,new Xe().setHSL(s()<.52?.55+.16*s():.04+.08*s(),.51,.74))}e.add(h)}}return a=>{const l=he.sun,c=Math.log1p(l.d/2e9),u=Se.smoothstep(c,.012,1.8);e.visible=u>0,e.visible&&(e.children.length||o(),t.copy(l.delta).multiplyScalar(-c*1.14/l.d),n.value=u*(.59+.14*a))}}function og(i,e,t,n){const s=Math.min(1350,e.length/3),r=new T0().copy(Lo);r.instanceCount=s;const o=(l,c,u)=>r.setAttribute(l,new Aa(new Float32Array(c),u));o("center",e.slice(0,s*3),3),o("tint",t.slice(0,s*3),3),o("radius",Array.from({length:s},()=>24e-5+.001*n()**6),1);const a=Lt(i,r,new Pn({...wn,uniforms:{gain:{value:0}},vertexShader:`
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
    }`}));return a.frustumCulled=!1,a}function qb(i,e,t,n,s){const r=e.id==="m31",o=new It;o.rotation.copy(Hc[e.id]),i.add(o);const a=Lt(o,new xn(1.38,36,22),new Pn({transparent:!0,depthWrite:!1,side:Qt,defines:{STEPS:s.galaxySteps},uniforms:{survey:{value:t},blue:{value:r}},vertexShader:`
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
      }`,blending:od,blendSrc:ad,blendDst:Ma}));a.renderOrder=-2;const l=[],c=[],u=new Xe;for(let y=0;y<56e3;y++){const M=n()<(r?.13:.39),p=n()*Math.PI*2,m=n()+n()+n()-1.5,x=M?n()**1.6*(r?.29:.54):r?(n()<.63?.59:.85)+m*.118-.035*Math.sin(2*p+m+7.7):.24+n()*.73,g=(n()+n()+n()-1.5)*(M?.045+.69*x:r?.048:.027);l.push(Math.cos(p)*x,Math.sin(p)*x,g),u.setHex(M||!r?n()<.35?16764050:16774122:n()<.13?16169983:n()<.46?11919103:4750846),c.push(...u.multiplyScalar(.14+.85*n()**4))}const h=as(o,l,c,3.1),f=Zh(o,l,c,11250,16,s),d=og(o,l,c,n);i.userData.tick=()=>{const y=i.position.length()/i.scale.x,M=1-Se.smoothstep(y,.56,2.9),p=Se.smoothstep(1/y,.035,.36);h.material.opacity=(r?.43:.17)*p+.98*M,f.material.opacity=(r?.11:.028)*p+.125*M,f.material.size=15+36*M,d.visible=M>.01,d.material.uniforms.gain.value=M}}function jb(i,e,t){const n=qa(369),s=[],r=[];if(e.id==="milky"){for(let y=0;y<54e3;y++){const M=n()**.84,p=y%4*Math.PI/2+(M-.52)*5.6+(n()+n()-1)*(.57+.22/M)+.085*Math.sin(48*M+y%4),m=(n()+n()-1)*(.046+.2*Math.exp(-12*M));s.push(M*Math.cos(p),M*Math.sin(p),m);const x=new Xe(M<.21?16768933:n()<.09?16742297:n()<.33?13626111:7970810);r.push(...x.multiplyScalar(.35+n()*.8))}as(i,s,r,3.3),Zh(i,s,r,21e3,17,t).material.opacity=.085,Ws(i,16766626,.79,1.45),Ws(i,16772520,.24,1.3);const u=Ws(i,16757061,.092,2);u.position.x=.52;const h=Lt(i,new hn(.026,.0024,6,36),new yt({color:16760131}));h.position.x=.52;const f=Kt(512,88,y=>{y.fillStyle="#ffdc88",y.font="bold 54px system-ui",y.textAlign="center",y.fillText(Oe("太阳 · 猎户臂"),256,64,478)}),d=new Pd(new iu({map:f,transparent:!0,depthWrite:!1}));i.add(d),d.scale.set(.42,.073,1),d.position.set(.52,.111,.05),i.rotation.x=-.79,i.userData.tick=()=>{const y=he.sun.d/jt,M=Math.max(i.userData.approach||0,Se.smoothstep(Math.log10(1+y),1.1,4.63));u.visible=h.visible=M>.34,d.visible=M>.52&&!i.userData.quiet;for(const p of i.children)p.isPoints&&(p.material.opacity=(p.material.size>5?.19:1.7)*M);for(const p of i.children)p.isSprite&&p!==d&&p!==u&&(p.visible=M>.12)};return}const o=ci(e.id+".jpg");if(Hc[e.id])return qb(i,e,o,n,t);const a=Lt(i,Lo,os({mixPhoto:{value:1},pic:{value:o}},`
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
    }`,{...wn,side:Gt})),l={heic0506a:.694,heic0602a:.782}[e.id];a.scale.set(1.32,1.32*l,1);const c=()=>{const u=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});u.canvas.width=u.canvas.height=256,u.drawImage(o.image,0,0,256,256);const h=u.getImageData(0,0,256,256).data;for(let p=0;p<196e3;p++){const m=n(),x=n(),g=4*((m*256|0)+(x*256|0)*256),v=Math.hypot(m-.5,x-.5);v>.47||n()<Math.max(0,(v-.3)*5.9)||h[g+1]<n()*265+15||(s.push((m-.5)*2.64,(.5-x)*2.64*l,(n()+n()-1)*.14),r.push(h[g]/255,h[g+1]/255,h[g+2]/220))}const f=as(i,s,r,3.2),d=Zh(i,s,r,18e3,20,t),y=as(i,s.slice(0,4200),r.slice(0,4200),7),M=og(i,s,r,n);i.userData.tick=()=>{const p=1-Se.smoothstep(i.position.length()/i.scale.x,.82,2.21);a.material.uniforms.mixPhoto.value=1-p,a.visible=p<1,f.material.opacity=.68+p*1.7,d.material.opacity=.045+.23*p,d.material.size=18+65*p,y.material.opacity=p*1.65,M.visible=p>.01,M.material.uniforms.gain.value=p}};o.image?c():o.onUpdate=()=>{o.onUpdate=null,c()}}function Yb(i){const e={value:0},t={value:0},n=Lt(i,Po,os({amount:e,exterior:t},`
    uniform float amount,exterior;
    float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float lineMask(float d,float w){
      return 1.-smoothstep(w,w+max(.0003,fwidth(d)),abs(d));
    }
    // Crisp hexagonal quantum logic lattice (matching Sophon unfolding concept art)
    float hexLattice(vec2 p){
      vec2 r=vec2(1.,1.7320508);
      vec2 h=r*.5;
      vec2 a=mod(p,r)-h;
      vec2 b=mod(p-h,r)-h;
      vec2 gv=dot(a,a)<dot(b,b)?a:b;
      float d=max(abs(gv.x),dot(abs(gv),normalize(r)));
      return lineMask(d-.46,.018);
    }
    void paintSurface(){
      vec3 n=normalize(N);
      float theta=acos(clamp(n.y,-1.,1.));
      float az=atan(n.z,n.x);
      float front=3.34*amount*amount;
      float curtain=1.-smoothstep(front-.04,front+.02,theta);
      if(curtain<.001)discard;
      float arc=theta*mix(7.8,2.2,exterior);
      vec2 chart=vec2(cos(az),sin(az))*arc;
      // Silver-white unfolding wavefront tearing across the dome
      float waveFront=exp(-abs(front-theta)*48.);
      float afterGlow=exp(-max(0.,front-theta)*8.5)*smoothstep(0.,.06,front-theta);
      // Multi-scale wafer-grade orthogonal + diagonal + hexagonal quantum circuits
      vec2 g1=chart*6.2;
      vec2 f1=abs(fract(g1)-.5);
      float bus=lineMask(min(f1.x,f1.y),.0085);
      vec2 g2=mat2(.7071,-.7071,.7071,.7071)*chart*13.5;
      vec2 f2=abs(fract(g2)-.5);
      float micro=lineMask(min(f2.x,f2.y),.006);
      float hex=hexLattice(chart*4.8);
      float cellId=hash2(floor(g1));
      float subId=hash2(floor(g2));
      float litCell=step(.50,cellId);
      float pad=lineMask(length(f1)-.14,.01)*litCell;
      float via=(1.-smoothstep(.02,.055,length(f1)))*step(.66,cellId);
      // High-speed golden & cyan data currents racing along etched tracks
      float signal=pow(.5+.5*sin(arc*18.-time*4.2+cellId*12.),12.);
      float microPulse=pow(.5+.5*cos((g2.x+g2.y)*3.5-time*3.1+subId*9.),9.);
      // Sweeping iridescent liquid-silver higher-dimensional folds (Calabi-Yau caustics)
      float mu=abs(dot(n,normalize(E)));
      float foldA=sin(az*5.+arc*2.6-time*.48+sin(az*3.-arc*1.4)*.8);
      float foldB=cos(az*9.-arc*3.2+time*.35);
      float caustic=pow(max(0.,1.-abs(foldA*.65+foldB*.35)*1.4),3.5);
      vec3 irid=.5+.5*cos(6.283*(vec3(.0,.14,.32)+mu*.72+foldA*.22+time*.04));
      vec3 mirror=mix(vec3(.06,.11,.19),vec3(.48,.58,.72),pow(1.-mu,1.65))*mix(vec3(.84,.92,1.),irid,.42);
      // Blinding solar light-beams piercing through the dimensional fold seam
      float seam=exp(-abs(az-.42)*3.2)*exp(-abs(theta-.72)*2.6)*(1.-exterior)*smoothstep(.25,.85,amount);
      // Fleeting iconic "Giant Eye" mirror-fold interference in mid-unfolding (amount ~0.35..0.85)
      float eyeWindow=smoothstep(.26,.48,amount)*(1.-smoothstep(.76,.96,amount))*(1.-exterior);
      vec2 eyePos=vec2(atan(n.x,-n.z),n.y-.34);
      float eyeR=length(eyePos*vec2(1.05,1.85));
      float iris=exp(-abs(eyeR-.36)*26.)*.95+exp(-abs(eyeR-.19)*34.)*1.2;
      float pupil=exp(-eyeR*eyeR*42.)*smoothstep(.02,.11,eyeR);
      float lids=exp(-abs(eyePos.y-.22*cos(clamp(eyePos.x*2.4,-1.57,1.57)))*28.)+
                 exp(-abs(eyePos.y+.22*cos(clamp(eyePos.x*2.4,-1.57,1.57)))*28.);
      float eyeMask=eyeWindow*(iris+lids*.85+pupil*.6)*smoothstep(1.1,.2,abs(eyePos.x));
      // Combine: liquid-silver mirror dome + iridescent folds + golden/cyan hexagonal quantum circuits
      vec3 silver=vec3(.88,.95,1.),cyan=vec3(.34,.88,1.),gold=vec3(1.,.78,.38);
      vec3 c=mirror*(.46+.36*afterGlow)+mix(silver,irid,.48)*caustic*.62;
      c+=silver*(bus*.48+micro*.22+waveFront*2.5+seam*1.4);
      c+=cyan*(hex*.42+micro*microPulse*.95+pad*.6+afterGlow*.45);
      c+=gold*(bus*signal*1.55+hex*signal*.85+via*1.15+waveFront*.95+seam*.55);
      c+=mix(silver,gold,.35)*eyeMask*1.35;
      c=vec3(1.)-exp(-1.12*c);
      gl_FragColor=vec4(c,curtain*mix(.88,.50,exterior));
    }`,{...wn,side:Gt}));return n.material.forceSinglePass=!0,n.scale.setScalar(1.083),s=>{const r=he.tri.obj?.userData.start;n.visible=r!=null&&s>r+.85,t.value=Se.smoothstep(he.tris.d/he.tris.r,1.1,1.7),n.visible&&(e.value=Math.min(1,(s-r-.85)/5.8))}}function Kb(i){const e=qa(417),t=new ti(.18,1,.18),n=new Ni(t,new Rt({color:1055272,metalness:.72,roughness:.32}),220),s=new Ut,r=[],o=[];for(let B=0;B<220;B++){const O=B/220*Math.PI*2+(e()-.5)*.08,Y=2.35+e()**1.3*3.4,G=Math.cos(O)*Y,D=Math.sin(O)*Y,W=Math.sin(O*5+1.2)*.5+.5,ce=.32+e()**2.1*(.85+W*1.35),U=.45+e()*.9;if(s.position.set(G,ce*.5-.62,D),s.rotation.set(0,-O,0),s.scale.set(U,ce,U*.72),s.updateMatrix(),n.setMatrixAt(B,s.matrix),e()<.55){const ee=ce-.62;r.push(G,ee+.02,D),o.push(e()<.28?1:.45,e()<.28?.72:.88,e()<.28?.38:1)}}i.add(n),as(i,r,o,3.6),Ws(i,1917560,3.6,.24).position.set(0,-.15,-1.6);const l=new Rt({color:923684,metalness:.78,roughness:.22}),c=new Rt({color:2834002,metalness:.7,roughness:.28}),u=new yt({color:7923967}),h=new yt({color:16763512}),f=new yt({...wn,color:14218495,opacity:.32}),d=Lt(i,new qt(1.62,1.88,.14,64),l);d.position.y=-.54;const y=Lt(i,new qt(1.18,1.28,.06,64),c);y.position.y=-.45;for(const B of[-Math.PI*.5,Math.PI*.15,Math.PI*.85]){const O=Lt(i,new hn(1.38,.026,8,36,Math.PI*.36),c);O.rotation.set(0,-B,.18),O.position.set(Math.cos(B)*.72,-.46,Math.sin(B)*.72);const Y=Lt(i,new hn(1.35,.006,6,36,Math.PI*.34),u);Y.rotation.copy(O.rotation),Y.position.copy(O.position)}const M=new yt({color:5039359,transparent:!0,opacity:.86}),p=new yt({...wn,color:11043583,opacity:.55,side:Gt}),m=new yt({...wn,color:6088959,opacity:.62,side:Gt});for(const B of[-Math.PI*5/6,-Math.PI/2,-Math.PI/6,Math.PI/6,Math.PI*5/6]){const O=Math.cos(B)*1.76,Y=Math.sin(B)*1.76;Lt(i,new qt(.11,.135,.14,16),l).position.set(O,-.42,Y),Lt(i,new qt(.11,.11,.1,16),l).position.set(O,.12,Y),Lt(i,new qt(.082,.082,.46,16),M).position.set(O,-.14,Y);for(let U=0;U<4;U++){const ee=Lt(i,new hn(.094,.013,6,24),c);ee.rotation.x=Math.PI/2,ee.position.set(O,-.3+U*.11,Y)}const ce=Lt(i,new ti(.11,.04,.95),c);ce.position.set(Math.cos(B)*1.38,-.44,Math.sin(B)*1.38),ce.rotation.y=-B+Math.PI/2}for(let B=0;B<7;B++){const O=Lt(i,new hn(.28+.185*B,.0028,6,96),B%3===0?h:u);O.rotation.x=Math.PI/2,O.position.y=-.418}const x=[],g=[[-.92,.28,1.76,8189439],[-.48,-.68,1.86,11047679],[0,-.86,1.98,8189439],[.48,-.68,1.86,16763764],[.92,.28,1.76,9629951]];for(const[B,[O,Y,G,D]]of g.entries()){const W=fM(D,B);W.position.set(O,-.46,Y),W.scale.setScalar(G),i.add(W),x.push(W)}const v=Lt(i,new qt(.24,.38,.22,24),l);v.position.y=-.34;const b=Lt(i,new hn(.245,.012,8,48),h);b.rotation.x=Math.PI/2,b.position.y=-.23;const w=Lt(i,new qt(.032,.11,3.2,32,1,!0),f);w.position.y=1.28;const E=Lt(i,new qt(.012,.038,3.6,24,1,!0),new yt({...wn,color:15268863,opacity:.72}));E.position.y=1.48;const C=[];for(let B=0;B<5;B++){const O=.32+B*.19,Y=Lt(i,new Fi(O,O+.018,64),B%2?p:m);Y.rotation.x=Math.PI/2,Y.position.y=.12+B*.34,C.push(Y)}const _=new It;i.add(_),_.position.set(0,.26,.22);const S=[];for(let B=0;B<4;B++){const O=Lt(_,new hn(.16+B*.036,.0032,6,72),B%2?u:h);O.rotation.set(B*1.12,.7+B*.62,0),Lt(O,new xn(.012,10,8),h).position.x=.16+B*.036,S.push(O)}const T=Lt(i,new wr(.065,2),new yt({color:15924223}));T.position.copy(_.position),Ws(T,10217727,.75,1.35);const R=Lt(T,new wr(.112,1),new yt({...wn,color:16764794,wireframe:!0})),N=[],V=[];for(let B=0;B<72;B++){const O=B*2.4;for(let Y=0;Y<32;Y++)for(const G of[Y,Y+1]){const D=G/32,W=.012+D*D*(1.25+Math.sin(O*2)*.55);N.push(W*Math.cos(O+D*1.6),D*5.2,W*Math.sin(O+D*1.6)),V.push(.65+.35*D,.88,1)}}const L=new Ct;L.setAttribute("position",new ht(N,3)),L.setAttribute("color",new ht(V,3));const k=new Ba(L,new $s({...wn,vertexColors:!0}));i.add(k),k.position.set(0,.26,.22),i.userData.tick=B=>{const O=B-(i.userData.start??1/0),Y=Se.smoothstep(O,0,2.2);x.forEach((D,W)=>{const ce=Math.atan2(-D.position.x,-D.position.z);D.rotation.y=ce+.02*Math.sin(B*.38+W),D.userData.animate(B,Y)}),C.forEach((D,W)=>{D.rotation.z=B*(W%2?.45:-.38)+W,D.position.y=.12+W*.34+Math.sin(B*1.2+W)*.035+Y*.45,D.scale.setScalar(1+.12*Math.sin(B*1.6+W)+Y*.35)});const G=1+Y*3.2;S.forEach((D,W)=>{D.rotation.x+=.008*(W+1)*G,D.rotation.y+=.01*(W%2?1:-1)*G}),_.scale.setScalar(1+Math.sin(Y*Math.PI)*.85-Y*.82),T.rotation.y=B*.7,R.rotation.set(B*1.2,B*.8,0),T.position.y=.26+2.6*Y*Y,T.scale.setScalar(1-Y*.975),w.material.opacity=.28+.48*Math.sin(Y*Math.PI),E.material.opacity=.55+.4*Math.sin(B*3.2),k.visible=Y>0,k.scale.setScalar(.02+.98*Y),k.rotation.y=B*.55,k.material.opacity=(.18+.72*Math.sin(Y*Math.PI))*Y}}function Jb(i){const e=["alpha","beta","proxima"].map((n,s)=>{const r=he[n].trail.points.length+1,o=new Ct,a=new Xe([16768141,16750675,16731447][s]),l=new fn(new Float32Array(3*r),3).setUsage(Rs),c=[];for(let h=0;h<r;h++)c.push(...a.clone().multiplyScalar((1-h/r)**1.5));o.setAttribute("color",new ht(c,3)),o.setAttribute("position",l);const u=new zo(o,new $s({...wn,vertexColors:!0,opacity:.87}));return u.frustumCulled=!1,i.add(u),{star:he[n],line:u,vertices:l}}),t=Q();return()=>{const n=he.tris.d<2e6;for(const{star:s,line:r,vertices:o}of e){if(r.visible=n,!n)continue;const{points:a,next:l,count:c}=s.trail;for(let u=0;u<=c;u++)t.copy(s.delta),u&&t.sub(s.p).add(a[(l-u+a.length)%a.length]),t.setLength(1250+14*Math.log1p(t.length())),o.setXYZ(u,t.x,t.y,t.z);o.needsUpdate=!0,r.geometry.setDrawRange(0,c+1)}}}function Zb(i,e,t,n=i){ig=t.anisotropy;const s=Fb(i),r=Xb(i),o=Jb(i),a=new Ro(16773852,3.45);a.position.set(-4,6,4);const l=new Ro(8960767,2);l.position.set(3,-4,-1),i.add(new Gd(13492223,6257579,1.17),a,l,e);const c=uM(),u=Q();n.add(c);const h=lM();zl(h,t.environment,.3);const f=Q(),d=new An;let y=0;e.add(h),h.scale.setScalar(.39);const M=[-1,1].map(D=>{const W=Ws(h,4574975,.5,1);return W.position.set(D*.3,-.34,.26),W}),p=new Ct,m=new Float32Array(1080);p.setAttribute("position",new fn(m,3).setUsage(Rs));const x=new Ba(p,new $s({...wn,color:10079999,opacity:.4}));x.frustumCulled=!1,i.add(x);const g=Q(0,0,-1),v=new It;i.add(v);const b=Bb(v),w=b.clone();b.geometry=new Fi(.954,1.046,128),i.add(w);let E=0,C=0,_=null;const S=Q(),T=Q(),R=Lb(i,as,ns("moon"));function N(D){const W=new It;if(D.id==="station"){const ce=aM(),U=dM();zl(ce,t.environment),ce.quaternion.copy(Co),U.quaternion.setFromRotationMatrix(new gt().lookAt(Q(0,0,1).applyQuaternion(Co),Q(),Q(0,1,0))),W.add(ce,U),W.userData.tick=ee=>{U.visible=D.d<.11,ce.userData.tick(ee),U.visible&&U.userData.tick(ee)}}else if(D.id==="voyager"){const ce=cM(ci("record.jpg"));zl(ce,t.environment),W.add(ce),W.userData.tick=U=>ce.userData.tick?.(U),W.userData.ping=U=>{ce.userData.pingAt=U}}else D.id==="tri"?(Kb(W),zl(W,t.environment,1.35)):D.id==="hole"?Wb(W):D.id==="horizon"?W.name="Observable horizon":D.id==="belt"?W.name="Main belt waypoint":D.section===4?jb(W,D,t):D.kind==="恒星"?Gb(W,D,t):Vb(W,D,t);D.section<3&&(W.userData.kmPerUnit=Yh(W)),D.obj=W,i.add(W)}const V=new Map;let L=!1;function k(D,W){let{d:ce,r:U,id:ee}=D;const J=E>0&&(Ia.includes(ee)||ee==="moon"||ee==="sun"),Z=_?.presentation&&_.target===he.tris&&(ee==="alpha"||ee==="beta"||ee==="proxima"),oe=Z||_?.target===D||!(E>.02&&!J&&D.section<3)&&!(ee==="milky"&&he.sun.d<jt*12)&&(J||(U/ce>.0012||D.kind==="恒星"&&U/ce>14e-5)&&!(ee==="milky"&&ce<U*.06));if(D.section===4&&ee!=="hole"&&U/ce<.074&&_?.target!==D||!oe){D.obj&&(D.obj.visible=!1);return}D.obj||N(D);const ne=D.obj;if(ne.visible=!0,U/ce>.06&&Gp(ne.userData.maps),ne.userData.maps)for(const Ve of ne.userData.maps)V.set(Ve,W);const xe=Math.min(1e3,(1250+14*Math.log1p(ce))/Math.max(ce,U));ne.position.copy(D.delta).multiplyScalar(xe);const qe=D.section<3?Fl(D):1;if(ne.scale.setScalar(xe*(ee==="station"||ee==="voyager"?.001:U*qe)),ee==="moon"&&ne.scale.multiplyScalar(1+.7*C),J){const Ve={sun:.21,jupiter:.16,saturn:.105,earth:.067,moon:.023,venus:.061,mercury:.047,mars:.059,neptune:.109,uranus:.111}[ee];ne.scale.lerp(S.setScalar(Ve*v.scale.x),E),ee==="moon"?(T.subVectors(D.p,he.earth.p),T.y=0,T.setLength(Wp*v.scale.x).addScaledVector(b.position,v.scale.x).add(v.position)):T.copy(D.delta).multiplyScalar(v.scale.x/Nn),ne.position.lerp(T,E)}if(Z){const Ve=Se.smoothstep(_.p,.14,1),z=T.subVectors(D.p,he.tris.p);z.sub(_.end);const tt=1250+14*Math.log1p(z.length());ne.position.copy(z).setLength(tt),ne.scale.setScalar(tt*U*Ve/z.length()),ne.visible=Ve>0}else if(_?.target===D&&_.presentation){const{direction:Ve,start:z,end:tt}=_.presentation,De=Se.smoothstep(_.p,0,1),Ue=Se.lerp(z,tt,De*(.26+.74*De)),_e=Math.min(ce,Math.max(U,U/Ue)),nt=Math.min(1e3*_e,1250+14*Math.log1p(_e));ne.position.copy(Ve).multiplyScalar(nt),ne.scale.setScalar(nt*Ue*(ee==="station"||ee==="voyager"?.001/U:1))}else if(_?.target===D&&_.disc){const Ve=_.disc,z=Se.smoothstep(_.p,0,1),tt=Math.log(Ve.initial/ce)/Ve.logDistance,De=Number.isFinite(tt)&&Math.abs(Ve.logDistance)>.2?Se.clamp(tt,0,1):z;Ve.last=Math.max(Ve.last,.72*De+.28*z),ne.scale.setScalar(ne.position.length()*Ve.start*Math.exp(Ve.logAngle*Ve.last))}if(_?.target===D&&_.sight&&!_.presentation&&!E){const Ve=ne.position.length();ne.position.copy(_.sight).multiplyScalar(Ve)}Z&&!ne.visible||(ne.userData.kmPerUnit&&(ne.userData.kmPerUnit.value=ce/Math.max(1e-9,ne.position.length()),D.angularRadius=ne.scale.x*(ee==="station"?U*1e3:1)/ne.position.length()),ne.userData.approach=_?.target===D&&_.presentation?Se.smoothstep(_.p,.08,.46):0,ne.userData.quiet=L,ne.userData.tick?.(W))}let B=0,O;function Y(D,W,ce){if(ce){if(ce.diagram=E,ce.moonBoost=C,!ce.dock&&W!=="system"&&D.id!=="belt"&&D.id!=="horizon"&&D.d>ce.end.length()*5){const U=J=>Q().subVectors(J.p,D.p).sub(ce.end).length(),ee=D.r*Fl(D,U)/ce.end.length();ce.presentation={direction:ce.sight||ce.end.clone().normalize().negate(),start:Math.min(ee,D.r/D.d),end:ee}}if(D.section<3&&(Ia.includes(D.id)||D.id==="moon"||D.id==="sun")&&W!=="system"){const U=Z=>Q().subVectors(Z.p,D.p).sub(ce.end).length(),ee=D.obj?.visible&&D.angularRadius||Fl(D)*D.r/D.d,J=Fl(D,U)*D.r/ce.end.length();ce.disc={initial:D.d,start:ee,logAngle:Math.log(J/ee),logDistance:Math.log(D.d/ce.end.length()),last:0}}}if(O&&(O.userData.focus=null),D.obj||N(D),O=D.obj,D.id==="moon"||D.id==="earth"){const U=ce&&(ce.landing||!W&&!ce.guided);O.userData.approachFrom=U?{rotation:D.obj.children[0].quaternion.clone(),path:ce}:null}O.userData.holdFocus=ce?.guided||!!W,O.userData.focus=Gc[W]??{jupiter:Gc.storm,mars:[.284,.45]}[D.id]??(!W&&!ce?.guided?{moon:[.5,.54],earth:[.89,.73]}[D.id]:null),Gp(D.obj.userData.maps)}function G(D,W,ce,U,ee){c.visible=!e.userData.hideBody&&!D.menu&&(D.active||!e.userData.suit),c.visible&&c.userData.pose(D.active?D.head:e.position,D.active?D.look:e.getWorldDirection(u),D.active?W:null,ce,D.active?D.suitRotation:null,U,ee)}return{draw:k,prepare:Y,pose:G,update(D,W,ce,U,ee,J,Z,oe=0,ne=null){_=ne,L=W.active&&W.source==="controller";const xe=ne?f.set(0,0,-1).applyQuaternion(W.active?W.suitRotation:e.quaternion):Z;if(G(W,ce,ee,U,xe),x.visible=J>.012,x.visible){B=(B+U*(.14+J*1.46))%1,x.quaternion.setFromUnitVectors(g,ne?.sight||Z),x.material.opacity=J*(W.active?.37:.68);for(let fe=0;fe<180;fe++){const Ze=fe*2.4,pt=(fe*.61803+B)%1,Tt=1.4+fe*.3781%1*4.5;for(let I=0;I<2;I++){const A=fe*6+I*3;m[A]=Math.cos(Ze)*Tt,m[A+1]=Math.sin(Ze)*Tt,m[A+2]=pt*19-15+I*(.04+J*1.85)}}p.attributes.position.needsUpdate=!0}for(const[fe,Ze]of V)D-Ze>t.keep&&(fe.dispose(),V.delete(fe));Ua.value=D;const qe=he.sun.d/Nn;o(),r(J),s.visible=!0;const Ve=he.sun.d>jt*9e4;if(s.children[0].material.color.setHex(11255803).multiplyScalar(1-.91*Se.smoothstep(he.sun.d/jt,1e3,38e3)),s.userData.far!==Ve){s.userData.far=Ve,s.children[0].visible=!Ve;for(const fe of s.children.slice(1))fe.isPoints?fe.material.opacity=Ve?.32:1:fe.visible=!Ve}let tt=Se.smoothstep(Math.abs(he.sun.delta.y)/Nn,.65,3.4)*(1-Se.smoothstep(qe,16,38));if(tt>0)for(const fe of rn)(fe.section===2||fe.section===1)&&(tt*=Se.smoothstep(fe.d/fe.r,12,85));const De=he.earth,Ue=he.moon.orbit.offset,_e=Se.smoothstep(De.d,52e3,82e3)*(1-Se.smoothstep(De.d,25e4,42e4))*Se.smoothstep(Math.abs(De.delta.y),34e3,76e3);if(_){const fe=Se.smootherstep(_.p,0,1);E=_.diagram*(1-fe)+(_.detail==="system"?fe:0),C=_.moonBoost*(1-fe)+(_.detail==="earthMoon"?fe:0)}else E=U>0?Se.damp(E,tt,4.5,U):tt,C=U>0?Se.damp(C,_e,4.5,U):_e;if(w.visible=C>.01,w.visible){const fe=(1250+14*Math.log1p(De.d))/De.d;w.position.copy(De.delta),w.position.y+=Ue.y,w.position.multiplyScalar(fe),w.scale.setScalar(Math.hypot(Ue.x,Ue.z)*fe)}R(E,oe),v.visible=E>.01,v.visible&&(v.scale.setScalar(1260/Math.max(qe,3)),b.position.subVectors(he.earth.p,he.sun.p).divideScalar(Nn),b.position.y+=he.moon.orbit.offset.y/Nn,b.scale.setScalar(Wp),v.position.copy(he.sun.delta).multiplyScalar(v.scale.x/Nn));const nt=Math.min(1,e.aspect/1.26);if(h.position.set(-1.42*e.aspect,-.85+.026*Math.sin(D*1.4),-3.6),h.scale.setScalar(.39*nt*(_?.landing?1-Se.smoothstep(_.p,.28,.56):1)),h.visible=!W.active&&e.userData.suit&&!e.userData.cabin&&!_?.landing?.transfer,h.visible){y=Se.damp(y,ee,6,U),f.copy(xe).applyQuaternion(d.copy(e.quaternion).invert());const fe=ee*f.x;h.rotation.x=Se.damp(h.rotation.x,-.35-y*.46+ee*f.y*.49,6,U),h.rotation.y=Se.damp(h.rotation.y,.6-.9*fe,6,U),h.rotation.z=Se.damp(h.rotation.z,-.32-.38*fe+.045*Math.sin(D*.97),6,U),M.forEach(Ze=>{Ze.scale.set(.38,.52+y*.82,1),Ze.material.opacity=.72+y*.95})}}}}const Xp={earth:"preview/earth_daymap.webp",moon:"preview/moon.webp",jupiter:"preview/jupiter.webp",sun:"preview/sun.webp",mercury:"2k_mercury.jpg",venus:"2k_venus_atmosphere.jpg",mars:"2k_mars.jpg",saturn:"2k_saturn.jpg",uranus:"2k_uranus.jpg",neptune:"2k_neptune.jpg",io:"io.webp",europa:"europa.webp",ganymede:"ganymede.webp",callisto:"callisto.webp",titan:"titan.webp",ceres:"ceres.webp",pluto:"pluto.webp"},_s=192,_h=new Map;function $b(i,e){const s=document.createElement("canvas");s.width=256,s.height=128;const r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0,256,128);const o=r.getImageData(0,0,256,128).data,a=document.createElement("canvas");a.width=a.height=_s;const l=a.getContext("2d"),c=l.createImageData(_s,_s),u=_s/2-1;for(let h=0;h<_s;h++)for(let f=0;f<_s;f++){const d=(f+.5-_s/2)/u,y=(_s/2-h-.5)/u,M=d*d+y*y;if(M>1.02)continue;const p=Math.sqrt(Math.max(0,1-M)),m=Math.floor((.5+Math.atan2(d,p)/(2*Math.PI))*256)%256,x=Math.min(127,Math.floor((.5-Math.asin(Math.max(-1,Math.min(1,y)))/Math.PI)*128)),g=e?.12+1.1*Math.max(0,-.55*d+.5*y+.67*p):.55+.5*p,v=(x*256+m)*4,b=(h*_s+f)*4;for(let w=0;w<3;w++)c.data[b+w]=o[v+w]*g;c.data[b+3]=255*Math.min(1,Math.max(0,(1.02-M)/.04))}return l.putImageData(c,0,0),a}function ag(i,e){if(!Xp[i])return null;const t=_h.get(i);if(t)return t.canvas?e?.(t.canvas):e&&t.waiting.push(e),t.canvas;const n={canvas:null,waiting:e?[e]:[]};_h.set(i,n);const s=new Image;return s.onload=()=>{n.canvas=$b(s,i!=="sun");for(const r of n.waiting)r(n.canvas);n.waiting=[]},s.onerror=()=>_h.delete(i),s.src="./maps/"+Xp[i],null}const Qb=["thumb","index-finger","middle-finger","ring-finger","pinky-finger"].map((i,e)=>(e?["metacarpal","phalanx-proximal","phalanx-intermediate","phalanx-distal","tip"]:["metacarpal","phalanx-proximal","phalanx-distal","tip"]).map(t=>i+"-"+t));function eS(){const i=new It,e=new xn(1,10,8),t=new Rt({roughness:.68}),n=[0,1].map(()=>{const d=new Ni(e,t,32);return d.frustumCulled=!1,d.userData.wrist=new F,d.userData.toward=new F,d.instanceMatrix.setUsage(Rs),i.add(d),d}),s=new Xe,r=new Ut,o=new F(0,1,0),a=new F,l=a.clone(),c=a.clone(),u=a.clone(),h=a.clone();function f(d,y,M,p,m){for(const g of n)g.visible=!1;for(const g of p||M){let E=function(C,_,S,T){r.scale.set(_,S,T),r.updateMatrix(),b.setMatrixAt(w,r.matrix),b.setColorAt(w++,s.setHex(C))};var x=E;const v=p?g.s:g;if(!p&&!v.hand)continue;const b=n[v.handedness==="left"?0:1];let w=0;if(v.hand){const C=T=>{const R=v.hand.get(T);return R&&d.getJointPose(R,y)?.transform.position},_=C("wrist"),S=C("middle-finger-phalanx-proximal");if(!_||!S)continue;u.copy(_),h.subVectors(S,u).normalize();for(const T of Qb){a.copy(u);for(let R=0;R<T.length;R++){const N=C(T[R]);if(!N)break;l.copy(N);const V=R<2?.019:.0115;r.position.lerpVectors(a,l,.5),r.quaternion.setFromUnitVectors(o,c.subVectors(l,a).normalize()),E(R===T.length-1?6385798:14936559,V,a.distanceTo(l)*.5+.009,V),a.copy(l)}}}else{const C=v.gripSpace&&d.getPose(v.gripSpace,y)?.transform;if(!C)continue;r.position.copy(C.position),r.quaternion.copy(C.orientation),E(14476780,.05,.065,.052),h.set(0,.6,-.8).applyQuaternion(r.quaternion),u.copy(r.position).addScaledVector(h,-.066);const _=v.handedness==="left"?-1:1;for(let S=0;S<4;S++)r.position.set(.009*_,.045-S*.027,-.039+.004*S).applyQuaternion(r.quaternion).add(C.position),E(15134453,.041,.014,.025);r.position.set(-.036*_,.034,-.011).applyQuaternion(r.quaternion).add(C.position),E(13029853,.023,.032,.044)}m&&u.distanceToSquared(m)<.2**2||(r.quaternion.setFromUnitVectors(o,h),r.position.copy(u).addScaledVector(h,.019),E(15265268,.047,.048,.047),r.position.copy(u),E(6583948,.052,.021,.052),b.userData.wrist.copy(u),b.userData.toward.copy(h),b.count=w,b.visible=!0,b.instanceMatrix.needsUpdate=b.instanceColor.needsUpdate=!0)}}return{group:i,draw:f}}const Ol=new F,oo=new F,Mh=new An;function $h(i,e,t,n=0){if(Mh.copy(i.quaternion).invert(),oo.subVectors(e,i.position).applyQuaternion(Mh),Ol.copy(t).applyQuaternion(Mh),Ol.z>=-.001||oo.z<=0)return 1/0;const s=-oo.z/Ol.z;return oo.addScaledVector(Ol,s),Math.abs(oo.x)<=i.scale.x/2+n&&Math.abs(oo.y)<=i.scale.y/2+n?s:1/0}function tS(i,e,t){const n=Object.entries(Gc).map(([v,[b,w]])=>{const E=(w-.5)*Math.PI,C=b*2*Math.PI,_=Q(-Math.cos(C)*Math.cos(E),Math.sin(E),Math.sin(C)*Math.cos(E));return{key:v,body:Li[v][1],title:Oe(Li[v][0]),normal:_}});n.push({key:"cabin",body:"station",title:Oe(Li.cabin[0]),local:Q(0,0,9.02)},{key:"record",body:"voyager",title:Oe("近看唱片"),local:Q(0,.05,1.119)},{key:"rings",body:"saturn",title:Oe(Li.rings[0]),local:Q(1.7,0,0)});const s=Q(),r=Q(),o=Q(),a=Q(),l=Q(),c=Q(0,1,0),u=Q(),h=[],f=new It;i.add(f);const d=new on(1,1),y={transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1},M=new yt({...y,color:16766608}),p=new Oo(.14,16);function m(v){const b=Kt(512,122,_=>{_.fillStyle="#071625ef",_.strokeStyle="#ffd690",_.lineWidth=4,_.beginPath(),_.roundRect(3,3,506,116,38),_.fill(),_.stroke(),_.fillStyle="#fff4da",_.textBaseline="middle",_.font="600 54px system-ui",_.fillText(v.title,28,59,377),_.beginPath(),_.moveTo(430,79),_.lineTo(468,41),_.moveTo(436,41),_.lineTo(468,41),_.lineTo(468,73),_.stroke()}),w=new ft(d,new yt({...y,map:b}));w.name="site-"+v.key,w.scale.set(.49,.117,1);const E=new ft(p,M);E.scale.set(.04,.04,1);const C=new zo(new Ct().setFromPoints([Q(),Q()]),new $s({...y,color:16767898,opacity:.78}));C.frustumCulled=!1,C.renderOrder=8001,E.renderOrder=8002,w.renderOrder=8003,f.add(C,E,w),Object.assign(v,{line:C,dot:E,name:w})}function x(v,b,w,E,C){if(!v.tag){const L=document.createElement("button");L.dataset.landmark=v.key;const k=document.createElement("span");k.textContent=v.title+"  ↗",L.append(k),L.onclick=()=>t(v.key),document.getElementById("markers").append(L),v.tag=L}const _=v.tag,S=innerWidth,T=innerHeight,R=E*Math.min(S*.15,158),N=Se.clamp(b+R,68,S-68),V=Se.clamp(Math.min(w-20,C.last-39),104,T-(S<690?288:188));V>C.last-35||(C.last=V,_.hidden=!1,_.style.transform="translate("+N+"px,"+V+"px) translate(-50%,-50%)",_.style.setProperty("--length",Math.hypot(b-N,w-V)+"px"),_.style.setProperty("--angle",Math.atan2(w-V,b-N)+"rad"))}function g(v,b){h.length=0;for(const _ of n)_.tag&&(_.tag.hidden=!0),_.name&&(_.name.visible=_.dot.visible=_.line.visible=!1);if(!v?.obj?.visible||v.d>7*v.r||v.d<v.r*1.38||!n.some(_=>_.body===v.id))return;const w=v.id==="saturn"?v.obj:v.obj.children[0];if(s.copy(v.obj.position).normalize(),b.active&&b.source==="controller"&&s.dot(b.rayDirection)<.76)return;r.crossVectors(s,c),r.lengthSq()<1e-6?r.set(1,0,0):r.normalize(),o.crossVectors(r,s),w.updateWorldMatrix(!0,!1),a.copy(b.active?b.head:e.position),w.worldToLocal(a),b.active||e.updateMatrixWorld();for(const _ of n)if(_.body===v.id){if(_.normal){if(a.dot(_.normal)<=1.01)continue}else if(_.key==="rings"){if(l.subVectors(_.local,a),u.copy(a).addScaledVector(l,Se.clamp(-a.dot(l)/l.lengthSq(),0,1)).lengthSq()<1)continue}else if(a.z<_.local.z||_.key==="record"&&v.d<.0025)continue;if(u.copy(_.normal||_.local).applyMatrix4(w.matrixWorld),b.active){if(u.sub(b.head).normalize(),u.dot(b.look)<.38||u.dot(s)<.15)continue;const S=2.5/u.dot(s);_.x=u.dot(r)*S,_.y=u.dot(o)*S,(!_.side||Math.abs(_.x)>.035)&&(_.side=_.x<0?-1:1)}else{if(l.subVectors(u,e.position),l.transformDirection(e.matrixWorldInverse).z>=0||(u.project(e),Math.abs(u.x)>.99||Math.abs(u.y)>.99||u.z>1))continue;_.x=(1+u.x)*innerWidth/2,_.y=(1-u.y)*innerHeight/2,(!_.side||Math.abs(u.x)>.03)&&(_.side=u.x<0?-1:1)}h.push(_)}h.sort((_,S)=>b.active?_.y-S.y:S.y-_.y);let E=1/0,C;for(const _ of[-1,1]){const S={last:1/0};let T=-1/0;for(const R of h){if(R.side!==_)continue;if(!b.active){x(R,R.x,R.y,_,S);continue}R.name||m(R);const{name:N,dot:V,line:L,x:k,y:B}=R;N.visible=V.visible=L.visible=!0,V.position.copy(b.head).addScaledVector(s,2.5).addScaledVector(r,k).addScaledVector(o,B),V.lookAt(b.head);const O=Math.max(T+.154,B+.053);T=O,N.position.copy(V.position).addScaledVector(r,_*.39).addScaledVector(o,O-B),N.lookAt(b.head);const Y=L.geometry.attributes.position;if(Y.setXYZ(0,...V.position),Y.setXYZ(1,...N.position),Y.needsUpdate=!0,N.material.color.setHex(16777215),!b.trackingLabel)continue;const G=Math.min($h(N,b.rayOrigin,b.rayDirection,.009),$h(V,b.rayOrigin,b.rayDirection));G<E&&(E=G,C=R)}}return C&&(C.name.material.color.setHex(7798752),b.placeCursor(E)),C?.key}return g}function nS(i){const e=new i.Vector3,t=new i.Vector3,n=new i.Vector3,s=new i.Vector3,r=new i.Vector3;let o=null,a=null,l=-1/0,c=-1/0;function u(){o=a=null,l=c=-1/0}function h(f,d,y,M,p){let m=!1,x=!1,g=!1,v=!1;for(const w of M){if(!w.hand)continue;const E=G=>{const D=w.hand.get(G);return D&&d.getJointPose(D,y)?.transform.position},C=E("wrist"),_=E("index-finger-phalanx-proximal"),S=_||E("middle-finger-phalanx-proximal")||C,T=w.handedness==="left",R=(T?a:o)!=null;if(!S){T?v=!0:w.handedness==="right"&&(g=!0);continue}const N=Math.hypot(S.x-p.x,S.z-p.z),V=p.y-S.y,L=N>=.11&&V<=(N>.24?.6:.48)+(R?.06:0);if(T){x=L;continue}if(w.handedness!=="right")continue;const k=E("index-finger-phalanx-intermediate"),B=_||k,O=E("index-finger-tip")||E("index-finger-phalanx-distal");if(!O||!B){g=!0;continue}e.subVectors(O,B);const Y=e.length();if(Y>(_?.03:.015)&&Y<.16){if(e.normalize(),_&&k){const G=r.subVectors(k,_).length(),D=s.subVectors(O,k).length();if(Y/Math.max(1e-5,G+D)<(R?.8:.84))continue}else if(C&&s.subVectors(B,C).normalize().dot(e)<-.18&&Math.abs(e.y)<.55)continue;if(!L){const G=Math.max(N,C?Math.hypot(C.x-p.x,C.z-p.z):0);if(!(V<(R?-.05:-.1)&&e.y>.75)&&(V>.95||G<(R?.08:.11)||e.y>(R?-.35:-.48))||Y<(_?.042:.022))continue}o==null||f-l>180||t.dot(e)<-.95?t.copy(e):t.lerp(e,1-Math.exp((l-f)/18)).normalize(),m=!0}}if(!m)return(!g||f-l>180)&&u(),null;if(l=f,o??=f,x?(a??=f,c=f):(!v||f-c>180)&&(a=null),f-o<160)return null;const b=i.MathUtils.smoothstep(Math.hypot(t.x,t.z),.18,.42);return n.set(t.x*b,t.y,t.z*b).normalize(),{direction:n,boost:x&&a!=null&&f-a>=180}}return{sample:h,reset:u,get pointing(){return o!=null}}}function lg(i){return i.targetRayMode==="tracked-pointer"&&!i.hand&&(i.gamepad||i.gripSpace)&&!i.profiles?.some(e=>e.includes("hand-select")||e.includes("hand-track"))}function iS(){const i=new Map;let e=null;function t(){i.clear(),e=null}function n(s,r,o,a,l=null,c=null){const u=[];for(const d of i.keys())a.includes(d)||i.delete(d);for(const d of a){if(!lg(d))continue;const y=r.getPose(d.targetRaySpace,o)?.transform;if(!y){i.delete(d);continue}const M=d.gripSpace&&r.getPose(d.gripSpace,o)?.transform||y,{position:p,orientation:m}=M;let x=i.get(d);x||(x={p,q:m,last:-1/0},i.set(d,x));const g=Math.hypot(p.x-x.p.x,p.y-x.p.y,p.z-x.p.z),v=Math.abs(m.x*x.q.x+m.y*x.q.y+m.z*x.q.z+m.w*x.q.w),b=c&&p.y>c.y-.49&&Math.hypot(p.x-c.x,p.z-c.z)>.12,w=s-x.last<2800||d===e&&b,E=w?g>.008||v<.9998:g>.035||v<.996,C=d.gamepad?.buttons||[],_=d.gamepad?.axes||[],S=d===l||C.some(R=>R.pressed||R.value>.15),T=S||C.some(R=>R.touched)||_.some(R=>Math.abs(R)>.18);if((E||T)&&(x.last=s,x.p=p,x.q=m),w||E||T){const R=C[0]?.pressed||d===l?5:C[5]?.pressed?4:d===e?3:S?2:1;u.push({s:d,ray:y,buttons:C,axes:_,priority:R})}}let h=null;for(const d of u)(!h||d.priority>h.priority||d.priority===h.priority&&d.s===e)&&(h=d);const f=e!==(h?.s??null);return e=h?.s??null,{pointer:h,active:u,changed:f}}return{sample:n,reset:t}}const sS=1e3,rS=.52,oS=.11,aS=["wrist","middle-finger-phalanx-proximal","index-finger-phalanx-proximal","pinky-finger-phalanx-proximal","middle-finger-tip","index-finger-tip"],lS=i=>i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z);function cS(i,e,t){if(!e.hand||e.handedness!=="left"&&e.handedness!=="right")return null;let n;try{n=aS.map(S=>{const T=e.hand.get(S);return T?i.getJointPose?.(T,t)?.transform.position:null})}catch{return null}if(!n.every(lS))return null;const[s,r,o,a,l,c]=n,u=o.x-a.x,h=o.y-a.y,f=o.z-a.z,d=r.x-s.x,y=r.y-s.y,M=r.z-s.z,p=Math.hypot(u,h,f),m=Math.hypot(d,y,M);if(p<.025||p>.16||m<.025||m>.19)return null;const x=h*M-f*y,g=f*d-u*M,v=u*y-h*d,b=Math.hypot(x,g,v);if(b<p*m*.42)return null;const w=e.handedness==="left"?-1:1,E={x:x/b*w,y:g/b*w,z:v/b*w},C=E.y,_=(S,T)=>{const R=S.x-T.x,N=S.y-T.y,V=S.z-T.z;return(R*d+N*y+V*M)/m>=m*.26};return{normal:E,normalY:C,openFingers:_(l,r)&&_(c,o),point:{x:(s.x+r.x)/2,y:(s.y+r.y)/2,z:(s.z+r.z)/2}}}function uS(){let i=null,e=null,t=0,n=null;const s=()=>{i=null,e=null,n=null,t=0};function r(o,a,l,c,u){let h=null,f=null,d=!1,y=!1;const M=u.position,p=u.matrix,m=-(p?.[8]??0),x=-(p?.[10]??1),g=Math.hypot(m,x);for(const b of c){const w=cS(a,b,l);if(!w)continue;d=!0;const{point:E,normal:C,normalY:_,openFingers:S}=w,T=E.x-M.x,R=E.z-M.z,N=E.y-M.y,V=Math.hypot(T,N,R)||1,L=(-T*C.x-N*C.y-R*C.z)/V,k=_>=rS||_>=.28&&L>=.55,B=g<.2||(T*m+R*x)/g>.06,O=S&&k&&N>=-.5&&N<=.35&&B&&Math.hypot(T,R)<1.15;if(b.handedness===n&&!O&&(n=null),!!O){if(b.handedness===n){y=!0;continue}(!h||b===i)&&(h=b,f=E)}}if(!h)return i=null,e=null,{tracked:d,held:y,progress:0,anchor:null,open:!1};(i!==h||!e||o<t||Math.hypot(f.x-e.x,f.y-e.y,f.z-e.z)>oS)&&(i=h,e=f,t=o);const v=Math.max(0,Math.min(1,(o-t)/sS));return v===1?(n=h.handedness,i=null,e=null,{tracked:d,progress:v,anchor:f,side:n,open:!0}):{tracked:d,progress:v,anchor:f,side:h.handedness,open:!1}}return{reset:s,sample:r}}function qp(){let i=null,e=0,t=!1;return(n,s,r=!1)=>{(i!==n||s<e)&&(i=n,e=s,t=!1);const o=i==null?0:Math.min(1,(s-e)/1e3),a=i!=null&&!t&&(r||o===1);return a&&(t=!0),{progress:o,fire:a}}}function Xl(i,e){return Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)}function hS(i,e,t,n){const s=f=>{const d=e.hand.get(f);return d&&i.getJointPose(d,t)?.transform.position},r=s("thumb-tip"),o=s("index-finger-tip"),a=s("index-finger-metacarpal"),l=s("pinky-finger-metacarpal"),c=s("wrist"),u=s("middle-finger-phalanx-proximal"),h=c&&u?Xl(c,u):a&&l?Xl(a,l):0;return!!(r&&o&&h>.025&&Xl(r,o)/h<(n?.46:.28))}function dS(i,e,t,n){const s=p=>{const m=e.hand.get(p);return m&&i.getJointPose(m,t)?.transform.position},r=s("wrist"),o=s("middle-finger-phalanx-proximal"),a=s("index-finger-tip");if(!r||!o||!a)return!1;const l=Xl(r,o);if(l<.025)return!1;const c=(r.x+o.x)*.5,u=(r.y+o.y)*.5,h=(r.z+o.z)*.5,f=p=>Math.hypot(p.x-c,p.y-u,p.z-h);if(f(a)>=l*(n?.96:.76))return!1;const d=l*(n?1.05:.84);let y=0,M=0;for(const p of["middle-finger-tip","ring-finger-tip","pinky-finger-tip"]){const m=s(p);m&&(M++,f(m)<d&&y++)}return M>=2&&y>=Math.min(2,M)}const qi=i=>Oe(i.split("|")[0]),ji=Math.PI*2,jp=i=>Math.abs(i)>.18?i:0;function fS(i,e,t,n,s){const[r,o,a]=s.colors,l=new i.Group,c=new i.PerspectiveCamera(60,1,.045,n.far);c.layers.mask=n.layers.mask,l.add(c),s.gloves&&l.add(s.gloves.group),l.renderOrder=1e4;const u=()=>new i.Vector3,h=u(),f=u(),d=u(),y=u(),M=u();let p;const m=new i.Quaternion,x=new i.Vector3(0,1,0),g=new i.Quaternion,v=u().set(1,0,0),b=s.aimLimit??0,w={position:h,orientation:new i.Quaternion},E={orientation:new i.Quaternion},C=u(),_=u(),S=u();function T(le,ue,me=1){if(le.copy(ue.orientation),!b||!me)return;_.set(0,0,-1).applyQuaternion(le);const X=Math.hypot(_.x,_.z);if(X<1e-6)return;const ye=Math.atan2(_.y,X),Ne=Math.min(Math.abs(ye),b,(Math.PI/2-Math.abs(ye))*.5);C.crossVectors(_,x).multiplyScalar(1/X),le.premultiply(g.setFromAxisAngle(C,Math.sign(ye)*Ne*me))}let R=-1/0,N=!1,V=!1;const L=uS(),k=qp(),B=qp(),O=new Map,Y=new Map,G=iS(),D=s.seal!==!1;let W=null,ce=null;const U={head:u(),look:u(),suitRotation:new i.Quaternion,roomYaw:0,roomLook:u(),stickFlight:!1,orientation:new i.Quaternion,rayOrigin:u(),rayDirection:u(),active:!1,menu:!1,x:0,y:0,drive:0,steer:0,thrust:0,aim:0,elevation:0,action:!1,pressed:!1,grip:!1,dt:0,source:"head",turn:0,pitch:0,begin:wt,draw:Ot,pulse(le=.25,ue=30){U.source==="controller"&&ce?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(le,ue)}};U.setFoveation=le=>e.xr.setFoveation?.(le),U.openMenu=()=>{p&&Ye(p)};let ee,J=!1,Z=0,oe=!0,ne=!1,xe=!1,qe=!1,Ve=!1,z=!1,tt=-1,De=-1/0,Ue,_e,nt,fe=null,Ze;const pt=document.createElement("button");pt.type="button",pt.className="pico-enter";const Tt=qi("进入全空间|Enter VR");pt.textContent=Tt,s.entryParent||(pt.style.cssText=`position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:2147483646;display:block;pointer-events:auto;border:1px solid ${o};border-radius:30px;padding:14px 22px;font:600 17px system-ui;color:${a};background:${r};box-shadow:0 3px 22px #0006;cursor:pointer;letter-spacing:.02em`),pt.title=qi("掌心向上或看向右下角徽记一秒打开控制面|Palm up or look at the lower-right emblem for 1 s"),pt.setAttribute("aria-label",Tt+" · "+pt.title),pt.onpointerdown=le=>le.stopPropagation(),pt.onclick=async le=>{if(le.stopPropagation(),J||ee)return;J=!0,pt.textContent=qi("连接中…|Connecting…");let ue;try{if(ue=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["hand-tracking"],requiredFeatures:e.backend?.isWebGPUBackend?["webgpu"]:[]}),ee=ue,ee.supportedFrameRates?.includes(90)&&ee.updateTargetFrameRate?.(90).then(()=>U.governor?.rate(ee?.frameRate||90)).catch(()=>{}),Ue=e.xr.enabled,_e=e.autoClear,ee.addEventListener("end",be,{once:!0}),ee.addEventListener("visibilitychange",Be),ee.addEventListener("selectstart",Ie),e.xr.enabled=!0,e.xr.setReferenceSpaceType("local"),e.xr.setFramebufferScaleFactor(s.quality?.scale??s.resolution??.72),await e.xr.setSession(ee),U.setFoveation(s.quality?.foveation??.65),s.watch&&(U.governor??=s.watch(s.quality,{foveation:U.setFoveation,frameRate(me){(ee.frameRate||90)>me&&ee.supportedFrameRates?.includes(me)&&ee.updateTargetFrameRate?.(me).then(()=>U.governor.rate(me)).catch(()=>{})}}),U.governor.start(ee.frameRate||72)),ee!==ue)return;nt=e.xr.getReferenceSpace(),nt.addEventListener?.("reset",Be),oe=!0,U.roomYaw=U.turn=U.pitch=0,Z=0,t.add(l),U.active=!0,pt.style.display="none",s.enter?.()}catch(me){console.warn("PICO XR",me),ue&&await ue.end().catch(()=>{}),pt.style.display="block",pt.textContent=qi("重试全空间|Retry VR")}finally{J=!1}},window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported("immersive-vr").then(le=>{le&&(s.entryParent||document.body).append(pt)}).catch(()=>{});const I=nS(i),A=u(),K=u(),ie=u();let pe=null,se=!1,je=!1;function we(le,ue){if(!le){pe=null;return}const me=ue.getJointPose(le.hand.get("middle-finger-phalanx-proximal")||le.hand.get("wrist"),nt)?.transform.position;if(!me){pe=null;return}if(K.subVectors(me,h),le!==pe){pe=le,se=!1,A.copy(K),ie.set(1,0,0).applyQuaternion(p.orientation).setY(0).normalize();return}K.sub(A);const X=K.dot(ie),ye=K.y,Ne=Math.hypot(X,ye);if(!se&&Ne<=.012)return;const Jt=se?1:1-.012/Ne;A.add(K),se=!0,U.turn-=i.MathUtils.clamp(X*3.2*Jt,-.085,.085),U.pitch=i.MathUtils.clamp(U.pitch+i.MathUtils.clamp(ye*2.6*Jt,-.07,.07),-1.48,1.48)}function We(){pe=null,je=!1,I.reset(),R=-1/0,N=!1,O.clear(),Y.clear(),U.x=U.y=U.drive=U.steer=U.thrust=0,U.action=U.pressed=U.grip=!1,xe=!0,U.primaryHeld=ne=z=Ve=!1,fe=null,k(null,0),B(null,0),L.reset()}function Be(){G.reset(),W=null,We(),oe=!0,U.menu=!1,U.source="head",s.release?.()}function be(){ee.removeEventListener("visibilitychange",Be),ee.removeEventListener("selectstart",Ie),nt?.removeEventListener?.("reset",Be),nt=ee=null,U.active=!1,Be(),l.removeFromParent(),e.xr.enabled=Ue,e.autoClear=_e,pt.textContent=Tt,pt.style.display="block",s.leave?.()}function Ie(le){const ue=le.inputSource;if(!(!U.active||!nt||ee.visibilityState!=="visible")){if(lg(ue)){W=ue;return}ue.hand||U.source==="controller"||(fe=le.frame.getPose(ue.targetRaySpace,nt)?.transform,Ve=!0)}}function it(le,ue,me){const X=new i.Mesh(le,new i.MeshBasicMaterial({color:ue,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,side:i.DoubleSide}));return X.frustumCulled=!1,X.renderOrder=1e4+me,l.add(X),X}function He(le,ue,me,X,ye){const Ne=document.createElement("canvas");Ne.width=le,Ne.height=ue;const Jt=it(new i.PlaneGeometry(me,X),16777215,ye),pn=new i.CanvasTexture(Ne);return pn.colorSpace=i.SRGBColorSpace,pn.generateMipmaps=!1,pn.minFilter=i.LinearFilter,Jt.material.map=pn,{m:Jt,c:Ne.getContext("2d"),map:pn}}function Re(le,ue,me,X,ye){le.add(ue),ue.position.set(me,X,ye)}const $e=new i.Group,H=new i.Group;l.add($e,H),$e.renderOrder=H.renderOrder=1e4;const Me=it(new i.CylinderGeometry(.085,.097,.04,s.sides??8),r,1);Me.rotation.x=Math.PI/2,Re($e,Me,0,0,0);const Te=it(new i.TorusGeometry(.083,.004,6,48),o,2);Re($e,Te,0,0,.024);const ze=He(256,256,.145,.145,3);Re($e,ze.m,0,0,.027);const ge=!!s.atlas,ae=ge?912:640,Ce=ge?560:0,st=1152+Ce,Bt=st*1.08/1152,Pt=ae*1.08/1152,Gn=He(st,ae,Bt,Pt,1);Re(H,Gn.m,0,0,0);const tn=He(192,192,.058,.058,9),us=new i.Line(new i.BufferGeometry().setFromPoints([u(),u()]),new i.LineBasicMaterial({color:o,transparent:!0,opacity:.59,depthWrite:!1,depthTest:!1}));us.frustumCulled=!1,us.renderOrder=10008,l.add(us);const si=u(),Ps=u();U.placeCursor=le=>{if(tn.m.visible=!0,tn.m.position.copy(si).addScaledVector(Ps,le),tn.m.scale.setScalar(Math.max(.55,le*.53)),us.visible){const ue=us.geometry.attributes.position;ue.setXYZ(0,...si),ue.setXYZ(1,...tn.m.position),ue.needsUpdate=!0}};const Hi=He(192,192,.14,.14,10),hs=He(192,192,.068,.068,8);$e.visible=H.visible=tn.m.visible=Hi.m.visible=hs.m.visible=!1;function Qs(le,ue){const me=le.c;me.translate(ue/2,ue/2),me.scale(ue/100,ue/100),me.lineJoin=me.lineCap="round",me.lineWidth=4,me.strokeStyle=a,me.shadowColor=o,me.shadowBlur=14,me.stroke(new Path2D(s.icon)),le.map.needsUpdate=!0}Qs(ze,256),Qs(hs,192);function Vo(le,ue){const me=Math.round(ue*60);if(le.last===me)return;le.last=me;const X=le.c;X.clearRect(0,0,192,192),X.beginPath(),X.arc(96,96,76,0,ji),X.strokeStyle=r,X.lineWidth=18,X.stroke(),X.strokeStyle=a,X.lineWidth=le===tn?11:5,X.stroke(),X.beginPath(),X.arc(96,96,76,-Math.PI/2,ji*ue-Math.PI/2),X.strokeStyle=o,X.lineWidth=14,X.stroke(),le===tn&&(X.beginPath(),X.arc(96,96,22,0,ji),X.fillStyle=a,X.fill(),X.strokeStyle=r,X.lineWidth=5,X.stroke()),le.map.needsUpdate=!0}const Ls=ge?9:3,ri=[...s.actions,...Array(Ls-3).fill(["",()=>{}]),["回正|Recenter",()=>{U.roomYaw=U.turn=U.pitch=0,oe=!0,et()}],["收起|Close",et],["退出全空间|Exit VR",()=>ee?.end()]].map(([le,ue],me)=>({text:qi(le),run:ue,x:Ce+36+me%3*364,y:ge?[106,246,520,660][Math.floor(me/3)]:me<3?116:372,w:352,h:ge?122:136})),Ya=[{id:0,x:79,y:233,w:698,h:450},{id:1,x:935,y:233,w:698,h:450},{id:Ls+2,x:626,y:741,w:460,h:106}];let Ka="",Ds=!1,er=!1,Is=!1;const ds=Ce+212,P=728,q=Ce+176,$=91;function te(le){const ue=s.page?.();if(ue)for(const[Ke,[at,Je]]of ue.actions.entries())ri[Ke].text=at,ri[Ke].run=Je;Ds=!!ue?.chart,er=ue?.slider!=null;const me=String(ue?.chart?.image.naturalWidth)+!!ue?.portrait+le+U.source+(ue?.object?.id??"")+(ue?.range??"")+(ue?.title??"")+(ue?.hint??"")+ri.map(Ke=>Ke.text).join();if(Ka===me)return;Ka=me;const X=Gn.c;X.clearRect(0,0,st,ae);function ye(Ke,at,Je,lt,Ft,vt,Wt){X.beginPath(),X.roundRect(Ke,at,Je,lt,Ft),X.fillStyle=vt,X.fill(),X.lineWidth=4,X.strokeStyle=Wt,X.stroke()}function Ne(Ke,at,Je,lt,Ft,vt){X.fillStyle=Ft,X.font="600 "+lt+"px system-ui,sans-serif",X.textAlign="center",X.textBaseline="middle",X.fillText(Oe(Ke),at,Je,vt)}if(ye(6,6,st-12,ae-12,s.sides===4?12:58,r,o),ue?.choice){Ne(ue.title,st/2,102,62,a,1310);const Ke=U.source==="controller";Ne(Ke?"指向选项，按扳机确认":"用圆点对准选项，停留一秒或捏合确认",st/2,171,34,o,1320);for(const[at,Je]of Ya.entries()){const lt=Je.x+Je.w/2,Ft=le===Je.id;if(ye(Je.x,Je.y,Je.w,Je.h,38,Ft?"#123f50":"#0b2438",Ft?a:"#2e7885"),at===2){Ne("退出全空间",lt,794,37,Ft?a:o,400);continue}const vt=361,Wt=X.createRadialGradient(lt-29,vt-34,0,lt,vt,69);if(Wt.addColorStop(0,"#e4fffa"),Wt.addColorStop(.34,at?"#7aa5ff":o),Wt.addColorStop(1,"#08152e"),X.fillStyle=Wt,X.beginPath(),X.arc(lt,vt,65,0,ji),X.fill(),X.strokeStyle=at?"#93bdff":o,X.lineWidth=4,X.beginPath(),X.ellipse(lt,vt,135,38,-.31,0,ji),X.stroke(),at)X.beginPath(),X.moveTo(lt-5,vt+13),X.lineTo(lt+37,vt-33),X.lineTo(lt+19,vt+28),X.lineTo(lt+10,vt+8),X.fillStyle=a,X.fill();else for(const Mn of[.2,2.4,4.2])X.beginPath(),X.arc(lt+128*Math.cos(Mn)+12*Math.sin(Mn),vt-41*Math.cos(Mn)+36*Math.sin(Mn),10,0,ji),X.fillStyle=a,X.fill();Ne(ri[at].text,lt,504,59,a,606),Ne(ue.choice[at],lt,595,36,o,608)}Gn.map.needsUpdate=!0;return}if(Ne(ue?.title||qi(s.title),Ce+576,61,46,a,1e3),ge){ye(28,28,525,ae-56,34,"#102d40","#245062");const Ke=ue.object;Ne(ue.article?"目标档案":"当前位置",290,87,32,o,438);const at=ue.color,Je=X.createRadialGradient(256,173,7,293,224,109);Je.addColorStop(0,"#ffffff"),Je.addColorStop(.33,at),Je.addColorStop(1,"#061522"),ue.portrait?X.drawImage(ue.portrait,200,129,180,180):(X.fillStyle=Je,X.beginPath(),X.arc(290,219,90,0,ji),X.fill()),X.strokeStyle=o,X.lineWidth=3,X.beginPath(),X.ellipse(290,219,163,47,-.34,0,ji),X.stroke(),Ne(Ke.name,290,366,55,a,468),Ne(Ke.kind+"   ·   "+ue.range,290,429,32,o,466),X.textAlign="left",X.textBaseline="middle",X.fillStyle=a,X.font="34px system-ui,sans-serif";let lt="",Ft=508;const vt=Oe(Ke.info),Wt=vt.includes(" ")?vt.match(/\S+\s*/g)||[vt]:Array.from(vt);for(const Mn of Wt)lt&&X.measureText(lt+Mn).width>446&&(X.fillText(lt.trimEnd(),70,Ft),lt="",Ft+=49),lt+=Mn;lt&&X.fillText(lt.trimEnd(),70,Ft),Ne(U.source==="controller"?"扳机确认   ·   A / X 导航":"翻掌导航   ·   抬右手推进",290,828,30,o,452)}if(ue?.chart){const{image:Ke,sites:at,point:Je}=ue.chart;Ke.naturalWidth&&X.drawImage(Ke,q,$,800,400);for(const lt of[...at,Je])X.beginPath(),X.arc(q+400+lt.lon*800/360,$+200-lt.lat*400/180,lt===Je?15:6,0,ji),X.fillStyle=o,X.strokeStyle="#ffcc68",X.lineWidth=5,lt===Je?X.stroke():X.fill()}if(er){for(const[at,Je]of[[0,Ce+36],[2,Ce+980]])ye(Je,106,136,122,28,at===le?o:r,o),Ne(ri[at].text,Je+68,167,55,at===le?r:a,110);ye(ds,146,P,9,5,"#244d61","#244d61");const Ke=ue.slider*P;X.fillStyle=o,X.fillRect(ds,146,Ke,9),X.beginPath(),X.arc(ds+Ke,150,le===1?21:16,0,ji),X.fill();for(const[at,Je]of["0.01×","0.1×","1×","10×","100×"].entries())Ne(Je,ds+at*P/4,205,27,a,105)}for(const[Ke,at]of ri.entries()){if(er&&Ke<3||Ds&&Ke<6||!at.text)continue;ye(at.x,at.y,at.w,at.h,s.sides===4?8:36,Ke===le?o:r,Ke===le?a:o);const Je=at.text.split(`
`);Ne(Je[0],at.x+at.w/2,at.y+at.h/2-(Je[1]?21:0),41,Ke===le?r:a,320),Je[1]&&Ne(Je[1],at.x+at.w/2,at.y+at.h/2+25,28,Ke===le?r:o,329)}const Jt={head:"头瞄|Head",gaze:"注视|Gaze",controller:"手柄|Controller",select:"点选|Select"}[U.source];Ds||Ne(qi(Jt)+"  ·  "+qi(U.source==="controller"?"扳机确认|Trigger to select":"停留 1 秒|Hold 1 s"),Ce+543,ae/2,33,o,300),Ds||Ne(qi("移出 1 秒收起|Aim away 1 s to hide"),Ce+901,ae/2,29,o,358);const pn=Oe(ue?.hint)||qi(U.source==="controller"&&s.controllerHint||s.hint);if(ue?.article)Ne("选择「飞往目标」启航   ·   从星图选择其他目的地",Ce+576,ae-72,31,o,1030);else if(pn.length<=34)Ne(pn,Ce+576,ae-72,31,a,1050);else{const Ke=Math.ceil(pn.length/2);Ne(pn.slice(0,Ke),Ce+576,ae-92,29,a,1050),Ne(pn.slice(Ke),Ce+576,ae-52,29,a,1050)}Gn.map.needsUpdate=!0}const j=new i.Quaternion,ve=u(),Pe=u();function ke(le,ue){if(j.copy(le.quaternion).invert(),ve.copy(ue.position).sub(le.position).applyQuaternion(j),Pe.set(0,0,-1).applyQuaternion(ue.orientation).applyQuaternion(j),Pe.z>=-.001||ve.z<=0)return-2;if(d.copy(ve).addScaledVector(Pe,-ve.z/Pe.z),le===$e)return d.lengthSq()<(je?.136:.108)**2?6:-2;const me=(d.x/Bt+.5)*st,X=(.5-d.y/Pt)*ae;if(me<0||X<0||me>st||X>ae)return-2;if(V){if(d.distanceToSquared(S)<.052**2)return-1;V=!1}return s.choosing?.()?Ya.find(ye=>me>=ye.x&&me<=ye.x+ye.w&&X>=ye.y&&X<=ye.y+ye.h)?.id??-1:er&&(Is||X>=106&&X<=228)?(U.fraction=Math.max(0,Math.min(1,(me-ds)/P)),Is||me>=ds-32&&me<=ds+P+32?1:me>=Ce+36&&me<=Ce+172?0:me>=Ce+980&&me<=Ce+1116?2:-1):Ds&&X<512?(U.mapX=(me-q)/800,U.mapY=(X-$)/400,U.mapX>=0&&U.mapX<=1&&U.mapY>=0&&U.mapY<=1?0:-1):ri.findIndex(ye=>ye.text&&me>=ye.x&&me<=ye.x+ye.w&&X>=ye.y&&X<=ye.y+ye.h)}function Fe(le,ue,me,X,ye){le.quaternion.copy(ue.orientation),le.position.set(me,X,ye).applyQuaternion(le.quaternion).add(h)}function et(){U.menu=!1,Is=!1,xe=!0,k(null,0),B(null,0),tt=-1}function rt(le,ue){V=!ue,T(E.orientation,le,ue?0:.5),Fe(H,E,0,0,-1.25),V&&(T(E.orientation,le),j.copy(H.quaternion).invert(),S.set(0,0,-1).applyQuaternion(E.orientation).applyQuaternion(j),S.multiplyScalar(-1.25/S.z))}function Ye(le,ue=U.source==="controller"){et(),U.menu=!0,s.menuOpen?.(),rt(le,ue),s.release?.()}function wt(le,ue=e.xr.getFrame()){if(!U.active||!ue||!nt)return!1;const me=ue.getViewerPose(nt)?.transform;if(!me||ee.visibilityState!=="visible")return Be(),!1;h.copy(me.position),U.roomLook.set(0,0,-1).applyQuaternion(me.orientation),p=me,U.dt=Z?Math.min(.05,Math.max(0,(le-Z)/1e3)):0,(le-Z>550||Z>le)&&(We(),s.release?.()),Z=le,oe&&(y.copy(h),Fe($e,me,.87,-.56,-1.26),$e.quaternion.setFromUnitVectors(f.set(0,0,1),d.subVectors(h,$e.position).normalize()),oe=!1);const X=Array.from(ee.inputSources),{pointer:ye,active:Ne,changed:Jt}=G.sample(le,ue,nt,X,W,h);ce=ye,s.gloves?.draw(ue,nt,X,ye?Ne:null,h);const pn=!!ye&&W===ye.s;W=null,Jt&&(We(),xe=!ye,s.release?.());let Ke={},at,Je,lt=!1,Ft=!1,vt=!1,Wt=!1,Mn=!1,jn=!1,bu=!1,Su=!1,wu=0,Eu=0,df=0,ff=0;const Ja=s.choosing?.();Ja&&!U.menu?(Ye(me,!!ye),te(-1)):Jt&&U.menu&&rt(me,!!ye);const Tu=U.menu?H:$e;if(ye){Mn=!!ye.buttons[0]?.pressed||pn,jn=!!ye.buttons[5]?.pressed;for(const{s:nn,buttons:Wi,axes:bi}of Ne)if(Su||=!!Wi[3]?.pressed,Wt||=!!Wi[4]?.pressed,bu||=!!Wi[1]?.pressed,bi.length>=2){const Br=jp(bi[bi.length-2]),nl=-jp(bi[bi.length-1]);nn.handedness==="right"?(df=Br,ff=nl):(wu=Br,Eu=nl)}}else for(const nn of X)if(nn.hand){const Wi=hS(ue,nn,nt,O.get(nn));O.set(nn,Wi);const bi=dS(ue,nn,nt,Y.get(nn));Y.set(nn,bi),nn.handedness==="left"?vt||=Wi:(Wi&&(lt=!0),bi&&(Ft=!0,Je=nn))}else nn.targetRayMode==="gaze"&&(at=ue.getPose(nn.targetRaySpace,nt)?.transform);const Pg=s.practising?.(),Za=!ye&&le<R;vt||lt||Ft||Pg||Za?L.reset():ye||(Ke=L.sample(le,ue,nt,X,me));const pf=!!Ke.anchor&&Ke.side==="right",mf=!ye&&!U.menu&&!lt&&!Ft&&!vt&&!fe&&!s.guided?.()&&!pf&&!Ke.held;mf||I.reset();const Gi=mf&&I.sample(le,ue,nt,X,h);(Gi||I.pointing&&!pf)&&(L.reset(),Ke={});const Or=vt||lt||jn||Mn||Ve,Lg=Or&&!ne,Dg=(vt||jn)&&!U.primaryHeld;U.primaryHeld=vt||jn,ne=Or,!Or&&!bu&&!wu&&!Eu&&(xe=!1);const $a=Wt&&!z;z=Wt;const Qa=at||me;w.position=Qa.position,T(w.orientation,Qa);const el=!!fe;let kr=ye?.ray||(at?w:fe||w);U.source=ye?"controller":at?"gaze":el?"select":"head",Or||(Is=!1);const gf=D&&!U.menu&&!ye&&!el&&ke($e,Qa)>=0;gf&&(kr=Qa);const Ho=D&&(gf||!U.menu&&!ye&&ke($e,kr)>=0);je=Ho,!U.menu&&!Ho&&!fe&&!ye&&(N=!1);const Ig=Ho&&!N&&!Za&&!I.pointing&&!Ke.anchor&&!Or,fs=U.menu?ke(H,kr):Ig?6:-2,Au=fs!==-2,vf=(Lg||Ve)&&(!xe||Jt&&!!ye);fe=null,Ve=!1;const Ru=k(!ye&&fs>=0?U.source+fs:null,le,vf);Ja&&($a||Ke.open)?Ye(me,!!ye):$a&&!Ja?U.menu?et():Ye(me):U.menu?!Ja&&B(Au?null:"away",le).fire?et():Is&&fs===1?ri[1].run():fs>=0&&(ye?vf:Ru.fire)&&(Is=er&&fs===1&&Or,s.feedback?.(),ye?.s?.gamepad?.hapticActuators?.[0]?.pulse?.(.32,28),De=le,ri[fs].run(),fs<Ls&&s.dismiss?.()&&et(),xe=!0):Ke.open?Ye(me):Ru.fire&&(N=!0,Ye(at||me));const tl=Tu===(U.menu?H:$e)&&Au;if(tt=tl?fs:-1,$e.visible=D&&!U.menu&&!ye,H.visible=U.menu,Te.scale.setScalar(1+.05*Math.sin(le*.003)),ze.m.position.z=.031+.006*Math.sin(le*.003),U.menu&&(te(tt),Fe(hs.m,me,0,0,-1.16),hs.m.rotateZ(.14*Math.sin(le*.004)),hs.m.scale.setScalar(1+.1*Math.sin(le*.005)+(le-De<230?.2:0))),hs.m.visible=U.menu&&!!ye&&!Ds,U.trackingLabel=!U.menu&&!Ho&&!Ke.anchor&&!$a&&!lt&&!Ft,us.visible=!!ye,si.copy(kr.position),Ps.set(0,0,-1).applyQuaternion(kr.orientation),tn.m.visible=tl||U.menu||!!ye,tn.m.quaternion.copy(me.orientation),tn.m.visible){const nn=tl?d.applyQuaternion(Tu.quaternion).add(Tu.position).distanceTo(kr.position):U.menu?1.24:3;U.placeCursor(nn)}Vo(tn,tl?Ru.progress:0),Hi.m.visible=!U.menu&&!!Ke.anchor,Hi.m.visible&&(Hi.m.position.copy(Ke.anchor),Hi.m.position.y+=.055,Hi.m.quaternion.copy(me.orientation),Vo(Hi,Ke.progress));const Mi=!U.menu&&!xe&&!Au&&!Ke.anchor&&!Ke.held&&!$a;we(Mi&&!vt?Je:null,ue),U.quick=Mi&&Su&&!qe,qe=Su;const xf=nn=>Math.sign(nn)*Math.pow(Math.max(0,(Math.abs(nn)-.18)/.82),1.45);if(Mi&&ye){const nn=Math.min(U.dt,.03333333333333333);U.turn-=xf(df)*nn*.79,U.pitch=i.MathUtils.clamp(U.pitch+xf(ff)*nn*.62,-1.48,1.48)}else if(Mi&&Gi&&!Ft&&Math.hypot(Gi.direction.x,Gi.direction.z)>.35){const Wi=Math.atan2(-U.roomLook.x,-U.roomLook.z),bi=Math.atan2(-Gi.direction.x,-Gi.direction.z),Br=Math.atan2(Math.sin(bi-Wi),Math.cos(bi-Wi));if(Math.abs(Br)>.3){const nl=Math.sign(Br)*(Math.abs(Br)-.3),Ng=Math.min(U.dt,1/30);U.turn+=i.MathUtils.clamp(nl*.85,-.58,.58)*Ng}}n.getWorldDirection(M);const Ug=Math.atan2(-M.x,-M.z)+U.turn;m.setFromAxisAngle(x,Ug).multiply(g.setFromAxisAngle(v,U.pitch)),U.suitRotation.copy(m),m.multiply(g.setFromAxisAngle(x,-U.roomYaw)),l.quaternion.copy(m),l.position.copy(n.position).sub(d.copy(y).applyQuaternion(m)),U.orientation.copy(me.orientation).premultiply(m),U.head.copy(h).applyQuaternion(m).add(l.position),U.look.set(0,0,-1).applyQuaternion(U.orientation),U.rayOrigin.copy(si).applyQuaternion(m).add(l.position),U.rayDirection.copy(Ps).applyQuaternion(m),f.copy(Ps),U.aim=Math.atan2(f.x,-f.z)-U.turn,U.aim=Math.atan2(Math.sin(U.aim),Math.cos(U.aim)),U.elevation=f.y,U.action=Mi&&!Za&&(vt||jn||el),U.pressed=!lt&&!Ft&&!Mn&&Mi&&!Ho&&!Za&&(Dg||el),Ke.held&&I.reset(),Mi&&Gi&&(R=le+320,U.rayDirection.copy(Gi.direction).applyQuaternion(m)),U.grip=Mi&&(bu||!!Gi?.boost),U.stickFlight=Mi&&!!ye&&!Mn,U.steer=Mi&&!Mn?wu:0,U.thrust=Mi?Mn||Gi?1:Eu:0;const yf=Math.cos(U.aim),_f=Math.sin(U.aim);return U.x=U.steer*yf+U.thrust*_f,U.y=U.thrust*yf-U.steer*_f,U.drive=U.steer||(U.thrust?Math.sign(U.aim)*Math.min(1,Math.max(0,Math.abs(U.aim)-.09)*1.6):0),Ze=e.getRenderTarget(),e.xr.enabled=!1,s.input?.(U),!0}function Ot(){if(!U.active)return;if(l.updateMatrixWorld(!0),e.getRenderTarget()!==Ze&&e.setRenderTarget(Ze),e.xr.enabled=!0,e.autoClear=!0,!e.reversedDepthBuffer||!e.backend?.isWebGLBackend){e.render(t,c);return}const le=e.xr,ue=le.cameraAutoUpdate;le.updateCamera(c);for(const me of le.getCamera().cameras){const{near:X,far:ye,projectionMatrix:Ne}=me;Ne.elements[10]=X/(ye-X),Ne.elements[14]=X*ye/(ye-X),me.projectionMatrixInverse.copy(Ne).invert()}le.cameraAutoUpdate=!1;try{e.render(t,c)}finally{le.cameraAutoUpdate=ue}}return U}const Pr={smooth:{label:"流畅",scale:.81,foveation:.8,msaa:!1,earth:"2k_earth_daymap.jpg",clouds:"2k_earth_clouds.jpg",keep:4,anisotropy:2,loops:[4,8],galaxySteps:6,haze:.6,shadow:1024,reflections:!1},balanced:{label:"均衡",scale:.9,foveation:.6,msaa:!0,earth:"4k_earth_daymap.jpg",clouds:"2k_earth_clouds.jpg",keep:8,anisotropy:4,loops:[5,9],galaxySteps:8,haze:1,shadow:1024,reflections:!0},high:{label:"精细",scale:1,foveation:.4,msaa:!0,earth:"8k_earth_daymap.jpg",clouds:"clouds.webp",keep:12,anisotropy:8,loops:[7,12],galaxySteps:14,haze:1,shadow:2048,reflections:!0}},xa=["auto",...Object.keys(Pr)],cg="starflight.quality";function pS(i,e){const t=+(/Adreno\D*(\d{3})/i.exec(i||"")?.[1]||0);return t>=800?e?"high":"balanced":t>=700?"balanced":"smooth"}function mS({userAgent:i="",mobile:e=!1,gpu:t=()=>""}){return!e||/PICO\s*Space\s*Pro/i.test(i)?"high":/PICO\s*4\s*Ultra|Quest\s*3/i.test(i)?"balanced":/PICO\s*(4|Neo|G3)|Quest\s*(2|Pro)/i.test(i)?"smooth":pS(t(),/PICO|Quest|\bVR\b|XR|X11; Linux/i.test(i))}function gS(){try{const i=document.createElement("canvas").getContext("webgl2"),e=i.getExtension("WEBGL_debug_renderer_info"),t=i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER);return i.getExtension("WEBGL_lose_context")?.loseContext(),String(t)}catch{return""}}function vS(){let i;try{i=localStorage.getItem(cg)}catch{}return[new URLSearchParams(globalThis.location?.search).get("quality"),i].find(t=>xa.includes(t))||"auto"}function ug(i){try{localStorage.setItem(cg,i)}catch{}}function xS(i){const e=vS(),t=mS({userAgent:navigator.userAgent,mobile:i,gpu:gS}),n=e==="auto"?t:e;return{...Pr[n],mode:e,auto:t,tier:n,mobile:i,loops:Pr[n].loops.slice()}}function yS(i,e){let t=0,n=0,s=0,r=0,o=0,a=0;const l=[()=>e.foveation(Math.max(i.foveation,.8)),()=>{i.loops=[3,5],e.foveation(1)},()=>e.frameRate(72)];return{get level(){return o},start(c){t=1e3/(c||90),n=s=r=o=0,a=180,i.loops=Pr[i.tier].loops.slice()},rate(c){c&&(t=1e3/c)},sample(c,u=!1){if(!(o>=l.length||!t)){if(u||c>250){a=90,n=s=0;return}if(a>0){a--;return}n++,c>t*1.4&&s++,!(n<120)&&(r=s>n*.2?r+1:0,n=s=0,!(r<2)&&(l[o++](),r=0,a=120))}}}}const re=i=>document.getElementById(i);document.documentElement.lang=xi;document.title=Oe(document.title);Yc(re("hud"));Yc(re("panel"));Yc(re("startup"));if(!xi.startsWith("zh")){for(const i of rn){const e=Zt.findIndex(([t])=>t===i.id);i.info=Mf[i.id]||Zt[e][1]}for(const i of rs)i.info=Mf[i.id]||Zt.find(e=>e[2]===i.id)[1]}const Ae=new yb,hg=/PICO|Android|Mobile|Quest/i.test(navigator.userAgent)||navigator.maxTouchPoints>1||!!(navigator.xr&&/Linux/.test(navigator.userAgent)),Xn=xS(hg),gi=new N0({logarithmicDepthBuffer:!0,antialias:Xn.msaa,powerPreference:"high-performance",alpha:!1});document.body.prepend(gi.domElement);Xn.reflections&&(Xn.environment=Db(gi));const Do=gi.domElement,zn=new Rd,_t=new Un(60,1,.036,6e3);_t.rotation.order="YXZ";_t.userData.suit=!0;let ql=Math.min(devicePixelRatio,hg?1:1.6);function mu(){gi.xr.isPresenting||(gi.setPixelRatio(ql),gi.setSize(innerWidth,innerHeight),_t.aspect=innerWidth/innerHeight,_t.fov=_t.aspect<1?82:60,_t.updateProjectionMatrix())}mu();window.addEventListener("resize",mu);const Zs=new It;zn.add(Zs);const jl=Zb(Zs,_t,Xn,zn);zn.background=Zs.background;let Ge=null,$t=null,Qh=-1;const _S=mb(zn);let Xs=!0,Gs=null,gu=!1,is,Wc=!1,mt=he.station,Rn=0;const MS={earth:"#6eb8ff",sun:"#ffac54",moon:"#d2d5de",mars:"#ff956c",jupiter:"#ffcd95",saturn:"#f5d890",venus:"#fce49c",neptune:"#557aff",tri:"#c598ff",voyager:"#ffbd61",hole:"#ffb548",io:"#fff489"},vu=i=>MS[i.id]||["#71f3db","#a5cfec","#bdd3ff","#e5c2ff","#c1acff"][i.section],$i=new Set;function Io(){$i.clear(),Gs=null,gu=!1}window.addEventListener("blur",Io);document.addEventListener("visibilitychange",Io);function xr(i){const e=re("power");e.value=String(i),e.style.setProperty("--level",(3+Number(e.value))/7*100+"%"),Ae.throttle=10**e.value,Ae.locate(),re("factor").textContent="×"+Number(Ae.throttle.toPrecision(2))}re("less").onclick=()=>xr(Number(re("power").value)-.5);re("more").onclick=()=>xr(Number(re("power").value)+.5);re("power").oninput=i=>xr(i.target.value);Do.onwheel=i=>xr(Number(re("power").value)-Math.sign(i.deltaY)*.18);Do.onpointerdown=i=>{if(!re("panel").hidden){zi();return}Gs=[i.clientX,i.clientY],Do.setPointerCapture(i.pointerId)};Do.onpointermove=i=>{Gs&&(In=null,_t.rotation.y-=(i.clientX-Gs[0])*.004,_t.rotation.x=Se.clamp(_t.rotation.x-(i.clientY-Gs[1])*.004,-1.57079,1.57079),Gs=[i.clientX,i.clientY])};Do.onlostpointercapture=()=>Gs=null;re("fly").onpointerdown=i=>{gu=!0,i.currentTarget.setPointerCapture(i.pointerId)};re("fly").onlostpointercapture=()=>gu=!1;window.onkeydown=i=>{if(i.code==="Escape"){zi(),vi();return}i.target.id==="orbitRate"||i.repeat||(i.code==="KeyR"&&re("panel").hidden&&yg(),i.code==="KeyM"&&(re("panel").hidden?ja():zi()),i.code==="KeyH"&&(re("hud").hidden=!re("hud").hidden),i.code==="KeyF"&&(Wc=!Wc,wg()),i.code==="KeyV"&&fg(),i.code==="KeyP"&&vg(),i.code==="Space"&&(vi(),i.preventDefault()),i.code==="Home"&&ni(he.station),re("panel").hidden&&$i.add(i.code))};window.onkeyup=i=>$i.delete(i.code);const tf=i=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+i+"</svg>",nf={settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="7" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',labels:'<path d="M3 4h9l9 9-8 8-10-10z"/><circle cx="8" cy="9" r="1.4"/>',suit:'<path d="M4 19v-7a8 8 0 0 1 16 0v7l-3 2H7z"/><rect x="7" y="9" width="10" height="7" rx="3"/><path d="M2 11v5m20-5v5"/>',photo:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.9q-1 .6-1 2M12 17h.01"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',map:'<circle cx="12" cy="12" r="9.4"/><path d="M16.5 7.5l-3 6-6 3 3-6z"/>'};function zr(i,e,t,n=!1){const s=document.createElement("button");s.id=i,s.title=Oe(e),s.setAttribute("aria-label",Oe(e)),s.innerHTML=tf(nf[i]),s.onclick=t,s.classList.toggle("active",n),re("tools").append(s)}const dg=i=>Oe("画质")+" · "+(i==="auto"?Oe("自动")+" ("+Oe(Pr[Xn.auto].label)+")":Oe(Pr[i].label));function bS(){const i=Xn.mode=xa[(xa.indexOf(Xn.mode)+1)%xa.length];ug(i);const e=Xn.tier=i==="auto"?Xn.auto:i,{scale:t,foveation:n,loops:s}=Pr[e];Object.assign(Xn,{scale:t,foveation:n,loops:s.slice()}),de.setFoveation(n)}function fg(){_t.userData.suit=!_t.userData.suit,re("suit").classList.toggle("active",_t.userData.suit)}function pg(){Xs=!Xs,re("labels").classList.toggle("active",Xs)}zr("labels","天体标注",pg,!0);zr("suit","切换第一 / 第三人称 (V)",fg,!0);zr("photo","拍照 (P)",vg);zr("sound","背景音乐与音效",mg,!0);zr("settings","飞行设置",()=>{Cs(`<small>SIMULATION</small><h2>飞行设置</h2>
    <div class="rateHead"><h3>自转与公转</h3><output id="rateValue" for="orbitRate"></output></div>
    <div class="rateRow"><button id="slower" aria-label="降低倍率">−</button>
    <div><input type="range" id="orbitRate" aria-label="自转与公转倍率" min="0" max="1" step="any">
    <div class="rateScale"><span>0.01×</span><span>1×</span><span>100×</span></div></div>
    <button id="faster" aria-label="提高倍率">+</button></div>
    <div class="quick"><button data-rate="0" id="freeze"></button><button id="normalRate">恢复 1×</button></div>
    <p>自动航行时暂时锁定轨道，抵达后恢复。背包推力可在主界面单独调节。</p>
    <button class="secondary" id="body">切换第一人称身体显隐</button>`);const i=document.createElement("select");i.id="languages",i.setAttribute("aria-label","Language");for(const[s,r]of["简体中文","繁體中文","English","Español","Français","Deutsch","日本語","한국어"].entries())i.add(new Option(r,qc[s]));i.value=xi,i.onchange=()=>{try{localStorage.setItem("picopako.language",i.value)}catch{}const s=new URL(location.href);s.searchParams.set("lang",i.value),location.replace(s)},re("content").prepend(i);const e=document.createElement("select");e.id="quality",e.setAttribute("aria-label",Oe("画质"));for(const s of xa)e.add(new Option(dg(s),s));e.value=Xn.mode,e.onchange=()=>{ug(e.value);const s=new URL(location.href);s.searchParams.delete("quality"),location.replace(s)},i.after(e);const t=re("orbitRate");function n(){t.value=Wn.fraction,t.style.setProperty("--level",t.value*100+"%"),re("rateValue").value=(Cn.rate?"":Oe("暂停")+" · ")+Wn.label,t.setAttribute("aria-valuetext",re("rateValue").value),re("freeze").textContent=Oe(Cn.rate?"暂停运转":"继续运转")}t.oninput=()=>{Wn.set(+t.value),n()},re("freeze").onclick=()=>{Wn.pause(),n()},re("normalRate").onclick=()=>{Wn.set(.5),n()},re("slower").onclick=()=>{Wn.nudge(-1),n()},re("faster").onclick=()=>{Wn.nudge(1),n()},n(),re("body").onclick=()=>{_t.userData.hideBody=!_t.userData.hideBody,zi()}});zr("help","操作指南",RS);zr("full","全屏",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>qs("当前浏览器不支持全屏")));re("atlas").innerHTML=tf(nf.map)+Oe("星图导航");re("atlas").onclick=ja;re("here").onclick=()=>Ge?Cs("<small>"+Ge.site.coords+"</small><h2>"+Ge.site.name+"</h2><p>"+Ge.site.info+"</p>"+sf(Fa(mt))):of(mt);re("stop").onclick=vi;re("close").onclick=zi;let Fn,gr=!0;function xu(){!gr||!window.AudioContext||(Fn||(Fn=gM()),Fn.enable(!0))}function mg(){gr=!gr,gr?xu():Fn?.enable(!1),re("sound").classList.toggle("active",gr)}window.addEventListener("pointerdown",i=>{i.target.closest("#sound")||xu()},{capture:!0,once:!0});window.addEventListener("keydown",xu,{once:!0});document.addEventListener("visibilitychange",()=>Fn?.enable(!document.hidden&&gr));document.addEventListener("click",i=>{i.target.closest("button")&&Fn?.cue("click")});function Cs(i){Io(),re("panel").hidden=!1,re("content").innerHTML=i,Yc(re("content")),re("panel").scrollTop=0;for(const e of document.querySelectorAll("[data-stop]"))e.onclick=()=>Lr(e.dataset.stop)}function zi(){re("panel").hidden=!0}function Lr(i){if(i==="record")return ni(he.voyager,!0);if(i==="landing")return wS();if(i==="rise"&&Ge?.site.id==="ce3"){zi(),vi(),lf();return}if(i==="reset"){zi(),Ge.reset(),_t.rotation.set(0,0,0),de.roomYaw=de.turn=de.pitch=0;return}const[,e,t]=Li[i];ni(he[e],t?i:!1)}function sf(i){return'<div class="quick">'+i.map(e=>'<button data-stop="'+e+'">'+Li[e][0]+"</button>").join("")+"</div>"}let es=fu(14,36);const bh=new Image;function SS(){return bh.src||(bh.src="./maps/2k_moon.jpg"),{image:bh,point:es,sites:rs}}function gg(){es=fu(Math.asin(2*Math.random()-1)*180/Math.PI,360*Math.random()-180)}function wS(){Cs('<button class="back">‹ 星图导航</button><small>LUNAR EXPLORER</small><h2>月面着陆</h2><p>点选月图上的任意位置，或选择下方的任务路标。</p><div class="lunarMap">'+rs.map((t,n)=>'<button data-pin="'+n+'" aria-label="'+t.name+'" style="left:'+(50+t.lon/3.6)+"%;top:"+(50-t.lat/1.8)+'%"></button>').join("")+'</div><div class="quick"><button id="choosePoint">在此着陆</button><button id="randomPoint">随机选址</button></div><h3 id="coordinates"></h3><h3>'+(Ge?"月面路标 · 按方位飞往任务现场":"历史任务 · 模拟重建")+"</h3>"+rs.map((t,n)=>'<button class="mission" data-site="'+t.id+'"><b>'+t.name+"</b>　"+t.kind+"<small>"+(Ge?Zd(Ge.location,t).text:t.year+"　 ·　 "+t.coords)+"</small></button>").join("")),document.querySelector(".back").onclick=ja;const i=document.querySelector(".lunarMap");function e(){i.style.setProperty("--u",50+es.lon/3.6+"%"),i.style.setProperty("--v",50-es.lat/1.8+"%"),re("coordinates").textContent=Oe("选址　"+es.coords)}e(),i.onclick=t=>{if(t.target!==i)return;const n=i.getBoundingClientRect();es=fu(90-180*(t.clientY-n.top)/n.height,360*(t.clientX-n.left)/n.width-180),e()},re("randomPoint").onclick=()=>{gg(),e()},re("choosePoint").onclick=()=>ya(es),rs.forEach((t,n)=>{document.querySelector('[data-pin="'+n+'"]').onclick=()=>ya(t),document.querySelector('[data-site="'+t.id+'"]').onclick=()=>ya(t)})}function ya(i){ni(he.moon,i.custom?i:i.id)}let ui=null,Sh=!1;const Zn=new ft(new xn(460,32,20),new yt({color:66317,transparent:!0,side:Qt,depthWrite:!1}));Zn.renderOrder=92;function ES(i,e,t){const n=new It;zn.add(n,Zn);const s=i?nb(n,gi,i,Xn):mM(n,e),r=e==="pale"?140:680,o=Zs.children.filter(y=>y.isLight).map(y=>[y,y.intensity]);function a(y){const M=new Map;return y.traverse(p=>{p.isGroup&&(p.renderOrder=100),p.material&&!M.has(p.material)&&(M.set(p.material,{transparent:p.material.transparent,opacity:p.material.opacity}),p.material.transparent=!0)}),M}const l=i&&a(n);if(!i)for(const y of n.children)y.renderOrder=100;let c,u;t&&(c=new It,c.add(t.group,t.sky),zn.add(c),u=a(c));function h(){t&&(t.dispose(),c.removeFromParent(),t=u=c=null,gi.shadowMap.enabled=!0)}function f(y){if(i){const p=t?1-Se.smootherstep(y,.13,.35):0;if(t){const w=Se.smoothstep(y,0,.41);c.position.set(0,-44*w,-82*w);for(const[E,C]of u)E.opacity=C.opacity*p;p||h()}const m=Se.smootherstep(y,.47,.74);n.visible=m>0;const x=1-Se.smoothstep(y,.42,1),g=-44*x**2,v=-110*x**2,b=Ae.route;if(b?.landing){const w=b.duration*(y-b.landing.last);if(w>0){const E=Math.hypot(g-n.position.y,v-n.position.z)/w/1e3;Ae.speed=Se.lerp(Ae.speed,E,m)}b.landing.last=y,b.landing.altitude=s.altitude-g}n.position.set(0,g,v);for(const[w,E]of o)w.intensity=E*(1-m-p);for(const[w,E]of l)w.opacity=E.opacity*m;Zn.material.opacity=p+Se.smoothstep(y,.53,.74),Zn.visible=m+p>0,Zn.scale.setScalar(11),Zn.material.depthFunc=ba,Zn.material.depthWrite=!0;return}const M=Se.smoothstep(y,.37,1);n.visible=M>0,n.position.z=-r*(1-M)**2,Zn.material.opacity=Se.smoothstep(y,.43,.82),s.update(0),e==="pale"&&(re("aim").hidden=!0)}function d(y){if(h(),i){Zn.visible=!0,Zn.scale.setScalar(1),Zn.material.depthFunc=js,Zn.material.depthWrite=!1;for(const[M,p]of l)M.transparent=p.transparent,M.opacity=p.opacity;n.traverse(M=>{M.isGroup&&(M.renderOrder=0)})}for(const[M,p]of o)M.intensity=p;return y?s.dispose():zn.add(...n.children.slice()),zn.remove(n,Zn),ui=null,re("aim").hidden=!1,s}return f(0),{approach:f,finish:d,site:i}}function rf(i=!1){ui?.finish(!0),!(!Ge&&!$t)&&($t?.dispose(),$t=null,Qh=-1,re("aim").hidden=!1,i||Ge?.dispose(),Ge=null,Zs.visible=!0,zn.background=Zs.background,No="")}const mo=new Set;try{for(const i of JSON.parse(localStorage.getItem("starflight.visited"))||[])he[i]&&mo.add(i)}catch{}function TS(i){if(!mo.has(i.id)){mo.add(i.id);try{localStorage.setItem("starflight.visited",JSON.stringify([...mo]))}catch{}}}function vg(){de.active||(gi.render(zn,_t),Do.toBlob(i=>{if(!i)return qs("照片保存失败");const e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="starflight-"+(Ge?.site.id||mt.id)+".png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e4),qs("照片已保存")},"image/png"))}function ja(){let i='<small>STAR ATLAS</small><h2>星图导航</h2><p id="explored">'+Oe("已到访")+" "+mo.size+" / "+rn.length+'</p><input id="search" type="search" autocomplete="off" aria-label="'+Oe("搜索地点")+'" placeholder="'+Oe("搜索地点")+'"><button class="secondary" id="guidebook">星际漫游 · 行程目录</button>'+sf(["landing","cabin","system","earthMoon","rings","lab","arm","blueRing","dustLane","galaxy","core","storm","aurora","typhoon","activeSun"]);for(const[t,n]of kc.entries()){i+="<h3>"+n+"</h3>";for(const s of rn.filter(r=>r.section===t))i+='<button class="row" data-id="'+s.id+'"><i class="orb" style="--dot:'+vu(s)+'"></i>'+s.name+(mo.has(s.id)?'<em class="seen" title="'+Oe("已到访")+'">✓</em>':"")+"<span>"+Qn(s.d)+"</span> ›</button>"}Cs(i),re("guidebook").onclick=xg;const e=[...document.querySelectorAll(".row")];re("search").oninput=t=>{const n=t.target.value.trim().toLowerCase();for(const s of e){const r=he[s.dataset.id];s.hidden=!!n&&![r.name,Oe(r.name),Oe(r.kind),r.id].some(o=>o.toLowerCase().includes(n))}for(const s of re("content").querySelectorAll(".quick,#guidebook"))s.hidden=!!n;for(const s of re("content").querySelectorAll("h3")){let r=s.nextElementSibling;for(;r?.classList.contains("row")&&r.hidden;)r=r.nextElementSibling;s.hidden=!r?.classList.contains("row")}},re("search").onkeydown=t=>{t.key==="Enter"&&e.find(n=>!n.hidden)?.click(),t.key!=="Escape"&&t.stopPropagation()};for(const t of document.querySelectorAll(".row"))t.onclick=()=>of(he[t.dataset.id])}function AS(i){const e=fb(i.id);return e.length?'<dl class="facts">'+e.map(([t,n])=>"<div><dt>"+t+"</dt><dd>"+n+"</dd></div>").join("")+"</dl>":""}function of(i){Cs('<button class="back">‹ 星图导航</button><small>'+i.kind+"</small><h2>"+i.name+"</h2><p>"+i.info+"</p>"+AS(i)+sf(Fa(i))+"<h3>距目标中心</h3>"+Qn(i.d)+(po(i)?"<h3>参考半径</h3>"+Qn(i.r):"")+'<button id="go" class="primary">'+tf(nf.map)+"飞往"+i.name+'</button><button id="look" class="secondary">对准目标</button>');const e=document.createElement("div");e.id="portrait",document.querySelector(".back").after(e),ag(i.id,t=>e.replaceChildren(t)),document.querySelector(".back").onclick=ja,re("go").onclick=()=>ni(i),re("look").onclick=()=>{vi(),rf(),zi(),is=i,_t.lookAt(i.delta),Xs=!0,re("labels").classList.add("active")}}function RS(){if(!xi.startsWith("zh")){Cs('<small>STARFLIGHT</small><h2>操作指南</h2><h3>自动漫游</h3><p>R · 继续漫游　 M · 星图导航　 V · 切换视角　 P · 拍照　 F · FPS</p><h3>自由飞行</h3><p>W A S D · 飞行　 Q E · 升降　 Shift · 加速　 Space · 中止航行</p><h3>手柄</h3><p>按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达</p><h3>手势</h3><p>右捏拖动转向 · 左捏金色标注直达 · 翻掌或注视徽记一秒开导航</p><button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank">查看影像与软件来源</a></p>'),re("home").onclick=()=>ni(he.station);return}Cs(`<small>FLIGHT MANUAL</small><h2>操作指南</h2>
  <h3>自动漫游</h3><p>点击「自动漫游」出发。中断后按 R、点击「继续漫游」可续游。途中可以暂停、跳站或直接推动摇杆接管飞行。金色箭头指向当前目标。</p>
  <h3>自由飞行</h3><p>右上角滑杆图标打开飞行设置，调节自转、公转或暂停天体。拖动转向，W / S 前后飞，A / D 横移，Q 降 E 升。按住 Shift 加速，松开方向键悬停。触屏可按住推进，同时拖动画面转向。</p>
  <p>滚轮或滑杆调节速度倍率。远离天体会自动加速，靠近时减速。速度可以超过光速。</p>
  <h3>探索与观察</h3><p>M 打开星图，点击标注查看介绍。空格中止自动航行，Home 返回天宫。V 切换人称，H 隐藏或恢复界面，F 显示帧率，P 保存当前画面。旅途中可以随时接管方向。</p>
  <h3>月面着陆</h3><p>从星图选择着陆点。抵达后可在着陆器周围低空漫游，按 E 抬升，Q 降低，或用手柄指向飞行方向。选择「返回月轨」离开。</p>
  <h3>全空间</h3><p>抬右手沿食指方向飞行，双手抬起加速，放下右手悬停。空手漫游时通过控制面确认退出。右手握拳拖动转向，左手捏合选取标注，金色箭头可直接飞往。悬停后在胸前翻掌朝上一秒打开导航。左摇杆沿身体方向移动，右摇杆带动整套航天服转向与俯仰。可以单独转头观察。A / X 开关面板。面板内用扳机确认，面板外按住扳机前进，侧握加速，B / Y 查看目标或直达金色标注。</p>
  <p>太阳系内的航程和标注距离经过压缩，方便观察相邻星球。三体实验为虚构，旅行者通信是本地模拟。</p>
  <button id="home" class="secondary">返回天宫空间站</button><p><a href="./credits.txt" target="_blank" rel="noopener">查看影像与软件来源</a></p>`),re("home").onclick=()=>ni(he.station)}let Yp;function qs(i){re("message").textContent=Oe(i),re("message").hidden=!1,clearTimeout(Yp),Yp=setTimeout(()=>re("message").hidden=!0,4e3)}let ot=-1,ed=-1,ei=!1,hi=0,vn=0,lr=0,Oi=!1,Na=0;const kl=Math.ceil(Zt.length/5);try{const i=localStorage.getItem("starflight.route8");vn=Number(i)||0,Oi=i!=null&&!!Zt[vn]}catch{}(!Number.isInteger(vn)||!Zt[vn])&&(vn=0);function CS(i){vn=i;try{localStorage.setItem("starflight.route8",String(i))}catch{}}function Di(i){zi(),ot=i-1,yu()}function xg(){Cs("<small>STARFLIGHT   /   "+Zt.length+' STOPS</small><h2>星际漫游</h2><button class="primary" id="resumeTour">继续第 '+(vn+1)+" 站 · "+Cr[vn][0]+"</button>"+Cr.map(([i],e)=>'<button class="row" data-leg="'+e+'">'+String(e+1).padStart(2,"0")+"　"+i+"<span>›</span></button>").join("")),re("resumeTour").onclick=()=>Di(vn);for(const i of document.querySelectorAll("[data-leg]"))i.onclick=()=>Di(+i.dataset.leg)}function af(){re("tour").textContent=Oe(Oi?"继续漫游 · "+(vn+1):"自动漫游")}function Kp(){return Oi&&!gn.lengthSq()&&de.source==="controller"&&Rn<Na&&!Ae.route}function yg(){if(ot>=0){Uo();return}if(Oi){Di(vn);return}mt===he.station&&!Ae.cabin&&!Ae.route&&Lr("cabin")}af();function _g(i=!1){Na=0,In=null,ot>=0&&(Oi=!0,Ge&&(Ge.guided=0,Ge.rise=null),i&&(_u=Rn+9)),af(),ot=-1,ei=!1,hi=0,re("journey").hidden=!0,re("tour").hidden=!1}function Uo(){ei=!ei,re("pause").textContent=Oe(ei?"继续":"暂停")}let In=null;function Mg(i,e){const t=de.active?de.turn:_t.rotation.y,n=aa(i-t);In=Math.abs(n)>.01?{t:0,duration:e,last:0,delta:n}:null}function lf(){Ge.guided=0,Ge.rise=0,Ge.earthrise(0),Mg(0,1.8)}function yu(){if(ot+1===Zt.length){vi(!0),Oi=!1,vn=0,Na=0,af(),$t?.mode==="horizon"&&(uf=Rn+5);try{localStorage.removeItem("starflight.route8")}catch{}return}ei&&Uo();const[i,e,t]=Zt[++ot];CS(ot),Oi=!1,Na=0;const n=he[i];re("journey").hidden=!1,re("tour").hidden=!0,re("stage").textContent=ot+1+" / "+Zt.length+"　"+Cr[ot][0],re("caption").textContent=Cr[ot][1],re("skip").textContent=Oe(ot===Zt.length-1?"完成":"下一站"),re("pause").textContent=Oe("暂停"),hi=0,ed=-1,t==="rise"&&Ge?.site.id==="ce3"&&!Ae.route?(re("caption").textContent=e,lf(),hi=Zt[ot][3],re("special").replaceChildren(),No=""):ot===0&&mt===n&&n.d<.08&&!Ae.route&&!Ae.cabin?(re("special").replaceChildren(),No="",is=n,hi=Zt[0][3],re("caption").textContent=e):ni(n,t,!0)}re("tour").onclick=()=>Di(Oi?vn:0);re("prev").onclick=()=>Di(Math.max(0,ot-1));re("legs").onclick=xg;re("pause").onclick=Uo;re("leaveTour").onclick=()=>vi(!0);re("skip").onclick=yu;function vi(i=!1){ui?.finish(!0),_g(i),Ae.route=null,Ae.stopMotion(),re("path").hidden=!0}const aa=i=>Math.atan2(Math.sin(i),Math.cos(i)),wh=i=>Math.atan2(-i.x,-i.z),Eh=i=>Math.atan2(i.y,Math.hypot(i.x,i.z));function PS(i){const e=i.end.clone().normalize().negate(),t=i.dock||!i.target.d?e:i.target.delta,n=de.active?de.roomYaw:0,s=de.active?aa(wh(de.roomLook)-n):0,r=de.active?Eh(de.roomLook):0,o=_t.rotation.y+(de.active?de.turn:0),a=de.active?de.pitch:_t.rotation.x,l=wh(t),c=Eh(t),u=wh(e),h=Eh(e),f=aa(u-o-s),d=h-r-a,y=aa(l-o-s-f*.5);i.turn={yaw:o,pitch:a,room:n,recenter:s,tilt:r,dy:f,dp:d,start:l,lift:c,bend:y,sweep:aa(u-l),rise:h-c},i.dock||(i.sight=t.clone().normalize()),i.duration=Math.max(i.duration,3.3+Math.abs(f)*1.37),de.active&&(_t.rotation.y=o,de.turn=0)}function LS(i){const e=i.turn,t=Se.smootherstep(i.p,0,.46),n=e.start+e.sweep*t,s=e.lift+e.rise*t;i.sight?.set(-Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s));const r=.38*t*(1-t),o=e.yaw+(e.dy+e.recenter)*t+r*e.bend;let a=e.pitch+(e.dp+(i.target===he.tris?.123:0))*t+r*(e.lift-e.pitch-e.tilt);if(i.landing){const l=Se.smoothstep(i.p,.34,.64),c=Se.smoothstep(i.p,.64,1);a+=l*Se.lerp(-.26,i.landing.pitch,c)}_t.rotation.set(de.active?0:a,o,0),de.active&&(de.roomYaw=e.room+e.recenter*t,de.pitch+=a-(e.lastPitch??e.pitch),e.lastPitch=a)}function ni(i,e=!1,t=!1){t||_g(),i===he.voyager&&B0();const n=e?.custom?e:rs.find(u=>u.id===(e==="rise"?"ce3":e)),s=n&&Ge;rf(!!s),zi(),Io(),is=i,Fn?.cue("launch");const r=Ae.cabin&&e!=="cabin",o=e==="cabin"&&(i.d>=.15||Ae.stationLocal.z<.00902&&!Ae.cabin),a=r||o?[i,e,t]:null;a&&(i=he.station,e=r?"undock":!1),Ae.goto(i,e),sd=Rn+1.5;const l=Ae.route;l.next=a,l.guided=t,Ae.stopMotion(),PS(l);const c=a?null:n;(c||e==="pale"||i===he.horizon)&&(ui=ES(c,e==="pale"?"pale":"horizon",s),l.duration=Math.max(c?8.4:5.8,l.duration),c&&(l.landing={pitch:e==="rise"?.08:c.custom?-.31:c.china?-.063:.045,start:s?.9:Math.min(.99,i.r/i.d),last:0,transfer:s?Zd(s.location,c).km:0})),jl.prepare(i,e,Ae.route),c&&(i.obj.userData.focus=[.5+c.lon/360,.5+c.lat/180]),re("path").hidden=t,re("target").textContent=Oe("飞往 "+(c?.name||i.name)),re("special").replaceChildren(),No=""}function td(i){if(i.id==="tri"){const e=i.obj.userData;e.start=e.start==null?Rn:null,e.start!=null&&(Fn?.cue("unfold"),de.pulse(.35,140)),qs(e.start==null?"已收回实验装置":"抬头看 · 智子正从天顶向全球展开")}else if(i.id==="voyager"){if(de.active){ni(i,!0);return}Cs('<small>VOYAGER 1 · NASA / JPL-Caltech</small><h2>旅行者金唱片</h2><img src="./maps/record.jpg" alt="金唱片封套和唱片"><p>左边的封套刻有播放方式和脉冲星定位图，右边是镀金铜唱片。唱片里有 55 种语言的问候。</p><button class="primary" id="zoom">靠近唱片</button><button class="secondary" id="ping">发送遥测请求 · 模拟</button><p id="answer"></p>'),re("zoom").onclick=()=>ni(i,!0),re("ping").onclick=()=>Sg(re("answer"))}}let bg="";function Sg(i){const e=n=>{bg=n,i?i.textContent=Oe(n):qs(n)};e("上行信号已发送 · 等待模拟回波…");const t=Qn(he.voyager.d);he.voyager.obj?.userData.ping?.(Rn),de.pulse(.22,35),Fn?.cue("ping"),setTimeout(()=>{e("收到模拟遥测 · 日心速度 17 km/s · 相距 "+t),de.pulse(.18,28)},1450)}let nd="",No="";function wg(){const i=mt,e=Ge?.site;if(Ae.route?.landing&&Ae.route.p>=.65?(re("region").textContent=Oe(he.moon.name),re("place").textContent=Oe(ui.site.name),re("meta").textContent=Oe("高度 "+Ae.route.landing.altitude.toFixed(1)+" m")):e?(re("region").textContent=Oe(e.custom?"月球  /  自由探索":e.year+"  /  "+e.kind+" · 任务重建"),re("place").textContent=Oe(e.name),re("meta").textContent=Oe(e.coords+" · 高度 "+Ge.altitude.toFixed(1)+" m"+(Wc?" · "+nd:""))):(re("region").textContent=Oe(kc[i.section]+"  /  "+i.kind),re("place").textContent=Oe(Ae.cabin?"天和核心舱":i.name),re("meta").textContent=Oe((i.id==="station"?"轨道高度 "+Qn(he.earth.d-he.earth.r):po(i)?"距表面 "+Qn(Math.max(0,i.d-i.r)):"距中心 "+Qn(i.d))+(Wc?" · "+nd:""))),!Ae.route){const n=ot<0&&!Ae.speed?e?.id||(Ae.cabin?"home":i.id):"";if(No!==n){if(No=n,re("special").replaceChildren(),n)for(const s of Fa(i)){const r=document.createElement("button");r.textContent=Oe(e&&s==="landing"?"月面路标":Li[s][0]),r.onclick=()=>Lr(s),re("special").append(r)}if(n==="voyager"||n==="tri"){const s=document.createElement("button");if(s.textContent=Oe(n==="tri"?"展开 / 收回智子":"查看金唱片 · 模拟通信"),s.onclick=()=>td(i),re("special").append(s),n==="tri"){const r=document.createElement("button");r.textContent=Oe("从轨道看"),r.onclick=()=>Lr("outside"),re("special").append(r)}}}}}let cn="main",cf=0,id=!1,Zi=null,Th=0,cr=0;const Yi=i=>()=>{cn=i},Jp=i=>()=>{cf=rn.indexOf(i),cn="info"},ln=i=>()=>{id=!0,i()},Sn=i=>i==="landing"?["月面着陆",Yi("landing")]:[Li[i][0],ln(()=>Lr(i))],Fa=i=>({station:[Ae.cabin?"home":"cabin"],voyager:["pale"],sun:["activeSun","sun","system"],earth:["aurora","typhoon","earthMoon","earth"],moon:Ge?["landing","reset","orbit",...Ge.site.id==="ce3"?["rise"]:[]]:["landing","moon","earthMoon"],hole:["photon","disk","core"],tris:["suns","lab","tris"],saturn:["rings","saturn"],jupiter:["storm","jupiter"],milky:["core"],heic0506a:["arm"],m31:["blueRing","m31View"],opo0328a:["dustLane","hatView"]})[i.id]||[];let _a=!1,sn=-1,Ss=0,uf=0,_u=0;function Zp(i){_a=!1,i?ot<0?Di(0):ei&&Uo():(vi(),sn=0,Ss=0)}const Eg=.24;function DS(i){if(sn<0||sn>=2||de.menu)return;Ss=de.thrust>0&&(de.source!=="controller"||!de.stickFlight)&&(!sn||de.grip)?Ss+i:Math.max(0,Ss-i),Ss>=Eg&&(sn++,Ss=0,Fn?.cue("arrive"))}const hf="这里可以循环飞行。要离开，请从星图选择目的地。";function Tg(){if(sn<0)return $t?.mode==="horizon"&&Rn<uf?{title:mt.name,hint:hf}:ot<0&&Rn<_u&&!de.menu?{title:"自由飞行",hint:de.source==="controller"?"左摇杆或按住扳机飞行，右摇杆转向，按 A / X 打开控制面。":"伸直右手食指指向飞行，右手握拳拖动转向，胸前翻掌一秒打开控制面。"}:null;const e=de.source==="controller"?["指向前方，按住扳机飞行。松开悬停。","按住扳机飞行，同时握住侧键加速。","松开扳机，按 A 或 X 打开控制面板。"]:["伸直右手食指，指哪飞哪。向下指可下降，收起食指悬停。","右手保持指向，同时抬起左手加速。","先悬停，再在胸前摊开手掌，掌心向上保持一秒打开面板。"];return{title:"飞行教学  "+(sn+1)+" / 3",hint:e[sn],progress:sn<2?Ss/Eg:null}}function IS(){const i=rn[cf],e=d=>Array.from({length:9},(y,M)=>d[M]||["",()=>{}]),t=["主菜单",Yi("main")],n=["星图导航",Yi("groups")],s=["操作帮助",Yi("help")],r=["飞行设置",Yi("settings")],o=Ge?Sn("orbit"):["本站介绍",Jp(mt)],a=mt.id==="tri"?[["展开 / 收回",ln(()=>td(mt))],Sn("outside")]:mt.id==="voyager"?[["近看唱片",ln(()=>td(mt))],["模拟通信",()=>Sg()],Sn("pale")]:Fa(mt).map(Sn),l=de.source==="controller",c=l?"按下摇杆暂停或续游 · 左摇杆移动 · 右摇杆转动身体 · 面板内扳机确认，收起后扳机前进 · A / X 导航 · B / Y 查看 · 金色标注直达":"右手握拳拖动转向 · 左捏金色标注直达 · 胸前翻掌一秒开导航",u=(d,y,M,p=!1)=>{const m=p?i:Ge?.site||mt;return{title:d,hint:y,actions:e(M),article:p,object:m,color:vu(m.coords?he.moon:m),portrait:ag(m.coords?"moon":m.id),range:m.coords||Qn(m.d)}};if(_a)return{title:"选择飞行模式",choice:["跟随讲解游览 32 站","先练习飞行，再自由探索"],actions:e([["自动漫游",ln(()=>Zp(!0))],["自由活动",ln(()=>Zp(!1))]])};if(cn==="practice"||cn==="graduated"){const d=cn==="graduated",y=()=>{sn=-1,Ss=0};return u(d?"教学完成":"飞行教学",d?"从星图选择目的地，点「飞往目标」即可出发。":Tg().hint,[[d?"开始探索":"继续练习",ln(()=>{d&&y()})],d?["星图导航",()=>{y(),cn="groups"}]:["跳过教学",ln(y)],["重新练习",ln(()=>{sn=0,Ss=0})]])}const h=["自动漫游",()=>{lr=Math.floor(vn/5),cn="journey"}],f=Oi?["继续漫游 · "+(vn+1),ln(()=>Di(vn))]:h;if(cn==="journey"){const d=lr*5,M=Cr.slice(d,d+5).map(([p],m)=>[d+m+1+" · "+p,ln(()=>Di(d+m))]);for(;M.length<5;)M.push(["",()=>{}]);return u("星际漫游  /  行程目录   "+(lr+1)+" / "+kl,"任选一站出发。途中按 A / X 或翻掌可暂停、换站。直接推进可中断，进度保存在本机。",[[Oi||vn?"继续第 "+(vn+1)+" 站":"从天宫出发",ln(()=>Di(vn))],...M,["上一页",()=>lr=(lr+kl-1)%kl],t,["下一页",()=>lr=(lr+1)%kl]])}if(cn==="chart"){const d=SS();return{...u("自由选址  /  "+es.coords,"先在月图上选点，再按「在此着陆」。发光圆点标出历史任务位置。",[["选址",()=>{es=fu(90-de.mapY*180,de.mapX*360-180)}],null,null,null,null,null,["在此着陆",ln(()=>ya(es))],["随机选址",gg],["月面路标",Yi("landing")]]),chart:d}}if(cn==="landing")return u(Ge?"月面路标  /  从当前位置出发":"月面着陆  /  8 处任务现场","选择任务自动飞往着陆点，或用「自由选址」在月面任意位置着陆。",[...rs.map(d=>[d.name+(Ge?`
`+Zd(Ge.location,d).text:""),ln(()=>ya(d))]),["自由选址",Yi("chart")]]);if(cn==="groups")return u("星图导航   /   "+rn.length+" 个地点","点天体看介绍。俯瞰太阳系或地月公转时，请低头看轨道，打开飞行设置调节运转速度。",[...kc.map((d,y)=>[d,()=>{Th=y,cr=0,cn="catalog"}]),Sn("system"),Sn("galaxy"),Sn("core"),t]);if(cn==="catalog"){const d=rn.filter(y=>y.section===Th);return u(kc[Th]+"  /  "+(1+cr/6)+" · "+Math.ceil(d.length/6),"点选任意地点查看完整介绍、距离和飞行选项。",[...e(d.slice(cr,cr+6).map(y=>[y.name,Jp(y)])).slice(0,6),n,d.length>6?[cr?"上一页":"下一页",()=>{cr=cr?0:6}]:s,t])}return cn==="info"?u(i.name+"  /  "+i.kind+"  ·  "+Qn(i.d),i.info,[["飞往目标",ln(()=>ni(i))],n,t,...i===mt?a:Fa(i).map(Sn)],!0):cn==="settings"?{...u("自转与公转   "+(Cn.rate?"":"暂停 · ")+Wn.label,"按住扳机或捏合拖动滑杆，减号和加号微调。自动航行时锁定轨道，抵达后恢复。",[["−",()=>Wn.nudge(-1)],["滑杆",()=>Wn.set(de.fraction)],["+",()=>Wn.nudge(1)],[Cn.rate?"暂停运转":"继续运转",()=>Wn.pause()],["恢复 1×",()=>Wn.set(.5)],t,["推力 ÷ 10",()=>xr(Number(re("power").value)-1)],["背包 ×"+Number(Ae.throttle.toPrecision(2))+`
重置为 1×`,()=>xr(0)],["推力 × 10",()=>xr(Number(re("power").value)+1)]]),slider:Wn.fraction}:cn==="help"?u("操作帮助  /  "+(l?"手柄":"手势"),c+"。从星图选地点看介绍，抵达后再开面板进入近景。",[n,h,r,[_t.userData.hideBody?"显示身体":"隐藏身体",()=>_t.userData.hideBody=!_t.userData.hideBody],[Xs?"关闭标注":"开启标注",pg],t,[gr?"关闭声音":"开启声音",mg],Sn("rings"),[dg(Xn.mode).replace(" · ",`
`),bS]]):$t?.mode==="horizon"?u(mt.name,hf,[n,h,r,o,s,ot>=0?[ei?"继续":"暂停",ln(Uo)]:[_t.userData.hideBody?"显示身体":"隐藏身体",()=>_t.userData.hideBody=!_t.userData.hideBody]]):cn==="leave"&&ot>=0?u("自由飞行","确认退出漫游？",[["继续漫游",Yi("main")],null,null,null,null,null,["自由飞行",ln(()=>vi(!0))]]):ot>=0?u("自动漫游  "+(ot+1)+" / "+Zt.length,Zt[ot][1],[[ei?"继续":"暂停",ln(Uo)],[ot===Zt.length-1?"完成":"下一站",ln(yu)],["自由飞行",l?ln(()=>vi(!0)):Yi("leave")],["行程目录",h[1]],["重游本站",ln(()=>Di(ot))],r,n,o,s]):Ge?u("月面漫游  /  "+Ge.site.kind+" · "+(Ge.site.year||"自由探索"),"指向目的地推进，向上抬升，向下接近月面。"+c,[n,["月面路标",Yi("landing")],Sn("orbit"),Sn("reset"),s,r,f,h,Ge.site.id==="ce3"?Sn("rise"):Sn("system")]):u("星图导航  /  "+(Ae.cabin?"天和核心舱":mt.name),mt.id==="voyager"&&bg||c,[n,o,s,a[0]||Sn("system"),a[1]||Sn("galaxy"),mt.id==="milky"?Sn("arm"):mt.id==="moon"?Sn("earthMoon"):Sn("landing"),Ae.route?["停止航行",ln(vi)]:f,r,[_t.userData.hideBody?"显示身体":"隐藏身体",()=>_t.userData.hideBody=!_t.userData.hideBody]])}const Yl=eS(),de=fS(tM,gi,zn,_t,{aimLimit:Math.abs($0),entryParent:document.querySelector("header"),practising:()=>sn===0||sn===1,title:"星海漫游",atlas:!0,seal:!1,gloves:Yl,colors:["#081b2f","#76f5de","#f5faff"],sides:8,icon:"M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0 M-24 4 Q-64 48 0 12 Q60 -28 22 -14",hint:"抬右手指向飞行 · 左捏选取",actions:[["星图",ja],["速度",()=>{}],["互动",()=>{}]],choosing:()=>_a,guided:()=>sn===2||ot>=0&&$t?.mode!=="horizon",page:IS,feedback:()=>Fn?.cue("click"),menuOpen:()=>{_u=0,cn=sn===2?"graduated":sn>=0?"practice":"main",sn===2&&(sn=-1)},dismiss:()=>{const i=id;return id=!1,i},enter:()=>{xu(),zi(),Io(),_a=!0,cn="main",re("hud").hidden=!0},leave:()=>{_a=!1,sn=-1,re("hud").hidden=!1,mu()},release:Io,quality:Xn,watch:yS}),Ag=[];for(let i=-12;i<=12;i++){const e=document.createElement("i");i%3===0&&(e.className="major"),re("ticks").append(e),Ag.push(e)}for(const i of rn){const e=document.createElement("button");e.style.setProperty("--dot",vu(i)),e.innerHTML="<i></i>"+Oe(i.name)+"<small></small>",e.onclick=()=>of(i),e.hidden=!0,i.tag=e,re("markers").append(e)}function US(i){const e=Kt(512,104,n=>{n.fillStyle="#05121ecc",n.beginPath(),n.roundRect(0,0,512,104,32),n.fill(),n.fillStyle=vu(i),n.beginPath(),n.arc(47,52,12,0,Math.PI*2),n.fill(),n.fillStyle="white",n.font="600 57px system-ui",n.textBaseline="middle",n.fillText(Oe(i.name),84,52,411)}),t=new ft(new on(1,1),new yt({map:e,transparent:!0,depthTest:!1,depthWrite:!1}));t.scale.set(.68,.14,1),t.renderOrder=8e3,zn.add(t),i.sprite=t}const NS=tS(zn,_t,Lr);let Xc;const sa=Q(),Jn=Q(),ur=[],$p=new An;function Qp(){const i=Zi;ur.length=0,Zi=null;let e=1/0,t=1/0;for(const r of rn)r.wasShown=r.show,r.show=!1;const n=de.active&&de.source==="controller";if(!$t&&!Ge&&n&&de.trackingLabel&&!Ae.cabin){for(const r of rn){if(!r.obj?.visible||r.id==="milky"&&he.sun.d<jt*18e3)continue;Jn.subVectors(r.obj.position,de.rayOrigin);const o=r.obj.scale.x*(r.id==="station"||r.id==="voyager"?r.r*1e3:1),a=Jn.dot(de.rayDirection),l=Jn.lengthSq()-a*a;if(a<=0||l>o*o)continue;const c=a-Math.sqrt(o*o-l),u=c*r.d/r.obj.position.length();c>0&&u<t&&(Zi=r,e=c,t=u)}Zi&&(e=Math.min(3,e))}if(ot<0&&!$t&&!Ge&&!n&&Xs&&!Ae.cabin&&!Ae.speed&&!Ae.route&&he.voyager.d>.0025){const r=he.sun.d>jt*14e3,o=r?[is,mt,he.hole,...rn]:[is,mt,he.moon,he.sun,he.earth,...rn];$p.copy(_t.quaternion).invert();for(const a of o)if(!(!a||a.show||!a.d||ur.length>=3)&&!(r&&a.id==="sun")&&!(a===mt&&a.d/a.r<1.45)&&!(mt===he.station&&a!==mt&&a.r/a.d<.04)&&!((mt.id==="tri"||mt.id==="voyager")&&a!==mt)&&!(a===mt&&mt.id==="tri")&&!(Math.abs(he.sun.delta.y)>14e5&&he.sun.d<8e7&&a!==he.sun)&&!(a!==mt&&a!==is&&(r&&a.section<4&&a.id!=="sun"||a.id==="milky"&&a.d<a.r*.7||a.d>jt*1e3&&mt.section<4&&!r||a.section===3&&a.id!=="voyager"&&he.sun.d<Wl*60||a.section===2&&a.kind==="卫星"&&a.d>Wl*.3||a.d>Wl*6&&a.r/a.d<1e-6&&mt.section<3&&a.id!=="voyager"||a.id==="station"&&a.d>1e4))&&(Jn.copy(a.delta).normalize(),!rn.some(l=>l!==a&&po(l)&&l.obj?.visible&&l.d<a.d&&l.delta.dot(Jn)>l.d*Math.sqrt(Math.max(0,1-(l.angularRadius??l.r/l.d)**2)))))if(de.active){if(a!==is&&a!==mt&&Jn.dot(de.rayDirection)<.98||(a===mt&&(Jn.y+=.37),Jn.normalize(),de.menu||Jn.dot(de.look)<(a.wasShown?.28:.37))||ur.some(u=>u.dot(Jn)>(a.wasShown?.976:.97)))continue;a.sprite||US(a);const l=a.sprite;l.position.copy(Jn).multiplyScalar(3).add(de.head),l.lookAt(de.head);const c=$h(l,de.rayOrigin,de.rayDirection,a===i?.009:0);de.trackingLabel&&c<e&&(Zi=a,e=c),a.show=!0,ur.push(Jn.clone())}else{if(sa.copy(Jn).applyQuaternion($p),sa.z>=0)continue;sa.applyMatrix4(_t.projectionMatrix);let l=innerWidth*(.5+sa.x*.5)+21,c=innerHeight*(.5-sa.y*.5)-48;(a===mt||a.d<a.r*5)&&(l+=Math.min(106,innerWidth*.095),c-=Math.min(innerHeight*.185,innerHeight*a.r/a.d*.45));const u=innerWidth<690?113:184;if(l<26||c<88||l>innerWidth-40||c>innerHeight-(innerWidth<690?219:165)||(l=Math.min(l,innerWidth-u),ur.some(d=>Math.abs(d.x-l)<202&&Math.abs(d.y-c)<55))||ur.length>=(innerWidth<690?3:6))continue;ur.push({x:l,y:c}),a.show=!0,a.tag.style.transform="translate("+l.toFixed(1)+"px,"+c.toFixed(1)+"px)";const h=a.tag.lastChild,f=Oe(Qn(a.d));h.textContent!==f&&(h.textContent=f)}}Zi&&de.placeCursor(e);const s=Xs&&ot<0&&!$t&&!Ge&&!Ae.cabin&&!Ae.speed&&!Ae.route&&!de.menu&&sn<0;Xc=NS(s?mt:null,de),Xc&&(Zi=null);for(const r of rn)r.sprite&&(r.sprite.visible=de.active&&r.show,r.sprite.material.color.setHex(r===Zi?8781789:16777215)),de.active||(r.tag.hidden=!r.show)}let sd=0,Ah=0,em=0,tm=0,Rh=0,Bl=0,Ch=0;const gn=Q(),FS=Q(1,0,0);function Rg(){const i=Ae.speed;re("speed").textContent=Oe(K0(ei?0:i));const e=is||mt,{angle:t,behind:n,aligned:s}=J0(Ae.route?.sight||e.delta,_t.quaternion),r=re("pointer");r.hidden=!!ui||!!$t||!!Ge||s||!Xs,r.hidden||(r.style.left=50+30*Math.sin(t)+"%",r.style.top=49-24*Math.cos(t)+"%",r.firstElementChild.style.transform="rotate("+(t-Math.PI/2)+"rad)",r.lastElementChild.textContent=Oe(e.name+(n?" · 身后":""))),re("state").textContent=Oe(Ge?.descent?"着陆中":ei?"暂停":!Ae.route&&!i&&mt.id==="voyager"?"跟飞":Z0(Ae));const o=(-_t.rotation.y*180/Math.PI%360+360)%360;if(re("bearing").textContent=String(Math.round(o)%360).padStart(3,"0")+"°",Ag.forEach((l,c)=>l.style.left=50+(c-12-o%15/5)*5+"%"),Ae.route){const{p:l,duration:c,target:u}=Ae.route;document.querySelector("progress").value=l,re("eta").textContent=Oe("剩余")+" "+Math.max(1,Math.ceil((1-l)*c))+" s · "+Oe(Qn(u.d))}if(ot>=0){const l=Zt[ot][3]||7,c=!Ae.route&&hi>0?Math.max(0,Math.min(100,(1-hi/l)*100)):0;re("dwellBar").style.setProperty("--dwell",c.toFixed(1)+"%"),re("prev").disabled=ot<=0}const a=!de.active&&(!!Gs||Ae.speed>0||!!gn.lengthSq())&&ot<0&&!Ae.route;re("aim").classList.toggle("idle",!a),wg()}function Cg(i,e){if(de.active&&!de.begin(i,e))return;de.active&&de.governor?.sample(i-Ah,Rn<sd);const t=Math.min(.05,Math.max(0,(i-Ah)/1e3));if(Ah=i,Rn+=t,Bl++,i-Rh>=1200){const u=Bl*1e3/(i-Rh);nd=Math.round(u)+" FPS",!de.active&&u<49&&Bl>10&&ql>.8&&!document.hidden?++Ch>=2&&(ql=Math.max(.8,ql*.85),mu(),Ch=0):Ch=0,Rh=i,Bl=0}if(de.active)de.stickFlight?gn.set(de.steer,0,-de.thrust).applyQuaternion(de.suitRotation):gn.copy(de.rayDirection).multiplyScalar(de.thrust),Qp(),ot>=0&&$t?.mode!=="horizon"&&de.source!=="controller"&&gn.setScalar(0),DS(t),sn>=0?(de.pressed&&de.source==="controller"&&de.openMenu(),sn===2||de.menu?gn.setScalar(0):gn.multiplyScalar(.16)):de.quick&&(ot>=0||!Oi||Kp())?(yg(),gn.setScalar(0)):de.pressed&&Xc?(gn.setScalar(0),Lr(Xc)):de.pressed&&(Zi||de.source==="controller")&&(cf=rn.indexOf(Zi||mt),gn.setScalar(0),de.openMenu(),cn=Ge?"main":"info");else{const u=h=>Number($i.has("Key"+h));gn.set(u("D")-u("A"),0,u("S")-u("W")-Number(gu)).applyQuaternion(_t.quaternion),gn.y+=u("E")-u("Q")}Sh&&(gn.lengthSq()?gn.setScalar(0):Sh=!1),gn.lengthSq()&&(_u=0);const n=$t?.mode==="horizon";if(gn.lengthSq()&&!n){if(Ae.route||ot>=0){const u=ot>=0&&de.active&&de.source==="controller";vi(),u&&(Na=Rn+6)}$t&&rf()}const s=!de.menu&&!ei&&re("panel").hidden&&(de.active||!document.hidden),r=de.active?de.menu&&cn==="settings":!re("panel").hidden&&!!re("orbitRate");if(!Ge&&!$t&&(s||r&&!ei&&!Ae.route)&&Ae.tick(t),s&&ot>=0&&!Ae.route&&(hi-=t)<=0&&yu(),ot>=0&&!Ae.route&&ed!==ot&&hi>0&&hi<=Zt[ot][3]/2){ed=ot;const u=ub(ot);if(u&&(re("caption").textContent=u),Ge?.site.id==="ce3"&&Ge.rise==null){const h=-4.2-Ge.eye.x,f=22.8-Ge.eye.z;Mg(Math.atan2(-h,-f),2.6)}}if(Ae.route&&s){const u=Ae.route,h=u.detail,f=Ae.cruise(t);if(u.landing?.transfer&&(Ae.speed=u.landing.transfer*6*u.p*(1-u.p)/u.duration),LS(u),ui?.approach(u.p),f&&u.next){ni(...u.next),de.active&&de.draw();return}if(f){Fn?.cue("arrive"),sd=Rn+1.5,mt=f,is=f,TS(f),ot>=0&&(re("caption").textContent=Zt[ot][1],hi=Zt[ot][3],f===he.tri&&(f.obj.userData.start=Rn,Fn?.cue("unfold"),de.pulse(.35,140))),re("path").hidden=!0,(h==="pale"||f===he.horizon)&&($t=ui.finish(!1),re("aim").hidden=!0,Zs.visible=!1,zn.background=new Xe(66317));const d=h?.custom?h:rs.find(y=>y.id===(h==="rise"?"ce3":h));d&&(Ge=ui.finish(!1),Zs.visible=!1,zn.background=new Xe(66054),h==="rise"&&(Ge.descent=0,Ge.eye.set(2.86,1.64,8.65),lf()),!de.active&&ot<0&&qs(d.custom?"自由着陆 · 选择月面路标前往历史任务现场":d.kind+" · "+d.year+" 年任务现场"))}}else if(Ge){const u=Ge.descent;if(s&&ot>=0&&Ge.rise==null&&(Ge.guided=(Ge.guided||0)+t),s&&Ge.rise!=null&&Ge.earthrise(Ge.rise+=t),gn.lengthSq()&&(In=null),s&&In){In.t=Math.min(In.duration,In.t+t);const h=Se.smootherstep(In.t,0,In.duration),f=(h-In.last)*In.delta;In.last=h,de.active?de.turn+=f:_t.rotation.y+=f,In.t>=In.duration&&(In=null)}s&&Ge.update(t,gn,Ae.throttle*(de.grip||$i.has("ShiftLeft")||$i.has("ShiftRight")?4:1),de.active),u&&!Ge.descent&&Ge.altitude<1.7?(Fn?.cue("touchdown"),de.pulse(.45,85)):Ge.stepped&&(Fn?.cue("step"),de.pulse(.16,22)),Ae.speed=Ge.speed}else if(n){const u=de.grip||$i.has("ShiftLeft")||$i.has("ShiftRight");Ae.speed=s?$t.fly(gn,t,Ae.throttle*(u?4:1)):0}else s&&Ae.move(gn,t,de.grip||$i.has("ShiftLeft")||$i.has("ShiftRight"))==="board"&&(Sh=!0,ni(he.station,"cabin"));if($t){const u=$t.update(s?t:0);if($t.mode==="horizon"&&u!==Qh){Qh=u;const h=u<0?Zt.at(-1)[1]:im(Zt.length+u,pM[u]);ot>=0?re("caption").textContent=h:u<0&&!$t.helpShown?($t.helpShown=!0,uf=Rn+5,de.active||qs(hf)):u>=0&&!de.active&&qs(h)}}!Ge&&!$t&&!Ae.route&&Ae.speed>0&&mt.d>mt.r*5&&mt!==Ae.nearest&&(mt=Ae.nearest);const o=Number(s&&Ae.speed>0),a=!s||Ae.route?.dock?0:Ae.route?Math.sin(Ae.route.p*Math.PI)**2*(ui?1-Se.smoothstep(Ae.route.p,.32,.67):1):o*(.26+.74*Math.min(1,Math.log1p(Ae.speed/Da)*.25));if(Fn?.update(a,Se.smoothstep(he.hole.r/he.hole.d,.012,.22)),Yl.group.visible=!_t.userData.hideBody&&!de.menu,_t.userData.cabin=Ae.cabin,!Ge&&!$t){jl.update(Rn,de,Yl.group,t,o,a,Ae.heading,Ae.speed,Ae.route);for(const u of rn)jl.draw(u,Rn);if(ui?.site){const{p:u,landing:h}=Ae.route,f=he.moon.obj,d=Se.lerp(h.start,.992,Se.smootherstep(u,0,.72)),y=Se.smootherstep(u,.27,.65)+(h.transfer?1-Se.smootherstep(u,.21,.44):0);f.position.setLength(2700).applyAxisAngle(FS,-(Math.asin(d)+.08)*y),f.scale.setScalar(2700*d)}ui&&Ae.route?.detail==="pale"&&(he.voyager.obj.position.y-=10*Se.smoothstep(Ae.route.p,.12,.74))}else jl.pose(de,Yl.group,o,t);!de.active&&i-em>45&&(Qp(),em=i),!de.active&&i-tm>90&&(Rg(),tm=i);const l=Kp()?"按下摇杆继续 · "+Cr[vn][0]:"",c=ot>=0&&!Ae.route&&hi>0?Math.max(0,Math.min(1,1-hi/(Zt[ot][3]||7))):null;_S(Rn,de,Ae,is||mt,ot,ei,re("caption").textContent,l,Tg(),c),de.active?de.draw():gi.render(zn,_t)}Rg();Cg(performance.now());re("startup").hidden=!0;re("hud").hidden=!1;gi.setAnimationLoop(Cg);
